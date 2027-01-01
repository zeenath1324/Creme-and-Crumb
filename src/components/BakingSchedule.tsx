import React from 'react';
import { DAILY_OVEN_SCHEDULE } from '../data/products';
import { Clock } from 'lucide-react';

export const BakingSchedule: React.FC = () => {
  return (
    <section id="schedule" className="bg-[#24130A] text-[#FAF6F0] py-12 border-b border-[#D4A373]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4A373] mb-1 font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>Deck Oven Times</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF6F0] font-normal tracking-tight">
              Today's Baking Schedule
            </h2>
          </div>
          <p className="text-sm text-[#FAF6F0]/75 max-w-md">
            Our stone-deck ovens fire at 04:00 AM. We pull small, artisanal batches every few hours so your bread and viennoiserie are always at peak fragrance.
          </p>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DAILY_OVEN_SCHEDULE.map((batch, idx) => (
            <div
              key={idx}
              className="bg-[#1B0D07]/60 border border-[#D4A373]/20 p-4 rounded-sm flex flex-col justify-between hover:border-[#D4A373]/50 transition-colors"
            >
              <div>
                <span className="font-mono tabular-nums text-xs font-semibold text-[#D4A373] tracking-wide block mb-1">
                  {batch.time}
                </span>
                <h3 className="text-sm font-medium text-[#FAF6F0] leading-snug">
                  {batch.item}
                </h3>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#FAF6F0]/70">
                <span className="text-[11px] uppercase tracking-wider text-[#D4A373]">
                  {batch.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
