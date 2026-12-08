import React from 'react';
import { Recipe, ScreenId, StockItem } from '../types';
import { SafeImage } from '../components/SafeImage';

interface RecipeDetailScreenProps {
  branchName: string;
  recipe: Recipe;
  stockItems: StockItem[];
  onNavigate: (screen: ScreenId) => void;
}

export const RecipeDetailScreen: React.FC<RecipeDetailScreenProps> = ({
  branchName,
  recipe,
  stockItems,
  onNavigate,
}) => {
  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 w-full z-40 bg-[#fdf9f3]/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-4xl mx-auto h-20 px-4 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Kembali ke Daftar Resep"
              onClick={() => onNavigate('recipe-list')}
              className="w-10 h-10 rounded-full bg-[#ebe8e2] text-[#1c1c18] flex items-center justify-center shrink-0 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_back
              </span>
            </button>
            <div className="flex flex-col justify-center min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#a23e18] text-[20px]">
                  local_cafe
                </span>
                <span className="font-display text-base sm:text-lg font-bold text-[#2b1e16] tracking-tight truncate">
                  Kopi Rasa Nusantara
                </span>
              </div>
              <span className="text-xs text-[#4e4540] font-medium truncate">
                Cabang {branchName} · Stand Barista
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('main-menu')}
            className="w-9 h-9 rounded-full bg-[#110703] flex items-center justify-center shrink-0 text-white"
            aria-label="Menu Utama"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-4 pb-12 flex flex-col gap-5">
        <div className="flex items-center justify-between text-xs font-display font-semibold text-[#005312]">
          <span>Shift Siang · Bar 01</span>
          <span>Terkalibrasi · {recipe.code}</span>
        </div>

        {/* Hero Recipe Showcase */}
        <section className="rounded-3xl bg-white shadow-sm overflow-hidden flex flex-col border border-[#e6e2dc]/60">
          <div className="relative w-full h-52 sm:h-64 bg-[#ebe8e2] overflow-hidden">
            <SafeImage
              src={recipe.heroImage || recipe.image}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110703]/85 via-[#110703]/30 to-transparent" />

            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#110703] font-display text-xs font-bold shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[#a23e18] text-[15px]">
                  verified
                </span>
                <span>{recipe.code}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-[#a3f69c] text-[#002204] font-display text-xs font-bold shadow-sm">
                Terkalibrasi
              </span>
            </div>

            <div className="absolute bottom-3 left-4 right-24 flex flex-col">
              <h1 className="text-white font-display text-xl sm:text-2xl font-bold tracking-tight drop-shadow-sm">
                {recipe.name}
              </h1>
              <p className="text-[#e6e2dc] text-xs sm:text-sm drop-shadow-sm">
                {recipe.subtitle}
              </p>
            </div>

            <div className="absolute bottom-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#110703]/75 backdrop-blur-md text-white font-display text-xs font-bold shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-[#fe8357]">
                timer
              </span>
              <span>{recipe.brewTimeLabel}</span>
            </div>
          </div>
        </section>

        {/* Ingredients & Live Stock Readiness */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-base sm:text-lg font-bold text-[#1c1c18] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#a23e18] text-[20px]">
                checklist
              </span>
              <span>Daftar Bahan &amp; Takaran Per Porsi</span>
            </h2>
            <span className="font-display text-xs text-[#a23e18] font-bold">
              {recipe.ingredients.length} Bahan Utama
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {recipe.ingredients.map((ing) => {
              const linkedStock = ing.linkedStockId
                ? stockItems.find((s) => s.id === ing.linkedStockId)
                : undefined;
              const stockAvailable = linkedStock ? linkedStock.quantity > 0 : true;

              return (
                <div
                  key={ing.id}
                  className="rounded-2xl bg-white p-4 shadow-sm border border-[#e6e2dc]/60 flex items-center gap-3.5"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      stockAvailable
                        ? 'bg-[#a3f69c] text-[#002204]'
                        : 'bg-[#ffdad6] text-[#93000a]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {stockAvailable ? 'check' : 'priority_high'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#1c1c18] truncate">
                        {ing.name}
                      </span>
                      <span className="font-display text-base font-bold text-[#a23e18] shrink-0 tabular-nums">
                        {ing.amount} {ing.unit}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5 text-xs">
                      <span className="text-[#4e4540] truncate">
                        {ing.sourceNote}
                      </span>
                      <span
                        className={`font-display font-bold shrink-0 ${
                          stockAvailable ? 'text-[#005312]' : 'text-[#ba1a1a]'
                        }`}
                      >
                        {linkedStock
                          ? `Stok: ${linkedStock.quantity.toLocaleString('id-ID')} ${linkedStock.unit}`
                          : 'Siap'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Step-by-Step Brewing SOP */}
        <section className="rounded-3xl bg-white p-4 sm:p-5 shadow-sm border border-[#e6e2dc]/60 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#ebe8e2] pb-3 gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#a23e18] text-[22px]">
                coffee_maker
              </span>
              <div className="flex flex-col">
                <h2 className="font-display text-base sm:text-lg font-bold text-[#1c1c18]">
                  {recipe.steps.length} Langkah Seduh Cepat
                </h2>
                <span className="text-xs text-[#4e4540]">
                  SOP Komprehensif Barista Standar Kopi Rasa Nusantara
                </span>
              </div>
            </div>
            <span className="font-display text-xs text-[#a23e18] font-bold shrink-0">
              Target {recipe.brewTimeLabel}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {recipe.steps.map((step) => (
              <div
                key={step.id}
                className="flex flex-col gap-3 rounded-2xl bg-[#fdf9f3] p-4 border border-[#ebe8e2]"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2b1e16] text-white flex items-center justify-center font-display text-sm font-bold shrink-0 shadow-sm">
                    {step.stepNumber}
                  </div>
                  <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-display text-base text-[#110703] font-bold">
                        {step.title}
                      </span>
                      <span className="font-display text-xs text-[#005312] font-semibold">
                        {step.stageTag}
                      </span>
                    </div>
                    <p className="text-sm text-[#4e4540] mt-0.5">
                      {step.summary}
                    </p>
                  </div>
                </div>

                {step.params.length > 0 && (
                  <div className="flex flex-wrap gap-3 text-xs text-[#4e4540] pt-1">
                    {step.params.map((p) => (
                      <span key={p.label} className="font-display">
                        <strong className="text-[#110703]">{p.label}:</strong>{' '}
                        {p.value}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-2 pt-2 border-t border-[#ebe8e2]">
                  {step.subSteps.map((sub) => (
                    <div key={sub.code} className="flex items-start gap-2">
                      <span className="font-display text-xs text-[#a23e18] font-bold shrink-0 mt-0.5">
                        {sub.code}
                      </span>
                      <span className="text-sm text-[#1c1c18]">
                        <strong className="text-[#110703] font-semibold">
                          {sub.title}:
                        </strong>{' '}
                        {sub.detail}
                      </span>
                    </div>
                  ))}
                </div>

                {step.warning && (
                  <div className="rounded-xl bg-[#fe8357]/20 p-2.5 flex items-center gap-2 text-[#6f2000] text-xs font-display font-bold">
                    <span className="material-symbols-outlined text-[16px] shrink-0">
                      warning
                    </span>
                    <span>{step.warning}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {recipe.baristaNotes && (
          <section className="rounded-2xl bg-[#ffdbcf]/50 p-4 flex items-start gap-2.5 text-[#390c00]">
            <span className="material-symbols-outlined text-[20px] text-[#a23e18] shrink-0">
              lightbulb
            </span>
            <div className="text-sm">
              <strong className="font-display text-[#a23e18]">
                Catatan Barista:
              </strong>{' '}
              {recipe.baristaNotes}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
