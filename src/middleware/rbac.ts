import { Request, Response, NextFunction } from 'express';
import { Permission } from '../types/auth';

export const checkPermission = (requiredPermission: Permission) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userPermissions = req.user.permissions;
    if (userPermissions.includes(requiredPermission)) {
      return next();
    } else {
      return res.sendStatus(403);
    }
  };
};