// Luật chơi Virtual World: tạo câu hỏi nhiệm vụ từ bộ đề có sẵn, tính xu, gộp tiến độ.
import type { PracticeExamSet } from '../data/exerciseSets/types';
import type { Phoneme } from '../types/ipa';
import { DRESS_COLORS, HAIR_COLORS, HAIR_STYLES, WorldLook, WorldProgress } from '../types/world';

export const QUESTIONS_PER_MISSION = 8;
export const PASS_CORRECT = 6;
export const COINS_NEW_CORRECT = 5;
export const COINS_REPLAY_CORRECT = 1;
export const COINS_HOUSE_BONUS = 30;
export const COINS_NEW_SOUND = 10;
/** Số âm nên học trước khi vào phố nhiệm vụ của nhóm đó. */
export const SOUNDS_BEFORE_MISSIONS = 3;

export const MISSIONS = [
  { id: 1, name: 'Đôi tai vàng', icon: '👂', hint: 'Nghe từ rồi chọn đáp án' },
  { id: 2, name: 'Thợ sửa chữ', icon: '🔧', hint: 'Ghép ký hiệu IPA cho đúng' },
  { id: 3, name: 'Thám tử âm', icon: '🔍', hint: 'Đưa từ về nhà và tìm bạn khác âm' },
] as const;
export type MissionId = (typeof MISSIONS)[number]['id'];

export interface WorldOption {
  key: string;
  label: string;
  sub?: string;
  /** Từ được đọc khi bé bấm loa cạnh đáp án. */
  speak?: string;
}

export interface WorldQuestion {
  id: string;
  prompt: string;
  /** Chữ lớn ở giữa thẻ (từ, ký hiệu hoặc phiên âm còn thiếu). */
  big?: string;
  sub?: string;
  /** Từ được đọc mẫu; `autoSpeak` = tự đọc khi mở câu hỏi. */
  speak?: string;
  autoSpeak?: boolean;
  options: WorldOption[];
  correct: string;
  explanation: string;
}

