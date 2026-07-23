import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, Mail, Phone, MessageSquare, ChevronRight, CheckCircle2 } from 'lucide-react';

interface FAQItem {
  id: string;
  category: 'transparency' | 'sponsorship' | 'operations';
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const faqItems: FAQItem[] = [
    {
      id: 'faq-1',
      category: 'transparency',
      question: "How does Falah Welfare Network guarantee 100% financial transparency?",
      answer: "We maintain open ledger books and publish audited financial statements quarterly. Every single donation is tracked directly from receipt to disbursement. We run entirely on zero-percent admin fees for designated donor funds, meaning 100% of your targeted donation reaches the specified ground campaign."
    },
    {
      id: 'faq-2',
      category: 'sponsorship',
      question: "Where are your main operations located, and how do you select beneficiary communities?",
      answer: "Our ground teams are active across underprivileged communities in rural and suburban regions, specifically within Sindh and Balochistan. Beneficiary families are selected through physical door-to-door surveys, verified by community elders, to ensure aid reaches daily-wage earners, widows, and families living below the poverty line."
    },
    {
      id: 'faq-3',
      category: 'sponsorship',
      question: "Can I sponsor a specific clean water pump or food security camp?",
      answer: "Yes, absolutely. Donors can choose to fully sponsor a deep-bore manual water pump, a solar-powered water filtration well, or a complete weekend food parcel distribution camp. Upon completion, we provide our sponsors with direct GPS coordinates of the site, high-resolution photographs, and a full impact audit report."
    },
    {
      id: 'faq-4',
      category: 'transparency',
      question: "How is my donation routed to the ground to avoid unnecessary delays?",
      answer: "We work with local suppliers directly on-site to eliminate middlemen and bypass standard logistical delays. Whether it's buying sacks of flour or booking water drilling rigs, we secure local rates. Every payment transaction, receipt, and delivery manifest is digitized and linked directly to your sponsor dashboard."
    },
    {
      id: 'faq-5',
      category: 'operations',
      question: "How can our corporate group organize a team volunteer day?",
      answer: "We offer custom partnership programs for organizations and business groups. We can coordinate single-day meal drives, clean water pump handovers, or educational workshops on-site. Please reach out through our volunteer contact portal above or send a direct coordination request to info@welfare.org."
    },
    {
      id: 'faq-6',
      category: 'transparency',
      question: "Are donations tax-deductible?",
      answer: "Yes, Falah Welfare Network is a fully registered tax-exempt non-profit organization. Every online and offline contribution receives an automated official donation receipt along with tax exemption details for your tax returns."
    }
  ];

  const filteredItems = activeCategory === 'all'
    ? faqItems
    : faqItems.filter(item => item.category === activeCategory);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const categories = [
    { id: 'all', label: 'All Questions', count: faqItems.length },
    { id: 'transparency', label: 'Transparency & Funds', count: faqItems.filter(i => i.category === 'transparency').length },
    { id: 'sponsorship', label: 'Sponsorships & Projects', count: faqItems.filter(i => i.category === 'sponsorship').length },
    { id: 'operations', label: 'Volunteering & Operations', count: faqItems.filter(i => i.category === 'operations').length },
  ];

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#fffaf5] border-b border-[#e6dacb] relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#c00000]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#633B69]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sidebar / Header & Filter Tabs & Help Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div>
              <span className="text-[#c00000] text-xs font-bold tracking-[0.25em] uppercase block mb-3">
                Got Questions?
              </span>
              <h2 className="font-overpass text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1a1a1a] tracking-tight leading-tight mb-4">
                Frequently Asked <br className="hidden sm:inline" />
                <span className="text-[#c00000]">Questions</span>
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-light">
                Everything you need to know about our ground-level operations, 100% financial transparency, and how your contribution transforms lives.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap lg:flex-col gap-2 pt-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center justify-between px-5 py-3.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#c00000] text-white shadow-md shadow-[#c00000]/20 font-bold translate-x-1'
                        : 'bg-white text-slate-700 hover:bg-[#f5eade] border border-[#e6dacb] hover:border-[#c00000]/30'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#c00000]'}`} />
                      {cat.label}
                    </span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Direct Support Card */}
            <div className="p-6 bg-white rounded-2xl border border-[#e6dacb] shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-[#c00000]">
                <div className="p-2.5 rounded-xl bg-[#c00000]/10">
                  <MessageSquare className="w-5 h-5 text-[#c00000]" />
                </div>
                <div>
                  <h4 className="font-overpass font-bold text-sm text-[#1a1a1a]">Have a specific query?</h4>
                  <p className="text-xs text-slate-500">Our ground support team is here to assist.</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="mailto:info@welfare.org"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-[#c00000] hover:bg-[#a00000] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Support</span>
                </a>
                <a
                  href="tel:8001231234"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors border border-slate-200"
                >
                  <Phone className="w-3.5 h-3.5 text-[#c00000]" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion List */}
          <div className="lg:col-span-7 space-y-4">
            {filteredItems.map((item, index) => {
              const isOpen = openId === item.id;
              return (
                <div 
                  key={item.id} 
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? 'border-[#c00000] shadow-md shadow-[#c00000]/5 ring-1 ring-[#c00000]/20' 
                      : 'border-[#e6dacb] hover:border-[#c00000]/40 shadow-sm'
                  }`}
                >
                  {/* Trigger Button */}
                  <button
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full flex justify-between items-center p-6 text-left select-none cursor-pointer focus:outline-none group gap-4"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4">
                      <span className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0 mt-0.5 transition-colors ${
                        isOpen ? 'bg-[#c00000] text-white' : 'bg-[#fff5eb] text-[#c00000] group-hover:bg-[#F8E1DC] group-hover:text-[#c00000]'
                      }`}>
                        {index + 1}
                      </span>
                      <span className={`font-bold text-sm sm:text-base leading-snug transition-colors duration-150 ${
                        isOpen ? 'text-[#c00000]' : 'text-[#1a1a1a] group-hover:text-[#c00000]'
                      }`}>
                        {item.question}
                      </span>
                    </div>
                    
                    {/* Plus/Minus Indicator */}
                    <span className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200 shrink-0 ${
                      isOpen 
                        ? 'bg-[#c00000] text-white border-[#c00000] rotate-180' 
                        : 'bg-[#fffaf5] text-slate-600 border-[#e6dacb] group-hover:border-[#c00000] group-hover:text-[#c00000]'
                    }`}>
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {/* Collapsible Content */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6 pt-0 ml-11 text-xs sm:text-sm leading-relaxed text-slate-600 font-light border-t border-slate-100 pt-4">
                      <p>{item.answer}</p>
                      
                      <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-[#c00000]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verified operational policy</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredItems.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#e6dacb]">
                <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-500">No questions found for this category.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}

