import React from 'react';

export const StorySection: React.FC = () => {
  return (
    <section id="craft" className="py-24 bg-[#1B0D07] text-[#FAF6F0] relative overflow-hidden">
      {/* Subtle texture background */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-sm overflow-hidden border border-[#D4A373]/30 shadow-2xl">
              <img
                src="/videos/bakery-shop.jpg"
                alt="Crème & Crumb artisan bakery interior and glass display counter"
                referrerPolicy="no-referrer"
                className="w-full h-[460px] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/videos/bakery-hero-poster.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B0D07]/80 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#1B0D07]/80 backdrop-blur-md rounded-sm border border-[#D4A373]/30">
                <p className="text-xs uppercase tracking-widest text-[#D4A373] font-semibold mb-1">
                  Crème & Crumb Hearth
                </p>
                <p className="font-serif italic text-sm text-[#FAF6F0]/90">
                  "Bread is not rushed; it is listened to. From the crackle of the crust to the warmth of the crumb."
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Craft Story */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4A373] mb-3">
              The Artisan Philosophy
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#FAF6F0] mb-6 leading-[1.15]">
              Every Loaf Has a Memory
            </h2>
            <p className="text-base text-[#FAF6F0]/80 leading-relaxed font-light mb-8">
              At Crème & Crumb, we revive centuries-old European baking traditions. We reject commercial improvers, accelerated dough conditioners, and shortcuts. Every dough rests for up to 48 hours in our cold fermenting cellars, developing complex lactic acids, caramelized crusts, and gentle digestibility.
            </p>

            {/* Three Craft Pillars */}
            <div className="space-y-6 border-t border-[#D4A373]/20 pt-8">
              <div>
                <h3 className="font-serif text-xl text-[#FAF6F0] font-medium mb-1">
                  01. Wild Fermentation & Living Mother
                </h3>
                <p className="text-xs text-[#FAF6F0]/70 leading-relaxed">
                  Our starter was born in 2018 and fed twice daily with organic stoneground rye and spring water, creating airy bubbles and balanced acidity.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#FAF6F0] font-medium mb-1">
                  02. Normandy AOP Churned Butter
                </h3>
                <p className="text-xs text-[#FAF6F0]/70 leading-relaxed">
                  Imported directly from Isigny Sainte-Mère, cultured with 84% butterfat for our viennoiserie's legendary shatter and melting richness.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#FAF6F0] font-medium mb-1">
                  03. Direct-Mill Heritage Grains
                </h3>
                <p className="text-xs text-[#FAF6F0]/70 leading-relaxed">
                  We work with independent regenerative millers using traditional granite stones to preserve the wheat germ, vitamin richness, and deep nutty aroma.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
