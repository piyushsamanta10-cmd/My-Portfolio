import React, { useState } from 'react';
import { CERTIFICATIONS_DATA, CertificationItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { CertificateCard } from './CertificateCard';
import { CertificatePreviewModal } from './CertificatePreviewModal';
import { CertificatePdfModal } from './CertificatePdfModal';

export const Credentials: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const selectedImageCert =
    selectedCert?.assetType === 'image' ? selectedCert : null;
  const selectedPdfCert =
    selectedCert?.assetType === 'pdf' ? selectedCert : null;

  return (
    <section id="credentials" className="relative py-24 sm:py-32 scroll-mt-20">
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

      <CertificatePreviewModal
        certification={selectedImageCert}
        onClose={() => setSelectedCert(null)}
      />

      <CertificatePdfModal
        certification={selectedPdfCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
