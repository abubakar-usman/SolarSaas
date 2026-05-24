// ============================================================
// FILE 28 — lib/cloudinary.ts
// Place at: lib/cloudinary.ts
// ============================================================

import { v2 as cloudinary } from "cloudinary";

// Configure once
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key:    process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
  secure:     true,
});

// ─────────────────────────────────────────────
// UPLOAD IMAGE
// ─────────────────────────────────────────────

export async function uploadImage(
  file: File,
  folder: string = "solar-surveys"
): Promise<{ url: string; publicId: string }> {
  const bytes  = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [
          { width: 1200, height: 900, crop: "limit" },
          { quality: "auto" },
          { fetch_format: "auto" },
        ],
      },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(buffer);
  });
}

// ─────────────────────────────────────────────
// DELETE IMAGE
// ─────────────────────────────────────────────

export async function deleteImage(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId);
}

// ─────────────────────────────────────────────
// UPLOAD MULTIPLE IMAGES
// ─────────────────────────────────────────────

export async function uploadMultipleImages(
  files: File[],
  folder: string = "solar-surveys"
): Promise<Array<{ url: string; publicId: string }>> {
  return Promise.all(files.map((file) => uploadImage(file, folder)));
}
