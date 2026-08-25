import React, { useState } from 'react';
import { 
  X, 
  Ticket, 
  CheckCircle2, 
  QrCode, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Target, 
  Sparkles, 
  Download, 
  Share2, 
  Dumbbell, 
  MapPin, 
  AlertCircle 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GYM_INFO } from '../data/gymData';
import { VIPPass } from '../types';

interface FreePassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FreePassModal: React.FC<FreePassModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    goal: 'Muscle Hypertrophy & Strength',
    experienceLevel: 'Beginner (First time at gym)',
    preferredTime: 'Morning (06:00 AM - 09:00 AM)',
    date: new Date().toISOString().split('T')[0],
  });

  const [generatedPass, setGeneratedPass] = useState<VIPPass | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const randomCode = `HRF-${Math.floor(1000 + Math.random() * 9000)}-DK`;
      const pass: VIPPass = {
        id: `pass-${Date.now()}`,
        fullName: formData.fullName,
        phone: formData.phone,
        goal: formData.goal,
        experienceLevel: formData.experienceLevel,
        preferredTime: formData.preferredTime,
        passCode: randomCode,
        generatedDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: 'Active',
      };

      setGeneratedPass(pass);
      setIsSubmitting(false);

      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#EF4444', '#10B981', '#FFFFFF'],
        });
      } catch (err) {
        console.error('Confetti error:', err);
      }
    }, 600);
  };

  const handlePrint = () => {
    window.print();
  };

  const shareOnWhatsApp = () => {
    if (!generatedPass) return;
    const msg = `Hi HR Fitness Dumka! I have generated my 1-Day Free VIP Pass.\n\n*Name:* ${generatedPass.fullName}\n*Pass Code:* ${generatedPass.passCode}\n*Goal:* ${generatedPass.goal}\n*Preferred Slot:* ${generatedPass.preferredTime}\n*Valid Till:* ${generatedPass.expiryDate}\n\nPlease confirm my VIP trial slot!`;
    const url = `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const resetForm = () => {
    setGeneratedPass(null);
    setFormData({
      fullName: '',
      phone: '',
      goal: 'Muscle Hypertrophy & Strength',
      experienceLevel: 'Beginner (First time at gym)',
      preferredTime: 'Morning (06:00 AM - 09:00 AM)',
      date: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0D121D] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-gradient-to-r from-zinc-900 to-[#121826]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Ticket className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-heading">
                {generatedPass ? 'Your VIP Pass Is Ready!' : 'Claim 1-Day Free VIP Pass'}
              </h3>
              <p className="text-xs text-zinc-400">
                100% Free Access to HR Fitness Dumka • No Credit Card Required
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!generatedPass ? (
            /* Input Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Highlight Note */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Includes:</strong> Full Gym Floor access, Steam Sauna, Locker facility, and a 20-min 1-on-1 Fitness &amp; InBody assessment with a certified coach.
                </span>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  Full Name <span className="text-amber-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  WhatsApp / Phone Number <span className="text-amber-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98351 28945"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Primary Fitness Goal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                    Primary Goal
                  </label>
                  <div className="relative">
                    <Target className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                    >
                      <option>Muscle Hypertrophy &amp; Strength</option>
                      <option>Fat Loss &amp; Body Toning</option>
                      <option>CrossFit &amp; Athletic Endurance</option>
                      <option>General Fitness &amp; Stamina</option>
                      <option>Posture Correction &amp; Rehab</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Time Slot */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                    >
                      <option>Morning (05:30 AM - 08:30 AM)</option>
                      <option>Mid-Day (09:00 AM - 12:00 PM)</option>
                      <option>Special Ladies Slot (11:00 AM - 01:00 PM)</option>
                      <option>Evening (04:30 PM - 07:30 PM)</option>
                      <option>Night Prime (07:30 PM - 10:00 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  Gym Experience
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                    <button
                      type="button"
                      key={lvl}
                      onClick={() => setFormData({ ...formData, experienceLevel: lvl })}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
                        formData.experienceLevel.startsWith(lvl)
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-700 hover:border-zinc-500'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                    Generating Your VIP Pass...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Ticket className="w-4 h-4" />
                    Generate My 1-Day Free VIP Pass
                  </span>
                )}
              </button>

              <p className="text-[11px] text-center text-zinc-400">
                ⚡ Valid for 7 days from generation. Show this pass at HR Fitness Dumka reception desk.
              </p>
            </form>
          ) : (
            /* Digital VIP Pass Card */
            <div className="space-y-5">
              
              {/* The Pass Card */}
              <div 
                id="printable-pass" 
                className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-900 via-[#111622] to-black border-2 border-amber-500/60 shadow-2xl p-5"
              >
                {/* Gold Ribbon Accents */}
                <div className="absolute top-0 right-0 w-28 h-28 overflow-hidden pointer-events-none">
                  <div className="bg-amber-500 text-black font-black text-[10px] tracking-widest py-1 text-center rotate-45 transform translate-x-7 translate-y-3 shadow-md">
                    VIP PASS
                  </div>
                </div>

                {/* Card Header */}
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center text-black font-bold">
                    <Dumbbell className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-white tracking-wider font-heading">
                      HR FITNESS DUMKA
                    </h4>
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">
                      1-DAY ALL ACCESS TRIAL PASS
                    </p>
                  </div>
                </div>

                {/* Card Details Grid */}
                <div className="grid grid-cols-2 gap-3 py-4 text-xs">
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Athlete Name</p>
                    <p className="font-bold text-white text-sm">{generatedPass.fullName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Pass Code</p>
                    <p className="font-mono font-extrabold text-amber-400 text-sm tracking-wider">{generatedPass.passCode}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Goal</p>
                    <p className="font-medium text-zinc-300">{generatedPass.goal}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Slot</p>
                    <p className="font-medium text-zinc-300">{generatedPass.preferredTime}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Issued Date</p>
                    <p className="font-medium text-zinc-300">{generatedPass.generatedDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Valid Until</p>
                    <p className="font-bold text-emerald-400">{generatedPass.expiryDate}</p>
                  </div>
                </div>

                {/* Card Footer Barcode & Location */}
                <div className="pt-3 border-t border-dashed border-white/15 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-8 h-8 text-amber-400" />
                    <div className="text-[10px] text-zinc-400">
                      <p className="font-bold text-white">VIP Road, Near Tinbazar</p>
                      <p>Dumka, Jharkhand 814101</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Active Pass</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={shareOnWhatsApp}
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Send to Gym WhatsApp</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 border border-amber-500/30 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Print / Save Pass</span>
                </button>
              </div>

              <div className="p-3 bg-zinc-900/60 rounded-xl border border-white/5 text-xs text-zinc-400 text-center">
                📍 <strong>Reception Instructions:</strong> Walk into HR Tower (2nd Floor), show this pass or pass code <span className="text-amber-400 font-mono font-bold">{generatedPass.passCode}</span>, and our front desk will give you a locker key and towel!
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
