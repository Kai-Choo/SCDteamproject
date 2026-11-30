import React, { useState, useEffect, useRef, useCallback } from 'react';
import { sound } from '../services/soundService';
import { imageUrl } from '../utils/imageAssets';
import { ItemIcon } from './ItemIcon';
import { X, Check } from 'lucide-react';

type ArrowHeadType = 'tanged' | 'tangless';

interface BoarEntity {
  id: number;
  x: number;
  y: number;
  vx: number;
  facingRight: boolean;
  hopPhase: number;
}

interface FlyingArrow {
  id: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  progress: number; // 0 to 1
  hit: boolean;
}

interface BurstEffect {
  id: number;
  x: number;
  y: number;
  text: string;
  good: boolean;
}

interface BoarHuntMiniGameProps {
  onComplete: () => void;
  onClose: () => void;
}

const TARGET_BOARS = 3;
const SWEET_MIN = 55;
const SWEET_MAX = 88;

const ArrowheadSvg: React.FC<{ type: ArrowHeadType; className?: string }> = ({
  type,
  className = 'w-16 h-16',
}) => {
  if (type === 'tanged') {
    // 슴베 있는 화살촉 (유경식): 몸통 아래에 자루에 꽂히는 긴 슴베가 뚜렷한 모양
    return (
      <svg viewBox="0 0 64 64" className={className}>
        <path
          d="M32 6 L46 38 L36 38 L36 58 L28 58 L28 38 L18 38 Z"
          fill="#8c8f94"
          stroke="#4d2810"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <line x1="32" y1="8" x2="32" y2="38" stroke="#c5c9cf" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  // 슴베 없는 화살촉 (무경식): 슴베 없이 삼각형/삼각만입촉 모양
  return (
    <svg viewBox="0 0 64 64" className={className}>
      <path
        d="M32 8 L50 54 L32 45 L14 54 Z"
        fill="#a39e96"
        stroke="#4d2810"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <line x1="32" y1="11" x2="32" y2="44" stroke="#dcd6cc" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

const CuteWildBoarSvg: React.FC<{ facingRight: boolean; hop: number }> = ({ facingRight, hop }) => (
  <svg
    viewBox="0 0 100 80"
    className="w-full h-full drop-shadow-[0_4px_6px_rgba(77,40,16,0.45)]"
    style={{
      transform: `scaleX(${facingRight ? 1 : -1}) translateY(${Math.sin(hop) * 4}px)`,
    }}
  >
    <ellipse cx="50" cy="70" rx="28" ry="6" fill="rgba(77,40,16,0.28)" />
    <path d="M26 56 L22 68 M34 56 L36 68" stroke="#4d2810" strokeWidth="6" strokeLinecap="round" />
    <path d="M18 42 Q8 36 14 29 Q18 27 17 33" fill="none" stroke="#4d2810" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="48" cy="45" rx="30" ry="20" fill="#9c6644" stroke="#4d2810" strokeWidth="3.5" />
    <path d="M26 28 L34 21 L42 26 L50 19 L58 26 L66 22" fill="none" stroke="#4d2810" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M62 56 L58 68 M70 55 L75 68" stroke="#4d2810" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="82" cy="48" rx="9" ry="7" fill="#f4a29e" stroke="#4d2810" strokeWidth="3" />
    <circle cx="84" cy="46" r="1.6" fill="#4d2810" />
    <circle cx="80" cy="49" r="1.6" fill="#4d2810" />
    <path d="M77 52 Q86 54 88 43" fill="none" stroke="#fff9e6" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="64" cy="27" rx="5" ry="8" transform="rotate(-18 64 27)" fill="#9c6644" stroke="#4d2810" strokeWidth="3" />
    <ellipse cx="67" cy="47" rx="4" ry="2.2" fill="#f28482" opacity="0.8" />
    <circle cx="71" cy="39" r="3.8" fill="#4d2810" />
    <circle cx="72" cy="37.8" r="1.4" fill="#ffffff" />
  </svg>
);

export const BoarHuntMiniGame: React.FC<BoarHuntMiniGameProps> = ({
  onComplete,
  onClose,
}) => {
  const [selectedArrowhead, setSelectedArrowhead] = useState<ArrowHeadType | null>(null);
  const [caughtCount, setCaughtCount] = useState(0);
  const [boar, setBoar] = useState<BoarEntity>({
    id: 1,
    x: 24,
    y: 52,
    vx: 20,
    facingRight: true,
    hopPhase: 0,
  });

  // Stardew-style charge bar states (0..100)
  const [isCharging, setIsCharging] = useState(false);
  const [chargePower, setChargePower] = useState(0);
  const chargePowerRef = useRef(0);
  const chargeDirRef = useRef(1);

  const [flyingArrows, setFlyingArrows] = useState<FlyingArrow[]>([]);
  const [bursts, setBursts] = useState<BurstEffect[]>([]);
  const [isDone, setIsDone] = useState(false);

  const nextIdRef = useRef(10);
  const boarRef = useRef(boar);
  boarRef.current = boar;

  // Boar patrol loop + flying arrow animation
  useEffect(() => {
    if (!selectedArrowhead || isDone) return;

    let last = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      setBoar(prev => {
        let nx = prev.x + prev.vx * dt;
        let nvx = prev.vx;
        let facingRight = prev.facingRight;

        if (nx <= 16) {
          nx = 16;
          nvx = Math.abs(nvx);
          facingRight = true;
        } else if (nx >= 82) {
          nx = 82;
          nvx = -Math.abs(nvx);
          facingRight = false;
        }

        return {
          ...prev,
          x: nx,
          vx: nvx,
          facingRight,
          hopPhase: prev.hopPhase + dt * 11,
        };
      });

      setFlyingArrows(prev =>
        prev
          .map(a => ({ ...a, progress: Math.min(1, a.progress + dt * 4.2) }))
          .filter(a => a.progress < 1)
      );

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [selectedArrowhead, isDone]);

  // Stardew Valley style charging oscillation
  useEffect(() => {
    if (!isCharging || isDone) return;

    let last = performance.now();
    let raf: number;

    const chargeTick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      let next = chargePowerRef.current + chargeDirRef.current * dt * 135;
      if (next >= 100) {
        next = 100;
        chargeDirRef.current = -1;
      } else if (next <= 0) {
        next = 0;
        chargeDirRef.current = 1;
      }
      chargePowerRef.current = next;
      setChargePower(next);
      raf = requestAnimationFrame(chargeTick);
    };

    raf = requestAnimationFrame(chargeTick);
    return () => cancelAnimationFrame(raf);
  }, [isCharging, isDone]);

  const spawnBurst = (x: number, y: number, text: string, good: boolean) => {
    const id = nextIdRef.current++;
    setBursts(prev => [...prev, { id, x, y, text, good }]);
    setTimeout(() => {
      setBursts(prev => prev.filter(b => b.id !== id));
    }, 650);
  };

  const releaseShot = useCallback(() => {
    if (!isCharging || isDone) return;
    setIsCharging(false);

    const power = chargePowerRef.current;
    const isHit = power >= SWEET_MIN && power <= SWEET_MAX;
    const currentBoar = boarRef.current;
    const arrowId = nextIdRef.current++;

    const targetX = currentBoar.x;
    const targetY = isHit ? currentBoar.y : power < SWEET_MIN ? 76 : 24;

    setFlyingArrows(prev => [
      ...prev,
      {
        id: arrowId,
        startX: 50,
        startY: 88,
        targetX,
        targetY,
        progress: 0,
        hit: isHit,
      },
    ]);

    setTimeout(() => {
      if (isHit) {
        sound.playSuccess();
        spawnBurst(targetX, targetY - 6, '명중!', true);
        setCaughtCount(prev => {
          const next = prev + 1;
          if (next >= TARGET_BOARS) {
            setIsDone(true);
          } else {
            const fromLeft = Math.random() > 0.5;
            setBoar({
              id: nextIdRef.current++,
              x: fromLeft ? 18 : 80,
              y: 38 + Math.random() * 22,
              vx: fromLeft ? 20 + next * 3 : -(20 + next * 3),
              facingRight: fromLeft,
              hopPhase: 0,
            });
          }
          return next;
        });
      } else {
        sound.playError();
        spawnBurst(targetX, targetY, power < SWEET_MIN ? '약해요!' : '넘쳤어요!', false);
      }
    }, 230);

    chargePowerRef.current = 0;
    chargeDirRef.current = 1;
    setChargePower(0);
  }, [isCharging, isDone]);

  const startCharging = useCallback(() => {
    if (!selectedArrowhead || isDone || isCharging) return;
    chargePowerRef.current = 0;
    chargeDirRef.current = 1;
    setChargePower(0);
    setIsCharging(true);
  }, [selectedArrowhead, isDone, isCharging]);

  // Spacebar support for charging & shooting
  useEffect(() => {
    if (!selectedArrowhead || isDone) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        startCharging();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        releaseShot();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [selectedArrowhead, isDone, startCharging, releaseShot]);

  return (
    <div className="relative w-full h-full min-h-[460px] flex flex-col justify-between overflow-hidden select-none bg-[#d8f3dc]">
      {/* Cute 2D Storybook Forest Clearing */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${imageUrl('cute_forest_boar_bg_1795598618683.jpg')}')` }}
      />

      {/* Top HUD */}
      <div className="relative z-30 flex items-center justify-between px-4 pt-3">
        {selectedArrowhead ? (
          <div className="flex items-center gap-2 bg-[#fff8eb]/95 border-[3px] border-[#4d2810] rounded-full px-4 py-1 shadow-md">
            <div className="flex items-center gap-1">
              {Array.from({ length: TARGET_BOARS }).map((_, idx) => (
                <span
                  key={idx}
                  className={`text-lg sm:text-xl transition-transform duration-200 ${
                    idx < caughtCount ? 'scale-110 opacity-100' : 'opacity-25 grayscale'
                  }`}
                >
                  🐗
                </span>
              ))}
            </div>
            <span className="text-[#8c5228] font-mono font-black text-sm tabular-nums ml-1">
              {caughtCount}/{TARGET_BOARS}
            </span>
          </div>
        ) : (
          <div />
        )}

        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="p-2 rounded-full bg-[#fff8eb]/95 border-2 border-[#4d2810] text-[#4d2810] hover:bg-white transition-colors cursor-pointer shadow"
          title="나가기"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* ==================== PHASE 1: CHOOSE ARROWHEAD FROM PHOTO 3 ==================== */}
      {!selectedArrowhead && (
        <div className="relative z-30 flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#fffaf0]/95 border-4 border-[#4d2810] rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5 animate-in zoom-in-95">
            <h3 className="text-xl sm:text-2xl font-black text-[#4d2810]">
              사냥할 화살촉을 고르세요!
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setSelectedArrowhead('tanged');
                }}
                className="p-5 rounded-2xl bg-[#fff3d6] hover:bg-[#ffeaad] border-[3px] border-[#4d2810] flex flex-col items-center gap-3 shadow-[0_4px_0_#4d2810] hover:scale-105 transition-all cursor-pointer"
              >
                <ArrowheadSvg type="tanged" className="w-24 h-24 sm:w-28 sm:h-28" />
                <span className="text-sm sm:text-base font-black text-[#4d2810]">
                  슴베 있는 화살촉
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setSelectedArrowhead('tangless');
                }}
                className="p-5 rounded-2xl bg-[#fff3d6] hover:bg-[#ffeaad] border-[3px] border-[#4d2810] flex flex-col items-center gap-3 shadow-[0_4px_0_#4d2810] hover:scale-105 transition-all cursor-pointer"
              >
                <ArrowheadSvg type="tangless" className="w-24 h-24 sm:w-28 sm:h-28" />
                <span className="text-sm sm:text-base font-black text-[#4d2810]">
                  슴베 없는 화살촉
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PHASE 2: STARDEW-STYLE POWER BAR BOW HUNT ==================== */}
      {selectedArrowhead && (
        <div className="relative flex-1 w-full z-20">
          {!isDone && (
            <div className="absolute top-1 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="px-4 py-1 rounded-full bg-[#fff8eb]/95 border-2 border-[#4d2810] text-[#4d2810] text-xs font-black shadow whitespace-nowrap">
                초록 칸에 맞춰 활을 놓아 쏘세요!
              </div>
            </div>
          )}

          {/* Moving Boar */}
          {!isDone && (
            <div
              style={{ left: `${boar.x}%`, top: `${boar.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-24 h-20 sm:w-28 sm:h-22 pointer-events-none"
            >
              <CuteWildBoarSvg facingRight={boar.facingRight} hop={boar.hopPhase} />
              {/* Aim reticle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#ff3b30]/75 animate-spin-slow" />
              </div>
            </div>
          )}

          {/* Flying Arrows with Chosen Arrowhead */}
          {flyingArrows.map(arrow => {
            const curX = arrow.startX + (arrow.targetX - arrow.startX) * arrow.progress;
            const arcLift = Math.sin(arrow.progress * Math.PI) * 14;
            const curY = arrow.startY + (arrow.targetY - arrow.startY) * arrow.progress - arcLift;
            const angle =
              (Math.atan2(arrow.targetY - arrow.startY, arrow.targetX - arrow.startX) * 180) /
                Math.PI +
              90;

            return (
              <div
                key={arrow.id}
                style={{
                  left: `${curX}%`,
                  top: `${curY}%`,
                  transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                }}
                className="absolute z-30 pointer-events-none"
              >
                <svg viewBox="0 0 28 72" className="w-7 h-16 drop-shadow-md">
                  {/* Feather fletching */}
                  <polygon points="14,56 5,70 14,66 23,70" fill="#e63946" stroke="#4d2810" strokeWidth="2" />
                  {/* Wooden shaft */}
                  <line x1="14" y1="18" x2="14" y2="66" stroke="#8c5228" strokeWidth="4" strokeLinecap="round" />
                  {/* Chosen Arrowhead */}
                  {selectedArrowhead === 'tanged' ? (
                    <path d="M14 2 L21 20 L16 20 L16 27 L12 27 L12 20 L7 20 Z" fill="#8c8f94" stroke="#4d2810" strokeWidth="2" />
                  ) : (
                    <path d="M14 2 L22 24 L14 19 L6 24 Z" fill="#a39e96" stroke="#4d2810" strokeWidth="2" />
                  )}
                </svg>
              </div>
            );
          })}

          {/* Hit / Miss Bursts */}
          {bursts.map(burst => (
            <div
              key={burst.id}
              style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 animate-bounce"
            >
              <span
                className={`px-3 py-1 rounded-full border-2 border-[#4d2810] font-black text-xs shadow ${
                  burst.good ? 'bg-[#ffca58] text-[#4d2810]' : 'bg-[#ffd6d6] text-[#a82424]'
                }`}
              >
                {burst.text}
              </span>
            </div>
          ))}

          {/* Bottom Bow + Stardew-Style Power Gauge Bar */}
          {!isDone && (
            <div className="absolute inset-x-0 bottom-3 z-30 flex items-end justify-center gap-4 px-4">
              {/* Bow Hold-to-Shoot Button */}
              <button
                type="button"
                onPointerDown={startCharging}
                onPointerUp={releaseShot}
                onPointerLeave={() => {
                  if (isCharging) releaseShot();
                }}
                className={`px-6 py-3 rounded-2xl border-[3px] border-[#4d2810] font-black text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer select-none ${
                  isCharging
                    ? 'bg-[#ffca58] scale-95 shadow-none'
                    : 'bg-[#fffaf0] hover:bg-[#ffe89c] shadow-[0_5px_0_#4d2810]'
                } text-[#4d2810]`}
              >
                <span className="text-xl">🏹</span>
                <span>{isCharging ? '초록 칸에서 떼세요!' : '꾹 눌러서 활 쏘기'}</span>
              </button>

              {/* Vertical Stardew Valley Style Power Bar */}
              <div className="relative w-9 h-36 sm:h-40 rounded-2xl bg-[#efe6d2] border-[3px] border-[#4d2810] p-1 shadow-[0_4px_0_#4d2810] flex flex-col justify-end overflow-hidden">
                {/* Green Sweet Spot Zone (55% ~ 88%) */}
                <div
                  className="absolute inset-x-1 rounded-lg bg-[#65c466]/80 border-y-2 border-[#285e1a]"
                  style={{
                    bottom: `${SWEET_MIN}%`,
                    height: `${SWEET_MAX - SWEET_MIN}%`,
                  }}
                />
                {/* Moving Power Indicator Bar */}
                <div
                  className="relative z-10 w-full rounded-b-lg bg-gradient-to-t from-[#ff9f1c] to-[#ffca58] transition-none"
                  style={{ height: `${chargePower}%` }}
                />
                {/* Crisp Horizontal Marker Line */}
                <div
                  className="absolute inset-x-0 h-1.5 bg-[#4d2810] z-20"
                  style={{ bottom: `calc(${chargePower}% - 3px)` }}
                />
              </div>
            </div>
          )}

          {/* Victory Modal */}
          {isDone && (
            <div className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 animate-in fade-in zoom-in duration-300">
              <div className="bg-[#fffaf0] border-4 border-[#4d2810] rounded-3xl p-6 max-w-xs w-full text-center shadow-2xl space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-[#fff3cc] border-2 border-[#4d2810] flex items-center justify-center animate-bounce">
                  <ItemIcon itemId="pottery_shard_3" className="w-14 h-14" />
                </div>
                <div className="space-y-1">
                  <div className="text-[#285e1a] font-black text-xl">
                    성공!
                  </div>
                  <div className="text-[#8c5228] text-xs font-extrabold">
                    토기 조각 #3 획득
                  </div>
                </div>
                <button
                  onClick={() => {
                    sound.playSuccess();
                    onComplete();
                  }}
                  className="w-full py-3 rounded-2xl bg-gradient-to-b from-[#ffb732] to-[#e68a00] border-[3px] border-[#4d2810] text-[#3d1c06] font-black text-sm shadow-[0_4px_0_#4d2810] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>조각 챙기기</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
