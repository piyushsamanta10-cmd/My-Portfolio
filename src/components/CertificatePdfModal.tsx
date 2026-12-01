import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface CertificatePdfModalProps {
  certification: CertificationItem | null;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.25;

/**
 * Accessible PDF preview modal embedding the original certificate PDF with zoom,
 * page navigation, expanded/fullscreen viewing, download, open-in-new-tab,
 * keyboard focus trapping, Escape/backdrop dismissal, and graceful fallback links.
 */
export const CertificatePdfModal: React.FC<CertificatePdfModalProps> = ({
  certification,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [page, setPage] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const totalPages = certification?.pageCount ?? 1;

  useEffect(() => {
    if (!certification) return;
    setZoom(MIN_ZOOM);
    setPage(1);
    setIsExpanded(false);
  }, [certification]);

  useAccessibleModal(Boolean(certification), dialogRef, closeButtonRef, onClose);

  const handleToggleFullscreen = async () => {
    const nextExpanded = !isExpanded;
    setIsExpanded(nextExpanded);

    try {
      if (nextExpanded && dialogRef.current?.requestFullscreen && !document.fullscreenElement) {
        await dialogRef.current.requestFullscreen();
      } else if (!nextExpanded && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fall back to CSS expanded modal sizing if Fullscreen API is blocked
    }
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2))));
  };

  const handleResetZoom = () => {
    setZoom(MIN_ZOOM);
  };

  const downloadFilename = certification
    ? certification.assetUrl.split('/').pop() || `${certification.id}.pdf`
    : 'certificate.pdf';

  const pdfEmbedUrl = certification
    ? `${certification.assetUrl}#page=${page}&view=FitH`
    : '';

  const modalContent = (
    <AnimatePresence>
      {certification && (
        <motion.div
          key={certification.id}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className={`fixed inset-0 z-[80] bg-[#040705]/85 backdrop-blur-md flex items-center justify-center ${
            isExpanded ? 'p-1.5 sm:p-3' : 'p-3 sm:p-6'
          }`}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pdf-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`glass-panel w-full flex flex-col overflow-hidden border-[#10B981]/30 ${
              isExpanded
                ? 'max-w-[98vw] h-[95vh] rounded-2xl'
                : 'max-w-5xl h-[90vh] max-h-[92vh] rounded-3xl'
            }`}
          >
            {/* Header & Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/10 bg-[#070B09]/80">
              <div className="min-w-0">
                <h3
                  id="pdf-modal-title"
                  className="font-display text-base sm:text-lg font-bold text-[#F0FDF4] truncate"
                >
                  {certification.title}
                </h3>
                <p className="font-mono text-xs text-[#94A39A] truncate">
                  {certification.issuer}
                  {certification.issueDate ? ` · ${certification.issueDate}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
                {/* Page Navigation */}
                <div
                  className="inline-flex items-center gap-1 rounded-xl bg-white/[0.04] border border-white/10 p-1"
                  role="group"
                  aria-label="PDF page navigation"
                >
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    aria-label="Previous page"
                    className="focus-ring w-8 h-8 rounded-lg flex items-center justify-center text-[#F0FDF4] hover:bg-white/[0.08] hover:text-[#34D399] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-xs text-[#94A39A] px-1.5">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                    aria-label="Next page"
                    className="focus-ring w-8 h-8 rounded-lg flex items-center justify-center text-[#F0FDF4] hover:bg-white/[0.08] hover:text-[#34D399] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Zoom Controls */}
                <div
                  className="inline-flex items-center gap-1 rounded-xl bg-white/[0.04] border border-white/10 p-1"
                  role="group"
                  aria-label="PDF zoom controls"
                >
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out PDF"
                    className="focus-ring w-8 h-8 rounded-lg flex items-center justify-center text-[#F0FDF4] hover:bg-white/[0.08] hover:text-[#34D399] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="font-mono text-xs text-[#34D399] min-w-[3.25rem] text-center"
                  >
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in PDF"
                    className="focus-ring w-8 h-8 rounded-lg flex items-center justify-center text-[#F0FDF4] hover:bg-white/[0.08] hover:text-[#34D399] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    disabled={zoom === MIN_ZOOM}
                    aria-label="Reset PDF zoom"
                    className="focus-ring w-8 h-8 rounded-lg flex items-center justify-center text-[#94A39A] hover:bg-white/[0.08] hover:text-[#F0FDF4] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  aria-label={isExpanded ? 'Exit fullscreen PDF view' : 'Expand PDF viewer'}
                  className="focus-ring w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#10B981]/40 flex items-center justify-center text-[#F0FDF4] hover:text-[#34D399] transition-colors"
                >
                  {isExpanded ? (
                    <Minimize2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <a
                  href={certification.assetUrl}
                  download={downloadFilename}
                  aria-label={`Download PDF certificate for ${certification.title}`}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-[#10B981]/15 border border-[#10B981]/35 hover:bg-[#10B981]/25 hover:border-[#34D399]/60 px-3 h-10 text-xs font-medium text-[#34D399] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>

                <a
                  href={certification.assetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open PDF certificate for ${certification.title} in a new tab`}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#10B981]/40 px-3 h-10 text-xs font-medium text-[#F0FDF4] hover:text-[#34D399] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Open in New Tab</span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close PDF preview"
                  className="focus-ring w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#10B981]/50 flex items-center justify-center text-[#F0FDF4] hover:text-[#34D399] transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Document Viewport with Fallback */}
            <div className="flex-1 overflow-auto bg-[#050806] p-2 sm:p-4 flex flex-col">
              <div
                style={{
                  width: `${zoom * 100}%`,
                  height: `${zoom * 100}%`,
                  minHeight: '100%',
                  transition: prefersReducedMotion ? undefined : 'width 180ms ease-out, height 180ms ease-out',
                }}
                className="flex-1 rounded-xl overflow-hidden border border-white/10 bg-[#0B110D]"
              >
                <object
                  data={pdfEmbedUrl}
                  type="application/pdf"
                  aria-label={`${certification.title} PDF document`}
                  className="w-full h-full min-h-[55vh]"
                >
                  {/* Fallback when inline PDF rendering is unsupported (e.g. some mobile browsers) */}
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 sm:p-8 gap-4">
                    <img
                      src={certification.thumbnailUrl}
                      alt={certification.imageAlt}
                      className="max-h-56 w-auto object-contain rounded-lg border border-white/10"
                    />
                    <p className="text-sm text-[#94A39A] max-w-md">
                      Inline PDF viewing is not supported by this browser. Open or download the original PDF below.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={certification.assetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[#10B981] text-[#070B09] font-semibold px-4 py-2.5 text-xs"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Open PDF</span>
                      </a>
                      <a
                        href={certification.assetUrl}
                        download={downloadFilename}
                        className="focus-ring inline-flex items-center gap-2 rounded-xl bg-white/[0.06] border border-white/15 text-[#F0FDF4] px-4 py-2.5 text-xs"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            </div>

            {/* Compact Fallback & Source Bar for Mobile Convenience */}
            <div className="px-4 sm:px-6 py-2.5 border-t border-white/10 bg-[#070B09]/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A39A]">
              <span className="font-mono text-[11px]">
                Original PDF · {downloadFilename}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={certification.assetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1 text-[#34D399] hover:underline"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={certification.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1 text-[#F0FDF4] hover:text-[#34D399]"
                >
                  <span>View Source</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : null;
};
