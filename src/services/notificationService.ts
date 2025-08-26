import { Request, Response, NextFunction } from 'express';
import { Notification } from '../models/Notification';
import { Logger } from '../utils/Logger';

export class NotificationService {
  public async sendNotification(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId, message } = req.body;
      // Assume we have a method to send real-time notifications
      const notification = new Notification();
      notification.userId = userId;
      notification.message = message;
      await notification.save();
      Logger.info('Notification sent successfully');
      res.status(200).json({ message: 'Notification sent successfully' });
    } catch (error) {
      Logger.error('Error sending notification', error);
      next(error);
    }
  }

  public async getNotificationsByUserId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId } = req.params;
      const notifications = await Notification.find({ where: { userId } });
      res.status(200).json(notifications);
    } catch (error) {
      Logger.error('Error fetching notifications by user ID', error);
      next(error);
    }
  }
}
