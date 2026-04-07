import fs from "fs";
import path from "path";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import pdfPoppler from "pdf-poppler";
import Tesseract from "tesseract.js";

export const extractTextFromPDF = async (filePath) => {
  if (!filePath) {
    throw new Error("PDF file path is required.");
  }
  if (!fs.existsSync(filePath)) {
    throw new Error("Uploaded PDF file not found on server.");
  }

  const fileBuffer = fs.readFileSync(filePath);
  if (!fileBuffer || fileBuffer.length === 0) {
    throw new Error("Uploaded PDF file is empty.");
  }

  const data = new Uint8Array(fileBuffer);

  const pdf = await pdfjsLib.getDocument({ data }).promise;

  let text = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();

    const strings = content.items.map((item) => item.str);
    text += strings.join(" ") + "\n";
  }

  text = text.trim();

  // Falling back to OCR if text is empty or very short
  if (text.length < 10) {
    console.log("Using PDF parse: Extracted text is empty or too short. Falling back to OCR.");

    const tempDir = path.join(process.cwd(), "uploads", "temp_pdf_images");
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const fileBase = path.basename(filePath, path.extname(filePath));
    const prefix = `${fileBase}_ocr`;

    const opts = {
      format: "jpeg",
      out_dir: tempDir,
      out_prefix: prefix,
      page: null,
    };

    try {
      await pdfPoppler.convert(filePath, opts);

      const files = fs
        .readdirSync(tempDir)
        .filter((f) => f.startsWith(prefix) && f.endsWith(".jpg"));

      let ocrText = "";
      for (const file of files) {
        const imagePath = path.join(tempDir, file);
        console.log(`Running OCR on ${file}...`);
        
        // Use eng+hin to support Hindi and English
        const {
          data: { text: recognizedText },
        } = await Tesseract.recognize(imagePath, "eng+hin");
        
        ocrText += recognizedText + "\n";

        fs.unlinkSync(imagePath);
      }

      text = ocrText.trim();
      console.log("OCR Extracted Text Length:", text.length);
    } catch (ocrError) {
      console.error("OCR Fallback failed:", ocrError);
      
      // Cleanup files
      try {
        const files = fs
          .readdirSync(tempDir)
          .filter((f) => f.startsWith(prefix) && f.endsWith(".jpg"));
        for (const file of files) {
          fs.unlinkSync(path.join(tempDir, file));
        }
      } catch (cleanError) {}
    }
  } else {
    console.log("Using PDF parse: Successfully extracted text natively.");
  }

  if (text.length < 10) {
    throw new Error("The PDF contains no readable text or OCR failed (it might be a scanned image with low resolution).");
  }

  return text;
};



