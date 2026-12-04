import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProgressLog extends Document {
  student: mongoose.Types.ObjectId;
  week_number: number;
  title: string;
  description: string;
  report_url?: string;
  faculty_feedback?: string;
  marks?: number;
  submitted_at: Date;
  evaluated_at?: Date;
}

const progressLogSchema = new Schema<IProgressLog>(
  {
    student: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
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

progressLogSchema.index({ student: 1, week_number: 1 }, { unique: true });
progressLogSchema.index({ student: 1, submitted_at: -1 });

export const ProgressLog: Model<IProgressLog> = mongoose.model<IProgressLog>("ProgressLog", progressLogSchema);