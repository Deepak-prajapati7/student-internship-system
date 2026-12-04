import mongoose, { Schema, Document, Model } from "mongoose";

export interface INOCRequest extends Document {
  student: mongoose.Types.ObjectId;
  purpose: string;
  documents_url?: string;
  status: "pending" | "approved" | "rejected";
  faculty_comments?: string;
  reviewed_by?: mongoose.Types.ObjectId;
  reviewed_at?: Date;
}

const nocRequestSchema = new Schema<INOCRequest>(
  {
    student: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    purpose: { type: String, required: true, trim: true, maxlength: 500 },
    documents_url: { type: String, trim: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending", index: true },
    faculty_comments: { type: String, trim: true, maxlength: 1000 },
    reviewed_by: { type: Schema.Types.ObjectId, ref: "User" },
    reviewed_at: { type: Date },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

nocRequestSchema.index({ student: 1, status: 1 });
nocRequestSchema.index({ reviewed_by: 1 });

export const NOCRequest: Model<INOCRequest> = mongoose.model<INOCRequest>("NOCRequest", nocRequestSchema);