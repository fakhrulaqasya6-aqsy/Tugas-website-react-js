import type {
  MenuCategory,
  MenuItem,
  OutletItem,
  PromoInfo,
  StoryHighlight,
  TestimonialItem,
} from '../types/cafe';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Semua',
  'Kopi Susu',
  'Signature',
  'Non-Kopi',
  'Pastry',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kk-mantan',
    name: 'Kopi Kenangan Mantan',
    category: 'Kopi Susu',
    price: 24000,
    description:
      'Menu ikonik perpaduan espresso 100% Arabika, susu segar, dan gula aren asli yang lembut serta seimbang.',
    badge: 'Terlaris #1',
    calories: '180 kkal',
    sweetnessNote: 'Gula Aren Asli Indonesia',
    imageUrl: '/images/menu/kk-mantan.jpg',
  },
  {
    id: 'black-aren',
    name: 'Kopi Susu Black Aren',
    category: 'Kopi Susu',
    price: 25000,
    description:
      'Varian kopi susu favorit dengan takaran gula aren hitam yang lebih pekat dan aroma karamel kuat.',
    badge: 'Aren Lebih Pekat',
    calories: '190 kkal',
    sweetnessNote: 'Dark Palm Sugar Blend',
    imageUrl: '/images/menu/black-aren.jpg',
  },
  {
    id: 'creamy-aren',
    name: 'Creamy Aren Latte',
    category: 'Signature',
    price: 26000,
    description:
      'Espresso halus berpadu susu creamy ekstra lembut dan manis alami gula aren pilihan.',
    calories: '210 kkal',
    sweetnessNote: 'Extra Creamy Texture',
    imageUrl: '/images/menu/creamy-aren.jpg',
  },
  {
    id: 'dua-shot',
    name: 'Dua Shot Iced Shaken',
    category: 'Signature',
    price: 30000,
    description:
      'Double shot espresso yang dikocok dingin dengan es batu dan susu segar untuk fokus maksimal.',
    badge: 'Favorit Barista',
    calories: '175 kkal',
    sweetnessNote: 'Double Shot Espresso',
    imageUrl: '/images/menu/dua-shot.jpg',
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Signature',
    price: 32000,
    description:
      'Lapisan susu segar dingin, espresso pilihan, dan drizzle saus karamel manis yang harum.',
    calories: '230 kkal',
    sweetnessNote: 'Salted Caramel Drizzle',
    imageUrl: '/images/menu/caramel-macchiato.jpg',
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Kopi Susu',
    price: 20000,
    description:
      'Seduhan espresso murni dengan air dingin menyegarkan, bebas gula dengan aftertaste cokelat ringan.',
    calories: '15 kkal',
    sweetnessNote: 'Tanpa Gula (0% Sugar)',
    imageUrl: '/images/menu/americano.jpg',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'Non-Kopi',
    price: 27000,
    description:
      'Racikan bubuk matcha autentik berpadu susu segar dingin yang creamy dan menenangkan.',
    badge: 'Non-Kopi Hits',
    calories: '210 kkal',
    sweetnessNote: 'Pure Uji Matcha',
    imageUrl: '/images/menu/matcha-latte.jpg',
  },
  {
    id: 'og-thai-tea',
    name: 'OG Thai Tea',
    category: 'Non-Kopi',
    price: 24000,
    description:
      'Teh Thailand seduh pekat khas kedai kopi dengan susu kental creamy dan es batu melimpah.',
    calories: '220 kkal',
    sweetnessNote: 'Authentic Thai Tea',
    imageUrl: '/images/menu/og-thai-tea.jpg',
  },
  {
    id: 'milo-dinosaurus',
    name: 'Milo Dinosaurus',
    category: 'Non-Kopi',
    price: 24000,
    description:
      'Susu cokelat malt klasik dengan taburan bubuk Milo melimpah di atas es batu dingin.',
    calories: '250 kkal',
    sweetnessNote: 'Extra Malt Topping',
    imageUrl: '/images/menu/milo-dinosaurus.jpg',
  },
  {
    id: 'choco-croissant',
    name: 'Chocolate Croissant',
    category: 'Pastry',
    price: 23000,
    description:
      'Pastry berlapis renyah keemasan dengan isian cokelat gelap lumer di bagian tengah.',
    badge: 'Fresh Oven',
    calories: '290 kkal',
    sweetnessNote: 'Dark Chocolate Filling',
    imageUrl: '/images/menu/choco-croissant.jpg',
  },
  {
    id: 'roti-keju-manis',
    name: 'Roti Keju Manis',
    category: 'Pastry',
    price: 13000,
    description:
      'Roti bantal khas Kopi Kenangan yang lembut dengan taburan keju parut gurih dan krim manis.',
    calories: '220 kkal',
    sweetnessNote: 'Teman Pas Kopi Mantan',
    imageUrl: '/images/menu/roti-keju-manis.jpg',
  },
  {
    id: 'salt-bread',
    name: 'Salt Bread Original',
    category: 'Pastry',
    price: 15000,
    description:
      'Roti mentega panggang renyah di bagian bawah, lembut berongga di dalam dengan taburan sea salt.',
    calories: '215 kkal',
    sweetnessNote: 'Savory Butter & Sea Salt',
    imageUrl: '/images/menu/salt-bread.jpg',
  },
];

