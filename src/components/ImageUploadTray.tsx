"use client";

import { useRef, useState } from "react";
import { Camera, FileUp, FileText, X, Loader2 } from "lucide-react";
import type { AppLanguage, UploadedImage } from "@/types/grading";
import {
  formatFileSize,
  isPdfUploadedItem,
  processUploadFile,
} from "@/lib/imageUtils";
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
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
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
      const processed = await Promise.all(
        files.map((file) => processUploadFile(file, language))
      );
      onAddImages(processed);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : t.imgErrFallback);
    } finally {
      setIsProcessing(false);
      if (cameraInputRef.current) cameraInputRef.current.value = "";
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    void handleFiles(e.dataTransfer.files);
  }

  return (
    <section
      className={`paper-card ${isDragOver ? "paper-card-dragover" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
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
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf,.pdf"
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
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
        >
          <FileUp size={16} />
          <span>{t.galleryBtn}</span>
        </button>
      </div>

      {localError && (
        <p style={{ marginTop: 8, fontSize: "0.78rem", color: "var(--red-pen)" }}>{localError}</p>
      )}

      {images.length > 0 && (
        <div className="thumb-grid">
          {images.map((item, index) => {
            const isPdf = isPdfUploadedItem(item);
            return (
              <div key={item.id} className={`thumb-item ${isPdf ? "thumb-pdf" : ""}`}>
                {isPdf ? (
                  <div className="thumb-pdf-inner">
                    <span className="pdf-chip">PDF</span>
                    <FileText size={26} color="var(--red-pen)" />
                    <span className="thumb-pdf-name" title={item.name}>
                      {item.name}
                    </span>
                  </div>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={item.dataUrl} alt={`${title} P.${index + 1}`} />
                )}
                <span className="thumb-page-label">
                  {isPdf ? formatFileSize(item.sizeKb) : `P.${index + 1} · ${formatFileSize(item.sizeKb)}`}
                </span>
                <button
                  type="button"
                  className="thumb-remove"
                  aria-label={language === "en" ? `Remove ${item.name}` : `移除 ${item.name}`}
                  onClick={() => onRemoveImage(item.id)}
                >
                  <X size={13} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
