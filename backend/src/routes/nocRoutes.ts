import { Router } from "express";
import * as nocController from "../controllers/nocController";
import { authenticate, requireRole } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate);
router.get("/", nocController.listNOCRequests);
router.get("/:id", nocController.getNOCRequest);
router.post("/", requireRole("STUDENT"), nocController.createNOCRequest);
router.patch("/:id", requireRole("FACULTY"), nocController.updateNOCRequest);

export default router;