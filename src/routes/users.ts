import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User, Role } from '../models';
import { checkAuth, checkRole } from '../middleware/auth';
import { logger } from '../utils/logger';

const router = express.Router();

// GET /api/users - List all users
router.get('/', checkAuth, checkRole('admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    logger.error('Error fetching users', error);
    next(error);
  }
});

// POST /api/users - Create a new user
router.post('/',
  checkAuth,
  checkRole('admin'),
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  body('roleId').isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { email, password, roleId } = req.body;
      const user = await User.create({ email, password, roleId });
      res.status(201).json(user);
    } catch (error) {
      logger.error('Error creating user', error);
      next(error);
    }
  }
);

// GET /api/users/:id - Get user by ID
router.get('/:id',
  checkAuth,
  checkRole('admin'),
  param('id').isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      logger.error('Error fetching user', error);
      next(error);
    }
  }
);

// PUT /api/users/:id - Update user by ID
router.put('/:id',
  checkAuth,
  checkRole('admin'),
  param('id').isInt(),
  body('email').optional().isEmail(),
  body('password').optional().isLength({ min: 8 }),
  body('roleId').optional().isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      const updatedUser = await user.update(req.body);
      res.json(updatedUser);
    } catch (error) {
      logger.error('Error updating user', error);
      next(error);
    }
  }
);

// DELETE /api/users/:id - Delete user by ID
router.delete('/:id',
  checkAuth,
  checkRole('admin'),
  param('id').isInt(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      await user.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting user', error);
      next(error);
    }
  }
);

export default router;
