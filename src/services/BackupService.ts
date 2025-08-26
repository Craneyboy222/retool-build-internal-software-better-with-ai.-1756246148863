import { exec } from 'child_process';

class BackupService {
  async backup(): Promise<void> {
    const backupCommand = 'pg_dump $DATABASE_URL > backup.sql';
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error', error);
        throw error;
      }
      console.log('Backup created successfully');
    });
  }

  async restore(): Promise<void> {
    const restoreCommand = 'psql $DATABASE_URL < backup.sql';
    exec(restoreCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Restore error', error);
        throw error;
      }
      console.log('Backup restored successfully');
    });
  }
}

export default new BackupService();