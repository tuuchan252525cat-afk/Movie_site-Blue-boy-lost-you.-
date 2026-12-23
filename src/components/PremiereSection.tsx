import React from 'react';
import { ExternalLink, MapPin, CalendarPlus } from 'lucide-react';
import { PREMIERE_SCREENING, MOVIE_INFO } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export const PremiereSection: React.FC = () => {
  const handleAddToCalendar = () => {
    const title = encodeURIComponent(PREMIERE_SCREENING.title);
    const details = encodeURIComponent(
      `${PREMIERE_SCREENING.content}\nチケット：${PREMIERE_SCREENING.ticket}\n事前座席確保フォーム：${PREMIERE_SCREENING.formUrl}`
    );
    const location = encodeURIComponent(
      `${PREMIERE_SCREENING.venue}（${PREMIERE_SCREENING.address}）`
    );
    // 2027-01-24 13:30 JST = 04:30 UTC, through ~16:30 JST = 07:30 UTC
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270124T043000Z/20270124T073000Z&details=${details}&location=${location}`;
    window.open(googleCalUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="premiere"
      className="py-20 sm:py-28 bg-gradient-to-b from-white via-[#F4FAFE] to-[#EAF5FD] text-[#1A2B3C] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            en="Screening"
            ja="完成披露試写会"
            tone="sky"
            className="mb-12"
          />
        </Reveal>

        <Reveal delayMs={70}>
          <div className="bg-white border border-[#2E98D4]/25 shadow-[0_18px_50px_rgba(20,75,120,0.1)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Visual Side Plate */}
            <div className="lg:col-span-5 relative min-h-[240px] bg-[#0B1726] overflow-hidden">
              <img
                src={assetUrl('images/reward_3.jpg')}
                alt={PREMIERE_SCREENING.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#06182A]/75 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[11px] tracking-[0.2em] text-sky-200 font-medium">
                  PREMIERE SCREENING
                </p>
                <p className="font-mincho text-lg sm:text-xl font-bold tracking-wider mt-1">
                  『{MOVIE_INFO.title}』
                </p>
              </div>
            </div>

            {/* Details Pamphlet Card */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <h3 className="font-mincho text-xl sm:text-2xl font-bold text-[#1A2B3C] leading-snug tracking-wide">
                  {PREMIERE_SCREENING.title}
                </h3>

                {/* Structured Info Rows */}
                <dl className="mt-6 pt-5 border-t border-sky-100 space-y-4 text-sm">
                  {/* Date & Time */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                    <dt className="w-20 shrink-0 text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      日時
                    </dt>
                    <dd className="flex-1 tabular-nums">
                      <span className="font-gothic text-2xl sm:text-3xl font-bold text-[#1A2B3C] tracking-tight">
                        {PREMIERE_SCREENING.dateShort}
                      </span>
                      <span className="text-xs font-medium text-[#526577] ml-1.5">
                        {PREMIERE_SCREENING.dayShort}
                      </span>
                      <p className="text-xs sm:text-sm text-[#2F4153] mt-0.5">
                        {PREMIERE_SCREENING.dateLabel}　{PREMIERE_SCREENING.time}
                      </p>
                    </dd>
                  </div>

                  {/* Venue */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 pt-3 border-t border-sky-50">
                    <dt className="w-20 shrink-0 text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      会場
                    </dt>
                    <dd className="flex-1">
                      <p className="font-semibold text-[#1A2B3C] flex items-start gap-1.5">
                        <MapPin className="w-4 h-4 text-[#2E98D4] shrink-0 mt-0.5" />
                        <span>{PREMIERE_SCREENING.venue}</span>
                      </p>
                      <p className="text-xs text-[#526577] mt-0.5 pl-5.5">
                        （{PREMIERE_SCREENING.address}）
                      </p>
                    </dd>
                  </div>

                  {/* Ticket */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 pt-3 border-t border-sky-50">
                    <dt className="w-20 shrink-0 text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      チケット
                    </dt>
                    <dd className="flex-1 font-semibold text-[#1A2B3C]">
                      {PREMIERE_SCREENING.ticket}
                    </dd>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 pt-3 border-t border-sky-50">
                    <dt className="w-20 shrink-0 text-[11px] font-semibold tracking-[0.18em] text-[#2E98D4]">
                      内容
                    </dt>
                    <dd className="flex-1 text-[#2F4153] leading-relaxed">
                      {PREMIERE_SCREENING.content}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Benefit Copy & Reservation CTA */}
              <div className="mt-7 pt-6 border-t border-sky-100">
                <p className="text-center text-xs sm:text-sm font-bold text-[#1E5AA8] tracking-wide mb-3">
                  {PREMIERE_SCREENING.ctaCatchcopy}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    id="premiere-reserve-button"
                    href={PREMIERE_SCREENING.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 px-5 bg-[#2E98D4] hover:bg-[#2180BA] text-white text-sm font-semibold tracking-wider flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>{PREMIERE_SCREENING.ctaLabel}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={handleAddToCalendar}
                    className="py-3.5 px-4 border border-[#2E98D4]/50 hover:border-[#2E98D4] hover:bg-[#F5FBFF] text-[#2E98D4] text-xs sm:text-sm font-semibold tracking-wider flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <CalendarPlus className="w-4 h-4 shrink-0" />
                    <span>カレンダーに追加</span>
                  </button>
                </div>

                <p className="mt-3 text-center text-[11px] sm:text-xs text-[#526577]">
                  {PREMIERE_SCREENING.instagramNote}
                </p>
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
                      {PREMIERE_SCREENING.venue}
                      <span className="block sm:inline sm:ml-2 text-xs font-normal text-[#526577]">
                        {PREMIERE_SCREENING.address}
                      </span>
                    </p>
                  </div>
                </div>

                <a
                  href={PREMIERE_SCREENING.mapUrl}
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
                  src={PREMIERE_SCREENING.mapEmbedUrl}
                  title={`${PREMIERE_SCREENING.venue}（${PREMIERE_SCREENING.address}）の地図`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-[250px] sm:h-[300px] border-0 block"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
