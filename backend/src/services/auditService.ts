import { AuditLog } from "../models/AuditLog";

export const writeAuditLog = async ({
  action,
  actor,
  actor_role,
  target_type,
  target_id,
  metadata,
  ip_address,
  user_agent,
}: {
  action: string;
  actor?: string;
  actor_role?: string;
  target_type?: string;
  target_id?: string;
  metadata?: Record<string, unknown>;
  ip_address?: string;
  user_agent?: string;
}) => {
  await AuditLog.create({
    action,
    actor,
    actor_role,
    target_type,
    target_id,
    metadata: metadata || {},
    ip_address,
    user_agent,
  });
};