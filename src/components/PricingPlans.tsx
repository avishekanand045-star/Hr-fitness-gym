import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  Flame, 
  Crown, 
  ShieldCheck, 
  ArrowRight,
  Gift,
  Zap,
  Info
} from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { MembershipPlan } from '../types';

interface PricingPlansProps {
  onOpenEnroll: (planId: string) => void;
  onOpenFreePass: () => void;
}

type BillingCycle = 'monthly' | 'quarterly' | 'halfYearly' | 'annual';

export const PricingPlans: React.FC<PricingPlansProps> = ({ onOpenEnroll, onOpenFreePass }) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('quarterly');

  const cycles = [
    { key: 'monthly' as BillingCycle, label: '1 Month', discount: null },
    { key: 'quarterly' as BillingCycle, label: '3 Months', discount: 'SAVE 15%' },
    { key: 'halfYearly' as BillingCycle, label: '6 Months', discount: 'SAVE 25%' },
    { key: 'annual' as BillingCycle, label: '12 Months', discount: 'SAVE 40% • BEST VALUE' },
  ];

  const getMonthlyEquivalent = (plan: MembershipPlan, cycle: BillingCycle) => {
    switch (cycle) {
      case 'monthly': return plan.pricing.monthly;
      case 'quarterly': return Math.round(plan.pricing.quarterly / 3);
      case 'halfYearly': return Math.round(plan.pricing.halfYearly / 6);
      case 'annual': return Math.round(plan.pricing.annual / 12);
    }
  };

  const getFullPrice = (plan: MembershipPlan, cycle: BillingCycle) => {
    return plan.pricing[cycle];
  };

  return (
    <section id="memberships" className="py-20 bg-[#090D14] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>TRANSPARENT &amp; VALUE-PACKED</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            SELECT YOUR <span className="text-gold-gradient">MEMBERSHIP PASS</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            No hidden admission fees. All plans include locker access, showers, Wi-Fi, and posture evaluations.
          </p>
        </div>

        {/* Billing Cycle Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-xl max-w-full overflow-x-auto">
            {cycles.map((item) => (
              <button
                key={item.key}
                onClick={() => setBillingCycle(item.key)}
                className={`relative px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  billingCycle === item.key
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg shadow-amber-500/20'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <span>{item.label}</span>
                {item.discount && (
                  <span className={`ml-1.5 text-[10px] font-black uppercase px-1.5 py-0.5 rounded ${
                    billingCycle === item.key 
                      ? 'bg-black text-amber-300' 
                      : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {item.discount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isGold = plan.id === 'gold';
            const isPlatinum = plan.id === 'platinum';
            const monthlyEquiv = getMonthlyEquivalent(plan, billingCycle);
            const totalCost = getFullPrice(plan, billingCycle);

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl flex flex-col justify-between transition-all duration-300 ${
                  isGold
                    ? 'bg-gradient-to-b from-zinc-900 via-[#121824] to-zinc-950 border-2 border-amber-500/80 shadow-2xl shadow-amber-500/10 scale-100 lg:-translate-y-2'
                    : isPlatinum
                    ? 'bg-gradient-to-b from-zinc-900 via-[#1a1117] to-zinc-950 border-2 border-red-500/50 shadow-xl'
                    : 'bg-zinc-900/70 border border-white/10'
                } p-6 sm:p-8`}
              >
                {/* Top Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className={`px-4 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase shadow-md ${
                      isGold
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-amber-500/30'
                        : 'bg-gradient-to-r from-red-500 to-red-600 text-white'
                    }`}>
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Card Header & Price */}
                <div className="space-y-4">
                  <div className="pt-2">
                    <h3 className="text-2xl font-black text-white font-heading">{plan.name}</h3>
                    <p className="text-xs text-zinc-400 mt-1 min-h-[32px]">{plan.tagline}</p>
                  </div>

                  {/* Pricing Display */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs font-semibold text-zinc-400">₹</span>
                      <span className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
                        {monthlyEquiv.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-medium text-zinc-400">/ month</span>
                    </div>
                    {billingCycle !== 'monthly' && (
                      <p className="text-xs text-amber-400/90 font-medium">
                        Total: ₹{totalCost.toLocaleString('en-IN')} billed for {
                          billingCycle === 'quarterly' ? '3 months' :
                          billingCycle === 'halfYearly' ? '6 months' : '1 year'
                        }
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      What&apos;s Included:
                    </p>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                          <div className={`p-0.5 rounded-full mt-0.5 ${
                            isGold ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}

                      {/* Not Included features */}
                      {plan.notIncluded?.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-500 line-through opacity-75">
                          <div className="p-0.5 rounded-full mt-0.5 bg-zinc-800 text-zinc-600">
                            <X className="w-3.5 h-3.5" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action CTA */}
                <div className="pt-8 space-y-3">
                  <button
                    onClick={() => onOpenEnroll(plan.id)}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 ${
                      isGold
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-amber-500/20'
                        : isPlatinum
                        ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white shadow-red-500/20'
                        : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700'
                    }`}
                  >
                    <span>Choose {plan.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-center text-zinc-400">
                    Instant activation at gym counter or online via UPI / Cards
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Special Discounts & Trial Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-zinc-900 via-[#141b2b] to-zinc-900 border border-amber-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30 hidden sm:block">
              <Gift className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white font-heading">
                College Student &amp; Couple Discounts Available!
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400">
                Show valid student ID (SP College, Dumka Engineering, Zila School alumni) for flat ₹500 off on 6+ month plans.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenFreePass}
              className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 border border-amber-500/30 text-xs sm:text-sm font-bold whitespace-nowrap"
            >
              Try 1-Day Free First
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
