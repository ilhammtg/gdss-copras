import { Router } from "express";
import { requireAuth, AuthRequest } from "../../middlewares/auth.js";
import { User } from "./user.model.js";

const router = Router();

router.get("/me", requireAuth, async (req: AuthRequest, res) => {
  const user = await User.findById(req.user?.sub).select("-password_hash");
  res.json({ user });
});

export default router;
