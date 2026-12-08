import { ASSETS, HISTORY_CONTENT } from '../data/companyData';
import { HologramPageBackdrop } from '../components/HologramBackdrop';

export function HistoryPage() {
  return (
    <div className="relative bg-gradient-to-b from-[#061126] via-[#08193A] to-[#0D2454]">
      <HologramPageBackdrop />

      {/* Page Header */}
      <section className="relative z-10 border-b border-blue-400/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-sky-300">
              <span>Didirikan {HISTORY_CONTENT.foundedDate}</span>
              <span className="text-blue-400/50" aria-hidden="true">·</span>
              <span className="text-blue-100">{HISTORY_CONTENT.location}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance] drop-shadow-[0_2px_16px_rgba(37,99,235,0.35)]">
              Sejarah &amp; Filosofi PT Alzufa Centauri
            </h1>
            <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed">
              {HISTORY_CONTENT.openingSummary}
            </p>
          </div>
        </div>
      </section>

      {/* Cerita Awal Tim Kecil */}
      <section className="relative z-10 py-14 sm:py-16 border-b border-blue-400/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-sky-300">
                PERJALANAN AWAL
              </p>
              <h2 className="font-display text-3xl font-bold text-white">
                Dari Tim Kecil di Jalan Saung Bandrek
              </h2>
              <div className="bg-white border border-blue-200/30 rounded-lg p-5 space-y-3 shadow-[0_16px_44px_rgba(3,10,28,0.4)]">
                <div>
                  <p className="text-xs text-slate-500">Tanggal Pendirian</p>
                  <p className="font-display text-lg font-bold text-[#1F4BA5] tabular-nums">
                    {HISTORY_CONTENT.foundedDate}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500">Lokasi Kantor Pertama</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {HISTORY_CONTENT.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 bg-white border border-blue-200/30 rounded-lg p-6 sm:p-8 space-y-5 shadow-[0_16px_44px_rgba(3,10,28,0.4)]">
              {HISTORY_CONTENT.earlyTeamStory.map((para, idx) => (
                <p key={idx} className="text-base text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filosofi Nama: Al + Zu + Alfa Centauri */}
      <section className="relative z-10 py-14 sm:py-16 border-b border-blue-400/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-sky-300">
              IDENTITAS PERUSAHAAN
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              {HISTORY_CONTENT.namePhilosophy.title}
            </h2>
            <p className="text-base text-blue-100/90 leading-relaxed">
              {HISTORY_CONTENT.namePhilosophy.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HISTORY_CONTENT.namePhilosophy.parts.map((part) => (
              <article
                key={part.token}
                className="bg-white border border-blue-200/30 rounded-lg p-6 sm:p-7 space-y-3 shadow-[0_16px_44px_rgba(3,10,28,0.4)]"
              >
                <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
                  <span className="font-display text-3xl font-bold text-[#1F4BA5]">
                    {part.token}
                  </span>
                  <span className="text-xs font-semibold text-[#C8102E]">
                    {part.meaning}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {part.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Filosofi Logo AZC */}
      <section className="relative z-10 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Logo Display Panel */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-blue-200/30 rounded-lg p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-4 shadow-[0_16px_44px_rgba(3,10,28,0.4)]">
                <img
                  src={ASSETS.logo}
                  alt="Logo resmi AZC PT Alzufa Centauri"
                  referrerPolicy="no-referrer"
                  className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                />
                <p className="text-xs text-slate-500">
                  Lambang Resmi PT Alzufa Centauri (AZC)
                </p>
              </div>
            </div>

            {/* Logo Elements Explanation */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider text-sky-300">
                  MAKNA VISUAL
                </p>
                <h2 className="font-display text-3xl font-bold text-white">
                  {HISTORY_CONTENT.logoPhilosophy.title}
                </h2>
                <p className="text-base text-blue-100/90 leading-relaxed">
                  {HISTORY_CONTENT.logoPhilosophy.intro}
                </p>
              </div>

              <div className="space-y-4">
                {HISTORY_CONTENT.logoPhilosophy.elements.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-blue-200/30 rounded-lg p-5 space-y-1.5 shadow-[0_14px_38px_rgba(3,10,28,0.35)]"
                  >
                    <h3 className="font-display text-lg font-bold text-[#1F4BA5]">
                      0{idx + 1}. {item.element}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
