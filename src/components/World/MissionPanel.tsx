import React, { useState } from 'react';
import type { PracticeExamSet } from '../../data/exerciseSets/types';
import type { WorldProgress } from '../../types/world';
import { triggerExerciseConfetti } from '../../utils/confetti';
import {
  COINS_HOUSE_BONUS, MISSIONS, MissionId, MissionReward, PASS_CORRECT, QUESTIONS_PER_MISSION, WorldQuestion, buildMission,
  isMissionPassed, missionKey,
} from '../../utils/worldRules';
import { QuestionCard } from './QuestionCard';
import { PrimaryButton, WorldPanel } from './WorldPanel';

interface MissionPanelProps {
  set: PracticeExamSet;
  title: string;
  souvenir: string;
  world: WorldProgress;
  onComplete: (mission: MissionId, correct: number) => MissionReward;
  onClose: () => void;
}

type Stage =
  | { type: 'menu' }
  | { type: 'play'; mission: MissionId; questions: WorldQuestion[]; index: number; correct: number }
  | { type: 'result'; mission: MissionId; correct: number; reward: MissionReward };

export const MissionPanel: React.FC<MissionPanelProps> = ({ set, title, souvenir, world, onComplete, onClose }) => {
  const [stage, setStage] = useState<Stage>({ type: 'menu' });

  const start = (mission: MissionId) =>
    setStage({ type: 'play', mission, questions: buildMission(set, mission), index: 0, correct: 0 });

  const answer = (isCorrect: boolean) => {
    if (stage.type !== 'play') return;
    const correct = stage.correct + (isCorrect ? 1 : 0);
    if (stage.index + 1 < stage.questions.length) {
      setStage({ ...stage, index: stage.index + 1, correct });
      return;
    }
    const reward = onComplete(stage.mission, correct);
    triggerExerciseConfetti(reward.houseCompleted ? 100 : (correct / stage.questions.length) * 100);
    setStage({ type: 'result', mission: stage.mission, correct, reward });
  };

  return (
    <WorldPanel title={title} icon={souvenir} onClose={onClose}>
      {stage.type === 'menu' && (
        <>
          <p className="mb-4 text-center text-slate-700">
            Bé giúp chủ nhà 3 việc nhé! Đúng từ {PASS_CORRECT}/{QUESTIONS_PER_MISSION} câu là được 1 sao. Đủ 3 sao, bé được tặng{' '}
            <span className="text-2xl">{souvenir}</span> và {COINS_HOUSE_BONUS} xu.
          </p>
          <ul className="grid gap-3">
            {MISSIONS.map((m) => {
              const best = world.missionBest[missionKey(set.id, m.id)];
              return (
                <li key={m.id}>
                  <button
                    onClick={() => start(m.id)}
                    className="flex w-full cursor-pointer items-center gap-4 rounded-3xl border-3 border-pink-200 bg-white p-4 text-left hover:border-pink-400"
                  >
                    <span className="text-4xl" aria-hidden="true">{m.icon}</span>
                    <span className="flex-1">
                      <span className="block text-lg font-extrabold text-slate-800">{m.name}</span>
                      <span className="block text-sm text-slate-600">{m.hint}</span>
                      {best !== undefined && (
                        <span className="block text-sm font-bold text-pink-700">Cao nhất: {best}/{QUESTIONS_PER_MISSION}</span>
                      )}
                    </span>
                    <span
                      className={`text-3xl ${isMissionPassed(world, set.id, m.id) ? '' : 'opacity-25 grayscale'}`}
                      role="img"
                      aria-label={isMissionPassed(world, set.id, m.id) ? 'Đã đạt sao' : 'Chưa đạt sao'}
                    >
                      ⭐
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {stage.type === 'play' && (
        <>
          <div className="mb-4 flex justify-center gap-1.5" role="img" aria-label={`Câu ${stage.index + 1} trên ${stage.questions.length}`}>
            {stage.questions.map((q, i) => (
              <span key={q.id} className={`h-3 flex-1 rounded-full ${i <= stage.index ? 'bg-pink-500' : 'bg-pink-200'}`} />
            ))}
          </div>
          <QuestionCard
            key={`${stage.mission}-${stage.index}`}
            question={stage.questions[stage.index]}
            nextLabel={stage.index + 1 < stage.questions.length ? 'Câu tiếp theo' : 'Xem kết quả'}
            onNext={answer}
          />
        </>
      )}

      {stage.type === 'result' && (
        <div className="flex flex-col items-center gap-4 py-4 text-center">
          <div className="text-7xl animate-cute-float">
            {stage.reward.houseCompleted ? souvenir : stage.correct >= PASS_CORRECT ? '⭐' : '🌱'}
          </div>
          <p className="text-2xl font-extrabold text-pink-900">
            {stage.reward.houseCompleted
              ? 'Chủ nhà tặng bé món quà này!'
              : stage.correct >= PASS_CORRECT
                ? 'Bé hoàn thành nhiệm vụ rồi!'
                : `Đúng ${PASS_CORRECT} câu là được sao, bé thử lại nhé!`}
          </p>
          <p className="text-lg text-slate-700">Đúng {stage.correct}/{QUESTIONS_PER_MISSION} câu</p>
          <p className="rounded-full bg-amber-100 px-6 py-2 text-2xl font-extrabold text-amber-900">🪙 +{stage.reward.coins} xu</p>
          <div className="flex flex-wrap justify-center gap-3">
            {stage.correct < PASS_CORRECT && <PrimaryButton onClick={() => start(stage.mission)}>Thử lại</PrimaryButton>}
            {stage.reward.houseCompleted ? (
              <PrimaryButton onClick={onClose}>Ra phố chơi tiếp</PrimaryButton>
            ) : (
              <button
                onClick={() => setStage({ type: 'menu' })}
                className="cursor-pointer rounded-full border-3 border-pink-300 bg-white px-6 py-2.5 text-lg font-bold text-pink-800 hover:bg-pink-50"
              >
                Xem việc khác
              </button>
            )}
          </div>
        </div>
      )}
    </WorldPanel>
  );
};
