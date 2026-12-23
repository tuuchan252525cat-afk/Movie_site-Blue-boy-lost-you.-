import { CreatorProfile, CharacterInfo, CastMember } from '../types';

export const MOVIE_INFO = {
  title: '君を失う、青い僕。',
  englishTitle: 'Losing You, My Blue Youth',
  catchphrase: '現役高校生が描く、高校生の恋愛のリアル',
  subCatchphrase: '青春の光が、スクリーンに集う。',
  badge: '高校生の恋愛体験を映画化',
  concept: 'ひとりの高校生の恋愛体験を基にした、青春ドラマ',
  theme: '人と人との繋がり、友情',
  planningIntention: '高校生が作る映像上映会イベントの実施、上映（予定）',
  leadStaff: '脚本・撮影・編集：徳留 拓東・岩本 佑都',
  synopsis: `ここは、人口の少ない田舎町。登下校中に高校生のキラキラとした恋愛が始まった。

初めは、友達に相談していたものの、恥ずかしさからなかなか言えず。恋人がいながらも、別の人を気になり始める主人公。

そして、新たな恋が始まった。うまくいっていたのも束の間、二人の恋は破局を迎える。

友人にたくさんの隠し事をしていた主人公だったが、相談するとずっと支えてくれた友達。これが心の支えとなり、友人のありがたさを知る。

ただ最後に、一件の通知が――。`,
  messageFromDirectors: `高校生が映画を撮って、高校生主催の上映会を開きたい。そう簡単じゃないことも知っています。
しかし、僕たちは挑み続けます。

映像関係のイベントで出会い、「一緒に映像撮りたいね！」と会話した日から2週間。すでにストーリー概要が完成し、脚本作業に入っています。

『高校生クリエイターが輝ける環境』を目指して、僕たちの青春は続きます。高校生が持っている力、クリエイティブを信じて上映会まで走り続けます。

高校生が創る、高校生の恋愛のリアルを皆さんに届けるために。
高校生クリエイターが輝ける場所を作るために。
皆さんのご支援よろしくお願いします。`,
  directorsSignature: '徳留 拓東・岩本 佑都',
};

export const CREATORS: CreatorProfile[] = [
  {
    name: '徳留 拓東',
    englishName: 'Tokudome Hiroki',
    role: '脚本・撮影・編集 / 共同代表',
    prefecture: '鹿児島県',
    bio: [
      '鹿児島県で精力的に活動する高校生映像クリエイター。',
      'オリジナルブランド/グッズ「scenelog.」を展開し、高校生ならではの繊細な光と色彩感覚を映像で紡ぎ出す。'
    ],
    qualifications: [
      '動画編集検定 2級（一般社団法人日本動画制作協会）',
      '文部科学省後援 色彩検定 3級'
    ],
    achievements: [
      '第6回オンラインアートフェス 映像作品出展',
      'Fukuoka Creators Fest 映像作品・写真出展',
      'NLA・ナキワラ！2026 ショートムービー部門 作品出展（鹿児島県代表として九州地区選考進出）'
    ],
    goodsOrProject: 'オリジナルグッズ「scenelog.」プロデュース',
    instagramUrl: 'https://www.instagram.com/',
    portfolioUrl: 'https://scenelog.jp'
  },
  {
    name: '岩本 佑都',
    englishName: 'Iwamoto Yuto',
    role: '脚本・撮影・編集 / 共同代表',
    prefecture: '宮崎県',
    bio: [
      '宮崎県で活動する高校生クリエイター。',
      '動画制作だけでなく、写真や書道、サイエンス・ロボティクスなど多彩な創作・探究活動に取り組む。'
    ],
    achievements: [
      'NLA・ナキワラ！2026 ショートムービー部門 作品出展（宮崎県代表として九州地区選考進出）',
      '宮崎frogs 2期生（令和6年度 経済産業省AKATSUKI プロジェクト採択）',
      'WRO Japan 2025 南九州予選 ジュニア部門 エキスパート競技 優勝・全国大会出場',
      '2025年度 MUSA(宮崎ジュニアサイエンスアカデミー) 宇宙コース 宇宙線クラス修了',
      '第3回 NE宮崎県大会 クロストークパネリスト'
    ],
    instagramUrl: 'https://www.instagram.com/',
    portfolioUrl: 'https://yuto-iwamoto.creative'
  }
];

