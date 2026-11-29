import React, { useState, useEffect } from 'react';
import { sound } from '../services/soundService';
import { ItemIcon } from './ItemIcon';
import { X, Check, RotateCcw } from 'lucide-react';

export type QuizMissionId = 'umjib' | 'quern' | 'pottery';

interface ShardMissionModalProps {
  missionId: QuizMissionId;
  onComplete: (shardNumber: 1 | 2 | 4) => void;
  onClose: () => void;
}

type PotteryId = 'gongryeol' | 'plain' | 'jeomtoda' | 'pedestal';

const POTTERY_ITEMS: { id: PotteryId; label: string }[] = [
  { id: 'gongryeol', label: '공렬토기' },
  { id: 'plain', label: '민무늬 토기' },
  { id: 'jeomtoda', label: '점토대토기' },
  { id: 'pedestal', label: '굽다리접시' },
];

const SHUFFLED_TAGS: { id: PotteryId; label: string }[] = [
  { id: 'jeomtoda', label: '점토대토기' },
  { id: 'gongryeol', label: '공렬토기' },
  { id: 'pedestal', label: '굽다리접시' },
  { id: 'plain', label: '민무늬 토기' },
];

const PotteryArtSvg: React.FC<{ id: PotteryId; className?: string }> = ({
  id,
  className = 'w-20 h-20',
}) => {
  switch (id) {
    case 'gongryeol':
      // 1. 공렬토기: 입술 아래 일정한 간격으로 구멍이 뚫린 토기
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path
            d="M18 16 L62 16 C64 42 54 62 48 70 L32 70 C26 62 16 42 18 16 Z"
            fill="#b55d35"
            stroke="#4d2810"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="40" cy="16" rx="22" ry="5" fill="#7d3b1c" stroke="#4d2810" strokeWidth="2.8" />
          <circle cx="24" cy="26" r="2.6" fill="#2b1206" stroke="#ffeaad" strokeWidth="0.8" />
          <circle cx="32" cy="27.5" r="2.6" fill="#2b1206" stroke="#ffeaad" strokeWidth="0.8" />
          <circle cx="40" cy="28" r="2.6" fill="#2b1206" stroke="#ffeaad" strokeWidth="0.8" />
          <circle cx="48" cy="27.5" r="2.6" fill="#2b1206" stroke="#ffeaad" strokeWidth="0.8" />
          <circle cx="56" cy="26" r="2.6" fill="#2b1206" stroke="#ffeaad" strokeWidth="0.8" />
        </svg>
      );
    case 'plain':
      // 2. 민무늬 토기: 무늬 없이 매끈하고 납작한 바닥에 목이 있는 토기
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path
            d="M25 14 L55 14 L52 24 C61 32 60 52 48 68 L32 68 C20 52 19 32 28 24 Z"
            fill="#d9874c"
            stroke="#4d2810"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="40" cy="14" rx="15" ry="4" fill="#9c5124" stroke="#4d2810" strokeWidth="2.8" />
          <path d="M29 36 Q33 48 36 58" stroke="#f0a875" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'jeomtoda':
      // 3. 점토대토기: 입술 부분에 둥글고 두꺼운 점토 띠를 붙인 토기
      return (
        <svg viewBox="0 0 80 80" className={className}>
          <path
            d="M20 22 L60 22 C62 44 54 60 47 68 L33 68 C26 60 18 44 20 22 Z"
            fill="#8c583a"
            stroke="#4d2810"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Thick rounded clay rim band (점토 띠) */}
          <rect
            x="16"
            y="14"
            width="48"
            height="10"
            rx="5"
            fill="#c78356"
            stroke="#4d2810"
            strokeWidth="3.2"
          />
          <ellipse cx="40" cy="14" rx="20" ry="3.5" fill="#633820" stroke="#4d2810" strokeWidth="2.2" />
        </svg>
      );
    case 'pedestal':
      // 4. 굽다리접시: 한자 두(豆)처럼 높은 굽다리 위에 접시가 있는 토기
      return (
        <svg viewBox="0 0 80 80" className={className}>
          {/* Tall flared pedestal foot */}
          <path
            d="M34 38 L46 38 L52 65 L58 70 L22 70 L28 65 Z"
            fill="#a66843"
            stroke="#4d2810"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Shallow bowl dish on top */}
          <path
            d="M12 22 L68 22 C66 34 55 40 40 40 C25 40 14 34 12 22 Z"
            fill="#c47e52"
            stroke="#4d2810"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="40" cy="22" rx="28" ry="5.5" fill="#824926" stroke="#4d2810" strokeWidth="2.8" />
        </svg>
      );
  }
};

