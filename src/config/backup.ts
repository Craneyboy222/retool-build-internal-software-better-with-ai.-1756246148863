export const BackupConfig = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  backupTime: '02:00', // Time of the day the backup should run
  storageLocation: '/var/backups', // Local or cloud storage path
  retentionPeriodDays: 30, // Number of days to retain backups
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY, // Encryption key for secure backups
  notificationEmail: 'admin@example.com' // Email to notify on backup success/failure
};