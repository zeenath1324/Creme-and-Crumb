/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroVideo } from './components/HeroVideo';
import { BakingSchedule } from './components/BakingSchedule';
import { MenuSection } from './components/MenuSection';
import { ThreeBakeryAtelier } from './components/ThreeBakeryAtelier';
import { BakeryMusicPlayer } from './components/BakeryMusicPlayer';
import { SourcingMap } from './components/SourcingMap';
import { StorySection } from './components/StorySection';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { GeminiBakeryChat } from './components/GeminiBakeryChat';
import { Product, CartItem } from './types';
import { BAKERY_PRODUCTS } from './data/products';

export default function App() {
  // Shopping Cart State
  const [cart, setCart] = useState<CartItem[]>([
    { product: BAKERY_PRODUCTS[0], quantity: 2 }, // 2x Signature Butter Croissant preloaded for instant preview
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Google Maps Platform Quota Defense Listener (Case A)
  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const cartTotalCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.product.id === product.id);
      if (existing) {
        return prevCart.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const handleAddCustomCakeToCart = (product: Product) => {
    handleAddToCart(product, 1);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((i) => i.product.id !== productId));
  };

  const handleExploreMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderNow = () => {
    if (cart.length > 0) {
      setIsCartOpen(true);
    } else {
      handleExploreMenu();
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderPlaced = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2B170E] flex flex-col font-sans selection:bg-[#D4A373]/30 selection:text-[#1B0D07]">
      {/* Case A Google Maps Platform Quota Exceeded Banner */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Navigation Top Bar */}
      <Navbar
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOrderClick={handleOrderNow}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Full-Width Video Hero Section with Dark Chocolate Overlay */}
        <HeroVideo
          onExploreMenu={handleExploreMenu}
          onOrderNow={handleOrderNow}
        />

        {/* Live Baking Schedule Bar */}
        <BakingSchedule />

        {/* Artisan Menu & Product Collection */}
        <MenuSection
          onAddToCart={handleAddToCart}
          onOpenProductModal={(product) => setSelectedProduct(product)}
        />

        {/* Three.js 3D Cake & Pastry Atelier */}
        <ThreeBakeryAtelier
          onAddCustomCakeToCart={handleAddCustomCakeToCart}
        />

        {/* Google Maps Interactive Terroir & Ingredient Sourcing Map */}
        <SourcingMap />

        {/* Google Lyria AI Ambient Music Generator */}
        <BakeryMusicPlayer />

        {/* Our Craft & Philosophy */}
        <StorySection />

        {/* Visit Bakery & Cafe */}
        <VisitSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Gemini AI Multi-turn Chatbot Concierge (Chef Antoine) */}
      <GeminiBakeryChat />
    </div>
  );
}
