/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronRight } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrailerSection } from './components/TrailerSection';
import { PremiereSection } from './components/PremiereSection';
import { StorySection } from './components/StorySection';
import { CastSection } from './components/CastSection';
import { StaffSection } from './components/StaffSection';
import { EventPage } from './components/EventPage';
import { Footer } from './components/Footer';
import { AuditionModal } from './components/AuditionModal';
import { SectionHeading } from './components/SectionHeading';
import { Reveal } from './components/Reveal';
import { SCREENING_EVENT } from './data/movieData';

function getPageFromHash(): 'home' | 'event' {
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/event' || hash === '#event') {
    return 'event';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'event'>(getPageFromHash);
  const [isAuditionModalOpen, setIsAuditionModalOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getPageFromHash();
      setCurrentPage(next);
      if (next === 'event') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToEvent = useCallback(() => {
    if (window.location.hash !== '#/event') {
      window.location.hash = '#/event';
    }
    setCurrentPage('event');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHome = useCallback((sectionId?: string) => {
    const targetHash = sectionId && sectionId !== 'top' ? `#${sectionId}` : '#top';
    const wasOnEvent = currentPage === 'event';

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage('home');

    const scrollToTarget = () => {
      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (wasOnEvent) {
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollToTarget, 60);
      });
    } else {
      scrollToTarget();
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-white text-[#1A2B3C] flex flex-col selection:bg-[#2E98D4] selection:text-white relative">
      <Header
        currentPage={currentPage}
        onNavigateHome={navigateToHome}
        onNavigateEvent={navigateToEvent}
      />

      <main className="flex-1">
        {currentPage === 'event' ? (
          <EventPage onBackHome={() => navigateToHome('top')} />
        ) : (
          <>
            <Hero onNavigateEvent={navigateToEvent} />
            <TrailerSection />
            <PremiereSection />
            <StorySection />
            <CastSection onOpenAuditionModal={() => setIsAuditionModalOpen(true)} />
            <StaffSection />

            {/* Compact Invitation Band Linking to Standalone Event Page */}
            <section className="py-20 sm:py-24 bg-[#F4FAFE] border-t border-sky-100">
              <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
                <Reveal>
                  <SectionHeading en="Event" ja="イベント情報" tone="sky" className="mb-6" />
                  <p className="font-mincho text-xl sm:text-2xl font-bold text-[#1A2B3C] tracking-wider">
                    {SCREENING_EVENT.name} — {SCREENING_EVENT.subtitle}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-[#526577] leading-[1.9]">
                    高校生限定 イベント出演者募集（ショートフィルム／オープニングアクト／イベント主題歌／ボランティアスタッフ・その他）および開催概要は専用ページにてご案内しています。
                  </p>
                  <div className="mt-7 flex justify-center">
                    <a
                      href="#/event"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToEvent();
                      }}
                      className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1E5AA8] hover:bg-[#174888] text-white text-xs sm:text-sm font-semibold tracking-[0.12em] transition-colors"
                    >
                      <span>イベント詳細ページを開く</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </Reveal>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer
        onNavigateHome={navigateToHome}
        onNavigateEvent={navigateToEvent}
      />

      {/* Compact Sticky Mobile Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 border-t border-sky-100 backdrop-blur-md grid grid-cols-2 h-12">
        <button
          type="button"
          onClick={() => setIsAuditionModalOpen(true)}
          className="text-[#2E98D4] font-semibold text-xs tracking-wider flex items-center justify-center border-r border-sky-100"
        >
          キャスト応募
        </button>
        <a
          href="#/event"
          onClick={(e) => {
            e.preventDefault();
            navigateToEvent();
          }}
          className="bg-[#1E5AA8] text-white font-semibold text-xs tracking-wider flex items-center justify-center"
        >
          イベント詳細
        </a>
      </div>

      <AuditionModal
        isOpen={isAuditionModalOpen}
        onClose={() => setIsAuditionModalOpen(false)}
      />
    </div>
  );
}
