import React, { useState } from 'react';
import { Image, X, ZoomIn, ArrowLeft, ArrowRight, Calendar, Bookmark, Award } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'food' | 'water' | 'family' | 'visits'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters: { id: typeof activeFilter; label: string }[] = [
    { id: 'all', label: 'All Photos' },
    { id: 'food', label: 'Food Security' },
    { id: 'water', label: 'Clean Water' },
    { id: 'family', label: 'Family Support' },
    { id: 'visits', label: 'Visits & Companions' },
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  // Lightbox navigation
  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => 
      prev === 0 ? filteredItems.length - 1 : prev! - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => 
      prev === filteredItems.length - 1 ? 0 : prev! + 1
    );
  };

  return (
    <div className="space-y-16 py-6">
      
      {/* Intro section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-[#D86A4A] text-xs font-bold tracking-widest uppercase block">The Living Record</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#302238]">Event Photo Gallery</h2>
          <p className="text-sm sm:text-base text-[#756B76] leading-relaxed">
            Real snapshots from the field. Each photo captures an active day of distribution, testing, companion care, or packing, preserving the faces and efforts of our community.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => {
                setActiveFilter(f.id);
                setLightboxIndex(null); // Reset lightbox when filter changes
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all ${
                activeFilter === f.id
                  ? 'bg-[#633B69] text-white shadow-sm'
                  : 'bg-[#EFE7DA] text-[#756B76] hover:text-[#302238] hover:bg-[#D8CFD0]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Gallery Photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setLightboxIndex(idx)}
            className="group relative bg-[#EFE7DA] rounded-2xl overflow-hidden cursor-zoom-in border border-[#D8CFD0] shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* Grayscale Visual Box with warm sepia paper tint */}
            <div className="aspect-[4/3] w-full overflow-hidden bg-stone-900 relative">
              <div className="absolute inset-0 bg-[#633B69]/10 z-10 mix-blend-multiply group-hover:bg-[#633B69]/0 transition-colors"></div>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover filter grayscale contrast-115 group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Zoom icon hint */}
              <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#302238] shadow-sm">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>

            {/* Bottom info strip */}
            <div className="p-4 bg-white border-t border-[#D8CFD0] space-y-1">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#D86A4A] block">
                {item.category} &bull; {item.date}
              </span>
              <h3 className="font-serif font-bold text-base text-[#302238] truncate">
                {item.title}
              </h3>
              <p className="text-xs text-[#756B76] line-clamp-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Gallery Highlight Milestone Block */}
      <section className="bg-[#EFE7DA] rounded-3xl p-6 sm:p-10 border border-[#D8CFD0] space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D86A4A]/10 rounded-lg flex items-center justify-center text-[#D86A4A]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#302238]">Continuous Commitment Milestone</h3>
            <p className="text-xs text-[#756B76]">Our community efforts are verified and tracked on-chain and locally.</p>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#756B76] leading-relaxed max-w-3xl">
          Falah Network has successfully sustained over <strong>175 consecutive weeks</strong> of field dispatches since our founding. We believe milestones are not static, but are represented by every meal delivered, every pump installed, and every story shared.
        </p>
      </section>

      {/* Lightbox full-screen modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div 
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Bar inside Lightbox */}
          <div className="flex items-center justify-between text-white relative z-10 w-full max-w-6xl mx-auto pt-2">
            <div className="flex items-center gap-2">
              <Image className="w-5 h-5 text-[#D86A4A]" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Photo {lightboxIndex + 1} of {filteredItems.length}
              </span>
            </div>
            <button
              onClick={() => setLightboxIndex(null)}
              className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Active Image and Navigation Row */}
          <div className="flex items-center justify-between max-w-6xl w-full mx-auto flex-1 gap-4">
            {/* Prev Trigger */}
            <button
              onClick={handlePrevImage}
              className="bg-white/5 hover:bg-white/15 p-3 rounded-full text-white transition shrink-0"
              aria-label="Previous photo"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Display Image Frame */}
            <div className="max-h-[65vh] max-w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative bg-stone-900 select-none">
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                className="max-h-[65vh] w-auto max-w-full object-contain filter grayscale contrast-110 hover:grayscale-0 hover:contrast-100 transition-all duration-500"
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
              />
            </div>

            {/* Next Trigger */}
            <button
              onClick={handleNextImage}
              className="bg-white/5 hover:bg-white/15 p-3 rounded-full text-white transition shrink-0"
              aria-label="Next photo"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Captions inside Lightbox */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-stone-900/80 backdrop-blur-md text-[#F6F1E8] p-6 rounded-2xl max-w-3xl w-full mx-auto border border-white/10 shadow-xl space-y-2 text-center sm:text-left mb-2"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#D86A4A] block">
              {filteredItems[lightboxIndex].category} &bull; {filteredItems[lightboxIndex].date}
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-bold">
              {filteredItems[lightboxIndex].title}
            </h4>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {filteredItems[lightboxIndex].description}
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
