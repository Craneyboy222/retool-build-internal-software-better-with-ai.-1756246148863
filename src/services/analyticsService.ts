import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { Log } from '../entities/Log';

class AnalyticsService {
  public async trackEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const { event, userId, projectId } = req.body;
      const logRepository = getRepository(Log);
      const newLog = logRepository.create({ event, userId, projectId });
      await logRepository.save(newLog);
      res.status(201).json(newLog);
    } catch (error) {
      next(error);
    }
  }

  public async getProjectLogs(req: Request, res: Response, next: NextFunction) {
    try {
      const { projectId } = req.params;
      const logRepository = getRepository(Log);
      const logs = await logRepository.find({ where: { projectId } });
      res.json(logs);
    } catch (error) {
      next(error);
    }
  }

  public async getUserActivity(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params;
      const logRepository = getRepository(Log);
      const logs = await logRepository.find({ where: { userId } });
      res.json(logs);
    } catch (error) {
      next(error);
    }
  }
}

export default new AnalyticsService();