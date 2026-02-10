import { Router } from "express";
import { success } from "../utils/response.util.js";

const router = Router();

router.get("/", (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL
  });
});

export default router;
