import { Heart, Plus } from 'lucide-react';
import type { MenuItem } from '../types/cafe';
import { formatRupiah } from '../utils/formatCurrency';
import { ProductImage } from './ProductImage';

export interface MenuCardProps {
  item: MenuItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuCard({
  item,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}: MenuCardProps) {
  return (
    <article className="menu-card">
      <div className="menu-card-top">
        {item.badge && <span className="menu-badge">{item.badge}</span>}
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(item.id)}
          aria-label={`Tandai ${item.name} sebagai favorit`}
        >
          <Heart
            size={16}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>

        <ProductImage
          src={item.imageUrl}
          alt={item.name}
          variant="card"
        />
      </div>

      <div className="menu-meta">
        <span>{item.category}</span>
        <span>{item.calories}</span>
      </div>

      <h3>{item.name}</h3>
      <p className="menu-desc">{item.description}</p>
      <span className="menu-note">{item.sweetnessNote}</span>

      <div className="menu-card-footer">
        <div className="price-group">
          <strong>{formatRupiah(item.price)}</strong>
          {item.originalPrice && <s>{formatRupiah(item.originalPrice)}</s>}
        </div>

        <button
          type="button"
          className="add-btn"
          onClick={() => onAddToCart(item)}
        >
          <Plus size={16} /> Tambah
        </button>
      </div>
    </article>
  );
}
