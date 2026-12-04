import mongoose, { Schema, Document, Model } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
  email: string;
  password: string;
  full_name: string;
  role: "STUDENT" | "FACULTY" | "COORDINATOR" | "ADMIN";
  department?: string;
  student_id?: string;
  employee_id?: string;
  avatar_url?: string;
  status: "active" | "inactive" | "pending";
  last_login_at?: Date;
  email_verified: boolean;
  reset_password_token?: string;
  reset_password_expires?: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    full_name: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, enum: ["STUDENT", "FACULTY", "COORDINATOR", "ADMIN"], required: true },
    department: { type: String, trim: true },
    student_id: { type: String, trim: true, uppercase: true },
    employee_id: { type: String, trim: true, uppercase: true },
    avatar_url: { type: String },
    status: { type: String, enum: ["active", "inactive", "pending"], default: "active" },
    last_login_at: { type: Date },
    email_verified: { type: Boolean, default: false },
    reset_password_token: { type: String, select: false },
    reset_password_expires: { type: Date, select: false },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ role: 1, status: 1 });
userSchema.index({ student_id: 1 }, { unique: true, sparse: true });
userSchema.index({ employee_id: 1 }, { unique: true, sparse: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err as Error);
  }
});

userSchema.methods.comparePassword = async function (candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.reset_password_token;
  delete user.reset_password_expires;
  return user;
};

export const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);