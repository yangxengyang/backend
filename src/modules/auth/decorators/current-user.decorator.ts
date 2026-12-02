import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import type {
  AuthenticatedUser,
  RefreshTokenUser,
} from '../interfaces/jwt-payload.interface.js';

type RequestUser = AuthenticatedUser | RefreshTokenUser;

export const CurrentUser = createParamDecorator(
  (
    data: keyof RefreshTokenUser | undefined,
    ctx: ExecutionContext,
  ): RequestUser | RefreshTokenUser[keyof RefreshTokenUser] | undefined => {
    const request = ctx
      .switchToHttp()
      .getRequest<Request & { user?: RequestUser }>();
    const user = request.user;
    if (!user) {
      return undefined;
    }
    return data ? (user as RefreshTokenUser)[data] : user;
  },
);
