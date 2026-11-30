import React, { useState, useEffect } from 'react';
import { sound } from '../services/soundService';
import { InventoryItem, ClueItem } from '../types/game';
import { AmbientStageEffects } from './AmbientStageEffects';
import { ItemIcon } from './ItemIcon';
import { BoarHuntMiniGame } from './BoarHuntMiniGame';
import { ShardMissionModal, QuizMissionId } from './ShardMissionModal';
import { PotteryAssemblyEscape } from './PotteryAssemblyEscape';
import { imageUrl } from '../utils/imageAssets';
import { Check, Sparkles, ChevronRight } from 'lucide-react';

interface PrehistoricWorldEscapeProps {
  onCompleteGame: () => void;
  inventory: InventoryItem[];
  selectedItemId: string | null;
  onAddItem: (item: InventoryItem) => void;
  onRemoveItem: (itemId: string | string[]) => void;
  onAddClue: (clue: ClueItem) => void;
  onClearSelectedItem: () => void;
  onTriggerSpeech: (speech: string) => void;
  onLocationChange?: (location: PrehistoricLocation) => void;
}

export type PrehistoricLocation = 'umjib' | 'village' | 'boar_game' | 'assembly';

type EraId = 'paleolithic' | 'neolithic' | 'bronze';

interface ScatteredTool {
  id: string;
  era: EraId;
  tiltClass: string;
  offsetClass: string;
}

const ERAS: { id: EraId; label: string; bg: string; headerBg: string }[] = [
  { id: 'paleolithic', label: '구석기 시대', bg: 'bg-[#e6f1f8]', headerBg: 'bg-[#5d8aa8]' },
  { id: 'neolithic', label: '신석기 시대', bg: 'bg-[#f8eae0]', headerBg: 'bg-[#b56c47]' },
  { id: 'bronze', label: '청동기 시대', bg: 'bg-[#eaf4e2]', headerBg: 'bg-[#6b8e4e]' },
];

const SCATTERED_TOOLS: ScatteredTool[] = [
  { id: 'neo_combpot', era: 'neolithic', tiltClass: '-rotate-6', offsetClass: '-translate-y-1.5' },
  { id: 'bronze_dagger', era: 'bronze', tiltClass: 'rotate-12', offsetClass: 'translate-y-2' },
  { id: 'paleo_handaxe', era: 'paleolithic', tiltClass: '-rotate-12', offsetClass: '-translate-y-2' },
  { id: 'bronze_knife', era: 'bronze', tiltClass: 'rotate-6', offsetClass: 'translate-y-1' },
  { id: 'paleo_chopper', era: 'paleolithic', tiltClass: 'rotate-8', offsetClass: '-translate-y-1' },
  { id: 'neo_quern', era: 'neolithic', tiltClass: '-rotate-4', offsetClass: 'translate-y-2' },
];

