const mongoose = require("mongoose");

const internshipApplicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company_name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    role: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    start_date: { type: Date, required: true },
    end_date: { type: Date, required: true },
    offer_letter_url: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "revision_requested"],
      default: "pending",
      index: true,
    },
    coordinator_comments: { type: String, trim: true, maxlength: 1000 },
    faculty_mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    documents: [
      {
        url: String,
        original_name: String,
        mime_type: String,
        size_bytes: Number,
        uploaded_at: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

internshipApplicationSchema.index({ student: 1, status: 1 });
internshipApplicationSchema.index({ faculty_mentor: 1, status: 1 });

module.exports = mongoose.model("InternshipApplication", internshipApplicationSchema);