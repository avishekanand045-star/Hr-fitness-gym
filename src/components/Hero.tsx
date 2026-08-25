import React from 'react';
import { 
  Flame, 
  Sparkles, 
  Ticket, 
  ShieldCheck, 
  Award, 
  MapPin, 
  Play, 
  CheckCircle2,
  ChevronRight,
  Zap,
  Clock
} from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface HeroProps {
  onOpenFreePass: () => void;
  onOpenEnroll: (planId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenFreePass, onOpenEnroll }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-8 pb-16 lg:py-24 bg-[#090D14]">
      {/* Background Ambience & Lighting */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-80" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold shadow-inner">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>DUMKA&apos;S #1 LUXURY FITNESS ARENA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 hidden sm:inline-block"></span>
              <span className="text-zinc-400 hidden sm:inline-block">10,000+ SQ FT</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-heading tracking-tight text-white leading-[1.08]">
              UNLEASH YOUR <br className="hidden sm:inline" />
              <span className="text-gold-gradient">RAW POWER</span> &amp; FORM
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Transform your physique at <strong className="text-white">HR Fitness Dumka</strong> with bio-mechanical heavy iron, Olympic lifting platforms, eucalyptus steam sauna recovery, and certified master coaches.
            </p>

            {/* Key Value Checklist */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-300 font-medium pt-2">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Olympic Free Weights (Up to 60kg)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Eucalyptus Steam &amp; Spa</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Certified K11 &amp; ISSA Coaches</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Dedicated Ladies Hours</span>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              
              <button
                onClick={onOpenFreePass}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-black shadow-xl shadow-amber-500/25 active:scale-95 transition-all group"
              >
                <Ticket className="w-5 h-5 text-black group-hover:rotate-12 transition-transform" />
                <span>Claim Free 1-Day VIP Pass</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </button>

              <button
                onClick={() => onOpenEnroll('gold')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold bg-zinc-900/90 hover:bg-zinc-800 text-white border border-zinc-700 hover:border-amber-500/60 shadow-lg active:scale-95 transition-all"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Explore Plans (From ₹1,499)</span>
              </button>

            </div>

            {/* Location & Operating Hours Tag */}
            <div className="pt-3 flex items-center justify-center lg:justify-start gap-6 text-xs text-zinc-400 border-t border-zinc-800/80">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>VIP Road, Tinbazar, Dumka</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Mon-Sat: 5:30 AM - 10:00 PM</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500/40 via-red-500/30 to-amber-500/40 rounded-3xl blur-md opacity-75 group-hover:opacity-100 transition duration-1000"></div>

              {/* Main Card Container */}
              <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 shadow-2xl">
                
                {/* Hero Image */}
                <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
                    alt="HR Fitness Dumka Gym Floor"
                    className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D121D] via-[#0D121D]/40 to-transparent" />

                  {/* Floating VIP Pass Badge */}
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-500/40 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-bold text-white">VIP PASS AVAILABLE</span>
                  </div>

                  {/* Dumka Landmark Tag */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-zinc-300">
                    <div className="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                      <span className="text-amber-400 font-bold">HR TOWER</span> • 2nd &amp; 3rd Floor Arena
                    </div>
                    <div className="bg-amber-500 text-black font-black px-2.5 py-1.5 rounded-lg">
                      4.9 ★ RATED
                    </div>
                  </div>
                </div>

                {/* Sub Features Highlights inside card */}
                <div className="p-5 bg-[#0D121D] space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    
                    <div className="bg-zinc-800/60 p-3 rounded-xl border border-white/5 flex items-start gap-2.5">
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5">
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Bio-Mechanics</p>
                        <p className="text-[11px] text-zinc-400">65+ High-Grade Stations</p>
                      </div>
                    </div>

                    <div className="bg-zinc-800/60 p-3 rounded-xl border border-white/5 flex items-start gap-2.5">
                      <div className="p-2 rounded-lg bg-red-500/10 text-red-400 mt-0.5">
                        <Flame className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Steam Therapy</p>
                        <p className="text-[11px] text-zinc-400">Eucalyptus Detox Sauna</p>
                      </div>
                    </div>

                  </div>

                  {/* Instant Quick Pass Action */}
                  <button
                    onClick={onOpenFreePass}
                    className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Instant Digital Pass in 30 Seconds</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Proof Stats Bar */}
        <div className="mt-16 pt-8 border-t border-zinc-800/80 grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 text-center">
          {GYM_INFO.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1 p-3 rounded-xl bg-zinc-900/40 border border-white/5">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading">
                <span className="text-gold-gradient">{stat.value}</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">{stat.label}</div>
              <div className="text-[11px] text-zinc-400">{stat.unit}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