const PrehistoricToolSvg: React.FC<{ toolId: string; className?: string }> = ({
  toolId,
  className = 'w-12 h-12',
}) => {
  switch (toolId) {
    case 'paleo_handaxe':
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M32 6 C41 16 49 30 47 44 C45 54 39 58 32 58 C25 58 19 54 17 44 C15 30 23 16 32 6 Z"
            fill="#9fa6ad"
            stroke="#4d2810"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M32 9 L25 26 L34 32 L42 23 Z" fill="#bec5cc" stroke="#4d2810" strokeWidth="2" strokeLinejoin="round" />
          <path d="M25 26 L19 42 L29 48 L34 32 Z" fill="#828991" stroke="#4d2810" strokeWidth="2" strokeLinejoin="round" />
          <path d="M34 32 L45 41 L36 54 L29 48 Z" fill="#737a82" stroke="#4d2810" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'paleo_chopper':
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M12 34 C11 22 18 14 27 16 L34 11 L43 17 L52 24 C54 36 50 51 34 53 C18 55 13 46 12 34 Z"
            fill="#b3a898"
            stroke="#4d2810"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M16 24 L27 16 L34 25 L23 30 Z" fill="#d8cfc2" stroke="#4d2810" strokeWidth="2" strokeLinejoin="round" />
          <path d="M34 11 L43 17 L48 27 L34 25 Z" fill="#8f8474" stroke="#4d2810" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 41 Q33 49 46 40" stroke="#7d7263" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'neo_combpot':
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M13 15 L51 15 C51 32 43 49 32 57 C21 49 13 32 13 15 Z"
            fill="#cf7842"
            stroke="#4d2810"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <ellipse cx="32" cy="15" rx="19" ry="5" fill="#8f451c" stroke="#4d2810" strokeWidth="3" />
          <path
            d="M16 24 L21 29 L26 24 L31 29 L36 24 L41 29 L47 24"
            fill="none"
            stroke="#4d2810"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 34 L26 42 M27 34 L34 42 M35 34 L42 42 M43 34 L38 42"
            fill="none"
            stroke="#4d2810"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M25 46 L32 52 L39 46" fill="none" stroke="#4d2810" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'neo_quern':
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M8 38 C8 30 56 30 56 38 C56 49 48 54 32 54 C16 54 8 49 8 38 Z"
            fill="#bdb4a6"
            stroke="#4d2810"
            strokeWidth="3.5"
          />
          <ellipse cx="32" cy="36" rx="20" ry="6" fill="#9c9386" />
          <rect
            x="17"
            y="22"
            width="30"
            height="13"
            rx="6.5"
            transform="rotate(-8 32 28)"
            fill="#e0d8cc"
            stroke="#4d2810"
            strokeWidth="3"
          />
          <circle cx="48" cy="20" r="5" fill="#9e5a24" stroke="#4d2810" strokeWidth="2.5" />
          <path d="M44 17 Q48 12 52 17 Z" fill="#6b3e1b" stroke="#4d2810" strokeWidth="2" />
        </svg>
      );
    case 'bronze_dagger':
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M32 6 C35 16 39 24 37 31 C41 37 40 45 34 48 L34 57 L30 57 L30 48 C24 45 23 37 27 31 C25 24 29 16 32 6 Z"
            fill="#ffd059"
            stroke="#4d2810"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line x1="32" y1="10" x2="32" y2="46" stroke="#b87414" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="25" y="48" width="14" height="4" rx="2" fill="#8c5228" stroke="#4d2810" strokeWidth="2" />
          <path d="M44 14 L46 18 L50 20 L46 22 L44 26 L42 22 L38 20 L42 18 Z" fill="#fff7cc" />
        </svg>
      );
    case 'bronze_knife':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className}>
          <path
            d="M9 28 C16 20 48 20 55 28 C54 44 43 52 32 52 C21 52 10 44 9 28 Z"
            fill="#9b8d79"
            stroke="#4d2810"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M14 40 C22 48 42 48 50 40" stroke="#dfd6c7" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="33" r="3.5" fill="#fffaf0" stroke="#4d2810" strokeWidth="2.2" />
          <circle cx="38" cy="33" r="3.5" fill="#fffaf0" stroke="#4d2810" strokeWidth="2.2" />
          <path d="M26 31 Q32 22 38 31" stroke="#b86b35" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
};

const SHARD_META: Record<number, { title: string; clueTitle: string; clueContent: string; speech: string }> = {
  1: {
    title: '토기조각1',
    clueTitle: '고강동 장방형 움집',
    clueContent: '부천 고강동 청동기시대 사람들은 네모 모양(장방형) 움집을 짓고 살았어요.',
    speech: '아~! 움집은 이렇게 네모 모양으로 땅을 얕게 파서 구성되어 있었구나!',
  },
  2: {
    title: '토기조각2',
    clueTitle: '갈판과 갈돌',
    clueContent: '갈판과 갈돌로 도토리를 갈아 가루로 만들었어요.',
    speech: '갈판과 갈돌로 도토리를 직접 가니까 정말 재밌고 신기하다!',
  },
  3: {
    title: '토기조각3',
    clueTitle: '청동기 화살촉 사냥',
    clueContent: '슴베 있는/없는 돌화살촉을 활에 끼워 사냥을 했어요.',
    speech: '내가 고른 화살촉으로 멧돼지를 잡으니 정말 멋지다!',
  },
  4: {
    title: '토기조각4',
    clueTitle: '청동기시대 다양한 토기',
    clueContent: '공렬토기, 민무늬 토기, 점토대토기, 굽다리접시를 사용했어요.',
    speech: '이름표를 붙여보니까 토기 모양이 머릿속에 쏙 들어왔어!',
  },
};

