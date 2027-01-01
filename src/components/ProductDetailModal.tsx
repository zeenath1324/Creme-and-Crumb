import React, { useState } from 'react';
import { Product } from '../types';
import { X, Plus, Minus, ShoppingBag, Check } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 700);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF6F0] text-[#2B170E] rounded-sm shadow-2xl overflow-hidden border border-[#D4A373]/30"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 p-2 text-[#2B170E]/70 hover:text-[#2B170E] bg-white/80 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative h-64 md:h-full min-h-[260px] bg-[#1B0D07] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to poster if image fails
                (e.target as HTMLImageElement).src = '/videos/bakery-hero-poster.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Details Content */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              {product.frenchName && (
                <p className="font-serif italic text-sm text-[#C59B27] mb-1">
                  {product.frenchName}
                </p>
              )}
              <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-tight text-[#1B0D07] mb-2">
                {product.name}
              </h2>
              <p className="font-mono tabular-nums text-xl font-semibold text-[#2B170E] mb-4">
                ${product.price.toFixed(2)}
              </p>

              <p className="text-sm text-[#2B170E]/80 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Baking Notes */}
              <div className="mb-4 p-3 bg-[#F4EFEB] rounded-sm border border-[#D4A373]/20">
                <p className="text-xs font-semibold text-[#1B0D07] uppercase tracking-wider mb-1">
                  Artisan Notes
                </p>
                <p className="text-xs text-[#2B170E]/80">{product.bakingNotes}</p>
              </div>

              {/* Allergens */}
              <div className="mb-6">
                <span className="text-xs font-semibold text-[#1B0D07] uppercase tracking-wider block mb-1">
                  Allergens & Dietary:
                </span>
                <div className="flex flex-wrap gap-2 text-xs text-[#2B170E]/75">
                  {product.allergens.map((alg, i) => (
                    <span key={i}>
                      {alg}
                      {i < product.allergens.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="pt-4 border-t border-[#D4A373]/20 flex items-center gap-4">
              <div className="flex items-center border border-[#D4A373]/40 rounded-sm bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-[#2B170E] hover:text-[#C59B27] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 font-mono tabular-nums text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                  className="p-2 text-[#2B170E] hover:text-[#C59B27] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3 px-4 bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to Order · ${(product.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
