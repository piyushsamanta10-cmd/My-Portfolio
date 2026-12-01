import React, { useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Hash,
  Image as ImageIcon,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';

interface CertificateCardProps {
  certification: CertificationItem;
  index: number;
  onPreview: (certification: CertificationItem) => void;
}

/**
 * Displays a verified credential card with an interactive certificate thumbnail,
 * issuer, date, category or credential code, summary, and source links.
 */
export const CertificateCard: React.FC<CertificateCardProps> = ({
  certification,
  index,
  onPreview,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isPdf = certification.assetType === 'pdf';
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const handleRetryImage = () => {
    setImageError(false);
    setImageLoaded(false);
    setRetryCount((prev) => prev + 1);
  };

  const thumbnailSrc =
    retryCount > 0
      ? `${certification.thumbnailUrl}?retry=${retryCount}`
      : certification.thumbnailUrl;

  const thumbnailWebpSrc =
    certification.thumbnailWebpUrl && retryCount > 0
      ? `${certification.thumbnailWebpUrl}?retry=${retryCount}`
      : certification.thumbnailWebpUrl;

  return (
    <m.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <article className="glass-card h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1">
        {/* Top Emerald Accent Hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#10B981]/55 to-transparent"
        />

        <div className="relative z-10 flex-1 flex flex-col">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#10B981]/15 border border-[#10B981]/25 flex items-center justify-center text-[#34D399] shrink-0 transition-transform duration-300 group-hover:scale-105">
                {isPdf ? (
                  <FileText className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Award className="w-4 h-4" aria-hidden="true" />
                )}
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#94A39A] min-w-0">
                <Building2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                <span className="truncate text-[#F0FDF4]/85">{certification.issuer}</span>
              </div>
            </div>

            {certification.category && (
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#34D399] shrink-0">
                {certification.category}
              </span>
            )}
            {certification.credentialCode && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#10B981]/12 border border-[#10B981]/30 text-[#34D399] shrink-0">
                <Hash className="w-3 h-3" aria-hidden="true" />
                <span>Code: {certification.credentialCode}</span>
              </span>
            )}
          </div>

          {/* Thumbnail Preview Slot */}
          <div className="mb-5">
            {imageError ? (
              <div className="rounded-2xl border border-white/15 bg-[#070B09]/80 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs text-[#94A39A]">
                    <p className="text-[#F0FDF4] font-medium">
                      Unable to load certificate thumbnail
                    </p>
                    <p className="mt-0.5">
                      You can retry or open the original certificate file directly.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleRetryImage}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] border border-white/10 hover:border-[#10B981]/40 px-2.5 py-1.5 text-xs font-mono text-[#F0FDF4] hover:text-[#34D399] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                  <a
                    href={certification.assetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 rounded-lg bg-[#10B981]/15 border border-[#10B981]/35 px-2.5 py-1.5 text-xs font-mono text-[#34D399] hover:bg-[#10B981]/25 transition-colors"
                  >
                    <span>Open File</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onPreview(certification)}
                aria-label={`Preview ${certification.title}`}
                className="focus-ring relative block w-full aspect-[7/5] overflow-hidden rounded-2xl border border-white/10 group-hover:border-[#10B981]/45 bg-[#070B09]/85 transition-colors duration-300 text-left cursor-pointer"
              >
                <picture className="block w-full h-full">
                  {thumbnailWebpSrc && (
                    <source type="image/webp" srcSet={thumbnailWebpSrc} />
                  )}
                  <img
                    src={thumbnailSrc}
                    alt={certification.imageAlt}
                    width={certification.thumbnailWidth}
                    height={certification.thumbnailHeight}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </picture>

                {/* Subtle bottom gradient + hover overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B09]/75 via-[#070B09]/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"
                />

                {/* Loaded status badge & hover preview cue */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                  {certification.assetType === 'image' && imageLoaded ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#070B09]/85 border border-white/15 text-[#F0FDF4]/90 backdrop-blur-sm">
                      <ImageIcon className="w-3 h-3 text-[#34D399]" aria-hidden="true" />
                      <span>Certificate image available</span>
                    </span>
                  ) : isPdf && imageLoaded ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#070B09]/85 border border-[#10B981]/30 text-[#34D399] backdrop-blur-sm">
                      <FileText className="w-3 h-3" aria-hidden="true" />
                      <span>PDF Certificate</span>
                    </span>
                  ) : (
                    <span />
                  )}

                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/45 text-[#F0FDF4] backdrop-blur-sm opacity-85 group-hover:opacity-100 group-hover:bg-[#10B981]/30 transition-all duration-200">
                    <Maximize2 className="w-3 h-3 text-[#34D399]" aria-hidden="true" />
                    <span>Preview Certificate</span>
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Title & Date */}
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
            {certification.title}
          </h3>

          <div className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-[#94A39A]">
            <Calendar className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
            <span>{certification.issueDate ?? 'Date not listed'}</span>
          </div>

          {/* Summary */}
          <p className="mt-3 text-sm text-[#94A39A] leading-relaxed">
            {certification.summary}
          </p>
        </div>

        {/* Actions */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onPreview(certification)}
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[#10B981]/15 border border-[#10B981]/35 hover:bg-[#10B981]/25 hover:border-[#34D399]/60 px-4 py-2 text-xs font-medium text-[#34D399] shadow-[0_6px_20px_-8px_rgba(16,185,129,0.45)] transition-all duration-200 cursor-pointer"
          >
            {isPdf ? (
              <FileText className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Eye className="w-4 h-4" aria-hidden="true" />
            )}
            <span>View Certificate</span>
          </button>

          <a
            href={certification.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View LinkedIn source post for ${certification.title}`}
            className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#10B981]/40 px-3.5 py-2 text-xs font-medium text-[#F0FDF4] hover:text-[#34D399] transition-colors group/src"
          >
            <span>View Source</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover/src:translate-x-0.5 group-hover/src:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </article>
    </m.div>
  );
};
