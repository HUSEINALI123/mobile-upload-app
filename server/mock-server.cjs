const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const cors = require("cors");
const { PDFDocument, rgb, StandardFonts } = require("pdf-lib");

const app = express();
const upload = multer({ dest: "uploads/" });
const PORT = 5000;

app.use(cors());

app.post("/api/sign", upload.single("file"), async (req, res) => {
  try {
    const filePath = req.file.path;
    const originalPdf = fs.readFileSync(filePath);

    // Load PDF
    const pdfDoc = await PDFDocument.load(originalPdf);

    // Embed font
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    // Add "Signed" text to each page
    pdfDoc.getPages().forEach((page) => {
      const { width, height } = page.getSize();
      page.drawText("Signed by the Mock Server", {
        x: 50,
        y: 40, // bottom area
        size: 12,
        font,
        color: rgb(0.1, 0.5, 0.1),
      });
    });

    // Save new signed PDF
    const signedPdfBytes = await pdfDoc.save();

    // Send as PDF response
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="signed.pdf"');
    res.setHeader("Access-Control-Allow-Origin", "*"); // important for blob fetch
    res.send(Buffer.from(signedPdfBytes));

    // Clean up uploaded file
    fs.unlinkSync(filePath);
  } catch (error) {
    console.error("Mock signing failed:", error);
    res.status(500).json({ error: "Failed to sign PDF" });
  }
});

app.listen(PORT, () => {
  console.log(`Mock signing server listening at http://localhost:${PORT}`);
});
