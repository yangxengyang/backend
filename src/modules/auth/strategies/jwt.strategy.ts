import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { Users } from '../../users/entities/user.entity.js';
import type {
  AuthenticatedUser,
  JwtPayload,
} from '../interfaces/jwt-payload.interface.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate(payload: JwtPayload): Promise<AuthenticatedUser> {
    const user = await this.usersRepository.findOne({
      where: { userId: payload.sub, isDelete: false },
      relations: { userRoles: { role: true } },
    });

    if (!user) {
      throw new UnauthorizedException('User account is invalid or inactive');
    }

    const roles = (user.userRoles ?? [])
      .filter((ur) => !ur.isDelete && ur.role && !ur.role.isDelete)
      .map((ur) => ur.role.roleName);

    return {
      userId: user.userId,
      userName: user.userName,
      tchId: user.tchId,
      roles,
    };
  }
}
