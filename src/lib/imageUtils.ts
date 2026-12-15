import type { AppLanguage, UploadedImage } from "@/types/grading";

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.82;

// Vercel Serverless Function POST body limit is 4.5 MB;
// base64 encoding adds ~33% overhead, so keep combined raw bytes <= 3.2 MB.
export const MAX_TOTAL_RAW_KB = 3250;

export function isPdfFile(file: File): boolean {
  return (
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf")
  );
}

export function isPdfUploadedItem(item: Pick<UploadedImage, "mimeType" | "name">): boolean {
  return (
    item.mimeType === "application/pdf" ||
    item.name.toLowerCase().endsWith(".pdf")
  );
}

export function formatFileSize(sizeKb: number): string {
  if (sizeKb >= 1024) {
    return `${(sizeKb / 1024).toFixed(1)} MB`;
  }
  return `${sizeKb} KB`;
}

/**
 * Processes either an image (compressed client-side via Canvas) or a native PDF
 * document (encoded as application/pdf data URL for Gemini's native PDF vision).
 */
export async function processUploadFile(
  file: File,
  language: AppLanguage = "zh"
): Promise<UploadedImage> {
  if (isPdfFile(file)) {
    const rawKb = Math.max(1, Math.round(file.size / 1024));
    if (rawKb > MAX_TOTAL_RAW_KB) {
      throw new Error(
        language === "en"
          ? `"${file.name}" is ${formatFileSize(rawKb)}, which exceeds the 3.2 MB upload limit (Vercel 4.5 MB request cap). Please compress the PDF or upload screenshots of the key pages.`
          : `「${file.name}」有 ${formatFileSize(rawKb)}，超過伺服器單次上載上限（約 3.2 MB）。請先壓縮 PDF、拆出相關頁數，或截圖上載。`
      );
    }

    const dataUrl = await readFileAsDataUrl(file, language);
    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: file.name || "document.pdf",
      dataUrl,
      mimeType: "application/pdf",
      sizeKb: rawKb,
    };
  }

  return compressImageFile(file, language);
}

/**
 * Compresses mobile camera photos client-side so multi-page Paper 3 uploads
 * stay fast and well within serverless API body limits while preserving crisp handwriting.
 */
export async function compressImageFile(
  file: File,
  language: AppLanguage = "zh"
): Promise<UploadedImage> {
  const dataUrl = await readFileAsDataUrl(file, language);
  const compressedDataUrl = await resizeDataUrl(dataUrl, language);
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

function readFileAsDataUrl(file: File, language: AppLanguage): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () =>
      reject(
        new Error(
          language === "en"
            ? "Could not read this file. Please select it again."
            : "讀取檔案失敗，請重新選擇。"
        )
      );
    reader.readAsDataURL(file);
  });
}

function resizeDataUrl(dataUrl: string, language: AppLanguage): Promise<string> {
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
    img.onerror = () =>
      reject(
        new Error(
          language === "en"
            ? "Unsupported file format — please upload JPG, PNG, WebP, or PDF."
            : "檔案格式唔支援，請上載 JPG / PNG / WebP 相片或 PDF。"
        )
      );
    img.src = dataUrl;
  });
}
