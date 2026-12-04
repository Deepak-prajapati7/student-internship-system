const mongoose = require("mongoose");

const progressLogSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    week_number: { type: Number, required: true, min: 1, max: 52 },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    report_url: { type: String, trim: true },
    faculty_feedback: { type: String, trim: true, maxlength: 1000 },
    marks: { type: Number, min: 0, max: 100 },
    submitted_at: { type: Date, default: Date.now },
    evaluated_at: { type: Date },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

// Ensure one log per student per week
progressLogSchema.index({ student: 1, week_number: 1 }, { unique: true });
progressLogSchema.index({ student: 1, submitted_at: -1 });

module.exports = mongoose.model("ProgressLog", progressLogSchema);