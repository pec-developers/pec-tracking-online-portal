import { Router } from "express";
import { UserService } from "../services/user.service.js";

export const usersRouter = Router();

usersRouter.get("/", async (_req, res) => {
  try {
    const users = await UserService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal server error";
    res.status(500).json({ error: message });
  }
});
