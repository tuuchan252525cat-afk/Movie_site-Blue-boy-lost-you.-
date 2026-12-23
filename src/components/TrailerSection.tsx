import React, { useEffect, useState } from 'react';
import { MOVIE_INFO } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface VisualSlide {
  id: string;
  label: string;
  src: string;
  caption: string;
  fit: 'cover' | 'contain';
  backdropClass?: string;
}

const SLIDE_INTERVAL_MS = 3000;

const VISUAL_SLIDES: VisualSlide[] = [
  {
    id: 'story-key',
    label: 'キービジュアル',
    src: 'assets/aistudio/34D33BFF-4237-4289-BE36-143BB6CFA6C7_d0d7511e.png',
    caption: `映画『${MOVIE_INFO.title}』キービジュアルポスター`,
    fit: 'contain',
    backdropClass: 'bg-[#101C2B]',
  },
  {
    id: 'hero-poster',
    label: 'メインポスター',
    src: 'assets/aistudio/aoi_film_fest_poster.jpg',
    caption: '高校生が輝く映像上映イベント『AOI FILM FEST』メインポスター',
    fit: 'contain',
    backdropClass: 'bg-[#020A12]',
  },
  {
    id: 'project-banner',
    label: 'プロジェクト',
    src: 'images/hero_project.jpg',
    caption: '他県の仲間と創る短編映画 & 高校生 映像上映会プロジェクト',
    fit: 'cover',
  },
  {
    id: 'shooting-scene',
    label: '撮影風景',
    src: 'assets/aistudio/LINE_ALBUM_________261223_1_b47be1cf.jpg',
    caption: '鹿児島・宮崎 高校生クリエイターによる制作現場',
    fit: 'cover',
  },
  {
    id: 'ticket-visual',
    label: 'チケットイメージ',
    src: 'images/reward_3.jpg',
    caption: '『AOI FILM FEST』上映会招待チケットイメージ',
    fit: 'cover',
  },
];

export const TrailerSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Advance every 3s; resets cleanly whenever activeIndex changes (manual click) or hover pauses.
  useEffect(() => {
    if (isPaused) return;
    const timerId = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % VISUAL_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timerId);
  }, [activeIndex, isPaused]);

  const handleSelectTab = (index: number) => {
    setActiveIndex(index);
  };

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
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Main Cinema Frame with Cross-Fade Slideshow */}
            <div className="relative w-full aspect-[4/3] sm:aspect-video bg-[#081321] overflow-hidden shadow-[0_18px_50px_rgba(16,65,105,0.14)]">
              {VISUAL_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                const isPortrait = slide.fit === 'contain';
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    } ${slide.backdropClass ?? 'bg-[#081321]'}`}
                  >
                    {isPortrait ? (
                      <>
                        {/* Soft ambient blurred backdrop so portrait posters fill the frame elegantly */}
                        <img
                          src={assetUrl(slide.src)}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center blur-2xl scale-110 opacity-45 select-none pointer-events-none"
                        />
                        <div className="absolute inset-0 pt-2 pb-10 sm:pt-3 sm:pb-11 px-2 flex items-center justify-center">
                          <img
                            src={assetUrl(slide.src)}
                            alt={slide.caption}
                            referrerPolicy="no-referrer"
                            className="max-w-full max-h-full w-auto h-full object-contain object-center drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                          />
                        </div>
                      </>
                    ) : (
                      <img
                        src={assetUrl(slide.src)}
                        alt={slide.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#06182A]/85 via-[#06182A]/40 to-transparent pointer-events-none"
                    />
                    <p className="absolute bottom-2.5 sm:bottom-3 left-4 right-4 text-xs sm:text-sm text-white/95 font-mincho tracking-wider truncate">
                      {slide.caption}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Interactive Tab Strip (matching PDF's blue selector row under trailer) */}
            <div
              role="tablist"
              aria-label="ビジュアル切替"
              className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2"
            >
              {VISUAL_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectTab(index)}
                    className={`py-2.5 px-3 text-xs font-semibold tracking-wider transition-colors duration-300 whitespace-nowrap truncate border ${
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
          </div>
        </Reveal>
      </div>
    </section>
  );
};
