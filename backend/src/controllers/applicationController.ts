import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, sendError } from "../utils/responseHelper";
import { InternshipApplication } from "../models/InternshipApplication";
import { writeAuditLog } from "../services/auditService";
import { z } from "zod";

const createSchema = z.object({
  company_name: z.string().min(1).max(200),
  role: z.string().min(1).max(200),
  start_date: z.coerce.date(),
  end_date: z.coerce.date(),
});

const updateSchema = z.object({
  status: z.enum(["pending", "approved", "rejected", "revision_requested"]).optional(),
  coordinator_comments: z.string().max(1000).optional(),
  faculty_mentor: z.string().optional(),
});

export const listApplications = asyncHandler(async (req: Request, res: Response) => {
  const { student, status, faculty_mentor } = req.query as any;
  const filter: Record<string, unknown> = {};
  if (student) filter.student = student;
  if (status) filter.status = status;
  if (faculty_mentor) filter.faculty_mentor = faculty_mentor;

  const apps = await InternshipApplication.find(filter).populate("student faculty_mentor", "full_name email role");
  sendSuccess(res, apps);
});

export const getApplication = asyncHandler(async (req: Request, res: Response) => {
  const app = await InternshipApplication.findById(req.params.id).populate("student faculty_mentor", "full_name email role");
  if (!app) {
    sendError(res, "Application not found", 404);
    return;
  }
  sendSuccess(res, app);
});

export const createApplication = asyncHandler(async (req: Request, res: Response) => {
  const { company_name, role, start_date, end_date } = createSchema.parse(req.body);
  const user = (req as any).user;

  const app = await InternshipApplication.create({
    student: user.id,
    company_name,
    role,
    start_date,
    end_date,
  });

  await writeAuditLog({
    action: "APPLICATION_CREATE",
    actor: user.id,
    actor_role: user.role,
    target_type: "InternshipApplication",
    target_id: app.id,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, app, "Application created", 201);
});

export const updateApplication = asyncHandler(async (req: Request, res: Response) => {
  const updates = updateSchema.parse(req.body);
  const user = (req as any).user;

  const app = await InternshipApplication.findById(req.params.id);
  if (!app) {
    sendError(res, "Application not found", 404);
    return;
  }

  Object.assign(app, updates);
  await app.save();

  await writeAuditLog({
    action: "APPLICATION_UPDATE",
    actor: user.id,
    actor_role: user.role,
    target_type: "InternshipApplication",
    target_id: app.id,
    metadata: updates,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, app, "Application updated");
});

export const deleteApplication = asyncHandler(async (req: Request, res: Response) => {
  const app = await InternshipApplication.findByIdAndDelete(req.params.id);
  if (!app) {
    sendError(res, "Application not found", 404);
    return;
  }
  sendSuccess(res, null, "Application deleted");
});