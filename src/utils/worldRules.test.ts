import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { EXAM_SET_CATEGORIES, PRACTICE_EXAM_SETS } from '../data/exerciseSets';
import { PHONEMES_DATA } from '../data/ipaData';
import { STREETS, PLACES, QUEST_GROUPS } from '../components/World/layout';
import {
  EMPTY_WORLD, MISSIONS, PASS_CORRECT, QUESTIONS_PER_MISSION, WorldQuestion, buildMission, buildSoundCheck,
  completeMission, getMissionPools, getNextQuest, isHouseDone, learnSound, mergeWorldProgress, readWorldProgress,
} from './worldRules';
import { mergeProgress } from './progressMerge';

function assertPlayable(q: WorldQuestion, where: string) {
  const keys = q.options.map((o) => o.key);
  assert.ok(keys.length >= 2, `${where}: cần ít nhất 2 đáp án`);
  assert.equal(new Set(keys).size, keys.length, `${where}: trùng key`);
  assert.equal(new Set(q.options.map((o) => `${o.label}|${o.sub ?? ''}`)).size, keys.length, `${where}: trùng đáp án`);
  assert.equal(keys.filter((k) => k === q.correct).length, 1, `${where}: không có đáp án đúng`);
}

describe('Virtual World: câu hỏi', () => {
  it('mọi câu của mọi bộ đề đều làm được, mỗi nhiệm vụ đủ 8 câu', () => {
    for (const set of PRACTICE_EXAM_SETS) {
      for (const m of MISSIONS) {
        const where = `bộ ${set.id} nhiệm vụ ${m.id}`;
        getMissionPools(set, m.id).flat().forEach((q) => assertPlayable(q, `${where} ${q.id}`));
        const questions = buildMission(set, m.id);
        assert.equal(questions.length, QUESTIONS_PER_MISSION, where);
        assert.equal(new Set(questions.map((q) => q.id)).size, QUESTIONS_PER_MISSION, `${where}: câu lặp`);
      }
    }
  });

  it('cả 44 âm có câu thử tài với 3 lựa chọn', () => {
    for (const p of PHONEMES_DATA) {
      for (let i = 0; i < 10; i++) {
        const q = buildSoundCheck(p, PHONEMES_DATA);
        assertPlayable(q, p.id);
        assert.equal(q.options.length, 3, p.id);
      }
    }
  });
});

describe('Virtual World: bản đồ', () => {
  it('mỗi bộ đề có đúng một ngôi nhà và mỗi âm thuộc đúng một trường', () => {
    const houseSets = PLACES.flatMap((p) => (p.kind === 'house' ? [p.setId] : [])).sort((a, b) => a - b);
    assert.deepEqual(houseSets, PRACTICE_EXAM_SETS.map((s) => s.id).sort((a, b) => a - b));
    const sounds = PLACES.flatMap((p) => (p.kind === 'school' ? p.soundIds : [])).sort();
    assert.deepEqual(sounds, PHONEMES_DATA.map((p) => p.id).sort());
    assert.equal(STREETS.length, EXAM_SET_CATEGORIES.length + 1);
    assert.equal(new Set(PLACES.map((p) => p.id)).size, PLACES.length);
  });

  it('các công trình không chồng lên nhau', () => {
    for (const a of PLACES) for (const b of PLACES) {
      if (a.id < b.id) assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > a.radius + b.radius, `${a.id} chồng ${b.id}`);
    }
  });
});

describe('Virtual World: xu và tiến độ', () => {
  it('thưởng nhiều cho câu đúng mới, ít khi chơi lại', () => {
    const first = completeMission(EMPTY_WORLD, 1, 1, 6);
    assert.equal(first.reward.coins, 30);
    const better = completeMission(first.world, 1, 1, 8);
    assert.equal(better.reward.coins, 2 * 5 + 6);
    const worse = completeMission(better.world, 1, 1, 3);
    assert.equal(worse.reward.coins, 3);
    assert.equal(worse.world.missionBest['1:1'], 8);
    assert.equal(worse.world.coinsEarned, 49);
  });

  it('chỉ tặng quà hoàn thành nhà một lần', () => {
    let world = EMPTY_WORLD;
    const bonus = MISSIONS.map((m) => {
      const r = completeMission(world, 1, m.id, PASS_CORRECT);
      world = r.world;
      return r.reward.houseCompleted;
    });
    assert.deepEqual(bonus, [false, false, true]);
    assert.ok(isHouseDone(world, 1));
    assert.equal(completeMission(world, 1, 3, 8).reward.houseCompleted, false);
  });

  it('học lại một âm không được thêm xu', () => {
    const once = learnSound(EMPTY_WORLD, 'mono_long_i');
    assert.equal(learnSound(once, 'mono_long_i'), once);
  });

  it('gợi ý học 3 âm trước rồi mới tới nhà đầu tiên', () => {
    assert.equal(getNextQuest(EMPTY_WORLD, QUEST_GROUPS).type, 'learn');
    const world = QUEST_GROUPS[0].soundIds.slice(0, 3).reduce(learnSound, EMPTY_WORLD);
    assert.deepEqual(getNextQuest(world, QUEST_GROUPS), { type: 'house', setId: QUEST_GROUPS[0].setIds[0], passed: 0 });
  });

  it('dữ liệu hỏng không làm mất phần còn đọc được', () => {
    assert.deepEqual(readWorldProgress('x'), EMPTY_WORLD);
    assert.deepEqual(readWorldProgress({ coinsEarned: 12, missionBest: { '1:1': 7, '1:2': 'x' }, learnedSounds: ['a', 3], look: { hairStyle: '?' } }), {
      coinsEarned: 12, missionBest: { '1:1': 7 }, learnedSounds: ['a'],
    });
  });

  it('đồng bộ hai máy không mất xu, sticker, kỷ lục', () => {
    const a = { coinsEarned: 50, missionBest: { '1:1': 8 }, learnedSounds: ['a'] };
    const b = { coinsEarned: 20, missionBest: { '1:1': 5, '2:1': 6 }, learnedSounds: ['b'] };
    const merged = { coinsEarned: 50, missionBest: { '1:1': 8, '2:1': 6 }, learnedSounds: ['a', 'b'] };
    assert.deepEqual(mergeWorldProgress(a, b), merged);
    const base = { stars: 0, solvedPairs: 0, solvedFinalSounds: 0, voiceRecordCount: 0, practicedStopWordIds: [], recordedWords: [] };
    assert.deepEqual(mergeProgress({ ...base, world: a }, { ...base, world: b }).world, merged);
    assert.deepEqual(mergeProgress(base, { ...base, world: a }).world, a);
    assert.equal('world' in mergeProgress(base, base), false);
  });
});
