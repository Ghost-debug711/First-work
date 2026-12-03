import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, Calendar, MapPin, User, FileText, Heart } from 'lucide-react';

export default function BookSection() {
  // Form state
  const [name, setName] = useState('');
  const [story, setStory] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [feeling, setFeeling] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !story) return;

    const bookingInquiry = {
      id: `booking-${Date.now()}`,
      name: name.trim(),
      story: story.trim(),
      date: date.trim(),
      location: location.trim(),
      feeling: feeling.trim(),
      timestamp: new Date().toISOString()
    };

    // Store inquiry in localStorage
    const saved = JSON.parse(localStorage.getItem('c_oba_bookings') || '[]');
    saved.push(bookingInquiry);
    localStorage.setItem('c_oba_bookings', JSON.stringify(saved));

    setIsSubmitted(true);
    // Reset form fields
    setName('');
    setStory('');
    setDate('');
    setLocation('');
    setFeeling('');

    // Auto-reset success message after 4 seconds
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section id="book-section" className="bg-paper text-ink min-h-screen py-24 md:py-32 px-6 md:px-20 border-b border-linen selection:bg-linen">
      <div className="max-w-[1320px] mx-auto">
        
        {/* =========================================================================
            PART 1: SECTION HEADER
            ========================================================================= */}
        <div className="max-w-4xl space-y-4 mb-16 md:mb-20">
          <span className="font-grotesk text-editorial-label tracking-[0.15em] text-brass font-bold uppercase block">
            CHAPTER 08 — YOUR STORY
          </span>
          <h1 className="font-serif text-editorial-title font-normal tracking-tight text-ink text-balance">
            The next memory we <span className="italic">preserve could be yours.</span>
          </h1>
        </div>

        {/* =========================================================================
            PART 2: HIGH-FIDELITY OPEN BOOK MOCKUP CONTAINER
            ========================================================================= */}
        <div className="w-full bg-[#757069] py-12 md:py-16 px-6 md:px-16 flex items-center justify-center relative overflow-hidden shadow-sm mb-16 border border-[#635E57]">
          {/* Main Book Inner Layout */}
          <div className="w-full max-w-4xl relative grid grid-cols-2 aspect-[1.45/1] rounded-xs shadow-2xl overflow-hidden bg-white">
            
            {/* Left Page (Portrait of Wise Elder) */}
            <div className="relative h-full overflow-hidden border-r border-[#000000]/15">
              <img
                src="https://images.unsplash.com/photo-1542343633-ce7a21652d03?auto=format&fit=crop&w=1000&q=80"
                alt="Portrait of an older wise farmer wearing traditional cap, looking off camera"
                className="w-full h-full object-cover filter brightness-[0.96] contrast-[1.04]"
                referrerPolicy="no-referrer"
              />
              {/* Soft curved inner shadow at the binding crease */}
              <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-black/25 to-transparent pointer-events-none" />
              {/* Soft paper page-edge left highlights */}
              <div className="absolute top-0 left-0 w-1 h-full bg-white/20 pointer-events-none" />
            </div>

            {/* Right Page (Winding Serene Valley River) */}
            <div className="relative h-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80"
                alt="A beautiful winding river flowing gracefully through a green mountain valley"
                className="w-full h-full object-cover filter brightness-[0.94] contrast-[1.02]"
                referrerPolicy="no-referrer"
              />
              {/* Soft curved inner shadow at the binding crease */}
              <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-black/25 to-transparent pointer-events-none" />
              {/* Soft paper page-edge right highlights */}
              <div className="absolute top-0 right-0 w-1 h-full bg-white/20 pointer-events-none" />
            </div>

            {/* Center Book Spine Line Crease Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[3px] h-full bg-gradient-to-r from-black/30 via-black/10 to-transparent pointer-events-none" />
            
            {/* Fine texture overlay representing organic paper quality */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/10 mix-blend-multiply pointer-events-none" />
          </div>

          {/* Right Vertically Aligned Studio Stamp */}
          <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 whitespace-nowrap rotate-90 origin-center select-none hidden sm:block">
            <span className="font-mono text-editorial-label tracking-[0.15em] text-[#EAE4D7]/65 uppercase">
              ARCHIVE NO. 1124 — LAGOS STUDIO
            </span>
          </div>
        </div>

        {/* Small Elegant Caption under image */}
        <div className="w-full flex justify-between items-baseline border-b border-linen pb-8 mb-16 text-gray-400">
          <span className="font-mono text-editorial-label tracking-widest uppercase">
            PLATE LXXII / PORTRAIT & ENVIRONMENT STUDY
          </span>
          <span className="font-serif text-editorial-caption italic font-light text-right">
            Quiet Rhythms: Portrait of a Farmer in the Jos Plateau, Nigeria. Photo by C_Oba.
          </span>
        </div>

        {/* =========================================================================
            PART 3: INTENTION / PHILOSOPHY PARAGRAPHS
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-span-5" />
          <div className="lg:col-span-7 space-y-6 font-sans text-editorial-body text-ink/75">
            <p>
              I believe that every life contains chapters worth binding in leather and ink. The process begins not with a lens, but with a conversation—a shared quietness where we uncover the rhythms of your daily existence.
            </p>
            <p>
              Whether you are commemorating a legacy, a transition, or the simple beauty of being, I invite you to share a fragment of your narrative. Together, we will decide how best to anchor these moments in time.
            </p>
          </div>
        </div>

        {/* =========================================================================
            PART 4: THE BESPOKE RESERVATION FORM
            ========================================================================= */}
        <div className="max-w-4xl pt-12">
          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* Q1 */}
            <div className="space-y-3">
              <label htmlFor="name-input" className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-600 uppercase block">
                Q1: WHAT SHOULD I CALL YOU?
              </label>
              <input
                id="name-input"
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-linen focus:border-ink font-serif text-editorial-lede font-light py-2 outline-none transition-colors placeholder:text-gray-300"
              />
            </div>

            {/* Q2 */}
            <div className="space-y-3">
              <label htmlFor="story-input" className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-600 uppercase block">
                Q2: TELL ME ABOUT YOUR STORY.
              </label>
              <textarea
                id="story-input"
                required
                rows={2}
                placeholder="A brief reflection on what you wish to document..."
                value={story}
                onChange={(e) => setStory(e.target.value)}
                className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-none transition-colors placeholder:text-gray-300 resize-none"
              />
            </div>

            {/* Q3 and Q4 (Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-3">
                <label htmlFor="date-input" className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-600 uppercase block">
                  Q3: WHEN IS THIS CHAPTER HAPPENING?
                </label>
                <input
                  id="date-input"
                  type="text"
                  placeholder="Preferred Date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-none transition-colors placeholder:text-gray-300"
                />
              </div>

              <div className="space-y-3">
                <label htmlFor="location-input" className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-600 uppercase block">
                  Q4: WHERE WILL WE MEET?
                </label>
                <input
                  id="location-input"
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-none transition-colors placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Q5 */}
            <div className="space-y-3">
              <label htmlFor="feeling-input" className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-600 uppercase block">
                Q5: WHAT FEELING DO YOU HOPE THESE PHOTOGRAPHS WILL PRESERVE?
              </label>
              <input
                id="feeling-input"
                type="text"
                placeholder="Quiet, Vibrant, Timeless..."
                value={feeling}
                onChange={(e) => setFeeling(e.target.value)}
                className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-none transition-colors placeholder:text-gray-300"
              />
            </div>

            {/* Action Trigger Row */}
            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <button
                id="submit-booking-btn"
                type="submit"
                className="bg-ink text-paper text-editorial-label font-grotesk tracking-[0.15em] uppercase font-bold py-4 px-10 hover:bg-brass transition-all duration-300 cursor-pointer focus:outline-none"
              >
                BEGIN THE STORY
              </button>

              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-grotesk text-editorial-label text-brass tracking-widest font-bold uppercase flex items-center space-x-2"
                  >
                    <Sparkles size={12} className="animate-pulse" />
                    <span>ENQUIRY RECEIVED. WE WILL WRITE TO YOU PERSONALLY.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </form>
        </div>

        {/* =========================================================================
            PART 5: PERSONAL ASSURANCE QUOTE BLOCK
            ========================================================================= */}
        <div className="mt-20 max-w-2xl pl-6 border-l border-brass/50 py-2 space-y-2">
          <p className="font-serif text-editorial-lede font-light italic text-ink/80">
            I read every enquiry personally. This is the start of our collaboration.
          </p>
          <p className="font-sans text-editorial-caption tracking-widest text-brass font-bold uppercase">
            — C_OBA
          </p>
        </div>

        {/* Thin Separator Line */}
        <hr className="border-linen my-24" />

        {/* =========================================================================
            PART 6: BESPOKE RESERVATION FOOTER (Location, Direct, Follow)
            ========================================================================= */}
        <div className="relative pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            
            {/* Col 1 */}
            <div className="space-y-4">
              <div>
                <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">
                  LOCATION
                </span>
                <span className="font-sans text-editorial-body text-ink/85">
                  Lagos, Nigeria &amp; Available Globally
                </span>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-4">
              <div>
                <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">
                  DIRECT
                </span>
                <div className="space-y-1 font-sans text-editorial-body text-ink/85">
                  <a href="https://wa.me/something" target="_blank" rel="noreferrer" className="block hover:text-brass transition-colors">
                    WhatsApp
                  </a>
                  <a href="mailto:studio@coba.com" className="block hover:text-brass transition-colors">
                    studio@coba.com
                  </a>
                </div>
              </div>
            </div>

            {/* Col 3 */}
            <div className="space-y-4">
              <div>
                <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">
                  FOLLOW
                </span>
                <div className="space-y-1 font-sans text-editorial-body text-ink/85">
                  <a href="https://instagram.com/c_oba" target="_blank" rel="noreferrer" className="block hover:text-brass transition-colors">
                    Instagram
                  </a>
                  <a href="https://tiktok.com/@c_oba" target="_blank" rel="noreferrer" className="block hover:text-brass transition-colors">
                    TikTok
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Huge Subtle Watermark Text */}
          <div className="absolute inset-x-0 bottom-[-40px] text-center pointer-events-none select-none z-0 overflow-hidden h-40 flex items-center justify-center">
            <span className="font-serif text-[8vw] font-light text-linen/40 leading-none tracking-tight block whitespace-nowrap">
              Some Stories Stay.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
