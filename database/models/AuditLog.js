const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    action: { type: String, required: true, trim: true, index: true },
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
    },
    actor_role: { type: String, trim: true },
    target_type: { type: String, trim: true },
    target_id: { type: mongoose.Schema.Types.ObjectId, index: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
    ip_address: { type: String },
    user_agent: { type: String },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

// Append-only-ish: heavy index for compliance queries
auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ actor: 1, createdAt: -1 });
auditLogSchema.index({ action: 1, createdAt: -1 });

module.exports = mongoose.model("AuditLog", auditLogSchema);