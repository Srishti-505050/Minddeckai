import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { uploadPDF } from "../controllers/pdfController.js";

const router = express.Router();

router.post(
  "/upload",
  authMiddleware,
  upload.single("pdf"),
  uploadPDF
);

export default router;
