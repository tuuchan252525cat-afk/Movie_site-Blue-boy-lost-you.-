import React from 'react';
import { MOVIE_INFO } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

export const StorySection: React.FC = () => {
  const galleryStills = [
    { src: 'images/movie_story.jpg', alt: `映画『${MOVIE_INFO.title}』キービジュアル` },
    { src: 'assets/aistudio/LINE_ALBUM_________261223_1_b47be1cf.jpg', alt: '高校生制作チームによる撮影風景' },
    { src: 'images/reward_3.jpg', alt: 'AOI FILM FEST 上映会チケットイメージ' },
  ];

  return (
    <>
      {/* PART 1: Introduction — Full-bleed Cerulean Sky-Blue Band (matching PDF) */}
      <section
        id="introduction"
        className="py-24 sm:py-32 bg-gradient-to-b from-[#339EDB] via-[#278EC9] to-[#1D7BB7] text-white relative overflow-hidden"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
          <Reveal>
            <SectionHeading en="Introduction" ja="イントロダクション" tone="white" className="mb-12" />
          </Reveal>

          {/* Pamphlet-style centered wide-leading typography */}
          <Reveal delayMs={80}>
            <div className="text-center max-w-3xl mx-auto space-y-6 font-mincho">
              <p className="text-xs tracking-[0.26em] text-sky-100 font-medium">
                {MOVIE_INFO.badge}
              </p>

              <blockquote className="text-lg sm:text-2xl md:text-[26px] leading-[1.9] tracking-[0.08em] font-medium text-white text-balance">
                高校生だけで、高校生にしか作れないもの。
                <br className="hidden sm:inline" />
                たどり着いたのは、
                <br className="sm:hidden" />
                『高校生の恋愛のリアルを映画化する』ことでした。
              </blockquote>

              <p className="font-gothic text-sm sm:text-[15px] text-white/95 leading-[2.1] tracking-[0.04em] max-w-2xl mx-auto">
                好きバレに告白、デートや衝突まで。一人の高校生のリアルな恋愛体験を描く作品です。
                <br className="hidden sm:inline" />
                甘酸っぱい思い出を思い出していただけるだけでなく、高校生のリアルに共感していただけたら嬉しいです。
              </p>
            </div>
          </Reveal>

          {/* Large Centered Feature Still inside Blue Band */}
          <Reveal delayMs={140} className="mt-14">
            <figure className="overflow-hidden shadow-[0_24px_60px_rgba(6,35,62,0.32)] bg-[#145887]">
              <img
                src={assetUrl('images/movie_story.jpg')}
                alt={`映画『${MOVIE_INFO.title}』メインビジュアル`}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </figure>
          </Reveal>

          {/* Concept & Production Background Prose */}
          <Reveal delayMs={160} className="mt-12">
            <div className="max-w-3xl mx-auto text-center font-gothic text-sm sm:text-[15px] text-white/95 leading-[2.05] space-y-4">
              <p>
                {MOVIE_INFO.concept}。
                恋の痛みだけでなく、人と人とが支え合う友情の価値を描きます。
              </p>
              <p className="text-sky-100 text-xs sm:text-sm">
                {MOVIE_INFO.leadStaff}　／　{MOVIE_INFO.planningIntention}
              </p>
            </div>

            {/* Clean Hairline Specs */}
            <div className="mt-10 pt-8 border-t border-white/25 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto text-center sm:text-left">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-sky-100 font-semibold mb-1.5">
                  作品テーマ
                </p>
                <p className="font-mincho text-lg sm:text-xl font-semibold text-white">
                  {MOVIE_INFO.theme}
                </p>
                <p className="text-xs sm:text-sm text-white/85 mt-1.5 leading-relaxed">
                  恋の痛みだけでなく、人と人とが支え合う友情の価値を描きます。
                </p>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.22em] text-sky-100 font-semibold mb-1.5">
                  企画意図
                </p>
                <p className="font-mincho text-lg sm:text-xl font-semibold text-white">
                  高校生が作る映像上映イベント
                </p>
                <p className="text-xs sm:text-sm text-white/85 mt-1.5 leading-relaxed">
                  映画制作から上映会の企画・運営まで高校生自身の手で実現します。
                </p>
              </div>
            </div>
          </Reveal>

          {/* 2-Column Sub-Stills Row (matching PDF blue band bottom photos) */}
          <Reveal delayMs={180} className="mt-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[16/10] overflow-hidden shadow-lg bg-[#145887]">
                <img
                  src={assetUrl('assets/aistudio/LINE_ALBUM_________261223_1_b47be1cf.jpg')}
                  alt="映画撮影現場の様子"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[16/10] overflow-hidden shadow-lg bg-[#145887]">
                <img
                  src={assetUrl('images/reward_1.jpg')}
                  alt="鹿児島・ロケ地イメージ風景"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PART 2: Story — Crisp White Band with Pamphlet Typography (matching PDF) */}
      <section id="story" className="bg-white relative overflow-hidden">
        <div className="py-24 sm:py-32 px-5 sm:px-8 max-w-4xl mx-auto">
          <Reveal>
            <SectionHeading en="Story" ja="ストーリー" tone="sky" className="mb-12" />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="max-w-2xl mx-auto text-center">
              {/* Bold Story Hook */}
              <p className="font-mincho text-lg sm:text-2xl font-bold text-[#1A2B3C] leading-[1.85] tracking-[0.06em] mb-10 text-balance">
                {MOVIE_INFO.catchphrase}
                <br />
                {MOVIE_INFO.subCatchphrase}
              </p>

              {/* Synopsis Body — Wide-leading centered cinema pamphlet typesetting */}
              <div className="space-y-6 text-sm sm:text-[15px] text-[#2F4153] leading-[2.2] tracking-[0.04em] font-gothic">
                <p>
                  ここは、人口の少ない田舎町。
                  <br className="hidden sm:inline" />
                  登下校中に高校生のキラキラとした恋愛が始まった。
                </p>
                <p>
                  初めは、友達に相談していたものの、恥ずかしさからなかなか言えず。
                  <br className="hidden sm:inline" />
                  恋人がいながらも、別の人を気になり始める主人公。
                </p>
                <p>
                  そして、新たな恋が始まった。うまくいっていたのも束の間、二人の恋は破局を迎える。
                </p>
                <p>
                  友人にたくさんの隠し事をしていた主人公だったが、相談するとずっと支えてくれた友達。
                  <br className="hidden sm:inline" />
                  これが心の支えとなり、友人のありがたさを知る。
                </p>
                <p className="pt-4 font-mincho text-base sm:text-lg font-semibold text-[#1D7BB7] tracking-[0.12em]">
                  ただ最後に、一件の通知が――。
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* PART 3: Photo Gallery Mosaic (edge-to-edge cinema still grid, matching PDF) */}
        <Reveal>
          <div className="w-full bg-white space-y-1.5 sm:space-y-2 pb-1.5 sm:pb-2">
            {/* Existing 3x3 making-of cinema mosaic */}
            <div className="w-full overflow-hidden bg-[#0E1E2E]">
              <img
                src={assetUrl('images/reward_2.jpg')}
                alt={`映画『${MOVIE_INFO.title}』制作・撮影シーンギャラリー`}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover block"
              />
            </div>

            {/* Clean 3-column curated stills strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2">
              {galleryStills.map((still) => (
                <div
                  key={still.src}
                  className="aspect-[16/10] overflow-hidden bg-[#EAF6FD]"
                >
                  <img
                    src={assetUrl(still.src)}
                    alt={still.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
};
