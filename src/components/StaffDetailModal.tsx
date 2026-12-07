import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DIVISION_HEADS, DivisionHead } from '../data/companyData';

interface StaffDetailModalProps {
  staff: DivisionHead | null;
  onClose: () => void;
  onSelect: (staff: DivisionHead) => void;
}

export function StaffDetailModal({ staff, onClose, onSelect }: StaffDetailModalProps) {
  useEffect(() => {
    if (!staff) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = DIVISION_HEADS.findIndex((item) => item.no === staff.no);
        const next = DIVISION_HEADS[(idx + 1) % DIVISION_HEADS.length];
        onSelect(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = DIVISION_HEADS.findIndex((item) => item.no === staff.no);
        const prev =
          DIVISION_HEADS[(idx - 1 + DIVISION_HEADS.length) % DIVISION_HEADS.length];
        onSelect(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [staff, onClose, onSelect]);

  if (!staff) return null;

  const currentIdx = DIVISION_HEADS.findIndex((item) => item.no === staff.no);
  const prevStaff =
    DIVISION_HEADS[(currentIdx - 1 + DIVISION_HEADS.length) % DIVISION_HEADS.length];
  const nextStaff = DIVISION_HEADS[(currentIdx + 1) % DIVISION_HEADS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="staff-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#F8FAFC]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C8102E]">
              BIODATA KEPALA DIVISI
            </p>
            <p className="text-xs text-slate-500">
              {staff.division} · PT Alzufa Centauri
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup biodata kepala divisi"
            className="inline-flex items-center justify-center w-10 h-10 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1F4BA5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Body */}
        <div className="p-6 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="w-32 sm:w-36 aspect-[6/7] rounded border border-slate-200 bg-slate-100 overflow-hidden shrink-0">
              <img
                src={staff.photoUrl}
                alt={`Foto ${staff.name}, ${staff.roleTitle}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#1F4BA5] tracking-wide">
                  {staff.roleTitle}
                </p>
                <h2
                  id="staff-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mt-0.5"
                >
                  {staff.name}
                </h2>
              </div>

              <dl className="space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Tempat, Tanggal Lahir</dt>
                  <dd className="font-medium text-slate-900 tabular-nums">
                    {staff.birthPlaceDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Pendidikan &amp; Universitas</dt>
                  <dd className="font-medium text-slate-900">
                    <span>{staff.education}</span>
                    <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                    <span>{staff.university}</span>
                    <span className="ml-1.5 text-xs font-mono tabular-nums text-slate-500">
                      ({staff.graduationPeriod})
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Tempat Tinggal</dt>
                  <dd className="text-slate-700">{staff.address}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-1.5">
            <h3 className="text-xs font-semibold tracking-wider text-slate-500">
              TUGAS &amp; TANGGUNG JAWAB
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">{staff.jobSummary}</p>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelect(prevStaff)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#1F4BA5] hover:bg-slate-200/60 rounded transition-colors duration-150"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span className="truncate max-w-[140px] sm:max-w-none">{prevStaff.name}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelect(nextStaff)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#1F4BA5] hover:bg-slate-200/60 rounded transition-colors duration-150"
          >
            <span className="truncate max-w-[140px] sm:max-w-none">{nextStaff.name}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
