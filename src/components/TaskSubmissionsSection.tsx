"use client";

import { useRef, useState } from "react";
import {
  Camera,
  FileUp,
  FileText,
  X,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type {
  AppLanguage,
  GradedTaskEntry,
  TaskSubmission,
  UploadedImage,
} from "@/types/grading";
import {
  formatFileSize,
  isPdfUploadedItem,
  processUploadFile,
} from "@/lib/imageUtils";
import { getUiCopy } from "@/lib/i18n";

interface TaskSubmissionsSectionProps {
  language: AppLanguage;
  tasks: TaskSubmission[];
  gradedMap: Record<string, GradedTaskEntry | undefined>;
  onAddTask: () => void;
  onRemoveTask: (taskId: string) => void;
  onUpdateTaskLabel: (taskId: string, label: string) => void;
  onUpdateTaskNote: (taskId: string, note: string) => void;
  onAddFiles: (taskId: string, files: UploadedImage[]) => void;
  onRemoveFile: (taskId: string, fileId: string) => void;
  maxTasks?: number;
  maxFilesPerTask?: number;
}

interface SingleTaskSlotProps {
  language: AppLanguage;
  task: TaskSubmission;
  index: number;
  canRemove: boolean;
  gradedEntry?: GradedTaskEntry;
  maxFiles: number;
  onRemoveTask: () => void;
  onUpdateLabel: (val: string) => void;
  onUpdateNote: (val: string) => void;
  onAddFiles: (files: UploadedImage[]) => void;
  onRemoveFile: (fileId: string) => void;
}

function SingleTaskSlot({
  language,
  task,
  index,
  canRemove,
  gradedEntry,
  maxFiles,
  onRemoveTask,
  onUpdateLabel,
  onUpdateNote,
  onAddFiles,
  onRemoveFile,
}: SingleTaskSlotProps) {
  const t = getUiCopy(language);
  const cameraRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setLocalError(null);

    const remaining = Math.max(0, maxFiles - task.files.length);
    if (remaining === 0) {
      setLocalError(t.maxImagesErr(maxFiles));
      return;
    }

    const picked = Array.from(fileList).slice(0, remaining);
    setIsProcessing(true);
    try {
      const processed = await Promise.all(
        picked.map((f) => processUploadFile(f, language))
      );
      onAddFiles(processed);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : t.imgErrFallback);
    } finally {
      setIsProcessing(false);
      if (cameraRef.current) cameraRef.current.value = "";
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div
      className={`task-slot ${isDragOver ? "paper-card-dragover" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setIsDragOver(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        void handleFiles(e.dataTransfer.files);
      }}
    >
      <div className="task-slot-header">
        <span className="task-index-pill">#{index + 1}</span>
        <input
          type="text"
          className="task-label-input"
          value={task.label}
          placeholder={t.taskLabelPlaceholder}
          onChange={(e) => onUpdateLabel(e.target.value)}
          aria-label={t.taskLabelPlaceholder}
        />

        {gradedEntry?.status === "grading" && (
          <span className="tag-pill tag-optional" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Loader2 size={12} className="loading-spinner" />
          </span>
        )}
        {gradedEntry?.status === "done" && gradedEntry.report && (
          <span className="status-badge status-hit" style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
            <CheckCircle2 size={12} />
            {gradedEntry.report.totalScore}/{gradedEntry.report.totalMax}
          </span>
        )}
        {gradedEntry?.status === "error" && (
          <span className="status-badge status-wrong" style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
            <AlertCircle size={12} />
            !
          </span>
        )}

        {canRemove && (
          <button
            type="button"
            className="task-remove-btn"
            onClick={onRemoveTask}
            aria-label={t.removeTaskAria}
            title={t.removeTaskAria}
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden-input"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <input
        ref={fileRef}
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
          onClick={() => cameraRef.current?.click()}
          disabled={isProcessing}
        >
          {isProcessing ? <Loader2 size={16} className="loading-spinner" /> : <Camera size={16} />}
          <span>{t.cameraBtn}</span>
        </button>
        <button
          type="button"
          className="upload-btn"
          onClick={() => fileRef.current?.click()}
          disabled={isProcessing}
        >
          <FileUp size={16} />
          <span>{t.galleryBtn}</span>
        </button>
      </div>

      {localError && (
        <p style={{ marginTop: 8, fontSize: "0.78rem", color: "var(--red-pen)" }}>{localError}</p>
      )}

      {task.files.length > 0 && (
        <div className="thumb-grid">
          {task.files.map((item, idx) => {
            const isPdf = isPdfUploadedItem(item);
            return (
              <div key={item.id} className={`thumb-item ${isPdf ? "thumb-pdf" : ""}`}>
                {isPdf ? (
                  <div className="thumb-pdf-inner">
                    <span className="pdf-chip">PDF</span>
                    <FileText size={24} color="var(--red-pen)" />
                    <span className="thumb-pdf-name" title={item.name}>
                      {item.name}
                    </span>
                  </div>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={item.dataUrl} alt={`${task.label} P.${idx + 1}`} />
                )}
                <span className="thumb-page-label">
                  {isPdf ? formatFileSize(item.sizeKb) : `P.${idx + 1} · ${formatFileSize(item.sizeKb)}`}
                </span>
                <button
                  type="button"
                  className="thumb-remove"
                  aria-label={language === "en" ? `Remove ${item.name}` : `移除 ${item.name}`}
                  onClick={() => onRemoveFile(item.id)}
                >
                  <X size={13} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      <input
        type="text"
        className="task-note-line"
        placeholder={t.taskNotePlaceholder}
        value={task.taskNote}
        onChange={(e) => onUpdateNote(e.target.value)}
      />
    </div>
  );
}

export function TaskSubmissionsSection({
  language,
  tasks,
  gradedMap,
  onAddTask,
  onRemoveTask,
  onUpdateTaskLabel,
  onUpdateTaskNote,
  onAddFiles,
  onRemoveFile,
  maxTasks = 6,
  maxFilesPerTask = 8,
}: TaskSubmissionsSectionProps) {
  const t = getUiCopy(language);
  const totalUploadedFiles = tasks.reduce((sum, item) => sum + item.files.length, 0);

  return (
    <section className="paper-card">
      <div className="card-header">
        <div className="card-title-group">
          <span className="step-badge step-badge-required">1</span>
          <div>
            <h3 className="card-title">{t.multiTaskHeader}</h3>
            <p className="card-subtitle">{t.multiTaskSub}</p>
          </div>
        </div>
        <span className="tag-pill tag-required">
          {totalUploadedFiles > 0 ? t.tagAdded(totalUploadedFiles) : t.tagRequired}
        </span>
      </div>

      <div className="task-slot-list">
        {tasks.map((task, idx) => (
          <SingleTaskSlot
            key={task.id}
            language={language}
            task={task}
            index={idx}
            canRemove={tasks.length > 1}
            gradedEntry={gradedMap[task.id]}
            maxFiles={maxFilesPerTask}
            onRemoveTask={() => onRemoveTask(task.id)}
            onUpdateLabel={(val) => onUpdateTaskLabel(task.id, val)}
            onUpdateNote={(val) => onUpdateTaskNote(task.id, val)}
            onAddFiles={(files) => onAddFiles(task.id, files)}
            onRemoveFile={(fileId) => onRemoveFile(task.id, fileId)}
          />
        ))}
      </div>

      {tasks.length < maxTasks && (
        <button type="button" className="add-task-btn" onClick={onAddTask}>
          <Plus size={16} />
          <span>{t.addTaskBtn}</span>
        </button>
      )}
    </section>
  );
}
