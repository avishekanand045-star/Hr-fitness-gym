import React from 'react';
import { 
  Dumbbell, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Instagram, 
  Facebook, 
  Youtube, 
  MessageCircle, 
  Sparkles, 
  Heart,
  ChevronRight
} from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface FooterProps {
  onOpenFreePass: () => void;
  onOpenEnroll: (planId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenFreePass, onOpenEnroll }) => {
  return (
    <footer className="bg-[#070A0F] text-zinc-400 border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-800/80">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center shadow-lg text-black">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-black text-white font-heading tracking-wider">
                  HR <span className="text-amber-500">FITNESS</span>
                </span>
                <span className="block text-[10px] tracking-[0.2em] font-bold text-zinc-400">
                  DUMKA &bull; JHARKHAND
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Dumka&apos;s ultimate 10,000+ sq. ft. modern training destination. Combining bio-mechanical plate-loaded machines, eucalyptus recovery steam suites, certified master trainers, and customized Indian nutritional planning.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${GYM_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-zinc-300 transition-colors border border-white/5"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-pink-600 hover:text-white flex items-center justify-center text-zinc-300 transition-colors border border-white/5"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-blue-600 hover:text-white flex items-center justify-center text-zinc-300 transition-colors border border-white/5"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-red-600 hover:text-white flex items-center justify-center text-zinc-300 transition-colors border border-white/5"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#facilities" className="hover:text-amber-400 transition-colors">Facility Zones</a></li>
              <li><a href="#memberships" className="hover:text-amber-400 transition-colors">Membership Plans</a></li>
              <li><a href="#schedule" className="hover:text-amber-400 transition-colors">Class Timetable</a></li>
              <li><a href="#calculators" className="hover:text-amber-400 transition-colors">BMR &amp; 1RM Calculator</a></li>
              <li><a href="#trainers" className="hover:text-amber-400 transition-colors">Certified Trainers</a></li>
              <li><a href="#transformations" className="hover:text-amber-400 transition-colors">Transformation Stories</a></li>
              <li><a href="#ai-coach" className="hover:text-amber-400 transition-colors">AI Workout Coach</a></li>
            </ul>
          </div>

          {/* Col 3: Operating Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Gym Timings
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between pb-1 border-b border-zinc-800">
                <span>Mon &ndash; Fri:</span>
                <span className="font-bold text-white">5:30 AM &ndash; 10:00 PM</span>
              </div>
              <div className="flex justify-between pb-1 border-b border-zinc-800">
                <span>Saturday:</span>
                <span className="font-bold text-white">5:30 AM &ndash; 9:30 PM</span>
              </div>
              <div className="flex justify-between pb-1 border-b border-zinc-800">
                <span>Sunday:</span>
                <span className="font-bold text-amber-400">6:00 AM &ndash; 1:00 PM</span>
              </div>
              <div className="pt-1 text-[11px] text-amber-300/80">
                ⚡ Ladies Special Assistance Slots: 11:00 AM - 1:00 PM &amp; 4:00 PM - 5:30 PM
              </div>
            </div>
          </div>

          {/* Col 4: Location & Direct Touch (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Visit Arena
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>{GYM_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{GYM_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <span>{GYM_INFO.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenFreePass}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Claim Free 1-Day Trial Pass</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Attribution Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} HR Fitness Dumka. All rights reserved. Registered Fitness Facility in Dumka, Jharkhand.
          </p>
          <p className="flex items-center gap-1">
            <span>Built with passion for Dumka&apos;s strength &amp; fitness community</span>
          </p>
        </div>

      </div>

      {/* Floating WhatsApp Action Button (Mobile & Desktop) */}
      <a
        href={`https://wa.me/${GYM_INFO.whatsappNumber}?text=Hi%20HR%20Fitness%20Dumka,%20I%20want%20to%20know%20more%20about%20the%20gym`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all flex items-center justify-center border-2 border-white/20"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-black" />
        <span className="sr-only">WhatsApp Chat</span>
      </a>

    </footer>
  );
};
