import React, { useState } from 'react';
import { ArrowUp, Share2, Check } from 'lucide-react';
import { MOVIE_INFO, SCREENING_EVENT } from '../data/movieData';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateEvent: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateEvent,
}) => {
  const [isCopied, setIsCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleShareX = () => {
    const text = encodeURIComponent(
      `現役高校生が描く、高校生の恋愛のリアル。映画『${MOVIE_INFO.title}』公式サイト。2027年3月13日 福岡上映会「${SCREENING_EVENT.name}」開催決定！\n#君を失う青い僕 #AOIFILMFEST #高校生映画\n`
    );
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(window.location.href)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSectionLink = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigateHome(sectionId);
  };

  const handleEventLink = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigateEvent();
  };

  return (
    <footer className="bg-[#050910] text-white pt-20 pb-20 md:pb-14 px-5 sm:px-8 border-t border-white/10 font-gothic">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-[11px] tracking-[0.26em] text-sky-300/80 mb-2">
          {MOVIE_INFO.englishTitle}
        </p>
        <p className="font-mincho text-3xl sm:text-4xl font-bold tracking-[0.14em] text-white">
          {MOVIE_INFO.title}
        </p>
        <p className="text-xs text-white/75 tracking-[0.14em] mt-3">
          {MOVIE_INFO.catchphrase}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-x-5 gap-y-1">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="font-gothic text-3xl font-bold tracking-tight text-white">
              2027.3.13
            </span>
            <span className="text-xs text-white/80">(Sat)</span>
          </div>
          <span className="text-xs sm:text-sm text-sky-200 tracking-[0.12em]">
            {SCREENING_EVENT.name}（{SCREENING_EVENT.venue}）
          </span>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs">
          <button
            type="button"
            onClick={handleShare}
            className="px-4 py-2 border border-white/25 hover:border-[#2E98D4] hover:text-[#7BC8F6] text-white/90 flex items-center gap-1.5 transition-colors"
          >
            {isCopied ? (
              <Check className="w-3.5 h-3.5 text-[#7BC8F6]" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
            <span>{isCopied ? 'URLコピー完了' : 'URLを共有'}</span>
          </button>

          <button
            type="button"
            onClick={handleShareX}
            className="px-4 py-2 border border-white/25 hover:border-[#2E98D4] hover:text-[#7BC8F6] text-white/90 transition-colors"
          >
            Xでポスト
          </button>

          <a
            href="#/event"
            onClick={handleEventLink}
            className="px-4 py-2 bg-[#2E98D4] hover:bg-[#2180BA] text-white font-semibold transition-colors"
          >
            {SCREENING_EVENT.name} 詳細ページ
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 border border-white/25 hover:border-[#2E98D4] hover:text-[#7BC8F6] text-white/80 transition-colors"
            aria-label="ページ最上部へ戻る"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <nav
          aria-label="フッターナビゲーション"
          className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] text-white/65 tracking-wider"
        >
          <a href="#top" onClick={(e) => handleSectionLink(e, 'top')} className="hover:text-[#7BC8F6] transition-colors">TOP</a>
          <a href="#trailer" onClick={(e) => handleSectionLink(e, 'trailer')} className="hover:text-[#7BC8F6] transition-colors">TRAILER</a>
          <a href="#premiere" onClick={(e) => handleSectionLink(e, 'premiere')} className="hover:text-[#7BC8F6] transition-colors">SCREENING</a>
          <a href="#introduction" onClick={(e) => handleSectionLink(e, 'introduction')} className="hover:text-[#7BC8F6] transition-colors">INTRODUCTION</a>
          <a href="#story" onClick={(e) => handleSectionLink(e, 'story')} className="hover:text-[#7BC8F6] transition-colors">STORY</a>
          <a href="#cast" onClick={(e) => handleSectionLink(e, 'cast')} className="hover:text-[#7BC8F6] transition-colors">CAST</a>
          <a href="#staff" onClick={(e) => handleSectionLink(e, 'staff')} className="hover:text-[#7BC8F6] transition-colors">STAFF</a>
          <a href="#/event" onClick={handleEventLink} className="hover:text-[#7BC8F6] transition-colors">EVENT</a>
        </nav>

        <div className="mt-6 space-y-1 text-[11px] text-white/55">
          <p>
            © 2026-2027 映画『{MOVIE_INFO.title}』製作委員会 / 徳留拓東・岩本佑都 All Rights Reserved.
          </p>
          <p className="text-[10px]">
            企画・製作：徳留 拓東（鹿児島県） / 岩本 佑都（宮崎県） · 主催：K&amp;M_AOI FILM Project
          </p>
        </div>
      </div>
    </footer>
  );
};
