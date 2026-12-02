import React, { useState } from 'react';
import { sound } from '../services/soundService';
import { ItemIcon } from './ItemIcon';
import { imageUrl } from '../utils/imageAssets';
import { Clock, Home, RotateCcw, Sparkles, Eye } from 'lucide-react';

interface EndingScreenProps {
  playTimeSeconds: number;
  cluesCount: number;
  hintsUsedCount: number;
  onRestartGame: () => void;
  onReturnToPortal?: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  playTimeSeconds,
  onRestartGame,
  onReturnToPortal,
}) => {
  const [showResultModal, setShowResultModal] = useState(false);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}분 ${s < 10 ? '0' : ''}${s}초`;
  };

  return (
    <div className="relative w-full h-full flex-1 bg-[#232830] text-[#4d2810] flex flex-col justify-between overflow-hidden select-none">
      {/* ==================== TOP HEADER STRIP ==================== */}
      <div className="relative z-30 px-4 sm:px-6 py-2 bg-gradient-to-r from-[#7d4925] via-[#94582f] to-[#7d4925] border-b-4 border-[#4d2810] flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-xl bg-[#522d14] text-[#ffca58] text-xs sm:text-sm font-black">
            부천 고강선사유적체험관
          </span>
          <span className="hidden sm:inline text-xs font-extrabold text-[#fff6dc]">
            현실 복귀 완료!
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setShowResultModal(prev => !prev);
          }}
          className="px-3.5 py-1 rounded-xl bg-[#ffca58] hover:bg-[#ffd67a] border-2 border-[#4d2810] text-[#4d2810] text-xs font-black flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{showResultModal ? '전시실 보기' : '결과 보기'}</span>
        </button>
      </div>

      {/* ==================== FULL-SCREEN EXHIBITION HALL SCENE (FAITHFUL TO PHOTO 5) ==================== */}
      <div className="relative flex-1 w-full overflow-hidden bg-[#cfd4da]">
        <svg
          viewBox="0 0 1200 650"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9aa0a8" />
              <stop offset="55%" stopColor="#adb3bb" />
              <stop offset="100%" stopColor="#8d939c" />
            </linearGradient>
            <linearGradient id="ceilingGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14171c" />
              <stop offset="100%" stopColor="#262b34" />
            </linearGradient>
            <linearGradient id="woodLight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d8ab6e" />
              <stop offset="100%" stopColor="#b98749" />
            </linearGradient>
            <linearGradient id="woodDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9b6938" />
              <stop offset="100%" stopColor="#724821" />
            </linearGradient>
            <linearGradient id="spotGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff9d6" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#fff9d6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* 1. Back & Side White Exhibition Walls */}
          <rect x="0" y="80" width="1200" height="340" fill="#f3efe6" />
          {/* Vertical wall frame mullions */}
          <g stroke="#2a2e35" strokeWidth="4">
            <line x1="185" y1="120" x2="185" y2="395" />
            <line x1="275" y1="140" x2="275" y2="395" />
            <line x1="365" y1="155" x2="365" y2="395" />
            <line x1="820" y1="150" x2="820" y2="395" />
            <line x1="895" y1="140" x2="895" y2="395" />
            <line x1="975" y1="125" x2="975" y2="395" />
            <line x1="1065" y1="105" x2="1065" y2="395" />
          </g>

          {/* Bright back hallway exit glass glow */}
          <rect x="755" y="190" width="60" height="100" fill="#d9eef7" />
          <line x1="775" y1="190" x2="775" y2="290" stroke="#7ea2b5" strokeWidth="2" />

          {/* 2. Concrete Floor with Perspective Tile Grid */}
          <polygon points="0,415 160,382 1040,382 1200,415 1200,650 0,650" fill="url(#floorGrad)" />
          <g stroke="#7c828b" strokeWidth="1.5" opacity="0.45">
            <line x1="600" y1="340" x2="0" y2="540" />
            <line x1="600" y1="340" x2="220" y2="650" />
            <line x1="600" y1="340" x2="460" y2="650" />
            <line x1="600" y1="340" x2="740" y2="650" />
            <line x1="600" y1="340" x2="980" y2="650" />
            <line x1="600" y1="340" x2="1200" y2="540" />
            <line x1="0" y1="445" x2="1200" y2="445" />
            <line x1="0" y1="515" x2="1200" y2="515" />
            <line x1="0" y1="595" x2="1200" y2="595" />
          </g>

          {/* 3. White Canopy Sails Swooping Under Ceiling */}
          {/* Left Canopy Sails */}
          <path d="M 165 110 Q 260 225 450 185 L 450 130 Z" fill="#ffffff" stroke="#cfd5dc" strokeWidth="2" />
          <path d="M 155 125 Q 255 245 450 198" fill="none" stroke="#dce1e7" strokeWidth="4" />
          <path d="M 285 125 Q 355 215 450 175 L 450 130 Z" fill="#f7f9fb" stroke="#d5dbe2" strokeWidth="2" />

          {/* Right Canopy Sails */}
          <path d="M 745 125 Q 920 225 1190 95 L 1190 55 L 745 100 Z" fill="#ffffff" stroke="#cfd5dc" strokeWidth="2" />
          <path d="M 745 140 Q 915 240 1190 115" fill="none" stroke="#dce1e7" strokeWidth="4" />
          <path d="M 800 130 Q 935 205 1090 105 L 970 90 Z" fill="#f5f7fa" stroke="#d5dbe2" strokeWidth="2" />

          {/* 4. Dark Industrial Grid Ceiling */}
          <polygon points="0,0 1200,0 1200,85 750,152 440,152 0,105" fill="url(#ceilingGrad)" />
          {/* Ceiling Mesh Perspective Lines */}
          <g stroke="#39414f" strokeWidth="1.5" opacity="0.8">
            <line x1="120" y1="0" x2="360" y2="142" />
            <line x1="280" y1="0" x2="450" y2="152" />
            <line x1="460" y1="0" x2="530" y2="152" />
            <line x1="600" y1="0" x2="600" y2="152" />
            <line x1="740" y1="0" x2="670" y2="152" />
            <line x1="920" y1="0" x2="750" y2="152" />
            <line x1="1080" y1="0" x2="860" y2="132" />
            <line x1="0" y1="35" x2="1200" y2="35" />
            <line x1="0" y1="75" x2="1200" y2="75" />
            <line x1="180" y1="115" x2="1020" y2="115" />
          </g>

          {/* AC Cassette Vents on Ceiling */}
          <g fill="#e5e7eb" stroke="#4b5563" strokeWidth="2">
            <polygon points="370,115 445,115 435,142 365,142" />
            <polygon points="755,115 845,115 860,142 765,142" />
          </g>

          {/* Round Ceiling Spotlights + Track Lamps */}
          {[220, 340, 510, 690, 860, 1045].map((cx, i) => (
            <g key={i}>
              <ellipse cx={cx} cy={52 + (i % 2) * 18} rx="18" ry="7" fill="#fffbeb" stroke="#4b5563" strokeWidth="2" />
              <polygon
                points={`${cx - 12},${58 + (i % 2) * 18} ${cx + 12},${58 + (i % 2) * 18} ${cx + 60},370 ${cx - 60},370`}
                fill="url(#spotGlow)"
              />
            </g>
          ))}

          {/* Left Glowing Green EXIT Sign */}
          <g transform="translate(185, 52) skewY(6)">
            <rect x="0" y="0" width="44" height="32" rx="4" fill="#10b981" stroke="#ecfdf5" strokeWidth="3" />
            <text x="22" y="21" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">
              🏃→
            </text>
          </g>

          {/* Right Glowing Green EXIT Sign */}
          <g transform="translate(912, 8)">
            <rect x="0" y="0" width="52" height="36" rx="4" fill="#10b981" stroke="#ecfdf5" strokeWidth="3" />
            <text x="26" y="23" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="900">
              ←🏃
            </text>
          </g>

          {/* Hanging Boat-Shaped Sign: "옛 고리울 마을로 떠나자!" */}
          <g transform="translate(905, 134)">
            <line x1="35" y1="-22" x2="35" y2="4" stroke="#4b5563" strokeWidth="2" />
            <line x1="135" y1="-22" x2="135" y2="4" stroke="#4b5563" strokeWidth="2" />
            <path d="M 0 0 L 170 0 Q 160 36 85 40 Q 10 36 0 0 Z" fill="#374151" stroke="#1f2937" strokeWidth="3" />
            <text x="85" y="24" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="900">
              옛 고리울 마을로 떠나자!
            </text>
          </g>

          {/* 5. Left Info Displays & Small Wooden Exhibit Table */}
          <g>
            {/* Cream exhibition boards on back-left wall */}
            <rect x="235" y="268" width="56" height="58" rx="3" fill="#faecd2" stroke="#8c5228" strokeWidth="3" />
            <rect x="242" y="276" width="42" height="10" fill="#d97706" opacity="0.55" />
            <rect x="242" y="292" width="42" height="24" fill="#e5c799" />

            <rect x="308" y="274" width="48" height="52" rx="3" fill="#faecd2" stroke="#8c5228" strokeWidth="3" />
            <circle cx="332" cy="296" r="10" fill="#e0a96d" />

            {/* Wooden frame display table */}
            <polygon points="248,342 350,335 358,348 256,356" fill="#d8ab6e" stroke="#4d2810" strokeWidth="2.5" />
            <line x1="256" y1="356" x2="256" y2="386" stroke="#7d4925" strokeWidth="4" />
            <line x1="348" y1="348" x2="348" y2="378" stroke="#7d4925" strokeWidth="4" />
          </g>

          {/* 6. Right Perspective Row of Wooden Artifact Chests (실제 체험 상자들) */}
          {[
            { x: 865, y: 315, scale: 0.72, emoji: '🪨' },
            { x: 902, y: 325, scale: 0.84, emoji: '🌰' },
            { x: 946, y: 336, scale: 0.98, emoji: '🏹' },
            { x: 1004, y: 350, scale: 1.15, emoji: '🏺' },
          ].map((box, idx) => (
            <g key={idx} transform={`translate(${box.x}, ${box.y}) scale(${box.scale})`}>
              {/* Base chest */}
              <rect x="0" y="18" width="42" height="32" rx="3" fill="#c79152" stroke="#4d2810" strokeWidth="2.4" />
              <rect x="4" y="50" width="6" height="10" fill="#7d4925" stroke="#4d2810" strokeWidth="1.8" />
              <rect x="32" y="50" width="6" height="10" fill="#7d4925" stroke="#4d2810" strokeWidth="1.8" />
              {/* Open angled lid */}
              <polygon points="0,18 12,-14 52,-14 42,18" fill="#ebd6b3" stroke="#4d2810" strokeWidth="2.4" />
              <text x="26" y="8" textAnchor="middle" fontSize="18">
                {box.emoji}
              </text>
            </g>
          ))}

          {/* 7. Left Foreground Cave Cliff Relief & Hunter Mural */}
          <g>
            {/* Rocky cliff face */}
            <polygon points="0,85 135,135 135,400 0,430" fill="#8b857e" stroke="#4d2810" strokeWidth="3" />
            <polygon points="0,120 95,165 75,260 0,295" fill="#a8a199" opacity="0.7" />
            <polygon points="35,230 130,245 120,365 20,385" fill="#6f6a64" opacity="0.7" />
            {/* Wooden walkway edge at base */}
            <polygon points="0,418 155,382 175,392 0,442" fill="#b8844c" stroke="#4d2810" strokeWidth="2.5" />
            {/* Cute illustrated prehistoric cliff hunter with spear */}
            <g transform="translate(22, 275)">
              <circle cx="24" cy="24" r="14" fill="#f3c6a5" stroke="#4d2810" strokeWidth="3" />
              <path d="M 10 22 Q 24 6 38 22" fill="#4a2c18" stroke="#4d2810" strokeWidth="2.5" />
              <path d="M 12 38 L 44 38 L 52 74 L 6 74 Z" fill="#8c5a38" stroke="#4d2810" strokeWidth="3" />
              {/* Wooden spear held up */}
              <line x1="-10" y1="20" x2="88" y2="-16" stroke="#6b3e1b" strokeWidth="5.5" strokeLinecap="round" />
              <polygon points="88,-16 74,-18 78,-7" fill="#cbd5e1" stroke="#4d2810" strokeWidth="2" />
            </g>
          </g>

          {/* 8. Timber Log Fences Bound with Rope (4 Sections) */}
          {[
            { x: 148, y: 222, w: 68, h: 175, logs: 5 },
            { x: 356, y: 248, w: 86, h: 145, logs: 6 },
            { x: 745, y: 235, w: 108, h: 168, logs: 7 },
            { x: 1040, y: 222, w: 120, h: 205, logs: 7 },
          ].map((fence, idx) => {
            const logW = fence.w / fence.logs;
            return (
              <g key={idx}>
                {Array.from({ length: fence.logs }).map((_, lIdx) => (
                  <rect
                    key={lIdx}
                    x={fence.x + lIdx * logW}
                    y={fence.y + ((lIdx % 2) * 3)}
                    width={logW - 1}
                    height={fence.h}
                    rx="3"
                    fill={lIdx % 2 === 0 ? '#9c6a3c' : '#85572c'}
                    stroke="#4d2810"
                    strokeWidth="2"
                  />
                ))}
                {/* Horizontal braided straw rope bindings */}
                <rect x={fence.x - 3} y={fence.y + fence.h * 0.25} width={fence.w + 6} height="8" rx="3" fill="#e5c78f" stroke="#4d2810" strokeWidth="1.8" />
                <rect x={fence.x - 3} y={fence.y + fence.h * 0.72} width={fence.w + 6} height="8" rx="3" fill="#e5c78f" stroke="#4d2810" strokeWidth="1.8" />
              </g>
            );
          })}

          {/* Far Right Silver Box */}
          <rect x="1082" y="406" width="84" height="26" rx="4" fill="#cbd5e1" stroke="#4d2810" strokeWidth="2.5" />

          {/* 9. Center Focal Exhibition Structure */}
          <g>
            {/* Large White Upper Projection Screen */}
            <rect x="458" y="130" width="280" height="145" fill="#ffffff" stroke="#d1d5db" strokeWidth="2" />
            {/* Soft golden relic glow projected subtly on the white screen */}
            <circle cx="598" cy="200" r="46" fill="#fef3c7" opacity="0.65" />
            <text x="598" y="210" textAnchor="middle" fontSize="42">
              🏺
            </text>

            {/* Dark Navy Lower Exhibition Panel: "마을의 평안을 기원하다" */}
            <rect x="458" y="275" width="280" height="120" fill="#2b384b" stroke="#1e293b" strokeWidth="2.5" />
            {/* Stratified earth layer footer inside dark panel */}
            <path d="M 458 370 Q 598 358 738 370 L 738 395 L 458 395 Z" fill="#8f5b38" />
            <path d="M 458 380 Q 598 372 738 382 L 738 395 L 458 395 Z" fill="#6b4024" />

            <text x="472" y="294" fill="#ffca58" fontSize="13.5" fontWeight="900">
              마을의 평안을 기원하다
            </text>
            {/* Small exhibit thumbnail tiles */}
            {[
              { x: 472, icon: '🪨' },
              { x: 518, icon: '🔥' },
              { x: 564, icon: '🏹' },
              { x: 610, icon: '🏺' },
              { x: 656, icon: '🌾' },
            ].map((tile, tIdx) => (
              <g key={tIdx}>
                <rect x={tile.x} y="314" width="38" height="32" rx="4" fill="#3f4f66" stroke="#94a3b8" strokeWidth="1.2" />
                <text x={tile.x + 19} y="335" textAnchor="middle" fontSize="16">
                  {tile.icon}
                </text>
              </g>
            ))}

            {/* Tall Left & Right Timber Corner Posts */}
            <rect x="440" y="118" width="24" height="282" rx="4" fill="#9c6a3c" stroke="#4d2810" strokeWidth="3" />
            <rect x="730" y="102" width="28" height="302" rx="4" fill="#9c6a3c" stroke="#4d2810" strokeWidth="3" />
          </g>

          {/* 10. Semi-Circular Grey Cobblestone Floor Inlay (적석환유구) */}
          <g>
            <path d="M 442 396 L 748 396 C 725 452 465 452 442 396 Z" fill="#64748b" stroke="#475569" strokeWidth="2.5" />
            {/* Individual cute stone blocks */}
            <ellipse cx="495" cy="408" rx="18" ry="6" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="545" cy="410" rx="22" ry="7" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="598" cy="412" rx="24" ry="7" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="652" cy="410" rx="22" ry="7" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="700" cy="407" rx="18" ry="6" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="525" cy="426" rx="20" ry="6" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="578" cy="428" rx="24" ry="6.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="635" cy="427" rx="22" ry="6" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="678" cy="422" rx="16" ry="5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          </g>

          {/* 11. Sweeping 4-Segment Curved Oak Bench in Foreground */}
          <g>
            {/* Floor shadow */}
            <path
              d="M 192 486 Q 598 588 996 492 L 972 528 Q 598 622 214 518 Z"
              fill="rgba(30,41,59,0.28)"
            />
            {/* Front curved vertical skirt */}
            <path
              d="M 196 448 Q 598 538 990 452 L 986 502 Q 598 592 204 494 Z"
              fill="url(#woodDark)"
              stroke="#4d2810"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Top sweeping plank seat */}
            <path
              d="M 272 414 Q 598 475 916 416 L 990 452 Q 598 538 196 448 Z"
              fill="url(#woodLight)"
              stroke="#4d2810"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* 4 Bench segment divider seams */}
            <line x1="425" y1="440" x2="395" y2="482" stroke="#4d2810" strokeWidth="2.5" />
            <line x1="395" y1="482" x2="395" y2="530" stroke="#4d2810" strokeWidth="2.5" />
            <line x1="598" y1="450" x2="598" y2="554" stroke="#4d2810" strokeWidth="2.5" />
            <line x1="772" y1="440" x2="800" y2="482" stroke="#4d2810" strokeWidth="2.5" />
            <line x1="800" y1="482" x2="800" y2="532" stroke="#4d2810" strokeWidth="2.5" />
          </g>
        </svg>

        {/* Cute Reconstructed Pottery Floating Badge Beside Center Bench */}
        <div className="absolute bottom-5 right-5 z-20 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#fffaf0]/95 border-[3px] border-[#4d2810] shadow-lg animate-bounce">
          <ItemIcon itemId="magic_pottery" className="w-9 h-9" />
          <span className="text-xs font-black text-[#4d2810]">마법의 토기 복원!</span>
        </div>

        {/* ==================== CONCISE RESULT CELEBRATION MODAL ==================== */}
        {showResultModal && (
          <div className="absolute inset-0 z-40 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-md rounded-3xl bg-[#fffaf0] border-[4px] border-[#4d2810] p-6 sm:p-8 text-center shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl animate-bounce">🎉</span>
                <ItemIcon itemId="magic_pottery" className="w-16 h-16 drop-shadow" />
                <span className="text-4xl animate-bounce">✨</span>
              </div>

              <div className="space-y-1">
                <h2 className="font-cute text-2xl sm:text-3xl font-black text-[#4d2810]">
                  방탈출 성공!
                </h2>
                <p className="text-xs sm:text-sm font-extrabold text-[#285e1a]">
                  고강선사유적체험관으로 무사히 돌아왔어요!
                </p>
              </div>

              <div className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#fff3d1] border-[3px] border-[#4d2810]">
                <Clock className="w-6 h-6 text-[#d67d1b]" />
                <span className="text-sm font-extrabold text-[#7d4925]">걸린 시간</span>
                <span className="text-xl sm:text-2xl font-black text-[#4d2810] font-mono tabular-nums ml-1">
                  {formatTime(playTimeSeconds)}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setShowResultModal(false);
                  }}
                  className="flex-1 py-3 rounded-2xl bg-[#efe6d2] hover:bg-[#e5d8bc] text-[#4d2810] font-extrabold text-sm flex items-center justify-center gap-1.5 border-[3px] border-[#4d2810] cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>전시실 보기</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onRestartGame();
                  }}
                  className="flex-1 py-3 rounded-2xl bg-[#ffca58] hover:bg-[#ffd67a] text-[#4d2810] font-black text-sm flex items-center justify-center gap-1.5 border-[3px] border-[#4d2810] shadow-[0_4px_0_#4d2810] active:translate-y-0.5 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>처음부터 다시하기</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================== BOTTOM STORYBOOK EXPLORER SPEECH + QUICK ACTION DOCK ==================== */}
      <div className="relative z-30 w-full bg-[#efe6d2] border-t-4 border-[#4d2810] px-4 sm:px-8 py-3 flex items-center justify-between gap-3 sm:gap-5">
        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-[3px] border-[#4d2810] bg-[#fff4d6] shadow-md shrink-0">
            <img
              src={imageUrl('cute_explorer_avatar_1795598616698.jpg')}
              alt="탐험가"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            onClick={() => {
              sound.playSuccess();
              setShowResultModal(true);
            }}
            className="flex-1 bg-[#fffdf7] border-[3px] border-[#4d2810] rounded-2xl px-4 py-3 shadow-sm cursor-pointer hover:bg-[#fff8e0] transition-colors"
          >
            <p className="text-sm sm:text-base font-black text-[#4d2810] leading-snug">
              "석기시대를 다녀오며 나도 모르게 모든 내용을 익힌 거 같아!"
            </p>
            <div className="mt-1 flex items-center gap-2 text-[11px] font-extrabold text-[#8c5228]">
              <span>⏱️ {formatTime(playTimeSeconds)}</span>
              <span>·</span>
              <span className="text-[#d67d1b] animate-pulse">눌러서 방탈출 결과 확인 ▶</span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              sound.playSuccess();
              setShowResultModal(true);
            }}
            className="px-5 py-3 rounded-2xl bg-[#ffca58] hover:bg-[#ffd67a] text-[#4d2810] font-black text-sm border-[3px] border-[#4d2810] shadow-[0_4px_0_#4d2810] active:translate-y-0.5 transition-all cursor-pointer"
          >
            🎉 결과 보기
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onRestartGame();
            }}
            className="px-4 py-3 rounded-2xl bg-[#fffaf0] hover:bg-white text-[#4d2810] font-extrabold text-sm border-[3px] border-[#4d2810] shadow-[0_4px_0_#4d2810] active:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>다시하기</span>
          </button>
          {onReturnToPortal && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onReturnToPortal();
              }}
              aria-label="메인 홈으로 돌아가기"
              title="메인 홈으로 돌아가기"
              className="w-12 h-12 aspect-square p-0 rounded-2xl bg-[#fffaf0] hover:bg-white text-[#4d2810] border-[3px] border-[#4d2810] shadow-[0_4px_0_#4d2810] active:translate-y-0.5 transition-all flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Home className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
