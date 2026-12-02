import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { vi } from 'vitest';
import { RolesGuard } from './roles.guard.js';

describe('RolesGuard', () => {
  let reflector: { getAllAndOverride: ReturnType<typeof vi.fn> };
  let guard: RolesGuard;

  const createContext = (roles?: string[]): ExecutionContext =>
    ({
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({
          user: roles
            ? { userId: 'USR001', userName: 'admin', tchId: 'TCH001', roles }
            : undefined,
        }),
      }),
    }) as unknown as ExecutionContext;

  beforeEach(() => {
    reflector = { getAllAndOverride: vi.fn() };
    guard = new RolesGuard(reflector as unknown as Reflector);
  });

  it('allows access when no roles metadata is defined', () => {
    reflector.getAllAndOverride.mockReturnValue(undefined);
    expect(guard.canActivate(createContext())).toBe(true);
  });

  it('allows access when user has any matching required role', () => {
    reflector.getAllAndOverride.mockReturnValue(['Admin', 'Staff']);
    expect(guard.canActivate(createContext(['Teacher', 'Admin']))).toBe(true);
  });

  it('throws ForbiddenException when user has no matching required role', () => {
    reflector.getAllAndOverride.mockReturnValue(['Admin']);
    expect(() => guard.canActivate(createContext(['Teacher']))).toThrow(
      ForbiddenException,
    );
  });
});
