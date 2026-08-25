import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Phone, 
  Clock, 
  MapPin, 
  Menu, 
  X, 
  Ticket, 
  ChevronRight, 
  Sparkles,
  MessageCircle
} from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface NavbarProps {
  onOpenFreePass: () => void;
  onOpenEnroll: (planId?: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenFreePass, onOpenEnroll, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simple check for gym operating hours
  useEffect(() => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;
    // 5:30 AM = 330 mins, 10:00 PM = 1320 mins
    setIsOpenNow(totalMinutes >= 330 && totalMinutes <= 1320);
  }, []);

  const navLinks = [
    { label: 'Facilities', href: '#facilities' },
    { label: 'Memberships', href: '#memberships' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Calculators', href: '#calculators' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Transformations', href: '#transformations' },
    { label: 'AI Coach', href: '#ai-coach' },
    { label: 'Location', href: '#contact' },
  ];

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-red-600 text-black text-xs font-semibold py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isOpenNow ? 'bg-emerald-800' : 'bg-red-800'} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${isOpenNow ? 'bg-emerald-950' : 'bg-red-950'}`}></span>
              </span>
              {isOpenNow ? 'GYM OPEN NOW (5:30 AM - 10:00 PM)' : 'OPENS AT 5:30 AM'}
            </span>
            <span className="hidden lg:inline text-black/80">|</span>
            <span className="hidden lg:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> VIP Road, Near Tinbazar Chowk, Dumka
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={`https://wa.me/${GYM_INFO.whatsappNumber}?text=Hi%20HR%20Fitness%20Dumka,%20I%20want%20to%20know%20about%20gym%20membership%20and%20timing`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:underline font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Support: {GYM_INFO.phone}
            </a>
            <span className="text-black/80">|</span>
            <span className="flex items-center gap-1 bg-black/15 px-2 py-0.5 rounded text-[11px]">
              <Sparkles className="w-3 h-3 text-amber-950" /> Special Ladies Slots Available
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0B0F17]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3' 
          : 'bg-[#0B0F17]/80 backdrop-blur-sm border-b border-white/5 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-red-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Dumbbell className="w-6 h-6 text-black rotate-[-30deg] stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold tracking-wider font-heading leading-none">
                <span className="text-white">HR</span>
                <span className="text-amber-500"> FITNESS</span>
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] text-zinc-400 uppercase">
                DUMKA • JHARKHAND
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-zinc-300 hover:text-amber-400 transition-colors py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenFreePass}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-zinc-800/90 hover:bg-zinc-700 text-amber-400 border border-amber-500/30 hover:border-amber-500 transition-all shadow-md active:scale-95"
            >
              <Ticket className="w-4 h-4 text-amber-400" />
              <span>Claim Free VIP Pass</span>
            </button>

            <button
              onClick={() => onOpenEnroll('gold')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-lg shadow-amber-500/25 active:scale-95 transition-all"
            >
              <span>Join Now</span>
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white border border-white/10 xl:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0D121D] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-300 bg-zinc-900/60 hover:bg-amber-500/10 hover:text-amber-400 border border-white/5 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFreePass();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-zinc-800 text-amber-400 border border-amber-500/40"
              >
                <Ticket className="w-4 h-4" />
                Claim Free 1-Day VIP Pass
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnroll('gold');
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg shadow-amber-500/20"
              >
                Join HR Fitness Dumka
              </button>

              <a
                href={`tel:${GYM_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-zinc-400 hover:text-white"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                Call Desk: {GYM_INFO.phone}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
