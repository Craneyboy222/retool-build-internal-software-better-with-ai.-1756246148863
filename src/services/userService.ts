import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';
import { logger } from '../utils/logger';

// Initialize PostgreSQL pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// User Service
class UserService {
  // User Registration
  static async register(req: Request, res: Response, next: NextFunction) {
    await body('email').isEmail().run(req);
    await body('password').isLength({ min: 6 }).run(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      const hash = await bcrypt.hash(password, 10);
      const result = await pool.query(
        'INSERT INTO Users (email, password) VALUES ($1, $2) RETURNING id',
        [email, hash]
      );
      return res.status(201).json({ userId: result.rows[0].id });
    } catch (err) {
      logger.error(`Error during user registration: ${err.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // User Login
  static async login(req: Request, res: Response, next: NextFunction) {
    await body('email').isEmail().run(req);
    await body('password').notEmpty().run(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      const result = await pool.query('SELECT id, password FROM Users WHERE email = $1', [email]);
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      const user = result.rows[0];
      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      return res.status(200).json({ token });
    } catch (err) {
      logger.error(`Error during user login: ${err.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Get User
  static async getUser(req: Request, res: Response, next: NextFunction) {
    const userId = req.user.id;
    try {
      const result = await pool.query('SELECT id, email FROM Users WHERE id = $1', [userId]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(200).json(result.rows[0]);
    } catch (err) {
      logger.error(`Error fetching user: ${err.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export default UserService;