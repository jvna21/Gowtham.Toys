import React from 'react';
import { Product } from '../types';

interface CategoryPuzzleProps {
  categories: string[];
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryPuzzle: React.FC<CategoryPuzzleProps> = ({
  categories,
  products,
  selectedCategory,
  onSelectCategory,
}) => {
  const getCategoryPreview = (cat: string) => {
    const match = products.find((p) => p.category === cat);
    return match?.styles[0]?.image || '/products/image_32fb2283.png';
  };

  const getCategoryCount = (cat: string) =>
    products.filter((p) => p.category === cat).length;

  return (
    <section id="categories" className="py-12 sm:py-16 bg-[#FDF6E9]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6E5A49]">
            Toy Finder
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold text-[#433224] text-balance">
            Find the Perfect Play
          </h2>
        </div>

        {/* Alternating Mustard Gold & Sky Blue Puzzle Grid inspired by Photo 1 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {categories.map((cat, idx) => {
            const isMustard = idx % 2 === 0;
            const isActive = selectedCategory === cat;
            const count = getCategoryCount(cat);

            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onSelectCategory(isActive ? 'All' : cat);
                  const el = document.getElementById('catalog');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`group relative flex flex-col items-center justify-between rounded-2xl p-4 text-center transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#433224] ${
                  isMustard
                    ? 'bg-[#D7B059] hover:bg-[#CE9F41]'
                    : 'bg-[#C1DFEE] hover:bg-[#AED4E8]'
                } ${
                  isActive
                    ? 'ring-2 ring-[#433224] ring-offset-2 ring-offset-[#FDF6E9] shadow-md'
                    : 'shadow-xs'
                }`}
              >
                {/* Decorative Puzzle Tab Notch matching Photo 1 */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-7 rounded-t-full ${
                    isMustard ? 'bg-[#D7B059]' : 'bg-[#C1DFEE]'
                  }`}
                />

                <span className="font-display text-sm sm:text-[15px] font-semibold leading-snug text-[#433224] min-h-[2.4rem] flex items-center justify-center">
                  {cat}
                </span>

                <div className="my-2.5 h-24 w-24 sm:h-28 sm:w-28 rounded-xl bg-white/95 p-2 shadow-2xs flex items-center justify-center overflow-hidden">
                  <img
                    src={getCategoryPreview(cat)}
                    alt={cat}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>

                <span className="text-xs font-medium text-[#433224]/80 tabular-nums">
                  {count} {count === 1 ? 'item' : 'items'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
