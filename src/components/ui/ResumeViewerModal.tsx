"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  FileText,
  Move,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.6;
const ZOOM_STEP = 0.25;

export function ResumeViewerModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [numPages, setNumPages] = useState(1);

  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(
    null
  );

  const resetView = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const closeViewer = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Listen for global "open-resume-viewer" trigger
  useEffect(() => {
    const handleOpen = () => {
      resetView();
      setIsOpen(true);
    };
    window.addEventListener("open-resume-viewer", handleOpen);
    return () => window.removeEventListener("open-resume-viewer", handleOpen);
  }, [resetView]);

  // Esc key & body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeViewer]);

  // Render PDF pages onto crisp HiDPI canvases via pdfjs-dist (client-only)
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    async function renderPdf() {
      const container = canvasContainerRef.current;
      if (!container) return;

      setLoading(true);
      setError(null);
      container.innerHTML = "";

      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjs.getDocument({ url: PROFILE.resumePath });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        setNumPages(pdf.numPages);

        // Render at 2x base pixel density so zooming in up to 2.6x stays razor-sharp
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const renderScale = 1.6 * dpr;

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const hiViewport = page.getViewport({ scale: renderScale });

          const canvas = document.createElement("canvas");
          canvas.width = hiViewport.width;
          canvas.height = hiViewport.height;
          canvas.style.width = `${baseViewport.width * 1.1}px`;
          canvas.style.height = `${baseViewport.height * 1.1}px`;
          canvas.className =
            "block rounded-lg bg-white shadow-xl ring-1 ring-black/10 select-none";

          const ctx = canvas.getContext("2d");
          if (ctx) {
            await page.render({
              canvasContext: ctx,
              viewport: hiViewport,
              canvas,
            }).promise;
          }

          if (!cancelled && canvasContainerRef.current) {
            canvasContainerRef.current.appendChild(canvas);
          }
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Resume render error:", err);
          setError("Unable to render PDF preview. Use Download to save directly.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    renderPdf();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const handleZoomIn = () =>
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));

  const handleZoomOut = () =>
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.15 : -0.15;
      setZoom((z) =>
        Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((z + delta).toFixed(2))))
      );
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: dragStartRef.current.ox + dx,
      y: dragStartRef.current.oy + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture already released
      }
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          onClick={closeViewer}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6 backdrop-blur-xs"
        >
          {/* Viewer Container — clicking outside closes; clicking inside stops propagation */}
          <motion.div
            initial={{ opacity: 0, transform: "scale(0.96) translateY(8px)" }}
            animate={{ opacity: 1, transform: "scale(1) translateY(0px)" }}
            exit={{ opacity: 0, transform: "scale(0.96) translateY(8px)" }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-2xl"
          >
            {/* Viewer Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-2.5 sm:px-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/12 text-blue-600 dark:text-blue-400">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-[var(--ink-primary)] truncate">
                    {PROFILE.name} — Resume
                  </h2>
                  <p className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
                    <Move className="h-3 w-3" />
                    <span>Drag to pan • {numPages} page{numPages > 1 ? "s" : ""}</span>
                  </p>
                </div>
              </div>

              {/* Zoom + Download + Close Controls */}
              <div className="flex items-center gap-1.5">
                <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-0.5">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    title="Zoom out"
                    className="rounded-md p-1.5 text-[var(--ink-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="min-w-[46px] text-center font-mono text-xs font-semibold text-[var(--ink-primary)]">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    title="Zoom in"
                    className="rounded-md p-1.5 text-[var(--ink-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={resetView}
                  aria-label="Reset zoom and position"
                  title="Reset view"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2 text-[var(--ink-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                <a
                  href={PROFILE.resumePath}
                  download="Ishaan_Shailesh_Phaye_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>

                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open PDF in new tab"
                  title="Open in new tab"
                  className="hidden sm:inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2 text-[var(--ink-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={closeViewer}
                  aria-label="Close resume viewer"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2 text-[var(--ink-muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Interactive Pan & Zoom Viewport */}
            <div
              onWheel={handleWheel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative flex-1 overflow-hidden bg-slate-200/80 dark:bg-slate-950/90 touch-none select-none flex items-start justify-center p-6 ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{
                backgroundImage:
                  "radial-gradient(var(--border-strong) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            >
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface-canvas)]/40 backdrop-blur-2xs z-10">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2.5 font-mono text-xs text-[var(--ink-secondary)] shadow-md">
                    Rendering Resume PDF...
                  </div>
                </div>
              )}

              {error ? (
                <div className="my-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 text-center max-w-sm">
                  <p className="text-sm text-[var(--ink-secondary)]">{error}</p>
                  <a
                    href={PROFILE.resumePath}
                    download="Ishaan_Shailesh_Phaye_Resume.pdf"
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Resume PDF
                  </a>
                </div>
              ) : (
                <div
                  ref={canvasContainerRef}
                  style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
                    transformOrigin: "top center",
                    transition: isDragging
                      ? "none"
                      : "transform 160ms cubic-bezier(0.23, 1, 0.32, 1)",
                  }}
                  className="flex flex-col items-center gap-4 will-change-transform"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
