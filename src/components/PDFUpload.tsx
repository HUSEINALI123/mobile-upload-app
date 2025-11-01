import React, { useRef, useState } from 'react';

type Props = { onSigned: (url: string) => void };

export default function PDFUpload({ onSigned }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);

  async function uploadFile(file: File) {
    setLoading(true);
    try {
      const form = new FormData();
      form.append('file', file);

      const res = await fetch('http://localhost:5000/api/sign', {
        method: 'POST',
        body: form
      });

      if (!res.ok) throw new Error('Upload failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      onSigned(url);
    } catch (err) {
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }
    uploadFile(file);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        onChange={onFileChange}
        className="hidden"
      />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className={`px-6 py-2 rounded-lg text-white font-semibold transition 
          ${loading ? 'bg-gray-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
        {loading ? 'Uploading...' : 'Upload PDF'}
      </button>
      <p className="text-sm text-gray-500">Select a PDF from your mobile or desktop.</p>
    </div>
  );
}
