import React from 'react';
import { CartItem } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeDeliveryThreshold = 35;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF6F0] text-[#2B170E] shadow-2xl flex flex-col justify-between border-l border-[#D4A373]/30">
          {/* Header */}
          <div className="p-6 border-b border-[#D4A373]/20 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C59B27]" />
              <h2 className="font-serif text-2xl font-medium text-[#1B0D07]">
                Your Order Bag
              </h2>
              <span className="text-xs text-[#2B170E]/60 font-mono tabular-nums">
                ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close cart"
              className="p-1.5 text-[#2B170E]/60 hover:text-[#1B0D07] rounded-sm transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Delivery Bar */}
          <div className="px-6 py-3 bg-[#F4EFEB] border-b border-[#D4A373]/20 text-xs">
            <div className="flex justify-between font-medium mb-1">
              <span>
                {remainingForFree === 0
                  ? '🎉 You unlocked Complimentary Local Delivery!'
                  : `Add $${remainingForFree.toFixed(2)} more for Free Local Delivery`}
              </span>
              <span className="font-mono tabular-nums">{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full bg-[#E5DCD3] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#C59B27] h-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-12 h-12 text-[#D4A373]/50 mb-3" />
                <p className="font-serif text-xl text-[#1B0D07]">Your bag is empty</p>
                <p className="text-xs text-[#2B170E]/60 mt-1 max-w-xs">
                  Discover our freshly baked sourdough, croissants, and celebration cakes to fill your table.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#1B0D07] text-[#FAF6F0] rounded-sm hover:bg-[#C59B27] hover:text-[#1B0D07] transition-colors"
                >
                  Explore Bakery Menu
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 bg-white rounded-sm border border-[#D4A373]/20"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-xs shrink-0 bg-[#1B0D07]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/videos/bakery-hero-poster.jpg';
                    }}
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="font-serif text-sm font-medium text-[#1B0D07] leading-tight">
                          {item.product.name}
                        </h3>
                        <p className="text-[11px] text-[#2B170E]/60">
                          ${item.product.price.toFixed(2)} each
                        </p>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        aria-label={`Remove ${item.product.name} from bag`}
                        className="text-[#2B170E]/40 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#D4A373]/30 rounded-xs bg-[#FAF6F0]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2 py-0.5 text-xs text-[#2B170E] hover:text-[#C59B27]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-mono tabular-nums text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2 py-0.5 text-xs text-[#2B170E] hover:text-[#C59B27]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono tabular-nums text-xs font-semibold text-[#1B0D07]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-6 bg-white border-t border-[#D4A373]/20 space-y-3">
              <div className="flex justify-between text-xs text-[#2B170E]/80">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums font-medium">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#2B170E]/80">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono tabular-nums font-medium">
                  ${(subtotal * 0.08).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#2B170E]/80">
                <span>Local Delivery</span>
                <span className="font-mono tabular-nums font-medium">
                  {subtotal >= freeDeliveryThreshold ? (
                    <span className="text-emerald-700 font-semibold">FREE</span>
                  ) : (
                    '$4.50'
                  )}
                </span>
              </div>
              <div className="pt-2 border-t border-[#D4A373]/20 flex justify-between text-base font-semibold text-[#1B0D07]">
                <span className="font-serif text-lg">Total</span>
                <span className="font-mono tabular-nums text-lg">
                  $
                  {(
                    subtotal +
                    subtotal * 0.08 +
                    (subtotal >= freeDeliveryThreshold ? 0 : 4.5)
                  ).toFixed(2)}
                </span>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full mt-4 py-3.5 bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] text-xs font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-[#2B170E]/60 mt-1">
                Same-day bakery pickup ready in 25 minutes · Freshness guaranteed
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
