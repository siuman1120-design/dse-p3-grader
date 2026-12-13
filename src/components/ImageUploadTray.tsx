"use client";

import { useRef, useState } from "react";
import { Camera, ImagePlus, X, Loader2 } from "lucide-react";
import type { AppLanguage, UploadedImage } from "@/types/grading";
import { compressImageFile } from "@/lib/imageUtils";
import { getUiCopy } from "@/lib/i18n";

interface ImageUploadTrayProps {
  language: AppLanguage;
  stepNumber: string;
  title: string;
  subtitle: string;
  required?: boolean;
  images: UploadedImage[];
  onAddImages: (newImages: UploadedImage[]) => void;
  onRemoveImage: (id: string) => void;
  maxImages?: number;
}

export function ImageUploadTray({
  language,
  stepNumber,
  title,
  subtitle,
  required = false,
  images,
  onAddImages,
  onRemoveImage,
  maxImages = 8,
}: ImageUploadTrayProps) {
  const t = getUiCopy(language);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setLocalError(null);

    const remainingSlots = Math.max(0, maxImages - images.length);
    if (remainingSlots === 0) {
      setLocalError(t.maxImagesErr(maxImages));
      return;
    }

    const files = Array.from(fileList).slice(0, remainingSlots);
    setIsProcessing(true);
    try {
      const processed = await Promise.all(files.map((file) => compressImageFile(file)));
      onAddImages(processed);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : t.imgErrFallback);
    } finally {
      setIsProcessing(false);
      if (cameraInputRef.current) cameraInputRef.current.value = "";
      if (galleryInputRef.current) galleryInputRef.current.value = "";
    }
  }

  return (
    <section className="paper-card">
      <div className="card-header">
        <div className="card-title-group">
          <span className={`step-badge ${required ? "step-badge-required" : ""}`}>
            {stepNumber}
          </span>
          <div>
            <h3 className="card-title">{title}</h3>
            <p className="card-subtitle">{subtitle}</p>
          </div>
        </div>
        <span className={`tag-pill ${required ? "tag-required" : "tag-optional"}`}>
          {images.length > 0
            ? t.tagAdded(images.length)
            : required
              ? t.tagRequired
              : t.tagOptional}
        </span>
      </div>

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden-input"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden-input"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="upload-actions">
        <button
          type="button"
          className="upload-btn upload-btn-camera"
          onClick={() => cameraInputRef.current?.click()}
          disabled={isProcessing}
        >
          {isProcessing ? <Loader2 size={16} className="loading-spinner" /> : <Camera size={16} />}
          <span>{t.cameraBtn}</span>
        </button>
        <button
          type="button"
          className="upload-btn"
          onClick={() => galleryInputRef.current?.click()}
          disabled={isProcessing}
        >
          <ImagePlus size={16} />
          <span>{t.galleryBtn}</span>
        </button>
      </div>

      {localError && (
        <p style={{ marginTop: 8, fontSize: "0.78rem", color: "var(--red-pen)" }}>{localError}</p>
      )}

      {images.length > 0 && (
        <div className="thumb-grid">
          {images.map((img, index) => (
            <div key={img.id} className="thumb-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.dataUrl} alt={`${title} P.${index + 1}`} />
              <span className="thumb-page-label">
                P.{index + 1} · {img.sizeKb}KB
              </span>
              <button
                type="button"
                className="thumb-remove"
                aria-label={language === "en" ? `Remove page ${index + 1}` : `移除第 ${index + 1} 頁`}
                onClick={() => onRemoveImage(img.id)}
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
