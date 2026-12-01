import React, { Suspense, lazy, useState } from 'react';
import { CERTIFICATIONS_DATA, CertificationItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { CertificateCard } from './CertificateCard';

const CertificatePreviewModal = lazy(() =>
  import('./CertificatePreviewModal').then((m) => ({
    default: m.CertificatePreviewModal,
  }))
);

const CertificatePdfModal = lazy(() =>
  import('./CertificatePdfModal').then((m) => ({
    default: m.CertificatePdfModal,
  }))
);

export const Credentials: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const selectedImageCert =
    selectedCert?.assetType === 'image' ? selectedCert : null;
  const selectedPdfCert =
    selectedCert?.assetType === 'pdf' ? selectedCert : null;

  return (
    <section id="credentials" className="below-fold-section relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CONTINUOUS LEARNING"
          title="Certifications & Achievements"
          subtitle="Professional credentials, technical learning and milestones that reflect my commitment to continuous growth."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CERTIFICATIONS_DATA.map((certification, index) => (
            <CertificateCard
              key={certification.id}
              certification={certification}
              index={index}
              onPreview={setSelectedCert}
            />
          ))}
        </div>
      </div>

      {selectedImageCert && (
        <Suspense fallback={null}>
          <CertificatePreviewModal
            certification={selectedImageCert}
            onClose={() => setSelectedCert(null)}
          />
        </Suspense>
      )}

      {selectedPdfCert && (
        <Suspense fallback={null}>
          <CertificatePdfModal
            certification={selectedPdfCert}
            onClose={() => setSelectedCert(null)}
          />
        </Suspense>
      )}
    </section>
  );
};
