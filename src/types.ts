export interface CreatorProfile {
  name: string;
  englishName: string;
  role: string;
  prefecture: string;
  bio: string[];
  qualifications?: string[];
  achievements: string[];
  goodsOrProject?: string;
  instagramUrl?: string;
  portfolioUrl?: string;
  avatarPlaceholder?: string;
}

export interface CharacterInfo {
  role: string;
  nameTitle: string;
  description: string;
  castingStatus: 'recruiting' | 'in_progress' | 'confirmed';
}

export interface CastMember {
  name: string;
  role?: string;
  isLead?: boolean;
}

export interface NewsItem {
  id: string;
  date: string;
  category: 'お知らせ' | 'イベント' | 'キャスト';
  title: string;
  summary: string;
}
