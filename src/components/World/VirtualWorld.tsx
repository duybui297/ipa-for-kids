import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundService } from '../../services/speechService';
import { DRESS_COLORS, HAIR_COLORS, WorldLook, WorldProgress } from '../../types/world';
import { completeMission, countPassedMissions, getNextQuest, learnSound, MISSIONS } from '../../utils/worldRules';
import { BackpackPanel } from './BackpackPanel';
import { LookPanel } from './LookPanel';
import { MapPanel } from './MapPanel';
import { MissionPanel } from './MissionPanel';
import { SchoolPanel } from './SchoolPanel';
import { PrimaryButton, WorldPanel } from './WorldPanel';
import { QUEST_GROUPS, STREETS, getPlace, getSet } from './layout';
import { WorldScene } from './worldScene';

interface VirtualWorldProps {
  world: WorldProgress;
  onWorldChange: (world: WorldProgress) => void;
  onExit: () => void;
  /** Phòng luyện cặp âm có sẵn của app, mở trong "Nhà Song Sinh". */
  pairsRoom: React.ReactNode;
}

type Panel = { type: 'look' } | { type: 'map' } | { type: 'backpack' } | { type: 'place'; placeId: string } | null;

const DEFAULT_LOOK: WorldLook = { hairStyle: 'pigtails', hairColor: HAIR_COLORS[0], dressColor: DRESS_COLORS[0] };

const hudButton =
  'flex h-13 min-w-13 cursor-pointer items-center justify-center gap-2 rounded-full border-3 border-white bg-white px-3 text-2xl shadow-lg hover:bg-pink-50';

