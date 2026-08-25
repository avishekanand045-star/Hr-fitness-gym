import React, { useState } from 'react';
import { 
  Calculator, 
  Flame, 
  Dumbbell, 
  Scale, 
  Target, 
  Sparkles, 
  Activity, 
  CheckCircle2,
  Info,
  Apple
} from 'lucide-react';

export const FitnessCalculators: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'macros' | 'onerm'>('macros');

  // Macro & Calorie State
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(24);
  const [weightKg, setWeightKg] = useState<number>(70);
  const [heightCm, setHeightCm] = useState<number>(172);
  const [activityLevel, setActivityLevel] = useState<number>(1.55); // Moderate (3-5 days/wk)
  const [fitnessGoal, setFitnessGoal] = useState<'cut' | 'maintain' | 'bulk'>('bulk');

  // 1RM State
  const [liftName, setLiftName] = useState<string>('Barbell Bench Press');
  const [liftWeight, setLiftWeight] = useState<number>(80);
  const [liftReps, setLiftReps] = useState<number>(6);

  // Calculations for Macros
  // Mifflin-St Jeor Formula:
  // Male: 10*W + 6.25*H - 5*Age + 5
  // Female: 10*W + 6.25*H - 5*Age - 161
  const bmr = gender === 'male'
    ? (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5
    : (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;

  const tdee = Math.round(bmr * activityLevel);

  let targetCalories = tdee;
  if (fitnessGoal === 'cut') {
    targetCalories = Math.round(tdee - 500);
  } else if (fitnessGoal === 'bulk') {
    targetCalories = Math.round(tdee + 350);
  }

  // Protein ~ 2g per kg bodyweight
  const targetProteinGrams = Math.round(weightKg * (fitnessGoal === 'cut' ? 2.2 : 2.0));
  const targetFatGrams = Math.round((targetCalories * 0.25) / 9);
  const targetCarbsGrams = Math.max(50, Math.round((targetCalories - (targetProteinGrams * 4) - (targetFatGrams * 9)) / 4));

  // BMI Calculation
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  const getBmiCategory = (val: number) => {
    if (val < 18.5) return { text: 'Underweight', color: 'text-amber-400' };
    if (val < 25) return { text: 'Healthy / Athletic Range', color: 'text-emerald-400' };
    if (val < 30) return { text: 'Overweight (Cutting Recommended)', color: 'text-amber-400' };
    return { text: 'Obese (Transformation Needed)', color: 'text-red-400' };
  };

  // 1RM Calculation using Epley: W * (1 + r/30) and Brzycki: W * (36 / (37 - r))
  const oneRepMax = Math.round((liftWeight * (1 + liftReps / 30) + liftWeight * (36 / (37 - Math.min(liftReps, 36)))) / 2);

  const percentageZones = [
    { percent: 95, reps: '1 - 2 Reps (Max Effort)', weight: Math.round(oneRepMax * 0.95) },
    { percent: 85, reps: '4 - 6 Reps (Strength / Hypertrophy)', weight: Math.round(oneRepMax * 0.85) },
    { percent: 75, reps: '8 - 10 Reps (Volume & Muscle)', weight: Math.round(oneRepMax * 0.75) },
    { percent: 65, reps: '12 - 15 Reps (Endurance & Pump)', weight: Math.round(oneRepMax * 0.65) },
  ];

  return (
    <section id="calculators" className="py-20 bg-[#090D14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            <span>SCIENTIFIC PERFORMANCE TOOLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            INTERACTIVE <span className="text-gold-gradient">FITNESS SUITE</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Calculate your exact calorie baseline, Indian diet macro targets, and barbell 1-Rep Maximum.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl">
            <button
              onClick={() => setActiveTab('macros')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'macros'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>BMR, Calories &amp; Indian Macros</span>
            </button>

            <button
              onClick={() => setActiveTab('onerm')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'onerm'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-lg shadow-amber-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              <span>1-Rep Max (1RM) Estimator</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Calories & Macros Calculator */}
        {activeTab === 'macros' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-zinc-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            
            {/* Input Controls (Left Column) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Gender & Age */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    Biological Gender
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setGender('male')}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        gender === 'male'
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500'
                          : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                      }`}
                    >
                      Male ♂
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender('female')}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        gender === 'female'
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500'
                          : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                      }`}
                    >
                      Female ♀
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    <span>Age</span>
                    <span className="text-amber-400 font-mono">{age} years</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={75}
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </div>

              {/* Weight & Height Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-zinc-950/60 p-4 rounded-2xl border border-white/5 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-zinc-300">
                    <span>Body Weight</span>
                    <span className="text-amber-400 font-bold font-mono text-sm">{weightKg} kg</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={140}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="bg-zinc-950/60 p-4 rounded-2xl border border-white/5 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-zinc-300">
                    <span>Height</span>
                    <span className="text-amber-400 font-bold font-mono text-sm">
                      {heightCm} cm ({Math.floor(heightCm / 30.48)}&apos;{Math.round((heightCm % 30.48) / 2.54)}&quot;)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={130}
                    max={215}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                  Weekly Activity &amp; Training Frequency
                </label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none"
                >
                  <option value={1.2}>Sedentary (Little to no gym workout)</option>
                  <option value={1.375}>Lightly Active (Gym 1-3 days per week)</option>
                  <option value={1.55}>Moderately Active (Gym 3-5 days per week - Standard)</option>
                  <option value={1.725}>Very Active (Hardcore Heavy Lifting 6-7 days per week)</option>
                  <option value={1.9}>Elite Athlete (2x training sessions per day)</option>
                </select>
              </div>

              {/* Primary Goal */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                  Transformation Target
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFitnessGoal('cut')}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                      fitnessGoal === 'cut'
                        ? 'bg-red-500/20 text-red-400 border-red-500'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}
                  >
                    Fat Loss (-500 kcal)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFitnessGoal('maintain')}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                      fitnessGoal === 'maintain'
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}
                  >
                    Maintain / Recomp
                  </button>
                  <button
                    type="button"
                    onClick={() => setFitnessGoal('bulk')}
                    className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                      fitnessGoal === 'bulk'
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}
                  >
                    Lean Bulk (+350 kcal)
                  </button>
                </div>
              </div>

            </div>

            {/* Results Output (Right Column) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-zinc-950/90 border border-white/5 rounded-2xl p-6">
              
              <div className="space-y-6">
                
                {/* Total Target Calories Display */}
                <div className="text-center p-5 rounded-2xl bg-gradient-to-br from-zinc-900 to-black border border-amber-500/40">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                    RECOMMENDED DAILY TARGET
                  </p>
                  <div className="text-4xl sm:text-5xl font-black text-white font-heading mt-1">
                    {targetCalories.toLocaleString('en-IN')}{' '}
                    <span className="text-base text-zinc-400 font-sans font-normal">kcal/day</span>
                  </div>
                  <div className="flex justify-center gap-4 text-xs text-zinc-400 mt-2">
                    <span>BMR: {Math.round(bmr)} kcal</span>
                    <span>•</span>
                    <span>TDEE: {tdee} kcal</span>
                  </div>
                </div>

                {/* Macro Split Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-zinc-300">
                    <span>Target Daily Macro Breakdown</span>
                    <span className="text-amber-400">High Protein Split</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    
                    {/* Protein */}
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                      <p className="text-[10px] text-amber-400 uppercase font-bold">Protein</p>
                      <p className="text-xl font-extrabold text-white font-heading">{targetProteinGrams}g</p>
                      <p className="text-[10px] text-zinc-400">{Math.round((targetProteinGrams * 4 / targetCalories) * 100)}% calories</p>
                    </div>

                    {/* Carbs */}
                    <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30">
                      <p className="text-[10px] text-blue-400 uppercase font-bold">Carbs</p>
                      <p className="text-xl font-extrabold text-white font-heading">{targetCarbsGrams}g</p>
                      <p className="text-[10px] text-zinc-400">{Math.round((targetCarbsGrams * 4 / targetCalories) * 100)}% calories</p>
                    </div>

                    {/* Fats */}
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30">
                      <p className="text-[10px] text-red-400 uppercase font-bold">Fats</p>
                      <p className="text-xl font-extrabold text-white font-heading">{targetFatGrams}g</p>
                      <p className="text-[10px] text-zinc-400">{Math.round((targetFatGrams * 9 / targetCalories) * 100)}% calories</p>
                    </div>

                  </div>
                </div>

                {/* BMI Gauge */}
                <div className="p-3.5 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-zinc-400">Calculated BMI: </span>
                    <strong className="text-white font-mono text-sm">{bmi}</strong>
                  </div>
                  <div className={`font-bold ${getBmiCategory(bmi).color}`}>
                    {getBmiCategory(bmi).text}
                  </div>
                </div>

                {/* Indian Nutrition Suggestions */}
                <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-white/5 space-y-1.5 text-xs text-zinc-300">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                    <Apple className="w-3.5 h-3.5" />
                    <span>Dumka Local Diet Tips:</span>
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    Reach your {targetProteinGrams}g protein goal with 150g Paneer/Soya chunks, 4-6 boiled eggs or chicken breast, Moong dal sprouts, and 1 scoop whey protein at our shake bar!
                  </p>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* Tab 2: 1-Rep Max Calculator */}
        {activeTab === 'onerm' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-zinc-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            
            {/* 1RM Inputs */}
            <div className="lg:col-span-6 space-y-6">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                  Select Compound Lift
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Barbell Bench Press',
                    'Barbell Back Squat',
                    'Conventional Deadlift',
                    'Overhead Military Press'
                  ].map((lift) => (
                    <button
                      key={lift}
                      type="button"
                      onClick={() => setLiftName(lift)}
                      className={`p-3 rounded-xl text-xs font-bold border text-left transition-all ${
                        liftName === lift
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500'
                          : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                      }`}
                    >
                      {lift}
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight Lifted Slider */}
              <div className="bg-zinc-950/60 p-4 rounded-2xl border border-white/5 space-y-2">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>Weight Lifted (Including Barbell)</span>
                  <span className="text-amber-400 font-bold font-mono text-sm">{liftWeight} kg</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={300}
                  step={2.5}
                  value={liftWeight}
                  onChange={(e) => setLiftWeight(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              {/* Reps Completed */}
              <div className="bg-zinc-950/60 p-4 rounded-2xl border border-white/5 space-y-2">
                <div className="flex justify-between text-xs font-bold text-zinc-300">
                  <span>Repetitions Completed with Strict Form</span>
                  <span className="text-amber-400 font-bold font-mono text-sm">{liftReps} reps</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={liftReps}
                  onChange={(e) => setLiftReps(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  Always use safety catch pins and ask an HR Fitness coach for a spot when attempting heavy singles or PRs.
                </span>
              </div>

            </div>

            {/* 1RM Results & Working Sets Percentages */}
            <div className="lg:col-span-6 space-y-5 bg-zinc-950/90 border border-white/5 rounded-2xl p-6">
              
              {/* Estimated 1RM Card */}
              <div className="text-center p-5 rounded-2xl bg-gradient-to-br from-zinc-900 to-black border border-amber-500/40">
                <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  ESTIMATED 1-REP MAX (1RM) FOR {liftName.toUpperCase()}
                </p>
                <div className="text-5xl font-black text-white font-heading mt-1">
                  {oneRepMax} <span className="text-base text-zinc-400 font-sans font-normal">kg</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Based on {liftWeight}kg for {liftReps} strict reps
                </p>
              </div>

              {/* Training Percentage Zones */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  Suggested Working Set Weights:
                </p>
                <div className="space-y-2">
                  {percentageZones.map((zone) => (
                    <div
                      key={zone.percent}
                      className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-amber-400 w-10">{zone.percent}%</span>
                        <span className="text-zinc-300">{zone.reps}</span>
                      </div>
                      <span className="font-mono font-bold text-white text-sm">
                        {zone.weight} kg
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
