import React from 'react';
import { PHONEMES_DATA } from '../../data/ipaData';
import type { WorldProgress } from '../../types/world';
import { isHouseDone } from '../../utils/worldRules';
import { PLACES, STREETS } from './layout';
import { WorldPanel } from './WorldPanel';

export const BackpackPanel: React.FC<{ world: WorldProgress; onClose: () => void }> = ({ world, onClose }) => {
  const houses = PLACES.filter((p) => p.kind === 'house');
  const owned = houses.filter((h) => isHouseDone(world, h.setId)).length;

  return (
    <WorldPanel title="Ba lô của bé" icon="🎒" onClose={onClose} wide>
      <h3 className="mb-2 text-lg text-pink-900">Quà từ các ngôi nhà: {owned}/{houses.length}</h3>
      {STREETS.slice(1).map((street, i) => (
        <div key={street.name} className="mb-3">
          <p className="mb-1 font-bold text-slate-700">{street.icon} {street.name}</p>
          <ul className="flex flex-wrap gap-2">
            {houses.filter((h) => h.street === i + 1).map((h) => {
              const done = isHouseDone(world, h.setId);
              return (
                <li
                  key={h.id}
                  title={h.name}
                  aria-label={done ? h.name : `Nhà số ${h.number}, chưa có quà`}
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border-3 text-3xl ${done ? 'border-amber-300 bg-amber-50' : 'border-dashed border-slate-300 bg-white text-lg font-bold text-slate-500'}`}
                >
                  {done ? h.icon : h.number}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <h3 className="mb-2 mt-5 text-lg text-pink-900">Sticker âm: {world.learnedSounds.length}/{PHONEMES_DATA.length}</h3>
      <ul className="flex flex-wrap gap-2">
        {PHONEMES_DATA.map((p) => {
          const done = world.learnedSounds.includes(p.id);
          return (
            <li
              key={p.id}
              aria-label={done ? `Sticker /${p.symbol}/` : `Chưa có sticker /${p.symbol}/`}
              className={`flex h-16 w-14 flex-col items-center justify-center rounded-2xl border-3 ${done ? 'border-amber-300 bg-amber-50 text-pink-900' : 'border-dashed border-slate-300 bg-white text-slate-500'}`}
            >
              {done && <span className="text-xl leading-tight">{p.chartExample.emoji}</span>}
              <span className="font-ipa font-bold">/{p.symbol}/</span>
            </li>
          );
        })}
      </ul>
    </WorldPanel>
  );
};
