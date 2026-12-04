import { Router } from "express";
import * as progressController from "../controllers/progressController";
import { authenticate, requireRole } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate);
router.get("/", progressController.listProgressLogs);
router.get("/:id", progressController.getProgressLog);
router.post("/", requireRole("STUDENT"), progressController.createProgressLog);
router.patch("/:id", requireRole("FACULTY"), progressController.updateProgressLog);

export default router;