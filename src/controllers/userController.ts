import { Request, Response } from 'express';
import { User } from '../models/User';
import { validateUser } from '../validators/userValidator';
import { logError } from '../utils/logger';

export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const validationResult = validateUser(req.body);
    if (!validationResult.isValid) {
      return res.status(400).json({ error: validationResult.errors });
    }
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};