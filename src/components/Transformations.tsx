import React, { useState } from 'react';
import { 
  Trophy, 
  Star, 
  ArrowRight, 
  TrendingDown, 
  TrendingUp, 
  Quote, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { TRANSFORMATIONS, GYM_INFO } from '../data/gymData';
import { TransformationStory } from '../types';

interface TransformationsProps {
  onOpenFreePass: () => void;
}

export const Transformations: React.FC<TransformationsProps> = ({ onOpenFreePass }) => {
  const [activeStoryIndex, setActiveStoryIndex] = useState<number>(0);
  const story = TRANSFORMATIONS[activeStoryIndex];

  const handleNext = () => {
    setActiveStoryIndex((prev) => (prev + 1) % TRANSFORMATIONS.length);
  };

  const handlePrev = () => {
    setActiveStoryIndex((prev) => (prev - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  };

  return (
    <section id="transformations" className="py-20 bg-[#090D14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5" />
            <span>REAL RESULTS FROM DUMKA LOCALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            MEMBER TRANSFORMATION <span className="text-gold-gradient">STORIES</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Real people, real sweat, and life-changing health milestones achieved right here at HR Fitness Dumka.
          </p>
        </div>

        {/* Featured Transformation Card with Carousel Controls */}
        <div className="relative rounded-3xl overflow-hidden bg-zinc-900/90 border border-white/10 shadow-2xl p-6 sm:p-8 lg:p-10 mb-14">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Images (Before vs After) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              
              {/* Before */}
              <div className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 h-72 sm:h-80">
                <img
                  src={story.imageBefore}
                  alt={`${story.name} Before`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm text-zinc-300 font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-md border border-white/10">
                  DAY 1
                </div>
              </div>

              {/* After */}
              <div className="relative rounded-2xl overflow-hidden bg-zinc-950 border-2 border-amber-500/80 shadow-lg shadow-amber-500/10 h-72 sm:h-80">
                <img
                  src={story.imageAfter}
                  alt={`${story.name} After`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-amber-500 text-black font-black text-[10px] uppercase px-2.5 py-1 rounded-md shadow-md">
                  AFTER ({story.timeframe.split(' ')[0]} WKS)
                </div>
              </div>

            </div>

            {/* Story Details */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Header Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-zinc-800">
                <div>
                  <h3 className="text-2xl font-black text-white font-heading">
                    {story.name}, <span className="text-zinc-400 text-lg font-normal">{story.age} yrs</span>
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold">{story.profession} • Dumka</p>
                </div>

                <div className="bg-amber-500/10 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{story.timeframe}</span>
                </div>
              </div>

              {/* Achievement Highlight */}
              <div className="text-lg sm:text-xl font-bold text-white font-heading text-gold-gradient">
                &ldquo;{story.achievement}&rdquo;
              </div>

              {/* Key Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-zinc-950/80 p-3 rounded-xl border border-white/5 space-y-0.5">
                  <p className="text-[10px] text-zinc-400 uppercase font-semibold">Weight Shift</p>
                  <p className="text-sm sm:text-base font-extrabold text-white font-mono">{story.weightChange}</p>
                </div>

                <div className="bg-zinc-950/80 p-3 rounded-xl border border-white/5 space-y-0.5">
                  <p className="text-[10px] text-zinc-400 uppercase font-semibold">Body Fat Shift</p>
                  <p className="text-sm sm:text-base font-extrabold text-amber-400 font-mono">{story.bodyFatChange}</p>
                </div>

                <div className="bg-zinc-950/80 p-3 rounded-xl border border-white/5 space-y-0.5 col-span-2 sm:col-span-1">
                  <p className="text-[10px] text-zinc-400 uppercase font-semibold">Lead Coach</p>
                  <p className="text-xs sm:text-sm font-bold text-zinc-200 truncate">{story.trainerName}</p>
                </div>
              </div>

              {/* Full Quote */}
              <div className="relative pl-4 border-l-2 border-amber-500 text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                &ldquo;{story.story}&rdquo;
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-3">
                <div className="flex gap-2">
                  {TRANSFORMATIONS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveStoryIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        activeStoryIndex === idx ? 'w-8 bg-amber-500' : 'w-2 bg-zinc-700'
                      }`}
                      aria-label={`Go to transformation story ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                    aria-label="Previous story"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black transition-colors"
                    aria-label="Next story"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Google Reviews Trust Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/5 space-y-2">
            <div className="flex justify-center text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm font-bold text-white">&ldquo;Best Gym in Santhal Pargana&rdquo;</p>
            <p className="text-xs text-zinc-400">
              &ldquo;The machine quality is on par with premium tier-1 city gyms. Trainers are super dedicated.&rdquo;
            </p>
            <p className="text-[11px] font-semibold text-zinc-500">— Alok Kumar, Verified Member</p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/5 space-y-2">
            <div className="flex justify-center text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm font-bold text-white">&ldquo;Safe &amp; Motivating for Women&rdquo;</p>
            <p className="text-xs text-zinc-400">
              &ldquo;Priya Ma&apos;am&apos;s special female guidance slot made me so confident lifting barbells and dumbbell presses.&rdquo;
            </p>
            <p className="text-[11px] font-semibold text-zinc-500">— Anjali Soren, Verified Member</p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/5 space-y-2">
            <div className="flex justify-center text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm font-bold text-white">&ldquo;Steam Bath &amp; Shake Bar are 10/10&rdquo;</p>
            <p className="text-xs text-zinc-400">
              &ldquo;Post workout steam sauna followed by their fresh whey protein smoothie makes leg day recovery effortless.&rdquo;
            </p>
            <p className="text-[11px] font-semibold text-zinc-500">— Shailesh Pandey, Verified Member</p>
          </div>

        </div>

      </div>
    </section>
  );
};
