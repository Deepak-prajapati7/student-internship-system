import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/responseHelper";
import { AuditLog } from "../models/AuditLog";

export const listAuditLogs = asyncHandler(async (req: Request, res: Response) => {
  const { action, actor, page = "1", limit = "50" } = req.query as any;
  const filter: Record<string, unknown> = {};
  if (action) filter.action = action;
  if (actor) filter.actor = actor;

  const logs = await AuditLog.find(filter)
    .populate("actor", "full_name email role")
    .sort({ createdAt: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));
  sendSuccess(res, logs);
});