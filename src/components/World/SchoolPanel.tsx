import React, { useState } from 'react';
import { ArrowLeft, Volume2 } from 'lucide-react';
import { PHONEMES_DATA } from '../../data/ipaData';
import { soundService } from '../../services/speechService';
import type { Phoneme } from '../../types/ipa';
import { triggerExerciseConfetti } from '../../utils/confetti';
import { COINS_NEW_SOUND, WorldQuestion, buildSoundCheck } from '../../utils/worldRules';
import { MouthVisualizer } from '../MouthLab/MouthVisualizer';
import { QuestionCard } from './QuestionCard';
import { PrimaryButton, WorldPanel } from './WorldPanel';

interface SchoolPanelProps {
  title: string;
  icon: string;
  soundIds: string[];
  learned: string[];
  onLearn: (soundId: string) => void;
  onClose: () => void;
}

export const SchoolPanel: React.FC<SchoolPanelProps> = ({ title, icon, soundIds, learned, onLearn, onClose }) => {
  const [active, setActive] = useState<Phoneme | null>(null);
  const [check, setCheck] = useState<WorldQuestion | null>(null);
  const [heard, setHeard] = useState<string[]>([]);
  const [showMouth, setShowMouth] = useState(false);
  const sounds = PHONEMES_DATA.filter((p) => soundIds.includes(p.id));

  const open = (p: Phoneme | null) => {
    setActive(p);
    setCheck(null);
    setHeard([]);
    setShowMouth(false);
  };

  const listen = (word: string) => {
    void soundService.speakUS(word, 0.75);
    setHeard((prev) => (prev.includes(word) ? prev : [...prev, word]));
  };

  const finishCheck = (isCorrect: boolean) => {
    if (!active) return;
    if (!isCorrect) {
      // Sai thì quay lại nghe từ mẫu rồi thử câu khác
      setCheck(null);
      return;
    }
    if (!learned.includes(active.id)) {
      onLearn(active.id);
      triggerExerciseConfetti(80);
    }
    open(null);
  };

  if (!active) {
    return (
      <WorldPanel title={title} icon={icon} onClose={onClose} wide>
        <p className="mb-4 text-center text-slate-700">
          Bé chọn một âm để học. Học xong mỗi âm được 1 sticker và {COINS_NEW_SOUND} xu. Đã có{' '}
          <strong>{sounds.filter((p) => learned.includes(p.id)).length}/{sounds.length}</strong> sticker.
        </p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {sounds.map((p) => {
            const done = learned.includes(p.id);
            return (
              <button
                key={p.id}
                onClick={() => open(p)}
                className={`flex cursor-pointer flex-col items-center gap-1 rounded-3xl border-3 px-2 py-3 ${done ? 'border-amber-300 bg-amber-50 hover:border-amber-500' : 'border-pink-200 bg-white hover:border-pink-400'}`}
              >
                <span className={`text-3xl ${done ? '' : 'opacity-40 grayscale'}`} aria-hidden="true">{p.chartExample.emoji}</span>
                <span className="font-ipa text-2xl font-bold text-pink-900">/{p.symbol}/</span>
                <span className="text-sm text-slate-600">{p.chartExample.word}</span>
                {done && <span className="sr-only">Đã có sticker</span>}
              </button>
            );
          })}
        </div>
      </WorldPanel>
    );
  }

  const allHeard = active.examples.every((e) => heard.includes(e.word));

  return (
    <WorldPanel title={`${active.displayName} /${active.symbol}/`} icon={active.chartExample.emoji} onClose={onClose}>
      <button onClick={() => open(null)} className="mb-3 flex cursor-pointer items-center gap-1 font-bold text-pink-800 hover:underline">
        <ArrowLeft className="h-5 w-5" /> Chọn âm khác
      </button>
      {check ? (
        <QuestionCard
          key={check.id}
          question={check}
          nextLabel={'Tiếp tục'}
          onNext={finishCheck}
        />
      ) : (
        <>
          <div className="mb-4 rounded-3xl bg-white p-4 text-center">
            <div className="font-ipa text-6xl font-bold text-pink-800">/{active.symbol}/</div>
            <p className="mt-2 text-slate-700">{active.usDescriptionVi}</p>
            <button
              onClick={() => setShowMouth((v) => !v)}
              aria-expanded={showMouth}
              className="mt-3 cursor-pointer rounded-full bg-sky-100 px-5 py-2 font-bold text-sky-900 hover:bg-sky-200"
            >
              👄 {showMouth ? 'Ẩn khẩu hình' : 'Xem khẩu hình'}
            </button>
          </div>
          {showMouth && <div className="mb-4"><MouthVisualizer phoneme={active} /></div>}
          <p className="mb-2 text-center font-bold text-slate-700">Bé bấm nghe từng từ và đọc theo nhé!</p>
          <div className="grid grid-cols-2 gap-3">
            {active.examples.map((e) => (
              <button
                key={e.word}
                onClick={() => listen(e.word)}
                className={`flex cursor-pointer items-center gap-3 rounded-3xl border-3 p-3 text-left ${heard.includes(e.word) ? 'border-emerald-400 bg-emerald-50' : 'border-pink-200 bg-white hover:border-pink-400'}`}
              >
                <span className="text-3xl" aria-hidden="true">{e.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold text-slate-800">{e.word}</span>
                  <span className="font-ipa block text-slate-600">{e.ipa}</span>
                  <span className="block text-sm text-slate-600">{e.meaningVi}</span>
                </span>
                <Volume2 className="h-5 w-5 shrink-0 text-sky-700" />
              </button>
            ))}
          </div>
          <div className="mt-5 text-center">
            <PrimaryButton disabled={!allHeard} onClick={() => setCheck(buildSoundCheck(active, PHONEMES_DATA))}>
              {allHeard ? 'Thử tài lấy sticker' : `Nghe đủ ${active.examples.length} từ để thử tài`}
            </PrimaryButton>
          </div>
        </>
      )}
    </WorldPanel>
  );
};
