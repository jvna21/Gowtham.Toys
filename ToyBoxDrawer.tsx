import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Minus, PackageOpen, Plus, Trash2, X } from 'lucide-react';
import { CartItem } from '../types';

interface ToyBoxDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, styleId: string, delta: number) => void;
  onRemoveItem: (productId: string, styleId: string) => void;
  onClearToyBox: () => void;
}

const WHATSAPP_NUMBER = '917981854272';

export const ToyBoxDrawer: React.FC<ToyBoxDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearToyBox,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const knownTotal = items.reduce(
    (sum, item) => sum + (item.price !== null ? item.price * item.quantity : 0),
    0
  );
  const hasUnpricedItems = items.some((i) => i.price === null);

  const buildOrderMessage = () => {
    const lines = [
      'Hello Gowtham Toys! I would like to order from my Toy Box:',
      '',
      ...items.map((item, index) => {
        const priceLabel =
          item.price !== null
            ? `₹${item.price * item.quantity} (₹${item.price} x ${item.quantity})`
            : `Price on request (Qty: ${item.quantity})`;
        return `${index + 1}. ${item.productName} — ${item.styleName} | ${priceLabel}`;
      }),
      '',
      hasUnpricedItems
        ? `Estimated Total (priced items): ₹${knownTotal} + unpriced items`
        : `Total: ₹${knownTotal}`,
    ];

    if (customerName.trim()) {
      lines.push(`Name: ${customerName.trim()}`);
    }
    if (customerNote.trim()) {
      lines.push(`Delivery / Note: ${customerNote.trim()}`);
    }

    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildOrderMessage()
  )}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2A1E15]/45 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Your Toy Box"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#E7DBC3] bg-[#FDF6E9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7DBC3] px-5 py-4 bg-[#C1DFEE]/55">
          <div className="flex items-center gap-2.5">
            <PackageOpen className="h-5 w-5 text-[#433224]" />
            <h2 className="font-display text-xl font-bold text-[#433224]">
              Your Toy Box
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF8] text-[#433224] border border-[#E7DBC3] hover:bg-[#F8EFDC]"
            aria-label="Close Toy Box"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C1DFEE]/60 text-[#433224]">
                <PackageOpen className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#433224]">
                Your Toy Box is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#6E5A49]">
                Pick out notebooks, racers, bubble blasters, or musical toys and pack them right here.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-full bg-[#433224] px-6 py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#332419]"
              >
                Explore Toys
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.styleId}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-3"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E7DBC3] bg-white p-1">
                    <img
                      src={item.image}
                      alt={item.productName}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-semibold text-[#433224]">
                      {item.productName}
                    </p>
                    <p className="truncate text-xs text-[#6E5A49]">
                      {item.styleName}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#433224] tabular-nums">
                      {item.price !== null
                        ? `₹${item.price * item.quantity}`
                        : 'Ask Price'}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId, item.styleId)}
                      className="text-[#9A8570] hover:text-[#A24334] transition-colors"
                      aria-label={`Remove ${item.productName}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="inline-flex items-center rounded-full border border-[#E7DBC3] bg-[#FDF6E9] px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.styleId, -1)
                        }
                        className="p-1 text-[#433224]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-[#433224] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.styleId, 1)
                        }
                        className="p-1 text-[#433224]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout via WhatsApp */}
        {items.length > 0 && (
          <div className="border-t border-[#E7DBC3] bg-[#FAF0DC] px-5 py-4 space-y-3">
            <div className="grid grid-cols-1 gap-2">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full rounded-xl border border-[#D8C9AD] bg-[#FFFDF8] px-3 py-2 text-xs sm:text-sm text-[#433224] placeholder:text-[#9A8570] focus:outline-none focus:ring-2 focus:ring-[#433224]/25"
              />
              <input
                type="text"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="City / address or gift note (optional)"
                className="w-full rounded-xl border border-[#D8C9AD] bg-[#FFFDF8] px-3 py-2 text-xs sm:text-sm text-[#433224] placeholder:text-[#9A8570] focus:outline-none focus:ring-2 focus:ring-[#433224]/25"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-sm font-medium text-[#6E5A49]">
                Toy Box Total
              </span>
              <span className="font-display text-xl font-bold text-[#433224] tabular-nums">
                ₹{knownTotal}
                {hasUnpricedItems ? ' +' : ''}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#433224] px-5 py-3.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#332419] transition-colors shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp (7981854272)</span>
              </a>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E5A49] hover:text-[#433224]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4B7A47]" />
                      <span>Order summary copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy order summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClearToyBox}
                  className="text-xs font-medium text-[#8C6D53] hover:text-[#A24334]"
                >
                  Clear Toy Box
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
