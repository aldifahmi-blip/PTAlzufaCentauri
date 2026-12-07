import { AchievementItem, DIVISION_HEADS, DivisionHead, FOUNDERS } from '../data/companyData';

/**
 * Bespoke certificate visual matching the 5 exact awards from the PDF proposal
 */
export function CertificateGraphic({
  achievement,
  compact = false,
}: {
  achievement: AchievementItem;
  compact?: boolean;
}) {
  const themeStyles: Record<
    AchievementItem['accentTheme'],
    { border: string; ribbon: string; titleColor: string; sealBorder: string }
  > = {
    'blue-gold': {
      border: 'border-[#1F4BA5]',
      ribbon: 'bg-[#1F4BA5]',
      titleColor: 'text-[#1F4BA5]',
      sealBorder: 'border-amber-500 bg-amber-50 text-amber-700',
    },
    'crimson-gold': {
      border: 'border-[#C8102E]',
      ribbon: 'bg-[#C8102E]',
      titleColor: 'text-[#C8102E]',
      sealBorder: 'border-amber-600 bg-amber-50 text-amber-800',
    },
    'navy-gold': {
      border: 'border-[#0F172A]',
      ribbon: 'bg-[#0F172A]',
      titleColor: 'text-[#1F4BA5]',
      sealBorder: 'border-amber-500 bg-amber-50 text-amber-700',
    },
    'emerald-gold': {
      border: 'border-emerald-800',
      ribbon: 'bg-emerald-800',
      titleColor: 'text-emerald-900',
      sealBorder: 'border-amber-500 bg-amber-50 text-amber-700',
    },
    'gold-amber': {
      border: 'border-amber-700',
      ribbon: 'bg-amber-700',
      titleColor: 'text-amber-800',
      sealBorder: 'border-amber-600 bg-amber-50 text-amber-800',
    },
  };

  const theme = themeStyles[achievement.accentTheme];

  return (
    <div
      className={`relative w-full bg-white border border-slate-200 overflow-hidden select-none ${
        compact ? 'aspect-[4/3]' : 'aspect-[4/3] max-h-[72vh]'
      }`}
    >
      {/* Decorative corner ribbons matching PDF certificate aesthetic */}
      <div
        className={`absolute top-0 left-0 w-16 h-16 sm:w-24 sm:h-24 -translate-x-1/2 -translate-y-1/2 rotate-45 ${theme.ribbon} opacity-90 pointer-events-none`}
      />
      <div
        className={`absolute bottom-0 right-0 w-16 h-16 sm:w-24 sm:h-24 translate-x-1/2 translate-y-1/2 rotate-45 ${theme.ribbon} opacity-90 pointer-events-none`}
      />

      {/* Outer formal certificate frame */}
      <div className={`absolute inset-2.5 sm:inset-3.5 border-2 ${theme.border} pointer-events-none`} />
      <div className="absolute inset-4 sm:inset-5 border border-amber-500/40 pointer-events-none" />

      <div
        className={`relative h-full flex flex-col justify-between items-center text-center ${
          compact ? 'p-5 sm:p-6' : 'p-8 sm:p-12'
        }`}
      >
        {/* Top Certificate Header */}
        <div className="space-y-0.5">
          <p
            className={`font-display font-bold tracking-[0.2em] text-slate-900 ${
              compact ? 'text-sm sm:text-base' : 'text-2xl sm:text-3xl'
            }`}
          >
            SERTIFIKAT
          </p>
          <p
            className={`font-semibold tracking-widest text-amber-700 ${
              compact ? 'text-[9px]' : 'text-xs sm:text-sm'
            }`}
          >
            PENGHARGAAN
          </p>
        </div>

        {/* Center Recipient & Award */}
        <div className="space-y-1 sm:space-y-2.5 max-w-lg">
          <p className={`text-slate-500 ${compact ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
            Dengan bangga dipersembahkan kepada:
          </p>
          <p
            className={`font-display font-bold tracking-tight ${theme.titleColor} ${
              compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-4xl'
            }`}
          >
            PT Alzufa Centauri
          </p>
          <p
            className={`font-semibold text-slate-900 leading-snug ${
              compact ? 'text-[11px] sm:text-xs line-clamp-2' : 'text-base sm:text-lg'
            }`}
          >
            {achievement.title}
          </p>
          {achievement.subtitle !== 'Sertifikat Penghargaan' && (
            <p
              className={`text-slate-700 font-medium ${
                compact ? 'text-[10px] truncate' : 'text-xs sm:text-sm'
              }`}
            >
              {achievement.subtitle}
            </p>
          )}
          <p
            className={`text-slate-500 font-medium tabular-nums ${
              compact ? 'text-[10px]' : 'text-xs sm:text-sm'
            }`}
          >
            {achievement.location} · {achievement.fullDate}
          </p>
        </div>

        {/* Bottom Signatories & Official Gold Seal */}
        <div className="w-full flex items-end justify-between gap-2 pt-2 border-t border-slate-200/80">
          <div className="flex-1 text-left">
            {achievement.signatories[0] && (
              <div>
                <p
                  className={`font-semibold text-slate-800 ${
                    compact ? 'text-[9px]' : 'text-xs'
                  }`}
                >
                  {achievement.signatories[0].name}
                </p>
                <p className={`text-slate-500 ${compact ? 'text-[8px]' : 'text-[11px]'}`}>
                  {achievement.signatories[0].role}
                </p>
              </div>
            )}
          </div>

          <div
            className={`shrink-0 rounded-full border-2 flex flex-col items-center justify-center ${
              theme.sealBorder
            } ${compact ? 'w-10 h-10' : 'w-16 h-16 sm:w-18 sm:h-18'}`}
          >
            <span
              className={`font-display font-bold tabular-nums leading-none ${
                compact ? 'text-[11px]' : 'text-sm sm:text-base'
              }`}
            >
              {achievement.year}
            </span>
            <span
              className={`font-semibold leading-none mt-0.5 ${
                compact ? 'text-[7px]' : 'text-[9px]'
              }`}
            >
              AZC
            </span>
          </div>

          <div className="flex-1 text-right">
            {achievement.signatories[1] ? (
              <div>
                <p
                  className={`font-semibold text-slate-800 ${
                    compact ? 'text-[9px]' : 'text-xs'
                  }`}
                >
                  {achievement.signatories[1].name}
                </p>
                <p className={`text-slate-500 ${compact ? 'text-[8px]' : 'text-[11px]'}`}>
                  {achievement.signatories[1].role}
                </p>
              </div>
            ) : (
              <div>
                <p
                  className={`font-semibold text-slate-800 ${
                    compact ? 'text-[9px]' : 'text-xs'
                  }`}
                >
                  {achievement.location}
                </p>
                <p className={`text-slate-500 ${compact ? 'text-[8px]' : 'text-[11px]'}`}>
                  Lokasi Acara
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean corporate placeholder avatar for Wakil Direktur Utama (Zulfikar)
 */
export function FounderPlaceholderAvatar({ initials }: { initials: string }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#1F4BA5] to-[#132F6B] flex flex-col items-center justify-center overflow-hidden select-none">
      <div className="absolute inset-0 blueprint-grid opacity-20" />
      <svg
        viewBox="0 0 200 220"
        className="w-3/4 h-3/4 text-white/90 relative z-10"
        aria-hidden="true"
      >
        <circle
          cx="100"
          cy="82"
          r="52"
          fill="rgba(255,255,255,0.08)"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
        />
        <circle cx="100" cy="74" r="28" fill="rgba(255,255,255,0.9)" />
        <path
          d="M36 206 C36 154, 64 128, 100 128 C136 128, 164 154, 164 206 Z"
          fill="#0F172A"
        />
        <polygon points="84,128 100,164 116,128" fill="#FFFFFF" />
        <polygon points="96,134 104,134 107,188 100,198 93,188" fill="#C8102E" />
      </svg>
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white/80 font-medium z-10 px-2">
        <span>Avatar Placeholder</span>
        <span className="font-display tracking-wider">{initials}</span>
      </div>
    </div>
  );
}

/**
 * Organizational Chart matching Gambar 2.2 in the PDF proposal
 */
export function OrgChartDiagram() {
  const dirut = FOUNDERS[0];
  const wadirut = FOUNDERS[1];

  return (
    <div className="min-w-[960px] bg-white p-8 sm:p-10 blueprint-grid relative">
      {/* Header banner inside diagram */}
      <div className="border-b border-slate-200 pb-4 mb-8">
        <p className="font-display text-lg font-bold text-[#1F4BA5] tracking-tight">
          Struktur Organisasi PT Alzufa Centauri
        </p>
        <p className="text-xs text-slate-500">
          Konsultan Perancangan Tata Letak Fasilitas · Kabupaten Bandung, Jawa Barat
        </p>
      </div>

      {/* Vertical Executive Hierarchy: Direktur Utama -> Wakil Direktur Utama -> 8 Divisi */}
      <div className="flex flex-col items-center">
        {/* Level 1: Direktur Utama */}
        <div className="w-72 bg-[#1F4BA5] text-white rounded border border-[#163880] px-5 py-4 text-center shadow-xs">
          <p className="text-[11px] font-medium text-blue-100 tracking-wide">
            {dirut.role}
          </p>
          <p className="font-display text-lg font-bold mt-0.5">Aldi Fahmi</p>
        </div>

        {/* Vertical stem from Direktur Utama to Wakil Direktur Utama */}
        <div className="w-[2px] h-7 bg-[#1F4BA5]" />

        {/* Level 2: Wakil Direktur Utama */}
        <div className="w-72 bg-white text-slate-900 rounded border-2 border-[#1F4BA5] px-5 py-4 text-center shadow-xs">
          <p className="text-[11px] font-semibold text-[#C8102E] tracking-wide">
            {wadirut.role}
          </p>
          <p className="font-display text-lg font-bold mt-0.5 text-slate-900">
            Zulfikar
          </p>
        </div>

        {/* Center vertical stem down to 8 divisions */}
        <div className="w-[2px] h-8 bg-[#1F4BA5]" />
      </div>

      {/* Horizontal distribution bus across all 8 divisions */}
      <div className="grid grid-cols-8 gap-2.5">
        {DIVISION_HEADS.map((head, idx) => (
          <div key={head.no} className="relative flex flex-col items-center pt-6">
            {/* Pixel-aligned horizontal bus segment */}
            <div
              aria-hidden="true"
              className={`absolute top-0 h-[2px] bg-[#1F4BA5] ${
                idx === 0
                  ? 'left-1/2 -right-[5px]'
                  : idx === DIVISION_HEADS.length - 1
                  ? '-left-[5px] right-1/2'
                  : '-left-[5px] -right-[5px]'
              }`}
            />
            {/* Vertical drop stem */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-6 bg-[#1F4BA5]"
            />

            <div className="w-full h-full bg-white border border-slate-300 rounded p-3 text-center shadow-xs hover:border-[#1F4BA5] transition-colors flex flex-col justify-between min-h-[110px]">
              <div className="flex-1 flex items-center justify-center">
                <p className="text-[11px] font-bold text-[#1F4BA5] leading-snug">
                  {head.division}
                </p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-800 leading-tight">
                  ({head.shortName})
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Staff Profile Directory Visual matching Tabel 2.2 Profil Staff PT Alzufa Centauri
 */
export function StaffProfileGraphic({
  onSelectHead,
}: {
  onSelectHead?: (head: DivisionHead) => void;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded p-6 sm:p-8 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F4BA5]">
            Profil Staff Perusahaan PT Alzufa Centauri
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Delapan kepala divisi lintas disiplin Teknik Industri, Administrasi Bisnis, dan Informatika. Klik foto untuk melihat biodata singkat.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DIVISION_HEADS.map((head) => (
          <div
            key={head.no}
            className="bg-[#F8FAFC] border border-slate-200 rounded p-4 flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-3">
              {/* Clickable Portrait Photo from Tabel 2.2 */}
              <button
                type="button"
                onClick={() => onSelectHead?.(head)}
                aria-label={`Lihat biodata singkat ${head.name}`}
                title={`Klik untuk melihat biodata ${head.name}`}
                className="group relative shrink-0 rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5]"
              >
                <img
                  src={head.photoUrl}
                  alt={`Foto ${head.name}, ${head.roleTitle}`}
                  referrerPolicy="no-referrer"
                  className="w-12 h-14 rounded object-cover object-top border border-slate-200 bg-slate-100 group-hover:border-[#1F4BA5] group-hover:ring-2 group-hover:ring-[#1F4BA5]/25 transition-all"
                />
              </button>

              <div className="min-w-0 space-y-0.5">
                <p className="font-display text-base font-bold text-slate-900 leading-tight truncate">
                  {head.name}
                </p>
                <p className="text-xs text-[#1F4BA5] font-medium truncate">
                  {head.roleTitle}
                </p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200/80 space-y-1.5">
              <p className="text-xs text-slate-600 leading-relaxed">
                {head.jobSummary}
              </p>
              <div className="flex items-center justify-between gap-2 pt-1">
                <p className="text-[11px] font-medium text-slate-500 truncate">
                  Pendidikan: <span className="text-slate-800">{head.education}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onSelectHead?.(head)}
                  className="text-[11px] font-semibold text-[#1F4BA5] hover:text-[#C8102E] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Biodata
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
