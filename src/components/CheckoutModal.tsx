import React, { useState, useEffect } from 'react';
import { CartItem, OrderDetails } from '../types';
import {
  X,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Check,
  Flame,
  PackageCheck,
  HeartHandshake,
  ChevronRight,
  Play,
  Pause,
  Receipt,
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderPlaced: () => void;
}

export type OrderStageKey = 'Received' | 'Baking' | 'Ready for Pickup' | 'Collected';

interface OrderStageInfo {
  key: OrderStageKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  kitchenNote: string;
  estimatedTime: string;
}

const ORDER_STAGES: OrderStageInfo[] = [
  {
    key: 'Received',
    label: 'Received',
    icon: Receipt,
    description: 'Order confirmed and queued in our kitchen deck. Flour, grains, and Normandy butter reserved.',
    kitchenNote: 'Ticket printed at hearth station #2',
    estimatedTime: 'Just now',
  },
  {
    key: 'Baking',
    label: 'Baking',
    icon: Flame,
    description: 'Baking inside our stone-deck hearth ovens at 250°C. Developing caramelized crusts and honeycomb crumb.',
    kitchenNote: 'Active deck batch firing',
    estimatedTime: '~15-20 mins',
  },
  {
    key: 'Ready for Pickup',
    label: 'Ready for Pickup',
    icon: PackageCheck,
    description: 'Freshly pulled, rested, and packed inside our custom butterproof parchment boxes with gold seal.',
    kitchenNote: 'Holding warm at pickup counter',
    estimatedTime: 'Ready now',
  },
  {
    key: 'Collected',
    label: 'Collected',
    icon: HeartHandshake,
    description: 'Order successfully collected by guest. Bon appétit and merci for supporting Crème & Crumb!',
    kitchenNote: 'Hearth transaction complete',
    estimatedTime: 'Complete',
  },
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderPlaced,
}) => {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [timeSlot, setTimeSlot] = useState('Today · Ready in 30 mins');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);

  // Order tracking status state: 0 = Received, 1 = Baking, 2 = Ready for Pickup, 3 = Collected
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [isAutoSimulating, setIsAutoSimulating] = useState<boolean>(true);

  // Auto-progress simulation timer
  useEffect(() => {
    if (!confirmedOrder || !isAutoSimulating) return;
    if (currentStageIndex >= ORDER_STAGES.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentStageIndex((prev) => Math.min(prev + 1, ORDER_STAGES.length - 1));
    }, 4500);

    return () => clearTimeout(timer);
  }, [confirmedOrder, currentStageIndex, isAutoSimulating]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const deliveryFee = fulfillment === 'delivery' && subtotal < 35 ? 4.5 : 0;
  const total = subtotal + tax + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order: OrderDetails = {
      orderId: `CC-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: name || 'Valued Guest',
      phone: phone || '(555) 234-5678',
      email: email || 'guest@cremeandcrumb.com',
      fulfillmentType: fulfillment,
      address: fulfillment === 'delivery' ? address : 'Bakery Counter Pickup',
      timeSlot,
      items: [...items],
      subtotal,
      tax,
      deliveryFee,
      total,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConfirmedOrder(order);
    setCurrentStageIndex(0); // Start at stage 'Received'
    setIsAutoSimulating(true);
    onOrderPlaced();
  };

  const handleReset = () => {
    setConfirmedOrder(null);
    setCurrentStageIndex(0);
    onClose();
  };

  const activeStage = ORDER_STAGES[currentStageIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF6F0] text-[#2B170E] rounded-sm shadow-2xl p-6 sm:p-8 my-8 border border-[#D4A373]/40"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close checkout"
          className="absolute top-4 right-4 p-2 text-[#2B170E]/60 hover:text-[#1B0D07] rounded-sm cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmedOrder ? (
          <div>
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C59B27] mb-1">
                Crème & Crumb Order Desk
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1B0D07]">
                Complete Your Artisan Order
              </h2>
            </div>

            {/* Fulfillment Type Toggle */}
            <div className="grid grid-cols-2 gap-3 mb-6 p-1 bg-[#F4EFEB] rounded-sm">
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                  fulfillment === 'pickup'
                    ? 'bg-[#1B0D07] text-[#FAF6F0] shadow-sm'
                    : 'text-[#2B170E]/70 hover:text-[#1B0D07]'
                }`}
              >
                Bakery Pickup (Free)
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('delivery')}
                className={`py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                  fulfillment === 'delivery'
                    ? 'bg-[#1B0D07] text-[#FAF6F0] shadow-sm'
                    : 'text-[#2B170E]/70 hover:text-[#1B0D07]'
                }`}
              >
                Local Courier Delivery
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B0D07] uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Amélie Dubois"
                    className="w-full px-3 py-2 bg-white border border-[#D4A373]/40 rounded-sm text-xs text-[#2B170E] focus:outline-none focus:border-[#C59B27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B0D07] uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 019-2834"
                    className="w-full px-3 py-2 bg-white border border-[#D4A373]/40 rounded-sm text-xs text-[#2B170E] focus:outline-none focus:border-[#C59B27]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B0D07] uppercase tracking-wider mb-1">
                  Email for Receipt
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="amelie@example.com"
                  className="w-full px-3 py-2 bg-white border border-[#D4A373]/40 rounded-sm text-xs text-[#2B170E] focus:outline-none focus:border-[#C59B27]"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label className="block text-xs font-semibold text-[#1B0D07] uppercase tracking-wider mb-1">
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="124 West End Avenue, Apt 4B"
                    className="w-full px-3 py-2 bg-white border border-[#D4A373]/40 rounded-sm text-xs text-[#2B170E] focus:outline-none focus:border-[#C59B27]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#1B0D07] uppercase tracking-wider mb-1">
                  Time Preference
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#D4A373]/40 rounded-sm text-xs text-[#2B170E] focus:outline-none focus:border-[#C59B27]"
                >
                  <option value="Today · Ready in 30 mins">Today · Ready in 30 mins (ASAP)</option>
                  <option value="Today · 11:30 AM (Fresh Warm Batch)">Today · 11:30 AM (Fresh Warm Batch)</option>
                  <option value="Today · 02:30 PM (Afternoon Tea)">Today · 02:30 PM (Afternoon Tea)</option>
                  <option value="Tomorrow · 08:00 AM (Early Breakfast)">Tomorrow · 08:00 AM (Early Breakfast)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B0D07] uppercase tracking-wider mb-1">
                  Notes for the Baker (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Please slice sourdough thick / Birthday candle"
                  className="w-full px-3 py-2 bg-white border border-[#D4A373]/40 rounded-sm text-xs text-[#2B170E] focus:outline-none focus:border-[#C59B27]"
                />
              </div>

              {/* Order summary breakdown */}
              <div className="p-4 bg-[#F4EFEB] rounded-sm border border-[#D4A373]/20 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#2B170E]/80">
                  <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#2B170E]/80">
                  <span>Tax (8%)</span>
                  <span className="font-mono tabular-nums">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#2B170E]/80">
                  <span>{fulfillment === 'pickup' ? 'Store Pickup' : 'Courier Delivery'}</span>
                  <span className="font-mono tabular-nums">
                    {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#D4A373]/20 flex justify-between font-semibold text-sm text-[#1B0D07]">
                  <span>Total Amount</span>
                  <span className="font-mono tabular-nums font-bold text-base">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] text-xs font-semibold uppercase tracking-wider rounded-sm transition-all shadow-md cursor-pointer"
              >
                Place Artisan Order · ${total.toFixed(2)}
              </button>
            </form>
          </div>
        ) : (
          /* Confirmed Order Tracking & Visual Status Bar */
          <div className="py-2 space-y-6">
            {/* Header info */}
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#C59B27]/20 border border-[#C59B27] text-[#1B0D07] flex items-center justify-center">
                <activeStage.icon className="w-6 h-6 text-[#C59B27]" />
              </div>

              <p className="text-xs uppercase tracking-widest text-[#C59B27] font-semibold mb-1">
                Order Tracking & Hearth Status
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#1B0D07]">
                Merci, {confirmedOrder.customerName}!
              </h2>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className="font-mono text-xs font-bold text-[#1B0D07] bg-[#F4EFEB] px-2.5 py-0.5 rounded-sm border border-[#D4A373]/30">
                  Order #{confirmedOrder.orderId}
                </span>
                <span className="text-xs text-[#2B170E]/60">· {confirmedOrder.createdAt}</span>
              </div>
            </div>

            {/* VISUAL ORDER TRACKING STATUS BAR: Received -> Baking -> Ready for Pickup -> Collected */}
            <div className="bg-white p-5 sm:p-6 rounded-sm border border-[#D4A373]/30 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1B0D07]">
                  Live Baking Progress
                </span>
                {/* Auto-simulation toggle & manual step advance */}
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsAutoSimulating(!isAutoSimulating)}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-xs border border-[#D4A373]/30 text-[11px] text-[#2B170E]/70 hover:text-[#1B0D07] bg-[#FAF6F0] cursor-pointer"
                    title={isAutoSimulating ? 'Pause automatic stage updates' : 'Resume automatic stage updates'}
                  >
                    {isAutoSimulating ? <Pause className="w-3 h-3 text-[#C59B27]" /> : <Play className="w-3 h-3 text-emerald-600" />}
                    <span>{isAutoSimulating ? 'Auto: ON' : 'Auto: OFF'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentStageIndex((prev) => (prev + 1) % ORDER_STAGES.length)}
                    className="flex items-center gap-1 px-2.5 py-0.5 rounded-xs bg-[#1B0D07] text-[#FAF6F0] hover:bg-[#C59B27] hover:text-[#1B0D07] text-[11px] font-medium transition-colors cursor-pointer"
                  >
                    <span>Next Stage</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Progress Steps Track */}
              <div className="relative pt-2 pb-1">
                {/* Connecting Progress Track Bar */}
                <div className="absolute top-[26px] left-[10%] right-[10%] h-1 bg-[#EBE3D9] rounded-full z-0">
                  <div
                    className="h-full bg-[#C59B27] rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${(currentStageIndex / (ORDER_STAGES.length - 1)) * 100}%`,
                    }}
                  />
                </div>

                {/* 4 Interactive Stage Nodes */}
                <div className="relative z-10 grid grid-cols-4 gap-1 text-center">
                  {ORDER_STAGES.map((stage, idx) => {
                    const isCompleted = idx < currentStageIndex;
                    const isCurrent = idx === currentStageIndex;
                    const isUpcoming = idx > currentStageIndex;
                    const IconComp = stage.icon;

                    return (
                      <button
                        key={stage.key}
                        type="button"
                        onClick={() => {
                          setCurrentStageIndex(idx);
                          setIsAutoSimulating(false); // Pause auto-timer if user manually selects a stage
                        }}
                        className="group flex flex-col items-center cursor-pointer transition-all focus:outline-none"
                      >
                        {/* Node circle */}
                        <div
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isCompleted
                              ? 'bg-[#C59B27] text-[#1B0D07] shadow-sm'
                              : isCurrent
                              ? 'bg-[#1B0D07] text-[#FAF6F0] ring-4 ring-[#C59B27]/30 scale-110 shadow-md'
                              : 'bg-white text-[#2B170E]/40 border-2 border-[#EBE3D9] group-hover:border-[#C59B27]/50'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-5 h-5 stroke-[2.5]" />
                          ) : (
                            <IconComp className={`w-4 h-4 sm:w-5 sm:h-5 ${isCurrent ? 'text-[#F3D082]' : ''}`} />
                          )}
                        </div>

                        {/* Stage Label */}
                        <span
                          className={`mt-2 text-[11px] sm:text-xs font-semibold tracking-wide transition-colors leading-tight ${
                            isCurrent
                              ? 'text-[#1B0D07] font-bold underline decoration-[#C59B27] decoration-2 underline-offset-4'
                              : isCompleted
                              ? 'text-[#C59B27]'
                              : 'text-[#2B170E]/50'
                          }`}
                        >
                          {stage.label}
                        </span>

                        {/* Status micro-pill */}
                        <span
                          className={`text-[9px] mt-0.5 font-mono ${
                            isCurrent
                              ? 'text-[#C59B27] font-medium'
                              : isCompleted
                              ? 'text-emerald-700'
                              : 'text-transparent'
                          }`}
                        >
                          {isCompleted ? 'Done' : isCurrent ? 'Active' : '.'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Kitchen Stage Status Box */}
              <div className="mt-4 p-3.5 bg-[#FAF6F0] rounded-sm border border-[#D4A373]/25 flex items-start gap-3 transition-all duration-300">
                <div className="p-2 rounded-full bg-[#1B0D07] text-[#F3D082] shrink-0 mt-0.5">
                  <activeStage.icon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#1B0D07]">
                      Stage {currentStageIndex + 1} of 4: {activeStage.label}
                    </p>
                    <span className="font-mono text-[11px] text-[#C59B27] font-semibold">
                      {activeStage.estimatedTime}
                    </span>
                  </div>
                  <p className="text-xs text-[#2B170E]/80 mt-1 leading-relaxed">
                    {activeStage.description}
                  </p>
                  <p className="text-[10px] text-[#2B170E]/60 mt-1 font-mono italic">
                    📍 {activeStage.kitchenNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Order details summary */}
            <div className="bg-white p-5 rounded-sm border border-[#D4A373]/30 text-left space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#1B0D07] font-semibold">
                <Clock className="w-4 h-4 text-[#C59B27]" />
                <span>Scheduled for: {confirmedOrder.timeSlot}</span>
              </div>
              <div className="flex items-center gap-2 text-[#2B170E]/80">
                <MapPin className="w-4 h-4 text-[#C59B27]" />
                <span>
                  {confirmedOrder.fulfillmentType === 'pickup'
                    ? 'Pick up at: Crème & Crumb, 142 Rue de la Paix, Hearth Counter'
                    : `Delivering to: ${confirmedOrder.address}`}
                </span>
              </div>
              <div className="pt-2 border-t border-[#D4A373]/20 flex justify-between font-semibold">
                <span>Total Paid</span>
                <span className="font-mono tabular-nums text-sm">
                  ${confirmedOrder.total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-8 py-3 bg-[#1B0D07] text-[#FAF6F0] hover:bg-[#C59B27] hover:text-[#1B0D07] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                Back to Bakery
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
