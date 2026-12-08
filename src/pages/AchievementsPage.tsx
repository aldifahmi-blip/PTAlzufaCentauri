import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/companyData';
import { CertificateGraphic } from '../components/VisualAssets';
import { HologramPageBackdrop } from '../components/HologramBackdrop';

export function AchievementsPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: AchievementItem | null =
    selectedIndex !== null ? ACHIEVEMENTS[selectedIndex] : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % ACHIEVEMENTS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <div className="relative bg-gradient-to-b from-[#061126] via-[#08193A] to-[#0D2454]">
      <HologramPageBackdrop />

      {/* Page Header */}
      <section className="relative z-10 border-b border-blue-400/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-sky-300 tabular-nums">
              Rekam Jejak Penghargaan · 2014 – 2025
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance] drop-shadow-[0_2px_16px_rgba(37,99,235,0.35)]">
              Prestasi Perusahaan
            </h1>
            <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed">
              Penghargaan yang diraih PT Alzufa Centauri atas keberhasilan optimalisasi sistem material handling, desain aliran material, dan konsultasi tata letak fasilitas industri. Klik kartu sertifikat untuk memperbesar tampilan.
            </p>
          </div>
        </div>
      </section>

      {/* Grid Kartu Sertifikat */}
      <section className="relative z-10 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {ACHIEVEMENTS.map((item, idx) => (
              <article
                key={item.id}
                className="bg-white border border-blue-200/30 rounded-lg overflow-hidden flex flex-col justify-between shadow-[0_18px_46px_rgba(3,10,28,0.45)] transition-shadow duration-150 hover:shadow-[0_22px_54px_rgba(37,99,235,0.28)]"
              >
                <div>
                  {/* Clickable Certificate Thumbnail */}
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="group relative w-full text-left block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5]"
                    aria-label={`Perbesar sertifikat ${item.title} tanggal ${item.fullDate}`}
                  >
                    <CertificateGraphic achievement={item} compact />
                    <div className="absolute inset-0 bg-[#1F4BA5]/0 group-hover:bg-[#1F4BA5]/10 transition-colors duration-150 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 inline-flex items-center gap-1.5 bg-slate-900/90 text-white text-xs font-medium px-3 py-1.5 rounded shadow">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Perbesar Sertifikat
                      </span>
                    </div>
                  </button>

                  {/* Card Details */}
                  <div className="p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="font-display text-sm font-bold text-[#C8102E] tabular-nums">
                        {item.fullDate}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h2>
                    {item.subtitle !== 'Sertifikat Penghargaan' && (
                      <p className="text-xs font-semibold text-[#1F4BA5]">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 truncate max-w-[65%]">
                    {item.signatories.map((s) => s.name).join(' & ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="text-xs font-semibold text-[#1F4BA5] hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0"
                  >
                    Perbesar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-slate-50 border-b border-slate-200">
              <div className="min-w-0">
                <p className="text-xs text-slate-500 tabular-nums">
                  Sertifikat {selectedIndex + 1} dari {ACHIEVEMENTS.length} ·{' '}
                  {selectedItem.fullDate} · {selectedItem.location}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-lg font-bold text-slate-900 truncate"
                >
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-10 h-10 inline-flex items-center justify-center rounded text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors shrink-0"
                aria-label="Tutup tampilan sertifikat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Enlarged Certificate */}
            <div className="p-4 sm:p-6 bg-slate-100 flex items-center justify-center">
              <div className="w-full max-w-2xl shadow-lg">
                <CertificateGraphic achievement={selectedItem} />
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-white border-t border-slate-200">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F4BA5] border border-slate-300 rounded hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              <span className="text-xs text-slate-500 hidden sm:inline">
                Gunakan tombol panah kiri/kanan atau ESC untuk menutup
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-[#1F4BA5] border border-slate-300 rounded hover:bg-slate-50 transition-colors"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
