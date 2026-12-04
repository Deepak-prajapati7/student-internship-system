import { Router } from "express";
import * as applicationController from "../controllers/applicationController";
import { authenticate, requireRole } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate);
router.get("/", applicationController.listApplications);
router.get("/:id", applicationController.getApplication);
router.post("/", requireRole("STUDENT"), applicationController.createApplication);
router.patch("/:id", requireRole("COORDINATOR"), applicationController.updateApplication);
router.delete("/:id", requireRole("STUDENT"), applicationController.deleteApplication);

export default router;