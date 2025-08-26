import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User, Role, Permission } from '../models';
import { checkAdmin, errorHandler, validateRequest } from '../middlewares';
import { JWT_SECRET } from '../config';

const router = express.Router();

// Middleware to check if user is authenticated and has admin privileges
const authenticateAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Authentication token is required' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;

    const user = await User.findByPk(decoded.id, { include: [Role] });
    if (!user || !user.roles.some((role) => role.name === 'admin')) {
      return res.status(403).json({ message: 'Access denied' });
    }

    next();
  } catch (error) {
    next(error);
  }
};

// Admin route to manage users
router.get('/users', authenticateAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll({ include: [Role] });
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.post('/users', [
  authenticateAdmin,
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('role').isString(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, role } = req.body;
    const userRole = await Role.findOne({ where: { name: role } });
    if (!userRole) {
      return res.status(400).json({ message: 'Role not found' });
    }

    const user = await User.create({ name, email, roleId: userRole.id });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

router.delete('/users/:id', [
  authenticateAdmin,
  param('id').isInt(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await user.destroy();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

// Admin route to manage roles and permissions
router.get('/roles', authenticateAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const roles = await Role.findAll({ include: [Permission] });
    res.json(roles);
  } catch (error) {
    next(error);
  }
});

router.post('/roles', [
  authenticateAdmin,
  body('name').isString().notEmpty(),
  body('permissions').isArray(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, permissions } = req.body;
    const role = await Role.create({ name });
    if (permissions && permissions.length) {
      const permInstances = await Permission.findAll({ where: { id: permissions } });
      await role.setPermissions(permInstances);
    }
    res.status(201).json(role);
  } catch (error) {
    next(error);
  }
});

router.delete('/roles/:id', [
  authenticateAdmin,
  param('id').isInt(),
  validateRequest
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const role = await Role.findByPk(id);
    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    await role.destroy();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

// Use the error handler middleware
router.use(errorHandler);

export default router;
