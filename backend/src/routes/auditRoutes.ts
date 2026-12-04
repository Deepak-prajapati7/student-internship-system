import { Router } from "express";
import * as auditController from "../controllers/auditController";
import { authenticate, requireRole } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate, requireRole("ADMIN"));
router.get("/", auditController.listAuditLogs);

export default router;