export const ACTIVE_PROMO: PromoInfo = {
  title: 'Ngopi Hemat Bareng Teman Kampus',
  subtitle:
    'Nikmati potongan 25% hingga Rp15.000 untuk seluruh varian Kopi Susu & Signature hari ini.',
  code: 'KENANGAN25',
  discountLabel: 'Diskon 25% (Maks. Rp15.000)',
  validUntil: 'Berlaku s/d 31 Desember 2026',
};

export const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    id: 'local-beans',
    icon: 'bean',
    title: '100% Biji Kopi Nusantara',
    description:
      'Dipetik langsung dari petani lokal Aceh Gayo, Flores, hingga Sidikalang dan disangrai segar setiap minggu.',
  },
  {
    id: 'palm-sugar',
    icon: 'droplet',
    title: 'Gula Aren Organik Pilihan',
    description:
      'Dimasak perlahan untuk menghasilkan rasa karamel lembut tanpa meninggalkan sensasi pahit berlebih.',
  },
  {
    id: 'fresh-brew',
    icon: 'sparkles',
    title: 'Disajikan Fresh by Order',
    description:
      'Setiap gelas diracik langsung saat pesanan masuk agar suhu, crema espresso, dan aromanya tetap prima.',
  },
];

export const OUTLETS: OutletItem[] = [
  {
    id: 'outlet-tpi-bintan-center',
    name: 'Kopi Kenangan - Bintan Center Tanjung Pinang',
    city: 'Tanjungpinang',
    address:
      'Jl. D. I. Panjaitan KM 9, Ruko Grand Bintan Center No. A 35, Air Raja, Kec. Tanjungpinang Timur, Tanjungpinang',
    hours: '07.00 – 22.00 WIB',
    isOpen: true,
    features: ['Wi-Fi Cepat', 'Area Kerja', 'Pick-Up & Delivery'],
  },
  {
    id: 'outlet-tpi-batu-x',
    name: 'Kopi Kenangan - Ruko Batu X Tanjung Pinang',
    city: 'Tanjungpinang',
    address:
      'Jl. Arah Tanjung Uban - Tanjung Pinang No. KM 10, Kawasan Ruko Batu 10, Kec. Tanjungpinang Timur, Tanjungpinang',
    hours: '07.00 – 22.00 WIB',
    isOpen: true,
    features: ['Dine-In & Takeaway', 'Area Nugas', 'Dekat Bandara RHF'],
  },
  {
    id: 'outlet-tpi-dompak',
    name: 'Kopi Kenangan - Raya Dompak Tanjung Pinang',
    city: 'Tanjungpinang',
    address:
      'Jl. Raya Dompak KM 8 / Batu IX, Kec. Bukit Bestari, Kota Tanjungpinang, Kepulauan Riau',
    hours: '07.30 – 22.00 WIB',
    isOpen: true,
    features: ['Akses Kampus & Dompak', 'QRIS & Cashless', 'Pick-Up Express'],
  },
  {
    id: 'outlet-senopati',
    name: 'Kopi Kenangan Flagship Senopati',
    city: 'Jakarta',
    address: 'Jl. Senopati No. 48, Kebayoran Baru, Jakarta Selatan',
    hours: '07.00 – 22.00 WIB',
    isOpen: true,
    features: ['Wi-Fi Cepat', 'Area Kerja', 'Stopkontak Meja'],
  },
  {
    id: 'outlet-dago',
    name: 'Kopi Kenangan Rumah Dago',
    city: 'Bandung',
    address: 'Jl. Ir. H. Juanda No. 112, Dago, Bandung',
    hours: '07.30 – 22.30 WIB',
    isOpen: true,
    features: ['Teras Outdoor', 'Wi-Fi Cepat', 'Parkir Luas'],
  },
  {
    id: 'outlet-tunjungan',
    name: 'Kopi Kenangan Tunjungan Hub',
    city: 'Surabaya',
    address: 'Jl. Tunjungan No. 65, Genteng, Surabaya',
    hours: '08.00 – 22.00 WIB',
    isOpen: true,
    features: ['Pick-Up Express', 'Ruang Diskusi', 'Indoor AC'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    customerName: 'Nadia Putri',
    role: 'Mahasiswi Teknik Informatika',
    favoriteDrink: 'Kopi Kenangan Mantan',
    rating: 5,
    quote:
      'Setiap ngerjain tugas di Tanjungpinang pasti pesan Kopi Kenangan Mantan less sugar. Rasa gula arennya pas banget, nggak bikin eneg.',
  },
  {
    id: 'rev-2',
    customerName: 'Raka Pratama',
    role: 'UI/UX Designer',
    favoriteDrink: 'Dua Shot Iced Shaken',
    rating: 5,
    quote:
      'Outlet Bintan Center KM 9 nyaman buat kerja remote. Wi-Fi lancar dan Dua Shot Iced Shaken-nya bikin fokus seharian.',
  },
  {
    id: 'rev-3',
    customerName: 'Salsa Maharani',
    role: 'Content Creator',
    favoriteDrink: 'Matcha Latte',
    rating: 5,
    quote:
      'Nggak cuma kopinya yang juara, Matcha Latte plus Roti Keju Manis atau Salt Bread-nya juga jadi combo favorit tiap sore.',
  },
];
