import React, { useMemo, useState } from 'react';
import { Recipe, RecipeCategory, ScreenId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface RecipeListScreenProps {
  branchName: string;
  canCreateRecipe: boolean;
  recipes: Recipe[];
  returnScreen?: ScreenId;
  onToggleBookmark: (recipeId: string) => void;
  onSelectRecipe: (recipeId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

type SortKey = 'popular' | 'name-asc' | 'name-desc' | 'brew-time-asc';

const CATEGORY_NAMES: Record<RecipeCategory, string> = {
  all: 'Semua Kategori',
  signature: 'Kategori: Signature',
  'single-origin': 'Kategori: Single Origin',
  'espresso-core': 'Kategori: Espresso Core',
  'cold-signature': 'Kategori: Cold Signature',
};

const SORT_LABELS: Record<SortKey, string> = {
  popular: 'Urutkan: Terpopuler',
  'name-asc': 'Nama: A - Z',
  'name-desc': 'Nama: Z - A',
  'brew-time-asc': 'Waktu: Tercepat',
};

export const RecipeListScreen: React.FC<RecipeListScreenProps> = ({
  branchName,
  canCreateRecipe,
  recipes,
  returnScreen = 'main-menu',
  onToggleBookmark,
  onSelectRecipe,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory>('all');
  const [sortBy, setSortBy] = useState<SortKey>('popular');
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [sortModalOpen, setSortModalOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = recipes.filter((r) => {
      const matchesCat =
        selectedCategory === 'all' || r.category === selectedCategory;
      const text = `${r.name} ${r.subtitle} ${r.tags}`.toLowerCase();
      const matchesQuery = !q || text.includes(q);
      return matchesCat && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'popular') return b.popularity - a.popularity;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'brew-time-asc') return a.brewTimeSec - b.brewTimeSec;
      return 0;
    });
  }, [recipes, searchQuery, selectedCategory, sortBy]);

  const categoryCounts = useMemo(() => {
    return {
      all: recipes.length,
      signature: recipes.filter((r) => r.category === 'signature').length,
      'single-origin': recipes.filter((r) => r.category === 'single-origin')
        .length,
      'espresso-core': recipes.filter((r) => r.category === 'espresso-core')
        .length,
      'cold-signature': recipes.filter((r) => r.category === 'cold-signature')
        .length,
    };
  }, [recipes]);

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 w-full z-40 bg-[#fdf9f3]/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-5xl mx-auto h-20 px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Kembali"
              onClick={() => onNavigate(returnScreen)}
              className="w-10 h-10 rounded-full bg-[#ebe8e2]/80 hover:bg-[#e6e2dc] text-[#2b1e16] flex items-center justify-center active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_back
              </span>
            </button>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#a23e18] text-[20px]">
                  local_cafe
                </span>
                <span className="font-display text-base sm:text-lg font-bold text-[#2b1e16] tracking-tight">
                  Kopi Rasa Nusantara
                </span>
              </div>
              <span className="text-xs text-[#4e4540] font-medium">
                Cabang {branchName} · Stand Barista
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('main-menu')}
            aria-label="Profil Barista"
            className="w-9 h-9 rounded-full bg-[#110703] flex items-center justify-center text-white"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-5 pb-16 flex flex-col gap-5">
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h1 className="font-display text-2xl sm:text-[28px] font-bold text-[#2b1e16] tracking-tight">
              Daftar Resep Kopi
            </h1>
            <button
              type="button"
              onClick={() => {
                if (canCreateRecipe) {
                  onNavigate('add-recipe');
                } else {
                  setAuthNotice(
                    'Akses Terbatas: Penambahan resep baru hanya untuk otorisasi Bos.'
                  );
                  setTimeout(() => setAuthNotice(null), 2600);
                }
              }}
              className={`flex-shrink-0 h-10 px-4 rounded-full font-display text-sm font-semibold flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform whitespace-nowrap ${
                canCreateRecipe
                  ? 'bg-[#a23e18] hover:bg-[#873212] text-white'
                  : 'bg-[#ebe8e2] text-[#4e4540]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {canCreateRecipe ? 'add' : 'lock'}
              </span>
              <span>Tambah Resep</span>
            </button>
          </div>

          {authNotice && (
            <div className="rounded-2xl bg-[#ffdad6] text-[#93000a] px-4 py-2.5 text-xs font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span>{authNotice}</span>
            </div>
          )}

          {/* Search Bar */}
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#80756f]">
              <span className="material-symbols-outlined text-[22px]">
                search
              </span>
            </div>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari resep minuman, bahan, metode..."
              className="w-full h-14 pl-12 pr-24 rounded-full bg-white text-[#2b1e16] placeholder-[#80756f] text-sm sm:text-base font-medium shadow-sm outline-none transition-all duration-200 focus:bg-[#f7f3ed] border border-[#e6e2dc] focus:border-[#a23e18]/50"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1.5">
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Hapus kata kunci pencarian"
                  onClick={() => setSearchQuery('')}
                  className="w-8 h-8 rounded-full bg-[#ebe8e2] text-[#4e4540] flex items-center justify-center hover:bg-[#e6e2dc]"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    close
                  </span>
                </button>
              )}
              <button
                type="button"
                aria-label="Buka Pemetaan Kategori Resep"
                onClick={() => setFilterModalOpen(true)}
                className="w-9 h-9 rounded-full bg-[#ebe8e2] flex items-center justify-center text-[#4e4540] active:scale-95 transition-transform hover:bg-[#e6e2dc]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  tune
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Results Counter & Sort Trigger */}
        <section className="flex items-center justify-between px-1 gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-display font-bold">
            <span className="text-[#80756f] tabular-nums">
              Menampilkan {filteredAndSorted.length} dari {recipes.length} resep
            </span>
            <span className="text-[#d2c4bd]">·</span>
            <span className="text-[#a23e18]">
              {CATEGORY_NAMES[selectedCategory]}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setSortModalOpen(true)}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#f7f3ed] text-[#2b1e16] border border-[#d2c4bd]/70 shadow-sm active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
              swap_vert
            </span>
            <span className="font-display text-xs font-bold">
              {SORT_LABELS[sortBy]}
            </span>
            <span className="material-symbols-outlined text-[16px] text-[#80756f]">
              expand_more
            </span>
          </button>
        </section>

        {/* Recipe Cards Feed */}
        {filteredAndSorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-12 px-4 bg-white rounded-3xl border border-dashed border-[#d2c4bd]">
            <div className="w-16 h-16 rounded-full bg-[#ebe8e2] flex items-center justify-center text-[#a23e18] mb-3">
              <span className="material-symbols-outlined text-[32px]">
                coffee_maker
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#2b1e16] mb-1">
              Resep Tidak Ditemukan
            </h3>
            <p className="text-sm text-[#4e4540] max-w-xs mb-4">
              Tidak ada resep SOP yang cocok dengan kata kunci atau filter yang Anda pilih.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSortBy('popular');
              }}
              className="h-10 px-5 rounded-full bg-[#a23e18] text-white font-display text-sm font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">
                restart_alt
              </span>
              <span>Reset Pencarian</span>
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAndSorted.map((recipe) => (
              <article
                key={recipe.id}
                className="flex flex-col justify-between bg-white rounded-3xl p-4 shadow-sm gap-4 border border-[#e6e2dc]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#2b1e16]">
                    <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
                      {recipe.categoryIcon}
                    </span>
                    <span>{recipe.categoryLabel}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#4e4540]">
                      <span className="material-symbols-outlined text-[14px] text-[#a23e18]">
                        timer
                      </span>
                      <span>{recipe.brewTimeLabel}</span>
                    </span>
                    <button
                      type="button"
                      aria-label="Simpan resep pin"
                      onClick={() => onToggleBookmark(recipe.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-all ${
                        recipe.isBookmarked
                          ? 'bg-[#ffdbcf] text-[#a23e18]'
                          : 'bg-[#f7f3ed] text-[#4e4540]'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={
                          recipe.isBookmarked
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        bookmark
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="relative w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden bg-[#f1ede7]">
                    <SafeImage
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <h2 className="font-display text-lg font-semibold text-[#2b1e16] leading-snug">
                      {recipe.name}
                    </h2>
                    <p className="text-sm text-[#4e4540] line-clamp-2 mt-0.5">
                      {recipe.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 bg-[#f7f3ed] p-2 rounded-2xl">
                  {recipe.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex flex-col items-center justify-center text-center p-1.5 rounded-xl bg-white"
                    >
                      <span className="font-display text-[11px] font-bold text-[#80756f]">
                        {m.label}
                      </span>
                      <span className="font-display text-base font-semibold text-[#2b1e16] tabular-nums">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-end pt-0.5">
                  <button
                    type="button"
                    onClick={() => onSelectRecipe(recipe.id)}
                    className="h-10 px-5 rounded-full bg-[#2b1e16] hover:bg-[#110703] text-[#fdf9f3] font-display text-sm font-semibold flex items-center gap-1.5 active:scale-95 transition-transform shadow-sm"
                  >
                    <span>Buka Resep</span>
                    <span className="material-symbols-outlined text-[16px]">
                      menu_book
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {/* Modal Filter Kategori */}
      {filterModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#110703]/60 backdrop-blur-sm"
          onClick={() => setFilterModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-md overflow-hidden flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-[#f1ede7]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#ffdbcf] flex items-center justify-center text-[#822801]">
                  <span className="material-symbols-outlined text-[18px]">
                    tune
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#2b1e16] leading-tight">
                    Pemetaan Kategori
                  </h3>
                  <p className="text-xs text-[#80756f]">
                    Pilih kategori untuk memfilter resep
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setFilterModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#f7f3ed] text-[#4e4540] flex items-center justify-center hover:bg-[#ebe8e2]"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            <div className="overflow-y-auto p-4 flex flex-col gap-2">
              {(
                [
                  {
                    key: 'all',
                    label: 'Semua Resep',
                    desc: 'Tampilkan seluruh menu SOP',
                    icon: 'grid_view',
                    count: `${categoryCounts.all} menu`,
                  },
                  {
                    key: 'signature',
                    label: 'Signature',
                    desc: 'Es Kopi Susu Nusantara',
                    icon: 'local_fire_department',
                    count: `${categoryCounts.signature} menu`,
                  },
                  {
                    key: 'single-origin',
                    label: 'Single Origin',
                    desc: 'Manual Brew V60 (Aceh Gayo)',
                    icon: 'filter_alt',
                    count: `${categoryCounts['single-origin']} menu`,
                  },
                  {
                    key: 'espresso-core',
                    label: 'Espresso Core',
                    desc: 'Espresso Double Shot, Americano',
                    icon: 'coffee_maker',
                    count: `${categoryCounts['espresso-core']} menu`,
                  },
                  {
                    key: 'cold-signature',
                    label: 'Cold Signature',
                    desc: 'Kopi Susu Pandan Wangi',
                    icon: 'eco',
                    count: `${categoryCounts['cold-signature']} menu`,
                  },
                ] as const
              ).map((item) => {
                const isSelected = selectedCategory === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(item.key);
                      setFilterModalOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all text-left ${
                      isSelected
                        ? 'bg-[#f7f3ed] border border-[#a23e18]/30'
                        : 'bg-white hover:bg-[#f7f3ed] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? 'bg-[#2b1e16] text-white'
                            : 'bg-[#ebe8e2] text-[#a23e18]'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {item.icon}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-display text-sm font-bold text-[#2b1e16]">
                          {item.label}
                        </span>
                        <span className="text-xs text-[#4e4540]">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-display font-bold text-[#80756f]">
                        {item.count}
                      </span>
                      <span className="material-symbols-outlined text-[20px] text-[#a23e18]">
                        {isSelected ? 'check_circle' : 'chevron_right'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal Sortir */}
      {sortModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#110703]/60 backdrop-blur-sm"
          onClick={() => setSortModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-md overflow-hidden flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-[#f1ede7]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#ffdbcf] flex items-center justify-center text-[#822801]">
                  <span className="material-symbols-outlined text-[18px]">
                    swap_vert
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#2b1e16] leading-tight">
                    Urutkan Resep
                  </h3>
                  <p className="text-xs text-[#80756f]">
                    Pilih parameter pengurutan resep
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setSortModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#f7f3ed] text-[#4e4540] flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            <div className="overflow-y-auto p-4 flex flex-col gap-2">
              {(
                [
                  {
                    key: 'popular',
                    label: 'Terpopuler (Bestseller)',
                    desc: 'Prioritaskan menu terlaris barista',
                    icon: 'local_fire_department',
                  },
                  {
                    key: 'name-asc',
                    label: 'Nama (A - Z)',
                    desc: 'Urutan abjad dari A sampai Z',
                    icon: 'sort_by_alpha',
                  },
                  {
                    key: 'name-desc',
                    label: 'Nama (Z - A)',
                    desc: 'Urutan abjad terbalik Z sampai A',
                    icon: 'sort_by_alpha',
                  },
                  {
                    key: 'brew-time-asc',
                    label: 'Waktu Seduh Tercepat',
                    desc: 'Prioritaskan resep cepat saji',
                    icon: 'timer',
                  },
                ] as const
              ).map((opt) => {
                const isSelected = sortBy === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.key);
                      setSortModalOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all text-left ${
                      isSelected
                        ? 'bg-[#f7f3ed] border border-[#a23e18]/30'
                        : 'bg-white hover:bg-[#f7f3ed] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? 'bg-[#ffdbcf] text-[#822801]'
                            : 'bg-[#ebe8e2] text-[#2b1e16]'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {opt.icon}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-display text-sm font-bold text-[#2b1e16]">
                          {opt.label}
                        </span>
                        <span className="text-xs text-[#4e4540]">
                          {opt.desc}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isSelected ? 'text-[#a23e18]' : 'text-[#d2c4bd]'
                      }`}
                    >
                      {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
