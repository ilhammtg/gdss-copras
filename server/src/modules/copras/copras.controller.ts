import { Request, Response } from "express";
import { coprasCalculate, Criterion, Alternative } from "./copras.service.js";

export const calculateCopras = (req: Request, res: Response) => {
  try {
    const { criteria, alternatives } = req.body as {
      criteria: Criterion[];
      alternatives: Alternative[];
    };

    const result = coprasCalculate(criteria, alternatives);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
