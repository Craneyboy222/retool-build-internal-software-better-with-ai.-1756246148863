import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { Role } from '../entities/Role';
import { Permission } from '../entities/Permission';

class AdminService {
  public async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const userRepository = getRepository(User);
      const users = await userRepository.find();
      res.json(users);
    } catch (error) {
      next(error);
    }
  }

  public async updateUserRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, roleId } = req.body;
      const userRepository = getRepository(User);
      const roleRepository = getRepository(Role);

      const user = await userRepository.findOne(userId);
      const role = await roleRepository.findOne(roleId);

      if (!user || !role) {
        return res.status(404).json({ message: 'User or Role not found' });
      }

      user.role = role;
      await userRepository.save(user);

      res.json(user);
    } catch (error) {
      next(error);
    }
  }

  public async getAllRoles(req: Request, res: Response, next: NextFunction) {
    try {
      const roleRepository = getRepository(Role);
      const roles = await roleRepository.find();
      res.json(roles);
    } catch (error) {
      next(error);
    }
  }

  public async getPermissions(req: Request, res: Response, next: NextFunction) {
    try {
      const permissionRepository = getRepository(Permission);
      const permissions = await permissionRepository.find();
      res.json(permissions);
    } catch (error) {
      next(error);
    }
  }
}

export default new AdminService();