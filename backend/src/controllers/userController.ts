import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, sendError } from "../utils/responseHelper";
import { User } from "../models/User";
import { writeAuditLog } from "../services/auditService";
import { z } from "zod";

const updateUserSchema = z.object({
  full_name: z.string().min(1).max(100).optional(),
  department: z.string().optional(),
  role: z.enum(["STUDENT", "FACULTY", "COORDINATOR", "ADMIN"]).optional(),
  status: z.enum(["active", "inactive", "pending"]).optional(),
});

export const listUsers = asyncHandler(async (req: Request, res: Response) => {
  const { role, status, page = "1", limit = "20" } = req.query as any;
  const filter: Record<string, unknown> = {};
  if (role) filter.role = role;
  if (status) filter.status = status;

  const users = await User.find(filter)
    .select("-password")
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));
  sendSuccess(res, users);
});

export const getUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) {
    sendError(res, "User not found", 404);
    return;
  }
  sendSuccess(res, user);
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const updates = updateUserSchema.parse(req.body);
  const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select("-password");
  if (!user) {
    sendError(res, "User not found", 404);
    return;
  }
  sendSuccess(res, user, "User updated");
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    sendError(res, "User not found", 404);
    return;
  }
  sendSuccess(res, null, "User deleted");
});