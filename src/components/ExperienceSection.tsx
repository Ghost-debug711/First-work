import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Send, CheckCircle2, ChevronDown, Calendar, MapPin, User, Mail, FileText } from 'lucide-react';

export default function ExperienceSection({ onNavigateToContact }: { onNavigateToContact?: () => void }) {
  // Booking Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState('PORTRAIT STUDY');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const inquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      type,
      location: location.trim() || 'Lagos Island',
      notes: notes.trim(),
      timestamp: new Date().toISOString()
    };

    // Save to localStorage for durable client-side demonstration
    const savedInquiries = JSON.parse(localStorage.getItem('c_oba_inquiries') || '[]');
    savedInquiries.push(inquiry);
    localStorage.setItem('c_oba_inquiries', JSON.stringify(savedInquiries));

    setIsSubmitted(true);
    // Clear form
    setName('');
    setEmail('');
    setLocation('');
    setNotes('');
  };

  return (
    <section id="experience-section" className="bg-paper text-ink min-h-screen py-32 px-6 md:px-20 border-b border-linen selection:bg-linen">
      <div className="max-w-[1320px] mx-auto">
        
        {/* HEADER OVERVIEW */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-24 md:mb-32">
          <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold uppercase block">
            THE EXPERIENCE
          </span>
          <h1 className="font-serif text-editorial-title font-normal tracking-tight text-ink text-balance">
            Every unforgettable photograph begins long before the shutter clicks.
          </h1>
        </div>

        {/* STEP-BY-STEP EDITORIAL TIMELINE */}
        <div className="space-y-36 md:space-y-48">
          
          {/* STEP 1: YOU REACH OUT */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Text on left */}
            <div className="md:col-span-5 md:pr-12 space-y-4">
              <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                You Reach Out
              </h3>
              <p className="font-sans text-editorial-body text-ink/75 max-w-sm">
                Every story begins with a conversation. We talk about the people, the occasion, and the feeling you hope to preserve.
              </p>
            </div>

            {/* Image on right with vertical label */}
            <div className="md:col-span-7 flex items-stretch">
              <div className="w-full aspect-[4/3] md:aspect-[1.4/1] overflow-hidden bg-linen border border-linen relative group flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80"
                  alt="You Reach Out - Initial Correspondence"
                  className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.01] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Vertical Rotated Text Label */}
              <div className="[writing-mode:vertical-rl] text-editorial-label tracking-[0.15em] text-gray-600 uppercase font-grotesk font-bold ml-4 self-center select-none">
                MOMENT ONE / CONTACT
              </div>
            </div>
          </div>

          {/* STEP 2: PREPARATION */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Image on left with vertical label */}
            <div className="md:col-span-7 flex items-stretch md:order-1 order-2">
              {/* Vertical Rotated Text Label */}
              <div className="[writing-mode:vertical-rl] rotate-180 text-editorial-label tracking-[0.15em] text-gray-600 uppercase font-grotesk font-bold mr-4 self-center select-none">
                MOMENT TWO / INTENTION
              </div>
              <div className="w-full aspect-[4/3] md:aspect-[1.4/1] overflow-hidden bg-linen border border-linen relative group flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
                  alt="Preparation - Custom environment curation"
                  className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.01] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Text on right */}
            <div className="md:col-span-5 md:pl-12 space-y-4 md:order-2 order-1">
              <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                Preparation
              </h3>
              <p className="font-sans text-editorial-body text-ink/75 max-w-sm">
                Great photographs aren't rushed. They're prepared with intention. We curate the environment to reflect your authentic rhythm.
              </p>
            </div>
          </div>

          {/* STEP 3: THE DAY (LARGE CENTERED PHOTO) */}
          <div className="space-y-8">
            <div className="w-full aspect-[16/10] md:aspect-[16/7] overflow-hidden bg-linen border border-linen relative group">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80"
                alt="The Day of Exposure"
                className="w-full h-full object-cover filter brightness-[0.95] group-hover:scale-[1.01] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Overlay in bottom right corner */}
              <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-xs text-white border border-white/20 font-grotesk text-[8px] tracking-[0.2em] px-3 py-1 uppercase select-none">
                LIVE / OBSERVATION
              </div>
            </div>

            {/* Centered text below image */}
            <div className="text-center max-w-xl mx-auto space-y-4 pt-4">
              <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                The Day
              </h3>
              <p className="font-sans text-editorial-body text-ink/75">
                Once the day begins, I stop directing and start observing. I look for the quiet glances and the unspoken connections.
              </p>
            </div>
          </div>

          {/* STEP 4: EDITING */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Text on left */}
            <div className="md:col-span-5 md:pr-12 space-y-4">
              <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                Editing
              </h3>
              <p className="font-sans text-editorial-body text-ink/75 max-w-sm">
                Every photograph is selected with the same care you'd give a family heirloom. A meticulous process of refinement.
              </p>
            </div>

            {/* Image on right - square black & white lens */}
            <div className="md:col-span-7">
              <div className="aspect-square max-w-lg mx-auto overflow-hidden bg-linen border border-linen relative group">
                <img
                  src="https://images.unsplash.com/photo-1502982722883-b472022a87f3?auto=format&fit=crop&w=1200&q=80"
                  alt="Editing and Refining the Exposures"
                  className="w-full h-full object-cover grayscale filter brightness-90 group-hover:scale-[1.01] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* STEP 5: FRAMING */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Image on left with vertical label */}
            <div className="md:col-span-7 flex items-stretch md:order-1 order-2">
              {/* Vertical Rotated Text Label */}
              <div className="[writing-mode:vertical-rl] rotate-180 text-editorial-label tracking-[0.15em] text-gray-600 uppercase font-grotesk font-bold mr-4 self-center select-none">
                MOMENT FIVE / TANGIBILITY
              </div>
              <div className="w-full aspect-[4/3] md:aspect-[1.4/1] overflow-hidden bg-linen border border-linen relative group flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1582555762489-417240a6b48d?auto=format&fit=crop&w=1200&q=80"
                  alt="Framing and Archiving Prints"
                  className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.01] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Text on right */}
            <div className="md:col-span-5 md:pl-12 space-y-4 md:order-2 order-1">
              <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                Framing
              </h3>
              <p className="font-sans text-editorial-body text-ink/75 max-w-sm">
                Some memories deserve walls, not hard drives. We transform digital files into physical artifacts of legacy.
              </p>
            </div>
          </div>

          {/* STEP 6: DELIVERY (CENTERED PHOTO) */}
          <div className="space-y-8">
            <div className="w-full max-w-3xl mx-auto aspect-[4/3] md:aspect-[1.5/1] overflow-hidden bg-linen border border-linen relative group">
              <img
                src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=1200&q=80"
                alt="Delivery of Handcrafted Frames"
                className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.01] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Centered text below image */}
            <div className="text-center max-w-xl mx-auto space-y-4 pt-4">
              <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                Delivery
              </h3>
              <p className="font-sans text-editorial-body text-ink/75">
                The story finally finds its home. The emotional loop is completed as your legacy is handed back to you.
              </p>
            </div>
          </div>

        </div>

        {/* BOTTOM CALL TO ACTION & INQUIRY FORM */}
        <div className="mt-48 pt-24 border-t border-linen text-center space-y-12">
          
          <div className="space-y-3">
            <h2 className="font-serif text-editorial-subtitle italic font-normal text-ink">
              Ready to Begin Yours? ↴
            </h2>
            <p className="font-sans text-editorial-caption text-gray-500 tracking-wider font-light">
              COMMISSION A CHRONICLE OR INQUIRE ABOUT AN ARTWORK STUDY
            </p>
          </div>

          {/* Booking Inquiry Form Frame */}
          <div id="experience-contact-form" className="max-w-2xl mx-auto border border-linen p-8 md:p-12 bg-linen/10 text-left space-y-8">
            
            <div className="space-y-2 border-b border-linen pb-4 text-center md:text-left">
              <h4 className="font-serif text-editorial-subtitle font-normal text-ink">Inquiry Dispatch</h4>
              <p className="font-sans text-editorial-caption text-gray-600 font-light">
                Submit your project details to log your request on the physical register.
              </p>
            </div>

            <form onSubmit={handleSubmitInquiry} className="space-y-6">
              
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-1">
                  <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase flex items-center space-x-1.5">
                    <User size={10} />
                    <span>YOUR FULL NAME *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.G. CHRIS OKAFOR"
                    className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-hidden transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase flex items-center space-x-1.5">
                    <Mail size={10} />
                    <span>EMAIL CORRESPONDENCE *</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.G. CHRIS@STUDIO.COM"
                    className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-hidden transition-colors"
                  />
                </div>

              </div>

              {/* Row 2: Study Type and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Type Dropdown */}
                <div className="space-y-1 relative">
                  <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase flex items-center space-x-1.5">
                    <FileText size={10} />
                    <span>CHRONICLE TYPE</span>
                  </label>
                  <div className="relative">
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 pr-8 outline-hidden appearance-none cursor-pointer rounded-none"
                    >
                      <option className="bg-paper text-ink" value="PORTRAIT STUDY">PORTRAIT STUDY</option>
                      <option className="bg-paper text-ink" value="ARCHITECTURAL MONOGRAPH">ARCHITECTURAL MONOGRAPH</option>
                      <option className="bg-paper text-ink" value="FAMILY HEIRLOOM ALBUM">FAMILY HEIRLOOM ALBUM</option>
                      <option className="bg-paper text-ink" value="EDITORIAL BRAND EXPOSURE">EDITORIAL BRAND EXPOSURE</option>
                    </select>
                    <ChevronDown size={14} className="text-gray-400 absolute right-0 top-3 pointer-events-none" />
                  </div>
                </div>

                {/* Preferred Location */}
                <div className="space-y-1">
                  <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase flex items-center space-x-1.5">
                    <MapPin size={10} />
                    <span>DESIRED GEOGRAPHY / CITY</span>
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="E.G. LAGOS ISLAND / LONDON"
                    className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-hidden transition-colors"
                  />
                </div>

              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase flex items-center space-x-1.5">
                  <Calendar size={10} />
                  <span>PRELIMINARY VISION / NOTES</span>
                </label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about the space, the people, or the textures you want to investigate..."
                  className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-hidden transition-colors resize-none"
                />
              </div>

              {/* Submit dispatch button */}
              <button
                type="submit"
                className="w-full bg-ink text-paper text-editorial-label font-grotesk tracking-widest uppercase font-bold py-4 px-8 cursor-pointer hover:bg-brass hover:text-white transition-all duration-300 flex items-center justify-center space-x-3 mt-4"
              >
                <Send size={12} />
                <span>DISPATCH INQUIRY TO REGISTER</span>
              </button>

            </form>

            {/* Success notification */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-brass/10 border border-brass p-4 text-brass flex items-start space-x-3"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <p className="font-grotesk text-editorial-label tracking-widest font-bold uppercase">
                      INQUIRY LOGGED SUCCESSFULLY
                    </p>
                    <p className="font-sans text-editorial-caption text-ink/80 font-light">
                      Your vision statement has been committed. The curator will review your dispatch and establish contact within 48 business hours.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
