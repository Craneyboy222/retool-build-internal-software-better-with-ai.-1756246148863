import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async create(auditLog: AuditLog): Promise<AuditLog> {
    try {
      const result = await this.pool.query(
        'INSERT INTO audit_logs (action, user_id, timestamp, details) VALUES ($1, $2, $3, $4) RETURNING *',
        [auditLog.action, auditLog.user_id, auditLog.timestamp, auditLog.details]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Database error');
    }
  }

  async findByUserId(userId: string): Promise<AuditLog[]> {
    try {
      const result = await this.pool.query('SELECT * FROM audit_logs WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding audit logs by user ID:', error);
      throw new Error('Database error');
    }
  }
}
