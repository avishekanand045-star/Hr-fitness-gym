import React, { useState } from 'react';
import { 
  X, 
  Crown, 
  Check, 
  Sparkles, 
  CreditCard, 
  Tag, 
  CheckCircle2, 
  ShieldCheck,
  ArrowRight,
  QrCode
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MEMBERSHIP_PLANS, GYM_INFO } from '../data/gymData';
import { MembershipPlan } from '../types';

interface QuickEnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlanId?: string;
}

export const QuickEnrollModal: React.FC<QuickEnrollModalProps> = ({ 
  isOpen, 
  onClose, 
  selectedPlanId = 'gold' 
}) => {
  const [currentPlanId, setCurrentPlanId] = useState<string>(selectedPlanId);
  const [duration, setDuration] = useState<'monthly' | 'quarterly' | 'halfYearly' | 'annual'>('quarterly');
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  if (!isOpen) return null;

  const currentPlan = MEMBERSHIP_PLANS.find(p => p.id === currentPlanId) || MEMBERSHIP_PLANS[1];
  const rawPrice = currentPlan.pricing[duration];
  const discountAmount = discountApplied ? Math.round(rawPrice * 0.10) : 0;
  const finalPrice = rawPrice - discountAmount;

  const applyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'FIRSTFIT' || couponCode.trim().toUpperCase() === 'DUMKA10') {
      setDiscountApplied(true);
    } else {
      alert('Invalid coupon code. Try using "FIRSTFIT" for 10% off!');
    }
  };

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setIsSuccess(true);
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#EF4444', '#10B981'],
      });
    } catch (e) {
      console.error(e);
    }
  };

  const openWhatsAppCheckout = () => {
    const msg = `Hi HR Fitness Dumka! I want to join *${currentPlan.name}* plan.\n\n*Member:* ${formData.name}\n*Phone:* ${formData.phone}\n*Duration:* ${duration}\n*Total Amount:* ₹${finalPrice.toLocaleString('en-IN')}\n\nPlease share the UPI QR code or counter payment slot!`;
    const url = `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0D121D] border border-amber-500/40 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-r from-zinc-900 to-[#121826]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white font-heading">
                {isSuccess ? 'Enrollment Initiated!' : 'Join HR Fitness Dumka'}
              </h3>
              <p className="text-xs text-zinc-400">
                VIP Road, Dumka &bull; Instant Counter or UPI Activation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {!isSuccess ? (
            <form onSubmit={handleEnroll} className="space-y-6">
              
              {/* Plan Choice Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                  Select Membership Tier
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {MEMBERSHIP_PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setCurrentPlanId(plan.id)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        currentPlanId === plan.id
                          ? 'bg-amber-500/20 border-amber-500 text-white shadow-lg'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <p className="text-xs font-bold truncate">{plan.name}</p>
                      <p className="text-[10px] text-amber-400/90 font-mono mt-0.5">
                        ₹{plan.pricing.monthly}/mo
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration Choice */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                  Select Duration
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { key: 'monthly' as const, label: '1 Month' },
                    { key: 'quarterly' as const, label: '3 Months (15% Off)' },
                    { key: 'halfYearly' as const, label: '6 Months (25% Off)' },
                    { key: 'annual' as const, label: '12 Months (40% Off)' },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setDuration(item.key)}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                        duration === item.key
                          ? 'bg-amber-500 text-black border-amber-500'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                    Your Full Name <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Hansda"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                    Phone / WhatsApp <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98351 28945"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Coupon Code Section */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. FIRSTFIT)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl pl-10 pr-3 py-2 text-xs uppercase text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-xs font-bold border border-zinc-700"
                >
                  Apply
                </button>
              </div>

              {/* Pricing Summary Box */}
              <div className="p-4 rounded-2xl bg-zinc-950/90 border border-white/5 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-300">
                  <span>{currentPlan.name} ({duration}):</span>
                  <span>₹{rawPrice.toLocaleString('en-IN')}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Coupon Discount (10%):</span>
                    <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-white pt-2 border-t border-zinc-800">
                  <span>Total Payable:</span>
                  <span className="text-amber-400 font-mono">₹{finalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Submit / WhatsApp action */}
              <div className="space-y-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Confirm Membership</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-center text-zinc-400">
                  Payment modes supported: UPI (GPay/PhonePe), Credit/Debit Card, Net Banking, or Cash at Gym Desk.
                </p>
              </div>

            </form>
          ) : (
            /* Success confirmation */
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-black text-white font-heading">
                  Welcome to the HR Fitness Family!
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto">
                  Hi <strong>{formData.name}</strong>, your membership booking for <strong>{currentPlan.name}</strong> has been registered.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-950 border border-amber-500/30 text-xs text-left space-y-1.5 max-w-md mx-auto">
                <div className="flex justify-between text-zinc-400">
                  <span>Plan:</span>
                  <strong className="text-white">{currentPlan.name}</strong>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Duration:</span>
                  <strong className="text-white">{duration}</strong>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Total Amount:</span>
                  <strong className="text-amber-400 font-mono text-sm">₹{finalPrice.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <button
                onClick={openWhatsAppCheckout}
                className="w-full max-w-md mx-auto py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <span>Finalize on WhatsApp &amp; Get QR Receipt</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onClose}
                className="text-xs text-zinc-400 hover:text-white underline block mx-auto"
              >
                Close Window
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
