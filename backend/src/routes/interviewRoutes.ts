import { Router } from "express";
import { handleAsk } from "../controllers/interviewController";

const router = Router();

router.post("/ask", handleAsk);

export default router;
