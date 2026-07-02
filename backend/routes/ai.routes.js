import express from "express";
import { getStockRecommendation } from "../controllers/ai.controller.js";
const router = express.Router();
router.post("/recommend", getStockRecommendation);
export default router;
