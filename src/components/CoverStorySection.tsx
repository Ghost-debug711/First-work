import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bookmark } from 'lucide-react';

interface CoverStorySectionProps {
  onNavigateToArchive: () => void;
  storyHref: string;
}

export default function CoverStorySection({ onNavigateToArchive, storyHref }: CoverStorySectionProps) {
  return (
    <section id="cover-story-section" className="bg-paper text-ink pb-24 md:pb-36 border-b border-linen">
      <div className="max-w-[1320px] mx-auto px-6 md:px-20">
        
        {/* SECTION 1: HEADER & TITLE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-24 md:pt-36 pb-12">
          
          {/* Cover Story Label */}
          <div className="lg:col-span-3">
            <span className="font-grotesk text-[10px] tracking-[0.25em] text-gray-500 font-bold uppercase block">
              COVER STORY
            </span>
          </div>

          {/* Main Title */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl md:text-[56px] font-light leading-[1.1] tracking-tight text-ink">
              <a className="hover:underline underline-offset-4" href={storyHref}>
                The Afternoon <br className="hidden md:inline" />
                She Became <br className="hidden md:inline" />
                a Doctor.
              </a>
            </h2>
          </div>

          {/* Metadata Block & Sub-quote */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6 lg:space-y-0 lg:pl-6">
            <div className="space-y-2">
              <p className="font-grotesk text-[9px] tracking-[0.2em] text-brass font-bold uppercase">
                MEMORY NO.002 | UNIVERSITY OF NIGERIA | 5202D | GOLDEN HOUR | APRIL 2026
              </p>
              <p className="font-serif text-sm italic font-light text-gray-500 leading-relaxed">
                "She arrived almost an hour early. Not because she wanted more photographs. Because she wasn't ready for the day to end."
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: THE HERO HORIZONTAL IMAGE */}
        <div className="w-full aspect-[16/10] md:aspect-[16/7] overflow-hidden bg-linen border border-linen relative group mb-16">
          <img
            src="https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=2000&q=85"
            srcSet="https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=640&q=80 640w, https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=1200&q=80 1200w, https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=2000&q=85 2000w"
            sizes="(min-width: 1320px) 1160px, (min-width: 768px) calc(100vw - 10rem), calc(100vw - 3rem)"
            alt="Graduates in black robes throw their caps in the air"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover grayscale-5 group-hover:scale-[1.01] transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen">
            PLATE NO. 002
          </div>
        </div>
        <p className="-mt-12 mb-12 text-xs text-gray-600">
          Illustrative photograph · <a className="underline underline-offset-2" href="https://unsplash.com/photos/hpRGrfOIybc">RUT MIIT / Unsplash</a>
        </p>

        {/* SECTION 3: EDITORIAL BODY TEXT (STAGGERED BLOCK RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-start-7 lg:col-span-5 space-y-6 font-sans text-sm md:text-[15px] text-ink/80 font-light leading-relaxed tracking-wide">
            <p>
              After every celebration, there is a quieter moment. The one most people miss. That's usually where the story begins.
            </p>
            <p>
              It is in the adjustment of a cap, the way a father holds his daughter's certificate as if it were a fragile heirloom, the heavy silence of realization that a chapter has closed.
            </p>
          </div>
        </div>

        {/* SECTION 4: BOOK MOCKUP SPREAD ON GREY CANVAS */}
        <div className="bg-[#5B5B5B]/10 border border-linen/30 py-16 md:py-24 px-4 md:px-12 flex justify-center items-center mb-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#3A3A3A]/5 pointer-events-none" />
          
          {/* Realistic CSS Book Shadow & Layout */}
          <div className="relative w-full max-w-4xl aspect-[1.5/1] bg-white shadow-2xl flex border border-linen/40 select-none overflow-hidden group">
            {/* Left Page */}
            <div className="w-1/2 h-full bg-paper border-r border-linen relative overflow-hidden flex flex-col justify-between p-6 md:p-12">
              <div className="w-full h-[75%] overflow-hidden bg-linen border border-linen/20">
                <img
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"
                  alt="Graduation atmosphere"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale brightness-95"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-4 flex justify-between items-end">
                <p className="font-grotesk text-[8px] tracking-widest text-gray-400 uppercase font-bold">
                  PLATE 42 | NIGERIA
                </p>
                <p className="font-sans text-[9px] text-gray-500 italic">
                  An Archival Study
                </p>
              </div>
            </div>

            {/* Book spine line overlay */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-r from-black/20 via-black/35 to-black/20 shadow-inner z-10" />

            {/* Right Page (Fullbleed with typography overlay as seen in screenshot) */}
            <div className="w-1/2 h-full relative overflow-hidden flex flex-col justify-end">
              <img
                src="./photos/lagos-graduates-960.webp"
                srcSet="./photos/lagos-graduates-480.webp 480w, ./photos/lagos-graduates-960.webp 960w"
                sizes="(min-width: 1024px) 480px, 50vw"
                alt="Graduates wearing caps and gowns at Lagos Business School"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.55] contrast-[1.05]"
                loading="lazy"
                decoding="async"
              />
              {/* Subtle page gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Book overlay typography */}
              <div className="relative p-3 sm:p-6 md:p-10 text-white space-y-2 z-20">
                <h3 className="font-serif text-sm sm:text-lg md:text-3xl font-light tracking-wide uppercase leading-tight">
                  A graduation in Lagos
                </h3>
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center pt-2 border-t border-white/20">
                  <p className="font-grotesk text-[8px] tracking-widest text-gray-300 font-bold uppercase">
                    <a className="underline underline-offset-2" href="https://unsplash.com/photos/sgQM3gsGD9s">Photo by Blessfield John</a>
                  </p>
                  <p className="font-grotesk text-[8px] tracking-widest text-gray-300 font-bold uppercase">
                    Lagos Business School
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5: DOUBLE COLUMN (LEFT: DETAIL PORTRAIT, RIGHT: LARGE QUOTE) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32">
          
          {/* Detail: Hands & Certificate */}
          <div className="space-y-4">
            <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-linen border border-linen relative group">
              <img
                src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1000&q=80"
                alt="Detail: Hands holding graduation certificate"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen">
                DETAIL SHEET
              </span>
            </div>
            <p className="font-grotesk text-[9px] tracking-widest text-gray-400 font-bold uppercase mt-2 text-center md:text-left">
              DETAIL: THE WEIGHT OF ACHIEVEMENT
            </p>
          </div>

          {/* Large Quote on Right */}
          <div className="md:pl-12 flex justify-center">
            <blockquote className="border-l border-brass pl-6 py-2 max-w-md">
              <p className="font-serif text-2xl md:text-3xl italic font-light tracking-tight text-ink leading-relaxed">
                “The moments we remember most are usually the quietest.”
              </p>
            </blockquote>
          </div>
        </div>

        {/* SECTION 6: REFLECTION TWO - THE GOLDEN HOUR */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-32 pt-12 border-t border-linen">
          
          {/* Left Column: Portrait standing on a balcony (Span 5) */}
          <div className="md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden bg-linen border border-linen relative group">
              <img
                src="https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1000&q=80"
                alt="The Golden Hour reflection portrait"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover filter brightness-[0.95]"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 right-4 bg-paper/90 text-brass font-grotesk text-[8px] tracking-widest font-bold px-2 py-1 uppercase border border-linen">
                M.002
              </span>
            </div>
          </div>

          {/* Right Column: Narrative explanation (Span 7) */}
          <div className="md:col-span-7 md:pl-12 space-y-6">
            <span className="font-grotesk text-[10px] tracking-[0.25em] text-gray-400 font-bold uppercase block">
              REFLECTION TWO
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-ink">
              The Golden Hour
            </h3>
            <div className="space-y-4 font-sans text-sm md:text-base text-ink/80 font-light leading-relaxed tracking-wide">
              <p>
                Years from now, the flowers will be gone. The applause forgotten. But this moment will still exist.
              </p>
              <p>
                The lens captures what the memory eventually softens—the crispness of the light, the exact shade of the horizon, and the feeling of becoming.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 7: FINAL BOTTOM CTA CENTERED */}
        <div className="text-center max-w-2xl mx-auto pt-12 border-t border-linen flex flex-col items-center space-y-6">
          <p className="font-serif text-lg italic font-light text-gray-500">
            Some stories deserve more than a gallery. <br />
            They deserve to become heirlooms.
          </p>

          <button
            id="continue-to-archive-btn"
            onClick={onNavigateToArchive}
            className="group inline-flex items-center space-x-3 font-grotesk text-xs tracking-[0.2em] font-bold text-ink hover:text-brass transition-colors uppercase cursor-pointer py-2 focus:outline-hidden"
          >
            <span>CONTINUE TO THE ARCHIVE</span>
            <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
