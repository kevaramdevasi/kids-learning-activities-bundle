import React, { useState } from 'react';
import { ArrowRight, Eye, X } from 'lucide-react';
import { GALLERY_PREVIEW_CARDS, GalleryCardItem } from '../data/bundleContent';
import { GENERATED_IMAGES, PRODUCT_CONFIG } from '../config/productConfig';
import { ResilientImage } from './ResilientImage';
import { WorksheetIllustration } from './WorksheetIllustrations';

interface PreviewGallerySectionProps {
  onPrimaryAction: (source: string) => void;
}

export const PreviewGallerySection: React.FC<PreviewGallerySectionProps> = ({ onPrimaryAction }) => {
  const [activeCard, setActiveCard] = useState<GalleryCardItem | null>(null);
  const hasCustomScreenshots = PRODUCT_CONFIG.previewImages.length > 0;

  return (
    <section id="previews" className="bg-white pt-[15px] pb-[25px] sm:py-16 border-b border-[#132238]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-[#132238] text-[clamp(1.05rem,4.7vw,1.875rem)] leading-[1.2] whitespace-nowrap">
            Take a Look at What You'll Get!
          </h2>
          <p className="mt-2.5 text-[11px] sm:text-base text-[#3A4B63] leading-relaxed max-w-sm sm:max-w-2xl mx-auto">
            Preview worksheets inside the 15,000+ bundle—from tracing and flashcards to mazes, farm animals,
            and emotions.
          </p>
        </div>

        {/* Highlight Visual Pair: Real Flat-Lays */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl overflow-hidden border border-[#132238]/10 bg-[#FAF8F3]">
            <div className="aspect-[4/3] w-full">
              <ResilientImage
                src={GENERATED_IMAGES.gallerySpread}
                alt="Printed grid showing phonics flashcards, number tracing, outer space discovery, busy book cutouts, maze puzzle, and alphabet tracing"
                className="w-full h-full object-cover"
                fallbackTitle="Activity Sheet Spread"
                fallbackSubtitle="Phonics, numbers, mazes, and busy books"
              />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#132238]/10 bg-[#FAF8F3]">
            <div className="aspect-[4/3] w-full">
              <ResilientImage
                src={GENERATED_IMAGES.classroomScene}
                alt="Preschool learning table with printed flashcards, sorting trays, and pattern strips"
                className="w-full h-full object-cover"
                fallbackTitle="Classroom & Home Learning Table"
                fallbackSubtitle="Ready-to-print sorting games and flashcards"
              />
            </div>
          </div>
        </div>

        {/* 12 Sample Activity Preview Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hasCustomScreenshots
            ? PRODUCT_CONFIG.previewImages.map((img) => (
                <div
                  key={img.id}
                  className="rounded-xl border border-[#132238]/10 bg-[#FAF8F3] p-3 flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-white">
                    <ResilientImage
                      src={img.imageUrl}
                      alt={img.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={img.title}
                      fallbackSubtitle={img.category}
                    />
                  </div>
                  <div className="mt-2.5">
                    <p className="text-[11px] font-semibold text-[#1E5B88]">{img.category}</p>
                    <p className="font-display font-bold text-sm text-[#132238]">{img.title}</p>
                  </div>
                </div>
              ))
            : GALLERY_PREVIEW_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveCard(card)}
                  className="text-left rounded-xl border border-[#132238]/10 bg-[#FAF8F3] hover:border-[#132238]/30 p-3 transition-colors cursor-pointer group"
                >
                  <div className="bg-white rounded-lg border border-[#132238]/8 p-2">
                    <div className="aspect-[220/150] w-full">
                      <WorksheetIllustration id={card.id} />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#1E5B88] truncate">{card.tag}</p>
                      <p className="font-display font-bold text-sm text-[#132238] truncate">
                        {card.title}
                      </p>
                    </div>
                    <Eye
                      className="w-4 h-4 text-[#3A4B63] group-hover:text-[#D94B38] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
        </div>

        {/* Conversion CTA after Product Preview */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => onPrimaryAction('preview_gallery_cta')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <span>GET INSTANT ACCESS NOW</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal for Individual Card */}
      {activeCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-preview-title"
          className="fixed inset-0 z-50 bg-[#132238]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 border border-[#132238]/15 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#1E5B88]">{activeCard.tag}</p>
                <h3 id="gallery-preview-title" className="font-display font-bold text-lg text-[#132238]">
                  {activeCard.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCard(null)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-lg bg-[#FAF8F3] hover:bg-[#EAF4FB] text-[#132238] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 bg-[#FAF8F3] rounded-xl p-3 border border-[#132238]/10">
              <div className="aspect-[220/150] w-full">
                <WorksheetIllustration id={activeCard.id} />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#3A4B63]">
              Activity layout concept included in the 15,000+ Education Resource Bundle.
            </p>
          </div>
        </div>
      )}

    </section>
  );
};
