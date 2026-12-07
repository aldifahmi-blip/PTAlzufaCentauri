/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PageId } from './data/companyData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { HomePage } from './pages/HomePage';
import { HistoryPage } from './pages/HistoryPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { FoundersPage } from './pages/FoundersPage';
import { OrganizationPage } from './pages/OrganizationPage';

const VALID_PAGES: PageId[] = ['utama', 'sejarah', 'prestasi', 'pendiri', 'struktur'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (VALID_PAGES.includes(hash)) {
    return hash;
  }
  return 'utama';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('utama');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'utama' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenContact={() => setContactOpen(true)}
          />
        )}
        {currentPage === 'sejarah' && <HistoryPage />}
        {currentPage === 'prestasi' && <AchievementsPage />}
        {currentPage === 'pendiri' && <FoundersPage />}
        {currentPage === 'struktur' && <OrganizationPage />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
