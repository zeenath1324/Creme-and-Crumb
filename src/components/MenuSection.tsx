import React, { useState, useMemo } from 'react';
import { BAKERY_PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types';
import { Plus, Search, Eye } from 'lucide-react';

interface MenuSectionProps {
  onAddToCart: (product: Product, quantity: number) => void;
  onOpenProductModal: (product: Product) => void;
}

const CATEGORIES: { label: string; value: ProductCategory }[] = [
  { label: 'All Bakes', value: 'all' },
  { label: 'Viennoiserie', value: 'viennoiserie' },
  { label: 'Artisan Sourdough', value: 'sourdough' },
  { label: 'Cakes & Tarts', value: 'cakes' },
  { label: 'Savory', value: 'savory' },
  { label: 'Coffee', value: 'coffee' },
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onOpenProductModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return BAKERY_PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.frenchName &&
          item.frenchName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 800);
  };

  return (
    <section id="menu" className="py-20 bg-[#FAF6F0] text-[#2B170E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C59B27] mb-2">
            Handcrafted Every Dawn
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1B0D07] font-normal tracking-tight mb-4">
            Our Artisan Menu
          </h2>
          <p className="text-base text-[#2B170E]/75 leading-relaxed font-light">
            Every loaf and pastry is made from scratch with wild yeast starters, pure churned butter, and slow, temperature-controlled fermentation.
          </p>
        </div>

        {/* Filter Toolbar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#D4A373]/20">
          {/* Category Tabs (Segmented Control) */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto p-1 bg-[#F4EFEB] rounded-sm max-w-full">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.value
                    ? 'bg-[#1B0D07] text-[#FAF6F0] shadow-sm'
                    : 'text-[#2B170E]/70 hover:text-[#1B0D07] hover:bg-white/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2B170E]/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search croissants, sourdough..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#D4A373]/30 rounded-sm text-xs text-[#2B170E] placeholder-[#2B170E]/40 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] transition-all"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#F4EFEB] rounded-sm p-8">
            <p className="font-serif text-xl text-[#2B170E]">No bakery items found.</p>
            <p className="text-xs text-[#2B170E]/60 mt-1">Try another keyword or view all categories.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold uppercase bg-[#1B0D07] text-[#FAF6F0] rounded-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => {
              const isAdded = addedId === product.id;
              return (
                <article
                  key={product.id}
                  onClick={() => onOpenProductModal(product)}
                  className="group bg-white rounded-sm border border-[#D4A373]/20 overflow-hidden flex flex-col justify-between hover:border-[#D4A373]/60 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  {/* Image container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B0D07]">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/videos/bakery-hero-poster.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Quick view button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProductModal(product);
                      }}
                      aria-label={`View details of ${product.name}`}
                      className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white text-[#1B0D07] rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {product.frenchName && (
                      <span className="absolute bottom-2.5 left-3 text-[11px] font-serif italic text-[#FAF6F0]/90 drop-shadow-sm">
                        {product.frenchName}
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-serif text-lg font-medium text-[#1B0D07] leading-snug group-hover:text-[#C59B27] transition-colors">
                          {product.name}
                        </h3>
                        <span className="font-mono tabular-nums text-base font-semibold text-[#1B0D07] whitespace-nowrap">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="text-xs text-[#2B170E]/70 line-clamp-2 leading-relaxed mb-4">
                        {product.description}
                      </p>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-[#D4A373]/15 flex items-center justify-between">
                      <span className="text-[11px] text-[#2B170E]/60 uppercase tracking-wider">
                        {product.category}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(product, e)}
                        className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center gap-1 cursor-pointer ${
                          isAdded
                            ? 'bg-[#1B0D07] text-[#FAF6F0]'
                            : 'bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07]'
                        }`}
                      >
                        {isAdded ? (
                          'Added!'
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
