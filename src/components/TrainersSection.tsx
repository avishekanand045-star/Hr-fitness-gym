import React from 'react';
import { 
  Award, 
  CheckCircle, 
  Instagram, 
  MessageCircle, 
  Sparkles, 
  Star, 
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { TRAINERS, GYM_INFO } from '../data/gymData';
import { Trainer } from '../types';

interface TrainersSectionProps {
  onOpenFreePass: () => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onOpenFreePass }) => {
  const consultTrainerOnWhatsApp = (trainer: Trainer) => {
    const msg = `Hi HR Fitness Dumka! I would like to book a 1-on-1 fitness consultation with Coach ${trainer.name} (${trainer.role}). Please share available slots!`;
    const url = `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="trainers" className="py-20 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            <span>K11 &amp; ISSA ACCREDITED COACHES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            MEET DUMKA&apos;S <span className="text-gold-gradient">ELITE TRAINERS</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            No bro-science. Our certified master coaches build customized resistance regimens, posture corrections, and sustainable Indian nutrition plans.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              className="rounded-3xl overflow-hidden bg-zinc-900/80 border border-white/10 flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 shadow-xl group"
            >
              
              {/* Trainer Photo */}
              <div className="relative h-72 w-full overflow-hidden bg-zinc-950">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                
                {/* Transformation Badge */}
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-500/30 flex items-center gap-1.5 text-xs text-amber-400 font-bold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{trainer.transformationsCount}+ Transformed</span>
                </div>

                {/* Experience Tag */}
                <div className="absolute bottom-3 left-3 bg-amber-500 text-black font-extrabold text-[11px] px-2.5 py-0.5 rounded">
                  {trainer.experience}
                </div>
              </div>

              {/* Trainer Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white font-heading">
                    {trainer.name}
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold">{trainer.role}</p>
                  
                  <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed pt-1">
                    {trainer.bio}
                  </p>
                </div>

                {/* Certifications */}
                <div className="space-y-2 pt-2 border-t border-zinc-800">
                  <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                    Certifications:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {trainer.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded border border-white/5"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specialization Tags */}
                <div className="space-y-1.5">
                  <p className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                    Focus Areas:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {trainer.specialization.map((spec, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] text-amber-300/90 bg-amber-500/10 px-2 py-0.5 rounded-full"
                      >
                        • {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3">
                  <button
                    onClick={() => consultTrainerOnWhatsApp(trainer)}
                    className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-black text-amber-400 border border-amber-500/30 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Book 1-on-1 Consultation</span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* PT Assurance Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-900/60 border border-white/10 text-center max-w-4xl mx-auto space-y-2">
          <h4 className="text-base font-bold text-white font-heading flex items-center justify-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Guaranteed Results with Strict Scientific Periodization</span>
          </h4>
          <p className="text-xs text-zinc-400 max-w-2xl mx-auto">
            Every personal training package includes bi-weekly InBody body-fat analysis, custom grocery shopping guides for Dumka local markets, and 24/7 WhatsApp form correction checks.
          </p>
        </div>

      </div>
    </section>
  );
};
