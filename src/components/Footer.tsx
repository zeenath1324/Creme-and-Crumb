import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-[#120703] text-[#FAF6F0] pt-16 pb-12 border-t border-[#D4A373]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4A373]/20">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <h3 className="font-serif text-3xl font-medium text-[#FAF6F0] mb-3">
              Crème & Crumb
            </h3>
            <p className="text-xs text-[#FAF6F0]/70 max-w-sm leading-relaxed mb-6 font-light">
              Purveyors of slow-fermented sourdough, handcrafted French pastries, and celebratory confections. Baked fresh every sunrise with pure butter and unhurried patience.
            </p>
            <div className="flex items-center gap-3 text-xs text-[#D4A373]">
              <span>Organic Stoneground Flour</span>
              <span aria-hidden="true">·</span>
              <span>Normandy AOP Butter</span>
              <span aria-hidden="true">·</span>
              <span>Zero Preservatives</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A373] mb-4">
              Bakery Navigation
            </p>
            <ul className="space-y-2.5 text-xs text-[#FAF6F0]/80">
              <li>
                <a href="#menu" className="hover:text-[#D4A373] transition-colors">
                  Artisan Menu & Sourdough
                </a>
              </li>
              <li>
                <a href="#craft" className="hover:text-[#D4A373] transition-colors">
                  Our Fermentation Craft
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#D4A373] transition-colors">
                  Daily Oven Batch Schedule
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#D4A373] transition-colors">
                  Store Hours & Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A373] mb-2">
              The Morning Bake Dispatch
            </p>
            <p className="text-xs text-[#FAF6F0]/70 mb-4 font-light">
              Receive notifications for seasonal weekend specials, holiday galettes, and limited batch releases.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="flex-1 px-3 py-2 bg-white/10 border border-[#D4A373]/30 rounded-sm text-xs text-[#FAF6F0] placeholder-[#FAF6F0]/40 focus:outline-none focus:border-[#C59B27]"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="px-4 py-2 bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] text-xs font-semibold uppercase rounded-sm transition-colors flex items-center justify-center cursor-pointer"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] text-[#D4A373] mt-2">
                Merci! You're subscribed to our dawn dispatch.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF6F0]/50 gap-4">
          <p>© {new Date().getFullYear()} Crème & Crumb Artisan Bakery. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Freshly Baked Daily</span>
            <span aria-hidden="true">·</span>
            <span>Handcrafted in Small Batches</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
