import { Router } from "express";
import * as userController from "../controllers/userController";
import { authenticate, requireRole } from "../middleware/authMiddleware";

const router = Router();

router.use(authenticate);
router.get("/", requireRole("ADMIN"), userController.listUsers);
router.get("/:id", userController.getUser);
router.patch("/:id", requireRole("ADMIN"), userController.updateUser);
router.delete("/:id", requireRole("ADMIN"), userController.deleteUser);

export default router;