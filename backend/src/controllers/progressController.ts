import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, sendError } from "../utils/responseHelper";
import { ProgressLog } from "../models/ProgressLog";
import { writeAuditLog } from "../services/auditService";
import { z } from "zod";

const createSchema = z.object({
  week_number: z.number().min(1).max(52),
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(3000),
  report_url: z.string().optional(),
});

const updateSchema = z.object({
  faculty_feedback: z.string().max(1000).optional(),
  marks: z.number().min(0).max(100).optional(),
});

export const listProgressLogs = asyncHandler(async (req: Request, res: Response) => {
  const { student, week_number } = req.query as any;
  const filter: Record<string, unknown> = {};
  if (student) filter.student = student;
  if (week_number) filter.week_number = Number(week_number);

  const logs = await ProgressLog.find(filter).populate("student", "full_name email role");
  sendSuccess(res, logs);
});

export const getProgressLog = asyncHandler(async (req: Request, res: Response) => {
  const log = await ProgressLog.findById(req.params.id).populate("student", "full_name email role");
  if (!log) {
    sendError(res, "Progress log not found", 404);
    return;
  }
  sendSuccess(res, log);
});

export const createProgressLog = asyncHandler(async (req: Request, res: Response) => {
  const { week_number, title, description, report_url } = createSchema.parse(req.body);
  const user = (req as any).user;

  const log = await ProgressLog.create({ student: user.id, week_number, title, description, report_url });

  await writeAuditLog({
    action: "PROGRESS_CREATE",
    actor: user.id,
    actor_role: user.role,
    target_type: "ProgressLog",
    target_id: log.id,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, log, "Progress log created", 201);
});

export const updateProgressLog = asyncHandler(async (req: Request, res: Response) => {
  const updates = updateSchema.parse(req.body);
  const user = (req as any).user;

  const log = await ProgressLog.findById(req.params.id);
  if (!log) {
    sendError(res, "Progress log not found", 404);
    return;
  }

  Object.assign(log, updates, { evaluated_at: new Date() });
  await log.save();

  await writeAuditLog({
    action: "PROGRESS_EVALUATE",
    actor: user.id,
    actor_role: user.role,
    target_type: "ProgressLog",
    target_id: log.id,
    metadata: updates,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, log, "Progress log updated");
});