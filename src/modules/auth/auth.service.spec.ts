import {
  BadRequestException,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as argon2 from 'argon2';
import { vi } from 'vitest';
import { Role } from '../role/entities/role.entity.js';
import { UserRole } from '../role/entities/user-role.entity.js';
import { Teacher } from '../teacher/entities/teacher.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let service: AuthService;
  let usersRepository: {
    findOne: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    createQueryBuilder: ReturnType<typeof vi.fn>;
  };
  let teacherRepository: {
    findOne: ReturnType<typeof vi.fn>;
  };
  let roleRepository: {
    find: ReturnType<typeof vi.fn>;
  };
  let userRoleRepository: {
    create: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };
  let jwtService: {
    signAsync: ReturnType<typeof vi.fn>;
  };
  let configService: {
    get: ReturnType<typeof vi.fn>;
    getOrThrow: ReturnType<typeof vi.fn>;
  };

  const mockQueryBuilder = (user: Partial<Users> | null) => {
    const qb = {
      addSelect: vi.fn().mockReturnThis(),
      leftJoinAndSelect: vi.fn().mockReturnThis(),
      where: vi.fn().mockReturnThis(),
      andWhere: vi.fn().mockReturnThis(),
      getOne: vi.fn().mockResolvedValue(user),
    };
    usersRepository.createQueryBuilder.mockReturnValue(qb);
  };

  beforeEach(async () => {
    usersRepository = {
      findOne: vi.fn(),
      create: vi.fn((data) => data),
      save: vi.fn((data) => Promise.resolve(data)),
      update: vi.fn().mockResolvedValue({ affected: 1 }),
      createQueryBuilder: vi.fn(),
    };

    teacherRepository = {
      findOne: vi.fn(),
    };

    roleRepository = {
      find: vi.fn(),
    };

    userRoleRepository = {
      create: vi.fn((data) => data),
      save: vi.fn((data) => Promise.resolve(data)),
    };

    jwtService = {
      signAsync: vi
        .fn()
        .mockResolvedValueOnce('signed-access-token')
        .mockResolvedValueOnce('signed-refresh-token'),
    };

    const envValues: Record<string, string> = {
      JWT_SECRET: 'test-access-secret',
      JWT_EXPIRES_IN: '15m',
      JWT_REFRESH_SECRET: 'test-refresh-secret',
      JWT_REFRESH_EXPIRES_IN: '7d',
    };

    configService = {
      get: vi.fn((key: string) => envValues[key]),
      getOrThrow: vi.fn((key: string) => envValues[key]),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(Users), useValue: usersRepository },
        { provide: getRepositoryToken(Teacher), useValue: teacherRepository },
        { provide: getRepositoryToken(Role), useValue: roleRepository },
        { provide: getRepositoryToken(UserRole), useValue: userRoleRepository },
        { provide: JwtService, useValue: jwtService },
        { provide: ConfigService, useValue: configService },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  describe('register', () => {
    it('hashes password and refresh token, assigns roles, and returns both tokens', async () => {
      teacherRepository.findOne.mockResolvedValue({ tchId: 'TCH001' });
      usersRepository.findOne.mockResolvedValue(null);
      roleRepository.find.mockResolvedValue([
        { roleId: 1, roleName: 'Admin', isDelete: false },
        { roleId: 2, roleName: 'Teacher', isDelete: false },
      ]);

      const result = await service.register({
        userId: 'USR001',
        tchId: 'TCH001',
        userName: 'admin',
        password: 'secret123',
        roles: ['Admin', 'Teacher'],
      });

      const savedEntity = usersRepository.save.mock.calls[0][0] as Users;
      expect(await argon2.verify(savedEntity.password, 'secret123')).toBe(true);
      expect(userRoleRepository.save).toHaveBeenCalledWith([
        { userId: 'USR001', roleId: 1, isDelete: false },
        { userId: 'USR001', roleId: 2, isDelete: false },
      ]);

      const updateArgs = usersRepository.update.mock.calls[0];
      expect(updateArgs[0]).toEqual({ userId: 'USR001' });
      expect(
        await argon2.verify(
          updateArgs[1].refreshToken as string,
          'signed-refresh-token',
        ),
      ).toBe(true);

      expect(result).toEqual({
        accessToken: 'signed-access-token',
        refreshToken: 'signed-refresh-token',
        user: {
          userId: 'USR001',
          userName: 'admin',
          tchId: 'TCH001',
          roles: ['Admin', 'Teacher'],
        },
      });
    });

    it('throws NotFoundException when teacher does not exist', async () => {
      teacherRepository.findOne.mockResolvedValue(null);

      await expect(
        service.register({
          userId: 'USR001',
          tchId: 'MISSING',
          userName: 'admin',
          password: 'secret123',
          roles: ['Admin'],
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('throws ConflictException when UserID, UserName, or Teacher account already exists', async () => {
      teacherRepository.findOne.mockResolvedValue({ tchId: 'TCH001' });
      usersRepository.findOne.mockResolvedValue({ userId: 'USR001' });

      await expect(
        service.register({
          userId: 'USR001',
          tchId: 'TCH001',
          userName: 'admin',
          password: 'secret123',
          roles: ['Admin'],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('throws BadRequestException when requested role does not exist', async () => {
      teacherRepository.findOne.mockResolvedValue({ tchId: 'TCH001' });
      usersRepository.findOne.mockResolvedValue(null);
      roleRepository.find.mockResolvedValue([]);

      await expect(
        service.register({
          userId: 'USR001',
          tchId: 'TCH001',
          userName: 'admin',
          password: 'secret123',
          roles: ['NonExistentRole'],
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('login', () => {
    it('returns accessToken, refreshToken, and user with roles when credentials are valid', async () => {
      const hashedPassword = await argon2.hash('secret123');
      mockQueryBuilder({
        userId: 'USR001',
        tchId: 'TCH001',
        userName: 'admin',
        password: hashedPassword,
        isDelete: false,
        userRoles: [
          {
            isDelete: false,
            role: { roleId: 1, roleName: 'Admin', isDelete: false },
          } as unknown as UserRole,
        ],
      });

      const result = await service.login({
        userName: 'admin',
        password: 'secret123',
      });

      expect(result).toEqual({
        accessToken: 'signed-access-token',
        refreshToken: 'signed-refresh-token',
        user: {
          userId: 'USR001',
          userName: 'admin',
          tchId: 'TCH001',
          roles: ['Admin'],
        },
      });
    });

    it('throws UnauthorizedException when user is not found', async () => {
      mockQueryBuilder(null);

      await expect(
        service.login({ userName: 'unknown', password: 'secret123' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('throws UnauthorizedException when password does not match', async () => {
      const hashedPassword = await argon2.hash('secret123');
      mockQueryBuilder({
        userId: 'USR001',
        tchId: 'TCH001',
        userName: 'admin',
        password: hashedPassword,
        isDelete: false,
        userRoles: [],
      });

      await expect(
        service.login({ userName: 'admin', password: 'wrong-password' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('refreshTokens', () => {
    it('rotates tokens when refresh token matches stored hash', async () => {
      const storedHash = await argon2.hash('old-refresh-token');
      mockQueryBuilder({
        userId: 'USR001',
        tchId: 'TCH001',
        userName: 'admin',
        refreshToken: storedHash,
        isDelete: false,
        userRoles: [
          {
            isDelete: false,
            role: { roleId: 1, roleName: 'Admin', isDelete: false },
          } as unknown as UserRole,
        ],
      });

      const result = await service.refreshTokens('USR001', 'old-refresh-token');

      expect(result).toEqual({
        accessToken: 'signed-access-token',
        refreshToken: 'signed-refresh-token',
        user: {
          userId: 'USR001',
          userName: 'admin',
          tchId: 'TCH001',
          roles: ['Admin'],
        },
      });
      expect(usersRepository.update).toHaveBeenCalledTimes(1);
    });

    it('throws UnauthorizedException when stored refresh token is null (logged out)', async () => {
      mockQueryBuilder({
        userId: 'USR001',
        tchId: 'TCH001',
        userName: 'admin',
        refreshToken: null,
        isDelete: false,
        userRoles: [],
      });

      await expect(
        service.refreshTokens('USR001', 'some-refresh-token'),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('throws UnauthorizedException when refresh token does not match stored hash', async () => {
      const storedHash = await argon2.hash('current-refresh-token');
      mockQueryBuilder({
        userId: 'USR001',
        tchId: 'TCH001',
        userName: 'admin',
        refreshToken: storedHash,
        isDelete: false,
        userRoles: [],
      });

      await expect(
        service.refreshTokens('USR001', 'reused-old-token'),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('logout', () => {
    it('clears stored refreshToken in database', async () => {
      const result = await service.logout('USR001');

      expect(usersRepository.update).toHaveBeenCalledWith(
        { userId: 'USR001' },
        { refreshToken: null },
      );
      expect(result).toEqual({ message: 'Logged out successfully' });
    });
  });
});
