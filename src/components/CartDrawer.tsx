import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types/cafe';
import { formatRupiah } from '../utils/formatCurrency';

export interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoApplied: boolean;
  selectedOutletName: string;
  orderSuccess: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  promoApplied,
  selectedOutletName,
  orderSuccess,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) {
    return null;
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.menu.price * item.quantity,
    0,
  );
  const discount = promoApplied ? Math.min(Math.round(subtotal * 0.25), 15000) : 0;
  const total = Math.max(subtotal - discount, 0);

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label="Keranjang pesanan">
      <div className="drawer-panel">
        <div className="drawer-header">
          <h3>Pesanan Kamu</h3>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Tutup keranjang"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-outlet-pill">
            Pick-up di: <strong>{selectedOutletName}</strong>
          </div>

          {orderSuccess ? (
            <div className="empty-state">
              <CheckCircle2
                size={46}
                color="#2e7d4f"
                style={{ margin: '0 auto 12px' }}
              />
              <h4>Pesanan Diterima!</h4>
              <p>
                Barista kami sedang meracik minumanmu di{' '}
                <strong>{selectedOutletName}</strong>. Silakan ambil dalam 10
                menit.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag
                size={40}
                style={{ margin: '0 auto 12px', opacity: 0.45 }}
              />
              <p>Keranjang masih kosong. Yuk pilih kopi favoritmu dulu!</p>
            </div>
          ) : (
            items.map(({ menu, quantity }) => (
              <div key={menu.id} className="cart-item">
                <div>
                  <h4>{menu.name}</h4>
                  <span>{formatRupiah(menu.price)} / gelas</span>
                </div>

                <div className="qty-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQuantity(menu.id, -1)}
                    aria-label={`Kurangi jumlah ${menu.name}`}
                  >
                    <Minus size={14} />
                  </button>
                  <strong>{quantity}</strong>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQuantity(menu.id, 1)}
                    aria-label={`Tambah jumlah ${menu.name}`}
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onRemoveItem(menu.id)}
                    aria-label={`Hapus ${menu.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !orderSuccess && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            {promoApplied && (
              <div className="summary-row" style={{ color: '#2e7d4f' }}>
                <span>Promo KENANGAN25</span>
                <span>-{formatRupiah(discount)}</span>
              </div>
            )}
            <div className="summary-row total">
              <span>Total Bayar</span>
              <span>{formatRupiah(total)}</span>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={onCheckout}
            >
              Pesan Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
