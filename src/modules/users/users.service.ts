import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as argon2 from 'argon2';
import { DataSource, In, Repository } from 'typeorm';
import { Role } from '../role/entities/role.entity.js';
import { UserRole } from '../role/entities/user-role.entity.js';
import { Teacher } from '../teacher/entities/teacher.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { QueryUsersDto } from './dto/query-users.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { Users } from './entities/user.entity.js';

export interface UserResponse {
  userId: string;
  tchId: string;
  userName: string;
  roles: string[];
  teacher: {
    tchId: string;
    tchName: string;
    tchSurname: string;
    tchEmail: string;
    tchTel: string;
  } | null;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateUserDto): Promise<UserResponse> {
    const teacher = await this.teacherRepository.findOne({
      where: { tchId: dto.tchId, isDelete: false },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID "${dto.tchId}" not found`);
    }

    const existingUser = await this.usersRepository.findOne({
      where: [
        { userId: dto.userId },
        { userName: dto.userName },
        { tchId: dto.tchId },
      ],
    });

    if (existingUser) {
      throw new ConflictException(
        'UserID, UserName, or Teacher account already exists',
      );
    }

    const matchedRoles = await this.resolveRoles(dto.roles);
    const hashedPassword = await argon2.hash(dto.password);

    await this.dataSource.transaction(async (manager) => {
      const userRepo = manager.getRepository(Users);
      const userRoleRepo = manager.getRepository(UserRole);

      const user = userRepo.create({
        userId: dto.userId,
        tchId: dto.tchId,
        userName: dto.userName,
        password: hashedPassword,
        refreshToken: null,
        isDelete: false,
      });
      await userRepo.save(user);

      const userRoles = matchedRoles.map((role) =>
        userRoleRepo.create({
          userId: dto.userId,
          roleId: role.roleId,
          isDelete: false,
        }),
      );
      await userRoleRepo.save(userRoles);
    });

    return this.findOne(dto.userId);
  }

  async findAll(query: QueryUsersDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const qb = this.usersRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.teacher', 'teacher')
      .leftJoinAndSelect(
        'user.userRoles',
        'userRole',
        'userRole.isDelete = :isDelete',
        { isDelete: false },
      )
      .leftJoinAndSelect('userRole.role', 'role', 'role.isDelete = :isDelete', {
        isDelete: false,
      })
      .where('user.isDelete = :isDelete', { isDelete: false });

    if (query.search?.trim()) {
      const term = `%${query.search.trim()}%`;
      qb.andWhere(
        '(user.userId LIKE :term OR user.userName LIKE :term OR user.tchId LIKE :term OR teacher.tchName LIKE :term OR teacher.tchSurname LIKE :term)',
        { term },
      );
    }

    if (query.role?.trim()) {
      qb.andWhere('role.roleName = :roleName', {
        roleName: query.role.trim(),
      });
    }

    qb.orderBy('user.userId', 'ASC')
      .skip((page - 1) * limit)
      .take(limit);

    const [users, total] = await qb.getManyAndCount();

    return {
      data: users.map((u) => this.formatUser(u)),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(userId: string): Promise<UserResponse> {
    const user = await this.usersRepository.findOne({
      where: { userId, isDelete: false },
      relations: { teacher: true, userRoles: { role: true } },
    });

    if (!user) {
      throw new NotFoundException(`User with ID "${userId}" not found`);
    }

    return this.formatUser(user);
  }

  async update(userId: string, dto: UpdateUserDto): Promise<UserResponse> {
    const existing = await this.usersRepository.findOne({
      where: { userId, isDelete: false },
    });

    if (!existing) {
      throw new NotFoundException(`User with ID "${userId}" not found`);
    }

    if (dto.tchId && dto.tchId !== existing.tchId) {
      const teacher = await this.teacherRepository.findOne({
        where: { tchId: dto.tchId, isDelete: false },
      });
      if (!teacher) {
        throw new NotFoundException(`Teacher with ID "${dto.tchId}" not found`);
      }

      const conflictTeacher = await this.usersRepository.findOne({
        where: { tchId: dto.tchId },
      });
      if (conflictTeacher) {
        throw new ConflictException(
          `Teacher "${dto.tchId}" already has an account`,
        );
      }
    }

    if (dto.userName && dto.userName !== existing.userName) {
      const conflictUserName = await this.usersRepository.findOne({
        where: { userName: dto.userName },
      });
      if (conflictUserName) {
        throw new ConflictException(
          `UserName "${dto.userName}" already exists`,
        );
      }
    }

    const matchedRoles = dto.roles ? await this.resolveRoles(dto.roles) : null;
    const hashedPassword = dto.password
      ? await argon2.hash(dto.password)
      : undefined;

    await this.dataSource.transaction(async (manager) => {
      const userRepo = manager.getRepository(Users);
      const userRoleRepo = manager.getRepository(UserRole);

      const updates: Partial<Users> = {};
      if (dto.tchId !== undefined) updates.tchId = dto.tchId;
      if (dto.userName !== undefined) updates.userName = dto.userName;
      if (hashedPassword !== undefined) updates.password = hashedPassword;

      if (Object.keys(updates).length > 0) {
        await userRepo.update({ userId }, updates);
      }

      if (matchedRoles) {
        const existingUserRoles = await userRoleRepo.find({
          where: { userId },
        });
        const targetRoleIds = new Set(matchedRoles.map((r) => r.roleId));
        const byRoleId = new Map(
          existingUserRoles.map((ur) => [ur.roleId, ur]),
        );

        const toSave: UserRole[] = [];

        for (const ur of existingUserRoles) {
          const shouldBeActive = targetRoleIds.has(ur.roleId);
          if (ur.isDelete === shouldBeActive) {
            ur.isDelete = !shouldBeActive;
            toSave.push(ur);
          }
        }

        for (const role of matchedRoles) {
          if (!byRoleId.has(role.roleId)) {
            toSave.push(
              userRoleRepo.create({
                userId,
                roleId: role.roleId,
                isDelete: false,
              }),
            );
          }
        }

        if (toSave.length > 0) {
          await userRoleRepo.save(toSave);
        }
      }
    });

    return this.findOne(userId);
  }

  async remove(userId: string): Promise<{ message: string }> {
    const existing = await this.usersRepository.findOne({
      where: { userId, isDelete: false },
    });

    if (!existing) {
      throw new NotFoundException(`User with ID "${userId}" not found`);
    }

    await this.dataSource.transaction(async (manager) => {
      await manager
        .getRepository(Users)
        .update({ userId }, { isDelete: true, refreshToken: null });
      await manager
        .getRepository(UserRole)
        .update({ userId }, { isDelete: true });
    });

    return { message: `User "${userId}" deleted successfully` };
  }

  private async resolveRoles(roleNames: string[]): Promise<Role[]> {
    const uniqueRoleNames = [...new Set(roleNames)];
    const matchedRoles = await this.roleRepository.find({
      where: { roleName: In(uniqueRoleNames), isDelete: false },
    });

    if (matchedRoles.length !== uniqueRoleNames.length) {
      const foundSet = new Set(matchedRoles.map((r) => r.roleName));
      const missing = uniqueRoleNames.filter((name) => !foundSet.has(name));
      throw new BadRequestException(`Unknown role(s): ${missing.join(', ')}`);
    }

    return matchedRoles;
  }

  private formatUser(user: Users): UserResponse {
    const roles = (user.userRoles ?? [])
      .filter((ur) => !ur.isDelete && ur.role && !ur.role.isDelete)
      .map((ur) => ur.role.roleName);

    return {
      userId: user.userId,
      tchId: user.tchId,
      userName: user.userName,
      roles,
      teacher: user.teacher
        ? {
            tchId: user.teacher.tchId,
            tchName: user.teacher.tchName,
            tchSurname: user.teacher.tchSurname,
            tchEmail: user.teacher.tchEmail,
            tchTel: user.teacher.tchTel,
          }
        : null,
    };
  }
}
