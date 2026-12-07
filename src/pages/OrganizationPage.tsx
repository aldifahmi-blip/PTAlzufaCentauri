import { useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { DIVISION_HEADS, DivisionHead } from '../data/companyData';
import { OrgChartDiagram, StaffProfileGraphic } from '../components/VisualAssets';
import { StaffDetailModal } from '../components/StaffDetailModal';

export function OrganizationPage() {
  const [zoom, setZoom] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<DivisionHead | null>(null);

  const handleZoomIn = () => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))));
  const handleReset = () => setZoom(1);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 blueprint-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#C8102E]">
              Tata Kelola &amp; Kepemimpinan Divisi
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1F4BA5] [text-wrap:balance]">
              Struktur Organisasi Perusahaan
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              PT Alzufa Centauri dipimpin oleh Direktur Utama (Aldi Fahmi) dan Wakil Direktur Utama (Zulfikar) yang membawahi delapan divisi fungsional guna memastikan setiap unit kerja berjalan terarah dan selaras dengan tujuan perusahaan.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Zoomable Organization Chart */}
      <section className="py-14 sm:py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Bagan Struktur Organisasi
              </h2>
              <p className="text-sm text-slate-600">
                Gunakan kontrol perbesaran untuk meninjau detail bagan struktur organisasi perusahaan.
              </p>
            </div>

            {/* Zoom Toolbar */}
            <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded p-1.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 0.6}
                className="p-2 rounded text-slate-700 hover:text-[#1F4BA5] hover:bg-slate-100 disabled:opacity-40 transition-colors"
                aria-label="Perkecil bagan struktur organisasi"
                title="Perkecil"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-mono tabular-nums font-semibold text-slate-700 min-w-[3.25rem] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= 1.6}
                className="p-2 rounded text-slate-700 hover:text-[#1F4BA5] hover:bg-slate-100 disabled:opacity-40 transition-colors"
                aria-label="Perbesar bagan struktur organisasi"
                title="Perbesar"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="p-2 rounded text-slate-700 hover:text-[#1F4BA5] hover:bg-slate-100 transition-colors"
                aria-label="Atur ulang ukuran bagan ke 100%"
                title="Atur Ulang 100%"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <span className="w-[1px] h-5 bg-slate-200 mx-0.5" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-semibold text-[#1F4BA5] hover:bg-slate-100 transition-colors"
              >
                {isExpanded ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tutup Layar Penuh</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Layar Penuh</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Chart Viewport */}
          <div
            className={
              isExpanded
                ? 'fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs p-4 sm:p-8 flex flex-col'
                : 'bg-white border border-slate-200 rounded overflow-hidden'
            }
          >
            {isExpanded && (
              <div className="bg-white border border-slate-200 rounded-t px-4 py-3 flex items-center justify-between gap-4">
                <span className="font-display text-lg font-bold text-[#1F4BA5]">
                  Bagan Struktur Organisasi — PT Alzufa Centauri
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    className="p-2 rounded border border-slate-200 hover:bg-slate-100 text-slate-700"
                    aria-label="Perkecil bagan"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono tabular-nums font-semibold px-2">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    className="p-2 rounded border border-slate-200 hover:bg-slate-100 text-slate-700"
                    aria-label="Perbesar bagan"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExpanded(false)}
                    className="ml-2 px-3 py-1.5 text-xs font-semibold text-white bg-[#C8102E] hover:bg-[#A10B23] rounded"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            )}

            <div
              className={`overflow-auto bg-white ${
                isExpanded ? 'flex-1 rounded-b border-x border-b border-slate-200' : 'max-h-[640px]'
              }`}
            >
              <div
                className="origin-top-left transition-transform duration-150 ease-out"
                style={{
                  transform: `scale(${zoom})`,
                  width: `${100 / zoom}%`,
                }}
              >
                <OrgChartDiagram />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabel 8 Kepala Divisi */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#C8102E]">
              DIREKTORI KEPEMIMPINAN
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Daftar 8 Kepala Divisi
            </h2>
            <p className="text-sm text-slate-600">
              Data delapan kepala divisi PT Alzufa Centauri sesuai struktur operasional perusahaan. Klik foto untuk melihat biodata singkat.
            </p>
          </div>

          <div className="border border-slate-200 rounded overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1F4BA5] text-white text-xs sm:text-sm">
                    <th scope="col" className="py-3.5 px-4 font-semibold w-20">
                      Foto
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Nama
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Divisi / Jabatan
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Pendidikan Terakhir
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {DIVISION_HEADS.map((head, idx) => (
                    <tr
                      key={head.no}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                    >
                      <td className="py-2.5 px-4">
                        <button
                          type="button"
                          onClick={() => setSelectedStaff(head)}
                          aria-label={`Lihat biodata ${head.name}`}
                          className="group block rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5] cursor-pointer"
                        >
                          <img
                            src={head.photoUrl}
                            alt={`Foto ${head.name}, ${head.roleTitle}`}
                            referrerPolicy="no-referrer"
                            className="w-12 h-14 object-cover object-top rounded border border-slate-200 bg-slate-100 group-hover:border-[#1F4BA5] group-hover:ring-2 group-hover:ring-[#1F4BA5]/25 transition-all"
                          />
                        </button>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                        {head.name}
                      </td>
                      <td className="py-3.5 px-4 text-[#1F4BA5] font-medium">
                        {head.roleTitle}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {head.education}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Profil Staff */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#C8102E]">
              PROFIL STAFF PERUSAHAAN
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Profil Staff &amp; Tugas Divisi
            </h2>
          </div>

          <StaffProfileGraphic onSelectHead={setSelectedStaff} />
        </div>
      </section>

      <StaffDetailModal
        staff={selectedStaff}
        onClose={() => setSelectedStaff(null)}
        onSelect={setSelectedStaff}
      />
    </div>
  );
}
