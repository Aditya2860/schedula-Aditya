import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class RoleAuthMiddleware implements NestMiddleware {
  constructor(private allowedRoles: string[]) {}

  use(req: Request, res: Response, next: NextFunction) {
    if (!req.user) {
      throw new ForbiddenException('User not authenticated');
    }

    if (!this.allowedRoles.includes(req.user.role)) {
      throw new ForbiddenException('Access denied for this role');
    }

    next();
  }
}
