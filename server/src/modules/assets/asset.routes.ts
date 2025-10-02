import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.js";
import { createAsset, listAssets, deleteAsset } from "./asset.controller.js";

const router = Router();

router.post("/", requireAuth, createAsset); // tambah asset
router.get("/", listAssets);               // lihat semua asset
router.delete("/:id", requireAuth, deleteAsset); // hapus asset (hanya creator)

export default router;
