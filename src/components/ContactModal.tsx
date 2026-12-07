import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '../data/companyData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const whatsappNumber = COMPANY_INFO.phone.startsWith('0')
    ? `62${COMPANY_INFO.phone.slice(1)}`
    : COMPANY_INFO.phone;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-[#F8FAFC]">
          <div className="flex items-center gap-3.5">
            <div className="bg-white border border-slate-200 rounded p-1.5 shrink-0">
              <img
                src={ASSETS.logo}
                alt="Logo PT Alzufa Centauri"
                referrerPolicy="no-referrer"
                className="w-9 h-9 object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C8102E]">
                HUBUNGI PERUSAHAAN
              </p>
              <h2
                id="contact-modal-title"
                className="font-display text-2xl font-bold text-[#1F4BA5] leading-tight"
              >
                Kontak {COMPANY_INFO.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela kontak"
            className="inline-flex items-center justify-center w-10 h-10 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1F4BA5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contact Channels */}
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            Pilih saluran komunikasi resmi di bawah ini untuk terhubung langsung melalui email atau nomor telepon perusahaan.
          </p>

          {/* Email Action Row */}
          <div className="border border-slate-200 rounded-md p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-10 h-10 rounded bg-[#1F4BA5]/10 text-[#1F4BA5] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Email Resmi</p>
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=Konsultasi%20Tata%20Letak%20Fasilitas%20-%20PT%20Alzufa%20Centauri`}
                  className="text-sm sm:text-base font-semibold text-slate-900 hover:text-[#1F4BA5] break-all transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors duration-150 whitespace-nowrap"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=Konsultasi%20Tata%20Letak%20Fasilitas%20-%20PT%20Alzufa%20Centauri`}
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1F4BA5] hover:bg-[#163880] rounded transition-colors duration-150 whitespace-nowrap"
              >
                Kirim Email
              </a>
            </div>
          </div>

          {/* Phone & WhatsApp Action Row */}
          <div className="border border-slate-200 rounded-md p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-10 h-10 rounded bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Nomor Telepon / WhatsApp</p>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-sm sm:text-base font-mono font-semibold tabular-nums text-slate-900 hover:text-[#C8102E] transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              <button
                type="button"
                onClick={() => handleCopy(COMPANY_INFO.phone, 'phone')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors duration-150 whitespace-nowrap"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-white bg-[#C8102E] hover:bg-[#A10B23] rounded transition-colors duration-150 whitespace-nowrap"
              >
                Telepon
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1F4BA5] bg-[#1F4BA5]/10 hover:bg-[#1F4BA5]/15 rounded transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Office Address */}
          <div className="flex items-start gap-3 pt-2 text-xs sm:text-sm text-slate-600">
            <MapPin className="w-4 h-4 text-[#1F4BA5] mt-0.5 shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.address}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
