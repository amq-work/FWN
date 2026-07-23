import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Ticket, CheckCircle, X, Printer, ArrowRight } from 'lucide-react';
import { UPCOMING_EVENTS } from '../data';
import { Event, EventRegistration } from '../types';

interface EventsSectionProps {
  onAddEventRegistration: (reg: EventRegistration) => void;
  onDecreaseEventSeats: (eventId: string) => void;
}

export default function EventsSection({ onAddEventRegistration, onDecreaseEventSeats }: EventsSectionProps) {
  const [events, setEvents] = useState<Event[]>(UPCOMING_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  
  // Registration Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Generated Ticket state
  const [generatedTicket, setGeneratedTicket] = useState<EventRegistration | null>(null);

  const handleOpenRegister = (event: Event) => {
    if (event.seatsLeft <= 0) {
      alert("This event is fully booked. Thank you for your support!");
      return;
    }
    setSelectedEvent(event);
    setGeneratedTicket(null);
    setErrorMsg('');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) return setErrorMsg('Please enter your full name.');
    if (!email.trim()) return setErrorMsg('Please enter your email address.');
    if (!phone.trim()) return setErrorMsg('Please enter your phone number.');

    setIsSubmitting(true);

    setTimeout(() => {
      if (!selectedEvent) return;

      const ticketCode = 'FN-EVT-' + Math.floor(100000 + Math.random() * 900000);
      const newRegistration: EventRegistration = {
        id: 'reg-' + Math.random().toString(36).substr(2, 9),
        eventId: selectedEvent.id,
        eventTitle: selectedEvent.title,
        name,
        email,
        phone,
        ticketCode,
        registeredAt: new Date().toLocaleString()
      };

      // Notify parent state
      onAddEventRegistration(newRegistration);
      onDecreaseEventSeats(selectedEvent.id);

      // Local update to keep counter current
      setEvents(prev => 
        prev.map(ev => 
          ev.id === selectedEvent.id 
            ? { ...ev, seatsLeft: ev.seatsLeft - 1 } 
            : ev
        )
      );

      setGeneratedTicket(newRegistration);
      setIsSubmitting(false);

      // Reset fields
      setName('');
      setEmail('');
      setPhone('');
    }, 800);
  };

  return (
    <div className="space-y-12 py-6">
      
      {/* Intro section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#D86A4A] text-xs font-bold tracking-widest uppercase block">Our Live Schedule</span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#302238] leading-tight">
          Join us in the field. <br className="hidden sm:inline" />
          <span className="italic text-[#633B69]">Show up for our neighbors.</span>
        </h2>
        <p className="text-sm sm:text-base text-[#756B76] leading-relaxed">
          No experience is necessary, only your willingness to participate. Choose an upcoming campaign block, register to attend, and we’ll prepare your induction kit and transportation pass.
        </p>
      </div>

      {/* Events Grid list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {events.map((evt) => {
          const isFull = evt.seatsLeft <= 0;
          return (
            <div
              key={evt.id}
              className="event-card rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Thumbnail */}
                <div className="h-44 relative bg-stone-950 no-hover-change">
                  <div className="absolute inset-0 bg-[#302238]/20 z-10 mix-blend-multiply"></div>
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover filter grayscale transition-all duration-500 group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-[10px] font-bold text-[#302238] tracking-widest uppercase shadow">
                    Active Drive
                  </div>
                </div>

                {/* Event Details */}
                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug">
                    {evt.title}
                  </h3>

                  <p className="text-xs leading-relaxed line-clamp-2 opacity-90">
                    {evt.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-current/20 text-xs opacity-90">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Seats Left and CTA */}
              <div className="p-6 pt-0 space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold opacity-90">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>Volunteer Limit: {evt.totalSeats}</span>
                  </span>
                  <span className={isFull ? 'font-bold opacity-70' : 'font-bold'}>
                    {isFull ? 'Fully Booked' : `${evt.seatsLeft} spots remaining`}
                  </span>
                </div>

                <button
                  onClick={() => handleOpenRegister(evt)}
                  disabled={isFull}
                  className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                    isFull
                      ? 'bg-stone-200 text-stone-500 cursor-not-allowed border border-stone-300'
                      : 'btn-action btn-card-inner'
                  }`}
                >
                  <Ticket className="w-4 h-4" />
                  <span>{isFull ? 'Booking Closed' : 'Register to Attend'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Event Registration Modal Overlay */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F6F1E8] rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-[#D8CFD0] shadow-2xl p-6 sm:p-8 relative">
            
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 bg-white/80 hover:bg-[#D8CFD0] p-2 rounded-full text-[#302238] shadow-sm transition"
            >
              <X className="w-4 h-4" />
            </button>

            {!generatedTicket ? (
              /* REGISTRATION FORM STATE */
              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                <div className="space-y-1">
                  <span className="text-[#D86A4A] text-[10px] font-bold tracking-widest uppercase block">Campaign induction</span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#302238] leading-tight">
                    Event Registration
                  </h3>
                  <p className="text-xs text-[#756B76]">
                    You are registering for: <strong>{selectedEvent.title}</strong>
                  </p>
                </div>

                {errorMsg && (
                  <div className="bg-[#D86A4A]/10 border-l-4 border-[#D86A4A] p-3 text-[#D86A4A] text-xs rounded">
                    {errorMsg}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="E.g. Amna Karim"
                      className="w-full bg-white border border-[#D8CFD0] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#633B69] text-[#302238]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E.g. amna@gmail.com"
                      className="w-full bg-white border border-[#D8CFD0] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#633B69] text-[#302238]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#302238] uppercase tracking-wider block">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="E.g. +92 333 9876543"
                      className="w-full bg-white border border-[#D8CFD0] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#633B69] text-[#302238]"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#302238] hover:bg-[#4d3a54] text-[#F6F1E8] font-bold py-3.5 rounded-xl text-xs sm:text-sm transition shadow flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Ticket className="w-4 h-4" />
                      <span>Confirm Event Booking</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* SUCCESS TICKET PASS STATE */
              <div className="space-y-6 text-[#302238]">
                <div className="text-center space-y-2">
                  <div className="w-10 h-10 bg-[#AAB79A]/20 text-[#34483B] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold">Booking Confirmed!</h3>
                  <p className="text-xs text-[#756B76]">
                    Your entry ticket is active. Please present this barcode at the assembly hub.
                  </p>
                </div>

                {/* Printable Ticket Frame */}
                <div className="border-2 border-dashed border-[#D8CFD0] bg-white rounded-2xl p-5 space-y-4 shadow-sm text-xs relative overflow-hidden">
                  <div className="absolute right-[-20px] bottom-[-20px] font-bold text-5xl font-serif text-[#302238]/5 select-none">
                    ENTRY
                  </div>

                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-[#D8CFD0] pb-2">
                    <span className="font-bold font-serif text-[#302238]">Falah Event Boarding</span>
                    <span className="bg-[#633B69] text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">
                      Confirmed Entry
                    </span>
                  </div>

                  {/* Body details */}
                  <div className="space-y-2">
                    <div>
                      <span className="text-[9px] text-[#756B76] uppercase block">Campaign Block Target</span>
                      <strong className="text-sm font-serif text-[#302238]">{selectedEvent.title}</strong>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#D8CFD0]/40">
                      <div>
                        <span className="text-[9px] text-[#756B76] uppercase block">Volunteer Name</span>
                        <span className="font-semibold">{generatedTicket.name}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-[#756B76] uppercase block">Ticket ID Code</span>
                        <span className="font-mono font-bold text-[#D86A4A]">{generatedTicket.ticketCode}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#D8CFD0]/40">
                      <div>
                        <span className="text-[9px] text-[#756B76] uppercase block">Assembly Date</span>
                        <span className="font-semibold">{selectedEvent.date}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-[#756B76] uppercase block">Assembly Time</span>
                        <span className="font-semibold">{selectedEvent.time}</span>
                      </div>
                    </div>
                  </div>

                  {/* Barcode */}
                  <div className="border-t border-[#D8CFD0] pt-3 flex flex-col items-center justify-center space-y-1">
                    <div className="font-mono text-[9px] tracking-widest text-[#302238] font-bold text-center">
                      || |||| || | ||| |||| | {generatedTicket.ticketCode}
                    </div>
                    <span className="text-[7px] text-[#756B76] uppercase tracking-widest">FN-BOARD-2026</span>
                  </div>
                </div>

                {/* Print and complete controls */}
                <div className="flex gap-2">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 bg-white hover:bg-[#EFE7DA] text-[#302238] font-bold py-2.5 rounded-xl border border-[#D8CFD0] text-xs flex items-center justify-center gap-2 transition shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Ticket</span>
                  </button>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="flex-1 bg-[#302238] hover:bg-[#4d3a54] text-[#F6F1E8] font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 transition"
                  >
                    <span>Complete</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
