import React, { Suspense, useState } from 'react';
import PDFUpload from './components/PDFUpload';

const PDFViewerLazy = React.lazy(() => import('./components/PDFViewerLazy'));

export default function App() {
  const [signedUrl, setSignedUrl] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-indigo-50 to-white p-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-indigo-600">PDF Signature UI</h1>
      </header>

      <main className="w-full max-w-lg space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <PDFUpload onSigned={setSignedUrl} />
        </div>

        {signedUrl && (
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-3 text-indigo-600">Signed PDF</h2>
            <Suspense fallback={<div className="text-gray-500">Loading PDF viewer...</div>}>
              <PDFViewerLazy fileUrl={signedUrl} />
            </Suspense>
          </div>
        )}
      </main>
    </div>
  );
}