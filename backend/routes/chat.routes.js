import express from "express";
import { chatWithGroq } from "../controllers/chat.controller.js";

const router = express.Router();

router.post("/chat", chatWithGroq);

export default router;