import fs from "fs/promises";
import path from "path";

export interface SaveFileResult {
  success: boolean;
  filePath?: string;
  urlPath?: string;
  error?: string;
}

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

/**
 * Modul Penyimpanan Media Lokal
 * Disimpan di public/uploads/ dan hanya path-nya yang dikirim ke database.
 * Di masa mendatang (Step 4), modul ini dapat dialihkan ke Vercel Blob / Cloudinary
 * tanpa mengubah komponen antarmuka atau logika database.
 */
export async function saveFile(
  file: File,
  folder = "news"
): Promise<SaveFileResult> {
  try {
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return {
        success: false,
        error: "Format file tidak didukung. Harap unggah format JPG, PNG, atau WebP.",
      };
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return {
        success: false,
        error: "Ukuran file terlalu besar. Maksimal ukuran gambar adalah 5 MB.",
      };
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
    await fs.mkdir(uploadDir, { recursive: true });

    // Buat nama file yang aman dan unik
    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(2, 8);
    const originalExt = path.extname(file.name).toLowerCase() || ".png";
    const safeExt = [".jpg", ".jpeg", ".png", ".webp"].includes(originalExt)
      ? originalExt
      : ".png";
    const filename = `${timestamp}_${randomSuffix}${safeExt}`;
    const destinationPath = path.join(uploadDir, filename);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    await fs.writeFile(destinationPath, buffer);

    const urlPath = `/uploads/${folder}/${filename}`;

    return {
      success: true,
      filePath: destinationPath,
      urlPath: urlPath,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Gagal mengunggah file";
    return {
      success: false,
      error: message,
    };
  }
}

export async function deleteFile(relativeUrlPath: string): Promise<boolean> {
  try {
    if (!relativeUrlPath.startsWith("/uploads/")) {
      return false;
    }
    const fullPath = path.join(process.cwd(), "public", relativeUrlPath);
    await fs.unlink(fullPath);
    return true;
  } catch {
    return false;
  }
}

