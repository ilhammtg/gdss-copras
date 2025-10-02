import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/users/user.routes.js";
import assetRoutes from "./modules/assets/asset.routes.js";
import coprasRoutes from "./modules/copras/copras.routes.js";
import sessionRoutes from "./modules/sessions/session.routes.js";




export const createApp = () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Root
  app.get("/", (_req, res) => {
    res.json({ message: "🚀 GDSS COPRAS API is running", docs: "/health" });
  });

  // Healthcheck
  app.get("/health", (_req, res) => {
    res.json({ ok: true, env: env.NODE_ENV });
  });

  // 👇 Tambahkan ini
  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/assets", assetRoutes);
  app.use("/api/copras", coprasRoutes);
  app.use("/api/sessions", sessionRoutes);


  return app;
};
