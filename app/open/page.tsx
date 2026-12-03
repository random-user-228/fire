
"use client";

import { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

function Open() {
    const containerRef = useRef<HTMLDivElement>(null);
    const searchParams = useSearchParams();

    const path = searchParams.get("path") || "";
    const url = `/books/${path}.pdf`;

    useEffect(() => {
        if (!containerRef.current || !path) return;

        const container = containerRef.current;
        const script = document.createElement("script");

        script.type = "module";

        script.textContent = `
            import EmbedPDF from '/embedpdf/embedpdf.js';

            EmbedPDF.init({
                type: 'container',
                target: document.getElementById('pdf-viewer'),
                src: ${JSON.stringify(url)},
                wasmUrl: window.location.origin + '/embedpdf/pdfium.wasm',
                theme: { preference: 'system' }
            });
        `;

        document.body.appendChild(script);

        return () => {
            script.remove();
            container.innerHTML = "";
        };
    }, [url, path]);

    return (
        <div
            id="pdf-viewer"
            ref={containerRef}
            style={{
                height: "100dvh",
                width: "100%"
            }}
        />
    );
}

export default function Page() {
    return (
        <Suspense fallback={<div>Завантаження...</div>}>
            <Open />
        </Suspense>
    );
}
