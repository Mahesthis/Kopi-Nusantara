import React, { useState } from 'react';
import { Recipe, RecipeCategory, ScreenId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AddRecipeScreenProps {
  existingCount: number;
  onSaveRecipe: (recipe: Recipe) => void;
  onNavigate: (screen: ScreenId) => void;
}

interface IngredientRow {
  id: string;
  name: string;
  amount: string;
  unit: string;
}

interface StepRow {
  id: string;
  stageTag: string;
  title: string;
  dose: string;
  method: string;
  target: string;
  instruction: string;
  qcTip: string;
}

const DEFAULT_IMAGES: Record<Exclude<RecipeCategory, 'all'>, string> = {
  signature:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBmjvQRqXYQdz8bOjO9teV9_ehigcmX-jRYdMFmsOiXTo84coFBANhC119V9rt09l3oEE3vUdoAJe-l4G-87aJh-1U1gLOd7xOQ8Lpg228b3Cy0Zd7OWAf9FUpa-a7RZO7BW2Rd4GAntjlPsh_XR4oe1MgTAg9dkKrCy3kXdX9c0ysNoakKdxD-J89pMQrZfvhkKIY3c7rucOiiGM45jACya6HdJQx11udfFgcdYio',
  'espresso-core':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYMbum5hV9c9jMU2uaTIuq7SZbXTbfztT0Oqcf1tAVd8VTUB9_CP6AowH7fiE52prkLM26ITSQYisG6WHBJRpqGimAynMrlHuIz5Kwv5TMuw0IgB7lEONT0Eoyh1GJ6ErkMONvx2oOgEugYbHkzBCONxThRGd-AQkDe_PSTmaXCyjUSGsqDH9mj2T-sKksW5x5ZP3GGcntKyeu7d-ht1QUfmHk5NXpk-qIl_rx90',
  'single-origin':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDHHRPFjuWI4qZmzQe4-jnIU3S1C6uWSk9KSfuzK4ZnznoA6u5HRBiO96b6pox-cH8uXXoUxXsVb4PB6KboHcj5cwAMiHkmesl99js5TW0pEIfcX_NkZW6E2xk8M-aki9yfhypemamPNBe0LlyWwaNAjyjba2y3rlLJysO6LPYD5BUePBsGvwhM_saPSnvlIYm9pWThWnye2rwyrcUuAFgM8G4wi1O7ojPFuIRGizg',
  'cold-signature':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCBAbpFeJFxfx4VoQThOTCZT7y8lzMDTwbRceH6D6INHHXu84T6StGDFe-2Qxp3i7ZBLNNYHicgYblVcBxjWdN-suC7KtJAe88gC1iuzoliMcOH55YFN_XrXWpp31Hf7G3aA1vx1UHVtX5V9oh16wd60RzCB3W7WgXLv8BN4WhhRlrIqQIUvXOQCncAjYhmqFSMrMB0YLozJsbfZp6fscvEU7Gn8uex68ZPqRwupyw',
};

const CATEGORY_OPTIONS: {
  value: Exclude<RecipeCategory, 'all'>;
  label: string;
  shortLabel: string;
  icon: string;
}[] = [
  {
    value: 'signature',
    label: 'Signature Milk Coffee (Kopi Susu)',
    shortLabel: 'Signature',
    icon: 'local_fire_department',
  },
  {
    value: 'espresso-core',
    label: 'Espresso Based',
    shortLabel: 'Espresso Core',
    icon: 'coffee_maker',
  },
  {
    value: 'single-origin',
    label: 'Manual Brew / Filter Coffee',
    shortLabel: 'Single Origin V60',
    icon: 'filter_alt',
  },
  {
    value: 'cold-signature',
    label: 'Non-Coffee & Cold Signature',
    shortLabel: 'Cold Signature',
    icon: 'eco',
  },
];

export const AddRecipeScreen: React.FC<AddRecipeScreenProps> = ({
  existingCount,
  onSaveRecipe,
  onNavigate,
}) => {
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<Exclude<RecipeCategory, 'all'>>('signature');
  const [durationMin, setDurationMin] = useState('3');
  const [baristaNotes, setBaristaNotes] = useState('');
  const [showCustomCategoryModal, setShowCustomCategoryModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastOpen, setToastOpen] = useState(false);

  const [ingredients, setIngredients] = useState<IngredientRow[]>([
    {
      id: 'ing-row-1',
      name: 'Biji Kopi House Blend (Fine Grind)',
      amount: '18',
      unit: 'gram',
    },
    {
      id: 'ing-row-2',
      name: 'Fresh Milk Pasteurisasi Dingin',
      amount: '120',
      unit: 'ml',
    },
    {
      id: 'ing-row-3',
      name: 'Sirup Gula Aren Organik',
      amount: '25',
      unit: 'ml',
    },
  ]);

  const [steps, setSteps] = useState<StepRow[]>([
    {
      id: 'stp-row-1',
      stageTag: 'Tahap Persiapan Sirup & Es',
      title: 'Dosing Gula Aren & Base Ice',
      dose: '25 ml',
      method: 'Jigger Presisi',
      target: 'Cup 16 oz',
      instruction:
        'Tuangkan 25ml sirup gula aren ke dasar cup saji 16 oz, lalu tambahkan es batu kristal higienis hingga 3/4 tinggi gelas saji.',
      qcTip: 'Gunakan es batu kering agar tidak cepat mengencerkan rasa dasar.',
    },
    {
      id: 'stp-row-2',
      stageTag: 'Tahap Penuangan Susu Dingin',
      title: 'Layering Fresh Milk Dingin',
      dose: '120 ml',
      method: 'Stainless Pitcher',
      target: 'Chilled 4°C',
      instruction:
        'Tuangkan 120ml Fresh Milk perlahan melalui dinding gelas untuk menjaga efek layering estetis terpisah di atas lapisan gula aren.',
      qcTip: 'Jangan menuang langsung ke tengah agar sirup aren di dasar tidak teraduk prematur.',
    },
    {
      id: 'stp-row-3',
      stageTag: 'Ekstraksi Espresso & Serving',
      title: 'Ekstraksi Double Espresso & Topping Float',
      dose: '18g In / 36g Out',
      method: '9 Bar / 27 detik',
      target: 'Suhu 93°C',
      instruction:
        'Ekstrak double espresso (18g yield 36g) waktu 26-28 detik. Tuang perlahan di lapisan paling atas melalui es batu sebelum disajikan ke meja pickup.',
      qcTip: 'Crema harus cokelat keemasan pekat (tiger skin) tanpa channeling.',
    },
  ]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  const handleAddIngredient = () => {
    setIngredients((prev) => [
      ...prev,
      {
        id: `ing-row-${Date.now()}`,
        name: '',
        amount: '',
        unit: 'gram',
      },
    ]);
  };

  const handleRemoveIngredient = (id: string) => {
    setIngredients((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateIngredient = (
    id: string,
    field: keyof Omit<IngredientRow, 'id'>,
    value: string
  ) => {
    setIngredients((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddStep = () => {
    setSteps((prev) => [
      ...prev,
      {
        id: `stp-row-${Date.now()}`,
        stageTag: 'Tahap Seduh Baru',
        title: '',
        dose: '',
        method: '',
        target: '',
        instruction: '',
        qcTip: '',
      },
    ]);
  };

  const handleRemoveStep = (id: string) => {
    setSteps((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateStep = (
    id: string,
    field: keyof Omit<StepRow, 'id'>,
    value: string
  ) => {
    setSteps((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSave = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setErrorMsg('Mohon isi Judul Resep Minuman terlebih dahulu.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setErrorMsg(null);

    const selectedCatMeta =
      CATEGORY_OPTIONS.find((c) => c.value === category) || CATEGORY_OPTIONS[0];
    const mins = Math.max(1, parseInt(durationMin, 10) || 3);
    const nextCodeNum = String(existingCount + 1).padStart(2, '0');
    const cleanIngredients = ingredients.filter((i) => i.name.trim() !== '');
    const cleanSteps = steps.filter(
      (s) => s.title.trim() !== '' || s.instruction.trim() !== ''
    );

    const firstIng = cleanIngredients[0];
    const secondIng = cleanIngredients[1];
    const thirdIng = cleanIngredients[2];

    const newRecipe: Recipe = {
      id: `resep-${Date.now()}`,
      code: `Resep Baku No. ${nextCodeNum}`,
      name: cleanTitle,
      subtitle:
        subtitle.trim() ||
        'Racikan standar barista Kopi Rasa Nusantara dengan kalibrasi presisi.',
      category,
      categoryLabel: selectedCatMeta.shortLabel,
      categoryIcon: selectedCatMeta.icon,
      brewTimeSec: mins * 60,
      brewTimeLabel: `${mins} mnt`,
      popularity: 3,
      tags: `${category} ${cleanTitle.toLowerCase()} ${subtitle.toLowerCase()}`,
      image: photoPreview || DEFAULT_IMAGES[category],
      isBookmarked: true,
      metrics: [
        {
          label: firstIng ? firstIng.name.split(' ')[0] : 'Dosis',
          value: firstIng
            ? `${firstIng.amount || '18'}${firstIng.unit === 'gram' ? 'g' : firstIng.unit}`
            : '18g',
        },
        {
          label: secondIng ? secondIng.name.split(' ')[0] : 'Cairan',
          value: secondIng ? `${secondIng.amount || '120'}${secondIng.unit}` : '120ml',
        },
        {
          label: thirdIng ? thirdIng.name.split(' ')[0] : 'Waktu',
          value: thirdIng
            ? `${thirdIng.amount || '25'}${thirdIng.unit}`
            : `${mins} mnt`,
        },
      ],
      ingredients: (cleanIngredients.length > 0
        ? cleanIngredients
        : [
            {
              id: 'default-ing',
              name: 'Biji Kopi House Blend',
              amount: '18',
              unit: 'gr',
            },
          ]
      ).map((ing, idx) => ({
        id: `${ing.id}-${idx}`,
        name: ing.name,
        amount: ing.amount || '1',
        unit: ing.unit === 'gram' ? 'gr' : ing.unit,
        sourceNote: 'Stok Barista Terkalibrasi',
      })),
      steps: (cleanSteps.length > 0
        ? cleanSteps
        : [
            {
              id: 'default-stp',
              stageTag: 'Persiapan & Penyajian',
              title: 'Racik & Sajikan',
              dose: 'Standar',
              method: 'Barista Station',
              target: 'Suhu Optimal',
              instruction:
                'Ikuti takaran bahan baku dan sajikan dalam gelas saji yang bersih.',
              qcTip: 'Pastikan tampilan dan kebersihan cup sebelum diserahkan.',
            },
          ]
      ).map((stp, idx) => ({
        id: `${stp.id}-${idx}`,
        stepNumber: idx + 1,
        title: stp.title || `Tahap Seduh ${idx + 1}`,
        stageTag: stp.stageTag || `Tahap ${idx + 1}`,
        summary: stp.instruction || 'Eksekusi tahap seduh sesuai standar QC.',
        durationSec: Math.max(20, Math.round((mins * 60) / Math.max(1, cleanSteps.length))),
        params: [
          { label: 'Dosis', value: stp.dose || 'Sesuai Takaran' },
          { label: 'Alat', value: stp.method || 'Barista Tools' },
          { label: 'Target', value: stp.target || 'Standar QC' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: stp.title || `Langkah ${idx + 1}`,
            detail: stp.instruction || 'Jalankan prosedur sesuai standar bar.',
          },
        ],
        proTip: stp.qcTip || undefined,
      })),
      baristaNotes: baristaNotes.trim() || undefined,
    };

    setToastOpen(true);
    setTimeout(() => {
      onSaveRecipe(newRecipe);
      setToastOpen(false);
    }, 900);
  };

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1e130c] pb-28">
      <div className="max-w-3xl mx-auto min-h-screen bg-[#fdf9f3] flex flex-col relative md:border-x md:border-[#e8ded4] md:shadow-sm">
        {/* TopAppBar */}
        <header className="sticky top-0 z-30 bg-[#fdf9f3]/95 backdrop-blur-md border-b border-[#e8ded4] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('recipe-list')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-full text-[#2b1e16] hover:text-[#1e130c] bg-white border border-[#e8ded4] active:scale-95 transition-all shadow-sm"
            >
              Batal
            </button>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#b85d19]">
                Katalog Barista
              </span>
              <h1 className="text-lg font-bold font-display text-[#2b1e16] leading-tight">
                Tambah Resep Baru
              </h1>
            </div>
          </div>
          <span className="text-xs font-semibold text-[#7d6e65] hidden sm:inline tabular-nums">
            Resep #{String(existingCount + 1).padStart(2, '0')}
          </span>
        </header>

        {/* Main Content Form */}
        <main className="flex-1 p-4 space-y-4">
          {errorMsg && (
            <div className="rounded-2xl bg-[#ffdad6] border border-[#ba1a1a]/30 px-4 py-3 text-xs font-semibold text-[#93000a] flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Photo Upload Section */}
          <section className="bg-white rounded-2xl p-5 border border-[#e8ded4]/80 shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] text-center">
            <input
              id="recipe-photo-input"
              type="file"
              accept="image/png, image/jpeg"
              onChange={handlePhotoChange}
              className="hidden"
            />
            <label
              htmlFor="recipe-photo-input"
              className="cursor-pointer flex flex-col items-center group"
            >
              {photoPreview ? (
                <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-[#b85d19] mb-3 shadow-sm">
                  <SafeImage
                    src={photoPreview}
                    alt="Preview Resep"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-[#fdf2e9] border-2 border-dashed border-[#b85d19]/50 flex items-center justify-center text-[#b85d19] group-hover:scale-105 transition-transform mb-3 shadow-inner">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
              <span className="text-sm font-semibold text-[#b85d19] group-hover:underline">
                {photoPreview ? 'Ganti Foto Resep' : 'Pilih Foto Resep dari Galeri'}
              </span>
              <p className="text-xs text-[#7d6e65] mt-1 max-w-[280px] leading-relaxed">
                Format JPG/PNG, maks. 5MB. Jika kosong, foto kategori standar akan digunakan otomatis.
              </p>
            </label>
          </section>

          {/* Standard Recipe Info */}
          <section className="bg-white rounded-2xl p-5 border border-[#e8ded4]/80 shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-4">
            <div className="flex items-center justify-between pb-1 border-b border-[#e8ded4]/60">
              <h2 className="text-sm font-bold font-display uppercase tracking-wider text-[#2b1e16] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#b85d19]" />
                Informasi Standar Resep
              </h2>
              <span className="text-[11px] font-medium text-[#7d6e65]">
                Wajib Diisi
              </span>
            </div>

            <div>
              <label
                htmlFor="recipe-title"
                className="block text-xs font-semibold text-[#2b1e16] mb-1"
              >
                Judul Resep Minuman *
              </label>
              <input
                id="recipe-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="cth: Es Kopi Susu Aren Gayo"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#e8ded4] bg-[#f8f3ea]/60 text-[#2b1e16] placeholder-stone-400 focus:bg-white focus:border-[#b85d19] focus:outline-none transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="recipe-subtitle"
                className="block text-xs font-semibold text-[#2b1e16] mb-1"
              >
                Deskripsi Singkat / Subtitle
              </label>
              <textarea
                id="recipe-subtitle"
                rows={2}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="cth: Racikan house blend medium dark dengan legitnya gula aren nira murni dan creamy foam"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#e8ded4] bg-[#f8f3ea]/60 text-[#2b1e16] placeholder-stone-400 focus:bg-white focus:border-[#b85d19] focus:outline-none resize-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="recipe-category"
                    className="text-xs font-semibold text-[#2b1e16]"
                  >
                    Koleksi / Kategori Resep *
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowCustomCategoryModal(true)}
                    className="text-xs font-semibold text-[#b85d19] hover:text-[#934300] flex items-center gap-0.5"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 4.5v15m7.5-7.5h-15"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Info Kategori</span>
                  </button>
                </div>
                <div className="relative">
                  <select
                    id="recipe-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(
                        e.target.value as Exclude<RecipeCategory, 'all'>
                      )
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#e8ded4] bg-[#f8f3ea]/60 text-[#2b1e16] appearance-none focus:bg-white focus:border-[#b85d19] focus:outline-none transition-all pr-10"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#2b1e16]">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="recipe-duration"
                  className="block text-xs font-semibold text-[#2b1e16] mb-1"
                >
                  Waktu Seduh (Menit)
                </label>
                <input
                  id="recipe-duration"
                  type="number"
                  min="1"
                  value={durationMin}
                  onChange={(e) => setDurationMin(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#e8ded4] bg-[#f8f3ea]/60 text-[#2b1e16] focus:bg-white focus:border-[#b85d19] focus:outline-none tabular-nums"
                />
              </div>
            </div>
          </section>

          {/* Ingredients Section */}
          <section className="bg-white rounded-2xl p-5 border border-[#e8ded4]/80 shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-4">
            <div className="pb-1 border-b border-[#e8ded4]/60">
              <h2 className="text-sm font-bold font-display uppercase tracking-wider text-[#2b1e16] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#b85d19]" />
                Daftar Bahan &amp; Takaran
              </h2>
              <p className="text-[11px] text-[#7d6e65] mt-0.5">
                Takaran presisi untuk menjaga konsistensi rasa (QC standard)
              </p>
            </div>

            <div className="space-y-3">
              {ingredients.map((ing, idx) => (
                <div
                  key={ing.id}
                  className="p-3 rounded-xl bg-[#fdf9f3]/80 border border-[#e8ded4]/80 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#b85d19]">
                      Bahan #{idx + 1}
                    </span>
                    {ingredients.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveIngredient(ing.id)}
                        title="Hapus bahan"
                        className="text-stone-400 hover:text-red-600 transition-colors p-1"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-6">
                      <input
                        type="text"
                        value={ing.name}
                        onChange={(e) =>
                          handleUpdateIngredient(ing.id, 'name', e.target.value)
                        }
                        placeholder="Nama Bahan"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] font-medium focus:border-[#b85d19] focus:outline-none"
                      />
                    </div>
                    <div className="col-span-3">
                      <input
                        type="text"
                        value={ing.amount}
                        onChange={(e) =>
                          handleUpdateIngredient(ing.id, 'amount', e.target.value)
                        }
                        placeholder="Jumlah"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] text-center font-medium focus:border-[#b85d19] focus:outline-none tabular-nums"
                      />
                    </div>
                    <div className="col-span-3">
                      <select
                        value={ing.unit}
                        onChange={(e) =>
                          handleUpdateIngredient(ing.id, 'unit', e.target.value)
                        }
                        className="w-full px-2 py-2 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] font-medium focus:border-[#b85d19] focus:outline-none"
                      >
                        <option value="gram">gram</option>
                        <option value="ml">ml</option>
                        <option value="shot">shot</option>
                        <option value="pump">pump</option>
                        <option value="cube">cube</option>
                        <option value="pcs">pcs</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddIngredient}
              className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#b85d19] text-[#b85d19] bg-[#fdf2e9]/50 hover:bg-[#fdf2e9] font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 4.5v15m7.5-7.5h-15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Tambah Bahan Lain</span>
            </button>
          </section>

          {/* Brewing Steps Section */}
          <section className="bg-white rounded-2xl p-5 border border-[#e8ded4]/80 shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-4">
            <div className="pb-1 border-b border-[#e8ded4]/60">
              <h2 className="text-sm font-bold font-display uppercase tracking-wider text-[#2b1e16] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#b85d19]" />
                Langkah-Langkah Pembuatan
              </h2>
              <p className="text-[11px] text-[#7d6e65] mt-0.5">
                Panduan SOP pembuatan step-by-step untuk barista
              </p>
            </div>

            <div className="space-y-3">
              {steps.map((stp, idx) => (
                <div
                  key={stp.id}
                  className="p-3.5 rounded-xl bg-[#fdf9f3]/80 border border-[#e8ded4]/80 space-y-2.5"
                >
                  <div className="flex items-center justify-between pb-1 border-b border-[#e8ded4]/50">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#b85d19] text-white font-bold text-[10px] tracking-wide">
                        Langkah {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={stp.stageTag}
                        onChange={(e) =>
                          handleUpdateStep(stp.id, 'stageTag', e.target.value)
                        }
                        className="text-[11px] font-semibold text-[#2b1e16] bg-transparent border-0 p-0 focus:outline-none"
                      />
                    </div>
                    {steps.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveStep(stp.id)}
                        title="Hapus langkah"
                        className="text-stone-400 hover:text-red-600 transition-colors p-1"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M6 18L18 6M6 6l12 12"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#2b1e16] mb-1">
                      Judul / Nama Tahapan Langkah
                    </label>
                    <input
                      type="text"
                      value={stp.title}
                      onChange={(e) =>
                        handleUpdateStep(stp.id, 'title', e.target.value)
                      }
                      placeholder="cth: Dosing Gula Aren & Base Ice"
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] font-medium focus:border-[#b85d19] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-[#7d6e65] mb-0.5">
                        Dosis / Volume
                      </label>
                      <input
                        type="text"
                        value={stp.dose}
                        onChange={(e) =>
                          handleUpdateStep(stp.id, 'dose', e.target.value)
                        }
                        placeholder="25 ml"
                        className="w-full px-2 py-1 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] text-center font-medium focus:border-[#b85d19] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-[#7d6e65] mb-0.5">
                        Alat / Metode
                      </label>
                      <input
                        type="text"
                        value={stp.method}
                        onChange={(e) =>
                          handleUpdateStep(stp.id, 'method', e.target.value)
                        }
                        placeholder="Jigger / Scale"
                        className="w-full px-2 py-1 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] text-center font-medium focus:border-[#b85d19] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-[#7d6e65] mb-0.5">
                        Target / Suhu
                      </label>
                      <input
                        type="text"
                        value={stp.target}
                        onChange={(e) =>
                          handleUpdateStep(stp.id, 'target', e.target.value)
                        }
                        placeholder="93°C"
                        className="w-full px-2 py-1 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] text-center font-medium focus:border-[#b85d19] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#2b1e16] mb-1">
                      Instruksi Detail Langkah
                    </label>
                    <textarea
                      rows={2}
                      value={stp.instruction}
                      onChange={(e) =>
                        handleUpdateStep(stp.id, 'instruction', e.target.value)
                      }
                      placeholder="Masukkan instruksi langkah secara detail..."
                      className="w-full p-2.5 text-xs rounded-lg border border-[#e8ded4] bg-white text-[#2b1e16] leading-relaxed resize-none focus:border-[#b85d19] focus:outline-none"
                    />
                  </div>

                  <div className="bg-[#f8f3ea]/60 rounded-lg p-2 border border-[#e8ded4]/60 flex flex-col gap-0.5">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-[#c9933e] flex items-center gap-1">
                      <svg
                        className="w-3 h-3 text-[#c9933e] shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          clipRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          fillRule="evenodd"
                        />
                      </svg>
                      <span>Tips Barista / Standar QC Langkah</span>
                    </label>
                    <input
                      type="text"
                      value={stp.qcTip}
                      onChange={(e) =>
                        handleUpdateStep(stp.id, 'qcTip', e.target.value)
                      }
                      placeholder="Tips teknis QC..."
                      className="w-full px-2 py-1 text-[11px] rounded border border-[#e8ded4] bg-white text-[#2b1e16] placeholder-stone-400 focus:border-[#b85d19] focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddStep}
              className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#b85d19] text-[#b85d19] bg-[#fdf2e9]/50 hover:bg-[#fdf2e9] font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 4.5v15m7.5-7.5h-15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Tambah Langkah Seduh</span>
            </button>
          </section>

          {/* Barista Notes Section */}
          <section className="bg-white rounded-2xl p-5 border border-[#e8ded4]/80 shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-[#e8ded4]/60">
              <h2 className="text-sm font-bold font-display uppercase tracking-wider text-[#2b1e16] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#c9933e]" />
                Catatan Barista &amp; Tips QC
              </h2>
              <span className="text-[11px] text-[#7d6e65]">Opsional</span>
            </div>
            <textarea
              rows={3}
              value={baristaNotes}
              onChange={(e) => setBaristaNotes(e.target.value)}
              placeholder="Contoh: Pastikan suhu ekstraksi stabil di 92°C. Jangan aduk sebelum diberikan ke pelanggan agar visual layer tetap terjaga saat difoto."
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#e8ded4] bg-[#f8f3ea]/60 text-[#2b1e16] placeholder-stone-400 focus:bg-white focus:border-[#b85d19] focus:outline-none resize-none leading-relaxed transition-all"
            />
            <p className="text-[11px] text-[#7d6e65] italic flex items-center gap-1">
              <svg
                className="w-3.5 h-3.5 text-[#c9933e] inline shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  clipRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  fillRule="evenodd"
                />
              </svg>
              <span>
                Tips ini akan tampil di lembar panduan POS &amp; workstation barista.
              </span>
            </p>
          </section>
        </main>

        {/* Sticky Bottom Bar */}
        <footer className="sticky bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#e8ded4] px-4 py-3 shadow-[0_-4px_20px_rgba(43,30,22,0.08)]">
          <button
            type="button"
            onClick={handleSave}
            className="w-full py-3.5 px-5 rounded-xl bg-[#b85d19] hover:bg-[#934300] active:scale-[0.98] text-white font-display font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#b85d19]/25 transition-all"
          >
            <svg
              className="w-5 h-5 text-white/95"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Simpan &amp; Tambahkan ke Katalog Resep</span>
          </button>
        </footer>
      </div>

      {/* Category Info Modal */}
      {showCustomCategoryModal && (
        <div
          className="fixed inset-0 z-50 bg-[#110703]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCustomCategoryModal(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border border-[#e8ded4]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display font-bold text-base text-[#2b1e16] mb-1.5">
              Standar Pemetaan Kategori
            </h3>
            <p className="text-xs text-[#7d6e65] leading-relaxed mb-4">
              Pilih salah satu dari 4 kategori resmi Barista Hub agar resep langsung muncul di filter katalog dan mesin kasir POS.
            </p>
            <button
              type="button"
              onClick={() => setShowCustomCategoryModal(false)}
              className="w-full h-10 rounded-full bg-[#2b1e16] text-white font-display font-semibold text-xs"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastOpen && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#2b1e16] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-[#c9933e]/40 max-w-[90%]">
          <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M4.5 12.75l6 6 9-13.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold font-display">
              Resep Berhasil Ditambahkan!
            </p>
            <p className="text-[11px] text-stone-300">
              Tersinkronisasi ke katalog barista &amp; POS.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