export const CHARACTERS: CharacterInfo[] = [
  {
    role: '主人公 (男子高校生)',
    nameTitle: '揺れ動く心と秘密を抱える高校生',
    description: '登下校で始まった恋に胸を高鳴らせるも、次第に別の人へ惹かれていき、友人にも言えない葛藤を抱えてしまう。',
    castingStatus: 'recruiting'
  },
  {
    role: '恋人 (女子高校生)',
    nameTitle: '始まりの恋の相手',
    description: '純粋に主人公を想いながらも、すれ違いと小さな変化に胸を痛めていく女子高校生。',
    castingStatus: 'recruiting'
  },
  {
    role: '新たな想い人 (女子高校生)',
    nameTitle: '主人公の心を揺らす存在',
    description: '日常の中でふとした瞬間に出会い、主人公の心に新しい感情を芽生えさせる同級生。',
    castingStatus: 'recruiting'
  },
  {
    role: '親友 (男子高校生)',
    nameTitle: '嘘も秘密も受け止め支え続ける親友',
    description: 'たくさんの隠し事をしていた主人公が打ち明けたとき、責めることなく静かに寄り添い背中を押してくれた唯一無二の友達。',
    castingStatus: 'recruiting'
  }
];

export const CAST_RECRUITMENT = {
  title: '高校生キャスト 緊急募集！',
  subtitle: '高校生だけで作る青春映画に出演していただける高校生キャストを募集します',
  message: '俳優を目指したい高校生はもちろん、演技未経験の方も大歓迎です！ぜひ、高校生で集まって最高の青春を創りませんか？少しでも気になる方は、徳留拓東 InstagramのDMへご連絡ください。（企画書や日程の確認などをご案内いたします）',
  requirements: [
    '上映会での作品上映にご協力いただける方',
    '鹿児島県、または宮崎県に在住する高校生',
    '男子高校生 2名 / 女子高校生 2名'
  ],
  notes: '※応募数によってはお断りさせていただく場合がございます。あらかじめご了承ください。',
  contactInstagram: '@scenelog_creative / 徳留 拓東'
};

export const SCREENING_EVENT = {
  name: 'AOI FILM FEST',
  subtitle: '高校生が輝く映像上映イベント',
  date: '2027年3月13日 (Sat)',
  dateIso: '2027-03-13',
  openTime: '11:00',
  startTime: '13:00',
  venue: 'Galaxy Box',
  address: '〒810-0001 福岡県福岡市中央区天神３丁目７−３',
  mapUrl: 'https://maps.app.goo.gl/yCNt4LW27w4kxdSu6',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=福岡県福岡市中央区天神3丁目7-3+Galaxy+Box&t=&z=16&ie=UTF8&iwloc=&output=embed',
  ticketInfo: {
    adult: '大人 1,000円',
    student: '高校生以下 無料（要整理券・予約）'
  },
  program: [
    '第1部：映画『君を失う、青い僕。』本編プレミア上映',
    '第2部：監督・スタッフ・キャストによる舞台挨拶＆メイキング秘話トーク',
    '第3部：高校生クリエイター交流セッション＆写真撮影会'
  ],
  copy: '青春の光が、スクリーンに集う'
};

export const CAST_MEMBERS: CastMember[] = [
  { name: '大崎 啓士朗', role: 'あおと役', isLead: true },
  { name: '中道 夢月稀' },
  { name: '吉満 響音' },
  { name: '阿万 宗司' },
];

export const PREMIERE_SCREENING = {
  title: '短編映画『君を失う、青い僕。』完成披露試写会',
  dateLabel: '2027年1月24日（日）',
  dateShort: '2027.1.24',
  dayShort: '(Sun)',
  time: '13:30開場 / 14:00開演',
  venue: 'コミュニティスペース＆アートギャラリー BASE101',
  address: '宮崎県宮崎市江平西1丁目5−11',
  ticket: '無料（事前登録なしでも入場可能）',
  content: '本編上映、舞台挨拶、グッズ販売（キャストの登壇・上映あるかも）',
  ctaCatchcopy: '＼非売品絶景フォトカードプレゼント／',
  ctaLabel: '座席確保はこちら',
  formUrl: 'https://forms.gle/4iuFcLx9VJQbjwPQ7',
  instagramNote: 'Instagramプロフィール（@kandm.aoifilm）のリンクからも登録可能',
};
