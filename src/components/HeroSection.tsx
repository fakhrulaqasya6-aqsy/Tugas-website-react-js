import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import type { MenuItem } from '../types/cafe';
import { formatRupiah } from '../utils/formatCurrency';
import { ProductImage } from './ProductImage';

export interface HeroSectionProps {
  featuredDrink: MenuItem;
  onExploreMenu: () => void;
  onQuickOrder: (item: MenuItem) => void;
}

export function HeroSection({
  featuredDrink,
  onExploreMenu,
  onQuickOrder,
}: HeroSectionProps) {
  return (
    <section id="beranda" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} /> Kopi Susu Gula Aren Asli Indonesia
          </span>
          <h1 className="hero-title">
            Setiap Tegukan Punya <span>Kenangan</span> Tersendiri.
          </h1>
          <p className="hero-desc">
            Diracik dari 100% biji kopi Arabika Nusantara, susu segar pilihan,
            dan gula aren organik untuk menemani hari kuliah, kerja, hingga
            momen santai kamu.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={onExploreMenu}
            >
              Jelajahi Menu <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onQuickOrder(featuredDrink)}
            >
              Pesan {featuredDrink.name}
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>850+</strong>
              <span>Outlet di Indonesia</span>
            </div>
            <div className="hero-stat">
              <strong>100%</strong>
              <span>Biji Kopi Lokal</span>
            </div>
            <div className="hero-stat">
              <strong>4.9 / 5</strong>
              <span>Rating Pelanggan</span>
            </div>
          </div>
        </div>

        <aside className="hero-showcase" aria-label="Menu unggulan">
          <span className="showcase-tag">
            <Flame size={14} /> Best Seller Sepanjang Masa
          </span>

          <div className="showcase-art">
            <ProductImage
              src={featuredDrink.imageUrl}
              alt={featuredDrink.name}
              variant="hero"
            />
          </div>

          <div className="showcase-footer">
            <div>
              <h3>{featuredDrink.name}</h3>
              <p>{featuredDrink.sweetnessNote}</p>
            </div>
            <div className="showcase-price">
              <strong>{formatRupiah(featuredDrink.price)}</strong>
              <span style={{ fontSize: '0.78rem', opacity: 0.78 }}>
                {featuredDrink.calories}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
