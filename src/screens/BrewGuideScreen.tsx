import React, { useState } from 'react';
import { Recipe, ScreenId } from '../types';

interface BrewGuideScreenProps {
  recipe: Recipe;
  onFinishBrewing: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const BrewGuideScreen: React.FC<BrewGuideScreenProps> = ({
  recipe,
  onFinishBrewing,
  onNavigate,
}) => {
  const steps = recipe.steps;
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentStep = steps[currentStepIdx] || steps[0];
  const totalSteps = steps.length;

  const toggleCheck = (subCode: string) => {
    const key = `${currentStep.id}-${subCode}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleNext = () => {
    if (currentStepIdx < totalSteps - 1) {
      setCurrentStepIdx((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setConfirmModalOpen(true);
    }
  };

  const handleBack = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onNavigate('recipe-detail');
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 w-full z-40 bg-[#fdf9f3]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(43,30,22,0.04)]">
        <div className="max-w-3xl mx-auto h-20 px-4 flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="Kembali"
            onClick={() => onNavigate('recipe-detail')}
            className="min-h-[44px] px-2 rounded-full flex items-center gap-1 text-[#1c1c18] hover:bg-[#f1ede7] transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">
              arrow_back
            </span>
          </button>

          <div className="flex-1 flex flex-col items-center text-center px-2 overflow-hidden">
            <span className="font-display text-[11px] uppercase tracking-wider font-bold text-[#a23e18] truncate max-w-full">
              Kopi Rasa Nusantara
            </span>
            <h1 className="font-display text-base sm:text-lg font-bold text-[#110703] truncate max-w-full leading-tight">
              Panduan Seduh {recipe.name}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('main-menu')}
            className="w-9 h-9 rounded-full bg-[#110703] flex items-center justify-center text-white shrink-0"
            aria-label="Menu Utama"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 pt-3 pb-28 flex flex-col gap-5">
        {/* Stepper Indicator */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-[#4e4540] font-display text-xs font-bold">
            <span className="uppercase tracking-wider text-[#a23e18]">
              Langkah {currentStepIdx + 1} dari {totalSteps}
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-[#4e4540] tabular-nums">
              <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
                timer
              </span>
              <span>Est. {currentStep.durationSec} Detik</span>
            </span>
          </div>

          {/* Segmented Track */}
          <div
            className="grid gap-1.5 h-2 w-full bg-[#ebe8e2] rounded-full overflow-hidden p-0.5"
            style={{
              gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))`,
            }}
          >
            {steps.map((s, idx) => (
              <div
                key={s.id}
                className={`h-full rounded-full transition-all duration-300 ${
                  idx <= currentStepIdx ? 'bg-[#a23e18]' : 'bg-[#f1ede7]'
                }`}
              />
            ))}
          </div>

