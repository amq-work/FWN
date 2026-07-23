import React, { useState } from 'react';
import { Apple, Droplet, Heart, Users, Smile, ArrowRight, X, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { INITIATIVES } from '../data';
import { Initiative } from '../types';

interface InitiativesSectionProps {
  onDonateShortcut: (initiativeTitle: string) => void;
  onJoinVolunteer: () => void;
}

export default function InitiativesSection({ onDonateShortcut, onJoinVolunteer }: InitiativesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedInitiative, setSelectedInitiative] = useState<Initiative | null>(null);

  const filters = [
    { id: 'all', label: 'All Initiatives' },
    { id: 'food', label: 'Food Security' },
    { id: 'water', label: 'Clean Water' },
    { id: 'family', label: 'Family Support' },
    { id: 'visits', label: 'Home Visits' },
  ];

  const filteredInitiatives = activeFilter === 'all'
    ? INITIATIVES
    : INITIATIVES.filter(i => i.category === activeFilter);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Apple': return <Apple className="w-5 h-5" />;
      case 'Droplet': return <Droplet className="w-5 h-5" />;
      case 'Heart': return <Heart className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Smile': return <Smile className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const getBorderColor = (category: string) => {
    switch (category) {
      case 'food': return 'border-t-[#D86A4A]';
      case 'water': return 'border-t-[#633B69]';
      case 'family': return 'border-t-[#AAB79A]';
      default: return 'border-t-[#302238]';
    }
  };

  return (
    <div className="space-y-12 py-6">
      {/* Editorial Intro */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#D86A4A] text-xs font-bold tracking-widest uppercase block">Our Compassionate Ecosystem</span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#302238] leading-tight">
          Give a helping hand to <br className="hidden sm:inline" />
          <span className="italic text-[#633B69]">those who need it.</span>
        </h2>
        <p className="text-base text-[#756B76] leading-relaxed">
          Through careful community mapping, women leadership, and physical presence, we run five permanent initiatives designed to restore stability, access, and laughter to regional blocks.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-150 ${
                activeFilter === f.id
                  ? 'bg-[#302238] text-[#F6F1E8] shadow-sm'
                  : 'bg-[#EFE7DA] text-[#756B76] hover:text-[#302238] hover:bg-[#D8CFD0]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Initiatives */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredInitiatives.map((init) => (
          <div
            key={init.id}
            className={`initiative-card rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between`}
          >
            <div>
              {/* Image box with Grayscale Editorial treatment */}
              <div className="h-48 relative overflow-hidden bg-stone-900 group no-hover-change">
                <div className="absolute inset-0 bg-[#633B69]/10 z-10 mix-blend-multiply"></div>
                <img
                  src={init.image}
                  alt={init.title}
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 z-20 bg-[#F6F1E8] text-[#302238] p-2.5 rounded-xl flex items-center justify-center shadow">
                  {getIcon(init.icon)}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                  {init.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed line-clamp-3 opacity-90">
                  {init.description}
                </p>

                {/* Micro Stats inside Card */}
                <div className="grid grid-cols-3 gap-2 bg-[#F6F1E8]/10 p-3 rounded-xl border border-current/10">
                  {init.stats.slice(0, 3).map((stat, sIdx) => (
                    <div key={sIdx} className="text-center">
                      <span className="block font-serif text-sm sm:text-base font-bold">{stat.value}</span>
                      <span className="text-[9px] uppercase tracking-wider block font-semibold leading-tight opacity-80">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions bottom */}
            <div className="p-6 pt-0 flex gap-2">
              <button
                onClick={() => setSelectedInitiative(init)}
                className="btn-action btn-card-inner flex-1 text-xs font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-1"
              >
                <span>Read Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDonateShortcut(init.title)}
                className="btn-action btn-card-inner text-xs font-bold py-3 px-4 rounded-xl transition-all"
                title="Sponsor this specific drive"
              >
                Sponsor
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Modal Overlay */}
      {selectedInitiative && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F6F1E8] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#D8CFD0] shadow-2xl relative">
            
            {/* Modal Image Header */}
            <div className="h-64 sm:h-80 relative bg-stone-900">
              <div className="absolute inset-0 bg-gradient-to-t from-[#302238] via-transparent to-transparent z-10"></div>
              <img
                src={selectedInitiative.image}
                alt={selectedInitiative.title}
                className="w-full h-full object-cover filter grayscale contrast-110 hover:grayscale-0 hover:contrast-100 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedInitiative(null)}
                className="absolute top-4 right-4 z-20 bg-[#F6F1E8] hover:bg-[#D8CFD0] p-2 rounded-full text-[#302238] shadow"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-1">
                <span className="text-[#AAB79A] text-xs font-bold tracking-widest uppercase block">Initiative profile</span>
                <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
                  {selectedInitiative.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-8">
              
              {/* Detailed Stats Showcase */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white border border-[#D8CFD0] p-4 rounded-2xl">
                {selectedInitiative.stats.map((stat, sIdx) => (
                  <div key={sIdx} className="text-center p-2 border-b sm:border-b-0 sm:border-r last:border-0 border-[#D8CFD0]/60">
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-[#D86A4A]">{stat.value}</span>
                    <span className="block text-xs text-[#756B76] font-semibold tracking-wider uppercase mt-1">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Comprehensive Narrative */}
              <div className="space-y-4">
                <h4 className="font-serif text-lg font-bold text-[#302238] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D86A4A]" />
                  <span>The Background Story</span>
                </h4>
                <p className="text-[#756B76] text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {selectedInitiative.fullStory}
                </p>
              </div>

              {/* Local Volunteer & Donate Trigger row inside modal */}
              <div className="pt-6 border-t border-[#D8CFD0] flex flex-wrap gap-4 justify-between items-center">
                <div className="flex items-center gap-2 text-xs text-[#756B76]">
                  <AlertCircle className="w-4 h-4 text-[#633B69]" />
                  <span>Next dispatch campaign is scheduled for early next week.</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onDonateShortcut(selectedInitiative.title);
                      setSelectedInitiative(null);
                    }}
                    className="bg-[#D86A4A] hover:bg-[#c45a3d] text-white px-5 py-2.5 rounded-full text-xs font-bold"
                  >
                    Sponsor This Drive
                  </button>
                  <button
                    onClick={() => {
                      onJoinVolunteer();
                      setSelectedInitiative(null);
                    }}
                    className="border border-[#302238] text-[#302238] hover:bg-[#302238] hover:text-white px-5 py-2.5 rounded-full text-xs font-bold"
                  >
                    Join Campaign
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
