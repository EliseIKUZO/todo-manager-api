import express from "express";
import { registerUserController, loginUserController } from "../controllers/user.controller.js";

const router = express.Router();

// POST /users/register
router.post("/register", registerUserController);

// POST /users/login
router.post("/login", loginUserController);

export default router;