import express from "express";
import { generatePDF } from "../controllers/pdf.controller.js";

const router = express.Router();
router.get("/:id", generatePDF);
export default router;
