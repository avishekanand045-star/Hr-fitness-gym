import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Sparkles,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { GYM_INFO, FAQS } from '../data/gymData';

export const ContactLocation: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    phone: '',
    message: '',
    interest: 'General Membership Enquiry',
  });

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactData.name.trim() || !contactData.phone.trim()) return;

    setFormSubmitted(true);
    setTimeout(() => {
      // Auto open WhatsApp with the message
      const msg = `Hi HR Fitness Dumka! My name is ${contactData.name} (Ph: ${contactData.phone}).\n\n*Interest:* ${contactData.interest}\n*Message:* ${contactData.message || 'I would like to schedule a visit to the gym.'}`;
      const url = `https://wa.me/${GYM_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
    }, 500);
  };

  return (
    <section id="contact" className="py-20 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            <span>HEART OF DUMKA CITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-heading tracking-tight">
            VISIT HR FITNESS <span className="text-gold-gradient">DUMKA</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Conveniently located on VIP Road near Tinbazar Chowk with dedicated valet and multi-vehicle parking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Location & Timings Card (Left Column) */}
          <div className="lg:col-span-6 space-y-6 bg-zinc-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white font-heading">
                Gym Location &amp; Contact Hub
              </h3>
              
              {/* Address Box */}
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-zinc-950/80 border border-white/5">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Headquarters Address</p>
                  <p className="text-sm font-semibold text-white leading-relaxed">
                    {GYM_INFO.address}
                  </p>
                  <p className="text-xs text-zinc-400">
                    📍 Landmark: {GYM_INFO.landmark}
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${GYM_INFO.phone}`}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-950/80 border border-white/5 hover:border-emerald-500/40 transition-colors group"
                >
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Front Desk Call</p>
                    <p className="text-xs font-bold text-white">{GYM_INFO.phone}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${GYM_INFO.whatsappNumber}?text=Hi%20HR%20Fitness%20Dumka,%20I%20have%20an%20inquiry%20regarding%20membership`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-950/80 border border-white/5 hover:border-emerald-500/40 transition-colors group"
                >
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase font-semibold">Instant WhatsApp</p>
                    <p className="text-xs font-bold text-white">Chat With Us</p>
                  </div>
                </a>
              </div>

              {/* Timings Table */}
              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-white/5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Clock className="w-4 h-4" />
                  <span>Operating Timings:</span>
                </div>

                <div className="space-y-2 text-xs divide-y divide-zinc-800/80">
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-zinc-300 font-medium">Monday &ndash; Friday</span>
                    <span className="font-bold text-white">{GYM_INFO.timings.weekdays}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-zinc-300 font-medium">Saturday</span>
                    <span className="font-bold text-white">{GYM_INFO.timings.saturday}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-zinc-300 font-medium">Sunday (Recovery &amp; Open Gym)</span>
                    <span className="font-bold text-amber-400">{GYM_INFO.timings.sunday}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 text-[11px]">
                    <span className="text-amber-300 font-semibold">Special Ladies Guidance Slots</span>
                    <span className="font-medium text-zinc-300 text-right">{GYM_INFO.timings.ladiesSlot}</span>
                  </div>
                </div>
              </div>

              {/* Google Maps Button */}
              <a
                href="https://maps.google.com/?q=Dumka+Jharkhand+Gym"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs flex items-center justify-center gap-2 border border-zinc-700 transition-colors"
              >
                <span>Open in Google Maps / Get Driving Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>

            </div>

          </div>

          {/* Quick Enquiry / Visit Form (Right Column) */}
          <div className="lg:col-span-6 bg-zinc-900/80 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl">
            
            <h3 className="text-2xl font-bold text-white font-heading mb-1">
              Send an Instant Enquiry
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Our front desk manager will respond within 15 minutes during operating hours.
            </p>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-zinc-950 border border-emerald-500/40 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white font-heading">Enquiry Sent Successfully!</h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    Thank you {contactData.name}. Redirecting to WhatsApp to finalize your consultation...
                  </p>
                </div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs font-bold text-amber-400 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                    Your Name <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amit Verma"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                    Phone / WhatsApp Number <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98351 28945"
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                    I am interested in:
                  </label>
                  <select
                    value={contactData.interest}
                    onChange={(e) => setContactData({ ...contactData, interest: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                  >
                    <option>General Membership &amp; Pricing Enquiry</option>
                    <option>1-on-1 Certified Personal Trainer Consultation</option>
                    <option>Special Ladies Training &amp; Timings</option>
                    <option>Steam Sauna &amp; Recovery Pass</option>
                    <option>Student / Couple Group Discount</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                    Optional Message / Specific Goal:
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what you want to achieve or any questions..."
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send WhatsApp Inquiry</span>
                </button>

                <p className="text-[11px] text-center text-zinc-400">
                  🔒 Your contact information is never shared or spammed.
                </p>
              </form>
            )}

          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto space-y-6 pt-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-white font-heading">
              FREQUENTLY ASKED <span className="text-gold-gradient">QUESTIONS</span>
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Got queries? Here are clear answers to the most common questions from Dumka gym-goers.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-zinc-900/70 border border-white/5 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-bold text-white hover:text-amber-400 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <div className="p-1 rounded-lg bg-zinc-800 text-zinc-400">
                      {isOpen ? <ChevronUp className="w-4 h-4 text-amber-400" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
