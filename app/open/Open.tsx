'use client';

import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';

const PdfViewer = dynamic(() => import('../components/pdfviewer'), {
  ssr: false,
  loading: () => <div>Завантаження PDF-переглядача...</div>,
});

export default function Open() {
  const searchParams = useSearchParams();
  const url = searchParams.get('path') || '';
  const urll = `/books/${url}.pdf`;

  return (
    <>
      <PdfViewer url={urll} />
    </>
  );
}