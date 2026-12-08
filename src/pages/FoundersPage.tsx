import { FOUNDERS } from '../data/companyData';
import { FounderPlaceholderAvatar } from '../components/VisualAssets';
import { HologramPageBackdrop } from '../components/HologramBackdrop';

export function FoundersPage() {
  return (
    <div className="relative bg-gradient-to-b from-[#061126] via-[#08193A] to-[#0D2454]">
      <HologramPageBackdrop />

      {/* Page Header */}
      <section className="relative z-10 border-b border-blue-400/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-sky-300">
              Profil Pendiri · PT Alzufa Centauri
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance] drop-shadow-[0_2px_16px_rgba(37,99,235,0.35)]">
              Pendiri Perusahaan
            </h1>
            <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed">
              PT Alzufa Centauri didirikan oleh dua praktisi Teknik Industri lulusan Itenas Bandung dan Universitas Indonesia yang berkomitmen menghadirkan solusi tata letak minimalis tetapi efektif.
            </p>
          </div>
        </div>
      </section>

      {/* Two Founder Cards */}
      <section className="relative z-10 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {FOUNDERS.map((founder) => (
              <article
                key={founder.id}
                className="bg-white border border-blue-200/30 rounded-lg overflow-hidden flex flex-col shadow-[0_18px_46px_rgba(3,10,28,0.45)]"
              >
                {/* Top Split: Portrait + Primary Identity */}
                <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-slate-200">
                  <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto sm:min-h-[300px] bg-slate-100 overflow-hidden">
                    {founder.photoUrl ? (
                      <img
                        src={founder.photoUrl}
                        alt={`Foto ${founder.name}, ${founder.role}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <FounderPlaceholderAvatar initials={founder.initials} />
                    )}
                  </div>

                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <p className="text-xs font-semibold tracking-wider text-[#C8102E]">
                        {founder.role}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                        {founder.name}
                      </h2>

                      <dl className="space-y-2 pt-1 text-sm">
                        <div>
                          <dt className="text-xs text-slate-500">Tempat, Tanggal Lahir</dt>
                          <dd className="font-medium text-slate-800 tabular-nums">
                            {founder.birthPlaceDate}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Email &amp; Telepon</dt>
                          <dd className="text-slate-700 font-medium break-all">
                            <a
                              href={`mailto:${founder.email}`}
                              className="text-[#1F4BA5] hover:underline"
                            >
                              {founder.email}
                            </a>
                            <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums text-xs text-slate-600">
                              {founder.phone}
                            </span>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Alamat</dt>
                          <dd className="text-slate-700">{founder.address}</dd>
                        </div>
                      </dl>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
                      {founder.bio}
                    </p>
                  </div>
                </div>

                {/* Bottom: Riwayat Pendidikan */}
                <div className="p-6 sm:p-7 bg-[#F8FAFC] flex-1 space-y-4">
                  <h3 className="font-display text-lg font-bold text-[#1F4BA5]">
                    Riwayat Pendidikan
                  </h3>
                  <ul className="space-y-3">
                    {founder.education.map((edu, idx) => (
                      <li
                        key={idx}
                        className="bg-white border border-slate-200 rounded p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {edu.degree}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-600">
                            {edu.institution}
                          </p>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-[#1F4BA5] font-medium shrink-0">
                          {edu.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
