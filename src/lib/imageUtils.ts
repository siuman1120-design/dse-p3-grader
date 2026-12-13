import type { UploadedImage } from "@/types/grading";

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.82;

/**
 * Compresses mobile camera photos client-side so multi-page Paper 3 uploads
 * stay fast and well within serverless API body limits while preserving crisp handwriting.
 */
export async function compressImageFile(file: File): Promise<UploadedImage> {
  const dataUrl = await readFileAsDataUrl(file);
  const compressedDataUrl = await resizeDataUrl(dataUrl);
  const sizeKb = Math.max(1, Math.round((compressedDataUrl.length * 3) / 4 / 1024));

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name || "photo.jpg",
    dataUrl: compressedDataUrl,
    mimeType: "image/jpeg",
    sizeKb,
  };
}

export function stripDataUrlPrefix(dataUrl: string): string {
  const idx = dataUrl.indexOf(",");
  return idx >= 0 ? dataUrl.slice(idx + 1) : dataUrl;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("讀取相片失敗，請重新選擇。"));
    reader.readAsDataURL(file);
  });
}

function resizeDataUrl(dataUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
        const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      try {
        resolve(canvas.toDataURL("image/jpeg", JPEG_QUALITY));
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => reject(new Error("相片格式唔支援，請上載 JPG / PNG / WebP。"));
    img.src = dataUrl;
  });
}
