import React from 'react';
import type { WorldProgress } from '../../types/world';
import { MISSIONS, countPassedMissions } from '../../utils/worldRules';
import { PLACES, STREETS } from './layout';
import { WorldPanel } from './WorldPanel';

interface MapPanelProps {
  world: WorldProgress;
  targetId?: string;
  onGo: (placeId: string) => void;
  onClose: () => void;
}

export const MapPanel: React.FC<MapPanelProps> = ({ world, targetId, onGo, onClose }) => (
  <WorldPanel title="Bản đồ thị trấn" icon="🗺️" onClose={onClose} wide>
    <p className="mb-4 text-center text-slate-700">Bé chọn một nơi để tới ngay. 💗 là việc nên làm tiếp theo.</p>
    {STREETS.map((street, i) => (
      <section key={street.name} className="mb-4 rounded-3xl p-3" style={{ backgroundColor: `${street.roof}33` }}>
        <h3 className="mb-2 text-lg text-slate-800">{street.icon} {street.name}</h3>
        <div className="flex flex-wrap gap-2">
          {PLACES.filter((p) => p.street === i).map((p) => (
            <button
              key={p.id}
              onClick={() => onGo(p.id)}
              title={p.name}
              className={`relative cursor-pointer rounded-2xl border-3 bg-white px-3 py-1.5 text-center font-extrabold text-slate-800 hover:border-pink-400 ${p.id === targetId ? 'border-pink-500' : 'border-white'}`}
            >
              {p.id === targetId && <span className="absolute -right-2 -top-3" aria-label="Nên làm tiếp">💗</span>}
              {p.kind === 'house' ? (
                <>
                  <span className="sr-only">{p.name}, </span>
                  <span className="block">{p.icon} {p.number}</span>
                  <span className="block text-xs" aria-label={`${countPassedMissions(world, p.setId)} trên ${MISSIONS.length} sao`}>
                    {MISSIONS.map((m, k) => (
                      <span key={m.id} className={k < countPassedMissions(world, p.setId) ? '' : 'opacity-25 grayscale'}>⭐</span>
                    ))}
                  </span>
                </>
              ) : (
                <span className="block py-1.5">{p.icon} {p.name}</span>
              )}
            </button>
          ))}
        </div>
      </section>
    ))}
  </WorldPanel>
);
