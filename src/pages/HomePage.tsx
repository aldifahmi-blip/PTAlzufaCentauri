import { ArrowRight, Mail } from 'lucide-react';
import { ASSETS, COMPANY_INFO, HOME_CONTENT, PageId } from '../data/companyData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenContact: () => void;
}

export function HomePage({ onNavigate, onOpenContact }: HomePageProps) {
  return (
    <div>
      {/* Centered Hero Section */}
      <section className="relative bg-white border-b border-slate-200 blueprint-grid overflow-hidden">
        {/* Subtle Architectural Corner Frames */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-0 max-w-6xl mx-auto"
        >
          <span className="absolute top-6 left-6 w-6 h-6 border-t-2 border-l-2 border-[#1F4BA5]/25" />
          <span className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-[#1F4BA5]/25" />
          <span className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-[#1F4BA5]/25" />
          <span className="absolute bottom-6 right-6 w-6 h-6 border-b-2 border-r-2 border-[#1F4BA5]/25" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="flex flex-col items-center text-center">
            {/* Large Centered Company Logo */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm mb-6">
              <img
                src={ASSETS.logo}
                alt="Logo resmi PT Alzufa Centauri"
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain"
              />
            </div>

            {/* Welcome Kicker */}
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#C8102E] mb-2">
              SELAMAT DATANG DI
            </p>

            {/* Primary Display Brand Title */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#1F4BA5] leading-[1.06] [text-wrap:balance]">
              {COMPANY_INFO.name}
            </h1>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('sejarah')}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1F4BA5] hover:bg-[#163880] text-white text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5]"
              >
                <span>Pelajari Sejarah Kami</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('struktur')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5]"
              >
                <span>Lihat Struktur Organisasi</span>
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#FEF2F2] text-[#C8102E] border border-[#C8102E]/40 text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Kontak Kami</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Profil Singkat & Skematik Tata Letak */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider text-[#C8102E]">
                  PROFIL SINGKAT PERUSAHAAN
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  {HOME_CONTENT.welcomeTitle}
                </h2>
              </div>

              <p className="text-lg font-medium text-slate-900 leading-relaxed">
                {HOME_CONTENT.welcomeLead}
              </p>
              {HOME_CONTENT.welcomeBody.map((paragraph, idx) => (
                <p key={idx} className="text-base text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Architectural Blueprint Showcase Card */}
            <div className="lg:col-span-6 flex">
              <div className="w-full bg-white border border-slate-200 rounded p-6 sm:p-8 flex flex-col justify-between shadow-xs">
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-display text-sm font-semibold tracking-wider text-[#1F4BA5]">
                      SKEMATIK TATA LETAK FASILITAS
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#C8102E] font-semibold">
                      Sejak 2010
                    </span>
                  </div>

                  {/* Crisp Architectural Floorplan SVG */}
                  <div className="bg-slate-50 border border-slate-200 rounded p-4">
                    <svg
                      viewBox="0 0 360 210"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Diagram konseptual tata letak fasilitas industri minimalis"
                    >
                      {/* Outer factory perimeter */}
                      <rect
                        x="12"
                        y="12"
                        width="336"
                        height="186"
                        fill="#FFFFFF"
                        stroke="#1F4BA5"
                        strokeWidth="2"
                      />
                      {/* Storage I */}
                      <rect
                        x="24"
                        y="24"
                        width="82"
                        height="72"
                        fill="#EFF6FF"
                        stroke="#1F4BA5"
                        strokeWidth="1.2"
                      />
                      <text x="34" y="46" fill="#1F4BA5" fontSize="9.5" fontWeight="700">
                        STORAGE I
                      </text>
                      <text x="34" y="62" fill="#334155" fontSize="9">
                        Bahan Baku
                      </text>
                      <text x="34" y="75" fill="#64748B" fontSize="8">
                        &amp; Subcontract
                      </text>

                      {/* Main Production Line */}
                      <rect
                        x="124"
                        y="24"
                        width="136"
                        height="112"
                        fill="#F8FAFC"
                        stroke="#1F4BA5"
                        strokeWidth="1.2"
                      />
                      <text x="134" y="46" fill="#1F4BA5" fontSize="9.5" fontWeight="700">
                        PROCESS &amp; PRODUCT LAYOUT
                      </text>
                      <rect x="138" y="60" width="46" height="26" fill="#DBEAFE" stroke="#1F4BA5" strokeWidth="1" />
                      <rect x="198" y="60" width="46" height="26" fill="#DBEAFE" stroke="#1F4BA5" strokeWidth="1" />
                      <rect x="138" y="96" width="46" height="26" fill="#DBEAFE" stroke="#1F4BA5" strokeWidth="1" />
                      <rect x="198" y="96" width="46" height="26" fill="#FEE2E2" stroke="#C8102E" strokeWidth="1" />

                      {/* Warehouse */}
                      <rect
                        x="276"
                        y="24"
                        width="60"
                        height="162"
                        fill="#FEF2F2"
                        stroke="#C8102E"
                        strokeWidth="1.2"
                      />
                      <text x="282" y="46" fill="#C8102E" fontSize="9" fontWeight="700">
                        WAREHOUSE
                      </text>
                      <text x="282" y="62" fill="#334155" fontSize="9">
                        Produk
                      </text>
                      <text x="282" y="74" fill="#334155" fontSize="9">
                        Jadi
                      </text>

                      {/* Storage II */}
                      <rect
                        x="24"
                        y="112"
                        width="82"
                        height="74"
                        fill="#F1F5F9"
                        stroke="#64748B"
                        strokeWidth="1"
                      />
                      <text x="34" y="134" fill="#334155" fontSize="9" fontWeight="600">
                        STORAGE II
                      </text>
                      <text x="34" y="148" fill="#64748B" fontSize="8">
                        Komponen Penunjang
                      </text>

                      {/* Flow Path */}
                      <path
                        d="M 106 60 L 124 60 M 260 109 L 276 109"
                        stroke="#C8102E"
                        strokeWidth="2"
                      />
                      <text x="124" y="162" fill="#1F4BA5" fontSize="9" fontWeight="600">
                        Minimalis · Efektif · Minimasi OMH
                      </text>
                    </svg>
                  </div>
                </div>

                {/* Key summary indicators */}
                <div className="grid grid-cols-3 gap-4 pt-5 mt-5 border-t border-slate-100">
                  <div>
                    <p className="font-display text-2xl font-bold text-[#1F4BA5] tabular-nums">
                      2010
                    </p>
                    <p className="text-xs text-slate-500">Tahun Berdiri</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                      8 Divisi
                    </p>
                    <p className="text-xs text-slate-500">Struktur Perusahaan</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-[#C8102E] tabular-nums">
                      5
                    </p>
                    <p className="text-xs text-slate-500">Penghargaan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Visi & Misi (4 Poin) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Visi */}
          <div className="bg-[#1F4BA5] text-white rounded p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-4 space-y-2">
                <span className="text-xs font-semibold tracking-wider text-blue-200">
                  ARAH JANGKA PANJANG
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {HOME_CONTENT.visionTitle}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="text-lg sm:text-xl text-blue-50 leading-relaxed font-normal">
                  &ldquo;{HOME_CONTENT.visionText}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Misi (4 Poin) */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#C8102E] mb-1">
                  KOMITMEN LAYANAN
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  {HOME_CONTENT.missionTitle}
                </h2>
              </div>
              <p className="text-sm text-slate-500 max-w-md">
                Empat pilar kerja PT Alzufa Centauri dalam merancang tata letak fasilitas industri yang terukur.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HOME_CONTENT.missions.map((mission) => (
                <article
                  key={mission.number}
                  className="bg-[#F8FAFC] border border-slate-200 rounded p-6 sm:p-7 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-bold text-[#1F4BA5] tabular-nums">
                        {mission.number}.
                      </span>
                      <span className="h-[2px] w-8 bg-[#C8102E]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {mission.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {mission.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
