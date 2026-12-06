import { ArrowRight } from 'lucide-react';
import { ASSETS, COMPANY_INFO, HOME_CONTENT, PageId } from '../data/companyData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white border-b border-slate-200 blueprint-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Dominant Focal Content */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-white border border-slate-200 rounded p-2.5 shadow-xs shrink-0">
                  <img
                    src={ASSETS.logo}
                    alt="Logo resmi PT Alzufa Centauri"
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                  />
                </div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium">
                  <span>{COMPANY_INFO.specialty}</span>
                  <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                  <span>{COMPANY_INFO.city}</span>
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1F4BA5] leading-[1.08] [text-wrap:balance]">
                  {COMPANY_INFO.name}
                </h1>
                <p className="text-xl sm:text-2xl font-medium text-slate-900 leading-snug max-w-xl">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </p>
                <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                  Berfokus pada pengembangan, perbaikan, dan perancangan tata letak fasilitas industri berbasis analisis data serta pembuatan template 2D (AutoCAD) dan 3D (SketchUp) untuk optimalisasi area kerja dan minimasi ongkos material handling (OMH).
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('sejarah')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1F4BA5] hover:bg-[#163880] text-white text-sm font-semibold rounded transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5]"
                >
                  <span>Pelajari Sejarah Kami</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('struktur')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold rounded transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5]"
                >
                  <span>Lihat Struktur Organisasi</span>
                </button>
              </div>
            </div>

            {/* Right Architectural Blueprint Showcase Card */}
            <div className="lg:col-span-5 flex">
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

      {/* Bagian Selamat Datang */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#C8102E]">
                PROFIL SINGKAT PERUSAHAAN
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                {HOME_CONTENT.welcomeTitle}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-lg font-medium text-slate-900 leading-relaxed">
                {HOME_CONTENT.welcomeLead}
              </p>
              {HOME_CONTENT.welcomeBody.map((paragraph, idx) => (
                <p key={idx} className="text-base text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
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
