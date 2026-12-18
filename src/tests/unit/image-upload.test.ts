import { describe, it, expect } from "vitest";
import {
  validateImageFile,
  verifyImageMagicBytes,
  MAX_IMAGE_BYTES,
} from "@/lib/media/image-upload";

describe("Offering Image Upload Validation", () => {
  it("allows valid JPG, PNG, and WebP files under 5 MB", () => {
    expect(validateImageFile({ type: "image/jpeg", size: 1024 * 500 }).valid).toBe(true);
    expect(validateImageFile({ type: "image/png", size: 2 * 1024 * 1024 }).valid).toBe(true);
    expect(validateImageFile({ type: "image/webp", size: MAX_IMAGE_BYTES }).valid).toBe(true);
  });

  it("rejects disallowed MIME types and files over 5 MB", () => {
    const svgCheck = validateImageFile({ type: "image/svg+xml", size: 1024 });
    expect(svgCheck.valid).toBe(false);

    const oversizedCheck = validateImageFile({
      type: "image/jpeg",
      size: MAX_IMAGE_BYTES + 1,
    });
    expect(oversizedCheck.valid).toBe(false);

    const emptyCheck = validateImageFile({ type: "image/png", size: 0 });
    expect(emptyCheck.valid).toBe(false);
  });

  it("verifies authentic JPEG, PNG, and WebP magic byte signatures", () => {
    const jpegHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(verifyImageMagicBytes(jpegHeader)).toBe("image/jpeg");

    const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    expect(verifyImageMagicBytes(pngHeader)).toBe("image/png");

    // RIFF....WEBP
    const webpHeader = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);
    expect(verifyImageMagicBytes(webpHeader)).toBe("image/webp");

    const fakeHeader = new Uint8Array([0x3c, 0x73, 0x76, 0x67, 0x20, 0x78, 0x6d, 0x6c, 0, 0, 0, 0]);
    expect(verifyImageMagicBytes(fakeHeader)).toBeNull();
  });
});