export default function VirtualWorld({ world, onWorldChange, onExit, pairsRoom }: VirtualWorldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<WorldScene | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'no3d'>('loading');
  const [panel, setPanel] = useState<Panel>(world.look ? null : { type: 'look' });
  const [nearId, setNearId] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(true);

  const look = world.look ?? DEFAULT_LOOK;
  const initialLook = useRef(look);
  const quest = useMemo(() => getNextQuest(world, QUEST_GROUPS), [world]);
  const targetId = quest.type === 'learn' ? quest.schoolId : quest.type === 'house' ? `house-${quest.setId}` : undefined;

  useEffect(() => {
    let scene: WorldScene;
    try {
      scene = new WorldScene(containerRef.current!, initialLook.current, {
        onReady: () => setStatus('ready'),
        onNearPlace: setNearId,
        onArrive: (placeId) => setPanel({ type: 'place', placeId }),
      });
    } catch (error) {
      console.error('Không khởi tạo được cảnh 3D', error);
      setStatus('no3d');
      return;
    }
    sceneRef.current = scene;
    return () => {
      sceneRef.current = null;
      scene.dispose();
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.setPlaceStatus((place) => ({
      stars: place.kind === 'house' ? countPassedMissions(world, place.setId) : undefined,
      isTarget: place.id === targetId,
    }));
  }, [world, targetId]);

  useEffect(() => {
    sceneRef.current?.setPaused(panel !== null && panel.type !== 'look');
    sceneRef.current?.setPortrait(panel?.type === 'look');
  }, [panel]);

  // Khoá cuộn trang phía sau khi đang ở trong game
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const closePanel = useCallback(() => setPanel(null), []);

  const openPlace = (placeId: string) => {
    soundService.playPop();
    setPanel({ type: 'place', placeId });
  };

  const goTo = (placeId: string) => {
    soundService.playPop();
    if (!sceneRef.current) {
      openPlace(placeId);
      return;
    }
    sceneRef.current.teleportTo(placeId);
    setPanel(null);
  };

  const changeLook = (next: WorldLook) => {
    sceneRef.current?.setLook(next);
    onWorldChange({ ...world, look: next });
  };

  const finishLook = () => {
    if (!world.look) onWorldChange({ ...world, look });
    setPanel(null);
  };

  const target = targetId ? getPlace(targetId) : undefined;
  const near = nearId ? getPlace(nearId) : undefined;
  const activePlace = panel?.type === 'place' ? getPlace(panel.placeId) : undefined;
  const activeSet = activePlace?.kind === 'house' ? getSet(activePlace.setId) : undefined;

  let questText = 'Bé đã hoàn thành cả thị trấn!';
  if (quest.type === 'learn' && target) questText = `Học âm mới ở ${target.name} (${quest.learned}/${quest.target})`;
  if (quest.type === 'house' && target?.kind === 'house') {
    questText = `Giúp nhà số ${target.number} ở ${STREETS[target.street].name} (${quest.passed}/${MISSIONS.length} sao)`;
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-sky-200 select-none">
      <div ref={containerRef} className="absolute inset-0" />

      {status === 'loading' && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-pink-100" role="status">
          <span className="text-6xl animate-cute-float">🐰</span>
          <p className="text-xl font-extrabold text-pink-900">Đang dựng thị trấn...</p>
        </div>
      )}

      {/* Thanh trên: thoát, xu, công cụ */}
      {panel?.type !== 'look' && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-2 p-3 *:pointer-events-auto">
          <button onClick={onExit} className={`${hudButton} text-base font-extrabold text-pink-900`}>
            <span aria-hidden="true">🏠</span> Thoát
          </button>
          <div className="flex gap-2">
            <div className={`${hudButton} cursor-default text-lg font-extrabold text-amber-900 hover:bg-white`}>
              <span aria-hidden="true">🪙</span> {world.coinsEarned} <span className="sr-only">xu</span>
            </div>
            <button onClick={() => setPanel({ type: 'backpack' })} aria-label="Ba lô" title="Ba lô" className={hudButton}>🎒</button>
            <button onClick={() => setPanel({ type: 'map' })} aria-label="Bản đồ" title="Bản đồ" className={hudButton}>🗺️</button>
            {status !== 'no3d' && (
              <button onClick={() => setPanel({ type: 'look' })} aria-label="Đổi trang phục" title="Đổi trang phục" className={hudButton}>👗</button>
            )}
          </div>
          <div className="mx-auto flex w-full max-w-lg items-center gap-3 rounded-full border-3 border-white bg-white py-1.5 pl-4 pr-1.5 shadow-lg">
            <p className="min-w-0 flex-1 text-sm font-bold leading-tight text-slate-800 sm:text-base">{questText}</p>
            {target && (
              <button onClick={() => goTo(target.id)} className="shrink-0 cursor-pointer rounded-full bg-pink-600 px-4 py-2 font-extrabold text-white hover:bg-pink-500">
                Tới đó
              </button>
            )}
          </div>
        </div>
      )}

      {status === 'no3d' && !panel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="max-w-sm text-lg font-bold text-slate-800">Máy này chưa mở được cảnh 3D. Bé vẫn học và làm nhiệm vụ bằng bản đồ nhé!</p>
          <PrimaryButton onClick={() => setPanel({ type: 'map' })}>Mở bản đồ</PrimaryButton>
        </div>
      )}

      {status === 'ready' && !panel && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-3 p-5 *:pointer-events-auto">
          {near ? (
            <PrimaryButton onClick={() => openPlace(near.id)} className="animate-scale-up">
              {near.icon} {near.kind === 'house' ? `Giúp nhà số ${near.number}` : `Vào ${near.name}`}
            </PrimaryButton>
          ) : (
            showHelp && (
              <button onClick={() => setShowHelp(false)} className="mr-20 cursor-pointer rounded-3xl bg-white px-5 py-2.5 font-bold text-slate-800 shadow-lg sm:mr-0">
                Chạm vào đường để đi, chạm vào nhà để ghé thăm.<span className="pointer-coarse:hidden"> Phím mũi tên cũng đi được.</span> ✕
              </button>
            )
          )}
          <button onClick={() => sceneRef.current?.jump()} aria-label="Nhảy" title="Nhảy" className={`${hudButton} absolute bottom-5 right-4 h-16 w-16`}>
            🦘
          </button>
        </div>
      )}

      {panel?.type === 'look' && status === 'ready' && <LookPanel look={look} onChange={changeLook} onDone={finishLook} />}
      {panel?.type === 'map' && <MapPanel world={world} targetId={targetId} onGo={goTo} onClose={closePanel} />}
      {panel?.type === 'backpack' && <BackpackPanel world={world} onClose={closePanel} />}
      {activePlace?.kind === 'school' && (
        <SchoolPanel
          title={activePlace.name}
          icon={activePlace.icon}
          soundIds={activePlace.soundIds}
          learned={world.learnedSounds}
          onLearn={(id) => onWorldChange(learnSound(world, id))}
          onClose={closePanel}
        />
      )}
      {activePlace?.kind === 'pairs' && (
        <WorldPanel title={activePlace.name} icon={activePlace.icon} onClose={closePanel} wide>{pairsRoom}</WorldPanel>
      )}
      {activePlace?.kind === 'shop' && (
        <WorldPanel title={activePlace.name} icon={activePlace.icon} onClose={closePanel}>
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <span className="text-7xl">🎁</span>
            <p className="text-xl font-extrabold text-pink-900">Tiệm sắp mở cửa!</p>
            <p className="text-slate-700">Bé cứ để dành xu nhé. Bé đang có <strong>{world.coinsEarned} xu</strong>.</p>
          </div>
        </WorldPanel>
      )}
      {activePlace?.kind === 'house' && activeSet && (
        <MissionPanel
          key={activePlace.id}
          set={activeSet}
          title={`Nhà số ${activePlace.number}: ${activePlace.name}`}
          souvenir={activePlace.icon}
          world={world}
          onComplete={(mission, correct) => {
            const result = completeMission(world, activeSet.id, mission, correct);
            onWorldChange(result.world);
            return result.reward;
          }}
          onClose={closePanel}
        />
      )}
    </div>
  );
}
