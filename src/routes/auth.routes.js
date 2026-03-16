import { Router } from "express";

import * as authController from "../controllers/auth.controller.js";

const authRouter = Router();

// POST /api/auth/register
authRouter.post("/register", authController.register);

// POST /api/auth/login
authRouter.post("/login", authController.login);

// GET /api/auth/me
authRouter.get("/me", authController.getMe);

// POST /api/auth/refresh
authRouter.post("/refresh", authController.refreshToken);

// POST /api/auth/logout
authRouter.post("/logout", authController.logout);

// POST /api/auth/logout-all
authRouter.post("/logout-all", authController.logoutAll);

export default authRouter;