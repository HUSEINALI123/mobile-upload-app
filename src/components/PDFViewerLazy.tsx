import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc =
  `//unpkg.com/pdfjs-dist@2.16.105/build/pdf.worker.min.js`;

export default function PDFViewerLazy({ fileUrl }: { fileUrl: string }) {
  const [error, setError] = useState<string | null>(null);

  if (error) {
    return (
      <div className="text-center text-red-500 p-4">
        {error}
      </div>
    );
  }

  return (
    <div className="w-full overflow-auto border rounded-lg shadow-inner p-2 text-center">
      <Document
        file={fileUrl}
        onLoadError={(err) => {
          console.error("React-PDF load error:", err);
          setError("Invalid PDF structure or corrupted data.");
        }}
        loading={<p className="text-gray-500">Rendering PDF...</p>}
      >
        <Page
          pageNumber={1}
          width={window.innerWidth * 0.85}
          renderTextLayer={false}
          renderAnnotationLayer={false}
        />
      </Document>

      <div className="mt-3">
        <a
          href={fileUrl}
          target="_blank"
          rel="noreferrer"
          className="text-indigo-600 hover:underline text-sm"
        >
          Open in new tab
        </a>
      </div>
    </div>
  );
}
