import express from "express";
import { createTaskController, getAllTasksController, updateTaskController, deleteTaskController } from "../controllers/task.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();

// POST /tasks
router.post("/", authMiddleware, createTaskController);

// GET /tasks
router.get("/", authMiddleware, getAllTasksController);

// PUT /tasks/:id
router.put("/:id", authMiddleware, updateTaskController);

export default router;

//delete task route
router.delete("/:id",authMiddleware, deleteTaskController);