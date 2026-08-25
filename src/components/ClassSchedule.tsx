import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Flame, 
  Users, 
  CheckCircle, 
  Filter, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { CLASS_SCHEDULE } from '../data/gymData';
import { ClassScheduleItem } from '../types';

interface ClassScheduleProps {
  onOpenFreePass: () => void;
}

export const ClassSchedule: React.FC<ClassScheduleProps> = ({ onOpenFreePass }) => {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [bookedClasses, setBookedClasses] = useState<Record<string, boolean>>({});

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const categories = ['All', 'Strength', 'HIIT', 'Zumba', 'CrossFit', 'Yoga', 'Boxing'];

  const filteredClasses = CLASS_SCHEDULE.filter((cls) => {
    const dayMatch = cls.day === selectedDay;
    const catMatch = selectedCategory === 'All' || cls.category === selectedCategory;
    return dayMatch && catMatch;
  });

  const handleBook = (id: string) => {
    setBookedClasses(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getIntensityBadge = (intensity: string) => {
    switch (intensity) {
      case 'Extreme':
        return <span className="bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-black px-2 py-0.5 rounded">EXTREME INTENSITY</span>;
      case 'High':
        return <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-black px-2 py-0.5 rounded">HIGH INTENSITY</span>;
      default:
        return <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-black px-2 py-0.5 rounded">MODERATE</span>;
    }
  };

  return (
    <section id="schedule" className="py-20 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <Calendar className="w-3.5 h-3.5" />
              <span>LIVE WEEKLY TIMETABLE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
              GROUP WORKOUT <span className="text-gold-gradient">SCHEDULE</span>
            </h2>
            <p className="text-zinc-400 text-sm">
              Led by certified master trainers in our acoustic spring-floor studio and functional turf arena.
            </p>
          </div>

          <button
            onClick={onOpenFreePass}
            className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 border border-amber-500/30 text-xs sm:text-sm font-bold flex items-center gap-2"
          >
            <span>Get Free Class Trial</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Day Selector Pills */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {days.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-amber-500 text-black border-amber-500 shadow-lg shadow-amber-500/20'
                    : 'bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-white'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 text-xs">
          <span className="text-zinc-500 flex items-center gap-1 font-semibold pr-2">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Class Cards List */}
        {filteredClasses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((item) => {
              const isBooked = bookedClasses[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-zinc-900/80 border border-white/10 p-6 flex flex-col justify-between hover:border-amber-500/40 transition-all shadow-xl group"
                >
                  <div className="space-y-4">
                    
                    {/* Card Top Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                        {item.category}
                      </span>
                      {getIntensityBadge(item.intensity)}
                    </div>

                    {/* Class Title */}
                    <div>
                      <h3 className="text-lg font-bold text-white font-heading group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1">
                        Coach: <span className="text-zinc-200 font-semibold">{item.trainer}</span>
                      </p>
                    </div>

                    {/* Metrics / Time */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800/80 text-xs">
                      <div className="flex items-center gap-1.5 text-zinc-300">
                        <Clock className="w-4 h-4 text-amber-400" />
                        <span>{item.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-zinc-300">
                        <Flame className="w-4 h-4 text-red-400" />
                        <span>~{item.caloriesBurn} kcal</span>
                      </div>
                    </div>

                    {/* Spot Availability Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-zinc-400">
                        <span>Spots Remaining</span>
                        <span className="font-bold text-amber-400">{item.availableSpots} of {item.maxSpots} left</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-amber-500 to-red-500 h-full rounded-full"
                          style={{ width: `${((item.maxSpots - item.availableSpots) / item.maxSpots) * 100}%` }}
                        />
                      </div>
                    </div>

                  </div>

                  {/* Book Button */}
                  <div className="pt-6">
                    <button
                      onClick={() => handleBook(item.id)}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                        isBooked
                          ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-zinc-800 hover:bg-amber-500 hover:text-black text-white border border-zinc-700'
                      }`}
                    >
                      {isBooked ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Spot Reserved • Show ID at Desk</span>
                        </>
                      ) : (
                        <>
                          <Users className="w-4 h-4" />
                          <span>Reserve Class Spot</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-zinc-900/40 rounded-2xl border border-white/5 space-y-3">
            <Calendar className="w-8 h-8 text-zinc-500 mx-auto" />
            <p className="text-sm font-semibold text-zinc-300">No scheduled group classes found for this day &amp; filter.</p>
            <p className="text-xs text-zinc-500">The open gym floor, cardio deck, and steam sauna remain 100% accessible!</p>
          </div>
        )}

      </div>
    </section>
  );
};
