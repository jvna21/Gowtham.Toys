import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from './data/initialProducts';
import { CartItem, Product, ProductStyle, TouchDoodle } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryPuzzle } from './components/CategoryPuzzle';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { ToyBoxDrawer } from './components/ToyBoxDrawer';
import { SecretAdminModal } from './components/SecretAdminModal';
import { StoryAndFooter } from './components/StoryAndFooter';
import { TouchDoodles } from './components/TouchDoodles';

const CATALOG_STORAGE_KEY = 'gowtham_toys_catalog_v1';
const TOYBOX_STORAGE_KEY = 'gowtham_toys_box_v1';
const DOODLE_COLORS = ['#D7B059', '#5DA7CE', '#E5856E', '#433224'];

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.products) && parsed.products.length > 0) {
          return parsed.products;
        }
      }
    } catch {
      // Fallback to initial products
    }
    return INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.categories) && parsed.categories.length > 0) {
          return parsed.categories;
        }
      }
    } catch {
      // Fallback to initial categories
    }
    return INITIAL_CATEGORIES;
  });

  const [adminPin, setAdminPin] = useState<string>(() => {
    try {
      const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.adminPin === 'string' && parsed.adminPin.length >= 4) {
          return parsed.adminPin;
        }
      }
    } catch {
      // Fallback to default PIN 2026
    }
    return '2026';
  });

  const [toyBox, setToyBox] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(TOYBOX_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Empty toy box
    }
    return [];
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProduct, setActiveModalProduct] = useState<{
    product: Product;
    initialStyleId: string;
  } | null>(null);
  const [toyBoxOpen, setToyBoxOpen] = useState<boolean>(false);
  const [secretAdminOpen, setSecretAdminOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [doodles, setDoodles] = useState<TouchDoodle[]>([]);

  const doodleIdRef = useRef(0);
  const keyBufferRef = useRef('');
  const toastTimerRef = useRef<number | null>(null);

  // Persist catalog state
  useEffect(() => {
    try {
      localStorage.setItem(
        CATALOG_STORAGE_KEY,
        JSON.stringify({ products, categories, adminPin })
      );
    } catch {
      // Storage quota ignored gracefully
    }
  }, [products, categories, adminPin]);

  // Persist Toy Box items
  useEffect(() => {
    try {
      localStorage.setItem(TOYBOX_STORAGE_KEY, JSON.stringify(toyBox));
    } catch {
      // Ignore storage failures
    }
  }, [toyBox]);

  // Global touch/click doodle popper (only on actual user touch/click)
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const count = Math.random() > 0.45 ? 2 : 1;
      const spawned: TouchDoodle[] = [];

      for (let i = 0; i < count; i++) {
        doodleIdRef.current += 1;
        const offsetX = i === 0 ? 0 : (Math.random() - 0.5) * 44;
        const offsetY = i === 0 ? 0 : (Math.random() - 0.5) * 32;
        spawned.push({
          id: doodleIdRef.current,
          x: e.clientX + offsetX,
          y: e.clientY + offsetY,
          variant: Math.floor(Math.random() * 6),
          color: DOODLE_COLORS[Math.floor(Math.random() * DOODLE_COLORS.length)],
          rotation: Math.round((Math.random() - 0.5) * 28),
          size: 38 + Math.floor(Math.random() * 14),
        });
      }

      setDoodles((prev) => [...prev.slice(-14), ...spawned]);

      window.setTimeout(() => {
        const ids = new Set(spawned.map((s) => s.id));
        setDoodles((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 780);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  // Global keyboard listener for secret "gowadmin" sequence
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');
      if (isTyping) return;

      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        keyBufferRef.current = (keyBufferRef.current + e.key.toLowerCase()).slice(-12);
        if (keyBufferRef.current.endsWith('gowadmin')) {
          keyBufferRef.current = '';
          setSecretAdminOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToyBoxToast = useCallback(() => {
    setToastMessage('added to your toy box 🫶🏻');
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const handleAddToToyBox = useCallback(
    (product: Product, style: ProductStyle, quantity = 1) => {
      if (style.soldOut) return;
      setToyBox((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.styleId === style.id
        );
        if (existingIndex > -1) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + quantity,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            styleId: style.id,
            productName: product.name,
            styleName: style.name,
            image: style.image,
            price: style.price,
            quantity,
          },
        ];
      });
      showToyBoxToast();
    },
    [showToyBoxToast]
  );

  const handleUpdateCartQuantity = (
    productId: string,
    styleId: string,
    delta: number
  ) => {
    setToyBox((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.styleId === styleId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, styleId: string) => {
    setToyBox((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.styleId === styleId)
      )
    );
  };

  const handleResetDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setCategories(INITIAL_CATEGORIES);
    setAdminPin('2026');
    localStorage.removeItem(CATALOG_STORAGE_KEY);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch =
        selectedCategory === 'All' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.styles.some((s) => s.name.toLowerCase().includes(q))
      );
    });
  }, [products, selectedCategory, searchQuery]);

  const totalToyBoxCount = toyBox.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToCatalogWithCategory = (category: string) => {
    setSelectedCategory(category);
    const el = document.getElementById('catalog');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FDF6E9] text-[#433224] font-body selection:bg-[#D7B059]/40">
      {/* Touch-only Hand-drawn Doodles */}
      <TouchDoodles doodles={doodles} />

      <Header
        cartCount={totalToyBoxCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenToyBox={() => setToyBoxOpen(true)}
        onTriggerSecretAdmin={() => setSecretAdminOpen(true)}
        onSelectCategory={setSelectedCategory}
      />

      <main>
        <Hero
          onShopAll={() => scrollToCatalogWithCategory('All')}
          onShopNotebooks={() =>
            scrollToCatalogWithCategory('Notebooks & Diaries')
          }
        />

        <CategoryPuzzle
          categories={categories}
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Toy Catalog Section */}
        <section id="catalog" className="py-10 sm:py-14 bg-[#FDF6E9]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6E5A49]">
                  Gowtham Toys Collection
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#433224]">
                  {selectedCategory === 'All'
                    ? 'All Toys & Diaries'
                    : selectedCategory}
                </h2>
              </div>

              {/* Interactive Category Filter Bar */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#FAF0DC] p-1.5 border border-[#E7DBC3]">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === 'All'
                      ? 'bg-[#433224] text-[#FDF6E9] shadow-2xs'
                      : 'text-[#6E5A49] hover:text-[#433224]'
                  }`}
                >
                  All Toys
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedCategory === cat
                        ? 'bg-[#433224] text-[#FDF6E9] shadow-2xs'
                        : 'text-[#6E5A49] hover:text-[#433224]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-10 text-center">
                <p className="font-display text-lg font-bold text-[#433224]">
                  No toys matched "{searchQuery}"
                </p>
                <p className="mt-1 text-sm text-[#6E5A49]">
                  Try clearing your search or switching back to all toys.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-4 rounded-full bg-[#433224] px-5 py-2 text-xs font-semibold text-[#FDF6E9]"
                >
                  Show All Toys
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenProduct={(prod, styleId) =>
                      setActiveModalProduct({
                        product: prod,
                        initialStyleId: styleId,
                      })
                    }
                    onAddToToyBox={(prod, style) =>
                      handleAddToToyBox(prod, style, 1)
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <StoryAndFooter onOpenToyBox={() => setToyBoxOpen(true)} />
      </main>

      {/* Product Selling Page Modal */}
      <ProductModal
        product={activeModalProduct?.product || null}
        initialStyleId={activeModalProduct?.initialStyleId}
        onClose={() => setActiveModalProduct(null)}
        onAddToToyBox={handleAddToToyBox}
      />

      {/* Toy Box Drawer */}
      <ToyBoxDrawer
        isOpen={toyBoxOpen}
        items={toyBox}
        onClose={() => setToyBoxOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearToyBox={() => setToyBox([])}
      />

      {/* Secret PIN-locked Admin Editor */}
      <SecretAdminModal
        isOpen={secretAdminOpen}
        products={products}
        categories={categories}
        adminPin={adminPin}
        onClose={() => setSecretAdminOpen(false)}
        onUpdateProducts={setProducts}
        onUpdateCategories={setCategories}
        onUpdatePin={setAdminPin}
        onResetDefaults={handleResetDefaults}
      />

      {/* Toy Box Notification Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#433224] px-6 py-3 text-sm font-semibold text-[#FDF6E9] shadow-xl border border-[#D7B059]/60 whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
