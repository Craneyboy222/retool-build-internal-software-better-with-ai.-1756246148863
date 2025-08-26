export interface AuditLog {
  userId: string;
  action: string;
  timestamp: Date;
  details: string;
}