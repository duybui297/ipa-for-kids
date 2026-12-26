import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { soundService } from '../../services/speechService';
import type { WorldQuestion } from '../../utils/worldRules';
import { PrimaryButton } from './WorldPanel';

interface QuestionCardProps {
  question: WorldQuestion;
  nextLabel: string;
  /** Gọi khi bé bấm sang câu tiếp, kèm kết quả lần chọn đầu. */
  onNext: (isCorrect: boolean) => void;
}

/** Một câu hỏi chọn đáp án. Dùng `key={question.id}` để làm mới khi đổi câu. */
export const QuestionCard: React.FC<QuestionCardProps> = ({ question, nextLabel, onNext }) => {
  const [chosen, setChosen] = useState<string | null>(null);
  const isCorrect = chosen === question.correct;

  useEffect(() => {
    if (!question.autoSpeak || !question.speak) return;
    const { speak } = question;
    const timer = setTimeout(() => void soundService.speakUS(speak, 0.8), 350);
    return () => clearTimeout(timer);
  }, [question]);

  const choose = (key: string) => {
    if (chosen) return;
    setChosen(key);
    if (key === question.correct) soundService.playChime();
    else soundService.playWrongBoing();
  };

  return (
    <div>
      <p className="text-center text-lg font-bold text-slate-700">{question.prompt}</p>
      <div className="my-4 flex flex-col items-center gap-2">
        {question.big && <div className="font-ipa text-center text-4xl font-bold text-pink-800 sm:text-5xl">{question.big}</div>}
        {question.sub && <div className="text-slate-600">{question.sub}</div>}
        {question.speak && (
          <button
            onClick={() => void soundService.speakUS(question.speak!, 0.75)}
            className="flex cursor-pointer items-center gap-2 rounded-full bg-sky-100 px-5 py-2.5 font-bold text-sky-900 hover:bg-sky-200"
          >
            <Volume2 className="h-6 w-6" /> Nghe lại
          </button>
        )}
      </div>

      <div className={`grid gap-3 ${question.options.length === 3 ? 'sm:grid-cols-3' : 'grid-cols-2'}`}>
        {question.options.map((option) => {
          let style = 'border-pink-200 bg-white hover:border-pink-400';
          if (chosen && option.key === question.correct) style = 'border-emerald-500 bg-emerald-50';
          else if (chosen === option.key) style = 'border-amber-500 bg-amber-50';
          else if (chosen) style = 'border-slate-200 bg-white opacity-60';
          return (
            <div key={option.key} className={`flex items-stretch overflow-hidden rounded-3xl border-3 transition-colors ${style}`}>
              <button
                onClick={() => choose(option.key)}
                disabled={chosen !== null}
                className="min-h-18 flex-1 cursor-pointer px-3 py-3 text-center disabled:cursor-default"
              >
                <span className="font-ipa block text-2xl font-bold text-slate-800">{option.label}</span>
                {option.sub && <span className="font-ipa block text-sm text-slate-600">{option.sub}</span>}
              </button>
              {option.speak && (
                <button
                  onClick={() => void soundService.speakUS(option.speak!, 0.8)}
                  aria-label={`Nghe từ ${option.speak}`}
                  className="flex w-12 cursor-pointer items-center justify-center border-l-2 border-pink-100 text-sky-700 hover:bg-sky-50"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 min-h-32" aria-live="polite">
        {chosen && (
          <div className="flex flex-col items-center gap-3 animate-fade-in">
            <p className={`w-full rounded-2xl px-4 py-3 text-center ${isCorrect ? 'bg-emerald-100 text-emerald-950' : 'bg-amber-100 text-amber-950'}`}>
              <strong>{isCorrect ? 'Đúng rồi! ' : 'Gần đúng rồi, bé xem nhé. '}</strong>
              {question.explanation}
            </p>
            <PrimaryButton autoFocus onClick={() => onNext(isCorrect)}>{nextLabel}</PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
};
