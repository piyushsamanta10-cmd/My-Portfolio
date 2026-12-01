import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface CertificatePreviewModalProps {
  certification: CertificationItem | null;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

/**
 * Accessible modal viewer for JPEG certificates supporting zoom controls,
 * expanded/fullscreen view, download, Escape/backdrop dismissal, body scroll lock,
 * and keyboard focus trapping.
 */
export const CertificatePreviewModal: React.FC<CertificatePreviewModalProps> = ({
  certification,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [isExpanded, setIsExpanded] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certification) return;
    setZoom(MIN_ZOOM);
    setIsExpanded(false);
  }, [certification]);

  useAccessibleModal(Boolean(certification), dialogRef, closeButtonRef, onClose);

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
    ? certification.assetUrl.split('/').pop() || `${certification.id}.jpg`
    : 'certificate.jpg';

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
          className={`fixed inset-0 z-[80] bg-[#040705]/85 backdrop-blur-md flex items-center justify-center ${isExpanded ? 'p-1.5 sm:p-3' : 'p-3 sm:p-6'
            }`}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`glass-panel w-full flex flex-col overflow-hidden border-[#10B981]/30 ${isExpanded
                ? 'max-w-[98vw] h-[95vh] rounded-2xl'
                : 'max-w-5xl max-h-[92vh] rounded-3xl'
              }`}
          >
            {/* Modal Header & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/10 bg-[#070B09]/75">
              <div className="min-w-0">
                <h3
                  id="certificate-modal-title"
                  className="font-display text-base sm:text-lg font-bold text-[#F0FDF4] truncate"
                >
                  {certification.title}
                </h3>
                <p className="font-mono text-xs text-[#94A39A] truncate">
                  {certification.issuer}
                  {certification.issueDate ? ` · ${certification.issueDate}` : ' · Date not listed'}
                  {certification.credentialCode ? ` · Code: ${certification.credentialCode}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
                {/* Zoom Controls */}
                <div
                  className="inline-flex items-center gap-1 rounded-xl bg-white/[0.04] border border-white/10 p-1"
                  role="group"
                  aria-label="Certificate zoom controls"
                >
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out certificate"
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
                    aria-label="Zoom in certificate"
                    className="focus-ring w-8 h-8 rounded-lg flex items-center justify-center text-[#F0FDF4] hover:bg-white/[0.08] hover:text-[#34D399] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    disabled={zoom === MIN_ZOOM}
                    aria-label="Reset certificate zoom"
                    className="focus-ring w-8 h-8 rounded-lg flex items-center justify-center text-[#94A39A] hover:bg-white/[0.08] hover:text-[#F0FDF4] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-label={isExpanded ? 'Exit expanded view' : 'Expand certificate viewer'}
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
                  aria-label={`Download certificate image for ${certification.title}`}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-[#10B981]/15 border border-[#10B981]/35 hover:bg-[#10B981]/25 hover:border-[#34D399]/60 px-3 h-10 text-xs font-medium text-[#34D399] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={certification.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View LinkedIn source post for ${certification.title}`}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#10B981]/40 px-3 h-10 text-xs font-medium text-[#F0FDF4] hover:text-[#34D399] transition-colors"
                >
                  <span className="hidden md:inline">View Source</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="focus-ring w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#10B981]/50 flex items-center justify-center text-[#F0FDF4] hover:text-[#34D399] transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Certificate Canvas */}
            <div className="flex-1 overflow-auto bg-[#050806] p-3 sm:p-6 flex">
              <div
                style={{
                  width: `${zoom * 100}%`,
                  maxWidth: zoom === 1 ? '100%' : 'none',
                  transition: prefersReducedMotion ? undefined : 'width 180ms ease-out',
                }}
                className="m-auto flex items-center justify-center"
              >
                <img
                  src={certification.assetUrl}
                  alt={certification.imageAlt}
                  className={`${isExpanded && zoom === 1 ? 'max-h-[82vh]' : 'max-h-[72vh]'
                    } w-auto max-w-full object-contain rounded-xl border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85)]`}
                  style={zoom > 1 ? { maxHeight: 'none', width: '100%' } : undefined}
                />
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
