import { useState } from 'react';
import { Coffee, Menu, ShoppingBag, X } from 'lucide-react';

export interface NavbarProps {
  brandName: string;
  tagline: string;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Menu', href: '#menu' },
  { label: 'Cerita Kami', href: '#cerita' },
  { label: 'Outlet', href: '#outlet' },
  { label: 'Ulasan', href: '#ulasan' },
];

export function Navbar({
  brandName,
  tagline,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#beranda" className="brand-link">
          <span className="brand-mark">
            <Coffee size={21} />
          </span>
          <span className="brand-text">
            <strong>{brandName}</strong>
            <span>{tagline}</span>
          </span>
        </a>

        <nav
          className={`nav-links ${mobileOpen ? 'open' : ''}`}
          aria-label="Navigasi utama"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="cart-btn"
            onClick={onOpenCart}
            aria-label={`Buka keranjang pesanan, ${cartCount} item`}
          >
            <ShoppingBag size={17} />
            <span>Pesanan</span>
            <span className="cart-badge">{cartCount}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu navigasi"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
