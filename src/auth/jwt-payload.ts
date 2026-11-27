import { UserRole } from '../users/entities/user.entity';

export type JwtPayload = {
  sub: string;
  role: UserRole;
};
