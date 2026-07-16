/**
 * Client-side export of the live crest SVG node — no server, no raster
 * assets. SVG downloads serialize the DOM node; PNG renders the same
 * serialized SVG to a 1024×1024 canvas.
 */

const EXPORT_SIZE = 1024;

/** Clone the live SVG and make it self-contained (xmlns, size, backdrop). */
function serializeSvg(svgEl: SVGSVGElement, paper: string): string {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(EXPORT_SIZE));
  clone.setAttribute("height", String(EXPORT_SIZE));
  const backdrop = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  backdrop.setAttribute("width", "200");
  backdrop.setAttribute("height", "200");
  backdrop.setAttribute("fill", paper);
  clone.insertBefore(backdrop, clone.firstChild);
  return new XMLSerializer().serializeToString(clone);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadSvg(svgEl: SVGSVGElement, paper: string) {
  const text = serializeSvg(svgEl, paper);
  downloadBlob(new Blob([text], { type: "image/svg+xml" }), "kamon.svg");
}

export function downloadPng(svgEl: SVGSVGElement, paper: string): Promise<void> {
  const text = serializeSvg(svgEl, paper);
  const svgUrl = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(svgUrl);
      const canvas = document.createElement("canvas");
      canvas.width = EXPORT_SIZE;
      canvas.height = EXPORT_SIZE;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("canvas 2d context unavailable"));
      ctx.drawImage(img, 0, 0, EXPORT_SIZE, EXPORT_SIZE);
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error("PNG encoding failed"));
        downloadBlob(blob, "kamon.png");
        resolve();
      }, "image/png");
    };
    img.onerror = () => {
      URL.revokeObjectURL(svgUrl);
      reject(new Error("could not rasterize SVG"));
    };
    img.src = svgUrl;
  });
}
