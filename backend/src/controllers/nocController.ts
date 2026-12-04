import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, sendError } from "../utils/responseHelper";
import { NOCRequest } from "../models/NOCRequest";
import { writeAuditLog } from "../services/auditService";
import { z } from "zod";

const createSchema = z.object({
  purpose: z.string().min(1).max(500),
  documents_url: z.string().optional(),
});

const updateSchema = z.object({
  status: z.enum(["pending", "approved", "rejected"]).optional(),
  faculty_comments: z.string().max(1000).optional(),
});

export const listNOCRequests = asyncHandler(async (req: Request, res: Response) => {
  const { student, status } = req.query as any;
  const filter: Record<string, unknown> = {};
  if (student) filter.student = student;
  if (status) filter.status = status;

  const requests = await NOCRequest.find(filter).populate("student reviewed_by", "full_name email role");
  sendSuccess(res, requests);
});

export const getNOCRequest = asyncHandler(async (req: Request, res: Response) => {
  const noc = await NOCRequest.findById(req.params.id).populate("student reviewed_by", "full_name email role");
  if (!noc) {
    sendError(res, "NOC request not found", 404);
    return;
  }
  sendSuccess(res, noc);
});

export const createNOCRequest = asyncHandler(async (req: Request, res: Response) => {
  const { purpose, documents_url } = createSchema.parse(req.body);
  const user = (req as any).user;

  const noc = await NOCRequest.create({ student: user.id, purpose, documents_url });

  await writeAuditLog({
    action: "NOC_CREATE",
    actor: user.id,
    actor_role: user.role,
    target_type: "NOCRequest",
    target_id: noc.id,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, noc, "NOC request created", 201);
});

export const updateNOCRequest = asyncHandler(async (req: Request, res: Response) => {
  const updates = updateSchema.parse(req.body);
  const user = (req as any).user;

  const noc = await NOCRequest.findById(req.params.id);
  if (!noc) {
    sendError(res, "NOC request not found", 404);
    return;
  }

  Object.assign(noc, updates, { reviewed_by: user.id, reviewed_at: new Date() });
  await noc.save();

  await writeAuditLog({
    action: "NOC_UPDATE",
    actor: user.id,
    actor_role: user.role,
    target_type: "NOCRequest",
    target_id: noc.id,
    metadata: updates,
    ip_address: req.ip,
    user_agent: req.get("user-agent"),
  });

  sendSuccess(res, noc, "NOC request updated");
});