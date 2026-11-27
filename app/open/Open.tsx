'use client';

import { PDFViewer } from '@embedpdf/viewer-react';

export default function PdfViewer({ url }: { url: string }) {
  return (
    <div className="w-full h-screen">
      <PDFViewer
        src={url}
      />
    </div>
  );
}