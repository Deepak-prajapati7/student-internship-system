import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAuditLog extends Document {
  action: string;
  actor?: mongoose.Types.ObjectId;
  actor_role?: string;
  target_type?: string;
  target_id?: mongoose.Types.ObjectId;
  metadata: Record<string, unknown>;
  ip_address?: string;
  user_agent?: string;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    action: { type: String, required: true, trim: true, index: true },
    actor: { type: Schema.Types.ObjectId, ref: "User", index: true },
    actor_role: { type: String, trim: true },
    target_type: { type: String, trim: true },
    target_id: { type: Schema.Types.ObjectId, index: true },
    metadata: { type: Schema.Types.Mixed, default: {} },
    ip_address: { type: String },
    user_agent: { type: String },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ actor: 1, createdAt: -1 });
auditLogSchema.index({ action: 1, createdAt: -1 });

export const AuditLog: Model<IAuditLog> = mongoose.model<IAuditLog>("AuditLog", auditLogSchema);