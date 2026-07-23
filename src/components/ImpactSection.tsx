import React, { useState } from 'react';
import { Quote, ArrowLeft, ArrowRight, Calendar, Clock, Bookmark, MessageSquarePlus } from 'lucide-react';
import { TESTIMONIALS, UPDATES } from '../data';

export default function ImpactSection() {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [expandedUpdateId, setExpandedUpdateId] = useState<string | null>(null);

  // Testimonials Navigation
  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) => 
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) => 
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  return (
    <div className="space-y-20 py-6">
      
      {/* Testimonials Quote Slider (Inspired by the Success Stories slider in the reference image) */}
      <section className="bg-[#EFE7DA] rounded-3xl p-6 sm:p-10 border border-[#D8CFD0] relative">
        <div className="absolute top-8 right-8 text-[#D86A4A] opacity-20">
          <Quote className="w-24 h-24 stroke-[1.5]" />
        </div>

        <div className="max-w-4xl space-y-8 relative z-10">
          <div className="space-y-1">
            <span className="text-[#633B69] text-xs font-bold tracking-widest uppercase block">Testimonials of Change</span>
            <h2 className="font-serif text-3xl font-bold text-[#302238]">Success Stories</h2>
          </div>

          {/* Active Testimonial Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Beneficiary/Volunteer Photo */}
            <div className="md:col-span-3">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-md mx-auto md:mx-0 bg-stone-950">
                <img
                  src={activeTestimonial.image}
                  alt={activeTestimonial.name}
                  className="w-full h-full object-cover filter grayscale contrast-110 hover:grayscale-0 hover:contrast-100 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Quote details */}
            <div className="md:col-span-9 space-y-4 text-center md:text-left">
              <p className="font-serif text-lg sm:text-xl text-[#302238] italic leading-relaxed">
                "{activeTestimonial.quote}"
              </p>
              <div>
                <span className="block font-bold text-base text-[#302238]">{activeTestimonial.name}</span>
                <span className="text-xs text-[#756B76] font-semibold uppercase tracking-wider block mt-0.5">
                  {activeTestimonial.role} &mdash; {activeTestimonial.location}
                </span>
                {activeTestimonial.initiativeName && (
                  <span className="inline-block bg-[#633B69]/10 text-[#633B69] text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full mt-2">
                    {activeTestimonial.initiativeName}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Pagination Controls like the reference image layout '< >' */}
          <div className="flex items-center justify-between pt-6 border-t border-[#D8CFD0]">
            <span className="text-xs text-[#756B76] font-semibold">
              Story {activeTestimonialIdx + 1} of {TESTIMONIALS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevTestimonial}
                className="bg-white hover:bg-[#D8CFD0] text-[#302238] p-2.5 rounded-full border border-[#D8CFD0] shadow-sm transition"
                aria-label="Previous story"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextTestimonial}
                className="bg-white hover:bg-[#D8CFD0] text-[#302238] p-2.5 rounded-full border border-[#D8CFD0] shadow-sm transition"
                aria-label="Next story"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Impact Stories / News Updates section */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[#D86A4A] text-xs font-bold tracking-widest uppercase block">Direct Evidence from the Ground</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#302238]">Recent Impact Stories</h2>
          </div>
          <p className="text-sm text-[#756B76] max-w-md">
            Follow our weekly updates, field entries, and dispatch logs written directly by our volunteer coordinators. No artificial summaries.
          </p>
        </div>

        {/* Updates list */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {UPDATES.map((up) => {
            const isExpanded = expandedUpdateId === up.id;
            return (
              <div
                key={up.id}
                className="bg-white border border-[#D8CFD0] rounded-2xl overflow-hidden hover:shadow-md transition duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Photo frame */}
                  <div className="h-44 relative overflow-hidden bg-stone-900">
                    <div className="absolute inset-0 bg-[#302238]/10 z-10 mix-blend-multiply"></div>
                    <img
                      src={up.image}
                      alt={up.title}
                      className="w-full h-full object-cover filter grayscale transition-all duration-500 group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-[#633B69] text-white text-[10px] font-bold px-2.5 py-1 rounded-full z-20 uppercase tracking-widest">
                      {up.category}
                    </span>
                  </div>

                  {/* Body details */}
                  <div className="p-6 space-y-4">
                    {/* Date/Time metadata */}
                    <div className="flex items-center gap-4 text-xs text-[#756B76]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#D86A4A]" />
                        <span>{up.date}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#AAB79A]" />
                        <span>{up.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#302238] leading-snug">
                      {up.title}
                    </h3>

                    {/* Expandable text detail */}
                    <p className={`text-xs sm:text-sm text-[#756B76] leading-relaxed ${isExpanded ? '' : 'line-clamp-3'}`}>
                      {up.content}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => setExpandedUpdateId(isExpanded ? null : up.id)}
                    className="text-[#633B69] hover:text-[#302238] font-bold text-xs flex items-center gap-1.5 group transition-all"
                  >
                    <span>{isExpanded ? 'Show Less' : 'Read Full Field Entry'}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Community Transparency Banner */}
      <section className="bg-[#302238] text-[#F6F1E8] rounded-3xl p-6 sm:p-10 border border-[#D8CFD0] flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 max-w-lg">
          <h3 className="font-serif text-xl sm:text-2xl font-bold">Interested in auditing our logs?</h3>
          <p className="text-xs sm:text-sm text-[#AAB79A]">
            We keep detailed receipt books, water quality tests, and photo dispatches for every dollar deployed. Contact our audit desk directly to inspect our financial ledgers.
          </p>
        </div>
        <button 
          onClick={() => alert("Please send an email to audit@falahnetwork.org to request our latest Q2 comprehensive financial reports.")}
          className="bg-[#D86A4A] hover:bg-[#c45a3d] text-white px-6 py-3 rounded-full text-xs font-bold transition-all shadow-sm"
        >
          Request Q2 Financial ledger
        </button>
      </section>

    </div>
  );
}
