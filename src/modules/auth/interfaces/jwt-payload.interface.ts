export interface JwtPayload {
  sub: string;
  userName: string;
  tchId: string;
  roles: string[];
  jti?: string;
}

export interface AuthenticatedUser {
  userId: string;
  userName: string;
  tchId: string;
  roles: string[];
}

export interface RefreshTokenUser extends AuthenticatedUser {
  refreshToken: string;
}
