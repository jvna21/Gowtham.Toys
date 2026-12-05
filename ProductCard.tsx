import React, { useState } from 'react';
import { Play, Plus } from 'lucide-react';
import { Product, ProductStyle } from '../types';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (product: Product, initialStyleId: string) => void;
  onAddToToyBox: (product: Product, style: ProductStyle) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenProduct,
  onAddToToyBox,
}) => {
  const firstAvailable =
    product.styles.find((s) => !s.soldOut) || product.styles[0];
  const [activeStyleId, setActiveStyleId] = useState<string>(
    firstAvailable?.id || ''
  );

  const activeStyle =
    product.styles.find((s) => s.id === activeStyleId) || product.styles[0];

  if (!activeStyle) return null;

  const hasVideo = Boolean(activeStyle.videoUrl);
  const allSoldOut = product.styles.every((s) => s.soldOut);

  return (
    <article className="group flex flex-col rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Image Container */}
      <div className="relative">
        <button
          type="button"
          onClick={() => onOpenProduct(product, activeStyle.id)}
          className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#433224]"
          aria-label={`View ${product.name} - ${activeStyle.name}`}
        >
          <img
            src={activeStyle.image}
            alt={`${product.name} — ${activeStyle.name}`}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03] ${
              activeStyle.soldOut ? 'opacity-55 grayscale-[30%]' : ''
            }`}
          />

          {activeStyle.soldOut && (
            <span className="absolute top-2.5 left-2.5 rounded-md bg-[#433224] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#FDF6E9]">
              Sold Out
            </span>
          )}

          {hasVideo && (
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#FDF6E9]/95 border border-[#E7DBC3] px-2.5 py-1 text-[11px] font-semibold text-[#433224] shadow-2xs">
              <Play className="h-3 w-3 fill-[#433224]" />
              <span>Video</span>
            </span>
          )}
        </button>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#6E5A49]">
            <span className="truncate">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0">{product.ageRange}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product, activeStyle.id)}
            className="mt-1 text-left font-display text-base sm:text-[17px] font-semibold leading-snug text-[#433224] hover:underline underline-offset-2 line-clamp-2"
          >
            {product.name}
          </button>

          {/* Selectable Styles right under the product */}
          {product.styles.length > 1 ? (
            <div className="mt-2.5">
              <p className="text-xs text-[#6E5A49] truncate mb-1.5">
                Style: <span className="font-semibold text-[#433224]">{activeStyle.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {product.styles.map((style) => {
                  const selected = style.id === activeStyle.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setActiveStyleId(style.id)}
                      title={style.soldOut ? `${style.name} (Sold Out)` : style.name}
                      className={`relative h-8 w-8 overflow-hidden rounded-lg border bg-white p-0.5 transition-all ${
                        selected
                          ? 'border-[#433224] ring-2 ring-[#433224]/25 scale-105'
                          : 'border-[#E7DBC3] hover:border-[#B9A483]'
                      } ${style.soldOut ? 'opacity-50' : ''}`}
                    >
                      <img
                        src={style.image}
                        alt={style.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                      {style.soldOut && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-white/40"
                        >
                          <span className="h-[1.5px] w-7 -rotate-45 bg-[#433224]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="mt-1 text-xs text-[#6E5A49] truncate">
              {activeStyle.name}
            </p>
          )}
        </div>

        {/* Price & Action Footer */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0E6D2] pt-3">
          <div className="min-w-0">
            {activeStyle.price !== null ? (
              <span className="font-display text-lg font-bold text-[#433224] tabular-nums">
                ₹{activeStyle.price}
              </span>
            ) : (
              <span className="text-xs font-semibold text-[#6E5A49]">
                Ask for Price
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={activeStyle.soldOut}
            onClick={() => onAddToToyBox(product, activeStyle)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
              activeStyle.soldOut
                ? 'cursor-not-allowed bg-[#EDE4D3] text-[#8E7C68]'
                : 'bg-[#433224] text-[#FDF6E9] hover:bg-[#332419] active:scale-[0.97]'
            }`}
          >
            {activeStyle.soldOut ? (
              <span>{allSoldOut ? 'Sold Out' : 'Style Sold Out'}</span>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Toy Box</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
