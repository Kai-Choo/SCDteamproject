import React from 'react';
import { X, HelpCircle, Compass, Backpack, BookOpen, Lightbulb, Save, ShieldCheck } from 'lucide-react';
import { sound } from '../services/soundService';

interface GameGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GameGuideModal: React.FC<GameGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-stone-900 border border-amber-600/70 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-stone-100 max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950/80">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-950/80 border border-amber-700/60 text-amber-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-editorial text-lg font-bold text-amber-100">게임 조작법 및 진행 안내</h2>
              <p className="text-xs text-stone-400">고강선사유적체험관 : 시간을 넘어 사라진 유물</p>
            </div>
          </div>
          <button
            onClick={() => { sound.playClick(); onClose(); }}
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
          {/* Section 1: Overview */}
          <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-2">
            <span className="font-bold text-amber-300 flex items-center gap-1.5 text-sm font-editorial">
              <Compass className="w-4 h-4 text-amber-400" />
              게임 목표
            </span>
            <p className="text-stone-300 leading-relaxed font-serif">
              플레이어는 부천 고강선사유적체험관에서 출토된 미지의 유물을 조사하던 중, 기원전 1000년 청동기시대로 타임슬립하게 됩니다. 과거 부족의 사라진 신성한 유물을 되찾아 복원하고, 시간 이동 장치를 가동하여 현재로 안전하게 귀환해야 합니다.
            </p>
          </div>

          {/* Section 2: Controls & Interactions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-1.5">
              <span className="font-bold text-amber-200 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-amber-400" />
                1. 포인트 앤 클릭 현장 탐색
              </span>
              <p className="text-stone-400 text-xs leading-relaxed">
                화면 속 반짝이는 <strong>원형 핫스팟 핀</strong>을 터치/클릭하여 유물, 단서 일지, 주변 환경을 정밀하게 조사합니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-1.5">
              <span className="font-bold text-amber-200 flex items-center gap-1.5">
                <Backpack className="w-4 h-4 text-amber-400" />
                2. 하단 퀵 인벤토리
              </span>
              <p className="text-stone-400 text-xs leading-relaxed">
                화면 하단 슬롯에 수집된 아이템이 상시 보관됩니다. 아이템을 클릭하여 상세한 역사 고증과 숨겨진 암호를 관찰하세요.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-1.5">
              <span className="font-bold text-amber-200 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-amber-400" />
                3. 단서 수첩 & 유적 백과
              </span>
              <p className="text-stone-400 text-xs leading-relaxed">
                수집한 모든 사건 기록과 부천 고강동 유적의 실제 출토 유물(마제석검, 홍도, 반달돌칼 등) 학술 정보를 열람할 수 있습니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 space-y-1.5">
              <span className="font-bold text-amber-200 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                4. 3단계 스마트 힌트
              </span>
              <p className="text-stone-400 text-xs leading-relaxed">
                퍼즐이 막힐 때는 페널티 없이 1단계(방향), 2단계(구체적 단서), 3단계(정답 공개) 힌트를 자유롭게 이용할 수 있습니다.
              </p>
            </div>
          </div>

          {/* Section 3: Autosave */}
          <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-800/50 flex items-center gap-2.5 text-xs text-amber-200">
            <Save className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>자동 저장 지원:</strong> 퍼즐을 풀거나 새로운 아이템을 획득할 때마다 브라우저에 자동 저장되어, 언제든 이어서 플레이할 수 있습니다.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-950/80 flex justify-end">
          <button
            onClick={() => { sound.playClick(); onClose(); }}
            className="px-6 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