export const ShardMissionModal: React.FC<ShardMissionModalProps> = ({
  missionId,
  onComplete,
  onClose,
}) => {
  // Mission 1 (umjib) state
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);

  // Mission 2 (quern) 10-second challenge states
  const [grindCount, setGrindCount] = useState(0);
  const [isGrindingAnim, setIsGrindingAnim] = useState(false);
  const [timeLeftMs, setTimeLeftMs] = useState(10000);
  const [quernFailed, setQuernFailed] = useState(false);

  // Mission 4 (pottery) name tag matching states
  const [matchedPotteries, setMatchedPotteries] = useState<PotteryId[]>([]);
  const [selectedTag, setSelectedTag] = useState<PotteryId | null>(null);
  const [hoveredPottery, setHoveredPottery] = useState<PotteryId | null>(null);
  const [shakingPottery, setShakingPottery] = useState<PotteryId | null>(null);

  const [solved, setSolved] = useState(false);

  const TARGET_GRINDS = 7;

  const shardNumberMap: Record<QuizMissionId, 1 | 2 | 4> = {
    umjib: 1,
    quern: 2,
    pottery: 4,
  };
  const shardNum = shardNumberMap[missionId];
  const shardItemId = `pottery_shard_${shardNum}`;

  // 10-second countdown timer for Quern grinding
  useEffect(() => {
    if (missionId !== 'quern' || solved || quernFailed) return;

    const interval = setInterval(() => {
      setTimeLeftMs(prev => {
        if (prev <= 100) {
          clearInterval(interval);
          sound.playError();
          setQuernFailed(true);
          return 0;
        }
        return prev - 100;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [missionId, solved, quernFailed]);

  const handleRetryQuern = () => {
    sound.playClick();
    setGrindCount(0);
    setTimeLeftMs(10000);
    setQuernFailed(false);
  };

  const handleChooseUmjibOption = (isCorrect: boolean, idx: number) => {
    if (solved) return;
    if (isCorrect) {
      sound.playSuccess();
      setSolved(true);
    } else {
      sound.playError();
      setWrongIdx(idx);
      setTimeout(() => setWrongIdx(null), 500);
    }
  };

  const handleGrindAcorn = () => {
    if (solved || quernFailed || isGrindingAnim) return;
    sound.playClick();
    setIsGrindingAnim(true);
    setTimeout(() => {
      setIsGrindingAnim(false);
      setGrindCount(prev => {
        const next = prev + 1;
        if (next >= TARGET_GRINDS) {
          sound.playSuccess();
          setSolved(true);
        }
        return next;
      });
    }, 150);
  };

  const handleAttachPotteryTag = (tagId: PotteryId, targetPotteryId: PotteryId) => {
    if (solved || matchedPotteries.includes(targetPotteryId)) return;

    if (tagId === targetPotteryId) {
      sound.playSuccess();
      setSelectedTag(null);
      setMatchedPotteries(prev => {
        const next = [...prev, targetPotteryId];
        if (next.length === POTTERY_ITEMS.length) {
          setTimeout(() => {
            sound.playRelicResonance();
            setSolved(true);
          }, 350);
        }
        return next;
      });
    } else {
      sound.playError();
      setShakingPottery(targetPotteryId);
      setTimeout(() => setShakingPottery(null), 450);
    }
  };

  // Larger full-viewport friendly modal widths
  const modalMaxWidth =
    missionId === 'quern' || missionId === 'pottery' ? 'max-w-4xl' : 'max-w-3xl';

  return (
    <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200 select-none">
      <div
        className={`relative w-full ${modalMaxWidth} bg-[#fffaf0] border-4 border-[#4d2810] rounded-3xl shadow-2xl p-5 sm:p-8 text-[#3d1c06]`}
      >
        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-[#fff0d1] border-2 border-[#4d2810] text-[#4d2810] hover:bg-white cursor-pointer"
          aria-label="닫기"
        >
          <X className="w-4 h-4" />
        </button>

        {solved ? (
          <div className="py-4 flex flex-col items-center text-center space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 rounded-full bg-[#fff3cc] border-[3px] border-[#4d2810] flex items-center justify-center shadow-lg animate-bounce">
              <ItemIcon itemId={shardItemId} className="w-16 h-16" />
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-black text-[#285e1a]">
                성공!
              </div>
              <div className="text-sm font-extrabold text-[#8c5228]">
                토기 조각 #{shardNum} 획득
              </div>
            </div>
            <button
              onClick={() => {
                sound.playSuccess();
                onComplete(shardNum);
              }}
              className="w-full max-w-xs py-3 rounded-2xl bg-gradient-to-b from-[#ffb732] to-[#e68a00] border-[3px] border-[#4d2810] text-[#3d1c06] font-black text-sm shadow-[0_4px_0_#4d2810] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>조각 챙기기</span>
            </button>
          </div>
        ) : (
          <>
            {/* ==================== MISSION 1: INSIDE UMJIB + PICTURE QUIZ ==================== */}
            {missionId === 'umjib' && (
              <div className="space-y-4 text-center">
                {/* Actual Inside-Umjib Vector Illustration */}
                <div className="relative w-full h-44 sm:h-52 rounded-2xl border-[3px] border-[#4d2810] overflow-hidden bg-[#f4dcb0]">
                  <svg viewBox="0 0 400 160" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                    {/* Straw ceiling */}
                    <rect x="0" y="0" width="400" height="160" fill="#e8c07d" />
                    <g stroke="#a87434" strokeWidth="2.5" opacity="0.55">
                      <line x1="20" y1="0" x2="80" y2="85" />
                      <line x1="80" y1="0" x2="130" y2="85" />
                      <line x1="150" y1="0" x2="175" y2="85" />
                      <line x1="250" y1="0" x2="225" y2="85" />
                      <line x1="320" y1="0" x2="270" y2="85" />
                      <line x1="380" y1="0" x2="320" y2="85" />
                    </g>
                    {/* Wooden beams & rectangular sunken floor (장방형 움집 내부!) */}
                    <rect x="45" y="18" width="14" height="105" fill="#7d4925" stroke="#4d2810" strokeWidth="2.5" />
                    <rect x="341" y="18" width="14" height="105" fill="#7d4925" stroke="#4d2810" strokeWidth="2.5" />
                    <rect x="40" y="16" width="320" height="12" rx="4" fill="#8c5228" stroke="#4d2810" strokeWidth="2.5" />
                    {/* Rectangular sunken floor */}
                    <polygon points="45,105 355,105 385,155 15,155" fill="#c99357" stroke="#4d2810" strokeWidth="3" />
                    {/* Central stone hearth firepit */}
                    <ellipse cx="200" cy="128" rx="34" ry="12" fill="#8c837a" stroke="#4d2810" strokeWidth="2.5" />
                    <path d="M192 126 Q200 104 208 126 Z" fill="#ff7b29" stroke="#4d2810" strokeWidth="2" />
                    <path d="M196 126 Q200 112 204 126 Z" fill="#ffdf6b" />
                    {/* Pottery jars along wall */}
                    <path d="M92 94 L112 94 C114 108 110 120 106 124 L98 124 C94 120 90 108 92 94 Z" fill="#bd693c" stroke="#4d2810" strokeWidth="2.2" />
                    <path d="M292 96 L310 96 C312 108 308 118 304 122 L298 122 C294 118 290 108 292 96 Z" fill="#cf7f4a" stroke="#4d2810" strokeWidth="2.2" />
                    {/* Straw mat */}
                    <rect x="122" y="116" width="38" height="20" rx="4" fill="#f2d591" stroke="#4d2810" strokeWidth="2" />
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-[#4d2810]">
                  고강동 청동기시대 움집 모양은?
                </h3>

                {/* Picture-Only 3 Choices (Elementary friendly, minimal text) */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <button
                    onClick={() => handleChooseUmjibOption(true, 0)}
                    className="p-3 sm:p-4 rounded-2xl bg-[#fff3d6] hover:bg-[#ffe9b3] border-[3px] border-[#4d2810] flex flex-col items-center gap-2 transition-all hover:scale-105 cursor-pointer shadow-[0_3px_0_#4d2810]"
                  >
                    <svg viewBox="0 0 80 64" className="w-20 h-16">
                      {/* Rectangular floorplan + thatched hut */}
                      <polygon points="14,34 66,34 74,56 6,56" fill="#d49a5a" stroke="#4d2810" strokeWidth="3" strokeLinejoin="round" />
                      <polygon points="18,30 40,10 62,30" fill="#e6b85c" stroke="#4d2810" strokeWidth="2.8" strokeLinejoin="round" />
                      <rect x="24" y="40" width="32" height="10" rx="2" fill="#b07538" stroke="#4d2810" strokeWidth="2" />
                    </svg>
                    <span className="text-xs sm:text-base font-black text-[#4d2810]">네모 모양</span>
                  </button>

                  <button
                    onClick={() => handleChooseUmjibOption(false, 1)}
                    className={`p-3 sm:p-4 rounded-2xl bg-[#fff3d6] hover:bg-[#ffe9b3] border-[3px] border-[#4d2810] flex flex-col items-center gap-2 transition-all hover:scale-105 cursor-pointer shadow-[0_3px_0_#4d2810] ${
                      wrongIdx === 1 ? 'animate-shake bg-red-200 border-red-600' : ''
                    }`}
                  >
                    <svg viewBox="0 0 80 64" className="w-20 h-16">
                      <ellipse cx="40" cy="45" rx="28" ry="12" fill="#d49a5a" stroke="#4d2810" strokeWidth="3" />
                      <path d="M20 34 Q40 8 60 34 Z" fill="#e6b85c" stroke="#4d2810" strokeWidth="2.8" strokeLinejoin="round" />
                    </svg>
                    <span className="text-xs sm:text-base font-black text-[#4d2810]">동그란 모양</span>
                  </button>

                  <button
                    onClick={() => handleChooseUmjibOption(false, 2)}
                    className={`p-3 sm:p-4 rounded-2xl bg-[#fff3d6] hover:bg-[#ffe9b3] border-[3px] border-[#4d2810] flex flex-col items-center gap-2 transition-all hover:scale-105 cursor-pointer shadow-[0_3px_0_#4d2810] ${
                      wrongIdx === 2 ? 'animate-shake bg-red-200 border-red-600' : ''
                    }`}
                  >
                    <svg viewBox="0 0 80 64" className="w-20 h-16">
                      <polygon
                        points="40,8 48,25 66,27 52,39 56,57 40,48 24,57 28,39 14,27 32,25"
                        fill="#ffca58"
                        stroke="#4d2810"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-xs sm:text-base font-black text-[#4d2810]">별 모양</span>
                  </button>
                </div>
              </div>
            )}

            {/* ==================== MISSION 2: BIGGER 10-SECOND ACORN GRINDING ==================== */}
            {missionId === 'quern' && (
              <div className="space-y-3 text-center">
                <div className="flex items-center justify-between pr-8">
                  <h3 className="text-lg sm:text-2xl font-black text-[#4d2810]">
                    10초 안에 도토리를 가세요!
                  </h3>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full border-2 border-[#4d2810] font-mono text-sm sm:text-base font-black tabular-nums ${
                        timeLeftMs <= 3000 ? 'bg-[#ffd6d6] text-[#a82424] animate-pulse' : 'bg-[#ffca58] text-[#4d2810]'
                      }`}
                    >
                      {(timeLeftMs / 1000).toFixed(1)}초
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#e6f1f8] border-2 border-[#4d2810] text-[#4d2810] font-mono text-xs sm:text-sm font-black">
                      {grindCount}/{TARGET_GRINDS}
                    </span>
                  </div>
                </div>

                {/* 10s Progress Bar */}
                <div className="w-full h-3.5 rounded-full bg-[#efe6d2] border-2 border-[#4d2810] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-100 ${
                      timeLeftMs <= 3000 ? 'bg-[#ef4444]' : 'bg-[#4ea854]'
                    }`}
                    style={{ width: `${(timeLeftMs / 10000) * 100}%` }}
                  />
                </div>

                <div className="relative w-full h-72 sm:h-80 rounded-2xl bg-[#eef7e1] border-[3px] border-[#4d2810] overflow-hidden shadow-inner">
                  {quernFailed ? (
                    <div className="absolute inset-0 z-20 bg-[#fffaf0]/95 flex flex-col items-center justify-center gap-3 p-4 animate-in zoom-in-95">
                      <div className="text-3xl font-black text-[#c92a2a]">실패!</div>
                      <button
                        type="button"
                        onClick={handleRetryQuern}
                        className="px-6 py-2.5 rounded-2xl bg-[#ffca58] hover:bg-[#ffd67a] border-[3px] border-[#4d2810] text-[#4d2810] font-black text-sm shadow-[0_4px_0_#4d2810] flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>다시 도전!</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleGrindAcorn}
                      className="w-full h-full flex flex-col items-center justify-center hover:bg-[#e3f2cf] cursor-pointer group"
                    >
                      <svg viewBox="0 0 280 175" className="w-full max-w-[400px] h-52 sm:h-60">
                        <ellipse cx="140" cy="128" rx="112" ry="30" fill="#c7bfb5" stroke="#4d2810" strokeWidth="4" />
                        <ellipse cx="140" cy="118" rx="94" ry="22" fill="#dfd8cf" />
                        {grindCount > 0 && (
                          <ellipse
                            cx="140"
                            cy="118"
                            rx={18 + grindCount * 10}
                            ry={6 + grindCount * 2}
                            fill="#e6b86a"
                          />
                        )}
                        {grindCount < 2 && <text x="90" y="120" fontSize="26">🌰</text>}
                        {grindCount < 4 && <text x="132" y="124" fontSize="26">🌰</text>}
                        {grindCount < 6 && <text x="174" y="119" fontSize="26">🌰</text>}
                        <g
                          style={{
                            transform: `translateX(${isGrindingAnim ? 28 : -12}px)`,
                            transition: 'transform 0.14s ease-in-out',
                          }}
                        >
                          <rect
                            x="82"
                            y="70"
                            width="116"
                            height="36"
                            rx="18"
                            fill="#e6dfd5"
                            stroke="#4d2810"
                            strokeWidth="4"
                          />
                        </g>
                      </svg>
                      <span className="px-6 py-2 rounded-full bg-[#ffca58] border-2 border-[#4d2810] text-[#4d2810] font-black text-sm sm:text-base shadow group-hover:scale-105 transition-transform">
                        갈돌 빠르게 터치! ({TARGET_GRINDS - grindCount}번)
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ==================== MISSION 4: DRAG NAME TAGS ONTO 4 POTTERIES ==================== */}
            {missionId === 'pottery' && (
              <div className="space-y-5 text-center">
                <h3 className="text-lg sm:text-xl font-black text-[#4d2810]">
                  알맞은 토기 이름표를 끌어다 붙이세요!
                </h3>

                {/* 4 Potteries Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  {POTTERY_ITEMS.map(item => {
                    const isMatched = matchedPotteries.includes(item.id);
                    const isHovered = hoveredPottery === item.id;
                    const isShaking = shakingPottery === item.id;

                    return (
                      <div
                        key={item.id}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setHoveredPottery(item.id);
                        }}
                        onDragLeave={() => setHoveredPottery(null)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setHoveredPottery(null);
                          const draggedTag = e.dataTransfer.getData('text/plain') as PotteryId;
                          if (draggedTag) handleAttachPotteryTag(draggedTag, item.id);
                        }}
                        onClick={() => {
                          if (selectedTag) handleAttachPotteryTag(selectedTag, item.id);
                        }}
                        className={`rounded-2xl border-[3px] p-3 sm:p-4 flex flex-col items-center justify-between gap-2.5 transition-all ${
                          isShaking
                            ? 'animate-shake bg-[#ffd6d6] border-[#a82424]'
                            : isMatched
                            ? 'bg-[#d9f7cb] border-[#285e1a]'
                            : isHovered
                            ? 'bg-[#ffeaad] border-[#4d2810] scale-105 ring-3 ring-[#ffca58]'
                            : selectedTag
                            ? 'bg-[#fff3d6] border-[#4d2810] cursor-pointer hover:bg-[#ffeaad]'
                            : 'bg-[#fff3d6] border-[#4d2810]'
                        }`}
                      >
                        <PotteryArtSvg id={item.id} className="w-20 h-20 sm:w-28 sm:h-28 pointer-events-none" />

                        <div
                          className={`w-full py-2 px-2 rounded-xl border-2 text-xs sm:text-sm font-black text-center ${
                            isMatched
                              ? 'bg-[#fffaf0] border-[#285e1a] text-[#285e1a]'
                              : 'bg-white/70 border-dashed border-[#4d2810]/40 text-[#7d4925]'
                          }`}
                        >
                          {isMatched ? `✓ ${item.label}` : '이름표'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Draggable Name Tags */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 pt-1">
                  {SHUFFLED_TAGS.map(tag => {
                    const isUsed = matchedPotteries.includes(tag.id);
                    const isSelected = selectedTag === tag.id;
                    if (isUsed) return null;

                    return (
                      <div
                        key={tag.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', tag.id);
                          setSelectedTag(tag.id);
                        }}
                        onDragEnd={() => setHoveredPottery(null)}
                        onClick={() => {
                          sound.playClick();
                          setSelectedTag(prev => (prev === tag.id ? null : tag.id));
                        }}
                        className={`px-5 py-2.5 rounded-xl border-[3px] border-[#4d2810] font-black text-sm sm:text-base cursor-grab active:cursor-grabbing transition-all ${
                          isSelected
                            ? 'bg-[#ffca58] text-[#4d2810] scale-110 ring-3 ring-[#ffca58]/60 shadow-[0_4px_0_#4d2810]'
                            : 'bg-[#fffaf0] text-[#4d2810] hover:bg-[#ffe89c] hover:scale-105 shadow-[0_3px_0_#4d2810]'
                        }`}
                      >
                        🏷️ {tag.label}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
