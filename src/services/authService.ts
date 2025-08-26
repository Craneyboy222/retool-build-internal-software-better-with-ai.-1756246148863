import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { promisify } from 'util';
import { User } from '../models/user';
import { ErrorHandler } from '../utils/errorHandler';
import { logger } from '../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

interface JwtPayload {
  id: string;
  iat: number;
  exp: number;
}

export class AuthService {
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;

      // Validate request
      if (!email || !password) {
        return next(new ErrorHandler(400, 'Email and password are required'));
      }

      // Find user and validate password
      const user = await User.findOne({ where: { email } });
      if (!user || !(await user.isValidPassword(password))) {
        return next(new ErrorHandler(401, 'Invalid email or password'));
      }

      // Generate JWT
      const token = jwt.sign({ id: user.id }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
      });

      res.status(200).json({
        status: 'success',
        token,
      });
    } catch (error) {
      logger.error('Error during login', error);
      next(new ErrorHandler(500, 'Internal Server Error'));
    }
  }

  static async protect(req: Request, res: Response, next: NextFunction) {
    try {
      // Get token and check if it exists
      let token;
      if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
      ) {
        token = req.headers.authorization.split(' ')[1];
      }

      if (!token) {
        return next(new ErrorHandler(401, 'You are not logged in'));
      }

      // Verify token
      const decoded = (await promisify(jwt.verify)(token, JWT_SECRET)) as JwtPayload;

      // Check if user still exists
      const currentUser = await User.findByPk(decoded.id);
      if (!currentUser) {
        return next(new ErrorHandler(401, 'The user belonging to this token no longer exists'));
      }

      // Grant access to protected route
      req.user = currentUser;
      next();
    } catch (error) {
      logger.error('Error during token verification', error);
      next(new ErrorHandler(401, 'Invalid or expired token'));
    }
  }
}
