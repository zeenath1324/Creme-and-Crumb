import React from 'react';
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';

export const VisitSection: React.FC = () => {
  return (
    <section id="visit" className="py-20 bg-[#FAF6F0] text-[#2B170E] border-t border-[#D4A373]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C59B27] mb-2">
            The Bakery & Espresso Bar
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1B0D07] font-normal tracking-tight mb-4">
            Visit Crème & Crumb
          </h2>
          <p className="text-sm text-[#2B170E]/75 leading-relaxed font-light">
            Step through our doors to the warmth of roasted espresso beans, fresh vanilla mousseline, and crackling sourdough hot from the hearth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Hours */}
          <div className="bg-white p-8 rounded-sm border border-[#D4A373]/25 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#FAF6F0] text-[#C59B27] flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-[#1B0D07] font-medium mb-4">
                Bakery Hours
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between pb-2 border-b border-[#D4A373]/15">
                  <span className="font-medium text-[#1B0D07]">Monday – Friday</span>
                  <span className="font-mono tabular-nums text-[#2B170E]/70">06:30 AM – 06:00 PM</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#D4A373]/15">
                  <span className="font-medium text-[#1B0D07]">Saturday</span>
                  <span className="font-mono tabular-nums text-[#2B170E]/70">07:00 AM – 05:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-[#1B0D07]">Sunday</span>
                  <span className="font-mono tabular-nums text-[#2B170E]/70">07:30 AM – 03:00 PM</span>
                </div>
              </div>
            </div>
            <p className="text-[11px] text-[#2B170E]/60 mt-6 pt-4 border-t border-[#D4A373]/15">
              * Morning viennoiserie sells out quickly. Reserve online for guaranteed pickup.
            </p>
          </div>

          {/* Card 2: Location */}
          <div className="bg-white p-8 rounded-sm border border-[#D4A373]/25 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#FAF6F0] text-[#C59B27] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl text-[#1B0D07] font-medium mb-3">
                Our Hearth & Counter
              </h3>
              <p className="text-xs text-[#2B170E]/80 leading-relaxed mb-4">
                142 Rue de la Paix, Hearth District<br />
                Near Saint-Germain Court<br />
                Parisian / Artisan Quarter
              </p>
              <div className="space-y-2 text-xs text-[#2B170E]/75">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>+1 (555) 234-CRUMB (2786)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>bonjour@cremeandcrumb.com</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D4A373]/15">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B0D07] hover:text-[#C59B27] transition-colors cursor-pointer">
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Maps (Get Directions)</span>
              </span>
            </div>
          </div>

          {/* Card 3: Custom & Celebration Orders */}
          <div className="bg-[#1B0D07] text-[#FAF6F0] p-8 rounded-sm border border-[#D4A373]/30 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4A373] block mb-2">
                Bespoke Orders
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#FAF6F0] mb-3">
                Celebration Cakes & Catering
              </h3>
              <p className="text-xs text-[#FAF6F0]/75 leading-relaxed mb-6 font-light">
                Hosting a wedding, morning breakfast meeting, or milestone anniversary? Our pastry chefs handcraft tiered Valrhona chocolate cakes, customized tart platters, and artisan bread boards.
              </p>
            </div>

            <div className="pt-4 border-t border-[#D4A373]/20">
              <p className="text-[11px] text-[#D4A373] mb-3">
                48-hour advance notice recommended for custom tiered creations.
              </p>
              <a
                href="#menu"
                className="inline-block w-full py-2.5 text-center text-xs font-semibold uppercase tracking-wider bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] rounded-sm transition-colors"
              >
                Browse Cake Collection
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
