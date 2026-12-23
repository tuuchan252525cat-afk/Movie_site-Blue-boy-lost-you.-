import React, { useState } from 'react';
import { X, Send, Copy, Check, Instagram, AlertCircle } from 'lucide-react';
import { CAST_RECRUITMENT, MOVIE_INFO } from '../data/movieData';

interface AuditionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuditionModal: React.FC<AuditionModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [prefecture, setPrefecture] = useState<'鹿児島県' | '宮崎県' | 'その他'>('鹿児島県');
  const [grade, setGrade] = useState('高校1年生');
  const [role, setRole] = useState('男子高校生役');
  const [experience, setExperience] = useState('未経験（やってみたい！）');
  const [igHandle, setIgHandle] = useState('');
  const [comment, setComment] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const generatedMessage = `【映画『${MOVIE_INFO.title}』キャスト応募】
氏名：${name || '（未入力）'}
在住：${prefecture}
学年：${grade}
希望役：${role}
演技経験：${experience}
連絡先IG：${igHandle || '（未入力）'}
メッセージ：
${comment || 'よろしくお願いします！'}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMessage);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const inputClass =
    'w-full bg-[#F5FBFF] border border-sky-200 px-3.5 py-2.5 text-[#1A2B3C] placeholder-[#7B92A6] focus:outline-none focus:border-[#2E98D4] transition-colors';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06182A]/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="高校生キャスト 応募・問い合わせ"
    >
      <div className="relative w-full max-w-lg bg-white text-[#1A2B3C] p-6 sm:p-8 shadow-2xl my-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#526577] hover:text-[#2E98D4] transition-colors"
          aria-label="閉じる"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-6 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2E98D4]">
              CAST AUDITION
            </p>
            <h3 className="text-2xl font-bold font-mincho text-[#1A2B3C]">
              ご応募メッセージを作成しました！
            </h3>
            <p className="text-xs sm:text-sm text-[#526577] max-w-sm mx-auto leading-relaxed">
              下記の応募文をコピーして、徳留拓東のInstagram DMへお送りいただくか、制作陣へ直接ご連絡ください。
            </p>

            <div className="bg-[#F5FBFF] border border-sky-200 p-4 text-left font-mono text-xs text-[#1A2B3C] whitespace-pre-wrap max-h-48 overflow-y-auto">
              {generatedMessage}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 py-3 bg-[#2E98D4] hover:bg-[#2180BA] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
              >
                {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{isCopied ? 'コピーしました！' : '応募文をコピー'}</span>
              </button>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-[#1A2B3C] hover:bg-[#0F1E2D] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagramを開く</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="text-xs text-[#526577] hover:text-[#2E98D4] underline pt-2 block mx-auto"
            >
              閉じる
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <p className="text-[11px] font-semibold text-[#2E98D4] tracking-[0.22em]">
                CAST AUDITION ENTRY
              </p>
              <h3 className="text-xl sm:text-2xl font-bold font-mincho text-[#1A2B3C] mt-1">
                高校生キャスト 応募・問い合わせ
              </h3>
              <p className="text-xs text-[#526577] mt-1">
                鹿児島・宮崎在住の高校生向け出演者オーディションフォームです。
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-[#1A2B3C] font-semibold mb-1">
                  お名前 (ニックネーム可)
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例：山田 太郎 / アオイ"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#1A2B3C] font-semibold mb-1">お住まい</label>
                  <select
                    value={prefecture}
                    onChange={(e) =>
                      setPrefecture(e.target.value as '鹿児島県' | '宮崎県' | 'その他')
                    }
                    className={inputClass}
                  >
                    <option value="鹿児島県">鹿児島県</option>
                    <option value="宮崎県">宮崎県</option>
                    <option value="その他">その他</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1A2B3C] font-semibold mb-1">学年</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className={inputClass}
                  >
                    <option value="高校1年生">高校1年生</option>
                    <option value="高校2年生">高校2年生</option>
                    <option value="高校3年生">高校3年生</option>
                    <option value="その他">その他（高校生年代）</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#1A2B3C] font-semibold mb-1">希望する役</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className={inputClass}
                  >
                    <option value="男子高校生役（2名募集）">男子高校生役</option>
                    <option value="女子高校生役（2名募集）">女子高校生役</option>
                    <option value="どちらでも・おまかせ">どちらでも・おまかせ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1A2B3C] font-semibold mb-1">
                    演技・撮影経験
                  </label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className={inputClass}
                  >
                    <option value="未経験（やってみたい！）">未経験（大歓迎）</option>
                    <option value="演劇部・舞台経験あり">演劇部・舞台経験あり</option>
                    <option value="自主映像・モデル等経験あり">映像・モデル経験あり</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#1A2B3C] font-semibold mb-1">
                  Instagram アカウント (任意)
                </label>
                <input
                  type="text"
                  value={igHandle}
                  onChange={(e) => setIgHandle(e.target.value)}
                  placeholder="@your_instagram"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-[#1A2B3C] font-semibold mb-1">
                  意気込み・メッセージ
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="高校生だけで作る映画に興味を持ちました！よろしくお願いします。"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="p-3 bg-[#F5FBFF] border border-sky-100 flex items-start gap-2 text-[11px] text-[#526577]">
                <AlertCircle className="w-4 h-4 text-[#2E98D4] shrink-0 mt-0.5" />
                <span>{CAST_RECRUITMENT.notes}</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#2E98D4] hover:bg-[#2180BA] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>応募メッセージを作成する</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
