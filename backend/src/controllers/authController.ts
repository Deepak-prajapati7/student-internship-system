import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, sendError } from "../utils/responseHelper";
import { User } from "../models/User";
import { signAccessToken, signRefreshToken } from "../services/tokenService";
import { writeAuditLog } from "../services/auditService";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  full_name: z.string().min(1).max(100),
  role: z.enum(["STUDENT"]),
  department: z.string().optional(),
  student_id: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { email, password, full_name, role, department, student_id } = registerSchema.parse(req.body);

  const existing = await User.findOne({ email });
  if (existing) {
    sendError(res, "Email already registered", 409);
    return;
  }

  const user = await User.create({ email, password, full_name, role: "STUDENT", department, student_id });

  await writeAuditLog({
    action: "USER_REGISTER",
    actor: user.id,
    actor_role: user.role,
    target_type: "User",
    target_id: user.id,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, { id: user.id, email: user.email, role: user.role }, "Registration successful", 201);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = loginSchema.parse(req.body);

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    sendError(res, "Invalid email or password", 401);
    return;
  }

  if (user.status !== "active") {
    sendError(res, "Account is not active", 403);
    return;
  }

  user.last_login_at = new Date();
  await user.save();

  const accessToken = signAccessToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = signRefreshToken({ id: user.id, email: user.email, role: user.role });

  res.cookie("token", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });

  await writeAuditLog({
    action: "USER_LOGIN",
    actor: user.id,
    actor_role: user.role,
    target_type: "User",
    target_id: user.id,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, {
    user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role },
    token: accessToken,
    refreshToken,
  }, "Login successful");
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie("token");
  sendSuccess(res, null, "Logged out");
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById((req as any).user?.id);
  if (!user) {
    sendError(res, "User not found", 404);
    return;
  }
  sendSuccess(res, user);
});