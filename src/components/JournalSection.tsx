import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Send, Sparkles, X, PenTool, MessageSquare, Compass, ArrowRight } from 'lucide-react';

interface JournalSectionProps {
  setActiveTab?: (tab: string) => void;
}

interface Essay {
  id: string;
  label: string;
  readingTime: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  location: string;
}

interface GuestbookMessage {
  id: string;
  name: string;
  city: string;
  note: string;
  timestamp: string;
}

const ESSAYS: Essay[] = [
  {
    id: 'essay-1',
    label: 'ESSAY 01',
    readingTime: '3 MIN READ',
    title: 'Why I Rarely Ask People to Smile',
    excerpt: "The photographs people love most usually happen a few seconds before they realize I'm photographing them. There is a tension in a forced smile—a performance that masks the quiet dignity of a person simply being. I prefer the weight of a resting face, the way light settles on a brow in thought.",
    content: [
      "The photographs people love most usually happen a few seconds before they realize I'm photographing them. There is a tension in a forced smile—a performance that masks the quiet dignity of a person simply being. I prefer the weight of a resting face, the way light settles on a brow in thought.",
      "In Lagos, faces tell stories of deep resilience and layered complexity. When you ask someone to smile, you are asking them to wear a mask for your comfort. You are erasing the quiet gravity of their lived experiences. The resting face holds a century of silent negotiation, family archives, and raw truth that no forced cheer can replicate.",
      "To capture a person in repose is to respect their sovereignty. It is an acknowledgment that they do not owe the lens—or the photographer—any display of happiness. The quiet resting state of a face is where truth lives. It is the moment the armor comes down, and we see them as they are: whole, uncomplicated, and deeply human."
    ],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80',
    location: 'LAGOS, 2023'
  },
  {
    id: 'essay-2',
    label: 'ESSAY 02',
    readingTime: '4 MIN READ',
    title: "A Photograph Doesn't Stop Time",
    excerpt: "Time always moves. Photography simply gives it somewhere to rest. When I look back at my archive, I don't see frozen seconds; I see the momentum of what came before and after the shutter clicked. The mist on the water was already lifting; the boat was already drifting.",
    content: [
      "Time always moves. Photography simply gives it somewhere to rest. When I look back at my archive, I don't see frozen seconds; I see the momentum of what came before and after the shutter clicked. The mist on the water was already lifting; the boat was already drifting.",
      "We make the mistake of treating photographs as static endpoints, but they are more like musical notes held in suspension. The sound of the water lapping against the hull of the boat, the low murmur of the boatman as he steers through the gray fog—these things are printed in the negative as clearly as the light.",
      "If you look closely at the grain, you can feel the imminent departure. The image is not a static tomb; it is a doorway into a continuous stream of living moments. Every capture is in dialogue with the infinite past and the unknowable future."
    ],
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    location: 'LAGOS LAGOON, 2024'
  },
  {
    id: 'essay-3',
    label: 'ESSAY 03',
    readingTime: '5 MIN READ',
    title: 'The Stories We Leave Behind',
    excerpt: "One day, someone else will look at these photographs and meet a version of us they never had the chance to know. We are building a visual inheritance. I think of my grandmother's albums—half the people are strangers to me, yet I know them by the way she captured their laughter.",
    content: [
      "One day, someone else will look at these photographs and meet a version of us they never had the chance to know. We are building a visual inheritance. I think of my grandmother's albums—half the people are strangers to me, yet I know them by the way she captured their laughter.",
      "In an era of ephemeral digital posts that disappear into the ether of massive servers, printing a physical photograph is an act of defiance. It is a gift to a future we will never see. It says: we were here, we looked at this concrete shoreline, we saw this morning light, and we thought it was beautiful enough to keep.",
      "When we collect, we are not merely acquiring pieces of paper. We are claiming pieces of time, ensuring that the light of a long-lost Tuesday afternoon continues to shine in some future hallway, decades after we are gone."
    ],
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
    location: 'THE ARCHIVE, 2026'
  }
];

const INITIAL_GUESTBOOK: GuestbookMessage[] = [
  {
    id: 'gb-001',
    name: 'Sarah Lindqvist',
    city: 'Stockholm',
    note: 'The level of restraint in Memory No. 001 is mesmerizing. Truly captures the weight of concrete against the fluidity of water.',
    timestamp: '2026-07-10T14:30:00Z'
  },
  {
    id: 'gb-002',
    name: 'Tunde Wey',
    city: 'Lagos',
    note: 'An honest look at our shoreline. The mist and dust of Lagos is captured exactly as it feels. A masterpiece.',
    timestamp: '2026-07-08T09:15:00Z'
  },
  {
    id: 'gb-003',
    name: 'Hans-Dieter',
    city: 'Berlin',
    note: 'Received my Vol. I book today. The printing quality on Arctic Volume is outstanding. Absolute precision.',
    timestamp: '2026-07-05T18:45:00Z'
  }
];

