class AppError extends Error {
  constructor(public message: string, public statusCode: number, public isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
  }
}

export const handleError = (err: AppError, res: any) => {
  const { message, statusCode } = err;
  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message
  });
};

export default AppError;
