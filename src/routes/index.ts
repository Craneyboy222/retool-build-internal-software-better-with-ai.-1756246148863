import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';
import usersRoutes from './users';

const router = express.Router();

router.use('/api', apiRoutes);
router.use('/auth', authRoutes);
router.use('/users', usersRoutes);

export default router;