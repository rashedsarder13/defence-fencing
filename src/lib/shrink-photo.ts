import { MAX_PHOTO_BYTES } from "@/lib/enquiry";

const LONGEST_SIDE = 1600;

/**
 * Re-saves a photo as a JPEG small enough to send with the form. Phone photos
 * are often several megabytes. Throws if the browser cannot read the file.
 */
export async function shrinkPhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  let side = Math.min(LONGEST_SIDE, Math.max(bitmap.width, bitmap.height));

  try {
    for (let attempt = 0; attempt < 4; attempt++, side *= 0.75) {
      const scale = side / Math.max(bitmap.width, bitmap.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext("2d");
      if (!context) break;
      // JPEG has no transparency, so put white behind PNGs.
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.8),
      );
      if (blob && blob.size <= MAX_PHOTO_BYTES) {
        return new File([blob], "fence-photo.jpg", { type: "image/jpeg" });
      }
    }
  } finally {
    bitmap.close();
  }
  throw new Error("Photo could not be reduced to a sendable size");
}
