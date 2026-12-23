import React, { useState } from 'react';
import { MOVIE_INFO } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface VisualSlide {
  id: string;
  label: string;
  src: string;
  caption: string;
}

const VISUAL_SLIDES: VisualSlide[] = [
  {
    id: 'story-key',
    label: 'キービジュアル',
    src: 'images/movie_story.jpg',
    caption: `映画『${MOVIE_INFO.title}』ストーリービジュアル`,
  },
  {
    id: 'hero-poster',
    label: 'メインポスター',
    src: 'images/movie_story.jpg',
    caption: MOVIE_INFO.catchphrase,
  },
  {
    id: 'project-banner',
    label: 'プロジェクト',
    src: 'images/hero_project.jpg',
    caption: '他県の仲間と創る短編映画 & 高校生 映像上映会プロジェクト',
  },
  {
    id: 'shooting-scene',
    label: '撮影風景',
    src: 'images/shooting.jpg',
    caption: '鹿児島・宮崎 高校生クリエイターによる制作現場',
  },
  {
    id: 'ticket-visual',
    label: 'チケットイメージ',
    src: 'images/reward_3.jpg',
    caption: '『AOI FILM FEST』上映会招待チケットイメージ',
  },
];

export const TrailerSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(VISUAL_SLIDES[0].id);
  const activeSlide = VISUAL_SLIDES.find((s) => s.id === activeId) ?? VISUAL_SLIDES[0];

  return (
    <section
      id="trailer"
      className="py-20 sm:py-28 bg-gradient-to-b from-white via-[#F5FBFF] to-white relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading en="Trailer" ja="トレーラー・ビジュアル" tone="sky" className="mb-10 sm:mb-12" />
        </Reveal>

        <Reveal delayMs={80}>
          {/* Main Cinema Frame */}
          <div className="relative w-full aspect-video bg-[#081321] overflow-hidden shadow-[0_18px_50px_rgba(16,65,105,0.14)]">
            <img
              key={activeSlide.id}
              src={assetUrl(activeSlide.src)}
              alt={activeSlide.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-opacity duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06182A]/75 to-transparent pointer-events-none"
            />
            <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm text-white/95 font-mincho tracking-wider truncate">
              {activeSlide.caption}
            </p>
          </div>

          {/* Interactive Tab Strip (matching PDF's blue selector row under trailer) */}
          <div
            role="tablist"
            aria-label="ビジュアル切替"
            className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2"
          >
            {VISUAL_SLIDES.map((slide) => {
              const isActive = slide.id === activeId;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(slide.id)}
                  className={`py-2.5 px-3 text-xs font-semibold tracking-wider transition-colors whitespace-nowrap truncate border ${
                    isActive
                      ? 'bg-[#2E98D4] border-[#2E98D4] text-white'
                      : 'bg-white border-[#2E98D4]/40 text-[#2E98D4] hover:bg-[#EAF6FD]'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
