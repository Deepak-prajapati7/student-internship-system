import mongoose, { Schema, Document, Model } from "mongoose";

export interface IInternshipApplication extends Document {
  student: mongoose.Types.ObjectId;
  company_name: string;
  role: string;
  start_date: Date;
  end_date: Date;
  offer_letter_url?: string;
  status: "pending" | "approved" | "rejected" | "revision_requested";
  coordinator_comments?: string;
  faculty_mentor?: mongoose.Types.ObjectId;
  documents: Array<{
    url: string;
    original_name: string;
    mime_type: string;
    size_bytes: number;
    uploaded_at: Date;
  }>;
}

const internshipApplicationSchema = new Schema<IInternshipApplication>(
  {
    student: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    company_name: { type: String, required: true, trim: true, maxlength: 200 },
    role: { type: String, required: true, trim: true, maxlength: 200 },
    start_date: { type: Date, required: true },
    end_date: { type: Date, required: true },
    offer_letter_url: { type: String, trim: true },
    status: { type: String, enum: ["pending", "approved", "rejected", "revision_requested"], default: "pending", index: true },
    coordinator_comments: { type: String, trim: true, maxlength: 1000 },
    faculty_mentor: { type: Schema.Types.ObjectId, ref: "User" },
    documents: [{ url: String, original_name: String, mime_type: String, size_bytes: Number, uploaded_at: { type: Date, default: Date.now } }],
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

internshipApplicationSchema.index({ student: 1, status: 1 });
internshipApplicationSchema.index({ faculty_mentor: 1, status: 1 });

export const InternshipApplication: Model<IInternshipApplication> = mongoose.model<IInternshipApplication>("InternshipApplication", internshipApplicationSchema);