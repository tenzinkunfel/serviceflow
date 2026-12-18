export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: { type: string; size: number }): ImageValidationResult {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
    return {
      valid: false,
      error: "Only JPG, PNG, and WebP images are supported",
    };
  }
  if (file.size <= 0) {
    return { valid: false, error: "Image file appears empty" };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return {
      valid: false,
      error: "Image exceeds the 5 MB size limit",
    };
  }
  return { valid: true };
}

/**
 * Inspects file header magic bytes to ensure uploaded binaries are real JPEG, PNG, or WebP files.
 */
export function verifyImageMagicBytes(bytes: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

/**
 * Re-encodes and resizes an image file (stripping EXIF/GPS metadata via Canvas redraw).
 * Returns a clean WebP/JPEG data URL ready for preview & catalog storage.
 */
export async function processAndStripImageFile(
  file: File,
  maxDimension: number = 800
): Promise<string> {
  const basicCheck = validateImageFile(file);
  if (!basicCheck.valid) {
    throw new Error(basicCheck.error || "Invalid image file");
  }

  const headerSlice = await file.slice(0, 16).arrayBuffer();
  const detectedType = verifyImageMagicBytes(new Uint8Array(headerSlice));
  if (!detectedType) {
    throw new Error("File contents do not match a valid JPG, PNG, or WebP image");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const imageEl = new Image();
      imageEl.onload = () => resolve(imageEl);
      imageEl.onerror = () => reject(new Error("Could not decode image"));
      imageEl.src = objectUrl;
    });

    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
    const targetW = Math.max(1, Math.round(img.width * scale));
    const targetH = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable");

    ctx.drawImage(img, 0, 0, targetW, targetH);

    // Drawing into Canvas automatically strips EXIF/location metadata
    const webpUrl = canvas.toDataURL("image/webp", 0.84);
    if (webpUrl.startsWith("data:image/webp")) {
      return webpUrl;
    }
    return canvas.toDataURL("image/jpeg", 0.84);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Captures the current frame from a live video stream, resizes, and strips metadata.
 */
export function captureFrameFromVideo(
  video: HTMLVideoElement,
  maxDimension: number = 800
): string {
  const vw = video.videoWidth || 640;
  const vh = video.videoHeight || 480;
  const scale = Math.min(1, maxDimension / Math.max(vw, vh));
  const targetW = Math.max(1, Math.round(vw * scale));
  const targetH = Math.max(1, Math.round(vh * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not initialize capture frame");

  ctx.drawImage(video, 0, 0, targetW, targetH);
  const webpUrl = canvas.toDataURL("image/webp", 0.84);
  if (webpUrl.startsWith("data:image/webp")) {
    return webpUrl;
  }
  return canvas.toDataURL("image/jpeg", 0.84);
}
