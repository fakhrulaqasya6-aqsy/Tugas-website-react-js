import type { OutletItem } from '../types/cafe';
import { OutletCard } from './OutletCard';
import { SectionHeader } from './SectionHeader';

export interface OutletSectionProps {
  outlets: OutletItem[];
  cities: string[];
  selectedCity: string;
  selectedOutletId: string;
  onCityChange: (city: string) => void;
  onSelectOutlet: (outlet: OutletItem) => void;
}

export function OutletSection({
  outlets,
  cities,
  selectedCity,
  selectedOutletId,
  onCityChange,
  onSelectOutlet,
}: OutletSectionProps) {
  return (
    <section id="outlet" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Lokasi Gerai"
          title="Temukan Outlet Kopi Kenangan Terdekat"
          subtitle="Pilih gerai favoritmu untuk pick-up cepat tanpa antre atau tempat nyaman menyelesaikan tugas."
        />

        <div className="menu-controls">
          <div className="category-pills" role="tablist" aria-label="Filter kota outlet">
            {cities.map((city) => (
              <button
                key={city}
                type="button"
                role="tab"
                aria-selected={selectedCity === city}
                className={`pill-btn ${selectedCity === city ? 'active' : ''}`}
                onClick={() => onCityChange(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div className="outlet-grid">
          {outlets.map((outlet) => (
            <OutletCard
              key={outlet.id}
              outlet={outlet}
              isSelected={selectedOutletId === outlet.id}
              onSelectOutlet={onSelectOutlet}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
