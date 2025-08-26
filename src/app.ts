import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';
import projectRoutes from './routes/projects';
import connectionRoutes from './routes/connections';
import componentRoutes from './routes/components';
import aiRoutes from './routes/ai';
import authRoutes from './routes/auth';

const app = express();

app.use(helmet());
app.use(cors());
app.use(bodyParser.json());

app.use('/api/projects', projectRoutes);
app.use('/api/connections', connectionRoutes);
app.use('/api/components', componentRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);

export default app;