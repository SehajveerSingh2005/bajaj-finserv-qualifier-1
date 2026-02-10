import { Router } from "express";
import { processBFHL } from "../controllers/bfhl.controller.js";

const router = Router();
router.post("/", processBFHL);

export default router;
