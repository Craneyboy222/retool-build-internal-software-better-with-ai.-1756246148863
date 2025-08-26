import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { getUserByEmail, validatePassword } from '../services/userService';
import { logError } from '../services/logService';

const router = express.Router();

// Secret key for JWT, should be stored in a secure location like environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Login route
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Invalid email format'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      // Fetch user by email
      const user = await getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Validate password
      const isPasswordValid = await validatePassword(user, password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Generate JWT
      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

      return res.status(200).json({ token });
    } catch (error) {
      logError(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Logout route
router.post('/logout', (req: Request, res: Response) => {
  // For a stateless JWT-based authentication, logout is typically handled client-side by destroying the token
  return res.status(200).json({ message: 'Logout successful' });
});

// Error handling middleware
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logError(err);
  res.status(500).json({ message: 'An unexpected error occurred' });
});

export default router;
