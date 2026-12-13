# Kopi Kenangan — Cafe Website (React + TypeScript)

Website kafe bertema **Kopi Kenangan** yang dibangun menggunakan **React**, **TypeScript**, dan **Vite**, dengan tampilan yang dipisahkan per komponen serta penggunaan `props` bertipe TypeScript di setiap komponen.

## Fitur Utama
- **Menu Interaktif**: Daftar 12 menu resmi Kopi Kenangan beserta foto produk, filter kategori (`Semua`, `Kopi Susu`, `Signature`, `Non-Kopi`, `Pastry`), pencarian menu, dan fitur favorit.
- **Promo & Keranjang Pesanan**: Aktivasi kode promo `KENANGAN25` (diskon 25% maks. Rp15.000) dengan *drawer* keranjang belanja interaktif.
- **Lokasi Outlet (Termasuk Tanjungpinang)**: Menampilkan outlet di **Tanjungpinang** (Bintan Center, Ruko Batu X, Raya Dompak) beserta kota lainnya dengan filter kota dan pemilihan outlet pick-up.
- **Komponen Modular dengan Props**:
  - `Navbar` (`NavbarProps`)
  - `HeroSection` (`HeroSectionProps`)
  - `PromoBanner` (`PromoBannerProps`)
  - `MenuSection` (`MenuSectionProps`) & `MenuCard` (`MenuCardProps`)
  - `ProductImage` (`ProductImageProps`)
  - `SectionHeader` (`SectionHeaderProps`)
  - `StorySection` (`StorySectionProps`)
  - `OutletSection` (`OutletSectionProps`) & `OutletCard` (`OutletCardProps`)
  - `TestimonialSection` (`TestimonialSectionProps`) & `TestimonialCard` (`TestimonialCardProps`)
  - `CartDrawer` (`CartDrawerProps`)
  - `Footer` (`FooterProps`)

## Cara Menjalankan
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run build
npm run lint
```
