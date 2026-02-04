import express from "express";
import multer from "multer";
import { uploadPDF } from "../controllers/pdfController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/upload",
  authMiddleware,
  upload.single("pdf"),
  uploadPDF
);

export default router;



