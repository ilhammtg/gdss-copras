import { Router } from "express";
import { calculateCopras } from "./copras.controller.js";

const router = Router();

router.post("/calculate", calculateCopras);

export default router;
