import cors from 'cors';

export const corsOptions = {
  origin: 'https://yourdomain.com',
  optionsSuccessStatus: 200,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE'
};

export const corsMiddleware = cors(corsOptions);