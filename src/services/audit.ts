import { AuditLog } from '../types/security';
import { insertAuditLog } from '../database';

export const logSecurityEvent = async (log: AuditLog) => {
  await insertAuditLog(log);
};