import { MenuItem, QueueOrder, Recipe, StockItem } from '../types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'kopi-susu',
    name: 'Es Kopi Susu Nusantara',
    description: 'Espresso, gula aren murni, susu segar dingin.',
    price: 18000,
    category: 'kopi',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmjvQRqXYQdz8bOjO9teV9_ehigcmX-jRYdMFmsOiXTo84coFBANhC119V9rt09l3oEE3vUdoAJe-l4G-87aJh-1U1gLOd7xOQ8Lpg228b3Cy0Zd7OWAf9FUpa-a7RZO7BW2Rd4GAntjlPsh_XR4oe1MgTAg9dkKrCy3kXdX9c0ysNoakKdxD-J89pMQrZfvhkKIY3c7rucOiiGM45jACya6HdJQx11udfFgcdYio',
    badge: { label: 'Favorit', tone: 'terracotta' },
    variantHint: '1x ICED • Aren Organik',
    recipeId: 'es-kopi-susu-nusantara',
  },
  {
    id: 'americano',
    name: 'Americano Dingin',
    description: 'Double espresso shot arabika dengan es batu segar.',
    price: 16000,
    category: 'kopi',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBu2AAzd3IicNieH0wQ51P_Z8AztH5x7W_N1eU6fGu5knVc2DslJLzqX8Q-waOD1WvcX0XUvBSEBPDmkJfOzeQXBS-D_4qZ5D5ZbSvXs8vn3w8JDESPFyEEvyONm9l0mW8Dw_Fl4bWZ9YVHCQdq_cAT-S-bAr4pwNdV5DyRWQWeiM_RLlMSOSpPuHtsFTlBFkz1XsOKwdBlFVrDRCRtkRv36Kfnj8qa4GHNHBfcyzM',
    variantHint: 'Double Shot Espresso',
    recipeId: 'americano-dingin',
  },
  {
    id: 'cokelat-klasik',
    name: 'Es Cokelat Klasik',
    description: 'Kakao lokal Jawa pekat dengan sentuhan krim manis lembut.',
    price: 20000,
    category: 'non-coffee',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXKRpENhzIOaai3hvVxvv4GC4-vK_jiL4ZV08ZZiEZnxFTMuaGHEBosdGBnrCw5E_QDRLJhU741zRhqhiaUAClFcaVsAirmpzLs3eblfNlbPyiymeh6PAlKBdyB22-SM3-zaxU4LAZFZP58wJ3sNknZFwEuwKjpbCGdP_yyIvYbT9FHY12r_Bl2mmxgrqlSeWAXDZRC4wO1a_D6XrCpAhcVoyr8Y-ga2yu8FWEsWY',
    variantHint: '1x ICED • Signature Cocoa',
    recipeId: 'es-kopi-susu-nusantara',
  },
  {
    id: 'kopi-latte',
    name: 'Kopi Latte Panas',
    description: 'Double espresso, steamed fresh milk halus berbusa.',
    price: 22000,
    category: 'kopi',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuByTi7DbM_9OBlLb_vsIoEP9fgg0wbIfdCGIpC4XhRZhh_lbudkxQXt_rc6plz3dLlqCrEwBtXanrCLmoZpJhYvQsrXWqC2u-TJEM1orTlGg6-R_nA_6Go_SAbiSlADoOzU3sSHUBYeCDT3uA6uppoqPF8J1g90oegGhY7agZI1KV28k1W-qQo3pwKDQzMrzkFtHPo2sb96gr4gYx7bEOHDHOgmiAw5rbfuCYu--yA',
    variantHint: 'Hot 8oz • Steamed Milk',
    recipeId: 'espresso-double-shot',
  },
  {
    id: 'matcha-latte',
    name: 'Es Matcha Latte',
    description: 'Bubuk matcha premium Uji Jepang dipadu susu gurih.',
    price: 20000,
    category: 'signature-tea',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIvUzQcWXn3x6nhod8SG71tHs5vxclNCMjOe1zmFKV2-ZhXbBXcnO4-lejPEbD7t9WtAGroxh2TDd73W9KBTkr2w1PU9i1DWaepprUQSzi_klf2k0tD-p640I2xWZzybkPAjnOk2Ipy3VMgB4t0CI_YEk2d3EckCJv2sd2QHqXssK9Lmet4AdEqb5THMZBPH4LgAdodfkABpYqxBh0VUQFVdOWOOFrazKqM-ViV_U',
    badge: { label: 'Non-Kopi', tone: 'emerald' },
    variantHint: '1x ICED • Uji Matcha',
    recipeId: 'kopi-susu-pandan',
  },
  {
    id: 'avocado-choco',
    name: 'Avocado Choco',
    description: 'Perpaduan alpukat creamy kental dengan lelehan cokelat.',
    price: 19000,
    category: 'non-coffee',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLhHkLLw0rouvugi2qUq19RlucS2bWF0wpF4WcY334S4Vu24VRbvuHlvVDQNM43bcVxoRiPflEFuIW6GBoXBCn6GqSvdWiyax8zPLiWJlJL49zSgCR34XBjGqsdN8B3NVE90NgNa6u3eHwcbzgLALW-qs_WL23s5kcwqub4ZbkmYVnX_cj2Pm4ZYRJoZGZ2EvlqHvGOvvzac2KKstfUTc4YT8yeWmYjmLYxboSDog',
    badge: { label: 'Spesial', tone: 'amber' },
    variantHint: 'Creamy Avocado',
    recipeId: 'es-kopi-susu-nusantara',
  },
  {
    id: 'v60-gayo',
    name: 'Manual Brew V60 Gayo',
    description: 'Biji kopi Arabika single origin Aceh Gayo diseduh manual V60.',
    price: 25000,
    category: 'manual-brew',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHHRPFjuWI4qZmzQe4-jnIU3S1C6uWSk9KSfuzK4ZnznoA6u5HRBiO96b6pox-cH8uXXoUxXsVb4PB6KboHcj5cwAMiHkmesl99js5TW0pEIfcX_NkZW6E2xk8M-aki9yfhypemamPNBe0LlyWwaNAjyjba2y3rlLJysO6LPYD5BUePBsGvwhM_saPSnvlIYm9pWThWnye2rwyrcUuAFgM8G4wi1O7ojPFuIRGizg',
    badge: { label: 'Filter', tone: 'dark' },
    variantHint: 'Pour Over 92°C',
    recipeId: 'manual-brew-v60',
  },
  {
    id: 'thai-tea',
    name: 'Thai Tea Signature',
    description: 'Seduhan teh Thailand autentik dengan susu evaporasi lembut.',
    price: 16000,
    category: 'signature-tea',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBAbpFeJFxfx4VoQThOTCZT7y8lzMDTwbRceH6D6INHHXu84T6StGDFe-2Qxp3i7ZBLNNYHicgYblVcBxjWdN-suC7KtJAe88gC1iuzoliMcOH55YFN_XrXWpp31Hf7G3aA1vx1UHVtX5V9oh16wd60RzCB3W7WgXLv8BN4WhhRlrIqQIUvXOQCncAjYhmqFSMrMB0YLozJsbfZp6fscvEU7Gn8uex68ZPqRwupyw',
    variantHint: '1x ICED • Less Sugar',
    recipeId: 'kopi-susu-pandan',
  },
];

