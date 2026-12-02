import { randomUUID } from 'node:crypto';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as argon2 from 'argon2';
import { In, Repository } from 'typeorm';
import { Role } from '../role/entities/role.entity.js';
import { UserRole } from '../role/entities/user-role.entity.js';
import { Teacher } from '../teacher/entities/teacher.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import type {
  AuthenticatedUser,
  JwtPayload,
} from './interfaces/jwt-payload.interface.js';

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthenticatedUser;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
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

    const uniqueRoleNames = [...new Set(dto.roles)];
    const matchedRoles = await this.roleRepository.find({
      where: { roleName: In(uniqueRoleNames), isDelete: false },
    });

    if (matchedRoles.length !== uniqueRoleNames.length) {
      const foundSet = new Set(matchedRoles.map((r) => r.roleName));
      const missing = uniqueRoleNames.filter((name) => !foundSet.has(name));
      throw new BadRequestException(`Unknown role(s): ${missing.join(', ')}`);
    }

    const hashedPassword = await argon2.hash(dto.password);

    const user = this.usersRepository.create({
      userId: dto.userId,
      tchId: dto.tchId,
      userName: dto.userName,
      password: hashedPassword,
      refreshToken: null,
      isDelete: false,
    });

    const savedUser = await this.usersRepository.save(user);

    const userRoles = matchedRoles.map((role) =>
      this.userRoleRepository.create({
        userId: savedUser.userId,
        roleId: role.roleId,
        isDelete: false,
      }),
    );
    await this.userRoleRepository.save(userRoles);

    return this.issueTokens(
      savedUser,
      matchedRoles.map((r) => r.roleName),
    );
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .leftJoinAndSelect(
        'user.userRoles',
        'userRole',
        'userRole.isDelete = :isDelete',
        { isDelete: false },
      )
      .leftJoinAndSelect('userRole.role', 'role', 'role.isDelete = :isDelete', {
        isDelete: false,
      })
      .where('user.userName = :userName', { userName: dto.userName })
      .andWhere('user.isDelete = :isDelete', { isDelete: false })
      .getOne();

    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    let passwordMatches = false;
    try {
      passwordMatches = await argon2.verify(user.password, dto.password);
    } catch {
      passwordMatches = false;
    }

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid username or password');
    }

    return this.issueTokens(user, this.extractActiveRoles(user));
  }

  async refreshTokens(
    userId: string,
    refreshToken: string,
  ): Promise<AuthResponse> {
    const user = await this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.refreshToken')
      .leftJoinAndSelect(
        'user.userRoles',
        'userRole',
        'userRole.isDelete = :isDelete',
        { isDelete: false },
      )
      .leftJoinAndSelect('userRole.role', 'role', 'role.isDelete = :isDelete', {
        isDelete: false,
      })
      .where('user.userId = :userId', { userId })
      .andWhere('user.isDelete = :isDelete', { isDelete: false })
      .getOne();

    if (!user || !user.refreshToken) {
      throw new UnauthorizedException('Access denied');
    }

    let tokenMatches = false;
    try {
      tokenMatches = await argon2.verify(user.refreshToken, refreshToken);
    } catch {
      tokenMatches = false;
    }

    if (!tokenMatches) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return this.issueTokens(user, this.extractActiveRoles(user));
  }

  async logout(userId: string): Promise<{ message: string }> {
    await this.usersRepository.update({ userId }, { refreshToken: null });
    return { message: 'Logged out successfully' };
  }

  async getProfile(userId: string) {
    const user = await this.usersRepository.findOne({
      where: { userId, isDelete: false },
      relations: { teacher: true, userRoles: { role: true } },
    });

    if (!user) {
      throw new UnauthorizedException('User account is invalid or inactive');
    }

    return {
      userId: user.userId,
      userName: user.userName,
      tchId: user.tchId,
      roles: this.extractActiveRoles(user),
      teacher: user.teacher
        ? {
            tchId: user.teacher.tchId,
            tchName: user.teacher.tchName,
            tchSurname: user.teacher.tchSurname,
            tchEmail: user.teacher.tchEmail,
            tchTel: user.teacher.tchTel,
            degree: user.teacher.degree,
            major: user.teacher.major,
          }
        : null,
    };
  }

  private extractActiveRoles(user: Users): string[] {
    return (user.userRoles ?? [])
      .filter((ur) => !ur.isDelete && ur.role && !ur.role.isDelete)
      .map((ur) => ur.role.roleName);
  }

  private async issueTokens(
    user: Users,
    roles: string[],
  ): Promise<AuthResponse> {
    const payload: JwtPayload = {
      sub: user.userId,
      userName: user.userName,
      tchId: user.tchId,
      roles,
    };

    const accessExpiresIn = (this.configService.get<string>('JWT_EXPIRES_IN') ??
      '15m') as JwtSignOptions['expiresIn'];
    const refreshExpiresIn = (this.configService.get<string>(
      'JWT_REFRESH_EXPIRES_IN',
    ) ?? '7d') as JwtSignOptions['expiresIn'];

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
        expiresIn: accessExpiresIn,
      }),
      this.jwtService.signAsync(
        { ...payload, jti: randomUUID() },
        {
          secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
          expiresIn: refreshExpiresIn,
        },
      ),
    ]);

    const hashedRefreshToken = await argon2.hash(refreshToken);
    await this.usersRepository.update(
      { userId: user.userId },
      { refreshToken: hashedRefreshToken },
    );

    return {
      accessToken,
      refreshToken,
      user: {
        userId: user.userId,
        userName: user.userName,
        tchId: user.tchId,
        roles,
      },
    };
  }
}
