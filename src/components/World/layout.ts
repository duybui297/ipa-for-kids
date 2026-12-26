// Bản đồ thị trấn: 5 con phố toả ra từ quảng trường. Chỉ có dữ liệu và toán, không phụ thuộc three.js.
import { EXAM_SET_CATEGORIES, ExamSetCategoryId, PRACTICE_EXAM_SETS } from '../../data/exerciseSets';
import { PHONEMES_DATA } from '../../data/ipaData';
import type { IpaChartGroup } from '../../types/ipa';
import type { QuestGroup } from '../../utils/worldRules';

export const PLAZA_RADIUS = 15;
export const TOWN_RADIUS = 96;
export const ROAD_HALF_WIDTH = 4.2;
const HOUSE_OFFSET = 9;
const HOUSE_GAP = 8.5;
const FIRST_HOUSE = 25;

export interface Street {
  name: string;
  icon: string;
  /** Góc của phố, 0 = hướng bắc (−Z), tăng theo chiều kim đồng hồ. */
  angle: number;
  length: number;
  roof: string;
  blossom: string;
}

interface PlaceBase {
  id: string;
  name: string;
  icon: string;
  street: number;
  x: number;
  z: number;
  /** Góc xoay quanh trục Y để mặt trước nhà quay ra đường. */
  rotation: number;
  door: { x: number; z: number };
  scale: number;
  radius: number;
}
export type Place = PlaceBase &
  (
    | { kind: 'school'; soundIds: string[] }
    | { kind: 'pairs' }
    | { kind: 'shop' }
    | { kind: 'house'; setId: number; number: number }
  );

const angleOf = (index: number) => (index * 2 * Math.PI) / 5;

/** Đổi toạ độ trên phố (dọc `s`, ngang `t`) sang toạ độ thế giới. */
export function streetToWorld(angle: number, s: number, t: number) {
  return { x: Math.sin(angle) * s + Math.cos(angle) * t, z: -Math.cos(angle) * s + Math.sin(angle) * t };
}

const STREET_STYLE: Record<ExamSetCategoryId, { name: string; icon: string; roof: string; blossom: string }> = {
  monophthong: { name: 'Phố Hoa Đào', icon: '🌸', roof: '#ff9fc0', blossom: '#ffb7d2' },
  diphthong: { name: 'Phố Bầu Trời', icon: '🎈', roof: '#7cc4f5', blossom: '#a9dcc0' },
  consonant: { name: 'Phố Mật Ong', icon: '🍯', roof: '#ffc15e', blossom: '#ffd98a' },
  mixed: { name: 'Phố Kỳ Diệu', icon: '🦄', roof: '#b79cf2', blossom: '#d3bdf7' },
};

export const STREETS: Street[] = [
  { name: 'Phố Học Tập', icon: '📚', angle: 0, length: 58, roof: '#ff9d8a', blossom: '#9fdc9a' },
  ...EXAM_SET_CATEGORIES.map((c, i) => ({
    ...STREET_STYLE[c.id],
    angle: angleOf(i + 1),
    length: FIRST_HOUSE + (Math.ceil(c.sets.length / 2) - 1) * HOUSE_GAP + 7,
  })),
];

function placeOnStreet(street: number, s: number, side: 1 | -1, offset: number, scale: number) {
  const { angle } = STREETS[street];
  const pos = streetToWorld(angle, s, side * offset);
  const door = streetToWorld(angle, s, side * (ROAD_HALF_WIDTH - 1));
  return { street, ...pos, door, rotation: Math.atan2(door.x - pos.x, door.z - pos.z), scale };
}

const soundsOf = (group: IpaChartGroup) => PHONEMES_DATA.filter((p) => p.chartGroup === group).map((p) => p.id);

const SCHOOLS: { id: string; name: string; icon: string; soundIds: string[] }[] = [
  { id: 'school-monophthong', name: 'Trường Âm Đơn', icon: '🎵', soundIds: soundsOf('monophthong') },
  { id: 'school-diphthong', name: 'Trường Âm Đôi', icon: '🎶', soundIds: soundsOf('diphthong') },
  { id: 'school-consonant', name: 'Trường Phụ Âm', icon: '🥁', soundIds: soundsOf('consonant') },
];

const shopAngle = angleOf(0.5);
const shopPos = streetToWorld(shopAngle, 18.5, 0);

export const PLACES: Place[] = [
  ...SCHOOLS.map((s, i) => ({
    kind: 'school' as const,
    ...s,
    ...placeOnStreet(0, 27 + Math.floor(i / 2) * 17, i % 2 === 0 ? -1 : 1, 10.5, 6),
    radius: 4.6,
  })),
  { kind: 'pairs', id: 'pairs', name: 'Nhà Song Sinh', icon: '👯', ...placeOnStreet(0, 44, 1, 10.5, 6), radius: 4.6 },
  {
    kind: 'shop', id: 'shop', name: 'Tiệm Quà', icon: '🎁', street: 0, ...shopPos, scale: 4.4, radius: 3.4,
    door: streetToWorld(shopAngle, 13, 0), rotation: Math.atan2(-shopPos.x, -shopPos.z),
  },
  ...EXAM_SET_CATEGORIES.flatMap((c, ci) =>
    c.sets.map((set, i) => ({
      kind: 'house' as const,
      id: `house-${set.id}`,
      setId: set.id,
      number: i + 1,
      name: topicOf(set.title),
      icon: souvenirIcon(set.id, set.icon),
      ...placeOnStreet(ci + 1, FIRST_HOUSE + Math.floor(i / 2) * HOUSE_GAP, i % 2 === 0 ? -1 : 1, HOUSE_OFFSET, 4),
      radius: 2.9,
    }))
  ),
];

/** "Bộ Đề 01: Động Vật & Căn Bản" → "Động Vật & Căn Bản". */
function topicOf(title: string) {
  return title.split(': ').slice(1).join(': ') || title;
}

/** Đề tổng hợp đều dùng 🎲 nên có đồ sưu tầm riêng cho đỡ trùng. */
function souvenirIcon(setId: number, icon: string) {
  const magic = ['🦄', '🌈', '💎', '🧁', '🎀', '🪄', '🧚', '🦋', '🎠', '🏰'];
  const index = EXAM_SET_CATEGORIES.find((c) => c.id === 'mixed')?.sets.findIndex((s) => s.id === setId) ?? -1;
  return index >= 0 ? magic[index % magic.length] : icon;
}

export const getPlace = (id: string) => PLACES.find((p) => p.id === id);
export const getSet = (setId: number) => PRACTICE_EXAM_SETS.find((s) => s.id === setId);

const setIdsOf = (id: ExamSetCategoryId) => EXAM_SET_CATEGORIES.find((c) => c.id === id)?.sets.map((s) => s.id) ?? [];

export const QUEST_GROUPS: QuestGroup[] = [
  { schoolId: SCHOOLS[0].id, soundIds: SCHOOLS[0].soundIds, setIds: setIdsOf('monophthong') },
  { schoolId: SCHOOLS[1].id, soundIds: SCHOOLS[1].soundIds, setIds: setIdsOf('diphthong') },
  { schoolId: SCHOOLS[2].id, soundIds: SCHOOLS[2].soundIds, setIds: setIdsOf('consonant') },
  { schoolId: SCHOOLS[0].id, soundIds: SCHOOLS[0].soundIds, setIds: setIdsOf('mixed') },
];
