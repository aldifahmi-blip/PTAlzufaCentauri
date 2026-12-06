import { Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS, COMPANY_INFO, NAV_ITEMS, PageId } from '../data/companyData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="kontak-footer"
      className="bg-[#0F172A] text-slate-300 border-t-4 border-[#1F4BA5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          {/* Company Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded p-1.5 shrink-0">
                <img
                  src={ASSETS.logo}
                  alt="Logo PT Alzufa Centauri"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-white">
                  {COMPANY_INFO.name}
                </h2>
                <p className="text-xs text-slate-400">
                  {COMPANY_INFO.specialty}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              &ldquo;{COMPANY_INFO.tagline}&rdquo; — Berdiri sejak {COMPANY_INFO.foundedDate} di {COMPANY_INFO.address}.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold tracking-wider text-white">
              Navigasi Halaman
            </h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-slate-400 hover:text-white transition-colors duration-150 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold tracking-wider text-white">
              Hubungi Kami
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C8102E] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-500">Email Resmi</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-slate-200 hover:text-white underline decoration-slate-600 underline-offset-4 transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#1F4BA5] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-500">Telepon</span>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="text-slate-200 hover:text-white font-mono tabular-nums transition-colors"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1F4BA5] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-slate-500">Alamat Kantor</span>
                  <span className="text-slate-200">{COMPANY_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{COMPANY_INFO.copyright}</p>
          <p className="text-slate-500">
            Bandung, Jawa Barat · Didirikan {COMPANY_INFO.foundedDate}
          </p>
        </div>
      </div>
    </footer>
  );
}
