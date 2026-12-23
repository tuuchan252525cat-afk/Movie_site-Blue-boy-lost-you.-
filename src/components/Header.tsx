import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { MOVIE_INFO } from '../data/movieData';

interface HeaderProps {
  currentPage: 'home' | 'event';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateEvent: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigateHome,
  onNavigateEvent,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const primaryNavLinks = [
    { en: 'TRAILER', ja: 'ビジュアル', sectionId: 'trailer' },
    { en: 'INTRODUCTION', ja: 'イントロダクション', sectionId: 'introduction' },
    { en: 'STORY', ja: 'ストーリー', sectionId: 'story' },
    { en: 'CAST', ja: 'キャスト', sectionId: 'cast' },
    { en: 'STAFF', ja: 'スタッフ', sectionId: 'staff' },
  ];

  const handleSectionClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleEventClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    onNavigateEvent();
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-sm'
          : 'bg-white/95 backdrop-blur-sm border-b border-sky-100/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleSectionClick(e, 'top')}
          className="font-gothic text-sm sm:text-base font-bold tracking-[0.06em] text-[#1A2B3C] hover:text-[#2E98D4] transition-colors whitespace-nowrap shrink-0"
        >
          K&amp;M AOI FILM Project
        </a>

        {/* Zone 2: Centered Clean Single-Line Links */}
        <nav
          aria-label="メインナビゲーション"
          className="hidden lg:flex items-center gap-7"
        >
          {primaryNavLinks.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(e) => handleSectionClick(e, item.sectionId)}
              className="text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4] hover:text-[#18608E] border-b border-transparent hover:border-[#2E98D4] py-1 transition-colors whitespace-nowrap shrink-0"
            >
              {item.en}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action / Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            id="header-event-button"
            href="#/event"
            onClick={handleEventClick}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
              currentPage === 'event'
                ? 'bg-[#1E5AA8] text-white'
                : 'bg-[#2E98D4] hover:bg-[#2180BA] text-white'
            }`}
          >
            イベント情報
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#2E98D4] hover:text-[#18608E] transition-colors"
            aria-label={isMobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 bg-white border-b border-sky-100 shadow-lg px-6 py-6 max-h-[calc(100vh-3.5rem)] overflow-y-auto">
          <nav className="flex flex-col">
            <a
              href="#top"
              onClick={(e) => handleSectionClick(e, 'top')}
              className="flex items-center justify-between py-3.5 border-b border-sky-50 text-[#1A2B3C] hover:text-[#2E98D4] transition-colors"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2E98D4]">TOP</span>
              <span className="text-xs text-[#526577]">トップ</span>
            </a>

            <a
              href="#premiere"
              onClick={(e) => handleSectionClick(e, 'premiere')}
              className="flex items-center justify-between py-3.5 border-b border-sky-50 text-[#1A2B3C] hover:text-[#2E98D4] transition-colors"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-[#2E98D4]">SCREENING</span>
              <span className="text-xs text-[#526577]">完成披露試写会</span>
            </a>

            {primaryNavLinks.map((item) => (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => handleSectionClick(e, item.sectionId)}
                className="flex items-center justify-between py-3.5 border-b border-sky-50 text-[#1A2B3C] hover:text-[#2E98D4] transition-colors"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-[#2E98D4]">
                  {item.en}
                </span>
                <span className="text-xs text-[#526577]">{item.ja}</span>
              </a>
            ))}

            <a
              href="#/event"
              onClick={handleEventClick}
              className="flex items-center justify-between py-3.5 border-b border-sky-50 text-[#1A2B3C] hover:text-[#2E98D4] transition-colors"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-[#1E5AA8]">EVENT</span>
              <span className="text-xs text-[#526577]">イベント詳細ページ</span>
            </a>
          </nav>

          <div className="pt-5">
            <a
              href="#/event"
              onClick={handleEventClick}
              className="w-full flex items-center justify-center py-3 bg-[#1E5AA8] hover:bg-[#174888] text-white font-semibold text-xs tracking-wider transition-colors"
            >
              AOI FILM FEST 出演者募集を見る
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
