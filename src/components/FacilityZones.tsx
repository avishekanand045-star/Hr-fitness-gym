import React, { useState } from 'react';
import { 
  Dumbbell, 
  Activity, 
  Zap, 
  Flame, 
  Users, 
  Coffee, 
  Check, 
  ArrowRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { FACILITY_ZONES } from '../data/gymData';
import { FacilityZone } from '../types';

interface FacilityZonesProps {
  onOpenFreePass: () => void;
}

export const FacilityZones: React.FC<FacilityZonesProps> = ({ onOpenFreePass }) => {
  const [selectedZone, setSelectedZone] = useState<FacilityZone>(FACILITY_ZONES[0]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dumbbell': return <Dumbbell className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Flame': return <Flame className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Coffee': return <Coffee className="w-5 h-5" />;
      default: return <Dumbbell className="w-5 h-5" />;
    }
  };

  return (
    <section id="facilities" className="py-20 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>WORLD-CLASS 10,000+ SQ FT ARENA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            EXPLORE OUR 6 DEDICATED <span className="text-gold-gradient">TRAINING ZONES</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Every square inch at HR Fitness Dumka is engineered for safety, biomechanical efficiency, and maximum gains.
          </p>
        </div>

        {/* Zone Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-10">
          {FACILITY_ZONES.map((zone) => {
            const isSelected = selectedZone.id === zone.id;
            return (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(zone)}
                className={`p-3.5 rounded-xl text-left border transition-all flex flex-col items-start gap-2 group ${
                  isSelected
                    ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/10 border-amber-500 text-white shadow-lg shadow-amber-500/10'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  isSelected ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-amber-400 group-hover:bg-zinc-700'
                }`}>
                  {getIcon(zone.iconName)}
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight">{zone.title.split('&')[0]}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Zone Deep Dive Showcase */}
        <div className="rounded-2xl overflow-hidden bg-zinc-900/80 border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Image Column */}
            <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[460px]">
              <img
                src={selectedZone.image}
                alt={selectedZone.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-zinc-900" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-block px-3 py-1 rounded-md bg-amber-500 text-black text-xs font-black uppercase tracking-wider mb-2">
                  {selectedZone.title}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                  {selectedZone.subtitle}
                </h3>
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {selectedZone.description}
                </p>

                {/* Equipment Highlights */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                    <Dumbbell className="w-4 h-4" />
                    <span>Featured Equipment &amp; Gear:</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedZone.equipment.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-zinc-300 bg-zinc-800/60 px-3 py-2 rounded-lg border border-white/5">
                        <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Zone Safety & Hygiene Highlights */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Key Features &amp; Hygiene Standards:
                  </h4>
                  <div className="space-y-1.5">
                    {selectedZone.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-400">Experience this zone in person</p>
                  <p className="text-sm font-bold text-white">Book a free tour or trial pass today</p>
                </div>
                <button
                  onClick={onOpenFreePass}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <span>Experience Zone Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
