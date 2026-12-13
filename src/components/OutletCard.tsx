import { Clock, MapPin } from 'lucide-react';
import type { OutletItem } from '../types/cafe';

export interface OutletCardProps {
  outlet: OutletItem;
  isSelected: boolean;
  onSelectOutlet: (outlet: OutletItem) => void;
}

export function OutletCard({
  outlet,
  isSelected,
  onSelectOutlet,
}: OutletCardProps) {
  return (
    <article className={`outlet-card ${isSelected ? 'selected' : ''}`}>
      <div className="outlet-head">
        <div>
          <span className="outlet-city">{outlet.city}</span>
          <h3>{outlet.name}</h3>
        </div>
        <span className={`status-pill ${outlet.isOpen ? 'open' : 'closed'}`}>
          {outlet.isOpen ? 'Buka Sekarang' : 'Tutup'}
        </span>
      </div>

      <div className="outlet-detail">
        <div className="outlet-detail-row">
          <MapPin size={16} />
          <span>{outlet.address}</span>
        </div>
        <div className="outlet-detail-row">
          <Clock size={16} />
          <span>{outlet.hours}</span>
        </div>
      </div>

      <div className="outlet-features">
        {outlet.features.map((feature) => (
          <span key={feature} className="feature-tag">
            {feature}
          </span>
        ))}
      </div>

      <button
        type="button"
        className="outlet-btn"
        onClick={() => onSelectOutlet(outlet)}
      >
        {isSelected ? 'Outlet Pick-Up Terpilih' : 'Pilih Outlet Ini'}
      </button>
    </article>
  );
}