          {/* Step Switcher Pills */}
          <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
            {steps.map((s, idx) => {
              const active = idx === currentStepIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrentStepIdx(idx)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-display text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-[#2b1e16] text-white shadow-sm'
                      : 'bg-[#f1ede7] text-[#4e4540] hover:bg-[#ebe8e2]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                      active
                        ? 'bg-[#a23e18] text-white'
                        : 'bg-[#e6e2dc] text-[#4e4540]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span>{s.stageTag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Metrics Card */}
        <div className="rounded-3xl overflow-hidden bg-white shadow-sm border border-[#e6e2dc]/60">
          <div className="p-4 bg-[#f7f3ed] flex flex-wrap gap-3">
            {currentStep.params.map((p) => (
              <div
                key={p.label}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#1c1c18] font-display text-xs font-bold shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
                  tune
                </span>
                <span>
                  {p.label}: <strong>{p.value}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* SOP Checklist Section */}
        <div className="rounded-3xl bg-white p-5 shadow-sm border border-[#e6e2dc]/60 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-[#110703]">
                SOP {currentStep.title}
              </h2>
              <p className="text-xs text-[#4e4540] mt-0.5">
                Sentuh langkah di bawah untuk menandai selesai
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {currentStep.subSteps.map((sub, i) => {
              const key = `${currentStep.id}-${sub.code}`;
              const checked = !!checkedItems[key];
              return (
                <button
                  key={sub.code}
                  type="button"
                  onClick={() => toggleCheck(sub.code)}
                  className={`w-full text-left flex items-start gap-3 p-3.5 rounded-2xl transition-colors border ${
                    checked
                      ? 'bg-[#a3f69c]/25 border-[#4a994a]/40'
                      : 'bg-[#f7f3ed] border-transparent hover:bg-[#f1ede7]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      checked
                        ? 'bg-[#4a994a] text-white'
                        : 'bg-[#a23e18] text-white'
                    }`}
                  >
                    {checked ? '✓' : i + 1}
                  </span>
                  <div className="flex-1 text-sm text-[#1c1c18] leading-snug">
                    <strong className="text-[#110703]">{sub.title}:</strong>{' '}
                    {sub.detail}
                  </div>
                </button>
              );
            })}
          </div>

          {(currentStep.proTip || currentStep.warning) && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#ffdbcf]/60 text-[#390c00]">
              <span
                className="material-symbols-outlined text-[20px] text-[#a23e18] shrink-0 mt-0.5"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                lightbulb
              </span>
              <div className="text-sm leading-snug">
                <span className="font-bold text-[#a23e18]">
                  Barista Pro-Tip:
                </span>{' '}
                {currentStep.proTip || currentStep.warning}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Sticky Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#fdf9f3]/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(43,30,22,0.06)] z-40">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="h-12 px-5 rounded-full bg-[#f1ede7] text-[#4e4540] font-display text-sm font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_back
            </span>
            <span>{currentStepIdx === 0 ? 'Resep' : 'Sebelumnya'}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex-1 h-14 px-6 rounded-full bg-[#a23e18] hover:bg-[#873212] text-white font-display text-sm sm:text-base font-bold flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">
              {currentStepIdx < totalSteps - 1 ? 'arrow_forward' : 'verified'}
            </span>
            <span>
              {currentStepIdx < totalSteps - 1
                ? `Lanjut: ${steps[currentStepIdx + 1].stageTag}`
                : 'Selesai & Sajikan Pesanan'}
            </span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-[#110703]/60 backdrop-blur-sm"
          onClick={() => setConfirmModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-md flex flex-col gap-4 border border-[#d2c4bd]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-full bg-[#ffdbcf] flex items-center justify-center text-[#a23e18]">
                <span className="material-symbols-outlined text-[28px]">
                  verified
                </span>
              </div>
              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#4e4540] hover:bg-[#f1ede7]"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-xl font-bold text-[#110703] leading-snug">
                Konfirmasi Pesanan Selesai
              </h2>
              <p className="text-sm text-[#4e4540]">
                {recipe.name} telah selesai diracik sesuai standar SOP. Siap disajikan ke meja pick-up pelanggan.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#f1ede7] flex items-center justify-between text-[#1c1c18] font-display text-xs font-bold">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[#a23e18] text-[18px]">
                  checklist
                </span>
                {totalSteps}/{totalSteps} Langkah Selesai
              </span>
              <span>·</span>
              <span>{recipe.metrics[0]?.value}</span>
              <span>·</span>
              <span>{recipe.brewTimeLabel}</span>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCompleted(true);
                  setTimeout(() => {
                    setConfirmModalOpen(false);
                    setCompleted(false);
                    onFinishBrewing();
                  }, 700);
                }}
                className={`w-full h-14 rounded-full font-display text-base font-bold flex items-center justify-center gap-2 shadow-sm transition-all ${
                  completed
                    ? 'bg-[#002805] text-[#4a994a]'
                    : 'bg-[#a23e18] text-white hover:bg-[#873212]'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {completed ? 'check_circle' : 'task_alt'}
                </span>
                <span>
                  {completed
                    ? 'Pesanan Siap Disajikan!'
                    : 'Selesaikan & Siap Saji'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                className="w-full h-12 rounded-full bg-[#f1ede7] text-[#4e4540] font-display text-sm font-semibold flex items-center justify-center hover:bg-[#ebe8e2]"
              >
                Kembali Periksa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
