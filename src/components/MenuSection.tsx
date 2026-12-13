import { Search } from 'lucide-react';
import type { MenuCategory, MenuItem } from '../types/cafe';
import { MENU_CATEGORIES } from '../data/cafeData';
import { MenuCard } from './MenuCard';
import { SectionHeader } from './SectionHeader';

export interface MenuSectionProps {
  items: MenuItem[];
  selectedCategory: MenuCategory;
  searchQuery: string;
  favoriteIds: string[];
  onCategoryChange: (category: MenuCategory) => void;
  onSearchChange: (query: string) => void;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuSection({
  items,
  selectedCategory,
  searchQuery,
  favoriteIds,
  onCategoryChange,
  onSearchChange,
  onToggleFavorite,
  onAddToCart,
}: MenuSectionProps) {
  return (
    <section id="menu" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Menu Pilihan"
          title="Racikan Spesial untuk Setiap Suasana"
          subtitle="Pilih kopi susu gula aren favoritmu, minuman non-kopi yang menyegarkan, atau pastry hangat teman nongkrong."
        />

        <div className="menu-controls">
          <div className="category-pills" role="tablist" aria-label="Kategori menu">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`pill-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => onCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={17} />
            <input
              type="search"
              className="search-input"
              placeholder="Cari menu, misal: Mantan..."
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              aria-label="Cari menu Kopi Kenangan"
            />
          </div>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <p>
              Menu yang kamu cari belum ditemukan. Coba kata kunci lain atau
              pilih kategori <strong>Semua</strong>.
            </p>
          </div>
        ) : (
          <div className="menu-grid">
            {items.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                isFavorite={favoriteIds.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
