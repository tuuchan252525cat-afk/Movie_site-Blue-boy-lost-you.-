import React, { useState } from 'react';
import { Plus, Minus, ExternalLink } from 'lucide-react';
import { CREATORS, MOVIE_INFO, SCREENING_EVENT } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export const StaffSection: React.FC = () => {
  const [openCreator, setOpenCreator] = useState<string | null>(null);

  const toggleCreator = (name: string) => {
    setOpenCreator((prev) => (prev === name ? null : name));
  };

  return (
    <section
      id="staff"
      className="py-24 sm:py-32 bg-[#060E1A] text-white relative overflow-hidden border-t border-white/10"
    >
      {/* Subtle atmospheric night backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 pointer-events-none"
      >
        <img
          src={assetUrl('images/movie_story.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center blur-[3px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060E1A] via-[#060E1A]/85 to-[#050910]" />
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
        <Reveal>
          <SectionHeading en="Staff" ja="スタッフ" tone="ice" className="mb-14" />
        </Reveal>

        {/* 2 Director White Plates + Cerulean Bar (PDF Staff plate style) */}
        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {CREATORS.map((creator) => {
              const isOpen = openCreator === creator.name;

              return (
                <div key={creator.name} className="bg-white text-[#1A2B3C] shadow-[0_14px_34px_rgba(0,0,0,0.3)] flex flex-col">
                  <div className="px-6 py-7 text-center flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#2E98D4]">
                      {creator.role}
                      <span className="mx-1.5 text-sky-200" aria-hidden="true">·</span>
                      {creator.prefecture}
                    </p>
                    <h3 className="font-mincho text-2xl sm:text-[26px] font-bold text-[#1A2B3C] mt-2 tracking-wider">
                      {creator.name}
                    </h3>
                    <p className="text-[11px] tracking-[0.18em] text-[#526577] mt-1">
                      {creator.englishName}
                    </p>
                  </div>

                  {/* Cerulean COMMENT/PROFILE Toggle Strip */}
                  <button
                    type="button"
                    onClick={() => toggleCreator(creator.name)}
                    aria-expanded={isOpen}
                    className="w-full py-2.5 px-4 bg-[#2E98D4] hover:bg-[#2180BA] text-white text-xs font-semibold tracking-[0.2em] flex items-center justify-between transition-colors"
                  >
                    <span className="mx-auto pl-4">{isOpen ? 'CLOSE' : 'COMMENT'}</span>
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-6 text-xs sm:text-[13px] text-[#2F4153] leading-[1.85] border-t border-sky-100 space-y-4">
                      <div className="space-y-1.5">
                        {creator.bio.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                        {creator.goodsOrProject && (
                          <p className="font-semibold text-[#2E98D4]">
                            {creator.goodsOrProject}
                          </p>
                        )}
                      </div>

                      {creator.qualifications && (
                        <div className="pt-3 border-t border-sky-100">
                          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#526577] mb-1.5">
                            保有資格
                          </p>
                          <ul className="space-y-1">
                            {creator.qualifications.map((q) => (
                              <li key={q}>・{q}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="pt-3 border-t border-sky-100">
                        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#526577] mb-1.5">
                          主な実績・採択
                        </p>
                        <ul className="space-y-1">
                          {creator.achievements.map((ach) => (
                            <li key={ach}>・{ach}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-sky-100 flex justify-end">
                        <a
                          href={creator.instagramUrl || 'https://www.instagram.com/'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E98D4] hover:text-[#18608E] transition-colors"
                        >
                          <span>{creator.name} SNS</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Story of Collaboration — Pamphlet typography directly on dark backdrop */}
        <Reveal delayMs={100}>
          <div className="text-center max-w-2xl mx-auto py-12 border-t border-white/15">
            <p className="text-[11px] tracking-[0.26em] text-[#7BC8F6] mb-2">
              STORY OF COLLABORATION
            </p>
            <h3 className="font-mincho text-2xl sm:text-3xl font-bold text-white tracking-wider mb-6">
              県境を超えた青春
            </h3>
            <div className="space-y-4 text-sm sm:text-[15px] text-white/90 leading-[2.1] font-gothic">
              <p>
                僕たちが出会ったのは、映像関係のイベントでした。
                <br className="hidden sm:inline" />
                県外に同じように映像を作っている高校生がいることを知れただけで、心から嬉しかったです。
              </p>
              <p>
                高校生であっても、『自分を表現できる場所』・『輝ける場所』を作るために、
                映像制作を行いながら上映会イベントを開催するための県境を超えて集まったメンバーです。
              </p>
            </div>
          </div>
        </Reveal>

        {/* Message from Directors */}
        <Reveal delayMs={120}>
          <div className="text-center max-w-2xl mx-auto py-12 border-t border-white/15">
            <h3 className="font-mincho text-xl sm:text-2xl font-bold text-white tracking-wider mb-8">
              制作陣よりメッセージ ― 「最後に」
            </h3>
            <p className="text-sm sm:text-[15px] text-white/90 leading-[2.15] font-gothic whitespace-pre-line">
              {MOVIE_INFO.messageFromDirectors}
            </p>
            <p className="mt-8 font-mincho text-base sm:text-lg font-semibold text-white tracking-[0.22em]">
              {MOVIE_INFO.directorsSignature}
            </p>
          </div>
        </Reveal>

        {/* Classic Japanese Movie Centered Credit Roll (matching PDF bottom credits) */}
        <Reveal delayMs={140}>
          <div className="mt-10 pt-14 border-t border-white/15 text-center space-y-6 font-gothic">
            <div>
              <p className="text-[11px] tracking-[0.2em] text-sky-200/75 mb-1.5">
                出演
              </p>
              <p className="text-sm sm:text-base font-semibold text-white tracking-[0.1em] leading-relaxed">
                大崎 啓士朗（あおと役）　中道 夢月稀　吉満 響音　阿万 宗司
              </p>
            </div>

            <div>
              <p className="text-[11px] tracking-[0.2em] text-sky-200/75 mb-1">
                脚本・撮影・編集
              </p>
              <p className="text-base sm:text-lg font-semibold text-white tracking-[0.14em]">
                徳留 拓東　・　岩本 佑都
              </p>
            </div>

            <div className="space-y-2 text-xs text-white/75 leading-relaxed max-w-xl mx-auto">
              <p>企画・製作：徳留 拓東（鹿児島県） ／ 岩本 佑都（宮崎県）</p>
              <p>上映イベント：{SCREENING_EVENT.name}（{SCREENING_EVENT.date} · {SCREENING_EVENT.venue}）</p>
              <p>作品テーマ：{MOVIE_INFO.theme}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
