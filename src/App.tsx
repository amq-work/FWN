import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CountUp from './components/CountUp';
import HeroCountdownStats from './components/HeroCountdownStats';
import FAQSection from './components/FAQSection';
import ScrollReveal from './components/ScrollReveal';
import { 
  Heart, 
  Globe, 
  Users, 
  X, 
  Check, 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar, 
  Clock, 
  Smile, 
  Play,
  Volume2,
  Share2,
  ChevronRight,
  Menu,
  CheckCircle,
  Award,
  BookOpen,
  Filter,
  Info,
  UserCheck
} from 'lucide-react';

import { 
  INITIATIVES, 
  TESTIMONIALS, 
  UPDATES, 
  GALLERY_ITEMS, 
  MILESTONES, 
  UPCOMING_EVENTS 
} from './data';
import { 
  Initiative, 
  Testimonial, 
  GalleryItem, 
  Milestone, 
  Event, 
  EventRegistration, 
  VolunteerApplication 
} from './types';

export default function App() {
  // Loading overlay state
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Donation Progress state
  const [donationTotal, setDonationTotal] = useState<number>(318450);
  const donationGoal = 450000;

  // Modals & Interactivity states
  const [showDonateModal, setShowDonateModal] = useState<boolean>(false);
  const [donateAmount, setDonateAmount] = useState<string>('50');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donationSuccess, setDonationSuccess] = useState<boolean>(false);
  const [prefilledInitiative, setPrefilledInitiative] = useState<string>('General Support');

  // Header logo fallback state
  const [headerLogoFailed, setHeaderLogoFailed] = useState<boolean>(false);

  // Video Modal state
  const [showVideoModal, setShowVideoModal] = useState<boolean>(false);

  // Initiatives interactive explorer states
  const [activeInitiativeFilter, setActiveInitiativeFilter] = useState<string>('all');
  const [selectedInitiative, setSelectedInitiative] = useState<Initiative | null>(null);

  // Gallery interactive states
  const [activeGalleryFilter, setActiveGalleryFilter] = useState<string>('all');
  const [activeLightboxImage, setActiveLightboxImage] = useState<GalleryItem | null>(null);

  // Event booking states
  const [events, setEvents] = useState<Event[]>(UPCOMING_EVENTS);
  const [activeEventIndex, setActiveEventIndex] = useState<number>(0);
  const [selectedEventForBooking, setSelectedEventForBooking] = useState<Event | null>(null);
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingEmail, setBookingEmail] = useState<string>('');
  const [bookingPhone, setBookingPhone] = useState<string>('');
  const [isBookingSubmitting, setIsBookingSubmitting] = useState<boolean>(false);
  const [bookingTicket, setBookingTicket] = useState<EventRegistration | null>(null);
  const [bookingsList, setBookingsList] = useState<EventRegistration[]>([]);

  // Volunteer form state
  const [volunteerName, setVolunteerName] = useState<string>('');
  const [volunteerEmail, setVolunteerEmail] = useState<string>('');
  const [volunteerMessage, setVolunteerMessage] = useState<string>('');
  const [volunteerSuccess, setVolunteerSuccess] = useState<boolean>(false);
  const [volunteerCount, setVolunteerCount] = useState<number>(142);

  // Text Expansion state for Narrative block
  const [isReadMoreExpanded, setIsReadMoreExpanded] = useState<boolean>(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Simulated latest donations list
  const latestDonations = [
    { name: "Ivan Jacobson", amount: 300, cause: "Children Needs Food", time: "Just now", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Fatima Sheikh", amount: 150, cause: "Clean Water Well Clifton", time: "2 hours ago", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Zainab Malik", amount: 500, cause: "Family Medical Assistance", time: "1 day ago", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150" }
  ];

  // Filter lists configuration
  const initiativeFilters = [
    { id: 'all', label: 'All Initiatives' },
    { id: 'food', label: 'Food Security' },
    { id: 'water', label: 'Clean Water' },
    { id: 'family', label: 'Family Support' },
    { id: 'visits', label: 'Home Visits' },
  ];

  const galleryFilters = [
    { id: 'all', label: 'All Archives' },
    { id: 'food', label: 'Food Security' },
    { id: 'water', label: 'Clean Water' },
    { id: 'visits', label: 'Home Visits' },
    { id: 'family', label: 'Family Support' },
  ];

  // Helper mapping for category labels
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'food': return 'Food Security';
      case 'water': return 'Clean Water';
      case 'family': return 'Family Support';
      case 'visits': return 'Home Visits';
      default: return 'Outreach';
    }
  };

  // Helper for Bento Grid item sizing/spans
  const getBentoSpanClass = (index: number, total: number) => {
    if (total === 1) return 'col-span-12 h-52 md:h-60';
    if (total === 2) {
      return index === 0
        ? 'col-span-12 md:col-span-7 h-44 md:h-52'
        : 'col-span-12 md:col-span-5 h-44 md:h-52';
    }

    const pattern = index % 7;
    switch (pattern) {
      case 0:
        return 'col-span-12 md:col-span-7 h-44 md:h-52';
      case 1:
        return 'col-span-12 md:col-span-5 h-44 md:h-52';
      case 2:
        return 'col-span-12 sm:col-span-6 md:col-span-4 h-36 md:h-44';
      case 3:
        return 'col-span-12 sm:col-span-6 md:col-span-4 h-36 md:h-44';
      case 4:
        return 'col-span-12 sm:col-span-12 md:col-span-4 h-36 md:h-44';
      case 5:
        return 'col-span-12 md:col-span-8 h-40 md:h-48';
      case 6:
        return 'col-span-12 md:col-span-4 h-40 md:h-48';
      default:
        return 'col-span-12 md:col-span-4 h-36 md:h-44';
    }
  };

  // Icon switcher for Initiatives
  const getInitiativeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Apple': return <Smile className="w-5 h-5 text-[#c00000]" />;
      case 'Droplet': return <Globe className="w-5 h-5 text-[#c00000]" />;
      case 'Heart': return <Heart className="w-5 h-5 text-[#c00000]" />;
      case 'Users': return <Users className="w-5 h-5 text-[#c00000]" />;
      case 'Smile': return <Smile className="w-5 h-5 text-[#c00000]" />;
      default: return <Sparkles className="w-5 h-5 text-[#c00000]" />;
    }
  };

  // Form Submission Handlers
  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = donateAmount === 'custom' ? parseFloat(customAmount) : parseFloat(donateAmount);
    if (!amount || amount <= 0) {
      alert("Please enter or select a valid donation amount.");
      return;
    }
    setDonationTotal(prev => prev + amount);
    setDonationSuccess(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim()) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsBookingSubmitting(true);
    setTimeout(() => {
      const ticketCode = `WF-${Math.floor(100000 + Math.random() * 900000)}`;
      const newReg: EventRegistration = {
        id: `reg-${Date.now()}`,
        eventId: selectedEventForBooking?.id || '',
        eventTitle: selectedEventForBooking?.title || '',
        name: bookingName,
        email: bookingEmail,
        phone: bookingPhone,
        ticketCode,
        registeredAt: new Date().toLocaleDateString()
      };
      setBookingsList(prev => [newReg, ...prev]);
      setEvents(prev => prev.map(evt => evt.id === selectedEventForBooking?.id ? { ...evt, seatsLeft: Math.max(0, evt.seatsLeft - 1) } : evt));
      setBookingTicket(newReg);
      setIsBookingSubmitting(false);
    }, 1200);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerName.trim() || !volunteerEmail.trim() || !volunteerMessage.trim()) {
      alert("Please enter your name, email, and a message.");
      return;
    }
    setVolunteerSuccess(true);
    setVolunteerCount(prev => prev + 1);
    setTimeout(() => {
      setVolunteerSuccess(false);
      setVolunteerName('');
      setVolunteerEmail('');
      setVolunteerMessage('');
    }, 5000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterSuccess(false);
      setNewsletterEmail('');
    }, 4000);
  };

  // Trigger Sponsoring with prefills
  const handleSponsorInitiative = (initiativeTitle: string) => {
    setPrefilledInitiative(initiativeTitle);
    setDonateAmount('100');
    setCustomAmount('');
    setDonationSuccess(false);
    setShowDonateModal(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter datasets
  const filteredInitiatives = activeInitiativeFilter === 'all'
    ? INITIATIVES
    : INITIATIVES.filter(i => i.category === activeInitiativeFilter);

  const filteredGallery = activeGalleryFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(g => g.category === activeGalleryFilter);

  // Gallery grid static items for 2x2 intro block
  const introGalleryItems = [
    {
      url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop',
      title: 'Helping Hands',
      desc: 'Community volunteers packaging freshly prepared warm meals for distribution.'
    },
    {
      url: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=600&auto=format&fit=crop',
      title: 'Support and Care',
      desc: 'Dedicated educational guidance and care workshops for children.'
    },
    {
      url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop',
      title: 'Smiling Children',
      desc: 'Nurturing safety, community joy, and health diagnostics for families.'
    },
    {
      url: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=600&auto=format&fit=crop',
      title: 'Reaching Out',
      desc: 'Direct outreach programs built entirely on mutual dignity and respect.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#808080] font-sans antialiased selection:bg-[#c00000] selection:text-white pb-0">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* Absolute Header Navigation - Transparent overlay on Hero */}
      <header className="absolute top-0 left-0 w-full z-40 bg-transparent py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo on the left */}
          <div 
            onClick={() => scrollToSection('hero')}
            className="cursor-pointer flex items-center group"
          >
            {!headerLogoFailed ? (
              <img 
                src="/FWN-HEADER-2.png" 
                alt="Falah Welfare Network" 
                className="h-10 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.triedWebp) {
                    target.dataset.triedWebp = 'true';
                    target.src = '/FWN-HEADER-2.webp';
                  } else {
                    setHeaderLogoFailed(true);
                  }
                }}
                referrerPolicy="no-referrer"
              />
            ) : null}
            {headerLogoFailed && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#c00000] flex items-center justify-center text-white font-black text-xl shadow-md border border-white/20">
                  F
                </div>
                <div className="flex flex-col">
                  <span className="font-overpass text-base md:text-lg font-black tracking-wider text-white uppercase leading-tight">
                    Falah Welfare
                  </span>
                  <span className="text-[10px] tracking-widest text-[#c00000] uppercase font-bold">
                    Network
                  </span>
                </div>
              </div>
            )}
          </div>
          
          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-x-8 text-sm font-semibold tracking-wider text-white/90 uppercase">
            <button onClick={() => scrollToSection('hero')} className="hover:text-[#c00000] transition-colors cursor-pointer">Home</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#c00000] transition-colors cursor-pointer">About</button>
            <button onClick={() => scrollToSection('causes')} className="hover:text-[#c00000] transition-colors cursor-pointer">Causes</button>
            <button onClick={() => {
              setPrefilledInitiative('General Support');
              setDonationSuccess(false);
              setShowDonateModal(true);
            }} className="hover:text-[#c00000] transition-colors cursor-pointer">Donate</button>
            <button onClick={() => scrollToSection('gallery')} className="hover:text-[#c00000] transition-colors cursor-pointer">Gallery</button>
            <button onClick={() => scrollToSection('events')} className="hover:text-[#c00000] transition-colors cursor-pointer">Events</button>
            <button onClick={() => scrollToSection('volunteer')} className="hover:text-[#c00000] transition-colors cursor-pointer">Contact</button>
          </nav>

          {/* Quick Action Button & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                setPrefilledInitiative('General Support');
                setDonationSuccess(false);
                setShowDonateModal(true);
              }}
              className="hidden sm:inline-flex btn-popular-causes group relative font-bold text-xs uppercase tracking-widest px-6 py-3 transition-all duration-300 shadow-md cursor-pointer items-center justify-center"
            >
              <span className="relative z-10 font-extrabold text-white tracking-widest">
                Donate Now
              </span>

              {/* Animated SVG border overlay */}
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" 
                viewBox="0 0 200 50" 
                preserveAspectRatio="none"
              >
                {/* Always visible bottom border line */}
                <path
                  d="M 0,49.25 L 200,49.25"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Animated 3-sides border (Right -> Top -> Left) on hover */}
                <path
                  d="M 200,49.25 L 200,0.75 L 0,0.75 L 0,49.25"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  vectorEffect="non-scaling-stroke"
                  pathLength="300"
                  className="btn-popular-causes-3sides"
                />
              </svg>
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-[#c00000] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile dropdown navbar */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#1a1a1a] border-b border-white/5 shadow-2xl z-50 py-6 px-6 flex flex-col gap-4 lg:hidden animate-fadeIn text-white">
            <button onClick={() => { scrollToSection('hero'); setMobileMenuOpen(false); }} className="text-left text-sm font-bold tracking-wider uppercase hover:text-[#c00000] transition-colors">Home</button>
            <button onClick={() => { scrollToSection('about'); setMobileMenuOpen(false); }} className="text-left text-sm font-bold tracking-wider uppercase hover:text-[#c00000] transition-colors">About</button>
            <button onClick={() => { scrollToSection('causes'); setMobileMenuOpen(false); }} className="text-left text-sm font-bold tracking-wider uppercase hover:text-[#c00000] transition-colors">Causes</button>
            <button onClick={() => { setPrefilledInitiative('General Support'); setDonationSuccess(false); setShowDonateModal(true); setMobileMenuOpen(false); }} className="text-left text-sm font-bold tracking-wider uppercase hover:text-[#c00000] transition-colors">Donate</button>
            <button onClick={() => { scrollToSection('gallery'); setMobileMenuOpen(false); }} className="text-left text-sm font-bold tracking-wider uppercase hover:text-[#c00000] transition-colors">Gallery</button>
            <button onClick={() => { scrollToSection('events'); setMobileMenuOpen(false); }} className="text-left text-sm font-bold tracking-wider uppercase hover:text-[#c00000] transition-colors">Events</button>
            <button onClick={() => { scrollToSection('volunteer'); setMobileMenuOpen(false); }} className="text-left text-sm font-bold tracking-wider uppercase hover:text-[#c00000] transition-colors">Contact</button>
          </div>
        )}
      </header>

      {/* Hero Section - Immersive Full Width with dark overlay & 3 countdown stats */}
      <section id="hero" className="relative w-full min-h-[85vh] pt-28 md:pt-36 pb-16 md:pb-20 flex flex-col justify-center items-center bg-black overflow-hidden mb-16">
        {/* Background Grayscale Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600" 
            alt="Humanitarian Welfare background child portrait" 
            className="w-full h-full object-cover grayscale brightness-[0.35] contrast-[1.1] transition-transform duration-1000 scale-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/80 z-10"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-20 max-w-5xl mx-auto w-full px-6 text-center text-white flex flex-col items-center">
          <span className="text-[#c00000] text-xs font-bold uppercase tracking-[0.3em] mb-4">
            Non profit Charity Foundation
          </span>
          
          <h1 className="font-overpass text-4xl sm:text-5xl md:text-[62px] font-black tracking-tight leading-[1.15] max-w-4xl mb-6">
            Doing Nothing is Not An <br />
            Option Of Our Life
          </h1>

          <div className="flex justify-center items-center mb-6">
            <button 
              onClick={() => scrollToSection('causes')}
              className="btn-popular-causes group relative font-bold text-xs uppercase tracking-widest px-8 py-4 transition-all duration-300 shadow-md cursor-pointer inline-flex items-center justify-center"
            >
              <span className="relative z-10 font-extrabold text-white tracking-widest">
                Popular Causes
              </span>

              {/* Animated SVG border overlay */}
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" 
                viewBox="0 0 200 50" 
                preserveAspectRatio="none"
              >
                {/* Always visible bottom border line */}
                <path
                  d="M 0,49.25 L 200,49.25"
                  fill="none"
                  stroke="#C00000"
                  strokeWidth="2.5"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Animated 3-sides border (Right -> Top -> Left) on hover */}
                <path
                  d="M 200,49.25 L 200,0.75 L 0,0.75 L 0,49.25"
                  fill="none"
                  stroke="#C00000"
                  strokeWidth="2.5"
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  vectorEffect="non-scaling-stroke"
                  pathLength="300"
                  className="btn-popular-causes-3sides"
                />
              </svg>
            </button>
          </div>

          {/* Three Countdown Stats directly inside Hero section */}
          <HeroCountdownStats 
            start={!isLoading}
            onDonateClick={(initiative) => {
              setPrefilledInitiative(initiative);
              setDonationSuccess(false);
              setShowDonateModal(true);
            }}
            onVolunteerClick={() => scrollToSection('volunteer')}
          />
        </div>
      </section>

      {/* Three Column Core Services Section */}
      <ScrollReveal className="max-w-7xl mx-auto px-6 md:px-12 mb-28">
        <section className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Service 1: Make Donation */}
            <div className="text-center md:text-left flex flex-col items-center md:items-start group">
              <div className="w-16 h-16 rounded-full bg-[#c00000]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-6 h-6 text-[#c00000] fill-current" />
              </div>
              <h3 className="font-overpass text-xl font-bold text-[#1a1a1a] mb-3 group-hover:text-[#c00000] transition-colors">Make Donation</h3>
              <p className="text-xs text-[#808080] leading-relaxed font-light">
                Provide nourishing food batches, clean gravity water filters, or critical healthcare grants securely. Your micro-sponsorship is mapped with geo-location pins.
              </p>
            </div>

            {/* Service 2: Become A Volunteer */}
            <div className="text-center md:text-left flex flex-col items-center md:items-start group">
              <div className="w-16 h-16 rounded-full bg-[#c00000]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-6 h-6 text-[#c00000]" />
              </div>
              <h3 className="font-overpass text-xl font-bold text-[#1a1a1a] mb-3 group-hover:text-[#c00000] transition-colors">Become A Volunteer</h3>
              <p className="text-xs text-[#808080] leading-relaxed font-light">
                Contribute on-field hours to help package flour boxes, assemble wells, or check in on companion home care. A genuine network built entirely by community effort.
              </p>
            </div>

            {/* Service 3: Sponsorship */}
            <div className="text-center md:text-left flex flex-col items-center md:items-start group">
              <div className="w-16 h-16 rounded-full bg-[#c00000]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-6 h-6 text-[#c00000]" />
              </div>
              <h3 className="font-overpass text-xl font-bold text-[#1a1a1a] mb-3 group-hover:text-[#c00000] transition-colors">Sponsorship</h3>
              <p className="text-xs text-[#808080] leading-relaxed font-light">
                Direct educational scholarships and sustained rent subsidies directly to single-mother households. Empowering self-reliance and breaking intergenerational grids.
              </p>
            </div>

          </div>
        </section>
      </ScrollReveal>

      {/* About Section & Narrative Block */}
      <ScrollReveal className="max-w-7xl mx-auto px-6 md:px-12 mb-28 border-t border-slate-100 pt-20">
        <section id="about" className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Narrative Block */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="text-[#c00000] text-xs font-bold uppercase tracking-widest mb-2">OUR MISSION</span>
              <h2 className="font-overpass text-3xl md:text-[38px] font-black text-[#1a1a1a] uppercase leading-tight tracking-tight mb-6">
                Give a Helping Hand <br />
                <span className="text-[#c00000]">to Those in Need</span>
              </h2>
              
              <div className="space-y-4">
                <p className="text-[#808080] text-sm leading-relaxed font-light">
                  We operate with grass-roots presence and complete financial transparency. We design localized food security programs, deploy deep-bore manual water pumps, provide monthly family stipends, and partner with regional elder-care homes and orphanages.
                </p>

                <p className="text-[#808080] text-xs leading-relaxed font-light">
                  Through careful community mapping and absolute focus on dignity, we make sure that aid is delivered personally, privately, and without public display. Our team registers and audits every delivery.
                </p>

                <p className="text-[#808080] text-xs leading-relaxed font-light">
                  Through open communication and local direct leadership, we certify that 100% of our supplies are purchased in local economies to bypass unnecessary logistical supply lines. Our partners observe direct deliveries.
                </p>
                <p className="text-[#808080] text-xs leading-relaxed font-light">
                  Every center tracks metrics such as micro-nutrition gains, school return curves, and water safety benchmarks. We believe that how aid is delivered is just as important as what is delivered.
                </p>
              </div>
            </div>

            {/* Right Column: 2x2 Image Thumbnails */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3">
                {introGalleryItems.map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setActiveLightboxImage({ id: `intro-${idx}`, title: item.title, description: item.desc, image: item.url, category: 'all', date: 'Archive' })}
                    className="group relative aspect-square bg-slate-100 overflow-hidden cursor-pointer rounded-2xl shadow-sm border border-slate-100"
                  >
                    <img 
                      src={item.url} 
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale contrast-[1.05] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500 ease-out" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <div className="text-white">
                        <p className="text-xs font-bold uppercase tracking-wider">{item.title}</p>
                        <p className="text-[10px] text-white/80 mt-0.5">View Archive</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 mt-4 italic text-center">Click on any archive grid block to inspect field photos</p>
            </div>

          </div>
        </section>
      </ScrollReveal>

      {/* Causes Section */}
      <ScrollReveal className="bg-[#fafafa] py-24 border-t border-b border-slate-100">
        <section id="causes" className="w-full">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[#c00000] text-xs font-bold tracking-[0.25em] uppercase block mb-2">Our Causes</span>
              <h2 className="font-overpass text-3xl md:text-4xl font-extrabold text-[#1a1a1a] uppercase">
                Featured Initiatives
              </h2>
              <div className="w-12 h-1 bg-[#c00000] mx-auto mt-4 mb-4"></div>
              <p className="text-xs text-[#808080] leading-relaxed font-light">
                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Sourced with complete transparent reporting.
              </p>
            </div>

            {/* Causes Cards Auto-Slide Marquee */}
            <div className="relative w-full overflow-hidden py-4 mb-10">
              {/* Soft gradient edge overlays */}
              <div className="absolute left-0 top-0 bottom-0 w-8 md:w-16 bg-gradient-to-r from-[#fafafa] to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-8 md:w-16 bg-gradient-to-l from-[#fafafa] to-transparent z-10 pointer-events-none" />

              <div className="animate-marquee-left-to-right flex gap-6 md:gap-8 py-2">
                {[...INITIATIVES, ...INITIATIVES].map((init, idx) => {
                  // Custom raised target mapping matching Welfare style
                  const raised = init.id === 'food-drives' ? 12000 : init.id === 'water-drives' ? 9500 : init.id === 'family-support' ? 18000 : 14000;
                  const goal = init.id === 'food-drives' ? 30000 : init.id === 'water-drives' ? 25000 : init.id === 'family-support' ? 40000 : 35000;
                  const percent = Math.min(100, (raised / goal) * 100);

                  return (
                    <div 
                      key={`${init.id}-${idx}`}
                      className="initiative-card w-[300px] sm:w-[350px] md:w-[380px] flex-shrink-0 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div>
                        {/* Cause Photo */}
                        <div className="h-48 relative overflow-hidden bg-slate-900 no-hover-change">
                          <img 
                            src={init.image} 
                            alt={init.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover filter grayscale contrast-[1.1] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                          />
                          <div className="absolute top-4 left-4 btn-card-inner font-bold text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full z-10 shadow-md">
                            {getCategoryLabel(init.category)}
                          </div>
                        </div>

                        {/* Content Box */}
                        <div className="p-6">
                          <h3 className="font-overpass text-base sm:text-lg font-bold mb-2 line-clamp-1">
                            {init.title}
                          </h3>
                          <p className="text-xs leading-relaxed font-light mb-4 line-clamp-2 opacity-90">
                            {init.description}
                          </p>

                          <span className="block text-[10px] uppercase font-semibold tracking-wider mb-2 opacity-80">Last donation 1w ago</span>

                          {/* Thin clean Welfare Progress Bar */}
                          <div className="bg-current/10 h-1 rounded-full overflow-hidden mb-3">
                            <div 
                              className="cause-progress-fill bg-[#C00000] group-hover:bg-white h-full transition-all duration-500"
                              style={{ width: `${percent}%` }}
                            ></div>
                          </div>

                          {/* Stats */}
                          <div className="flex justify-between items-center text-xs font-semibold opacity-90">
                            <span className="font-light">Raised: <strong className="font-bold">${raised.toLocaleString()}</strong></span>
                            <span className="font-light">Goal: <strong className="font-bold">${goal.toLocaleString()}</strong></span>
                          </div>
                        </div>
                      </div>

                      {/* Action Block */}
                      <div className="px-6 pb-6 pt-0 flex gap-3">
                        <button
                          onClick={() => setSelectedInitiative(init)}
                          className="btn-action btn-card-inner flex-1 text-[10px] font-bold uppercase tracking-widest py-2.5 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Read Story</span>
                          <ArrowRight className="w-3" />
                        </button>
                        <button
                          onClick={() => handleSponsorInitiative(init.title)}
                          className="btn-action btn-card-inner text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                          title="Donate directly"
                        >
                          Sponsor
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>
      </ScrollReveal>

      {/* Bento Grid Field Archive Section */}
      <ScrollReveal className="py-24 bg-[#fafafa]">
        <section id="gallery" className="w-full">
          <div className="max-w-5xl mx-auto px-6 md:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[#c00000] text-xs font-bold tracking-[0.25em] uppercase block mb-2">Field Cameras</span>
              <h2 className="font-overpass text-3xl md:text-4xl font-extrabold text-[#1a1a1a] uppercase">Photo Gallery</h2>
              <div className="w-12 h-1 bg-[#c00000] mx-auto mt-4 mb-4"></div>
              <p className="text-xs text-[#808080] leading-relaxed font-light">
                Browse our clean field gallery of verified food drives, water well installations, and community outreach. Click any photo to view in full resolution.
              </p>
            </div>

            {/* Clean Bento Grid Container - Pure Images */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4">
              {GALLERY_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setActiveLightboxImage(item)}
                  className={`group relative ${getBentoSpanClass(idx, GALLERY_ITEMS.length)} rounded-2xl overflow-hidden cursor-pointer border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 bg-slate-100`}
                >
                  <img 
                    src={item.image} 
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-[1.05] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none"></div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-slate-400 mt-8 italic text-center">
              Showing {GALLERY_ITEMS.length} field photos in Bento format. Click any photo to view in full resolution.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Our Latest Event Section */}
      <ScrollReveal className="py-20 md:py-28 bg-[#fafafa]">
        <section id="events" className="w-full">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
              <span className="text-[#c00000] text-xs font-bold tracking-[0.25em] uppercase block mb-2">Live Field Work</span>
              <h2 className="font-overpass text-3xl md:text-4xl font-extrabold text-[#1a1a1a] uppercase">
                Our Latest Event
              </h2>
              <div className="w-12 h-1 bg-[#c00000] mx-auto mt-4 mb-4"></div>
              <p className="text-xs text-[#808080] leading-relaxed font-light">
                Participate directly. Register to join upcoming packaging mornings, manual well testing workshops, or companionship visits.
              </p>

              {/* Event Switcher Tabs if there are multiple events */}
              {events.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
                  {events.map((evt, idx) => (
                    <button
                      key={evt.id}
                      onClick={() => setActiveEventIndex(idx)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                        activeEventIndex === idx
                          ? 'bg-[#c00000] text-white shadow-md shadow-[#c00000]/20'
                          : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      <span>Event 0{idx + 1}: {evt.title.split(' ').slice(0, 3).join(' ')}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Merged Big Event Card */}
            {events.length > 0 && (() => {
              const currentEvt = events[activeEventIndex] || events[0];
              const isFull = currentEvt.seatsLeft <= 0;
              const registeredCount = currentEvt.totalSeats - currentEvt.seatsLeft;
              const percentRegistered = Math.min(100, (registeredCount / currentEvt.totalSeats) * 100);

              return (
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  
                  {/* Left Column: Image (Gets colorful only when the image itself is hovered) */}
                  <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[480px] bg-slate-900 overflow-hidden group/img cursor-pointer">
                    <img 
                      src={currentEvt.image} 
                      alt={currentEvt.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter grayscale contrast-[1.1] group-hover/img:scale-105 group-hover/img:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
                    
                    {/* Top Badges */}
                    <div className="absolute top-6 left-6 flex flex-wrap gap-2 z-10">
                      <span className="bg-[#c00000] text-white font-bold px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider shadow-md">
                        Featured Field Drive
                      </span>
                      <span className="bg-black/60 backdrop-blur-md text-white font-semibold px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider border border-white/20">
                        {isFull ? 'Fully Booked' : 'Seats Open'}
                      </span>
                    </div>

                    {/* Bottom Left Location Caption */}
                    <div className="absolute bottom-6 left-6 right-6 text-white z-10 hidden sm:block">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 block mb-1">
                        Campaign Location
                      </span>
                      <p className="text-sm font-semibold flex items-center gap-1.5 text-white">
                        <MapPin className="w-4 h-4 text-[#c00000] shrink-0" />
                        <span>{currentEvt.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Content & Buttons */}
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white space-y-6">
                    <div>
                      {/* Top Header Row */}
                      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
                        <span className="text-[11px] font-bold text-[#c00000] uppercase tracking-widest flex items-center gap-1.5">
                          <Users className="w-4 h-4" />
                          Falah Volunteer Field Event
                        </span>

                        {/* Navigation Arrows */}
                        {events.length > 1 && (
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-400 mr-1">
                              {activeEventIndex + 1} / {events.length}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveEventIndex((prev) => (prev > 0 ? prev - 1 : events.length - 1));
                              }}
                              className="w-8 h-8 rounded-full border border-slate-200 hover:border-[#c00000] hover:bg-[#c00000] hover:text-white text-slate-600 flex items-center justify-center text-xs font-bold transition-all duration-200 cursor-pointer"
                              title="Previous Event"
                            >
                              ←
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveEventIndex((prev) => (prev < events.length - 1 ? prev + 1 : 0));
                              }}
                              className="w-8 h-8 rounded-full border border-slate-200 hover:border-[#c00000] hover:bg-[#c00000] hover:text-white text-slate-600 flex items-center justify-center text-xs font-bold transition-all duration-200 cursor-pointer"
                              title="Next Event"
                            >
                              →
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Event Title */}
                      <h3 className="font-overpass text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] tracking-tight leading-snug mb-4">
                        {currentEvt.title}
                      </h3>

                      {/* Event Description */}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light mb-6">
                        {currentEvt.description}
                      </p>

                      {/* Info Spec Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#fafafa] border border-slate-100 mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-[#c00000]/10 shrink-0">
                            <Calendar className="w-4 h-4 text-[#c00000]" />
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Date</span>
                            <span className="text-xs font-bold text-slate-800">{currentEvt.date}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-[#c00000]/10 shrink-0">
                            <Clock className="w-4 h-4 text-[#c00000]" />
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Time</span>
                            <span className="text-xs font-bold text-slate-800">{currentEvt.time}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-[#c00000]/10 shrink-0">
                            <MapPin className="w-4 h-4 text-[#c00000]" />
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Location</span>
                            <span className="text-xs font-bold text-slate-800 truncate block max-w-[130px]">{currentEvt.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Seat Registration Bar */}
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-slate-500 uppercase tracking-wider text-[10px]">Seats Available</span>
                          <span className={isFull ? 'text-[#c00000]' : 'text-slate-800'}>
                            {currentEvt.seatsLeft} of {currentEvt.totalSeats} Available ({registeredCount} Registered)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="cause-progress-fill bg-[#c00000] h-full transition-all duration-500 rounded-full"
                            style={{ width: `${percentRegistered}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isFull) {
                            alert("This event is fully booked. Thank you for your support!");
                            return;
                          }
                          setBookingTicket(null);
                          setSelectedEventForBooking(currentEvt);
                        }}
                        disabled={isFull}
                        className={`flex-1 py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                          isFull
                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                            : 'bg-[#c00000] text-white hover:bg-[#a00000] hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]'
                        }`}
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>{isFull ? 'FULLY BOOKED' : 'Join Event / Book Seat'}</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSponsorInitiative(currentEvt.title);
                        }}
                        className="py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-widest text-[#c00000] bg-[#c00000]/10 hover:bg-[#c00000]/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-[#c00000]/20 hover:border-[#c00000]/40 hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Heart className="w-4 h-4" />
                        <span>Sponsor Drive</span>
                      </button>
                    </div>

                  </div>

                </div>
              );
            })()}

          </div>
        </section>
      </ScrollReveal>

      {/* Be a Volunteer Split Section */}
      <ScrollReveal className="py-24 bg-white border-b border-slate-100">
        <section id="volunteer" className="w-full">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Side: Circular layouts of faces collage */}
              <div className="lg:col-span-5 flex justify-center relative min-h-[320px] bg-[#fafafa] rounded-2xl p-8 border border-slate-100">
                <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                  <svg viewBox="0 0 1000 500" className="w-full h-full text-slate-900 fill-current">
                    <path d="M150,150 Q240,120 350,110 T600,120 T880,110 M50,300 Q220,280 400,320 T800,330" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                  </svg>
                </div>

                {/* Concentric collage representing children faces */}
                <div className="relative z-10 flex flex-col items-center justify-center">
                  <div className="w-[190px] h-[190px] rounded-full overflow-hidden border-4 border-white shadow-xl hover:scale-105 transition-transform duration-300">
                    <img src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=400&auto=format&fit=crop" alt="Smiling children" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  </div>
                  <div className="absolute top-10 -left-6 w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-lg hover:scale-110 transition-transform duration-300">
                    <img src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=200&auto=format&fit=crop" alt="Active learning" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  </div>
                  <div className="absolute bottom-12 -right-8 w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-lg hover:scale-110 transition-transform duration-300">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" alt="Volunteer with kids" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  </div>
                  <span className="mt-6 bg-[#c00000] text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md">
                    Active Volunteer Network
                  </span>
                </div>
              </div>

              {/* Right Side: Contact/Message Form */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-[#c00000] text-xs font-bold tracking-widest uppercase block mb-1">Join Our Ranks</span>
                  <h2 className="font-overpass text-3xl font-extrabold text-[#1a1a1a] uppercase">Be a Volunteer</h2>
                  <div className="w-12 h-1 bg-[#c00000] mt-3"></div>
                </div>

                {volunteerSuccess ? (
                  <div className="bg-emerald-50 text-emerald-800 p-6 rounded-2xl border border-emerald-100 text-sm font-bold animate-fadeIn flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-base mb-1">Application Submitted Successfully!</h4>
                      <p className="text-xs font-normal text-slate-600 leading-relaxed">
                        Thank you for applying to Falah Welfare Network. Our volunteer coordination committee will reach out to your registered email address within 24 hours.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        value={volunteerName}
                        onChange={(e) => setVolunteerName(e.target.value)}
                        className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none"
                        required
                      />
                      <input 
                        type="email" 
                        placeholder="Your Email" 
                        value={volunteerEmail}
                        onChange={(e) => setVolunteerEmail(e.target.value)}
                        className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none"
                        required
                      />
                    </div>
                    <textarea 
                      rows={4}
                      placeholder="Message / Why do you want to join?" 
                      value={volunteerMessage}
                      onChange={(e) => setVolunteerMessage(e.target.value)}
                      className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none border border-slate-200 rounded-3xl px-6 py-4"
                      required
                    ></textarea>
                    <div>
                      <button 
                        type="submit" 
                        className="bg-[#c00000] hover:bg-[#a00000] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.01] cursor-pointer"
                      >
                        Send Message
                      </button>
                      <span className="text-[10px] text-slate-400 block mt-2.5 font-medium uppercase tracking-wider">
                        {volunteerCount} active applications received this month
                      </span>
                    </div>
                  </form>
                )}
              </div>

            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Frequently Asked Questions Accordion Section */}
      <ScrollReveal className="w-full">
        <FAQSection />
      </ScrollReveal>

      {/* Footer Area - Beautiful Dark Footer per design.md and screenshot */}
      <footer className="bg-[#1a1a1a] text-white pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-white/5 pb-16 mb-12">
          
          {/* Col 1: About Us (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="mb-2">
              <img 
                src="/FWN-HEADER-2.png" 
                alt="Falah Welfare Network" 
                className="h-12 w-auto object-contain" 
              />
            </div>
            <h4 className="font-overpass text-base font-bold uppercase tracking-wider border-l-2 border-[#c00000] pl-3">About Us</h4>
            <p className="text-slate-400 text-xs leading-relaxed font-light">
              We operate with grass-roots presence and complete financial transparency. We design localized food security programs, deploy deep-bore manual water pumps, and provide monthly family stipends.
            </p>
            {/* Social / Website Links */}
            <div className="flex gap-3">
              <a 
                href="https://digitalnexes.com" 
                target="_blank" 
                rel="noopener noreferrer"
                title="digitalnexes.com"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#c00000] hover:border-[#c00000] transition-colors cursor-pointer group text-white"
              >
                <Globe className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Col 2: Site Links (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-overpass text-base font-bold uppercase tracking-wider border-l-2 border-[#c00000] pl-3">Site Links</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-400 uppercase">
              <li><button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer text-left">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors cursor-pointer text-left">About</button></li>
              <li><button onClick={() => scrollToSection('causes')} className="hover:text-white transition-colors cursor-pointer text-left">Causes</button></li>
              <li><button onClick={() => scrollToSection('gallery')} className="hover:text-white transition-colors cursor-pointer text-left">Gallery</button></li>
              <li><button onClick={() => scrollToSection('events')} className="hover:text-white transition-colors cursor-pointer text-left">Events</button></li>
              <li>
                <a 
                  href="/Case study - Falah Welfare Network.pdf" 
                  download="Case study - Falah Welfare Network.pdf"
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  View Case Study
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Questions/Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-overpass text-base font-bold uppercase tracking-wider border-l-2 border-[#c00000] pl-3">Have a Questions?</h4>
            <div className="space-y-4 text-xs font-light text-slate-400">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-[#c00000] shrink-0 mt-0.5" />
                <span>Paragon City, Lahore</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-[#c00000] shrink-0" />
                <a href="tel:+923455073802" className="hover:text-white transition-colors">+92 345 5073802</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Block */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-light gap-4">
          <div>
            <p>© {new Date().getFullYear()} Welfare Charity Foundation. All Rights Reserved. Registered 501(c)(3) Charity.</p>
          </div>
          <div>
            <p>
              Copyright ©2026 All rights reserved | This Project made with <a href="https://digitalnexes.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors cursor-pointer font-medium text-slate-400">Digital Nexes</a>
            </p>
          </div>
        </div>
      </footer>

      {/* ----------------- MODALS & INTERACTIVE OVERLAYS ----------------- */}

      {/* Video Modal Player */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-[#111] rounded-2xl overflow-hidden shadow-2xl border border-white/5 animate-scaleUp">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 bg-[#1a1a1a] text-white border-b border-white/5">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-300">Welfare Foundation Video Presentation</h4>
              <button 
                onClick={() => setShowVideoModal(false)}
                className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Mockup Container */}
            <div className="aspect-video w-full relative flex items-center justify-center bg-black">
              {/* Image poster */}
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200" 
                alt="Welfare Child" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.2]"
              />

              {/* simulated media controls overlay */}
              <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                <div className="flex justify-between items-start text-white">
                  <div>
                    <h3 className="font-overpass text-xl font-bold uppercase">Doing Nothing is Not An Option Of Our Life</h3>
                    <p className="text-[10px] text-slate-400">Published by Colorlib Welfare Campaign Hub • 2:40</p>
                  </div>
                  <span className="bg-[#c00000] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
                    LIVE STREAM
                  </span>
                </div>

                {/* Big pulse play */}
                <div className="w-16 h-16 rounded-full bg-[#c00000] hover:bg-[#a00000] hover:scale-105 duration-300 flex items-center justify-center shadow-lg shadow-[#c00000]/20 cursor-pointer self-center">
                  <Play className="w-6 h-6 fill-white text-white ml-1" />
                </div>

                {/* lower progress bar and volume */}
                <div className="space-y-3">
                  <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="bg-[#c00000] w-1/3 h-full"></div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-white">
                    <div className="flex items-center gap-4">
                      <button className="hover:text-[#c00000] transition-colors"><Play className="w-4 h-4 fill-white text-white" /></button>
                      <button className="hover:text-[#c00000] transition-colors flex items-center gap-1.5"><Volume2 className="w-4 h-4" /> <span>60%</span></button>
                      <span className="font-mono text-[11px] text-slate-400">00:48 / 02:40</span>
                    </div>
                    <button className="hover:text-[#c00000] transition-colors"><Share2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Donate Modal */}
      {showDonateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-2xl animate-scaleUp">
            
            <button 
              onClick={() => setShowDonateModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {donationSuccess ? (
              <div className="text-center py-6 animate-scaleUp">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-4 border border-emerald-100">
                  <Check className="w-8 h-8 stroke-[2.5]" />
                </div>
                <h3 className="font-overpass text-2xl font-black uppercase text-[#1a1a1a] mb-2">Thank You!</h3>
                <p className="text-xs text-[#808080] leading-relaxed max-w-sm mx-auto mb-6">
                  Your simulated sponsorship of <strong className="text-[#c00000] font-bold">{prefilledInitiative}</strong> has been logged! Your generous contribution directly funds on-site food and materials purchase.
                </p>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 inline-block">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">SIMULATION RECEIPT</span>
                  <span className="font-mono text-xs font-extrabold text-slate-700 block mt-1">WF-DON-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <button 
                  onClick={() => setShowDonateModal(false)}
                  className="w-full bg-[#c00000] hover:bg-[#a00000] text-white font-bold py-4 rounded-full transition-colors text-xs tracking-widest uppercase mt-8 cursor-pointer"
                >
                  Return to Home
                </button>
              </div>
            ) : (
              <form onSubmit={handleDonationSubmit} className="space-y-4">
                <div className="mb-4">
                  <h3 className="font-overpass text-xl font-black uppercase text-[#1a1a1a]">Welfare Donation Sheet</h3>
                  <p className="text-xs text-[#808080] mt-1">
                    Directing funds to: <strong className="text-[#c00000]">{prefilledInitiative}</strong>
                  </p>
                </div>

                {/* Amount selection */}
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-2">Select Donation Value</label>
                  <div className="grid grid-cols-4 gap-2">
                    {['25', '50', '100', '250'].map((amt) => (
                      <button 
                        key={amt}
                        type="button"
                        onClick={() => {
                          setDonateAmount(amt);
                          setCustomAmount('');
                        }}
                        className={`py-3 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                          donateAmount === amt 
                            ? 'bg-[#c00000] text-white border-[#c00000]' 
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3">
                    <button 
                      type="button"
                      onClick={() => setDonateAmount('custom')}
                      className={`w-full py-3 rounded-full text-xs font-extrabold border transition-all flex justify-between px-5 items-center cursor-pointer ${
                        donateAmount === 'custom' 
                          ? 'bg-[#c00000] text-white border-[#c00000]' 
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span>Custom Amount</span>
                      <span>$</span>
                    </button>

                    {donateAmount === 'custom' && (
                      <input 
                        type="number" 
                        placeholder="Enter custom donation amount ($)"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="w-full mt-2 text-xs bg-slate-50 border border-slate-300 rounded-full px-5 py-3.5 focus:outline-none focus:border-[#c00000] font-mono"
                        required
                      />
                    )}
                  </div>
                </div>

                {/* Donor Fields */}
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none"
                    required
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full bg-[#c00000] hover:bg-[#a00000] text-white font-extrabold py-4 rounded-full transition-all text-xs tracking-widest uppercase cursor-pointer"
                  >
                    Confirm Donation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Event Booking Registration Modal */}
      {selectedEventForBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-2xl animate-scaleUp">
            
            <button 
              onClick={() => setSelectedEventForBooking(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingTicket ? (
              <div className="text-center py-4 animate-scaleUp space-y-4">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto border border-emerald-100">
                  <Check className="w-8 h-8 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="font-overpass text-xl font-black uppercase text-[#1a1a1a]">Event Seat Booked!</h3>
                  <p className="text-xs text-[#808080] mt-1 leading-relaxed">
                    You have registered a seat for the campaign event: <br />
                    <strong className="text-[#c00000] font-bold">{bookingTicket.eventTitle}</strong>
                  </p>
                </div>

                {/* Ticket code card */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-left space-y-3">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold border-b border-slate-200 pb-2">
                    <span>WELFARE ADMISSION PASS</span>
                    <span>TICKET STATUS: ACTIVE</span>
                  </div>
                  <div className="text-xs space-y-1 text-slate-700 font-semibold">
                    <p className="font-light text-slate-400 text-[10px] uppercase">REGISTERED ATTENDEE</p>
                    <p className="text-sm font-bold text-slate-900">{bookingTicket.name}</p>
                    <p className="font-light text-slate-400 text-[10px] uppercase pt-2">REGISTRATION CODE</p>
                    <p className="font-mono text-base font-black text-[#c00000] tracking-widest">{bookingTicket.ticketCode}</p>
                  </div>
                </div>

                <p className="text-[10px] text-slate-400 italic">Please take a screenshot of this admission pass or print the code. Present it at the venue desk.</p>

                <button 
                  onClick={() => setSelectedEventForBooking(null)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-full transition-colors text-xs tracking-widest uppercase cursor-pointer"
                >
                  Return to Event List
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <h3 className="font-overpass text-xl font-black uppercase text-[#1a1a1a]">Event Booking Sheet</h3>
                  <p className="text-xs text-[#808080] mt-1">
                    Campaign: <strong className="text-[#c00000]">{selectedEventForBooking.title}</strong>
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Elena Rivers"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="elena@example.com"
                    value={bookingEmail}
                    onChange={(e) => setBookingEmail(e.target.value)}
                    className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-1.5">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+92 300 1234567"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    className="w-full text-xs font-medium focus:ring-2 focus:ring-[#c00000]/20 outline-none"
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={isBookingSubmitting}
                    className="w-full bg-[#c00000] hover:bg-[#a00000] text-white font-extrabold py-4 rounded-full transition-colors text-xs tracking-widest uppercase cursor-pointer flex justify-center items-center gap-2"
                  >
                    {isBookingSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        <span>Registering Seat...</span>
                      </>
                    ) : (
                      <span>Book Campaign Seat</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Lightbox Photo & Campaign Narrative Modal */}
      {activeLightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 animate-scaleUp">
            
            <button 
              onClick={() => setActiveLightboxImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Photo layout */}
            <div className="h-72 sm:h-96 w-full relative bg-slate-900">
              <img 
                src={activeLightboxImage.image} 
                alt={activeLightboxImage.title} 
                className="w-full h-full object-cover grayscale contrast-[1.1] hover:grayscale-0 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Description card */}
            <div className="p-6 md:p-8 space-y-3 bg-white text-[#808080]">
              <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-widest text-[#c00000]">
                <span>{getCategoryLabel(activeLightboxImage.category)} • Field Archive</span>
                <span className="bg-[#c00000]/10 px-2 py-0.5 rounded-full">{activeLightboxImage.date}</span>
              </div>
              <h3 className="font-overpass text-lg font-bold text-[#1a1a1a] uppercase">{activeLightboxImage.title}</h3>
              <p className="text-xs leading-relaxed font-light">{activeLightboxImage.description}</p>
              
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button 
                  onClick={() => {
                    setPrefilledInitiative(activeLightboxImage.title);
                    setDonationSuccess(false);
                    setActiveLightboxImage(null);
                    setShowDonateModal(true);
                  }}
                  className="bg-[#c00000] hover:bg-[#a00000] text-white text-[10px] font-extrabold uppercase tracking-widest px-5 py-3 rounded-full transition-colors cursor-pointer"
                >
                  Sponsor Campaign
                </button>
                <button 
                  onClick={() => setActiveLightboxImage(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-extrabold uppercase tracking-widest px-5 py-3 rounded-full transition-colors cursor-pointer"
                >
                  Close Archive
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Interactive Initiative Narrative Story Dialog */}
      {selectedInitiative && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 animate-scaleUp">
            
            <button 
              onClick={() => setSelectedInitiative(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Photo preview */}
            <div className="h-56 relative bg-slate-900">
              <img src={selectedInitiative.image} alt={selectedInitiative.title} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-6 text-white">
                <span className="text-[#c00000] text-[9px] font-black uppercase tracking-widest bg-white/95 px-2.5 py-1 rounded-full">{getCategoryLabel(selectedInitiative.category)}</span>
                <h3 className="font-overpass text-lg font-black uppercase mt-2 text-white">{selectedInitiative.title}</h3>
              </div>
            </div>

            {/* Comprehensive text details */}
            <div className="p-6 md:p-8 space-y-4 max-h-[50vh] overflow-y-auto scrollbar-thin text-[#808080]">
              <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 border-b pb-2">On-Site Campaign Narrative</h4>
              <p className="text-xs leading-relaxed font-light text-[#808080]">
                {selectedInitiative.fullStory}
              </p>

              {/* Stats Box */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                {selectedInitiative.stats.map((stat, sIdx) => (
                  <div key={sIdx} className="text-center">
                    <span className="block font-overpass text-sm font-bold text-[#c00000] leading-none mb-1">{stat.value}</span>
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block leading-tight">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA action footer */}
            <div className="p-6 md:p-8 pt-0 border-t border-slate-100 bg-white flex justify-end gap-3">
              <button 
                onClick={() => {
                  handleSponsorInitiative(selectedInitiative.title);
                  setSelectedInitiative(null);
                }}
                className="bg-[#c00000] hover:bg-[#a00000] text-white text-[10px] font-extrabold uppercase tracking-widest px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Sponsor Initiative
              </button>
              <button 
                onClick={() => setSelectedInitiative(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-extrabold uppercase tracking-widest px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Back To Hub
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
