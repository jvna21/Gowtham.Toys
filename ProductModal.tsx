import React, { useEffect, useState } from 'react';
import { Minus, Play, Plus, ShoppingBag, X, Image as ImageIcon } from 'lucide-react';
import { Product, ProductStyle } from '../types';

interface ProductModalProps {
  product: Product | null;
  initialStyleId?: string;
  onClose: () => void;
  onAddToToyBox: (product: Product, style: ProductStyle, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialStyleId,
  onClose,
  onAddToToyBox,
}) => {
  const [selectedStyleId, setSelectedStyleId] = useState<string>('');
  const [activeMediaUrl, setActiveMediaUrl] = useState<string>('');
  const [showVideo, setShowVideo] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!product) return;
    const targetStyle =
      product.styles.find((s) => s.id === initialStyleId) ||
      product.styles.find((s) => !s.soldOut) ||
      product.styles[0];
    if (targetStyle) {
      setSelectedStyleId(targetStyle.id);
      setActiveMediaUrl(targetStyle.image);
      setShowVideo(false);
    }
    setQuantity(1);
  }, [product, initialStyleId]);

  if (!product) return null;

  const activeStyle =
    product.styles.find((s) => s.id === selectedStyleId) || product.styles[0];

  if (!activeStyle) return null;

  const galleryImages = [
    activeStyle.image,
    ...(activeStyle.extraImages || []),
  ].filter(Boolean);

  const handleSelectStyle = (style: ProductStyle) => {
    setSelectedStyleId(style.id);
    setActiveMediaUrl(style.image);
    setShowVideo(false);
  };

  const handleAdd = () => {
    if (activeStyle.soldOut) return;
    onAddToToyBox(product, activeStyle, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1E15]/50 p-3 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[#E7DBC3] bg-[#FDF6E9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DBC3] bg-[#FFFDF8] text-[#433224] hover:bg-[#F8EFDC] transition-colors"
          aria-label="Close product view"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-8 items-start">
          {/* Left Media Gallery */}
          <div className="md:col-span-6 flex flex-col gap-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#E7DBC3] bg-white flex items-center justify-center">
              {showVideo && activeStyle.videoUrl ? (
                <video
                  src={activeStyle.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain bg-black/5"
                />
              ) : (
                <img
                  src={activeMediaUrl || activeStyle.image}
                  alt={`${product.name} — ${activeStyle.name}`}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-contain p-4 ${
                    activeStyle.soldOut ? 'opacity-60' : ''
                  }`}
                />
              )}

              {activeStyle.soldOut && (
                <span className="absolute top-3 left-3 rounded-lg bg-[#433224] px-3 py-1 text-xs font-semibold text-[#FDF6E9]">
                  Sold Out
                </span>
              )}
            </div>

            {/* Thumbnail & Video Switcher */}
            {(galleryImages.length > 1 || activeStyle.videoUrl) && (
              <div className="flex flex-wrap items-center gap-2">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => {
                      setShowVideo(false);
                      setActiveMediaUrl(imgUrl);
                    }}
                    className={`h-14 w-14 overflow-hidden rounded-xl border bg-white p-1 transition-all ${
                      !showVideo && activeMediaUrl === imgUrl
                        ? 'border-[#433224] ring-2 ring-[#433224]/25'
                        : 'border-[#E7DBC3] hover:border-[#B9A483]'
                    }`}
                    aria-label={`View photo ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}

                {activeStyle.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    className={`flex h-14 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all ${
                      showVideo
                        ? 'border-[#433224] bg-[#433224] text-[#FDF6E9]'
                        : 'border-[#E7DBC3] bg-[#FFFDF8] text-[#433224] hover:bg-[#F8EFDC]'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Watch Video</span>
                  </button>
                )}

                {showVideo && (
                  <button
                    type="button"
                    onClick={() => setShowVideo(false)}
                    className="flex h-14 items-center gap-1.5 rounded-xl border border-[#E7DBC3] bg-[#FFFDF8] px-3 text-xs font-semibold text-[#433224] hover:bg-[#F8EFDC]"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Photo</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 flex flex-col">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6E5A49]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.ageRange}</span>
            </div>

            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#433224] leading-tight text-balance">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              {activeStyle.price !== null ? (
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#433224] tabular-nums">
                  ₹{activeStyle.price}
                </span>
              ) : (
                <span className="font-display text-lg font-semibold text-[#6E5A49]">
                  Price on Request
                </span>
              )}
              <span
                className={`text-xs font-semibold ${
                  activeStyle.soldOut ? 'text-[#A24334]' : 'text-[#4B7A47]'
                }`}
              >
                {activeStyle.soldOut ? 'Currently Sold Out' : 'In Stock'}
              </span>
            </div>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#6E5A49]">
              {product.description}
            </p>

            {/* Selectable Style Options right under the product */}
            <div className="mt-5 border-t border-[#E7DBC3] pt-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6E5A49]">
                  Select Style ({product.styles.length})
                </span>
                <span className="text-xs font-semibold text-[#433224]">
                  {activeStyle.name}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.styles.map((style) => {
                  const selected = style.id === activeStyle.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => handleSelectStyle(style)}
                      className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all ${
                        selected
                          ? 'border-[#433224] bg-[#FFFDF8] ring-2 ring-[#433224]/20 shadow-2xs'
                          : 'border-[#E7DBC3] bg-[#FAF0DC]/60 hover:bg-[#FFFDF8]'
                      } ${style.soldOut ? 'opacity-65' : ''}`}
                    >
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white border border-[#E7DBC3] p-0.5">
                        <img
                          src={style.image}
                          alt={style.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#433224]">
                          {style.name}
                        </p>
                        <p className="text-[11px] font-medium text-[#6E5A49] tabular-nums">
                          {style.soldOut
                            ? 'Sold Out'
                            : style.price !== null
                            ? `₹${style.price}`
                            : 'Ask Price'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Toy Box CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#D8C9AD] bg-[#FFFDF8] px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#433224] hover:bg-[#F8EFDC]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-bold text-[#433224] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#433224] hover:bg-[#F8EFDC]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={activeStyle.soldOut}
                onClick={handleAdd}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all whitespace-nowrap ${
                  activeStyle.soldOut
                    ? 'cursor-not-allowed bg-[#E5DAC5] text-[#8E7C68]'
                    : 'bg-[#433224] text-[#FDF6E9] hover:bg-[#332419] active:scale-[0.98] shadow-sm'
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {activeStyle.soldOut ? 'Style Sold Out' : 'Add to Toy Box'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
