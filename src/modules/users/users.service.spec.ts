import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as argon2 from 'argon2';
import { DataSource } from 'typeorm';
import { vi } from 'vitest';
import { Role } from '../role/entities/role.entity.js';
import { UserRole } from '../role/entities/user-role.entity.js';
import { Teacher } from '../teacher/entities/teacher.entity.js';
import { Users } from './entities/user.entity.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;
  let usersRepository: {
    findOne: ReturnType<typeof vi.fn>;
    createQueryBuilder: ReturnType<typeof vi.fn>;
  };
  let teacherRepository: {
    findOne: ReturnType<typeof vi.fn>;
  };
  let roleRepository: {
    find: ReturnType<typeof vi.fn>;
  };
  let txUserRepo: {
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };
  let txUserRoleRepo: {
    find: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    usersRepository = {
      findOne: vi.fn(),
      createQueryBuilder: vi.fn(),
    };
    teacherRepository = {
      findOne: vi.fn(),
    };
    roleRepository = {
      find: vi.fn(),
    };

    txUserRepo = {
      create: vi.fn((data) => data),
      save: vi.fn((data) => Promise.resolve(data)),
      update: vi.fn().mockResolvedValue({ affected: 1 }),
    };
    txUserRoleRepo = {
      find: vi.fn().mockResolvedValue([]),
      create: vi.fn((data) => data),
      save: vi.fn((data) => Promise.resolve(data)),
      update: vi.fn().mockResolvedValue({ affected: 1 }),
    };

    const dataSourceMock = {
      transaction: vi.fn(
        async (
          cb: (manager: { getRepository: (entity: unknown) => unknown }) => unknown,
        ) =>
          cb({
            getRepository: (entity: unknown) => {
              if (entity === Users) return txUserRepo;
              if (entity === UserRole) return txUserRoleRepo;
              return null;
            },
          }),
      ),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(Users), useValue: usersRepository },
        { provide: getRepositoryToken(Teacher), useValue: teacherRepository },
        { provide: getRepositoryToken(Role), useValue: roleRepository },
        { provide: DataSource, useValue: dataSourceMock },
      ],
    }).compile();

    service = module.get(UsersService);
  });

  describe('create', () => {
    it('creates user with argon2 password hash and assigned roles', async () => {
      teacherRepository.findOne.mockResolvedValue({ tchId: 'TCH003' });
      usersRepository.findOne
        .mockResolvedValueOnce(null) // duplicate check
        .mockResolvedValueOnce({
          userId: 'USR003',
          tchId: 'TCH003',
          userName: 'teacher3',
          teacher: {
            tchId: 'TCH003',
            tchName: 'Test',
            tchSurname: 'Teacher',
            tchEmail: 't3@school.la',
            tchTel: '02055550003',
          },
          userRoles: [
            {
              isDelete: false,
              role: { roleId: 2, roleName: 'Teacher', isDelete: false },
            },
          ],
        });
      roleRepository.find.mockResolvedValue([
        { roleId: 2, roleName: 'Teacher', isDelete: false },
      ]);

      const result = await service.create({
        userId: 'USR003',
        tchId: 'TCH003',
        userName: 'teacher3',
        password: 'password123',
        roles: ['Teacher'],
      });

      const savedUser = txUserRepo.save.mock.calls[0][0] as Users;
      expect(await argon2.verify(savedUser.password, 'password123')).toBe(true);
      expect(txUserRoleRepo.save).toHaveBeenCalledWith([
        { userId: 'USR003', roleId: 2, isDelete: false },
      ]);
      expect(result.roles).toEqual(['Teacher']);
      expect(result.userName).toBe('teacher3');
    });

    it('throws NotFoundException when teacher does not exist', async () => {
      teacherRepository.findOne.mockResolvedValue(null);

      await expect(
        service.create({
          userId: 'USR003',
          tchId: 'MISSING',
          userName: 'teacher3',
          password: 'password123',
          roles: ['Teacher'],
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('throws ConflictException when UserID, UserName, or Teacher already exists', async () => {
      teacherRepository.findOne.mockResolvedValue({ tchId: 'TCH003' });
      usersRepository.findOne.mockResolvedValue({ userId: 'USR003' });

      await expect(
        service.create({
          userId: 'USR003',
          tchId: 'TCH003',
          userName: 'teacher3',
          password: 'password123',
          roles: ['Teacher'],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('throws BadRequestException when role is unknown', async () => {
      teacherRepository.findOne.mockResolvedValue({ tchId: 'TCH003' });
      usersRepository.findOne.mockResolvedValue(null);
      roleRepository.find.mockResolvedValue([]);

      await expect(
        service.create({
          userId: 'USR003',
          tchId: 'TCH003',
          userName: 'teacher3',
          password: 'password123',
          roles: ['InvalidRole'],
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('findAll', () => {
    it('returns paginated formatted users', async () => {
      const qb = {
        leftJoinAndSelect: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        andWhere: vi.fn().mockReturnThis(),
        orderBy: vi.fn().mockReturnThis(),
        skip: vi.fn().mockReturnThis(),
        take: vi.fn().mockReturnThis(),
        getManyAndCount: vi.fn().mockResolvedValue([
          [
            {
              userId: 'USR001',
              tchId: 'TCH001',
              userName: 'admin',
              teacher: null,
              userRoles: [
                {
                  isDelete: false,
                  role: { roleId: 1, roleName: 'Admin', isDelete: false },
                },
              ],
            },
          ],
          1,
        ]),
      };
      usersRepository.createQueryBuilder.mockReturnValue(qb);

      const res = await service.findAll({ page: 1, limit: 10, search: 'admin' });

      expect(res.data).toEqual([
        {
          userId: 'USR001',
          tchId: 'TCH001',
          userName: 'admin',
          roles: ['Admin'],
          teacher: null,
        },
      ]);
      expect(res.meta).toEqual({
        total: 1,
        page: 1,
        limit: 10,
        totalPages: 1,
      });
    });
  });

  describe('findOne', () => {
    it('throws NotFoundException when user does not exist', async () => {
      usersRepository.findOne.mockResolvedValue(null);
      await expect(service.findOne('MISSING')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('updates userName, password, and syncs roles', async () => {
      usersRepository.findOne
        .mockResolvedValueOnce({
          userId: 'USR001',
          tchId: 'TCH001',
          userName: 'admin',
        })
        .mockResolvedValueOnce(null) // username uniqueness check
        .mockResolvedValueOnce({
          userId: 'USR001',
          tchId: 'TCH001',
          userName: 'admin2',
          teacher: null,
          userRoles: [
            {
              isDelete: false,
              role: { roleId: 2, roleName: 'Teacher', isDelete: false },
            },
          ],
        });

      roleRepository.find.mockResolvedValue([
        { roleId: 2, roleName: 'Teacher', isDelete: false },
      ]);
      txUserRoleRepo.find.mockResolvedValue([
        { userRoleId: 1, userId: 'USR001', roleId: 1, isDelete: false },
      ]);

      const result = await service.update('USR001', {
        userName: 'admin2',
        password: 'newpassword123',
        roles: ['Teacher'],
      });

      const updatePayload = txUserRepo.update.mock.calls[0][1] as Partial<Users>;
      expect(updatePayload.userName).toBe('admin2');
      expect(
        await argon2.verify(updatePayload.password as string, 'newpassword123'),
      ).toBe(true);
      expect(txUserRoleRepo.save).toHaveBeenCalledWith([
        { userRoleId: 1, userId: 'USR001', roleId: 1, isDelete: true },
        { userId: 'USR001', roleId: 2, isDelete: false },
      ]);
      expect(result.roles).toEqual(['Teacher']);
    });
  });

  describe('remove', () => {
    it('soft deletes user and clears refreshToken and userRoles', async () => {
      usersRepository.findOne.mockResolvedValue({ userId: 'USR002' });

      const result = await service.remove('USR002');

      expect(txUserRepo.update).toHaveBeenCalledWith(
        { userId: 'USR002' },
        { isDelete: true, refreshToken: null },
      );
      expect(txUserRoleRepo.update).toHaveBeenCalledWith(
        { userId: 'USR002' },
        { isDelete: true },
      );
      expect(result).toEqual({
        message: 'User "USR002" deleted successfully',
      });
    });

    it('throws NotFoundException when user does not exist', async () => {
      usersRepository.findOne.mockResolvedValue(null);
      await expect(service.remove('MISSING')).rejects.toThrow(NotFoundException);
    });
  });
});
