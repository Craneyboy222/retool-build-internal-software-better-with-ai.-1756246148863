import { Request, Response } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';
import { logError } from '../utils/logger';

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateUserRole = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const role = await Role.findById(req.body.roleId);
    if (!role) {
      return res.status(404).json({ error: 'Role not found' });
    }
    user.role = role;
    await user.save();
    res.json(user);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};