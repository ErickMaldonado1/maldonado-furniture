/**
 * Lightweight inline SVG blur placeholder for Next.js <Image placeholder="blur" />
 * Eliminates layout shift (CLS) and blank image flashes on 4G mobile connections.
 */
const WARM_SHIMMER_SVG = `<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e7e3dc" offset="0%"/><stop stop-color="#d8d1c5" offset="50%"/><stop stop-color="#e7e3dc" offset="100%"/></linearGradient></defs><rect width="32" height="32" fill="url(#g)"/></svg>`;

export const WARM_BLUR_DATA_URL = `data:image/svg+xml;base64,${
  typeof window === "undefined"
    ? Buffer.from(WARM_SHIMMER_SVG).toString("base64")
    : btoa(WARM_SHIMMER_SVG)
}`;