type Rng = () => number;

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Bỏ khác biệt cách gõ giữa các bộ đề (":" và "ː", "ɡ" và "g") và phần ghi vị trí như "(đầu)". */
export function normalizeIpa(ipa: string): string {
  return ipa
    .replace(/\(.*?\)/g, '')
    .replace(/:/g, 'ː')
    .replace(/ɡ/g, 'g')
    .replace(/[/\s'ˈˌ.]/g, '');
}

const containsSound = (ipa: string, symbol: string) => normalizeIpa(ipa).includes(normalizeIpa(symbol));

function listenPairs(set: PracticeExamSet): WorldQuestion[] {
  return set.exercise1.map((q) => ({
    id: `b1-${q.id}`,
    prompt: 'Bé nghe thấy từ nào?',
    speak: q.targetAudioWord,
    autoSpeak: true,
    options: [
      { key: 'A', label: q.wordA, sub: `${q.ipaA} · ${q.meaningA}` },
      { key: 'B', label: q.wordB, sub: `${q.ipaB} · ${q.meaningB}` },
    ],
    correct: q.correctChoice,
    explanation: q.explanation,
  }));
}

function listenSymbols(set: PracticeExamSet): WorldQuestion[] {
  return set.exercise6.map((q) => ({
    id: `b6-${q.id}`,
    prompt: q.position ? `Nghe từ này, ${q.position} là ký hiệu nào?` : 'Nghe từ này, nguyên âm là ký hiệu nào?',
    big: q.spokenWord,
    sub: q.wordMeaning,
    speak: q.spokenWord,
    autoSpeak: true,
    options: [
      { key: 'A', label: q.choiceA },
      { key: 'B', label: q.choiceB },
      { key: 'C', label: q.choiceC },
    ],
    correct: q.correctChoice,
    explanation: q.explanation,
  }));
}

function fillSymbols(set: PracticeExamSet): WorldQuestion[] {
  return set.exercise4.map((q) => ({
    id: `b4-${q.id}`,
    prompt: `Ký hiệu nào còn thiếu trong từ "${q.word}"?`,
    big: q.templateIpa,
    sub: q.meaning,
    speak: q.word,
    options: [
      { key: 'A', label: q.choiceA },
      { key: 'B', label: q.choiceB },
    ],
    correct: q.correctChoice,
    explanation: q.explanation,
  }));
}

/** Bài 2 (nối ký hiệu với từ) đổi thành chọn 1 từ; từ gây nhiễu không được chứa âm đang hỏi. */
function symbolToWord(set: PracticeExamSet, rng: Rng): WorldQuestion[] {
  const questions: WorldQuestion[] = [];
  for (const item of set.exercise2Symbols) {
    const target = set.exercise2Words.find((w) => w.id === item.targetWordId);
    if (!target) continue;
    const distractors = shuffle(
      set.exercise2Words.filter((w) => w.id !== target.id && !containsSound(w.ipa, item.symbol)),
      rng
    ).slice(0, 2);
    if (distractors.length < 2) continue;
    questions.push({
      id: `b2-${item.symbol}`,
      prompt: 'Từ nào có âm này?',
      big: item.symbol,
      options: shuffle([target, ...distractors], rng).map((w) => ({
        key: w.id,
        label: w.word,
        sub: w.meaning,
        speak: w.word,
      })),
      correct: target.id,
      explanation: item.explanation,
    });
  }
  return questions;
}

function wordToHouse(set: PracticeExamSet): WorldQuestion[] {
  return [set.exercise3a, set.exercise3b].flatMap((ex) =>
    ex.allWords.map((w) => ({
      id: `b${ex.id}-${w.word}`,
      prompt: 'Từ này về ngôi nhà âm nào?',
      big: w.word,
      sub: w.meaning,
      speak: w.word,
      autoSpeak: true,
      options: ex.houses.map((h) => ({ key: h.symbol, label: h.symbol, sub: h.soundName })),
      correct: w.targetSymbol,
      explanation: `"${w.word}" đọc là ${w.ipa}, nên về nhà ${w.targetSymbol}.`,
    }))
  );
}

function oddOneOut(set: PracticeExamSet): WorldQuestion[] {
  return set.exercise5.map((q) => ({
    id: `b5-${q.id}`,
    prompt: q.position ? `Bạn nào khác âm với các bạn còn lại? (xét ${q.position})` : 'Bạn nào có nguyên âm khác các bạn còn lại?',
    options: q.words.map((w) => ({ key: w.letter, label: w.word, sub: w.meaning, speak: w.word })),
    correct: q.correctChoice,
    explanation: q.explanation,
  }));
}

/** Kho câu hỏi của một nhiệm vụ, tách theo 2 dạng bài để mỗi lượt chơi có đủ cả hai. */
export function getMissionPools(
  set: PracticeExamSet,
  mission: MissionId,
  rng: Rng = Math.random
): [WorldQuestion[], WorldQuestion[]] {
  if (mission === 1) return [listenPairs(set), listenSymbols(set)];
  if (mission === 2) return [fillSymbols(set), symbolToWord(set, rng)];
  return [wordToHouse(set), oddOneOut(set)];
}

/** Lấy ngẫu nhiên 8 câu (mỗi dạng một nửa), nên chơi lại vẫn có câu mới. */
export function buildMission(set: PracticeExamSet, mission: MissionId, rng: Rng = Math.random): WorldQuestion[] {
  const [a, b] = getMissionPools(set, mission, rng);
  const half = QUESTIONS_PER_MISSION / 2;
  return [...shuffle(a, rng).slice(0, half), ...shuffle(b, rng).slice(0, half)];
}

/** Câu thử tài cuối bài học: nghe một từ ví dụ, chọn đúng ký hiệu trong 3 ký hiệu cùng nhóm. */
export function buildSoundCheck(phoneme: Phoneme, all: readonly Phoneme[], rng: Rng = Math.random): WorldQuestion {
  // Vài phiên âm trong bảng ghi khác ký hiệu của âm, nên ưu tiên từ có chứa đúng ký hiệu.
  const words = phoneme.examples.filter((e) => containsSound(e.ipa, phoneme.symbol));
  const word = shuffle(words.length > 0 ? words : phoneme.examples, rng)[0];
  const distractors = shuffle(
    all.filter((p) => p.chartGroup === phoneme.chartGroup && p.id !== phoneme.id && !containsSound(word.ipa, p.symbol)),
    rng
  ).slice(0, 2);
  return {
    id: `sound-${phoneme.id}`,
    prompt: 'Thử tài: từ này có âm nào?',
    big: `${word.emoji} ${word.word}`,
    sub: word.meaningVi,
    speak: word.word,
    autoSpeak: true,
    options: shuffle([phoneme, ...distractors], rng).map((p) => ({ key: p.id, label: `/${p.symbol}/` })),
    correct: phoneme.id,
    explanation: `"${word.word}" có âm /${phoneme.symbol}/. ${phoneme.mouthGuide.lipsTextVi}`,
  };
}

export const EMPTY_WORLD: WorldProgress = { coinsEarned: 0, missionBest: {}, learnedSounds: [] };

export const missionKey = (setId: number, mission: MissionId) => `${setId}:${mission}`;

export const isMissionPassed = (world: WorldProgress, setId: number, mission: MissionId) =>
  (world.missionBest[missionKey(setId, mission)] ?? 0) >= PASS_CORRECT;

export const countPassedMissions = (world: WorldProgress, setId: number) =>
  MISSIONS.filter((m) => isMissionPassed(world, setId, m.id)).length;

export const isHouseDone = (world: WorldProgress, setId: number) =>
  countPassedMissions(world, setId) === MISSIONS.length;

export interface MissionReward {
  coins: number;
  /** Nhà vừa hoàn thành cả 3 nhiệm vụ trong lượt này: được tặng đồ sưu tầm. */
  houseCompleted: boolean;
}

/** Câu đúng vượt kỷ lục được nhiều xu; phần chơi lại chỉ được xu tượng trưng để tránh "cày". */
export function completeMission(
  world: WorldProgress,
  setId: number,
  mission: MissionId,
  correct: number
): { world: WorldProgress; reward: MissionReward } {
  const key = missionKey(setId, mission);
  const best = world.missionBest[key] ?? 0;
  const improved = Math.max(0, correct - best);
  const next: WorldProgress = {
    ...world,
    missionBest: { ...world.missionBest, [key]: Math.max(best, correct) },
  };
  const houseCompleted = !isHouseDone(world, setId) && isHouseDone(next, setId);
  const coins =
    improved * COINS_NEW_CORRECT +
    (correct - improved) * COINS_REPLAY_CORRECT +
    (houseCompleted ? COINS_HOUSE_BONUS : 0);
  next.coinsEarned = world.coinsEarned + coins;
  return { world: next, reward: { coins, houseCompleted } };
}

export function learnSound(world: WorldProgress, soundId: string): WorldProgress {
  if (world.learnedSounds.includes(soundId)) return world;
  return {
    ...world,
    coinsEarned: world.coinsEarned + COINS_NEW_SOUND,
    learnedSounds: [...world.learnedSounds, soundId],
  };
}

export interface QuestGroup {
  schoolId: string;
  soundIds: string[];
  setIds: number[];
}

export type NextQuest =
  | { type: 'learn'; schoolId: string; learned: number; target: number }
  | { type: 'house'; setId: number; passed: number }
  | { type: 'done' };

/** Gợi ý việc tiếp theo: học vài âm của nhóm trước, rồi làm lần lượt từng nhà trong phố của nhóm đó. */
export function getNextQuest(world: WorldProgress, groups: readonly QuestGroup[]): NextQuest {
  for (const group of groups) {
    const setId = group.setIds.find((id) => !isHouseDone(world, id));
    if (setId === undefined) continue;
    const learned = group.soundIds.filter((id) => world.learnedSounds.includes(id)).length;
    const target = Math.min(SOUNDS_BEFORE_MISSIONS, group.soundIds.length);
    if (learned < target) return { type: 'learn', schoolId: group.schoolId, learned, target };
    return { type: 'house', setId, passed: countPassedMissions(world, setId) };
  }
  return { type: 'done' };
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T => (list as readonly unknown[]).includes(v);

function readLook(v: unknown): WorldLook | undefined {
  if (!isRecord(v)) return undefined;
  const { hairStyle, hairColor, dressColor } = v;
  if (!oneOf(HAIR_STYLES, hairStyle) || !oneOf(HAIR_COLORS, hairColor) || !oneOf(DRESS_COLORS, dressColor)) return undefined;
  return { hairStyle, hairColor, dressColor };
}

/** Đọc dữ liệu đã lưu; phần nào hỏng thì bỏ phần đó, không làm mất tiến độ còn lại của app. */
export function readWorldProgress(v: unknown): WorldProgress {
  if (!isRecord(v)) return EMPTY_WORLD;
  const look = readLook(v.look);
  return {
    coinsEarned: isCount(v.coinsEarned) ? v.coinsEarned : 0,
    missionBest: isRecord(v.missionBest)
      ? Object.fromEntries(Object.entries(v.missionBest).filter((e): e is [string, number] => isCount(e[1])))
      : {},
    learnedSounds: Array.isArray(v.learnedSounds) ? v.learnedSounds.filter((s): s is string => typeof s === 'string') : [],
    ...(look ? { look } : {}),
  };
}

/** Gộp hai máy: không mất xu, sticker hay kỷ lục. `b` (cloud) thắng ở ngoại hình nhân vật. */
export function mergeWorldProgress(a: WorldProgress, b: WorldProgress): WorldProgress {
  const missionBest = { ...a.missionBest };
  for (const [key, value] of Object.entries(b.missionBest)) missionBest[key] = Math.max(missionBest[key] ?? 0, value);
  const look = b.look ?? a.look;
  return {
    coinsEarned: Math.max(a.coinsEarned, b.coinsEarned),
    missionBest,
    learnedSounds: Array.from(new Set([...a.learnedSounds, ...b.learnedSounds])),
    ...(look ? { look } : {}),
  };
}
