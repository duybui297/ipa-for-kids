export const HAIR_COLORS = ['#5b3a29', '#2f2a3a', '#d98a4e', '#f3c969', '#f28cb8', '#9b86e8'] as const;
export const DRESS_COLORS = ['#ff8fb8', '#a78bfa', '#6cc5f0', '#7fd6a4', '#ffc65c', '#ff8a7a'] as const;
export const HAIR_STYLES = ['pigtails', 'bun', 'long'] as const;
export type HairStyle = (typeof HAIR_STYLES)[number];

export interface WorldLook {
  hairStyle: HairStyle;
  hairColor: string;
  dressColor: string;
}

/** Tiến độ của bé trong Virtual World. Nằm trong `AppProgress.world` nên được lưu và đồng bộ cùng sao. */
export interface WorldProgress {
  /**
   * Tổng xu bé từng kiếm được (chỉ tăng). Khi làm cửa hàng, lưu riêng số xu đã tiêu và lấy hiệu,
   * vì lúc gộp hai máy ta lấy giá trị lớn hơn.
   */
  coinsEarned: number;
  /** Số câu đúng cao nhất của từng nhiệm vụ, key dạng `301:1` (id bộ đề : số nhiệm vụ). */
  missionBest: Record<string, number>;
  /** Id các âm đã nhận sticker (theo PHONEMES_DATA). */
  learnedSounds: string[];
  /** Chưa có nghĩa là bé chưa tạo nhân vật. */
  look?: WorldLook;
}
