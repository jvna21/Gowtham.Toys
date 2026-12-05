import React, { useRef, useState } from 'react';
import { Search, PackageOpen, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenToyBox: () => void;
  onTriggerSecretAdmin: () => void;
  onSelectCategory: (category: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenToyBox,
  onTriggerSecretAdmin,
  onSelectCategory,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const tapTimesRef = useRef<number[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleLogoTap = () => {
    const now = Date.now();
    const recent = tapTimesRef.current.filter((t) => now - t < 2600);
    recent.push(now);
    tapTimesRef.current = recent;

    if (recent.length >= 5) {
      tapTimesRef.current = [];
      onTriggerSecretAdmin();
    } else if (recent.length === 1) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchInput = (value: string) => {
    if (value.trim().toLowerCase() === 'gowadmin') {
      onSearchChange('');
      setSearchOpen(false);
      onTriggerSecretAdmin();
      return;
    }
    onSearchChange(value);
    if (value.trim().length > 0) {
      const el = document.getElementById('catalog');
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.75) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  const toggleSearch = () => {
    const next = !searchOpen;
    setSearchOpen(next);
    if (next) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      onSearchChange('');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DBC3] bg-[#FDF6E9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand Wordmark (5 quick taps opens secret editor) */}
        <button
          type="button"
          onClick={handleLogoTap}
          className="group flex items-baseline gap-1.5 px-1.5 py-0.5 text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#433224]/40 rounded-lg"
          aria-label="Gowtham toys home"
        >
          <span className="font-script text-[1.75rem] leading-none font-bold text-[#433224] select-none px-0.5">
            Gowtham
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-[#433224] select-none">
            toys
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E5A49]">
          <a
            href="#catalog"
            onClick={() => onSelectCategory('All')}
            className="whitespace-nowrap shrink-0 hover:text-[#433224] hover:underline underline-offset-4 transition-colors"
          >
            Shop Toys
          </a>
          <a
            href="#catalog"
            onClick={() => onSelectCategory('Notebooks & Diaries')}
            className="whitespace-nowrap shrink-0 hover:text-[#433224] hover:underline underline-offset-4 transition-colors"
          >
            Notebooks
          </a>
          <a
            href="#categories"
            className="whitespace-nowrap shrink-0 hover:text-[#433224] hover:underline underline-offset-4 transition-colors"
          >
            Categories
          </a>
          <a
            href="#story"
            className="whitespace-nowrap shrink-0 hover:text-[#433224] hover:underline underline-offset-4 transition-colors"
          >
            Play Story
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 hover:text-[#433224] hover:underline underline-offset-4 transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Search + Toy Box action */}
        <div className="flex items-center gap-2.5 shrink-0">
          {searchOpen ? (
            <div className="flex items-center rounded-full border border-[#D8C9AD] bg-[#FFFDF8] px-3 py-1.5 shadow-xs">
              <Search className="h-4 w-4 text-[#6E5A49] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Search toys..."
                className="ml-2 w-28 sm:w-44 bg-transparent text-sm text-[#433224] placeholder:text-[#9A8570] focus:outline-none"
                aria-label="Search toys"
              />
              <button
                type="button"
                onClick={toggleSearch}
                className="ml-1 rounded-full p-0.5 text-[#6E5A49] hover:text-[#433224]"
                aria-label="Close search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={toggleSearch}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DBC3] bg-[#FFFDF8] text-[#433224] hover:bg-[#F8EFDC] transition-colors shrink-0"
              aria-label="Search toys"
            >
              <Search className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenToyBox}
            className="flex items-center gap-2 rounded-full bg-[#433224] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FDF6E9] hover:bg-[#35261A] transition-colors whitespace-nowrap shrink-0 shadow-xs"
            aria-label={`Open Toy Box (${cartCount} items)`}
          >
            <PackageOpen className="h-4 w-4 shrink-0" />
            <span>Toy Box</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D7B059] px-1.5 text-xs font-bold text-[#433224] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
