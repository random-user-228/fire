
'use client'

import dynamic from 'next/dynamic'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

const PDFViewer = dynamic(
  () => import('@embedpdf/viewer-react').then(({ PDFViewer }) => PDFViewer),
  { ssr: false }
)

function OpenPDF() {
  const path = useSearchParams().get('path')

  if (!path) return null

  return (
    <div className="pdf-viewer fixed inset-0">
    <PDFViewer
      src={`/books/${path}.pdf`}
      style={{ width: '100%', height: '100dvh' }}
      
    />
    </div>
  )
}

export default function Open() {
  return (
    <Suspense fallback={null}>
      <OpenPDF />
    </Suspense>
  )
}