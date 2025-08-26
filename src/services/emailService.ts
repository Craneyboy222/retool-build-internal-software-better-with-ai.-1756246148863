import nodemailer from 'nodemailer';
import { Logger } from '../utils/Logger';

export class EmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  public async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject,
        text,
      });
      Logger.info(`Email sent to ${to}`);
    } catch (error) {
      Logger.error('Error sending email', error);
      throw error;
    }
  }
}
