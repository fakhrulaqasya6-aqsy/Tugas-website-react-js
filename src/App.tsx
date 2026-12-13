import { useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OutletSection } from './components/OutletSection';
import { PromoBanner } from './components/PromoBanner';
import { StorySection } from './components/StorySection';
import { TestimonialSection } from './components/TestimonialSection';
import {
  ACTIVE_PROMO,
  MENU_ITEMS,
  OUTLETS,
  STORY_HIGHLIGHTS,
  TESTIMONIALS,
} from './data/cafeData';
import type { CartItem, MenuCategory, MenuItem, OutletItem } from './types/cafe';

export function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['kk-mantan']);
  const [promoApplied, setPromoApplied] = useState(false);

  const [selectedCity, setSelectedCity] = useState('Semua Kota');
  const [selectedOutletId, setSelectedOutletId] = useState(OUTLETS[0].id);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const filteredMenu = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const cities = useMemo(
    () => ['Semua Kota', ...new Set(OUTLETS.map((outlet) => outlet.city))],
    [],
  );

  const filteredOutlets = useMemo(() => {
    if (selectedCity === 'Semua Kota') {
      return OUTLETS;
    }
    return OUTLETS.filter((outlet) => outlet.city === selectedCity);
  }, [selectedCity]);

  const selectedOutlet =
    OUTLETS.find((outlet) => outlet.id === selectedOutletId) ?? OUTLETS[0];

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  };

  const handleAddToCart = (item: MenuItem) => {
    setOrderSuccess(false);
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.menu.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.menu.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { menu: item, quantity: 1 }];
    });
    showToast(`${item.name} ditambahkan ke pesanan`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.menu.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.menu.id !== id));
  };

  const handleApplyPromo = () => {
    setPromoApplied((prev) => {
      const next = !prev;
      showToast(
        next
          ? `Kode promo ${ACTIVE_PROMO.code} diaktifkan!`
          : 'Promo dinonaktifkan',
      );
      return next;
    });
  };

  const handleSelectOutlet = (outlet: OutletItem) => {
    setSelectedOutletId(outlet.id);
    showToast(`Outlet pick-up dipilih: ${outlet.name}`);
  };

  const handleCheckout = () => {
    setOrderSuccess(true);
    setCartItems([]);
  };

  const handleExploreMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navbar
        brandName="Kopi Kenangan"
        tagline="Indonesia Specialty Coffee"
        cartCount={totalCartCount}
        onOpenCart={() => {
          setOrderSuccess(false);
          setIsCartOpen(true);
        }}
      />

      <main>
        <HeroSection
          featuredDrink={MENU_ITEMS[0]}
          onExploreMenu={handleExploreMenu}
          onQuickOrder={(item) => {
            handleAddToCart(item);
            setIsCartOpen(true);
          }}
        />

        <PromoBanner
          promo={ACTIVE_PROMO}
          isApplied={promoApplied}
          onApplyPromo={handleApplyPromo}
        />

        <MenuSection
          items={filteredMenu}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          favoriteIds={favoriteIds}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
        />

        <StorySection highlights={STORY_HIGHLIGHTS} />

        <OutletSection
          outlets={filteredOutlets}
          cities={cities}
          selectedCity={selectedCity}
          selectedOutletId={selectedOutletId}
          onCityChange={setSelectedCity}
          onSelectOutlet={handleSelectOutlet}
        />

        <TestimonialSection reviews={TESTIMONIALS} />
      </main>

      <Footer
        brandName="Kopi Kenangan"
        year={2026}
        instagramHandle="@kopikenangan.id"
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        promoApplied={promoApplied}
        selectedOutletName={selectedOutlet.name}
        orderSuccess={orderSuccess}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  );
}

export default App;
