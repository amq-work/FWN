import React, { useState } from 'react';
import { ShieldCheck, UserCheck, Phone, Mail, Clock, HelpCircle, FileText, Printer, ArrowRight, BookOpen, UserPlus } from 'lucide-react';
import { VolunteerApplication } from '../types';

interface VolunteerSectionProps {
  onAddApplication: (app: VolunteerApplication) => void;
}

export default function VolunteerSection({ onAddApplication }: VolunteerSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [availability, setAvailability] = useState('Weekends');
  const [message, setMessage] = useState('');
  
  const [submittedApp, setSubmittedApp] = useState<VolunteerApplication | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const interestsList = [
    'Food Security Drives',
    'Clean Water Projects',
    'Family Mentoring',
    'Old Age Home visits',
    'Orphanage Support'
  ];

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Quick validation
    if (!name.trim()) return setErrorMsg('Please enter your full name.');
    if (!email.trim()) return setErrorMsg('Please enter your email address.');
    if (!phone.trim()) return setErrorMsg('Please enter your phone number.');
    if (selectedInterests.length === 0) return setErrorMsg('Please select at least one area of interest.');

    const newApp: VolunteerApplication = {
      id: 'app-' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone,
      interests: selectedInterests,
      availability,
      message,
      status: 'pending',
      submittedAt: new Date().toLocaleString()
    };

    // Store locally and show the pass card
    onAddApplication(newApp);
    setSubmittedApp(newApp);

    // WhatsApp text construction (Synchronously triggered inside submit gesture to prevent popup blocking)
    const waNumber = "923455073802";
    const waText = `*New Volunteer Application*\n\n` +
                   `*Name:* ${name}\n` +
                   `*Email:* ${email}\n` +
                   `*Phone:* ${phone}\n` +
                   `*Availability:* ${availability}\n` +
                   `*Interests:* ${selectedInterests.join(', ')}\n` +
                   (message.trim() ? `*Motivation:* ${message}` : '');
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;
    
    // Open WhatsApp in a new tab
    window.open(waUrl, '_blank');

    // Reset form fields
    setName('');
    setEmail('');
    setPhone('');
    setSelectedInterests([]);
    setAvailability('Weekends');
    setMessage('');
  };

  return (
    <div className="space-y-12 py-6">
      
      {/* Visual Header Block (Modeled directly after the OPEN HEART volunteering banner style) */}
      <section className="bg-[#633B69] rounded-3xl overflow-hidden text-[#F6F1E8] border border-[#D8CFD0] shadow-sm grid grid-cols-1 lg:grid-cols-12">
        {/* Left portrait like the volunteer carrying box in the reference */}
        <div className="lg:col-span-5 relative h-64 lg:h-auto min-h-[300px] bg-stone-900">
          <div className="absolute inset-0 bg-[#302238]/30 z-10 mix-blend-multiply"></div>
          <img
            src="https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=600"
            alt="Young Falah volunteer smiling with a ration box in black and white"
            className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 hover:contrast-100 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#633B69] to-transparent z-20 hidden lg:block"></div>
          <div className="absolute bottom-6 left-6 right-6 z-20">
            <span className="text-[#AAB79A] text-xs font-bold tracking-widest uppercase block">Active Volunteer Grid</span>
            <p className="font-serif text-[#F6F1E8] text-base mt-1">"There is room for your hands and your voice here."</p>
          </div>
        </div>

        {/* Right Info Box */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-6">
          <span className="text-[#AAB79A] text-xs font-bold tracking-widest uppercase block">JOIN THE MOVEMENT</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            We need volunteers <br />
            <span className="text-[#D86A4A] italic">in every district.</span>
          </h2>
          <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
            Falah Network operates purely because ordinary citizens step forward to package rations, test groundwater chemical properties, tutor orphans, and sit with our lonely elder friends. Register today to join our next orientation dispatch block.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#D86A4A]"></div>
              <span>No prior training required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#AAB79A]"></div>
              <span>Choose your own times and locations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white"></div>
              <span>Detailed transparency training</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#EFE7DA]"></div>
              <span>Official certificates and hours tracking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Interaction Area: Volunteer Registration Form or Confirmed Pass */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Dynamic State View (Form OR Confirmed Pass) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-[#D8CFD0] shadow-sm">
          {!submittedApp ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-serif text-2xl font-bold text-[#302238]">Apply for Membership</h3>
                <p className="text-xs text-[#756B76]">Submit your details below. The central coordination group reviews all logs daily.</p>
              </div>

              {errorMsg && (
                <div className="bg-[#D86A4A]/10 border-l-4 border-[#D86A4A] p-4 text-[#D86A4A] text-xs sm:text-sm rounded-r-lg">
                  {errorMsg}
                </div>
              )}

              {/* Personal Details Group */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Fatima Karim"
                    className="w-full bg-[#F6F1E8] border border-[#D8CFD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#633B69] text-[#302238]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.g. fatima@gmail.com"
                    className="w-full bg-[#F6F1E8] border border-[#D8CFD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#633B69] text-[#302238]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-4 h-4 text-[#756B76]" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="E.g. +92 333 1234567"
                      className="w-full bg-[#F6F1E8] border border-[#D8CFD0] rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-[#633B69] text-[#302238]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Availability *</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-3.5 w-4 h-4 text-[#756B76]" />
                    <select
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className="w-full bg-[#F6F1E8] border border-[#D8CFD0] rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-[#633B69] text-[#302238] appearance-none"
                    >
                      <option value="Weekends">Weekends Only</option>
                      <option value="Weekdays">Weekdays Only</option>
                      <option value="Anytime">Flexible / Available Anytime</option>
                      <option value="Emergency">Emergency Call-Out Only</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Area of Interest Multi-selection checkboxes */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Areas of Interest (Select all that apply) *</label>
                <div className="flex flex-wrap gap-2">
                  {interestsList.map((interest) => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        type="button"
                        key={interest}
                        onClick={() => handleInterestToggle(interest)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-[#633B69] border-[#633B69] text-white'
                            : 'bg-[#F6F1E8] border-[#D8CFD0] text-[#756B76] hover:bg-[#EFE7DA]'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Text Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Why do you want to join Falah? (Optional)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief line about your motivation or past experience with community service."
                  rows={4}
                  className="w-full bg-[#F6F1E8] border border-[#D8CFD0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#633B69] text-[#302238] resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-action font-bold py-3.5 rounded-xl text-sm transition-all shadow flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>Submit Volunteer Registration</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* VOLUNTEER PASS GENERATOR (Creative Interactive Pass State) */
            <div className="space-y-8 animate-fade-in text-[#302238]">
              {/* Top celebration notes */}
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-[#AAB79A]/20 text-[#34483B] rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#302238]">Registration Submitted!</h3>
                <p className="text-xs text-[#756B76]">
                  Thank you for stepping forward. Your Falah Volunteer Pass is generated successfully below.
                </p>
              </div>

              {/* Printable Volunteer Ticket Pass Frame */}
              <div className="border-2 border-dashed border-[#D8CFD0] bg-[#F6F1E8] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm relative overflow-hidden">
                {/* Decorative background mark */}
                <div className="absolute right-[-40px] bottom-[-20px] font-bold text-[120px] font-serif text-[#302238]/5 select-none pointer-events-none">
                  PASS
                </div>

                {/* Ticket Header */}
                <div className="flex items-center justify-between border-b border-[#D8CFD0] pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#D86A4A] rounded-tr-xl rounded-bl-xl flex items-center justify-center font-bold text-white text-xs">
                      FN
                    </div>
                    <div>
                      <span className="font-serif text-xs font-bold text-[#302238] block leading-none">Falah Network</span>
                      <span className="text-[8px] tracking-wider uppercase text-[#633B69] block font-semibold mt-0.5">Volunteer Care Desk</span>
                    </div>
                  </div>
                  <span className="bg-[#633B69] text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    Confirmed Pass
                  </span>
                </div>

                {/* Ticket Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-[#756B76] uppercase tracking-wider block font-semibold">Volunteer Name</span>
                    <span className="font-serif font-bold text-[#302238] text-base">{submittedApp.name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#756B76] uppercase tracking-wider block font-semibold">Registered Email</span>
                    <span className="font-medium text-[#302238]">{submittedApp.email}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#756B76] uppercase tracking-wider block font-semibold">Registered Phone</span>
                    <span className="font-medium text-[#302238]">{submittedApp.phone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#756B76] uppercase tracking-wider block font-semibold">Preferred Availability</span>
                    <span className="font-serif font-bold text-[#302238]">{submittedApp.availability}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[10px] text-[#756B76] uppercase tracking-wider block font-semibold">Core Area Targets</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {submittedApp.interests.map((it, idx) => (
                        <span key={idx} className="bg-white border border-[#D8CFD0] text-[#302238] text-[9px] font-bold px-2 py-0.5 rounded-full">
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ticket Footer / Codebar Area */}
                <div className="border-t border-[#D8CFD0] pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="text-[9px] text-[#756B76] uppercase block">Registered on</span>
                    <span className="font-semibold text-stone-700">{submittedApp.submittedAt}</span>
                  </div>
                  
                  {/* Simulated Barcode */}
                  <div className="text-center space-y-1 bg-white p-2 rounded border border-[#D8CFD0]">
                    <div className="font-mono text-[9px] tracking-widest text-[#302238] font-bold">
                      ||| | | || ||| | ||| || {submittedApp.id.toUpperCase()}
                    </div>
                    <span className="text-[8px] text-[#756B76] uppercase tracking-widest block font-bold">FN-VOL-2026</span>
                  </div>
                </div>
              </div>

              {/* Action row to print or reset */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex-1 bg-white hover:bg-[#EFE7DA] text-[#302238] font-bold py-3 px-4 rounded-xl border border-[#D8CFD0] text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save Pass</span>
                </button>
                <button
                  onClick={() => setSubmittedApp(null)}
                  className="bg-[#302238] hover:bg-[#4d3a54] text-[#F6F1E8] font-bold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <span>Submit Another Form</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Informative Grid explaining volunteering roles */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#EFE7DA] border border-[#D8CFD0] rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#302238]">Volunteering Chapters</h3>
            <p className="text-xs sm:text-sm text-[#756B76] leading-relaxed">
              We separate our volunteer work into five active divisions so you can apply where your background shines best.
            </p>

            <div className="space-y-4 divide-y divide-[#D8CFD0]/60">
              <div className="pt-0 space-y-1">
                <span className="text-[#D86A4A] text-xs font-bold block">1. Relief Dispatch (Packing & Prep)</span>
                <p className="text-xs text-[#756B76]">Sort, clean-seal, weight-test, and label dry ration packages at our Falah central warehouse hub.</p>
              </div>
              <div className="pt-4 space-y-1">
                <span className="text-[#633B69] text-xs font-bold block">2. Companionship (Home & Shelter Visits)</span>
                <p className="text-xs text-[#756B76]">Visit elder care homes or orphanage centers, lead watercolor lessons, brew cardamom tea, and listen.</p>
              </div>
              <div className="pt-4 space-y-1">
                <span className="text-[#34483B] text-xs font-bold block">3. Hydro Logistics (Pump Testing & Plumb)</span>
                <p className="text-xs text-[#756B76]">Assist local hydrologists with manual deep boring, test ground mineral quality, and train women plumber committees.</p>
              </div>
              <div className="pt-4 space-y-1">
                <span className="text-[#302238] text-xs font-bold block">4. Digital Desk (Socials & Reporting)</span>
                <p className="text-xs text-[#756B76]">Draft weekly field entry blogs, catalog geo-pins, compile transparent spreadsheets, and shoot candid footage.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
