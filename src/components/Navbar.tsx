import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, COMPANY_INFO, NAV_ITEMS, PageId } from '../data/companyData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const handleContactScroll = () => {
    setMobileOpen(false);
    const footerEl = document.getElementById('kontak-footer');
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark (Single-line, clean) */}
        <button
          type="button"
          onClick={() => handleSelect('utama')}
          className="flex items-center gap-3 text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4BA5] rounded"
          aria-label="Kembali ke halaman Utama PT Alzufa Centauri"
        >
          <img
            src={ASSETS.logo}
            alt="Logo PT Alzufa Centauri"
            referrerPolicy="no-referrer"
            className="h-9 w-9 object-contain shrink-0"
          />
          <span className="font-display text-xl font-bold tracking-tight text-[#1F4BA5] whitespace-nowrap shrink-0">
            {COMPANY_INFO.name}
          </span>
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F4BA5] ${
                  isActive
                    ? 'text-[#1F4BA5] font-semibold'
                    : 'text-slate-600 hover:text-[#1F4BA5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[1px] h-[2px] transition-transform duration-150 origin-left ${
                    isActive ? 'bg-[#C8102E] scale-x-100' : 'bg-[#1F4BA5] scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleContactScroll}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-[#1F4BA5] hover:bg-[#163880] rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4BA5]"
          >
            Kontak Kami
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded text-slate-700 hover:text-[#1F4BA5] hover:bg-slate-100 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1F4BA5]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 shadow-sm"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 min-h-[44px] rounded text-sm font-medium flex items-center justify-between transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#1F4BA5]/8 text-[#1F4BA5] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#1F4BA5]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[#C8102E]">Aktif</span>
                  )}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleContactScroll}
                className="w-full min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#1F4BA5] hover:bg-[#163880] rounded transition-colors duration-150"
              >
                Kontak Kami
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
