import { Request, Response } from "express";
import { Asset } from "./asset.model.js";
import { AuthRequest } from "../../middlewares/auth.js";

export const createAsset = async (req: AuthRequest, res: Response) => {
  try {
    const { symbol, name, type, financial_data } = req.body;
    const asset = await Asset.create({
      symbol,
      name,
      type,
      financial_data,
      created_by: req.user?.sub,
    });
    res.status(201).json({ asset });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const listAssets = async (_req: Request, res: Response) => {
  const assets = await Asset.find().populate("created_by", "email name");
  res.json({ assets });
};

export const deleteAsset = async (req: AuthRequest, res: Response) => {
  try {
    const asset = await Asset.findOneAndDelete({
      _id: req.params.id,
      created_by: req.user?.sub,
    });
    if (!asset) {
      return res.status(404).json({ error: "Asset not found or not authorized" });
    }
    res.json({ message: "Asset deleted", asset });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
