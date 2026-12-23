import React, { useState } from 'react';
import { Plus, Minus, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { CAST_MEMBERS, CHARACTERS, CAST_RECRUITMENT } from '../data/movieData';
import { assetUrl } from '../utils/assetUrl';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface CastSectionProps {
  onOpenAuditionModal: () => void;
}

export const CastSection: React.FC<CastSectionProps> = ({ onOpenAuditionModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleComment = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const leadCast = CAST_MEMBERS[0];
  const supportingCast = CAST_MEMBERS.slice(1);

  const renderCastPlate = (member: (typeof CAST_MEMBERS)[number], isLead = false) => (
    <div
      key={member.name}
      className={`w-full mx-auto flex flex-col bg-white border border-[#2E98D4]/20 shadow-[0_10px_28px_rgba(30,100,150,0.08)] ${
        isLead ? 'max-w-[340px]' : 'max-w-[290px]'
      }`}
    >
      <div
        className={`relative aspect-[4/3] w-full bg-gradient-to-br from-[#D7EEF9] via-[#EAF6FD] to-[#C2E3F6] flex flex-col items-center justify-center p-6 text-center overflow-hidden`}
      >
        <span className="font-script text-3xl text-[#2E98D4]/45 leading-none mb-2">
          {member.role || 'Cast'}
        </span>
        <p
          className={`font-mincho font-bold text-[#1A2B3C] tracking-[0.12em] leading-snug ${
            isLead ? 'text-2xl sm:text-[26px]' : 'text-xl sm:text-2xl'
          }`}
        >
          {member.name}
        </p>
      </div>

      <div className="py-3.5 px-4 text-center bg-white border-t border-sky-100">
        {member.role && (
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2E98D4] mb-0.5">
            {member.role}
          </p>
        )}
        <h3 className="font-mincho text-base sm:text-lg font-bold text-[#1A2B3C] tracking-[0.08em]">
          {member.name}
        </h3>
      </div>
    </div>
  );

  return (
    <section
      id="cast"
      className="bg-gradient-to-b from-[#EAF6FD] via-[#F4FAFE] to-[#E1F1FB] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <Reveal>
          <SectionHeading en="Cast" ja="キャスト・出演" tone="sky" className="mb-14" />
        </Reveal>

        {/* PDF-style Hierarchy: Lead Cast Member Centered on Top Row */}
        <Reveal delayMs={60}>
          <div className="mb-10 flex justify-center">
            {renderCastPlate(leadCast, true)}
          </div>
        </Reveal>

        {/* Supporting Cast Members 3-Column Grid */}
        <Reveal delayMs={110}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 mb-20">
            {supportingCast.map((member) => renderCastPlate(member))}
          </div>
        </Reveal>

        {/* Story Character Overview (clean expandable cards preserving original role notes) */}
        <Reveal delayMs={130}>
          <div className="mb-20">
            <h3 className="font-mincho text-xl sm:text-2xl font-bold text-[#1A2B3C] text-center tracking-[0.1em] mb-8">
              登場人物
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CHARACTERS.map((char, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={char.role} className="flex flex-col bg-white border border-[#2E98D4]/20">
                    <div className="p-5 text-center flex-1">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#2E98D4]">
                        {char.nameTitle}
                      </p>
                      <h4 className="font-mincho text-base font-bold text-[#1A2B3C] mt-1">
                        {char.role}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleComment(index)}
                      aria-expanded={isOpen}
                      className="w-full py-2 px-4 bg-[#2E98D4] hover:bg-[#2180BA] text-white text-xs font-semibold tracking-[0.18em] flex items-center justify-between transition-colors"
                    >
                      <span className="mx-auto pl-4">{isOpen ? 'CLOSE' : 'DETAIL'}</span>
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 py-4 text-xs text-[#2F4153] leading-[1.85] border-t border-sky-100">
                        {char.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* High School Cast Emergency Recruitment Panel (Clean White Plate on Sky Wash) */}
        <Reveal delayMs={140}>
          <div className="bg-white border border-[#2E98D4]/25 shadow-[0_14px_40px_rgba(30,100,150,0.08)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[240px] bg-[#1D6FA5] overflow-hidden">
              <img
                src={assetUrl('images/shooting.jpg')}
                alt="映画撮影風景"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right lg:absolute lg:inset-0"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2E98D4] mb-2">
                {CAST_RECRUITMENT.title}
              </p>
              <h3 className="font-mincho text-2xl sm:text-3xl font-bold text-[#1A2B3C] leading-snug">
                高校生キャスト 出演者募集
              </h3>
              <p className="text-sm text-[#2F4153] leading-[1.9] mt-4 font-gothic">
                {CAST_RECRUITMENT.subtitle}。
                <br />
                {CAST_RECRUITMENT.message}
              </p>

              <div className="mt-6 pt-5 border-t border-sky-100">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#1A2B3C] mb-3">
                  〈キャストの募集条件〉
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#2F4153]">
                  {CAST_RECRUITMENT.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2E98D4] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-start gap-1.5 text-[11px] text-[#526577]">
                  <AlertCircle className="w-3.5 h-3.5 text-[#2E98D4] shrink-0 mt-0.5" />
                  <span>{CAST_RECRUITMENT.notes}</span>
                </p>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  id="cast-open-audition-modal-button"
                  type="button"
                  onClick={onOpenAuditionModal}
                  className="px-6 py-3 bg-[#2E98D4] hover:bg-[#2180BA] text-white text-xs sm:text-sm font-semibold tracking-wider flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>オーディションに応募・問い合わせ</span>
                </button>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 border border-[#2E98D4]/50 hover:border-[#2E98D4] hover:bg-[#F5FBFF] text-[#2E98D4] text-xs sm:text-sm font-semibold tracking-wider flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  徳留拓東 Instagram DMへ連絡
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Full-bleed Atmospheric Bridge Photo into Night Section (matching PDF) */}
      <div className="w-full h-56 sm:h-72 md:h-96 overflow-hidden relative bg-[#081321]">
        <img
          src={assetUrl('images/movie_story.jpg')}
          alt="青空と通学路のシーン"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#081321] to-transparent pointer-events-none"
        />
      </div>
    </section>
  );
};
