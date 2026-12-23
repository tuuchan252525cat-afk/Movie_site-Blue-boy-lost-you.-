import React from 'react';
import { ChevronRight } from 'lucide-react';
import { MOVIE_INFO, SCREENING_EVENT } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';

interface HeroProps {
  onNavigateEvent: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateEvent }) => {
  const handleEventClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigateEvent();
  };

  return (
    <section id="top" className="bg-white pt-14">
      {/* Full-bleed Key Visual Frame */}
      <div className="relative w-full h-[78vh] min-h-[520px] max-h-[860px] overflow-hidden bg-[#020A12]">
        {/* Ambient blurred backdrop filling wide viewports seamlessly */}
        <img
          src={assetUrl('assets/aistudio/aoi_film_fest_poster.jpg')}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center blur-2xl scale-110 opacity-45 select-none pointer-events-none"
        />
        {/* Crisp centered poster positioned above the bottom lockup */}
        <div className="absolute inset-0 pt-3 pb-24 sm:pt-4 sm:pb-28 px-4 flex items-center justify-center pointer-events-none">
          <img
            src={assetUrl('assets/aistudio/aoi_film_fest_poster.jpg')}
            alt={`映画『${MOVIE_INFO.title}』・AOI FILM FEST メインビジュアル`}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-full w-auto h-full object-contain object-center drop-shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#020A12]/90 via-[#020A12]/10 to-[#020A12]/20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#06182A]/45 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-[#06182A]/45 to-transparent pointer-events-none"
        />

        {/* Vertical Catchphrase - Left Flank */}
        <div className="hidden md:flex absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <p className="writing-vertical font-mincho text-white text-lg lg:text-2xl font-medium tracking-[0.28em] leading-[2] drop-shadow-[0_2px_12px_rgba(4,20,40,0.85)]">
            高校生の恋愛のリアル。
          </p>
        </div>

        {/* Vertical Catchphrase - Right Flank */}
        <div className="hidden md:flex absolute right-6 lg:right-12 top-10 lg:top-14 z-10 pointer-events-none">
          <p className="writing-vertical font-mincho text-white text-lg lg:text-2xl font-medium tracking-[0.28em] leading-[2] drop-shadow-[0_2px_12px_rgba(4,20,40,0.85)]">
            現役高校生が描く、
          </p>
        </div>

        <h1 className="sr-only">
          {MOVIE_INFO.title} — {MOVIE_INFO.catchphrase}
        </h1>

        {/* Bottom Title & Screening Date Lockup */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-8 pb-6 sm:pb-8 pt-14">
          <div className="max-w-5xl mx-auto text-center text-white">
            <p className="md:hidden font-mincho text-xs tracking-[0.22em] text-white/95 mb-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
              {MOVIE_INFO.catchphrase}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-1.5">
              <div className="flex items-baseline gap-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                <span className="text-[11px] sm:text-xs font-medium tracking-[0.18em] text-sky-200">
                  上映会
                </span>
                <span className="font-gothic text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight tabular-nums">
                  2027.3.13
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/90">
                  (Sat)
                </span>
              </div>
              <div className="text-xs sm:text-sm tracking-[0.12em] text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                <span className="font-semibold">{SCREENING_EVENT.name}</span>
                <span className="mx-2 text-sky-300" aria-hidden="true">·</span>
                <span>{SCREENING_EVENT.venue}</span>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-white/80 tracking-[0.1em]">
              <span>{MOVIE_INFO.badge}</span>
              <span aria-hidden="true">·</span>
              <span>鹿児島 × 宮崎 高校生クリエイター共同制作</span>
            </div>
          </div>

          <p className="hidden sm:block absolute bottom-3 right-5 text-[10px] text-white/65 tracking-wide">
            © K&amp;M AOI FILM Project
          </p>
        </div>
      </div>

      {/* Promotional Banners Area */}
      <div className="bg-white py-10 sm:py-12 px-4 sm:px-6 border-b border-sky-50">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              id="hero-premiere-banner"
              href="#premiere"
              className="group flex items-center justify-between gap-4 px-6 py-4 bg-[#2E98D4] hover:bg-[#2180BA] text-white transition-colors"
            >
              <div className="min-w-0">
                <span className="block text-[10px] tracking-[0.2em] text-sky-100 uppercase">
                  Screening / 2027.1.24 (Sun) · BASE101
                </span>
                <span className="block font-mincho text-base sm:text-lg font-bold tracking-wider truncate">
                  完成披露試写会（無料・座席確保）
                </span>
              </div>
              <ChevronRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              id="hero-event-banner"
              href="#/event"
              onClick={handleEventClick}
              className="group flex items-center justify-between gap-4 px-6 py-4 bg-[#1E5AA8] hover:bg-[#174888] text-white transition-colors"
            >
              <div className="min-w-0">
                <span className="block text-[10px] tracking-[0.2em] text-sky-200 uppercase">
                  Event / 高校生限定 出演者募集
                </span>
                <span className="block font-mincho text-base sm:text-lg font-bold tracking-wider truncate">
                  {SCREENING_EVENT.name} — 詳細ページを見る
                </span>
              </div>
              <ChevronRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            <a
              href="#trailer"
              className="group flex items-center justify-between px-5 py-3 border border-[#2E98D4]/45 hover:border-[#2E98D4] hover:bg-[#F5FBFF] text-[#1A2B3C] transition-colors text-xs sm:text-sm"
            >
              <span className="font-semibold tracking-wide text-[#2E98D4]">
                トレーラー・ビジュアルを見る
              </span>
              <span className="text-[11px] text-[#526577] group-hover:text-[#2E98D4] whitespace-nowrap">
                TRAILER →
              </span>
            </a>

            <a
              href="#story"
              className="group flex items-center justify-between px-5 py-3 border border-slate-200 hover:border-[#2E98D4] hover:bg-[#F5FBFF] text-[#1A2B3C] transition-colors text-xs sm:text-sm"
            >
              <span className="font-medium tracking-wide">
                作品概要・あらすじを読む
              </span>
              <span className="text-[11px] text-[#526577] group-hover:text-[#2E98D4] whitespace-nowrap">
                STORY →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
