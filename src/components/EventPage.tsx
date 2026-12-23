import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarPlus,
  ExternalLink,
  MapPin,
  X,
} from 'lucide-react';
import { MOVIE_INFO, SCREENING_EVENT } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export const EVENT_FORM_URL = 'https://forms.gle/Y6j75bMPCU3Af8tJA';

interface EventPageProps {
  onBackHome: () => void;
}

export const EventPage: React.FC<EventPageProps> = ({ onBackHome }) => {
  const [enlargedFlyer, setEnlargedFlyer] = useState<{ src: string; alt: string } | null>(null);

  const mainFlyer = {
    src: 'assets/aistudio/aoi_film_fest_flyer.jpg',
    alt: `${SCREENING_EVENT.name} 2027年3月13日(土) 福岡・Galaxy Box イベント公式フライヤー`,
    caption: 'イベント公式フライヤー（2027年3月13日 福岡・Galaxy Box）',
  };

  const recruitmentFlyer = {
    src: 'assets/aistudio/S__133627910_0_b6373c02.jpg',
    alt: `${SCREENING_EVENT.name} 募集内容フライヤー`,
    caption: '募集内容・応募方法のご案内',
  };

  const handleAddToCalendar = () => {
    const title = encodeURIComponent(
      `【上映会】映画『${MOVIE_INFO.title}』上映＆舞台挨拶 (${SCREENING_EVENT.name})`
    );
    const details = encodeURIComponent(
      `高校生が描く青春映画『${MOVIE_INFO.title}』本編上映＆舞台挨拶トークセッション\n時間：OPEN ${SCREENING_EVENT.openTime} / START ${SCREENING_EVENT.startTime}\n入場チケット：${SCREENING_EVENT.ticketInfo.adult} / ${SCREENING_EVENT.ticketInfo.student}（${SCREENING_EVENT.ticketInfo.note}）\n${SCREENING_EVENT.ticketReservationNote}\n応募フォーム：${EVENT_FORM_URL}`
    );
    const location = encodeURIComponent(
      `${SCREENING_EVENT.venue}（${SCREENING_EVENT.address}）`
    );
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270313T040000Z/20270313T070000Z&details=${details}&location=${location}`;
    window.open(googleCalUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      id="event-page"
      className="pt-14 bg-gradient-to-b from-[#F4FAFE] via-white to-[#EAF5FD] text-[#1A2B3C] min-h-screen"
    >
      {/* Top Back Navigation Strip */}
      <div className="bg-white border-b border-sky-100">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#2E98D4] hover:text-[#18608E] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>映画公式サイトトップへ戻る</span>
          </button>

          <span className="text-[11px] tracking-[0.18em] text-[#526577] truncate">
            {SCREENING_EVENT.name}
          </span>
        </div>
      </div>

      {/* Standalone Event Hero Banner */}
      <section className="relative bg-[#09182B] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-25"
        >
          <img
            src={assetUrl('assets/aistudio/S__133627909_0_308cf10a.jpg')}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center blur-[6px] scale-105"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071526]/80 via-[#091C34]/75 to-[#061221]/92 pointer-events-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-12 py-20 sm:py-28 text-center">
          <SectionHeading en="Event" ja="イベント情報" tone="ice" className="mb-8" />

          <p className="text-xs sm:text-sm tracking-[0.22em] text-sky-200 font-medium">
            高校生が輝く映画上映イベント
          </p>

          <h1 className="mt-2 font-gothic text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.18em] text-[#FFF4D6]">
            {SCREENING_EVENT.name}
          </h1>

          <div className="mt-8 inline-block border-y border-[#7CCBF4]/60 py-2.5 px-6 sm:px-10">
            <p className="text-sm sm:text-lg font-bold tracking-[0.14em] text-white">
              高校生限定 イベント出演者募集
            </p>
          </div>

          <p className="mt-5 font-mincho text-lg sm:text-2xl font-medium tracking-[0.12em] text-sky-50">
            輝け！君の青春、君だけの光。
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={EVENT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#2E98D4] hover:bg-[#2180BA] text-white text-xs sm:text-sm font-semibold tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              <span>イベント参加・出演に応募する</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <p className="mt-7 text-xs tracking-[0.16em] text-sky-200/85">
            主催：K&amp;M_AOI FILM Project
          </p>
        </div>
      </section>

      {/* Main Standalone Content Container */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Official Flyer Visuals (both attached images) */}
        <Reveal>
          <div className="mb-16 sm:mb-20">
            <div className="text-center mb-8">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2E98D4]">
                EVENT VISUALS
              </p>
              <h2 className="font-mincho text-2xl sm:text-3xl font-bold text-[#1A2B3C] mt-1 tracking-[0.08em]">
                イベント公式フライヤー
              </h2>
              <p className="text-xs text-[#526577] mt-2">
                画像をクリックすると拡大してご覧いただけます。
              </p>
            </div>

            <div className="max-w-lg mx-auto">
              <figure className="bg-white border border-[#2E98D4]/20 shadow-[0_12px_32px_rgba(20,75,120,0.08)] overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setEnlargedFlyer({ src: mainFlyer.src, alt: mainFlyer.alt })
                  }
                  className="block w-full bg-[#020A12] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#2E98D4]"
                  aria-label={`${mainFlyer.caption}を拡大表示`}
                >
                  <img
                    src={assetUrl(mainFlyer.src)}
                    alt={mainFlyer.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain block hover:scale-[1.01] transition-transform duration-300"
                  />
                </button>
                <figcaption className="px-4 py-3 text-center text-xs font-medium text-[#526577] border-t border-sky-100">
                  {mainFlyer.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>

        {/* Requirements & Apply Guide */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-mincho text-2xl sm:text-3xl font-bold text-[#1A2B3C] tracking-[0.1em]">
              募集内容
            </h2>
            <div className="mt-4 space-y-1.5 text-sm sm:text-[15px] text-[#2F4153] leading-[1.9] font-gothic">
              <p className="font-semibold text-[#1A2B3C]">
                応募者は全員、高校生である必要があります。
              </p>
              <p>
                応募は下記の応募フォーム、または{' '}
                <span className="font-semibold text-[#1E5AA8]">@kandm.aoifilm</span>{' '}
                のプロフィールリンクから！
              </p>
            </div>

            <div className="mt-6 flex justify-center">
              <a
                href={EVENT_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1E5AA8] hover:bg-[#174888] text-white text-xs sm:text-sm font-semibold tracking-[0.12em] shadow-[0_8px_22px_rgba(30,90,168,0.22)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>イベント参加応募フォームを開く</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Recruitment Flyer Image directly under 募集内容 */}
        <Reveal delayMs={80}>
          <div className="max-w-4xl mx-auto">
            <figure className="bg-white border border-[#2E98D4]/20 shadow-[0_14px_38px_rgba(20,75,120,0.09)] overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setEnlargedFlyer({
                    src: recruitmentFlyer.src,
                    alt: recruitmentFlyer.alt,
                  })
                }
                className="block w-full bg-white cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#2E98D4]"
                aria-label={`${recruitmentFlyer.caption}を拡大表示`}
              >
                <img
                  src={assetUrl(recruitmentFlyer.src)}
                  alt={recruitmentFlyer.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain block hover:scale-[1.005] transition-transform duration-300"
                />
              </button>
              <figcaption className="px-4 py-3 text-center text-xs font-medium text-[#526577] border-t border-sky-100">
                画像をクリックすると拡大してご覧いただけます
              </figcaption>
            </figure>
          </div>
        </Reveal>

        {/* Screening Schedule & Venue Summary Card */}
        <Reveal delayMs={120}>
          <div className="mt-16 bg-white border border-[#2E98D4]/20 shadow-[0_14px_40px_rgba(20,75,120,0.08)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative bg-[#020A12] overflow-hidden flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setEnlargedFlyer({
                    src: 'assets/aistudio/aoi_film_fest_poster.jpg',
                    alt: `${SCREENING_EVENT.name} 公式ポスター`,
                  })
                }
                className="block w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#2E98D4]"
                aria-label={`${SCREENING_EVENT.name} 公式ポスターを拡大表示`}
              >
                <img
                  src={assetUrl('assets/aistudio/aoi_film_fest_poster.jpg')}
                  alt={`${SCREENING_EVENT.name} 公式ポスター`}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto lg:h-full max-h-[540px] lg:max-h-none object-contain object-center block mx-auto transition-transform duration-300 hover:scale-[1.01]"
                />
              </button>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2E98D4]">
                  PREMIERE SCREENING
                </p>
                <h2 className="font-mincho text-xl sm:text-2xl font-bold text-[#1A2B3C] mt-1 tracking-wider">
                  開催概要
                </h2>

                <div className="mt-5 pt-4 border-t border-sky-100 space-y-3.5 text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      開催日時
                    </span>
                    <div className="flex flex-wrap items-baseline gap-2 tabular-nums">
                      <span className="font-gothic text-2xl font-bold text-[#1A2B3C] tracking-tight">
                        2027.3.13
                      </span>
                      <span className="text-xs text-[#526577]">(Sat)</span>
                      <span className="text-xs text-[#526577]">
                        OPEN {SCREENING_EVENT.openTime} / START {SCREENING_EVENT.startTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      開催会場
                    </span>
                    <div className="sm:text-right">
                      <p className="font-semibold text-[#1A2B3C]">{SCREENING_EVENT.venue}</p>
                      <p className="text-xs text-[#526577] mt-0.5">
                        {SCREENING_EVENT.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      チケット料金
                    </span>
                    <div className="sm:text-right">
                      <p className="font-semibold text-[#1A2B3C]">
                        {SCREENING_EVENT.ticketInfo.adult}
                        <span className="mx-2 text-sky-300" aria-hidden="true">/</span>
                        {SCREENING_EVENT.ticketInfo.student}
                      </p>
                      <p className="text-xs font-medium text-[#1E5AA8] mt-0.5">
                        ※{SCREENING_EVENT.ticketInfo.note}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-sky-100">
                  <div className="bg-[#F4FAFE] border border-[#2E98D4]/25 px-4 py-3 text-center sm:text-left">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      TICKET RESERVATION
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#1A2B3C] mt-1">
                      {SCREENING_EVENT.ticketReservationNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={EVENT_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 bg-[#2E98D4] hover:bg-[#2180BA] text-white text-xs sm:text-sm font-semibold tracking-wider flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>応募フォームへ進む</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={handleAddToCalendar}
                  className="py-3 px-4 border border-[#2E98D4]/50 hover:border-[#2E98D4] hover:bg-[#F5FBFF] text-[#2E98D4] text-xs sm:text-sm font-semibold tracking-wider flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <CalendarPlus className="w-4 h-4 shrink-0" />
                  <span>Googleカレンダーに追加</span>
                </button>
              </div>
            </div>

            {/* Venue Map Preview Section */}
            <div className="lg:col-span-12 border-t border-sky-100 bg-[#F9FCFF] px-6 sm:px-10 py-6 sm:py-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#2E98D4] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#2E98D4]">
                      ACCESS / 会場マップ
                    </p>
                    <p className="text-sm font-semibold text-[#1A2B3C] mt-0.5">
                      {SCREENING_EVENT.venue}
                      <span className="block sm:inline sm:ml-2 text-xs font-normal text-[#526577]">
                        {SCREENING_EVENT.address}
                      </span>
                    </p>
                  </div>
                </div>

                <a
                  href={SCREENING_EVENT.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-white border border-[#2E98D4]/55 hover:border-[#2E98D4] hover:bg-[#EAF5FD] text-[#1E5AA8] text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#2E98D4] shrink-0" />
                  <span>Googleマップで開く</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                </a>
              </div>

              <div className="w-full rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(20,75,120,0.08)] border border-[#2E98D4]/20 bg-white">
                <iframe
                  src={SCREENING_EVENT.mapEmbedUrl}
                  title={`${SCREENING_EVENT.venue}（${SCREENING_EVENT.address}）の地図`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-[250px] sm:h-[300px] border-0 block"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Back-to-Home Link */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#2E98D4]/50 hover:border-[#2E98D4] hover:bg-white text-[#2E98D4] text-xs sm:text-sm font-semibold tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>映画『{MOVIE_INFO.title}』公式サイトトップへ戻る</span>
          </button>
        </div>
      </div>

      {/* Enlarged Flyer Lightbox Modal */}
      {enlargedFlyer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#06182A]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={enlargedFlyer.alt}
          onClick={() => setEnlargedFlyer(null)}
        >
          <button
            type="button"
            onClick={() => setEnlargedFlyer(null)}
            className="absolute top-5 right-5 p-2.5 bg-white/95 text-[#1A2B3C] hover:text-[#2E98D4] transition-colors"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={assetUrl(enlargedFlyer.src)}
            alt={enlargedFlyer.alt}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[88vh] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </article>
  );
};
