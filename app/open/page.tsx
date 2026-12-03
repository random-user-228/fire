
"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

export default function Open() {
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
            import EmbedPDF from 'https://cdn.jsdelivr.net/npm/@embedpdf/snippet@2/dist/embedpdf.js';

            EmbedPDF.init({
                type: 'container',
                target: document.getElementById('pdf-viewer'),
                src: ${JSON.stringify(url)},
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
            style={{ height: "100dvh", width: "100%" }}
        />
    );
}
