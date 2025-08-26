import { exec } from 'child_process';
import { Logger } from './logger';

export function backupDatabase() {
  const command = `pg_dump ${process.env.DATABASE_URL} > backup.sql`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      Logger.error('Error executing backup', error);
      return;
    }
    if (stderr) {
      Logger.warn('Backup stderr', stderr);
    }
    Logger.info('Database backup completed successfully.');
  });
}
