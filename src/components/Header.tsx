import React from 'react';
import { Heart } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenDonate: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  onOpenDonate
}: HeaderProps) {
  const tabs = [
    { id: 'about', label: 'About Falah' },
    { id: 'initiatives', label: 'Our Initiatives' },
    { id: 'impact', label: 'Impact & Voices' },
    { id: 'gallery', label: 'Photo Gallery' },
    { id: 'events', label: 'Upcoming Events' },
    { id: 'volunteer', label: 'Be a Volunteer' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E8]/90 backdrop-blur-md border-b border-[#D8CFD0] py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('about')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img 
              src="/FWN-HEADER-2.png" 
              alt="Falah Welfare Network" 
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.includes('/FWN-HEADER-2.png')) {
                  target.src = '/FWN-HEADER-2.webp';
                }
              }}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-[#302238] text-white shadow-sm'
                      : 'text-[#756B76] hover:text-[#302238] hover:bg-[#EFE7DA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Donate CTA */}
            <button
              onClick={onOpenDonate}
              className="btn-action px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition-all duration-200 group"
            >
              <Heart className="w-4 h-4 fill-current group-hover:scale-110 transition-transform duration-200" />
              <span>Donate Now</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row (scrollable) */}
        <div className="flex lg:hidden overflow-x-auto py-2 mt-3 gap-1 scrollbar-none border-t border-[#D8CFD0]/50">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-[#302238] text-white'
                    : 'text-[#756B76] hover:text-[#302238] hover:bg-[#EFE7DA]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