export const PrehistoricWorldEscape: React.FC<PrehistoricWorldEscapeProps> = ({
  onCompleteGame,
  inventory,
  onAddItem,
  onRemoveItem,
  onAddClue,
  onTriggerSpeech,
  onLocationChange,
}) => {
  const [currentLocation, setCurrentLocation] = useState<PrehistoricLocation>('umjib');

  // Umjib scattered-tool sorting puzzle states
  const [placedTools, setPlacedTools] = useState<Record<EraId, string[]>>({
    paleolithic: [],
    neolithic: [],
    bronze: [],
  });
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);
  const [hoveredEra, setHoveredEra] = useState<EraId | null>(null);
  const [shakingEra, setShakingEra] = useState<EraId | null>(null);
  const [isUnlockingDoor, setIsUnlockingDoor] = useState(false);
  const [isUmjibDoorOpen, setIsUmjibDoorOpen] = useState(false);

  // Sequential 4-Shard progression (1 -> 2 -> 3 -> 4 -> 5 Altar Assembly)
  const [collectedShards, setCollectedShards] = useState<number[]>([]);
  const [activeQuizMission, setActiveQuizMission] = useState<QuizMissionId | null>(null);
  const [quickToast, setQuickToast] = useState<string | null>(null);

  useEffect(() => {
    onLocationChange?.(currentLocation);
  }, [currentLocation, onLocationChange]);

  const showToast = (text: string) => {
    setQuickToast(text);
    setTimeout(() => {
      setQuickToast(null);
    }, 2000);
  };

  const hasItem = (id: string) => inventory.some(item => item.id === id);

  const hasShard = (num: number) =>
    collectedShards.includes(num) || hasItem(`pottery_shard_${num}`);

  const collectedCount = [1, 2, 3, 4].filter(hasShard).length;
  const allShardsCollected = collectedCount === 4;

  // Strictly sequential active step: 1 -> 2 -> 3 -> 4 -> 5
  const currentStep = !hasShard(1)
    ? 1
    : !hasShard(2)
    ? 2
    : !hasShard(3)
    ? 3
    : !hasShard(4)
    ? 4
    : 5;

  const isToolPlaced = (toolId: string) =>
    Object.values(placedTools).some(arr => arr.includes(toolId));

  // Award shard helper + character reflection dialogue
  const awardShard = (num: 1 | 2 | 3 | 4) => {
    const meta = SHARD_META[num];
    if (!collectedShards.includes(num)) {
      setCollectedShards(prev => [...prev, num]);
    }
    onAddItem({
      id: `pottery_shard_${num}`,
      name: meta.title,
      category: 'artifact',
      description: `고강동 마법의 토기 조각 (${num}/4).`,
      detailedLore: meta.clueContent,
      iconName: 'Sparkles',
      acquiredAtStage: 'STAGE_2_VILLAGE',
    });
    onAddClue({
      id: `clue_shard_${num}`,
      stageId: 'STAGE_2_VILLAGE',
      title: meta.clueTitle,
      content: meta.clueContent,
      category: '현장기록',
      icon: 'Sparkles',
      timestamp: `조각 ${num}/4`,
    });
    showToast(`✓ 토기 조각 #${num} 획득!`);
    onTriggerSpeech(meta.speech);
  };

  // ---------------- UMJIB ERA SORTING INTERACTION ----------------
  const handlePlaceToolInEra = (toolId: string, targetEra: EraId) => {
    if (isUmjibDoorOpen || isUnlockingDoor || isToolPlaced(toolId)) return;

    const tool = SCATTERED_TOOLS.find(t => t.id === toolId);
    if (!tool) return;

    if (tool.era === targetEra) {
      sound.playSuccess();
      setSelectedToolId(null);
      setPlacedTools(prev => {
        const updated = {
          ...prev,
          [targetEra]: [...prev[targetEra], toolId],
        };
        const totalPlaced =
          updated.paleolithic.length + updated.neolithic.length + updated.bronze.length;
        if (totalPlaced === SCATTERED_TOOLS.length) {
          setIsUnlockingDoor(true);
          sound.playRelicResonance();
          setTimeout(() => {
            setIsUnlockingDoor(false);
            setIsUmjibDoorOpen(true);
            showToast('철컥! 문이 열렸어요!');
          }, 550);
        }
        return updated;
      });
    } else {
      sound.playError();
      setShakingEra(targetEra);
      setTimeout(() => setShakingEra(null), 450);
      onTriggerSpeech('어라, 그 시대의 도구가 아닌 것 같아! 다른 시대로 옮겨보자!');
    }
  };

  return (
    <div className="relative w-full h-full min-h-[460px] flex-1 bg-[#f4e2c1] flex flex-col justify-between select-none overflow-hidden">
      {/* Crisp 1-Line Toast */}
      {quickToast && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-1.5 rounded-2xl bg-[#fffaf0] border-[3px] border-[#4d2810] text-[#4d2810] text-xs font-extrabold shadow-lg animate-in fade-in">
          {quickToast}
        </div>
      )}

      {/* ==================== 1. UMJIB INTERIOR (SCATTERED ERA TOOLS SORTING) ==================== */}
      {currentLocation === 'umjib' && (
        <div className="relative w-full h-full flex-1 bg-gradient-to-b from-[#f8e7c2] via-[#efd19c] to-[#d9ab6c] overflow-hidden select-none flex flex-col items-center justify-between p-4 sm:p-6">
          <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-b from-[#d8aa6e] to-[#bf8b4b] border-t-[3px] border-[#8f5c28]/40 pointer-events-none" />
          <AmbientStageEffects theme="workshop" />

          <div className="relative z-20 w-full max-w-5xl flex-1 flex items-center justify-center min-h-[240px]">
            {!isUmjibDoorOpen ? (
              <div
                className={`w-full rounded-t-[36px] rounded-b-2xl border-[4px] border-[#4d2810] bg-[#a36331] p-3 sm:p-5 shadow-[0_8px_0_rgba(77,40,16,0.28)] transition-all ${
                  isUnlockingDoor ? 'ring-4 ring-[#ffca58] scale-[1.01]' : ''
                }`}
              >
                <div className="grid grid-cols-3 gap-3 sm:gap-5">
                  {ERAS.map(era => {
                    const eraTools = placedTools[era.id];
                    const isHovered = hoveredEra === era.id;
                    const isShaking = shakingEra === era.id;
                    const isEraDone = eraTools.length === 2;

                    return (
                      <div
                        key={era.id}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHoveredEra(era.id);
                        }}
                        onDragLeave={() => setHoveredEra(null)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setHoveredEra(null);
                          const droppedId = e.dataTransfer.getData('text/plain');
                          if (droppedId) handlePlaceToolInEra(droppedId, era.id);
                        }}
                        onClick={() => {
                          if (selectedToolId) {
                            handlePlaceToolInEra(selectedToolId, era.id);
                          }
                        }}
                        className={`rounded-2xl border-[3px] border-[#4d2810] ${era.bg} p-2.5 sm:p-4 flex flex-col items-center gap-3 transition-all ${
                          isShaking ? 'animate-shake bg-[#ffd6d6]' : ''
                        } ${
                          isHovered
                            ? 'ring-4 ring-[#ffca58] scale-[1.03]'
                            : selectedToolId
                            ? 'cursor-pointer hover:ring-3 hover:ring-[#ffca58]'
                            : ''
                        }`}
                      >
                        <div
                          className={`w-full py-1.5 px-2 rounded-xl border-2 border-[#4d2810] ${era.headerBg} text-[#fffaf0] text-center font-extrabold text-xs sm:text-base tracking-tight shadow-xs flex items-center justify-center gap-1`}
                        >
                          <span>{era.label}</span>
                          {isEraDone && <Check className="w-4 h-4 text-[#c5f2b3]" strokeWidth={3.5} />}
                        </div>

                        <div className="flex items-center justify-center gap-2 sm:gap-4 py-2">
                          {[0, 1].map(slotIdx => {
                            const placedId = eraTools[slotIdx];
                            return (
                              <div
                                key={slotIdx}
                                className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl border-[2.5px] flex items-center justify-center transition-all ${
                                  placedId
                                    ? 'bg-[#fffaf0] border-[#4d2810] shadow-[0_3px_0_#4d2810] scale-105'
                                    : 'bg-white/55 border-dashed border-[#4d2810]/35'
                                }`}
                              >
                                {placedId && (
                                  <PrehistoricToolSvg
                                    toolId={placedId}
                                    className="w-11 h-11 sm:w-16 sm:h-16 animate-in zoom-in-75 duration-200"
                                  />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setCurrentLocation('village');
                }}
                className="w-full max-w-[420px] h-[260px] rounded-t-[56px] rounded-b-2xl border-[4px] border-[#4d2810] bg-gradient-to-b from-[#9be2ff] via-[#cdefff] to-[#a7df75] shadow-[0_10px_0_rgba(77,40,16,0.28)] flex flex-col items-center justify-center cursor-pointer animate-in zoom-in-95 duration-500 group"
              >
                <div className="px-6 py-3 rounded-2xl bg-[#fffaf0] border-[3px] border-[#4d2810] text-[#4d2810] font-extrabold text-lg flex items-center gap-1.5 shadow-[0_4px_0_#4d2810] group-hover:scale-105 transition-transform animate-bounce">
                  <span>밖으로 나가기</span>
                  <ChevronRight className="w-6 h-6" />
                </div>
              </button>
            )}
          </div>

          {!isUmjibDoorOpen && (
            <div className="relative z-20 w-full max-w-5xl mt-3 rounded-3xl bg-[#fff5dc]/90 border-[3px] border-[#4d2810] px-4 py-4 sm:py-5 shadow-[0_5px_0_rgba(77,40,16,0.25)]">
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 min-h-[84px]">
                {SCATTERED_TOOLS.map(tool => {
                  const placed = isToolPlaced(tool.id);
                  const isSelected = selectedToolId === tool.id;
                  if (placed) return null;

                  return (
                    <div
                      key={tool.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', tool.id);
                        setSelectedToolId(tool.id);
                      }}
                      onDragEnd={() => setHoveredEra(null)}
                      onClick={() => {
                        sound.playClick();
                        setSelectedToolId(prev => (prev === tool.id ? null : tool.id));
                      }}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-[3px] flex items-center justify-center transition-all cursor-grab active:cursor-grabbing ${tool.tiltClass} ${tool.offsetClass} ${
                        isSelected
                          ? 'bg-[#ffca58] border-[#4d2810] ring-4 ring-[#ffca58]/60 scale-112 rotate-0 shadow-[0_5px_0_#4d2810]'
                          : 'bg-[#fffaf0] border-[#4d2810] hover:bg-[#ffeaad] hover:scale-110 shadow-[0_4px_0_#4d2810]'
                      }`}
                    >
                      <PrehistoricToolSvg toolId={tool.id} className="w-12 h-12 sm:w-16 sm:h-16 pointer-events-none" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== 2. VILLAGE HUB (STRICT SEQUENTIAL 1 -> 2 -> 3 -> 4 -> 5) ==================== */}
      {currentLocation === 'village' && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-700"
            style={{ backgroundImage: `url('${imageUrl('cute_prehistoric_village_1795598617747.jpg')}')` }}
          />
          <AmbientStageEffects theme="village" />

          {/* Top Visual 4-Shard Progress Plaque */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#fffaf0]/95 border-[3px] border-[#4d2810] shadow-[0_4px_0_rgba(77,40,16,0.3)]">
            <span className="text-xs font-extrabold text-[#4d2810] mr-1">
              토기 조각
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map(num => {
                const owned = hasShard(num);
                return (
                  <div
                    key={num}
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                      owned
                        ? 'bg-[#ffe89c] border-[#4d2810] scale-105'
                        : 'bg-[#efe6d2] border-[#b8976a]'
                    }`}
                  >
                    {owned ? (
                      <ItemIcon itemId={`pottery_shard_${num}`} className="w-5 h-5" />
                    ) : (
                      <span className="text-[10px] font-mono font-extrabold text-[#7d4925]">{num}</span>
                    )}
                  </div>
                );
              })}
            </div>
            <span className="text-xs font-mono font-black text-[#c45b18] ml-1 tabular-nums">
              {collectedCount}/4
            </span>
          </div>

          {/* 5 Sequential Station Markers */}
          <div className="absolute inset-0 z-20 pointer-events-auto">
            {/* Station 1: Umjib */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                if (!hasShard(1)) setActiveQuizMission('umjib');
                else showToast('✓ #1 움집 완료!');
              }}
              style={{ left: '21%', top: '44%' }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer"
            >
              <div
                className={`w-13 h-13 rounded-full border-[3px] border-[#4d2810] flex items-center justify-center shadow-[0_4px_0_#4d2810] transition-transform group-hover:scale-110 ${
                  hasShard(1)
                    ? 'bg-[#c5f2b3] text-[#285e1a]'
                    : currentStep === 1
                    ? 'bg-[#ffca58] text-[#4d2810] animate-bounce ring-4 ring-white/80'
                    : 'bg-[#e6d5b8] text-[#7d4925]'
                }`}
              >
                {hasShard(1) ? <Check className="w-6 h-6" /> : <span className="text-2xl">🛖</span>}
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#fffaf0] border-2 border-[#4d2810] text-[11px] font-extrabold text-[#4d2810] whitespace-nowrap shadow-sm">
                1. 움집
              </span>
            </button>

            {/* Station 2: Quern Acorn Grinding (Unlocks after Step 1) */}
            <button
              type="button"
              onClick={() => {
                if (currentStep < 2) {
                  sound.playError();
                  showToast('1. 움집을 먼저 완료하세요!');
                  return;
                }
                sound.playClick();
                if (!hasShard(2)) setActiveQuizMission('quern');
                else showToast('✓ #2 도토리 갈기 완료!');
              }}
              style={{ left: '19%', top: '76%' }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer transition-opacity ${
                currentStep < 2 ? 'opacity-55' : 'opacity-100'
              }`}
            >
              <div
                className={`w-13 h-13 rounded-full border-[3px] border-[#4d2810] flex items-center justify-center shadow-[0_4px_0_#4d2810] transition-transform group-hover:scale-110 ${
                  hasShard(2)
                    ? 'bg-[#c5f2b3] text-[#285e1a]'
                    : currentStep === 2
                    ? 'bg-[#ffca58] text-[#4d2810] animate-bounce ring-4 ring-white/80'
                    : 'bg-[#d8cbb5] text-[#7d4925]'
                }`}
              >
                {hasShard(2) ? (
                  <Check className="w-6 h-6" />
                ) : currentStep < 2 ? (
                  <span className="text-xl">🔒</span>
                ) : (
                  <span className="text-2xl">🌰</span>
                )}
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#fffaf0] border-2 border-[#4d2810] text-[11px] font-extrabold text-[#4d2810] whitespace-nowrap shadow-sm">
                2. 도토리 갈기
              </span>
            </button>

            {/* Station 3: Boar Catching (Unlocks after Step 2) */}
            <button
              type="button"
              onClick={() => {
                if (currentStep < 3) {
                  sound.playError();
                  showToast('앞 단계를 먼저 완료하세요!');
                  return;
                }
                sound.playClick();
                if (!hasShard(3)) setCurrentLocation('boar_game');
                else showToast('✓ #3 돼지 잡기 완료!');
              }}
              style={{ left: '55%', top: '68%' }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer transition-opacity ${
                currentStep < 3 ? 'opacity-55' : 'opacity-100'
              }`}
            >
              <div
                className={`w-13 h-13 rounded-full border-[3px] border-[#4d2810] flex items-center justify-center shadow-[0_4px_0_#4d2810] transition-transform group-hover:scale-110 ${
                  hasShard(3)
                    ? 'bg-[#c5f2b3] text-[#285e1a]'
                    : currentStep === 3
                    ? 'bg-[#ff9f58] text-[#4d2810] animate-bounce ring-4 ring-white/80'
                    : 'bg-[#d8cbb5] text-[#7d4925]'
                }`}
              >
                {hasShard(3) ? (
                  <Check className="w-6 h-6" />
                ) : currentStep < 3 ? (
                  <span className="text-xl">🔒</span>
                ) : (
                  <span className="text-2xl">🐗</span>
                )}
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#fffaf0] border-2 border-[#4d2810] text-[11px] font-extrabold text-[#4d2810] whitespace-nowrap shadow-sm">
                3. 돼지 잡기!
              </span>
            </button>

            {/* Station 4: Pottery Name Tag Matching (Unlocks after Step 3) */}
            <button
              type="button"
              onClick={() => {
                if (currentStep < 4) {
                  sound.playError();
                  showToast('앞 단계를 먼저 완료하세요!');
                  return;
                }
                sound.playClick();
                if (!hasShard(4)) setActiveQuizMission('pottery');
                else showToast('✓ #4 토기 찾기 완료!');
              }}
              style={{ left: '84%', top: '72%' }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer transition-opacity ${
                currentStep < 4 ? 'opacity-55' : 'opacity-100'
              }`}
            >
              <div
                className={`w-13 h-13 rounded-full border-[3px] border-[#4d2810] flex items-center justify-center shadow-[0_4px_0_#4d2810] transition-transform group-hover:scale-110 ${
                  hasShard(4)
                    ? 'bg-[#c5f2b3] text-[#285e1a]'
                    : currentStep === 4
                    ? 'bg-[#ffca58] text-[#4d2810] animate-bounce ring-4 ring-white/80'
                    : 'bg-[#d8cbb5] text-[#7d4925]'
                }`}
              >
                {hasShard(4) ? (
                  <Check className="w-6 h-6" />
                ) : currentStep < 4 ? (
                  <span className="text-xl">🔒</span>
                ) : (
                  <span className="text-2xl">🏺</span>
                )}
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#fffaf0] border-2 border-[#4d2810] text-[11px] font-extrabold text-[#4d2810] whitespace-nowrap shadow-sm">
                4. 토기 찾기
              </span>
            </button>

            {/* Station 5: Gocheonsan Sky Altar (Unlocks when all 4 shards are collected -> Pottery Assembly!) */}
            <button
              type="button"
              onClick={() => {
                if (!allShardsCollected) {
                  sound.playError();
                  showToast('토기 조각 4개를 먼저 모으세요!');
                  return;
                }
                sound.playRelicResonance();
                setCurrentLocation('assembly');
              }}
              style={{ left: '72%', top: '23%' }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer transition-opacity ${
                !allShardsCollected ? 'opacity-55' : 'opacity-100'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full border-[3px] border-[#4d2810] flex items-center justify-center shadow-[0_4px_0_#4d2810] transition-transform group-hover:scale-110 ${
                  allShardsCollected
                    ? 'bg-[#ffca58] text-[#4d2810] animate-bounce ring-4 ring-white/90'
                    : 'bg-[#d8cbb5] text-[#7d4925]'
                }`}
              >
                {allShardsCollected ? <Sparkles className="w-6 h-6 text-[#d67d1b]" /> : <span className="text-xl">🔒</span>}
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#fffaf0] border-2 border-[#4d2810] text-[11px] font-extrabold text-[#4d2810] whitespace-nowrap shadow-sm">
                5. 하늘 제단
              </span>
            </button>
          </div>

          {/* Quiz / Grinding / Pottery Matching Modal (Missions 1, 2, 4) */}
          {activeQuizMission && (
            <ShardMissionModal
              missionId={activeQuizMission}
              onClose={() => setActiveQuizMission(null)}
              onComplete={(shardNum) => {
                awardShard(shardNum);
                setActiveQuizMission(null);
              }}
            />
          )}
        </>
      )}

      {/* ==================== 3. BOAR HUNT MINI-GAME (MISSION 3) ==================== */}
      {currentLocation === 'boar_game' && (
        <BoarHuntMiniGame
          onClose={() => setCurrentLocation('village')}
          onComplete={() => {
            awardShard(3);
            setCurrentLocation('village');
          }}
        />
      )}

      {/* ==================== 4. SKY ALTAR POTTERY ASSEMBLY -> RETURN TO REALITY ==================== */}
      {currentLocation === 'assembly' && (
        <PotteryAssemblyEscape
          onClose={() => setCurrentLocation('village')}
          onConsumeShard={(shardId) => onRemoveItem(shardId)}
          onReturnToPresent={() => {
            onRemoveItem([
              'pottery_shard_1',
              'pottery_shard_2',
              'pottery_shard_3',
              'pottery_shard_4',
              'pottery_shard_5',
              'relic_fragment',
            ]);
            onCompleteGame();
          }}
        />
      )}
    </div>
  );
};
