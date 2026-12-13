import { Check, Tag } from 'lucide-react';
import type { PromoInfo } from '../types/cafe';

export interface PromoBannerProps {
  promo: PromoInfo;
  isApplied: boolean;
  onApplyPromo: () => void;
}

export function PromoBanner({
  promo,
  isApplied,
  onApplyPromo,
}: PromoBannerProps) {
  return (
    <section className="promo-wrap" aria-label="Promo spesial">
      <div className="container">
        <div className="promo-card">
          <div className="promo-info">
            <span className="promo-badge">{promo.discountLabel}</span>
            <h3>{promo.title}</h3>
            <p>
              {promo.subtitle} • <span>{promo.validUntil}</span>
            </p>
          </div>

          <div className="promo-action">
            <div className="promo-code-box" aria-label="Kode promo">
              {promo.code}
            </div>
            <button
              type="button"
              className={`btn-promo ${isApplied ? 'applied' : ''}`}
              onClick={onApplyPromo}
            >
              {isApplied ? (
                <>
                  <Check size={16} /> Promo Dipakai
                </>
              ) : (
                <>
                  <Tag size={16} /> Pakai Promo
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