export default function JournalSection({ setActiveTab }: JournalSectionProps) {
  const [selectedEssay, setSelectedEssay] = useState<Essay | null>(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load guestbook from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('c_oba_guestbook_v2');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        setMessages(INITIAL_GUESTBOOK);
      }
    } else {
      setMessages(INITIAL_GUESTBOOK);
      localStorage.setItem('c_oba_guestbook_v2', JSON.stringify(INITIAL_GUESTBOOK));
    }
  }, []);

  // Submit visitor note
  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !note) return;

    const newMessage: GuestbookMessage = {
      id: `gb-${Date.now()}`,
      name: name.trim(),
      city: city.trim() || 'Worldwide',
      note: note.trim(),
      timestamp: new Date().toISOString()
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('c_oba_guestbook_v2', JSON.stringify(updated));

    // Reset Form
    setName('');
    setCity('');
    setNote('');
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleBeginYoursClick = () => {
    if (setActiveTab) {
      setActiveTab('book');
      setTimeout(() => {
        const el = document.getElementById('name-input');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          el.focus();
        }
      }, 250);
    }
  };

  return (
    <section id="journal-section" className="bg-paper text-ink min-h-screen py-24 md:py-32 px-6 md:px-20 border-b border-linen selection:bg-linen">
      <div className="max-w-[1320px] mx-auto">
        
        {/* =========================================================================
            PART 1: MAIN JOURNAL HEADER
            ========================================================================= */}
        <div className="max-w-4xl space-y-4 mb-24 md:mb-32">
          <span className="font-grotesk text-editorial-label tracking-[0.15em] text-brass font-bold uppercase block">
            CHAPTER 07: NOTES FROM BEHIND THE LENS
          </span>
          <h1 className="font-serif text-editorial-title font-normal tracking-tight text-ink text-balance">
            Small observations about memory, people, and time.
          </h1>
        </div>

        {/* =========================================================================
            PART 2: ESSAY 01 (Two Column, rotated tag layout)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center border-b border-linen pb-24 mb-24">
          
          {/* Left: Text Box (Span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <span className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-semibold uppercase">
                {ESSAYS[0].label} — {ESSAYS[0].readingTime}
              </span>
              <h2 className="font-serif text-editorial-subtitle font-normal text-ink">
                {ESSAYS[0].title}
              </h2>
            </div>
            <p className="font-sans text-editorial-body text-ink/75">
              {ESSAYS[0].excerpt}
            </p>
            <div className="pt-2">
              <button
                id="read-essay-1-btn"
                onClick={() => setSelectedEssay(ESSAYS[0])}
                className="group inline-flex items-center space-x-2 font-grotesk text-editorial-label tracking-widest font-bold text-ink hover:text-brass uppercase transition-colors border-b border-ink/30 hover:border-brass pb-1 focus:outline-hidden cursor-pointer"
              >
                <span>READ OBSERVATION</span>
                <span className="text-brass group-hover:translate-x-1 transition-transform">↳</span>
              </button>
            </div>
          </div>

          {/* Right: Large Portrait Image with Rotated Text (Span 7) */}
          <div className="lg:col-span-7 flex justify-center relative pl-0 pr-8 lg:pr-12">
            <div className="w-full max-w-lg aspect-[3/4] overflow-hidden bg-linen border border-linen relative group">
              <img
                src={ESSAYS[0].image}
                alt="High contrast black and white portrait of an elderly lady sitting gracefully next to a window"
                className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.01] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Vertically Aligned Label */}
              <div className="absolute right-[-48px] top-1/2 -translate-y-1/2 rotate-90 origin-center whitespace-nowrap">
                <span className="font-mono text-editorial-label tracking-[0.15em] text-gray-600 font-medium uppercase">
                  {ESSAYS[0].location}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* =========================================================================
            PART 3: CENTERED MONOSPACE QUOTE
            ========================================================================= */}
        <div className="py-24 md:py-32 text-center max-w-3xl mx-auto space-y-4">
          <p className="font-serif text-editorial-subtitle font-light italic text-ink/80">
            "We never remember the entire day. Only moments."
          </p>
        </div>

        {/* =========================================================================
            PART 4: ESSAY 02 (Left Image, Right Text layout)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center border-b border-linen pb-24 mb-24">
          
          {/* Left: Wide image of boat in lake (Span 7) */}
          <div className="lg:col-span-7">
            <div className="w-full aspect-[16/10] overflow-hidden bg-linen border border-linen relative group">
              <img
                src={ESSAYS[1].image}
                alt="A peaceful misty lake featuring a small boat drifting near mountains in morning fog"
                className="w-full h-full object-cover filter brightness-[0.97] group-hover:scale-[1.01] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right: Text Block (Span 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <span className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-semibold uppercase">
                {ESSAYS[1].label} — {ESSAYS[1].readingTime}
              </span>
              <h2 className="font-serif text-editorial-subtitle font-normal text-ink">
                {ESSAYS[1].title}
              </h2>
            </div>
            <p className="font-sans text-editorial-body text-ink/75">
              {ESSAYS[1].excerpt}
            </p>
            <div className="pt-2">
              <button
                id="read-essay-2-btn"
                onClick={() => setSelectedEssay(ESSAYS[1])}
                className="group inline-flex items-center space-x-2 font-grotesk text-editorial-label tracking-widest font-bold text-ink hover:text-brass uppercase transition-colors border-b border-ink/30 hover:border-brass pb-1 focus:outline-hidden cursor-pointer"
              >
                <span>CONTINUE READING</span>
                <span className="text-brass group-hover:translate-x-1 transition-transform">↳</span>
              </button>
            </div>
          </div>

        </div>

        {/* =========================================================================
            PART 5: FIELD NOTES: ABUJA (Bespoke Lined Paper Notebook layout)
            ========================================================================= */}
        <div className="pb-24 border-b border-linen mb-24">
          <div 
            className="w-full border border-[#E6DFD3] bg-[#FAF8F5] p-8 md:p-14 shadow-xs relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 overflow-hidden"
            style={{
              backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 27px, #EAE4D7 27px, #EAE4D7 28px)',
              backgroundSize: '100% 28px',
              lineHeight: '28px'
            }}
          >
            {/* Book crease divider line in the middle on desktop */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-[#E2DACB] shadow-xs" />

            {/* Left Column of Notebook (Span 6) */}
            <div className="md:col-span-6 space-y-6 flex flex-col justify-between min-h-[300px]">
              <div>
                <h3 className="font-serif text-editorial-subtitle font-normal italic text-brass leading-[28px] tracking-tight">
                  Field Notes: Abuja
                </h3>
                
                {/* Notebook line alignment wrapper */}
                <div className="mt-8">
                  <p className="font-sans text-editorial-body text-ink/80 leading-[28px]">
                    The light here is different. It's thick, almost tangible. I spent three hours today just watching how the shadows move across the concrete walls of the market.
                  </p>
                </div>
              </div>

              {/* Bottom sketch block */}
              <div className="space-y-4 pt-4">
                <div className="w-10 h-10 border border-[#D5CDBF] rounded-xs flex items-center justify-center bg-[#FAF8F5]/50">
                  <PenTool size={15} className="text-brass" />
                </div>
                <p className="font-serif text-editorial-caption italic text-[#8F8674]">
                  Note: Buy faster film for the interior shots tomorrow.
                </p>
              </div>
            </div>

            {/* Right Column of Notebook (Span 6) */}
            <div className="md:col-span-6 space-y-8 flex flex-col justify-between min-h-[300px] md:pl-8">
              
              {/* Field Metadata items */}
              <div className="space-y-6 pt-4">
                <div className="border-b border-[#EAE4D7]/60 pb-2">
                  <span className="font-grotesk text-editorial-label tracking-[0.15em] text-[#A69D8B] font-bold block">
                    GPS COORDS
                  </span>
                  <span className="font-mono text-editorial-label text-ink/90 font-medium tracking-wide leading-[28px]">
                    9.0765° N, 7.3986° E
                  </span>
                </div>

                <div className="border-b border-[#EAE4D7]/60 pb-2">
                  <span className="font-grotesk text-editorial-label tracking-[0.15em] text-[#A69D8B] font-bold block">
                    EQUIPMENT
                  </span>
                  <span className="font-mono text-editorial-label text-ink/90 font-medium tracking-wide leading-[28px]">
                    Leica M6, 35mm Summicron, Kodak Portra 400
                  </span>
                </div>
              </div>

              {/* White quote card box */}
              <div className="bg-white border border-[#EAE4D7] p-5 shadow-xs relative mb-4">
                <p className="font-serif text-editorial-caption italic text-ink/80 text-center">
                  "Everything is interesting if you look at it long enough."
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* =========================================================================
            PART 6: ESSAY 03 (Classic layout)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center border-b border-linen pb-24 mb-24">
          
          {/* Left: Square layout table with old prints (Span 5) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md aspect-square overflow-hidden bg-linen border border-linen relative group">
              <img
                src={ESSAYS[2].image}
                alt="Linen book albums, historic papers, and photographic envelopes spread across a vintage tabletop"
                className="w-full h-full object-cover filter brightness-[0.96] group-hover:scale-[1.01] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right: Essay Content (Span 7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1">
              <span className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-semibold uppercase">
                {ESSAYS[2].label} — {ESSAYS[2].readingTime}
              </span>
              <h2 className="font-serif text-editorial-subtitle font-normal text-ink">
                {ESSAYS[2].title}
              </h2>
            </div>
            <p className="font-sans text-editorial-body text-ink/75">
              {ESSAYS[2].excerpt}
            </p>
            <div className="pt-2">
              <button
                id="read-essay-3-btn"
                onClick={() => setSelectedEssay(ESSAYS[2])}
                className="group inline-flex items-center space-x-2 font-grotesk text-editorial-label tracking-widest font-bold text-ink hover:text-brass uppercase transition-colors border-b border-ink/30 hover:border-brass pb-1 focus:outline-hidden cursor-pointer"
              >
                <span>FULL ESSAY</span>
                <span className="text-brass group-hover:translate-x-1 transition-transform">↳</span>
              </button>
            </div>
          </div>

        </div>

        {/* =========================================================================
            PART 7: BOTTOM CALL TO ACTION & GUESTBOOK REGISTRY TRIGGER
            ========================================================================= */}
        <div className="text-center space-y-10 pt-12 max-w-3xl mx-auto">
          <div className="space-y-4">
            <h2 className="font-serif text-editorial-subtitle font-normal text-ink italic">
              Every story begins with a conversation.
            </h2>
            
            <button
              id="begin-yours-btn"
              onClick={handleBeginYoursClick}
              className="group inline-flex items-center space-x-3 font-grotesk text-editorial-label tracking-[0.15em] font-bold text-ink hover:text-brass transition-all duration-300 uppercase cursor-pointer py-3 border-b border-transparent hover:border-brass pb-1 focus:outline-hidden mt-4"
            >
              <span>BEGIN YOURS</span>
              <span className="text-brass group-hover:translate-x-1.5 transition-transform duration-300">➔</span>
            </button>
          </div>
          
          <div className="w-px h-16 bg-linen mx-auto" />

          {/* Elegant Interactive Guestbook Drawer Trigger */}
          <div className="pt-4">
            <button
              id="open-guestbook-drawer-btn"
              onClick={() => setIsRegisterOpen(true)}
              className="group inline-flex items-center space-x-2.5 border border-linen hover:border-ink py-3 px-8 font-grotesk text-editorial-label tracking-widest font-bold uppercase transition-all duration-300 cursor-pointer focus:outline-hidden bg-linen/10"
            >
              <MessageSquare size={13} className="text-gray-400 group-hover:text-brass transition-colors" />
              <span>SIGN VISITOR LOGBOOK ({messages.length})</span>
            </button>
            <p className="font-sans text-editorial-caption text-gray-600 italic mt-3">
              Join collectors and fellow travelers in signing the quiet studio log.
            </p>
          </div>
        </div>

      </div>

      {/* =========================================================================
          DYNAMIC FULL ESSAY MODAL OVERLAY
          ========================================================================= */}
      <AnimatePresence>
        {selectedEssay && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 md:p-6 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4 }}
              className="bg-paper border border-linen w-full max-w-2xl max-h-[85vh] overflow-y-auto relative p-8 md:p-12 space-y-8"
            >
              {/* Close Button */}
              <button
                id="close-essay-modal-btn"
                onClick={() => setSelectedEssay(null)}
                className="absolute top-6 right-6 p-2 hover:text-brass text-gray-400 transition-colors cursor-pointer focus:outline-hidden"
              >
                <X size={18} />
              </button>

              {/* Essay Metadata */}
              <div className="space-y-2 border-b border-linen pb-6">
                <span className="font-grotesk text-editorial-label tracking-[0.15em] text-brass font-bold uppercase block">
                  {selectedEssay.label} — {selectedEssay.readingTime}
                </span>
                <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                  {selectedEssay.title}
                </h3>
              </div>

              {/* Essay Body Text */}
              <div className="space-y-6 font-sans text-editorial-body text-ink/80">
                {selectedEssay.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Signature Line */}
              <div className="pt-8 border-t border-linen flex justify-between items-baseline">
                <span className="font-mono text-editorial-label tracking-widest text-gray-600 uppercase">
                  {selectedEssay.location}
                </span>
                <span className="font-serif text-editorial-lede italic text-brass font-light lowercase">
                  c_oba archive
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          VISITOR REGISTER LOGBOOK SLIDE-OUT DRAWER
          ========================================================================= */}
      <AnimatePresence>
        {isRegisterOpen && (
          <div className="fixed inset-0 bg-black/60 z-50 flex justify-end">
            
            {/* Backdrop Area to click and close */}
            <div className="absolute inset-0 -z-10" onClick={() => setIsRegisterOpen(false)} />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="bg-paper border-l border-linen w-full max-w-lg h-full flex flex-col justify-between overflow-hidden relative"
            >
              
              {/* Drawer Header */}
              <div className="p-8 border-b border-linen flex justify-between items-center bg-linen/10">
                <div className="flex items-center space-x-3">
                  <Compass size={18} className="text-brass" />
                  <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                    Visitor Reflections
                  </h3>
                </div>
                <button
                  id="close-register-drawer-btn"
                  onClick={() => setIsRegisterOpen(false)}
                  className="p-2 hover:text-brass text-gray-400 transition-colors cursor-pointer focus:outline-hidden"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-grow overflow-y-auto p-8 space-y-10">
                
                {/* Lined Form inputs */}
                <form onSubmit={handleSubmitMessage} className="space-y-6 bg-linen/15 border border-linen p-6">
                  <h4 className="font-grotesk text-editorial-label tracking-widest font-bold text-ink uppercase">
                    SIGN THE REGISTER
                  </h4>
                  
                  <div className="space-y-1">
                    <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                      NAME / COCURATOR
                    </label>
                    <input
                      id="log-name-input"
                      type="text"
                      required
                      placeholder="E.G. HARPER CHEN"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                      CITY / BASE
                    </label>
                    <input
                      id="log-city-input"
                      type="text"
                      placeholder="E.G. TOKYO, JAPAN"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                      REFLECTIONS ON THE ARCHIVE
                    </label>
                    <textarea
                      id="log-note-input"
                      required
                      rows={3}
                      placeholder="YOUR THOUGHTS..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-2 outline-hidden resize-none"
                    />
                  </div>

                  <button
                    id="log-submit-btn"
                    type="submit"
                    className="w-full bg-ink text-paper text-editorial-label font-grotesk tracking-widest uppercase font-bold py-3.5 px-6 cursor-pointer hover:bg-brass transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Send size={12} />
                    <span>WRITE TO STUDIO LOG</span>
                  </button>

                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-center font-grotesk text-editorial-label text-brass tracking-widest font-bold uppercase flex items-center justify-center space-x-2 pt-2"
                      >
                        <Sparkles size={11} />
                        <span>REFLECTION LOGGED. THANK YOU.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>

                {/* Log messages scroll area */}
                <div className="space-y-6">
                  <h4 className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-600 uppercase border-b border-linen pb-3">
                    COMMITTED ENTRIES ({messages.length})
                  </h4>
                  <div className="divide-y divide-linen/50">
                    {messages.map((msg) => (
                      <div key={msg.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5 text-left">
                        <div className="flex justify-between items-baseline">
                          <span className="font-grotesk text-editorial-label tracking-wider font-bold text-ink uppercase">
                            {msg.name}
                          </span>
                          <span className="font-grotesk text-editorial-label text-gray-600 font-bold uppercase">
                            {msg.city}
                          </span>
                        </div>
                        <p className="font-sans text-editorial-caption text-ink/80 italic font-light">
                          "{msg.note}"
                        </p>
                        <span className="font-mono text-editorial-label text-gray-600 block pt-1">
                          {new Date(msg.timestamp).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-linen bg-linen/10 text-center">
                <p className="font-grotesk text-editorial-label tracking-widest text-gray-500 uppercase font-semibold">
                  C_OBA ARCHIVAL LOG • VISITOR REGISTER
                </p>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