export const INITIAL_QUEUE_ORDERS: QueueOrder[] = [
  {
    id: 'q-024',
    orderNumber: '#024',
    channel: 'Dine In',
    tableOrSource: 'Meja 04',
    customerOrDriver: 'Pelanggan: Dimas',
    status: 'priority',
    priorityBanner: 'PRIORITAS TINGGI',
    waitLabel: 'Waktu tunggu > 9 mnt',
    estimateLabel: 'Estimasi 25 dtk',
    title: 'Espresso Double Shot',
    subtitle: '(House Blend)',
    description:
      'Extra hot cup, double ristretto extraction, minta disajikan segera.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYMbum5hV9c9jMU2uaTIuq7SZbXTbfztT0Oqcf1tAVd8VTUB9_CP6AowH7fiE52prkLM26ITSQYisG6WHBJRpqGimAynMrlHuIz5Kwv5TMuw0IgB7lEONT0Eoyh1GJ6ErkMONvx2oOgEugYbHkzBCONxThRGd-AQkDe_PSTmaXCyjUSGsqDH9mj2T-sKksW5x5ZP3GGcntKyeu7d-ht1QUfmHk5NXpk-qIl_rx90',
    metrics: [
      { label: 'Dosis In', value: '20g' },
      { label: 'Yield Out', value: '40g' },
      { label: 'Tekanan', value: '9 Bar' },
    ],
    statusNote: 'Menunggu Racik',
    recipeId: 'espresso-double-shot',
    isUrgent: true,
  },
  {
    id: 'q-025',
    orderNumber: '#025',
    channel: 'GrabFood',
    tableOrSource: 'Online Delivery',
    customerOrDriver: 'Driver: Pak Rudi',
    status: 'priority',
    priorityBanner: 'SEGERA BUAT',
    waitLabel: 'Kurir Tiba 4 mnt',
    estimateLabel: 'Estimasi 3 mnt',
    title: 'Manual Brew V60',
    subtitle: '(Aceh Gayo)',
    description:
      'Jasmine floral, citrus bergamot, kemasan takeaway dingin + seal cup rapat.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHHRPFjuWI4qZmzQe4-jnIU3S1C6uWSk9KSfuzK4ZnznoA6u5HRBiO96b6pox-cH8uXXoUxXsVb4PB6KboHcj5cwAMiHkmesl99js5TW0pEIfcX_NkZW6E2xk8M-aki9yfhypemamPNBe0LlyWwaNAjyjba2y3rlLJysO6LPYD5BUePBsGvwhM_saPSnvlIYm9pWThWnye2rwyrcUuAFgM8G4wi1O7ojPFuIRGizg',
    metrics: [
      { label: 'Bubuk', value: '15g' },
      { label: 'Rasio', value: '1:15' },
      { label: 'Suhu Air', value: '92°C' },
    ],
    statusNote: 'Urutan Antrean #2',
    recipeId: 'manual-brew-v60',
    isUrgent: false,
  },
  {
    id: 'q-023',
    orderNumber: '#023',
    channel: 'Meja 02',
    tableOrSource: 'Dine In Bar',
    customerOrDriver: 'Barista: Farhan',
    status: 'processing',
    waitLabel: 'Berjalan 45 dtk',
    estimateLabel: 'Total 90 dtk',
    title: 'Kopi Susu Pandan Wangi',
    description:
      'Gula aren 50% (less sweet), susu oat dingin, garnish daun pandan potong.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBAbpFeJFxfx4VoQThOTCZT7y8lzMDTwbRceH6D6INHHXu84T6StGDFe-2Qxp3i7ZBLNNYHicgYblVcBxjWdN-suC7KtJAe88gC1iuzoliMcOH55YFN_XrXWpp31Hf7G3aA1vx1UHVtX5V9oh16wd60RzCB3W7WgXLv8BN4WhhRlrIqQIUvXOQCncAjYhmqFSMrMB0YLozJsbfZp6fscvEU7Gn8uex68ZPqRwupyw',
    metrics: [
      { label: 'Kopi', value: '18g' },
      { label: 'Rasio', value: '1:2' },
      { label: 'Pandan', value: '15ml' },
    ],
    statusNote: 'Sedang pouring',
    recipeId: 'kopi-susu-pandan',
  },
  {
    id: 'q-022',
    orderNumber: '#022',
    channel: 'Takeaway',
    tableOrSource: 'Pickup Counter',
    customerOrDriver: 'Pelanggan: Sarah',
    status: 'done',
    waitLabel: 'Siap dijemput',
    estimateLabel: 'Selesai 2 mnt lalu',
    title: 'Americano Dingin',
    subtitle: '(Iced Long Black)',
    description:
      'Clean body, double espresso shot di atas es bening, cup takeaway sudah diserahkan ke counter.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcDpQNV6v6QS-bO6HRgKsUiIWYfgcpRMUowCm4IiAwdkEiPOltNX1FibvASzJ5XHFI1DCt5qrDcAOVUKTHIB7DzycXcWECqXFKCzj5zfyeU56tAm7KFxtUojS-CtQjQNc-cLUCcz-IbEsHGy_08238ToJjp3Clb7OHWTakzgm-TM9AS58SwpnqmWyaI_ydi-klHEUlX-DkB8Vb4JUa-_8bKBZ_cu4--2Rv2dkVjbY',
    metrics: [
      { label: 'Dosis In', value: '18g' },
      { label: 'Espresso', value: '36ml' },
      { label: 'Air Dingin', value: '160ml' },
    ],
    statusNote: 'Di Bar Pickup',
    recipeId: 'americano-dingin',
  },
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'es-kopi-susu-nusantara',
    code: 'Resep Baku No. 01',
    name: 'Es Kopi Susu Nusantara',
    subtitle: 'Signature Blend Gula Aren Organik & Susu Segar',
    category: 'signature',
    categoryLabel: 'Signature',
    categoryIcon: 'local_fire_department',
    brewTimeSec: 45,
    brewTimeLabel: '45 detik',
    popularity: 5,
    tags: 'signature es kopi susu nusantara gula aren creamy blend house',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmjvQRqXYQdz8bOjO9teV9_ehigcmX-jRYdMFmsOiXTo84coFBANhC119V9rt09l3oEE3vUdoAJe-l4G-87aJh-1U1gLOd7xOQ8Lpg228b3Cy0Zd7OWAf9FUpa-a7RZO7BW2Rd4GAntjlPsh_XR4oe1MgTAg9dkKrCy3kXdX9c0ysNoakKdxD-J89pMQrZfvhkKIY3c7rucOiiGM45jACya6HdJQx11udfFgcdYio',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCQpCGt7N0E3uY1g7InOyIAsI8i1dusbnEUP7539pNmLBMuB9oLtLksJyE--fvBEj_hfKvXY3u-tfLzrBgSgfrQAbmihpPyOGC-yoGmzbGkTLt0bufxbyPEUc1tI0SiYQbZn9UAfJpL5e_85454Qa5pljMV28lxJr6x3bqnJXJ11JA1eKnjeqQ2BaXs2KDRfAQPDCV2o0qAx9xo2grs6WGX4TLC-PjkA6DTwvVSt2U',
    isBookmarked: true,
    metrics: [
      { label: 'Dosis In', value: '18g' },
      { label: 'Susu Segar', value: '120ml' },
      { label: 'Gula Aren', value: '25ml' },
    ],
    ingredients: [
      {
        id: 'ing-1',
        name: 'Biji Espresso House Blend',
        amount: '18',
        unit: 'gr',
        sourceNote: 'Arabika-Robusta 70:30 • Hopper & Toples',
        linkedStockId: 'stk-002',
      },
      {
        id: 'ing-2',
        name: 'Fresh Milk Pasteurisasi',
        amount: '120',
        unit: 'ml',
        sourceNote: 'Susu Murni Dingin • Chiller Bawah Bar',
        linkedStockId: 'stk-001',
      },
      {
        id: 'ing-3',
        name: 'Gula Aren Organik Cair',
        amount: '25',
        unit: 'ml',
        sourceNote: 'Kekentalan Brix 65 • Botol Dispenser Pump',
        linkedStockId: 'stk-003',
      },
      {
        id: 'ing-4',
        name: 'Krimer Nabati Kental',
        amount: '15',
        unit: 'ml',
        sourceNote: 'Penambah Body Gurih • Squeeze Bottle',
        linkedStockId: 'stk-005',
      },
      {
        id: 'ing-5',
        name: 'Es Batu Kristal Tube',
        amount: '150',
        unit: 'gr',
        sourceNote: 'Hygienic Solid Tube • Ice Bin Meja Bar',
        linkedStockId: 'stk-006',
      },
    ],
    steps: [
      {
        id: 'step-1',
        stepNumber: 1,
        title: 'Grinding & Tamping Presisi',
        stageTag: 'Persiapan Basket',
        summary:
          'Mempersiapkan bed kopi padat dan homogen untuk ekstraksi tanpa channeling.',
        durationSec: 45,
        params: [
          { label: 'Dosis', value: '18.0g (±0.2g)' },
          { label: 'Grind', value: 'Med-Fine (#2.4)' },
          { label: 'Alat', value: 'WDT 0.3mm' },
          { label: 'Tamping', value: '15kg Tegak 90°' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Penggilingan & Penimbangan',
            detail:
              'Timbang tepat 18.0g biji kopi House Blend ke dosing cup, transfer ke portafilter basket 58mm yang sudah dipastikan bersih dan kering.',
          },
          {
            code: 'b.',
            title: 'Distribusi WDT',
            detail:
              'Aduk bubuk melingkar secara merata dengan jarum WDT 0.3mm dari dasar ke permukaan untuk memecah gumpalan (anti-channeling).',
          },
          {
            code: 'c.',
            title: 'Leveling & Tamping',
            detail:
              'Gunakan distributor rata, lalu tekan mantap dengan calibrated tamper 15kg tegak lurus hingga permukaan rata sempurna.',
          },
          {
            code: 'd.',
            title: 'Purge Grouphead',
            detail:
              'Lakukan flash purge 2 detik pada shower screen mesin sebelum memasang portafilter.',
          },
        ],
        warning:
          'Pastikan basket portafilter kering dan bersih dari residu minyak kopi.',
        proTip:
          'Selalu seka bibir portafilter dari sisa serpihan kopi sebelum memasangnya ke group head agar gasket mesin awet.',
      },
      {
        id: 'step-2',
        stepNumber: 2,
        title: 'Ekstraksi Double Shot Espresso',
        stageTag: 'Mesin Espresso',
        summary:
          'Ekstraksi rasa kopi yang seimbang, intens, manis alami dengan crema tebal.',
        durationSec: 30,
        params: [
          { label: 'Yield', value: '36–38g liquid' },
          { label: 'Waktu', value: '25–28 detik' },
          { label: 'Rasio', value: '1:2' },
          { label: 'Tekanan', value: '9 Bar' },
          { label: 'Suhu', value: '93°C' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Pemasangan & Timer',
            detail:
              'Kunci portafilter ke grouphead secara rapat, letakkan timbangan digital dan sloki/measuring glass di bawah spout, langsung nyalakan pompa dan timer serentak.',
          },
          {
            code: 'b.',
            title: 'Pre-Infusion & Aliran',
            detail:
              'Amati tetesan pertama muncul di detik ke 5-6, aliran mengalir halus konsisten seperti ekor tikus (rat tail).',
          },
          {
            code: 'c.',
            title: 'Cut-off Ekstraksi',
            detail:
              'Hentikan ekstraksi tepat saat timbangan menunjukkan 36-38g (di kisaran 25-28 detik).',
          },
          {
            code: 'd.',
            title: 'Kriteria Kualitas',
            detail:
              'Pastikan warna crema hazelnut keemasan tebal minimal 2-3mm dengan aroma nutty dark chocolate yang harum tanpa rasa gosong/over-extracted.',
          },
        ],
        proTip:
          'Jika waktu di bawah 22 detik (underextracted), sesuaikan grinder ke angka lebih rapat (2.2).',
      },
      {
        id: 'step-3',
        stepNumber: 3,
        title: 'Layering & Penyajian Es Kopi Susu',
        stageTag: 'Finishing Cup',
        summary:
          'Membentuk 3 lapis gradasi visual yang estetik dan rasa seimbang saat diminum.',
        durationSec: 60,
        params: [
          { label: 'Cup', value: '16oz PET/PP' },
          { label: 'Es Batu', value: '150g Kristal Tube' },
          { label: 'Suhu Susu', value: '4°C Chilled' },
          { label: 'Sirup', value: '25ml Aren + 15ml Krimer' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Formulasi Sirup Dasar',
            detail:
              'Tuangkan 25ml gula aren cair organik kental (Brix 65) dan 15ml krimer nabati kental ke dasar cup saji 16oz. Aduk ringan memutar 2 detik agar menyatu homogen.',
          },
          {
            code: 'b.',
            title: 'Penataan Es Batu (Ice Matrix)',
            detail:
              'Masukkan 150g es batu kristal tube bersih hingga mencapai 3/4 volume cup untuk penyangga berat jenis agar lapisan tidak tercampur.',
          },
          {
            code: 'c.',
            title: 'Penuangan Susu Segar',
            detail:
              'Tuang perlahan 120ml Fresh Milk dingin melalui pinggiran es/dinding cup untuk menciptakan lapisan putih bersih yang kontras di atas sirup aren.',
          },
          {
            code: 'd.',
            title: 'Floating Espresso & Final QC',
            detail:
              'Tuang double shot espresso hangat (36ml) secara perlahan di atas es batu agar mengapung indah (floating layer). Sajikan dengan sedotan ramah lingkungan.',
          },
        ],
        proTip:
          'Sajikan langsung dengan sedotan bambu/kertas ramah lingkungan tanpa diaduk ke meja pick-up.',
      },
    ],
    baristaNotes:
      'Pastikan suhu ekstraksi stabil di 93°C. Jangan aduk sebelum diberikan ke pelanggan agar visual layer tetap terjaga.',
  },
  {
    id: 'espresso-double-shot',
    code: 'Resep Baku No. 02',
    name: 'Espresso Double Shot (House Blend)',
    subtitle: 'Intense Nutty Dark Chocolate & Crema Emas Tebal',
    category: 'espresso-core',
    categoryLabel: 'Espresso Core',
    categoryIcon: 'coffee_maker',
    brewTimeSec: 25,
    brewTimeLabel: '25 detik',
    popularity: 4,
    tags: 'espresso-core espresso double shot blend house chocolate crema 9 bar',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYMbum5hV9c9jMU2uaTIuq7SZbXTbfztT0Oqcf1tAVd8VTUB9_CP6AowH7fiE52prkLM26ITSQYisG6WHBJRpqGimAynMrlHuIz5Kwv5TMuw0IgB7lEONT0Eoyh1GJ6ErkMONvx2oOgEugYbHkzBCONxThRGd-AQkDe_PSTmaXCyjUSGsqDH9mj2T-sKksW5x5ZP3GGcntKyeu7d-ht1QUfmHk5NXpk-qIl_rx90',
    isBookmarked: false,
    metrics: [
      { label: 'Dosis In', value: '20g' },
      { label: 'Yield Out', value: '40g' },
      { label: 'Tekanan', value: '9 Bar' },
    ],
    ingredients: [
      {
        id: 'es-1',
        name: 'Biji Espresso House Blend',
        amount: '20',
        unit: 'gr',
        sourceNote: 'Arabika-Robusta 70:30 • Hopper Utama',
        linkedStockId: 'stk-002',
      },
    ],
    steps: [
      {
        id: 'es-step-1',
        stepNumber: 1,
        title: 'Grinding & Dosing 20g',
        stageTag: 'Persiapan Basket',
        summary: 'Giling halus 20g house blend dan lakukan distribusi WDT rata.',
        durationSec: 15,
        params: [
          { label: 'Dosis', value: '20.0g' },
          { label: 'Grind', value: 'Fine (#2.2)' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Dosing & WDT',
            detail:
              'Timbang 20.0g biji sangrai medium-dark, ratakan menggunakan jarum WDT sebelum tamping.',
          },
          {
            code: 'b.',
            title: 'Tamping 15kg',
            detail:
              'Tekan tegak lurus 90 derajat hingga permukaan puck rapat sempurna.',
          },
        ],
      },
      {
        id: 'es-step-2',
        stepNumber: 2,
        title: 'Ekstraksi 9 Bar',
        stageTag: 'Mesin Espresso',
        summary: 'Ekstrak hingga menghasilkan 40g yield dengan crema hazelnut.',
        durationSec: 25,
        params: [
          { label: 'Yield', value: '40g' },
          { label: 'Waktu', value: '25 detik' },
          { label: 'Suhu', value: '93°C' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Pre-heat Demitasse Cup',
            detail: 'Hangatkan cangkir keramik espresso dengan air panas.',
          },
          {
            code: 'b.',
            title: 'Cut-off di 40g',
            detail:
              'Hentikan pompa tepat di 40g pada detik 25-27 dan sajikan segera dengan air mineral pendamping.',
          },
        ],
      },
      {
        id: 'es-step-3',
        stepNumber: 3,
        title: 'Quality Check & Saji',
        stageTag: 'Finishing',
        summary: 'Periksa ketebalan crema minimal 3mm sebelum disajikan.',
        durationSec: 10,
        params: [
          { label: 'Crema', value: '3mm Tiger Skin' },
          { label: 'Suhu Saji', value: '65°C' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Inspeksi Visual',
            detail:
              'Pastikan aroma dark chocolate kuat dan tidak bergelembung kasar.',
          },
        ],
      },
    ],
  },
  {
    id: 'manual-brew-v60',
    code: 'Resep Baku No. 03',
    name: 'Manual Brew V60 (Aceh Gayo)',
    subtitle: 'Jasmine Floral, Citrus Bergamot & Clean Black Tea Body',
    category: 'single-origin',
    categoryLabel: 'Single Origin V60',
    categoryIcon: 'filter_alt',
    brewTimeSec: 180,
    brewTimeLabel: '3 mnt',
    popularity: 3,
    tags: 'single-origin v60 manual brew aceh gayo filter pour over jernih floral citrus',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHHRPFjuWI4qZmzQe4-jnIU3S1C6uWSk9KSfuzK4ZnznoA6u5HRBiO96b6pox-cH8uXXoUxXsVb4PB6KboHcj5cwAMiHkmesl99js5TW0pEIfcX_NkZW6E2xk8M-aki9yfhypemamPNBe0LlyWwaNAjyjba2y3rlLJysO6LPYD5BUePBsGvwhM_saPSnvlIYm9pWThWnye2rwyrcUuAFgM8G4wi1O7ojPFuIRGizg',
    isBookmarked: false,
    metrics: [
      { label: 'Bubuk', value: '15g' },
      { label: 'Rasio', value: '1:15' },
      { label: 'Suhu Air', value: '92°C' },
    ],
    ingredients: [
      {
        id: 'v60-1',
        name: 'Aceh Gayo Anaerobic Natural',
        amount: '15',
        unit: 'gr',
        sourceNote: 'Giling Medium Coarse • Rak Single Origin',
        linkedStockId: 'stk-004',
      },
      {
        id: 'v60-2',
        name: 'Air Mineral Terkalibrasi (TDS 90)',
        amount: '225',
        unit: 'ml',
        sourceNote: 'Kettle Gooseneck Suhu 92°C',
      },
    ],
    steps: [
      {
        id: 'v60-s1',
        stepNumber: 1,
        title: 'Bilas Kertas & Blooming',
        stageTag: 'Pouring Awal',
        summary: 'Basahi filter V60 dan lakukan blooming 45ml selama 35 detik.',
        durationSec: 45,
        params: [
          { label: 'Bubuk', value: '15g' },
          { label: 'Air Bloom', value: '45ml' },
          { label: 'Suhu', value: '92°C' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Rinsing Filter',
            detail:
              'Bilas kertas filter dengan air panas untuk menghilangkan bau kertas dan memanaskan server.',
          },
          {
            code: 'b.',
            title: 'Blooming 35 Detik',
            detail:
              'Tuang 45ml air melingkar perlahan, lakukan gentle swirl untuk membasahi semua bubuk kopi.',
          },
        ],
      },
      {
        id: 'v60-s2',
        stepNumber: 2,
        title: 'Pulse Pouring 2 Tahap',
        stageTag: 'Ekstraksi Filter',
        summary: 'Tuang bertahap hingga total 225ml pada menit 2:00.',
        durationSec: 90,
        params: [
          { label: 'Pour 2', value: 'hingga 135ml' },
          { label: 'Pour 3', value: 'hingga 225ml' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Penuangan Tengah',
            detail:
              'Pada 0:35 tuang melingkar halus hingga 135ml, pertahankan ketinggian air stabil.',
          },
          {
            code: 'b.',
            title: 'Penuangan Akhir',
            detail:
              'Pada 1:15 tuang kembali hingga total 225ml dan tunggu drawdown selesai.',
          },
        ],
      },
      {
        id: 'v60-s3',
        stepNumber: 3,
        title: 'Swirl Server & Saji',
        stageTag: 'Penyajian',
        summary: 'Drawdown selesai di 2:45–3:00, swirl server sebelum dituang.',
        durationSec: 45,
        params: [
          { label: 'Total Waktu', value: '2:50 - 3:00' },
          { label: 'Rasio', value: '1:15' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Homogenisasi Rasa',
            detail:
              'Putar server perlahan 3 kali untuk menyatukan lapisan ekstraksi, lalu tuang ke gelas saji.',
          },
        ],
      },
    ],
  },
  {
    id: 'kopi-susu-pandan',
    code: 'Resep Baku No. 04',
    name: 'Kopi Susu Pandan Wangi',
    subtitle: 'Aroma Pandan Suji Asli, Creamy Gurih & Manis Lembut',
    category: 'cold-signature',
    categoryLabel: 'Cold Signature',
    categoryIcon: 'eco',
    brewTimeSec: 90,
    brewTimeLabel: '90 detik',
    popularity: 2,
    tags: 'cold-signature pandan wangi susu cold signature suji manis creamy dingin',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBAbpFeJFxfx4VoQThOTCZT7y8lzMDTwbRceH6D6INHHXu84T6StGDFe-2Qxp3i7ZBLNNYHicgYblVcBxjWdN-suC7KtJAe88gC1iuzoliMcOH55YFN_XrXWpp31Hf7G3aA1vx1UHVtX5V9oh16wd60RzCB3W7WgXLv8BN4WhhRlrIqQIUvXOQCncAjYhmqFSMrMB0YLozJsbfZp6fscvEU7Gn8uex68ZPqRwupyw',
    isBookmarked: false,
    metrics: [
      { label: 'Kopi', value: '18g' },
      { label: 'Rasio', value: '1:2' },
      { label: 'Pandan', value: '15ml' },
    ],
    ingredients: [
      {
        id: 'pd-1',
        name: 'Biji Espresso House Blend',
        amount: '18',
        unit: 'gr',
        sourceNote: 'Double Shot Espresso 36ml',
        linkedStockId: 'stk-002',
      },
      {
        id: 'pd-2',
        name: 'Fresh Milk Pasteurisasi',
        amount: '110',
        unit: 'ml',
        sourceNote: 'Chiller Bawah Bar',
        linkedStockId: 'stk-001',
      },
      {
        id: 'pd-3',
        name: 'Sirup Pandan Suji Alami',
        amount: '15',
        unit: 'ml',
        sourceNote: 'Dispenser Sirup Bar',
      },
      {
        id: 'pd-4',
        name: 'Es Batu Kristal Tube',
        amount: '140',
        unit: 'gr',
        sourceNote: 'Ice Bin Meja Bar',
        linkedStockId: 'stk-006',
      },
    ],
    steps: [
      {
        id: 'pd-s1',
        stepNumber: 1,
        title: 'Persiapan Sirup Pandan & Es',
        stageTag: 'Base Cup',
        summary: 'Takar 15ml sirup pandan suji dan isi es kristal 140g.',
        durationSec: 25,
        params: [
          { label: 'Pandan', value: '15ml' },
          { label: 'Es Batu', value: '140g' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Dosing Pandan',
            detail: 'Tuang 15ml sirup pandan ke dasar cup 16oz.',
          },
        ],
      },
      {
        id: 'pd-s2',
        stepNumber: 2,
        title: 'Ekstraksi Espresso 1:2',
        stageTag: 'Mesin Espresso',
        summary: 'Ekstrak 18g in menjadi 36ml espresso hangat.',
        durationSec: 30,
        params: [
          { label: 'Dosis', value: '18g' },
          { label: 'Yield', value: '36ml' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Ekstraksi Presisi',
            detail: 'Jalankan pompa 26 detik untuk body manis seimbang.',
          },
        ],
      },
      {
        id: 'pd-s3',
        stepNumber: 3,
        title: 'Layer Susu & Garnish Pandan',
        stageTag: 'Finishing',
        summary: 'Tuang susu dingin, float espresso, dan beri daun pandan.',
        durationSec: 35,
        params: [
          { label: 'Susu', value: '110ml' },
          { label: 'Garnish', value: 'Daun Pandan' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Garnish & Saji',
            detail: 'Sematkan potongan daun pandan segar di bibir cup.',
          },
        ],
      },
    ],
  },
  {
    id: 'americano-dingin',
    code: 'Resep Baku No. 05',
    name: 'Americano Dingin (Iced Long Black)',
    subtitle: 'Clean Body, Bright Acidity & Refreshing Cocoa Finish',
    category: 'espresso-core',
    categoryLabel: 'Classic Espresso',
    categoryIcon: 'ac_unit',
    brewTimeSec: 60,
    brewTimeLabel: '60 detik',
    popularity: 1,
    tags: 'espresso-core americano dingin iced long black espresso air dingin cocoa segar classic',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcDpQNV6v6QS-bO6HRgKsUiIWYfgcpRMUowCm4IiAwdkEiPOltNX1FibvASzJ5XHFI1DCt5qrDcAOVUKTHIB7DzycXcWECqXFKCzj5zfyeU56tAm7KFxtUojS-CtQjQNc-cLUCcz-IbEsHGy_08238ToJjp3Clb7OHWTakzgm-TM9AS58SwpnqmWyaI_ydi-klHEUlX-DkB8Vb4JUa-_8bKBZ_cu4--2Rv2dkVjbY',
    isBookmarked: false,
    metrics: [
      { label: 'Dosis In', value: '18g' },
      { label: 'Espresso', value: '36ml' },
      { label: 'Air Dingin', value: '160ml' },
    ],
    ingredients: [
      {
        id: 'am-1',
        name: 'Biji Espresso House Blend',
        amount: '18',
        unit: 'gr',
        sourceNote: 'Double Shot Espresso 36ml',
        linkedStockId: 'stk-002',
      },
      {
        id: 'am-2',
        name: 'Es Batu Kristal Tube',
        amount: '140',
        unit: 'gr',
        sourceNote: 'Ice Bin Meja Bar',
        linkedStockId: 'stk-006',
      },
    ],
    steps: [
      {
        id: 'am-s1',
        stepNumber: 1,
        title: 'Siapkan Air Dingin & Es',
        stageTag: 'Base Cup',
        summary: 'Isi 160ml air mineral dingin dan 140g es batu kristal.',
        durationSec: 15,
        params: [
          { label: 'Air', value: '160ml' },
          { label: 'Es Batu', value: '140g' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Base Long Black',
            detail: 'Masukkan es terlebih dahulu agar suhu cepat turun saat espresso dituang.',
          },
        ],
      },
      {
        id: 'am-s2',
        stepNumber: 2,
        title: 'Ekstraksi Double Shot',
        stageTag: 'Mesin Espresso',
        summary: 'Ekstrak 36ml espresso langsung ke sloki atau pitcher kecil.',
        durationSec: 28,
        params: [
          { label: 'Dosis', value: '18g' },
          { label: 'Yield', value: '36ml' },
        ],
        subSteps: [
          {
            code: 'a.',
            title: 'Jaga Crema',
            detail: 'Tuang perlahan ke atas air es agar lapisan crema tetap utuh di permukaan.',
          },
        ],
      },
      {
        id: 'am-s3',
        stepNumber: 3,
        title: 'Final QC & Handover',
        stageTag: 'Penyajian',
        summary: 'Tutup dengan sip-lid dan siap disajikan ke counter.',
        durationSec: 17,
        params: [{ label: 'Cup', value: '14oz Clear' }],
        subSteps: [
          {
            code: 'a.',
            title: 'Serahkan ke Counter',
            detail: 'Pastikan cup bersih dan label pesanan terpasang rapi.',
          },
        ],
      },
    ],
  },
];

