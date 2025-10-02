import { Request, Response } from "express";
import * as AuthService from "./auth.service.js";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, name, password } = req.body;
    const user = await AuthService.register(email, name, password);
    res.status(201).json({ user });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await AuthService.login(email, password);
    res.json({ user, token });
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
};
