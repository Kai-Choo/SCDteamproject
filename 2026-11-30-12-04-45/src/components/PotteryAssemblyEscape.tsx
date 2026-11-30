import React, { useState } from 'react';
import { sound } from '../services/soundService';
import { ItemIcon } from './ItemIcon';
import { imageUrl } from '../utils/imageAssets';
import { Sparkles, X } from 'lucide-react';

interface PotteryAssemblyEscapeProps {
  onConsumeShard: (shardId: string) => void;
  onReturnToPresent: () => void;
  onClose?: () => void;
}

const SHARDS = [
  { id: 'pottery_shard_1', num: 1, label: '구멍무늬 윗조각' },
  { id: 'pottery_shard_2', num: 2, label: '왼쪽 몸통 조각' },
  { id: 'pottery_shard_3', num: 3, label: '오른쪽 몸통 조각' },
  { id: 'pottery_shard_4', num: 4, label: '바닥 받침 조각' },
];

export const PotteryAssemblyEscape: React.FC<PotteryAssemblyEscapeProps> = ({
  onConsumeShard,
  onReturnToPresent,
  onClose,
}) => {
  const [placedShards, setPlacedShards] = useState<string[]>([]);
  const [isWarpingHome, setIsWarpingHome] = useState(false);

  const isPlaced = (id: string) => placedShards.includes(id);
  const allPlaced = placedShards.length === SHARDS.length;

  const handlePlaceShard = (shardId: string) => {
    if (isPlaced(shardId) || isWarpingHome) return;

    sound.playSuccess();
    const next = [...placedShards, shardId];
    setPlacedShards(next);
    onConsumeShard(shardId);

    if (next.length === SHARDS.length) {
      sound.playRelicResonance();
      setTimeout(() => {
        sound.playTimeWarp();
        setIsWarpingHome(true);
      }, 650);
      setTimeout(() => {
        onReturnToPresent();
      }, 2600);
    }
  };

  const handleDropOnPot = (e: React.DragEvent) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData('text/plain');
    if (draggedId && SHARDS.some(s => s.id === draggedId)) {
      handlePlaceShard(draggedId);
    } else {
      const nextRemaining = SHARDS.find(s => !isPlaced(s.id));
      if (nextRemaining) handlePlaceShard(nextRemaining.id);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[460px] flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden select-none bg-[#e8f6ff]">
      {/* Sky Altar Mountain Backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: `url('${imageUrl('cute_prehistoric_village_1795598617747.jpg')}')` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,248,224,0.88)_0%,rgba(226,243,255,0.78)_100%)] pointer-events-none" />

      {/* Decorative Gocheonsan Stone Ring Altar Base (적석환유구) */}
      <svg
        viewBox="0 0 360 120"
        className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[380px] sm:w-[480px] opacity-65 pointer-events-none"
      >
        <ellipse cx="180" cy="70" rx="150" ry="38" fill="#d8cfc2" stroke="#4d2810" strokeWidth="3" strokeDasharray="16 10" />
        <ellipse cx="180" cy="70" rx="100" ry="24" fill="#efe6d2" stroke="#4d2810" strokeWidth="3" />
      </svg>

      {/* Top Minimal Prompt */}
      <div className="relative z-20 w-full flex items-center justify-between">
        <div className="w-8" />
        <div className="px-5 py-2 rounded-2xl bg-[#fffaf0] border-[3px] border-[#4d2810] text-[#4d2810] text-sm sm:text-base font-extrabold shadow-[0_3px_0_#4d2810] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#d67d1b]" />
          <span>
            {allPlaced
              ? '마법의 토기 완성! 현실로 돌아갑니다...'
              : `하늘 제단 · 토기 조각 4개 합치기 (${placedShards.length}/4)`}
          </span>
        </div>
        {onClose && !allPlaced ? (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#fffaf0] border-2 border-[#4d2810] text-[#4d2810] hover:bg-[#ffeaad] cursor-pointer shadow-sm"
            title="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <div className="w-8" />
        )}
      </div>

      {/* Center Interactive 4-Piece Pottery Assembly Target */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropOnPot}
        className="relative z-20 my-auto flex flex-col items-center justify-center"
      >
        <div
          className={`relative w-60 h-64 sm:w-76 sm:h-80 flex items-center justify-center transition-all duration-700 ${
            allPlaced ? 'scale-110 drop-shadow-[0_0_30px_rgba(255,202,88,0.95)]' : ''
          }`}
        >
          {allPlaced && (
            <div className="absolute inset-0 rounded-full bg-[#ffca58]/50 blur-2xl animate-pulse pointer-events-none" />
          )}

          <svg viewBox="0 0 200 220" className="w-full h-full drop-shadow-md">
            <defs>
              <linearGradient id="potTerra" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e88b50" />
                <stop offset="55%" stopColor="#c9642b" />
                <stop offset="100%" stopColor="#9c4215" />
              </linearGradient>
            </defs>

            {/* Ghost Outline */}
            <path
              d="M45 30 L155 30 C168 85 156 155 132 195 L68 195 C44 155 32 85 45 30 Z"
              fill="rgba(255,250,240,0.65)"
              stroke="#4d2810"
              strokeOpacity="0.35"
              strokeWidth="3"
              strokeDasharray="6 5"
            />

            {/* Piece 1: Top Rim with Holes */}
            <g
              onClick={() => handlePlaceShard('pottery_shard_1')}
              className="cursor-pointer transition-all duration-300"
            >
              <path
                d="M45 30 L155 30 L158 78 L100 86 L42 78 Z"
                fill={isPlaced('pottery_shard_1') ? 'url(#potTerra)' : 'rgba(255,234,173,0.45)'}
                stroke={isPlaced('pottery_shard_1') ? '#4d2810' : 'rgba(77,40,16,0.4)'}
                strokeWidth={isPlaced('pottery_shard_1') ? '4' : '2'}
                strokeLinejoin="round"
              />
              {isPlaced('pottery_shard_1') ? (
                <>
                  <ellipse cx="100" cy="30" rx="55" ry="11" fill="#823410" stroke="#4d2810" strokeWidth="3.5" />
                  <circle cx="62" cy="52" r="3.8" fill="#4d2810" />
                  <circle cx="81" cy="54" r="3.8" fill="#4d2810" />
                  <circle cx="100" cy="55" r="3.8" fill="#4d2810" />
                  <circle cx="119" cy="54" r="3.8" fill="#4d2810" />
                  <circle cx="138" cy="52" r="3.8" fill="#4d2810" />
                </>
              ) : (
                <text x="100" y="61" textAnchor="middle" fill="#4d2810" fontSize="16" fontWeight="900" opacity="0.65">1</text>
              )}
            </g>

            {/* Piece 2: Left Body */}
            <g
              onClick={() => handlePlaceShard('pottery_shard_2')}
              className="cursor-pointer transition-all duration-300"
            >
              <path
                d="M42 78 L100 86 L100 148 L48 144 C39 120 38 98 42 78 Z"
                fill={isPlaced('pottery_shard_2') ? 'url(#potTerra)' : 'rgba(255,234,173,0.45)'}
                stroke={isPlaced('pottery_shard_2') ? '#4d2810' : 'rgba(77,40,16,0.4)'}
                strokeWidth={isPlaced('pottery_shard_2') ? '4' : '2'}
                strokeLinejoin="round"
              />
              {!isPlaced('pottery_shard_2') && (
                <text x="70" y="120" textAnchor="middle" fill="#4d2810" fontSize="16" fontWeight="900" opacity="0.65">2</text>
              )}
            </g>

            {/* Piece 3: Right Body */}
            <g
              onClick={() => handlePlaceShard('pottery_shard_3')}
              className="cursor-pointer transition-all duration-300"
            >
              <path
                d="M100 86 L158 78 C162 98 161 120 152 144 L100 148 Z"
                fill={isPlaced('pottery_shard_3') ? 'url(#potTerra)' : 'rgba(255,234,173,0.45)'}
                stroke={isPlaced('pottery_shard_3') ? '#4d2810' : 'rgba(77,40,16,0.4)'}
                strokeWidth={isPlaced('pottery_shard_3') ? '4' : '2'}
                strokeLinejoin="round"
              />
              {!isPlaced('pottery_shard_3') && (
                <text x="130" y="120" textAnchor="middle" fill="#4d2810" fontSize="16" fontWeight="900" opacity="0.65">3</text>
              )}
            </g>

            {/* Piece 4: Full Base */}
            <g
              onClick={() => handlePlaceShard('pottery_shard_4')}
              className="cursor-pointer transition-all duration-300"
            >
              <path
                d="M48 144 L100 148 L152 144 C146 164 139 180 132 195 L68 195 C61 180 54 164 48 144 Z"
                fill={isPlaced('pottery_shard_4') ? 'url(#potTerra)' : 'rgba(255,234,173,0.45)'}
                stroke={isPlaced('pottery_shard_4') ? '#4d2810' : 'rgba(77,40,16,0.4)'}
                strokeWidth={isPlaced('pottery_shard_4') ? '4' : '2'}
                strokeLinejoin="round"
              />
              {!isPlaced('pottery_shard_4') && (
                <text x="100" y="176" textAnchor="middle" fill="#4d2810" fontSize="16" fontWeight="900" opacity="0.65">4</text>
              )}
            </g>
          </svg>
        </div>
      </div>

      {/* Bottom 4 Selectable / Draggable Shards Tray */}
      <div className="relative z-20 flex items-center justify-center gap-3 flex-wrap">
        {SHARDS.map(shard => {
          const placed = isPlaced(shard.id);
          return (
            <button
              key={shard.id}
              type="button"
              disabled={placed}
              draggable={!placed}
              onDragStart={(e) => e.dataTransfer.setData('text/plain', shard.id)}
              onClick={() => handlePlaceShard(shard.id)}
              className={`w-15 h-15 sm:w-16 sm:h-16 rounded-2xl border-[3px] flex flex-col items-center justify-center transition-all ${
                placed
                  ? 'opacity-25 scale-90 border-[#b8976a] bg-[#efe6d2] cursor-default'
                  : 'border-[#4d2810] bg-[#fffaf0] hover:scale-110 hover:bg-[#ffeaad] shadow-[0_4px_0_#4d2810] cursor-pointer animate-pulse'
              }`}
              title={shard.label}
            >
              <ItemIcon itemId={shard.id} className="w-9 h-9 sm:w-10 sm:h-10" />
              <span className="text-[10px] font-mono font-black text-[#4d2810] leading-none">
                #{shard.num}
              </span>
            </button>
          );
        })}
      </div>

      {/* Time Warp Portal Overlay Back to Reality */}
      {isWarpingHome && (
        <div className="absolute inset-0 z-50 bg-gradient-to-br from-[#fff9e6] via-[#ffeaad] to-[#ffd266] animate-in fade-in duration-700 flex flex-col items-center justify-center text-[#4d2810] p-6 text-center">
          <ItemIcon itemId="magic_pottery" className="w-28 h-28 animate-bounce drop-shadow-lg" />
          <p className="mt-4 text-xl sm:text-2xl font-extrabold text-[#4d2810]">
            토기 합치기 완료!
          </p>
          <p className="mt-1 text-sm font-bold text-[#7d4925]">
            고강선사유적체험관으로 돌아갑니다...
          </p>
        </div>
      )}
    </div>
  );
};
