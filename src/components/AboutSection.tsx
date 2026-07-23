import React from 'react';
import { Shield, Sparkles, Goal, HeartHandshake, Eye, BookOpen, Quote } from 'lucide-react';
import { MILESTONES } from '../data';

interface AboutSectionProps {
  onJoinVolunteer: () => void;
  onOpenDonate: () => void;
}

export default function AboutSection({ onJoinVolunteer, onOpenDonate }: AboutSectionProps) {
  const values = [
    {
      icon: <Shield className="w-6 h-6 text-[#D86A4A]" />,
      title: "Absolute Dignity",
      desc: "Our relief delivery is carefully designed to avoid public distributions. We believe every human has the right to receive support privately and with utmost respect."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#AAB79A]" />,
      title: "Complete Transparency",
      desc: "Every single resource is cataloged, geotagged, and shared. We publish detailed local reports so our supporters see exactly where their trust goes."
    },
    {
      icon: <Goal className="w-6 h-6 text-[#633B69]" />,
      title: "Female-Led Action",
      desc: "Driven and managed by community women who understand local households, care parameters, and nutritional needs at a personal level."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-[#D86A4A]" />,
      title: "Active Presence",
      desc: "We don't just send packages; we visit, play, sit, listen, and drink tea. The companionship is as critical to recovery as the physical aid."
    }
  ];

  return (
    <div className="space-y-20 py-6">
      {/* Editorial Hero Layout */}
      <section className="relative overflow-hidden bg-[#EFE7DA] rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#D8CFD0] shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#633B69]/5 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D86A4A]/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block bg-[#633B69]/10 text-[#633B69] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
              Women-Led Community Welfare Network
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#302238] leading-[1.05] tracking-tight">
              Small acts can carry <br />
              <span className="text-[#D86A4A] italic">a very long way.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#756B76] leading-relaxed max-w-xl">
              Falah Network is a grass-roots, transparent, female-led welfare community dedicated to turning compassion into direct, structured support. We run localized food programs, clean water wells, and emotional companion visits.
            </p>

            {/* Micro Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-[#D8CFD0]/60">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#302238]">12.5k</span>
                <span className="text-xs text-[#756B76] uppercase tracking-wider font-semibold">Families Served</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#302238]">28</span>
                <span className="text-xs text-[#756B76] uppercase tracking-wider font-semibold">Water Wells</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-[#302238]">100%</span>
                <span className="text-xs text-[#756B76] uppercase tracking-wider font-semibold">Transparent reports</span>
              </div>
            </div>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onJoinVolunteer}
                className="bg-[#302238] hover:bg-[#4d3a54] text-[#F6F1E8] px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-200"
              >
                Volunteer with us
              </button>
              <button
                onClick={onOpenDonate}
                className="border border-[#302238] text-[#302238] hover:bg-[#302238] hover:text-white px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-200"
              >
                Support our active drives
              </button>
            </div>
          </div>

          {/* Hero Right Media (Stylized B&W Frame matching the reference) */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-square w-full rounded-2xl bg-[#302238] overflow-hidden border-4 border-white shadow-xl rotate-2 relative group hover:rotate-0 transition-transform duration-500">
              {/* Grayscale filter and rich overlay */}
              <div className="absolute inset-0 bg-[#633B69]/10 z-10 mix-blend-multiply"></div>
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600&h=600"
                alt="A smiling volunteer holding a water filter jar with a child"
                className="w-full h-full object-cover filter grayscale contrast-125 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#302238]/90 via-[#302238]/50 to-transparent p-6 z-20">
                <span className="text-[#AAB79A] text-xs font-bold tracking-wider uppercase block">Field Photo / Clifton Drive</span>
                <p className="font-serif text-[#F6F1E8] text-base mt-1">"When we show up together, fear loses its grip on our blocks."</p>
              </div>
            </div>
            {/* Playful layered backing badges like the reference layout */}
            <div className="absolute -bottom-6 -left-6 bg-[#D86A4A] text-white p-4 rounded-xl shadow-lg -rotate-6 hidden sm:block">
              <span className="block font-bold text-lg leading-none">FN 2026</span>
              <span className="text-[10px] tracking-widest uppercase opacity-90">Grassroots welfare</span>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Core Block */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission */}
        <div className="bg-[#F6F1E8] border border-[#D8CFD0] p-8 rounded-2xl space-y-4 hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-[#633B69]/10 rounded-xl flex items-center justify-center">
            <Goal className="w-6 h-6 text-[#633B69]" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#302238]">Our Core Mission</h2>
          <p className="text-[#756B76] leading-relaxed">
            To serve marginalized regional communities through deeply structured, highly respectful food camps, clean water installations, home care programs, and educational sponsorships while building an active network of female volunteers.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-[#F6F1E8] border border-[#D8CFD0] p-8 rounded-2xl space-y-4 hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-[#D86A4A]/10 rounded-xl flex items-center justify-center">
            <Eye className="w-6 h-6 text-[#D86A4A]" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#302238]">Our Vision</h2>
          <p className="text-[#756B76] leading-relaxed">
            To define a new gold standard of transparency and emotional intelligence in community welfare, proving that grassroots networks can deliver premium, dignified assistance and foster deep local collaboration.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[#D86A4A] text-xs font-bold tracking-widest uppercase block">Our Guiding Pillars</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#302238]">How we conduct the work</h2>
          <p className="text-sm sm:text-base text-[#756B76]">
            We believe that how aid is delivered is just as important as what is delivered. These four rules guide every project and volunteer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, idx) => (
            <div 
              key={idx}
              className="bg-[#F6F1E8] border-t-4 border-[#302238] hover:border-[#D86A4A] p-6 rounded-b-2xl shadow-sm hover:shadow-md transition-all duration-300 space-y-4"
            >
              <div className="w-10 h-10 bg-[#EFE7DA] rounded-lg flex items-center justify-center">
                {v.icon}
              </div>
              <h3 className="font-serif font-bold text-lg text-[#302238]">{v.title}</h3>
              <p className="text-xs sm:text-sm text-[#756B76] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Milestones Section */}
      <section className="bg-white rounded-3xl p-8 sm:p-10 border border-[#D8CFD0] space-y-8 shadow-sm">
        <div className="space-y-2">
          <span className="text-[#633B69] text-xs font-bold tracking-widest uppercase block">Our Milestones</span>
          <h2 className="font-serif text-3xl font-bold text-[#302238]">The journey so far</h2>
          <p className="text-[#756B76] text-sm max-w-xl">
            Tracing our history from a tiny group of women with some flour sacks to a robust grassroots collective.
          </p>
        </div>

        {/* Milestone Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 divide-y md:divide-y-0 md:divide-x divide-[#D8CFD0] pt-6">
          {MILESTONES.map((m) => (
            <div key={m.id} className="pt-6 md:pt-0 md:pl-6 first:pl-0 space-y-3">
              <span className="font-serif text-3xl font-bold text-[#D86A4A] block">{m.year}</span>
              <h4 className="font-serif text-base font-bold text-[#302238]">{m.title}</h4>
              <p className="text-xs text-[#756B76] leading-relaxed">{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Narrative block */}
      <section className="bg-[#302238] rounded-3xl p-8 sm:p-12 text-[#F6F1E8] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D86A4A]/10 rounded-full filter blur-3xl"></div>
        <div className="max-w-3xl space-y-6 relative z-10">
          <Quote className="w-10 h-10 text-[#AAB79A] opacity-50" />
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-tight">
            "Falah is not just an aid charity; it is an active family of care, where we remember each other's names, help each other rise, and protect our neighbors' self-esteem above all."
          </h3>
          <div>
            <span className="block font-bold text-base text-[#D86A4A]">Zainab Ghori</span>
            <span className="text-xs text-[#AAB79A] uppercase tracking-wider">Founder, Falah Network</span>
          </div>
        </div>
      </section>
    </div>
  );
}