export const INITIAL_STOCK_ITEMS: StockItem[] = [
  {
    id: 'stk-001',
    code: 'STK-001',
    name: 'Fresh Milk Pasteurisasi',
    subtitle: 'Produk Susu & Dairy Barista',
    category: 'Susu & Dairy',
    quantity: 12,
    unit: 'Liter',
    storage: 'kulkas',
    storageLabel: 'Kulkas Bar (Chiller)',
    storageDetail: 'Rak Bawah Barista 1',
    expiryDays: 2,
    expiryUnit: 'Hari',
    statusLabel: 'Perlu Restock',
    statusTone: 'warning',
    notes:
      'Karton dibuka kemarin sore oleh Shift Bar 2. Prioritaskan untuk pesanan Iced Latte & Hot Cappuccino pagi ini agar habis sebelum restock jam 14:00.',
    lastAudit: 'Dimas (Head Barista) • Kemarin 17:45 WIB',
    isPriority: true,
  },
  {
    id: 'stk-002',
    code: 'STK-002',
    name: 'House Blend Gayo & Robusta',
    subtitle: 'Biji Kopi Sangrai (Whole Bean)',
    category: 'Biji Kopi',
    quantity: 4500,
    unit: 'g',
    storage: 'dry-storage',
    storageLabel: 'Dry Storage / Rak Biji',
    storageDetail: 'Ruang suhu sejuk 22°C',
    expiryDays: 21,
    expiryUnit: 'Hari',
    statusLabel: 'Tersedia',
    statusTone: 'ok',
    notes:
      'Roast date 10 hari lalu. Simpan dalam wadah kedap udara dengan degassing valve.',
    lastAudit: 'Farhan (Barista) • Hari ini 08:15 WIB',
  },
  {
    id: 'stk-003',
    code: 'STK-003',
    name: 'Sirup Gula Aren Nira Murni',
    subtitle: 'Sirup & Pemanis Signature Bar',
    category: 'Sirup & Pemanis',
    quantity: 1800,
    unit: 'ml',
    storage: 'kulkas',
    storageLabel: 'Kulkas Bar (Chiller)',
    storageDetail: 'Botol Dispenser Pump',
    expiryDays: 2,
    expiryUnit: 'Hari',
    statusLabel: 'Perlu Stok',
    statusTone: 'warning',
    notes:
      'Kekentalan Brix 65 terkalibrasi. Segera masak batch gula aren baru sore ini.',
    lastAudit: 'Dian (Shift Sore) • Kemarin 19:00 WIB',
    isPriority: true,
  },
  {
    id: 'stk-004',
    code: 'STK-004',
    name: 'Aceh Gayo Anaerobic Natural',
    subtitle: 'Manual Brew Specialty Coffee',
    category: 'Biji Kopi',
    quantity: 850,
    unit: 'g',
    storage: 'dry-storage',
    storageLabel: 'Dry Storage / Rak Biji',
    storageDetail: 'Rak Single Origin Atas',
    expiryDays: 14,
    expiryUnit: 'Hari',
    statusLabel: 'Tersedia',
    statusTone: 'ok',
    notes: 'Untuk seduhan V60 & Kalita Wave. Jangan terkena sinar matahari langsung.',
    lastAudit: 'Dimas (Head Barista) • 2 hari lalu',
  },
  {
    id: 'stk-005',
    code: 'STK-005',
    name: 'Krimer Kental Manis & Evaporasi',
    subtitle: 'Campuran Kopi Susu Tradisional',
    category: 'Susu & Dairy',
    quantity: 8,
    unit: 'Kaleng',
    storage: 'dry-storage',
    storageLabel: 'Dry Storage / Rak Bar',
    storageDetail: 'Rak Logistik Bawah',
    expiryDays: 30,
    expiryUnit: 'Hari',
    statusLabel: 'Tersedia',
    statusTone: 'ok',
    notes: 'Squeeze bottle di meja bar diisi ulang setiap pembukaan shift pagi.',
    lastAudit: 'Dian (Shift Sore) • 3 hari lalu',
  },
  {
    id: 'stk-006',
    code: 'STK-006',
    name: 'Es Batu Kristal Tube Higienis',
    subtitle: 'Bahan Dingin & Frappe',
    category: 'Topping & Es',
    quantity: 15,
    unit: 'Kg',
    storage: 'freezer',
    storageLabel: 'Freezer Es',
    storageDetail: 'Suhu Sub-zero (-18°C)',
    expiryDays: 1,
    expiryUnit: 'Hari',
    statusLabel: 'Perlu Stok Harian',
    statusTone: 'daily',
    notes: 'Pengiriman es batu harian tiba pukul 07:30 dan 16:00 WIB.',
    lastAudit: 'Farhan (Barista) • Hari ini 07:45 WIB',
  },
];

export const formatIDR = (amount: number): string =>
  'Rp' + amount.toLocaleString('id-ID');
