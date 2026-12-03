import { Router } from "express";
import { createTask, deleteTask, getTaskById, getTasks, updateTask } from "../controllers/taskController.js";
import authMiddleware from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.mv.js";
import { taskSchema } from "../utils/schemas/index.js";

const router = Router();
router.use(authMiddleware);
router.get("/", getTasks);
router.get("/:id", getTaskById);
router.post("/", validate(taskSchema), createTask);
router.put("/:id", validate(taskSchema), updateTask);
router.delete("/:id", deleteTask);

export default router;
