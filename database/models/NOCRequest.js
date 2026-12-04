const mongoose = require("mongoose");

const nocRequestSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    purpose: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    documents_url: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
    faculty_comments: { type: String, trim: true, maxlength: 1000 },
    reviewed_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reviewed_at: { type: Date },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

nocRequestSchema.index({ student: 1, status: 1 });
nocRequestSchema.index({ reviewed_by: 1 });

module.exports = mongoose.model("NOCRequest", nocRequestSchema);