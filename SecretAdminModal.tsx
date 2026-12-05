import React, { useState } from 'react';
import {
  Check,
  Download,
  ImagePlus,
  KeyRound,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { Product, ProductStyle } from '../types';

interface SecretAdminModalProps {
  isOpen: boolean;
  products: Product[];
  categories: string[];
  adminPin: string;
  onClose: () => void;
  onUpdateProducts: (products: Product[]) => void;
  onUpdateCategories: (categories: string[]) => void;
  onUpdatePin: (newPin: string) => void;
  onResetDefaults: () => void;
}

const resizeImageToDataUrl = (file: File, maxSize = 900): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/webp', 0.86));
      };
      img.onerror = () => resolve(String(reader.result));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

const readVideoToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read video'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });

export const SecretAdminModal: React.FC<SecretAdminModalProps> = ({
  isOpen,
  products,
  categories,
  adminPin,
  onClose,
  onUpdateProducts,
  onUpdateCategories,
  onUpdatePin,
  onResetDefaults,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<'manage' | 'add' | 'settings'>('manage');
  const [filterText, setFilterText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Add Style to Existing Toy state
  const [addingStyleForId, setAddingStyleForId] = useState<string | null>(null);
  const [newStyleName, setNewStyleName] = useState('');
  const [newStylePrice, setNewStylePrice] = useState('');
  const [newStyleImage, setNewStyleImage] = useState('');
  const [newStyleVideo, setNewStyleVideo] = useState('');

  // Add New Toy state
  const [newToyName, setNewToyName] = useState('');
  const [newToyCategory, setNewToyCategory] = useState(categories[0] || 'Notebooks & Diaries');
  const [customCategoryName, setCustomCategoryName] = useState('');
  const [newToyAge, setNewToyAge] = useState('3+ Years');
  const [newToyDesc, setNewToyDesc] = useState('');
  const [newToyStyleName, setNewToyStyleName] = useState('Classic Edition');
  const [newToyPrice, setNewToyPrice] = useState('');
  const [newToyImage, setNewToyImage] = useState('');
  const [newToyVideo, setNewToyVideo] = useState('');
  const [formMessage, setFormMessage] = useState('');

  // Settings state
  const [nextPinInput, setNextPinInput] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState('');
  const [newCategoryOnly, setNewCategoryOnly] = useState('');

  if (!isOpen) return null;

  const handleClose = () => {
    setUnlocked(false);
    setPinInput('');
    setPinError('');
    setConfirmDeleteId(null);
    setAddingStyleForId(null);
    onClose();
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === adminPin) {
      setUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('Incorrect PIN. Please try again.');
    }
  };

  const handleToggleStyleSoldOut = (productId: string, styleId: string) => {
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      return {
        ...p,
        styles: p.styles.map((s) =>
          s.id === styleId ? { ...s, soldOut: !s.soldOut } : s
        ),
      };
    });
    onUpdateProducts(updated);
  };

  const handleStyleChange = (
    productId: string,
    styleId: string,
    patch: Partial<ProductStyle>
  ) => {
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      return {
        ...p,
        styles: p.styles.map((s) => (s.id === styleId ? { ...s, ...patch } : s)),
      };
    });
    onUpdateProducts(updated);
  };

  const handleProductFieldChange = (
    productId: string,
    patch: Partial<Product>
  ) => {
    const updated = products.map((p) =>
      p.id === productId ? { ...p, ...patch } : p
    );
    onUpdateProducts(updated);
  };

  const handleDeleteStyle = (productId: string, styleId: string) => {
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      if (p.styles.length <= 1) return p;
      return {
        ...p,
        styles: p.styles.filter((s) => s.id !== styleId),
      };
    });
    onUpdateProducts(updated);
  };

  const handleDeleteProduct = (productId: string) => {
    onUpdateProducts(products.filter((p) => p.id !== productId));
    setConfirmDeleteId(null);
  };

  const handleAddStyleSave = (productId: string) => {
    if (!newStyleName.trim() || !newStyleImage) return;
    const parsedPrice = newStylePrice.trim() === '' ? null : Number(newStylePrice);
    const createdStyle: ProductStyle = {
      id: `style-${Date.now()}`,
      name: newStyleName.trim(),
      image: newStyleImage,
      videoUrl: newStyleVideo || undefined,
      price: parsedPrice !== null && !Number.isNaN(parsedPrice) ? parsedPrice : null,
      soldOut: false,
    };

    const updated = products.map((p) =>
      p.id === productId ? { ...p, styles: [...p.styles, createdStyle] } : p
    );
    onUpdateProducts(updated);
    setAddingStyleForId(null);
    setNewStyleName('');
    setNewStylePrice('');
    setNewStyleImage('');
    setNewStyleVideo('');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newToyName.trim() || !newToyImage) {
      setFormMessage('Please enter a toy name and upload a photo.');
      return;
    }

    let finalCategory = newToyCategory;
    if (newToyCategory === '__new__' && customCategoryName.trim()) {
      finalCategory = customCategoryName.trim();
      if (!categories.includes(finalCategory)) {
        onUpdateCategories([...categories, finalCategory]);
      }
    }

    const parsedPrice = newToyPrice.trim() === '' ? null : Number(newToyPrice);
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: newToyName.trim(),
      category: finalCategory,
      ageRange: newToyAge.trim() || '3+ Years',
      description:
        newToyDesc.trim() ||
        'Playful kids item added to Gowtham Toys collection.',
      styles: [
        {
          id: `style-${Date.now()}`,
          name: newToyStyleName.trim() || 'Standard',
          image: newToyImage,
          videoUrl: newToyVideo || undefined,
          price:
            parsedPrice !== null && !Number.isNaN(parsedPrice) ? parsedPrice : null,
          soldOut: false,
        },
      ],
    };

    onUpdateProducts([newProduct, ...products]);
    setNewToyName('');
    setNewToyDesc('');
    setNewToyPrice('');
    setNewToyImage('');
    setNewToyVideo('');
    setNewToyStyleName('Classic Edition');
    setCustomCategoryName('');
    setFormMessage('Toy added to store!');
    setTimeout(() => {
      setFormMessage('');
      setActiveTab('manage');
    }, 900);
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify({ categories, products }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gowtham-toys-catalog.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(filterText.toLowerCase()) ||
      p.category.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2A1E15]/60 p-3 sm:p-6 backdrop-blur-xs"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Store Editor"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-[28px] border border-[#E7DBC3] bg-[#FDF6E9] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {!unlocked ? (
          /* PIN Gate */
          <div className="p-7 sm:p-10 max-w-md mx-auto w-full text-center">
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E7DBC3] bg-[#FFFDF8] text-[#433224]"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D7B059]/30 text-[#433224]">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#433224]">
              Enter Store PIN
            </h2>
            <p className="mt-1.5 text-sm text-[#6E5A49]">
              Private catalog editor for Gowtham Toys.
            </p>

            <form onSubmit={handlePinSubmit} className="mt-6 space-y-3">
              <input
                type="password"
                inputMode="numeric"
                autoFocus
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter PIN"
                className="w-full rounded-2xl border border-[#D8C9AD] bg-[#FFFDF8] px-4 py-3 text-center text-lg font-bold tracking-[0.35em] text-[#433224] focus:outline-none focus:ring-2 focus:ring-[#433224]/30"
              />
              {pinError && (
                <p className="text-xs font-semibold text-[#A24334]">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-[#433224] px-6 py-3 text-sm font-semibold text-[#FDF6E9] hover:bg-[#332419] transition-colors"
              >
                Unlock Editor
              </button>
            </form>
          </div>
        ) : (
          /* Unlocked Editor */
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7DBC3] bg-[#C1DFEE]/60 px-5 py-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#433224]">
                  Gowtham Toys Studio
                </h2>
                <p className="text-xs text-[#433224]/80">
                  Edit names, ₹ prices, sold-out styles, photos & videos
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex rounded-full bg-[#FDF6E9] p-1 border border-[#E7DBC3]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('manage')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === 'manage'
                        ? 'bg-[#433224] text-[#FDF6E9]'
                        : 'text-[#6E5A49] hover:text-[#433224]'
                    }`}
                  >
                    Toys ({products.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('add')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === 'add'
                        ? 'bg-[#433224] text-[#FDF6E9]'
                        : 'text-[#6E5A49] hover:text-[#433224]'
                    }`}
                  >
                    + Add Toy
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === 'settings'
                        ? 'bg-[#433224] text-[#FDF6E9]'
                        : 'text-[#6E5A49] hover:text-[#433224]'
                    }`}
                  >
                    PIN & Backup
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF8] border border-[#E7DBC3] text-[#433224]"
                  aria-label="Close Editor"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {activeTab === 'manage' && (
                <>
                  <input
                    type="text"
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                    placeholder="Filter toys by name or category..."
                    className="w-full rounded-xl border border-[#D8C9AD] bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#433224] focus:outline-none focus:ring-2 focus:ring-[#433224]/20"
                  />

                  <div className="space-y-4">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex-1 min-w-[220px] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label className="block text-[11px] font-semibold uppercase text-[#6E5A49] mb-1">
                                Toy Name
                              </label>
                              <input
                                type="text"
                                value={product.name}
                                onChange={(e) =>
                                  handleProductFieldChange(product.id, {
                                    name: e.target.value,
                                  })
                                }
                                className="w-full rounded-lg border border-[#D8C9AD] bg-[#FDF6E9] px-2.5 py-1.5 text-sm font-semibold text-[#433224]"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold uppercase text-[#6E5A49] mb-1">
                                Category
                              </label>
                              <select
                                value={product.category}
                                onChange={(e) =>
                                  handleProductFieldChange(product.id, {
                                    category: e.target.value,
                                  })
                                }
                                className="w-full rounded-lg border border-[#D8C9AD] bg-[#FDF6E9] px-2.5 py-1.5 text-sm text-[#433224]"
                              >
                                {categories.map((c) => (
                                  <option key={c} value={c}>
                                    {c}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-4 sm:pt-5">
                            <button
                              type="button"
                              onClick={() => {
                                setAddingStyleForId(
                                  addingStyleForId === product.id ? null : product.id
                                );
                                setNewStyleName('');
                                setNewStylePrice('');
                                setNewStyleImage('');
                                setNewStyleVideo('');
                              }}
                              className="inline-flex items-center gap-1 rounded-full bg-[#C1DFEE] px-3 py-1.5 text-xs font-semibold text-[#433224] hover:bg-[#AED4E8]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add Style</span>
                            </button>

                            {confirmDeleteId === product.id ? (
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="rounded-full bg-[#A24334] px-3 py-1.5 text-xs font-semibold text-white"
                              >
                                Confirm Remove
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(product.id)}
                                className="rounded-full border border-[#E7DBC3] p-1.5 text-[#8C6D53] hover:text-[#A24334]"
                                aria-label={`Remove ${product.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Styles list */}
                        <div className="space-y-2 border-t border-[#F0E6D2] pt-3">
                          {product.styles.map((style) => (
                            <div
                              key={style.id}
                              className="flex flex-wrap items-center gap-2.5 rounded-xl bg-[#FDF6E9] p-2.5 border border-[#EFE5D1]"
                            >
                              <img
                                src={style.image}
                                alt={style.name}
                                className="h-12 w-12 rounded-lg bg-white object-contain border border-[#E7DBC3] p-0.5 shrink-0"
                              />

                              <input
                                type="text"
                                value={style.name}
                                onChange={(e) =>
                                  handleStyleChange(product.id, style.id, {
                                    name: e.target.value,
                                  })
                                }
                                placeholder="Style name"
                                className="flex-1 min-w-[130px] rounded-lg border border-[#D8C9AD] bg-white px-2.5 py-1.5 text-xs font-medium text-[#433224]"
                              />

                              <div className="flex items-center rounded-lg border border-[#D8C9AD] bg-white px-2 py-1">
                                <span className="text-xs font-bold text-[#6E5A49] mr-1">
                                  ₹
                                </span>
                                <input
                                  type="number"
                                  value={style.price ?? ''}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    handleStyleChange(product.id, style.id, {
                                      price: val === '' ? null : Number(val),
                                    });
                                  }}
                                  placeholder="Price"
                                  className="w-16 bg-transparent text-xs font-bold text-[#433224] tabular-nums focus:outline-none"
                                />
                              </div>

                              {/* 1-Tap Sold Out Toggle */}
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleStyleSoldOut(product.id, style.id)
                                }
                                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                                  style.soldOut
                                    ? 'bg-[#A24334] text-white'
                                    : 'bg-[#D7B059]/35 text-[#433224] hover:bg-[#D7B059]/60'
                                }`}
                              >
                                {style.soldOut ? 'Sold Out (Tap to Restock)' : 'In Stock · Mark Sold Out'}
                              </button>

                              {/* Photo / Video Quick Upload */}
                              <label className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-[#D8C9AD] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#433224] hover:bg-[#F8EFDC]">
                                <ImagePlus className="h-3.5 w-3.5" />
                                <span>Photo</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    const url = await resizeImageToDataUrl(file);
                                    handleStyleChange(product.id, style.id, {
                                      image: url,
                                    });
                                  }}
                                />
                              </label>

                              <label className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-[#D8C9AD] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#433224] hover:bg-[#F8EFDC]">
                                <Video className="h-3.5 w-3.5" />
                                <span>{style.videoUrl ? 'Change Video' : 'Video'}</span>
                                <input
                                  type="file"
                                  accept="video/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    const url = await readVideoToDataUrl(file);
                                    handleStyleChange(product.id, style.id, {
                                      videoUrl: url,
                                    });
                                  }}
                                />
                              </label>

                              {product.styles.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteStyle(product.id, style.id)
                                  }
                                  className="p-1 text-[#8C6D53] hover:text-[#A24334]"
                                  aria-label={`Remove style ${style.name}`}
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Inline Add New Style Form */}
                        {addingStyleForId === product.id && (
                          <div className="rounded-xl border border-dashed border-[#96C7E0] bg-[#C1DFEE]/25 p-3 space-y-2.5">
                            <p className="text-xs font-bold text-[#433224]">
                              Add New Style to {product.name}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <input
                                type="text"
                                value={newStyleName}
                                onChange={(e) => setNewStyleName(e.target.value)}
                                placeholder="Style / Color Name"
                                className="rounded-lg border border-[#D8C9AD] bg-white px-2.5 py-1.5 text-xs text-[#433224]"
                              />
                              <input
                                type="number"
                                value={newStylePrice}
                                onChange={(e) => setNewStylePrice(e.target.value)}
                                placeholder="Price in ₹ (optional)"
                                className="rounded-lg border border-[#D8C9AD] bg-white px-2.5 py-1.5 text-xs text-[#433224]"
                              />
                              <div className="flex items-center gap-2">
                                <label className="cursor-pointer flex-1 text-center rounded-lg border border-[#D8C9AD] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#433224] hover:bg-[#F8EFDC]">
                                  {newStyleImage ? 'Photo Ready ✓' : 'Upload Photo *'}
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={async (e) => {
                                      const f = e.target.files?.[0];
                                      if (f) {
                                        setNewStyleImage(
                                          await resizeImageToDataUrl(f)
                                        );
                                      }
                                    }}
                                  />
                                </label>
                                <label className="cursor-pointer rounded-lg border border-[#D8C9AD] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#433224] hover:bg-[#F8EFDC]">
                                  {newStyleVideo ? 'Video ✓' : '+ Video'}
                                  <input
                                    type="file"
                                    accept="video/*"
                                    className="hidden"
                                    onChange={async (e) => {
                                      const f = e.target.files?.[0];
                                      if (f) {
                                        setNewStyleVideo(
                                          await readVideoToDataUrl(f)
                                        );
                                      }
                                    }}
                                  />
                                </label>
                              </div>
                            </div>
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setAddingStyleForId(null)}
                                className="rounded-full px-3 py-1 text-xs font-semibold text-[#6E5A49]"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAddStyleSave(product.id)}
                                className="rounded-full bg-[#433224] px-4 py-1.5 text-xs font-semibold text-[#FDF6E9]"
                              >
                                Save Style
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 'add' && (
                <form
                  onSubmit={handleCreateProduct}
                  className="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-5 space-y-4 max-w-2xl mx-auto"
                >
                  <h3 className="font-display text-lg font-bold text-[#433224]">
                    Add a New Toy to Catalog
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#6E5A49] mb-1">
                        Toy Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newToyName}
                        onChange={(e) => setNewToyName(e.target.value)}
                        placeholder="e.g., Pastel Unicorn Diary"
                        className="w-full rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#6E5A49] mb-1">
                        Category *
                      </label>
                      <select
                        value={newToyCategory}
                        onChange={(e) => setNewToyCategory(e.target.value)}
                        className="w-full rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                        <option value="__new__">+ Create New Category...</option>
                      </select>
                    </div>
                  </div>

                  {newToyCategory === '__new__' && (
                    <div>
                      <label className="block text-xs font-semibold text-[#6E5A49] mb-1">
                        New Category Name
                      </label>
                      <input
                        type="text"
                        required
                        value={customCategoryName}
                        onChange={(e) => setCustomCategoryName(e.target.value)}
                        placeholder="e.g., Plush Toys"
                        className="w-full rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#6E5A49] mb-1">
                        Initial Style Name
                      </label>
                      <input
                        type="text"
                        value={newToyStyleName}
                        onChange={(e) => setNewToyStyleName(e.target.value)}
                        placeholder="Classic Edition"
                        className="w-full rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#6E5A49] mb-1">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        value={newToyPrice}
                        onChange={(e) => setNewToyPrice(e.target.value)}
                        placeholder="e.g., 249"
                        className="w-full rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#6E5A49] mb-1">
                        Age Group
                      </label>
                      <input
                        type="text"
                        value={newToyAge}
                        onChange={(e) => setNewToyAge(e.target.value)}
                        placeholder="3+ Years"
                        className="w-full rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#6E5A49] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={newToyDesc}
                      onChange={(e) => setNewToyDesc(e.target.value)}
                      placeholder="Short cute description for shoppers..."
                      className="w-full rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D8C9AD] bg-[#FDF6E9] p-4 text-center hover:border-[#433224]">
                      {newToyImage ? (
                        <img
                          src={newToyImage}
                          alt="Preview"
                          className="h-24 w-24 object-contain rounded-lg mb-2"
                        />
                      ) : (
                        <ImagePlus className="h-6 w-6 text-[#6E5A49] mb-1.5" />
                      )}
                      <span className="text-xs font-semibold text-[#433224]">
                        {newToyImage ? 'Change Toy Photo' : 'Upload Toy Photo *'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setNewToyImage(await resizeImageToDataUrl(file));
                          }
                        }}
                      />
                    </label>

                    <label className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D8C9AD] bg-[#FDF6E9] p-4 text-center hover:border-[#433224]">
                      <Video className="h-6 w-6 text-[#6E5A49] mb-1.5" />
                      <span className="text-xs font-semibold text-[#433224]">
                        {newToyVideo ? 'Demo Video Attached ✓' : 'Upload Demo Video (Optional)'}
                      </span>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setNewToyVideo(await readVideoToDataUrl(file));
                          }
                        }}
                      />
                    </label>
                  </div>

                  {formMessage && (
                    <p className="text-xs font-semibold text-[#4B7A47]">{formMessage}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#433224] px-6 py-3 text-sm font-semibold text-[#FDF6E9] hover:bg-[#332419]"
                  >
                    Publish Toy to Store
                  </button>
                </form>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-4 max-w-xl mx-auto">
                  {/* Change PIN */}
                  <div className="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <KeyRound className="h-4 w-4 text-[#433224]" />
                      <h3 className="font-display text-base font-bold text-[#433224]">
                        Change Secret PIN
                      </h3>
                    </div>
                    <p className="text-xs text-[#6E5A49]">
                      Current PIN is active. Enter a new PIN (4+ digits) to update it.
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        inputMode="numeric"
                        value={nextPinInput}
                        onChange={(e) => setNextPinInput(e.target.value)}
                        placeholder="New PIN (min 4 chars)"
                        className="flex-1 rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (nextPinInput.trim().length >= 4) {
                            onUpdatePin(nextPinInput.trim());
                            setNextPinInput('');
                            setPinSavedMsg('PIN updated!');
                            setTimeout(() => setPinSavedMsg(''), 2000);
                          }
                        }}
                        className="rounded-full bg-[#433224] px-5 py-2 text-xs font-semibold text-[#FDF6E9]"
                      >
                        Update PIN
                      </button>
                    </div>
                    {pinSavedMsg && (
                      <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#4B7A47]">
                        <Check className="h-3.5 w-3.5" />
                        <span>{pinSavedMsg}</span>
                      </p>
                    )}
                  </div>

                  {/* Quick Add Category */}
                  <div className="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-5 space-y-3">
                    <h3 className="font-display text-base font-bold text-[#433224]">
                      Add New Category
                    </h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newCategoryOnly}
                        onChange={(e) => setNewCategoryOnly(e.target.value)}
                        placeholder="Category name..."
                        className="flex-1 rounded-xl border border-[#D8C9AD] bg-[#FDF6E9] px-3 py-2 text-sm text-[#433224]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const trimmed = newCategoryOnly.trim();
                          if (trimmed && !categories.includes(trimmed)) {
                            onUpdateCategories([...categories, trimmed]);
                            setNewCategoryOnly('');
                          }
                        }}
                        className="rounded-full bg-[#D7B059] px-5 py-2 text-xs font-semibold text-[#433224]"
                      >
                        Add Category
                      </button>
                    </div>
                  </div>

                  {/* Export / Reset */}
                  <div className="rounded-2xl border border-[#E7DBC3] bg-[#FFFDF8] p-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D8C9AD] bg-[#FDF6E9] px-4 py-2 text-xs font-semibold text-[#433224] hover:bg-[#F8EFDC]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Export Catalog JSON</span>
                    </button>

                    <button
                      type="button"
                      onClick={onResetDefaults}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E7DBC3] px-4 py-2 text-xs font-semibold text-[#A24334] hover:bg-[#A24334]/10"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Reset Default Catalog</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
