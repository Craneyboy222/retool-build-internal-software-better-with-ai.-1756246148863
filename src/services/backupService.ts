import schedule from 'node-schedule';
import { exec } from 'child_process';

class BackupService {
  constructor() {
    this.scheduleDailyBackup();
  }

  private scheduleDailyBackup() {
    schedule.scheduleJob('0 0 * * *', () => {
      this.createBackup();
    });
  }

  public createBackup() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`Backup stderr: ${stderr}`);
        return;
      }
      console.log('Backup created successfully:', stdout);
    });
  }
}

export default new BackupService();