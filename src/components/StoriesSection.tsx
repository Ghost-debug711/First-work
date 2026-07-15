import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Camera, Film, Compass, Search, Bookmark } from 'lucide-react';

interface Story {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  location: string;
  year: number;
  image: string;
  caption: string;
  overlayLeft?: string;
  overlaySubtitle?: string;
  overlayRight?: string;
  fullStory: string[];
  camera: string;
  lens: string;
  filmStock: string;
  photographer: string;
}

const INTEGRATED_STORIES: Story[] = [
  {
    id: 'story-001',
    number: '001',
    title: 'The Inhabited Space',
    tagline: 'ARCHITECTURAL SILENCE',
    category: 'EDITIONS',
    location: 'Lagos',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    caption: 'The concrete absorbs the damp heat, while the ocean breeze carries a persistent mist.',
    overlayLeft: 'NIGERIA: SOUL & STONE',
    overlayRight: 'LAGOS, 2026',
    fullStory: [
      'This series, shot over three weeks along the Atlantic coast, explores the quiet dialogue between brutalist concrete frames and the soft morning light.',
      'The concrete absorbs the damp heat, while the ocean breeze carries a persistent mist.',
      'When we capture these structures, we aren\'t just filming walls. We are capturing the containers of human experiences. The shadows grow long, the dust hangs suspended in the golden columns of light, and for a brief second, everything is silent.'
    ],
    camera: 'Leica M11-P',
    lens: 'Summilux-M 35mm f/1.4 ASPH',
    filmStock: 'Portra 400 (Pushed 1 Stop)',
    photographer: 'C_OBA'
  },
  {
    id: 'story-004',
    number: '004',
    title: 'Homecoming',
    tagline: 'LAGOS',
    category: 'PORTRAITS',
    location: 'Lagos',
    year: 2025,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    caption: 'The physical silhouette as a canvas for texture. The crease of linen mimicking the fissures in concrete.',
    overlayLeft: '',
    overlayRight: '',
    fullStory: [
      'Linen and concrete share a similar physical honesty. Both are organic, imperfect, and age with grace based on their environment.',
      'In this study, the model stands in front of architectural exposures, the light creating soft, structural geometry.',
      'By stripping away noise, we invite the viewer to run their eyes over the surface, experiencing the photograph through texture.'
    ],
    camera: 'Hasselblad 503CX',
    lens: 'Carl Zeiss Planar 80mm f/2.8 T*',
    filmStock: 'Ilford HP5 Plus',
    photographer: 'C_OBA'
  },
  {
    id: 'story-012',
    number: '012',
    title: 'The Gaze of the Elder',
    tagline: 'ABUJA',
    category: 'PORTRAITS',
    location: 'Abuja',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80',
    caption: 'A single gaze holding the wisdom and silent transition of generations.',
    overlayLeft: 'NIGERIAN LIFE',
    overlaySubtitle: 'ISSUE 24: THE URBAN SOUL',
    overlayRight: '',
    fullStory: [
      'A photographic study in Abuja capturing the deep, expressive gaze of Nigeria\'s elder community.',
      'The lens renders every fine detail, every wrinkle, as a topographic map of a life rich with history and resilience.',
      'In the middle of the rapid metropolitan expansion of Abuja, this gaze remains an unshakeable anchor.'
    ],
    camera: 'Mamiya 7 II',
    lens: 'N 80mm f/4 L',
    filmStock: 'Kodak Tri-X 400',
    photographer: 'C_OBA'
  },
  {
    id: 'story-009',
    number: '009',
    title: 'Shadow & Structure',
    tagline: 'STUDIO EDITIONS',
    category: 'EDITIONS',
    location: 'Lagos Island',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    caption: 'Concrete window frames framing the infinite coastal lagoon.',
    overlayLeft: 'LAGOS JOURNAL',
    overlaySubtitle: 'Volume 01: Ikoyi',
    overlayRight: '',
    fullStory: [
      'An architectural exploration of light penetrations in custom concrete window models.',
      'The relationship between the heavy, static nature of concrete block facades and the dynamic water horizons of the Lagoon.',
      'This study was compiled over a two-month residency at the Ikoyi shore.'
    ],
    camera: 'Leica M11-P',
    lens: 'Summilux-M 35mm f/1.4 ASPH',
    filmStock: 'Digital Monochrome',
    photographer: 'C_OBA'
  },
  {
    id: 'story-002',
    number: '002',
    title: 'The Afternoon She Became a Doctor',
    tagline: 'GRADUATIONS',
    category: 'GRADUATIONS',
    location: 'University of Nigeria',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=1200&q=80',
    caption: 'She arrived almost an hour early. Not because she wanted more photographs. Because she wasn\'t ready for the day to end.',
    overlayLeft: 'THE AFTERNOON SHE BECAME A DOCTOR',
    overlayRight: '',
    fullStory: [
      'After every celebration, there is a quieter moment. The one most people miss. That\'s usually where the story begins.',
      'It is in the adjustment of a cap, the way a father holds his daughter\'s certificate as if it were a fragile heirloom, the heavy silence of realization that a chapter has closed.'
    ],
    camera: 'Leica M11-P',
    lens: 'Summilux-M 35mm f/1.4 ASPH',
    filmStock: 'Portra 400',
    photographer: 'C_OBA'
  },
  {
    id: 'story-007',
    number: '007',
    title: 'Generations of Grace',
    tagline: 'FAMILIES',
    category: 'FAMILIES',
    location: 'Lekki Lagoon',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80',
    caption: 'Laughter echoing across generations, preserved as a physical inheritance.',
    overlayLeft: 'LAGOS FAMILY STUDY',
    overlayRight: '',
    fullStory: [
      'Capturing the quiet, unspoken connections between grandmothers, daughters, and granddaughters.',
      'A study in fabric, skin textures, and the soft warm light of the lagoon shore.'
    ],
    camera: 'Hasselblad 503CX',
    lens: 'Planar 80mm',
    filmStock: 'Portra 160',
    photographer: 'C_OBA'
  },
  {
    id: 'story-008',
    number: '008',
    title: 'Quiet Embraces',
    tagline: 'LOVE',
    category: 'LOVE',
    location: 'Port of Lagos',
    year: 2025,
    image: 'https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?auto=format&fit=crop&w=1200&q=80',
    caption: 'Two souls standing still in a city that never stops moving.',
    overlayLeft: 'PORTRAITS OF UNION',
    overlayRight: '',
    fullStory: [
      'A quiet, tender portrait of connection set against the industrial backdrop of the container terminals.',
      'Soft shadows and warm breeze textures accentuating human vulnerability.'
    ],
    camera: 'Leica M11-P',
    lens: 'Noctilux-M 50mm f/0.95 ASPH',
    filmStock: 'Digital Color',
    photographer: 'C_OBA'
  },
  {
    id: 'story-010',
    number: '010',
    title: 'Brand Authenticity',
    tagline: 'BRANDS',
    category: 'BRANDS',
    location: 'Clerkenwell Studio',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    caption: 'Minimalist brand presentation focused on materiality, texture, and structural simplicity.',
    overlayLeft: 'C_OBA ARCHIVAL SERIES',
    overlayRight: '',
    fullStory: [
      'A design study showcasing clean physical mockups, highlighting paper stock weight, relief embossing, and the rich saturation of ink.'
    ],
    camera: 'Hasselblad 503CX',
    lens: 'Planar 80mm',
    filmStock: 'Delta 100',
    photographer: 'C_OBA'
  }
];

const FILTER_CATEGORIES = ['ALL', 'GRADUATIONS', 'FAMILIES', 'PORTRAITS', 'LOVE', 'BRANDS', 'EDITIONS'];

export default function StoriesSection() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Reset selected story and scroll to top on back
  const handleReturn = () => {
    setSelectedStory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter & Search Logic
  const filteredStories = INTEGRATED_STORIES.filter((story) => {
    const matchesFilter = activeFilter === 'ALL' || story.category.toUpperCase() === activeFilter;
    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.caption.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="stories-section" className="bg-paper text-ink min-h-screen py-32 px-6 md:px-20 border-b border-linen selection:bg-linen">
      <div className="max-w-[1320px] mx-auto">
        <AnimatePresence mode="wait">
          {!selectedStory ? (
            <motion.div
              key="stories-gallery-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-16"
            >
              {/* SECTION HEADER & HERO INFO */}
              <div className="space-y-6 max-w-3xl">
                <span className="font-grotesk text-[10px] tracking-[0.25em] text-gray-400 font-bold uppercase block">
                  COLLECTION
                </span>
                <h1 className="font-serif text-4xl md:text-6xl font-light tracking-tight leading-tight text-ink">
                  Every Story Has a Place.
                </h1>
                <p className="font-sans text-sm md:text-base text-ink/75 font-light leading-relaxed max-w-2xl">
                  Explore a curated collection of moments, each preserved with intention and care. From quiet portraiture to dynamic cityscapes, our archive is a living history.
                </p>
              </div>

              {/* FILTER & SEARCH ROW */}
              <div className="border-b border-linen pb-4 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8">
                {/* Filters */}
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {FILTER_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      id={`filter-${cat.toLowerCase()}`}
                      onClick={() => setActiveFilter(cat)}
                      className={`font-grotesk text-[10px] tracking-[0.2em] font-bold uppercase cursor-pointer py-1 border-b transition-all duration-300 ${
                        activeFilter === cat
                          ? 'border-ink text-ink font-semibold'
                          : 'border-transparent text-gray-400 hover:text-ink'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Search Box on the Right */}
                <div className="relative border-b border-linen/70 focus-within:border-ink pb-1 flex items-center w-full md:w-64 max-w-xs transition-colors">
                  <input
                    type="text"
                    id="find-story-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find a Story"
                    className="bg-transparent font-sans text-xs font-light text-ink placeholder-gray-400 w-full focus:outline-hidden py-1 pr-6"
                  />
                  <Search size={14} className="text-gray-400 absolute right-0" />
                </div>
              </div>

              {/* ASYMMETRICAL EDITORIAL GALLERY GRID */}
              {filteredStories.length === 0 ? (
                <div className="text-center py-24 border border-dashed border-linen bg-linen/5">
                  <p className="font-serif text-lg italic text-gray-400">
                    No exposures found matching "{searchQuery}" in category {activeFilter}.
                  </p>
                </div>
              ) : (
                <div className="space-y-24">
                  {/* First Pair of Asymmetrical Cards (Item 1 & 2) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-start">
                    
                    {/* Item 1: Wide Landscape (The Inhabited Space) */}
                    {filteredStories[0] && (
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-7 flex flex-col space-y-4 group cursor-pointer"
                        onClick={() => setSelectedStory(filteredStories[0])}
                      >
                        {/* Image Container with custom absolute overlay */}
                        <div className="aspect-[16/10] overflow-hidden bg-linen border border-linen relative">
                          <img
                            src={filteredStories[0].image}
                            alt={filteredStories[0].title}
                            className="w-full h-full object-cover grayscale-10 group-hover:scale-[1.01] transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Top-Right Tag */}
                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen z-10">
                            PLATE NO. {filteredStories[0].number}
                          </div>

                          {/* Left overlay text */}
                          {filteredStories[0].overlayLeft && (
                            <div className="absolute bottom-6 left-6 text-white font-serif text-sm md:text-xl tracking-wide select-none drop-shadow-xs z-10 font-light opacity-90">
                              {filteredStories[0].overlayLeft}
                            </div>
                          )}

                          {/* Right vertical overlay text */}
                          {filteredStories[0].overlayRight && (
                            <div className="absolute right-6 top-1/2 -translate-y-1/2 [writing-mode:vertical-lr] font-grotesk text-[9px] tracking-[0.25em] font-bold text-white/70 select-none uppercase z-10">
                              {filteredStories[0].overlayRight}
                            </div>
                          )}

                          {/* Subtle shade vignette */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                        </div>

                        {/* Metadata below */}
                        <div className="space-y-1">
                          <p className="font-grotesk text-[9px] tracking-widest text-gray-400 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[0].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[0].tagline}</span>
                          </p>
                          <h3 className="font-serif text-2xl font-light text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[0].title}
                          </h3>
                          <button className="font-grotesk text-[9px] tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Item 2: Vertical portrait styled card (Homecoming) */}
                    {filteredStories[1] && (
                      <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="md:col-span-5 md:pt-16 flex flex-col space-y-4 group cursor-pointer"
                        onClick={() => setSelectedStory(filteredStories[1])}
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-linen border border-linen relative">
                          <img
                            src={filteredStories[1].image}
                            alt={filteredStories[1].title}
                            className="w-full h-full object-cover grayscale-5 group-hover:scale-[1.01] transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          
                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen">
                            PLATE NO. {filteredStories[1].number}
                          </div>
                        </div>

                        {/* Metadata */}
                        <div className="space-y-1">
                          <p className="font-grotesk text-[9px] tracking-widest text-gray-400 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[1].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[1].tagline}</span>
                          </p>
                          <h3 className="font-serif text-2xl font-light text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[1].title}
                          </h3>
                          <button className="font-grotesk text-[9px] tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </div>

                  {/* CENTERED QUOTE SEPARATOR */}
                  <div className="py-12 border-y border-linen/50 my-16 text-center max-w-3xl mx-auto">
                    <blockquote className="space-y-3">
                      <p className="font-serif text-2xl md:text-[34px] italic font-light tracking-tight text-ink leading-relaxed">
                        "Every photograph becomes someone else's history."
                      </p>
                      <cite className="font-grotesk text-[9px] tracking-[0.25em] font-bold text-brass uppercase block mt-2 not-italic">
                        — C_OBA
                      </cite>
                    </blockquote>
                  </div>

                  {/* Second Pair of Asymmetrical Cards (Item 3 & 4) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-start">
                    
                    {/* Item 3: Square/Vertical Magazine Cover look (The Gaze of the Elder) */}
                    {filteredStories[2] && (
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-5 flex flex-col space-y-4 group cursor-pointer"
                        onClick={() => setSelectedStory(filteredStories[2])}
                      >
                        <div className="aspect-[4/5] overflow-hidden bg-linen border border-linen relative">
                          <img
                            src={filteredStories[2].image}
                            alt={filteredStories[2].title}
                            className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.05] grayscale-[15%] group-hover:scale-[1.01] transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Magazine Cover Styling Overlay */}
                          <div className="absolute inset-0 p-8 flex flex-col justify-between text-white z-10 pointer-events-none">
                            <div className="space-y-0.5 select-none">
                              <h2 className="font-serif text-4xl lg:text-[46px] font-black tracking-tighter leading-none select-none text-white/95">
                                {filteredStories[2].overlayLeft}
                              </h2>
                              {filteredStories[2].overlaySubtitle && (
                                <p className="font-grotesk text-[9px] tracking-[0.2em] font-bold text-white/80 select-none uppercase">
                                  {filteredStories[2].overlaySubtitle}
                                </p>
                              )}
                            </div>
                            <div className="flex justify-between items-end border-t border-white/20 pt-4 select-none">
                              <span className="font-grotesk text-[8px] tracking-widest font-semibold uppercase">ABUJA SECTOR</span>
                              <span className="font-serif text-[10px] italic">STUDIO SHOT</span>
                            </div>
                          </div>

                          {/* Top-Right Plate */}
                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen z-20">
                            PLATE NO. {filteredStories[2].number}
                          </div>

                          {/* Gradient darkening */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/35 pointer-events-none" />
                        </div>

                        {/* Metadata */}
                        <div className="space-y-1">
                          <p className="font-grotesk text-[9px] tracking-widest text-gray-400 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[2].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[2].tagline}</span>
                          </p>
                          <h3 className="font-serif text-2xl font-light text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[2].title}
                          </h3>
                          <button className="font-grotesk text-[9px] tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* Item 4: Wide horizontal with Overlay "LAGOS JOURNAL" (Shadow & Structure) */}
                    {filteredStories[3] && (
                      <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="md:col-span-7 md:pt-12 flex flex-col space-y-4 group cursor-pointer"
                        onClick={() => setSelectedStory(filteredStories[3])}
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-linen border border-linen relative">
                          <img
                            src={filteredStories[3].image}
                            alt={filteredStories[3].title}
                            className="w-full h-full object-cover grayscale-5 filter brightness-[0.75] group-hover:scale-[1.01] transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Overlay Title: Lagos Journal */}
                          <div className="absolute inset-0 flex flex-col justify-center items-center text-white z-10 pointer-events-none text-center">
                            <h4 className="font-serif text-2xl md:text-4xl font-light tracking-[0.1em] uppercase select-none">
                              {filteredStories[3].overlayLeft}
                            </h4>
                            {filteredStories[3].overlaySubtitle && (
                              <p className="font-serif text-xs md:text-sm italic font-light opacity-85 select-none pt-2">
                                {filteredStories[3].overlaySubtitle}
                              </p>
                            )}
                          </div>

                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen z-20">
                            PLATE NO. {filteredStories[3].number}
                          </div>

                          {/* Gradient screen */}
                          <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                        </div>

                        {/* Metadata */}
                        <div className="space-y-1">
                          <p className="font-grotesk text-[9px] tracking-widest text-gray-400 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[3].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[3].tagline}</span>
                          </p>
                          <h3 className="font-serif text-2xl font-light text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[3].title}
                          </h3>
                          <button className="font-grotesk text-[9px] tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </div>

                  {/* Standard Grid layout for any additional filtered items (e.g. 5th, 6th, etc.) */}
                  {filteredStories.length > 4 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 pt-12">
                      {filteredStories.slice(4).map((story, idx) => (
                        <motion.div
                          key={story.id}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className="flex flex-col space-y-4 group cursor-pointer"
                          onClick={() => setSelectedStory(story)}
                        >
                          <div className="aspect-[3/2] overflow-hidden bg-linen border border-linen relative">
                            <img
                              src={story.image}
                              alt={story.title}
                              className="w-full h-full object-cover grayscale-10 group-hover:scale-[1.01] transition-transform duration-700"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen">
                              PLATE NO. {story.number}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <p className="font-grotesk text-[9px] tracking-widest text-gray-400 font-bold uppercase flex items-center space-x-2">
                              <span>MEMORY NO.{story.number}</span>
                              <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                              <span>{story.tagline}</span>
                            </p>
                            <h3 className="font-serif text-2xl font-light text-ink group-hover:text-brass transition-colors duration-300">
                              {story.title}
                            </h3>
                            <button className="font-grotesk text-[9px] tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                              <span>READ STORY</span>
                              <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* BOTTOM CENTER CTA PANEL (READY TO DEFINE YOUR OWN LEGACY?) */}
              <div className="text-center pt-24 pb-12 flex flex-col items-center space-y-8">
                {/* 1px Vertical divider line */}
                <div className="h-20 w-[1px] bg-linen-dark/30 bg-gray-300" />
                
                <h3 className="font-serif text-2xl md:text-[38px] font-light tracking-tight text-ink">
                  Ready to define your own visual legacy?
                </h3>

                <button
                  id="discover-experience-btn"
                  onClick={() => {
                    const expBtn = document.getElementById('nav-experience');
                    if (expBtn) {
                      expBtn.click();
                    } else {
                      const shopBtn = document.getElementById('nav-editions');
                      if (shopBtn) {
                        shopBtn.click();
                      } else {
                        // Fallback navigation
                        const bookBtn = document.getElementById('nav-book');
                        if (bookBtn) bookBtn.click();
                      }
                    }
                  }}
                  className="group inline-flex items-center space-x-3 font-grotesk text-xs tracking-[0.25em] font-bold text-ink hover:text-brass transition-colors uppercase cursor-pointer py-2 border-b border-transparent hover:border-brass pb-1 focus:outline-hidden"
                >
                  <span>DISCOVER THE EXPERIENCE</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

            </motion.div>
          ) : (
            /* IMMERSIVE DETAIL VIEW OF SELECTED STORY */
            <motion.div
              key="stories-gallery-detail"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-16"
            >
              {/* Back button */}
              <button
                id="back-to-gallery-btn"
                onClick={handleReturn}
                className="group flex items-center space-x-3 font-grotesk text-[10px] tracking-[0.2em] font-bold text-ink uppercase cursor-pointer hover:text-brass transition-colors"
              >
                <ArrowLeft size={14} className="transform group-hover:-translate-x-1 transition-transform" />
                <span>RETURN TO PORTFOLIO</span>
              </button>

              {/* Grid Layout of Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
                
                {/* Left Column: Huge main artwork photo (Span 7) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="aspect-[4/5] overflow-hidden bg-linen border border-linen relative">
                    <img
                      src={selectedStory.image}
                      alt={selectedStory.title}
                      className="w-full h-full object-cover filter brightness-[0.98]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-paper/95 text-ink border border-linen p-4 max-w-sm select-none hidden md:block">
                      <p className="font-serif text-xs italic font-light leading-relaxed">
                        "{selectedStory.caption}"
                      </p>
                    </div>
                  </div>
                  
                  {/* Technical camera, optics, and medium details */}
                  <div className="border border-linen p-6 bg-paper/50 grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 text-gray-400">
                        <Camera size={12} />
                        <span className="font-grotesk text-[9px] tracking-widest uppercase font-bold">BODY</span>
                      </div>
                      <p className="font-sans text-xs font-medium text-ink">{selectedStory.camera}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 text-gray-400">
                        <Compass size={12} />
                        <span className="font-grotesk text-[9px] tracking-widest uppercase font-bold">OPTICS</span>
                      </div>
                      <p className="font-sans text-xs font-medium text-ink">{selectedStory.lens}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 text-gray-400">
                        <Film size={12} />
                        <span className="font-grotesk text-[9px] tracking-widest uppercase font-bold">MEDIUM</span>
                      </div>
                      <p className="font-sans text-xs font-medium text-ink">{selectedStory.filmStock}</p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Literary Context & Narratives (Span 5) */}
                <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-grotesk text-xs tracking-widest font-bold text-brass uppercase">
                        MEMORY NO. {selectedStory.number}
                      </span>
                      <span className="h-1.5 w-1.5 bg-brass" />
                      <span className="font-grotesk text-xs tracking-widest font-bold text-gray-400 uppercase">
                        {selectedStory.location}
                      </span>
                    </div>

                    <h1 className="font-serif text-4xl md:text-5xl font-light tracking-tight text-ink leading-tight">
                      {selectedStory.title}
                    </h1>

                    <p className="font-grotesk text-[10px] tracking-widest text-gray-500 font-semibold uppercase pt-2">
                      EXPOSURE REGISTERED BY {selectedStory.photographer} • {selectedStory.year}
                    </p>
                  </div>

                  <hr className="border-linen" />

                  {/* Backstory paragraphs */}
                  <div className="space-y-6 font-sans text-sm md:text-base text-ink/85 font-light leading-relaxed tracking-wide">
                    {selectedStory.fullStory.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {/* Purchase/Collect callout block */}
                  <div className="border border-linen p-6 bg-linen/25 space-y-4">
                    <p className="font-grotesk text-[10px] tracking-widest font-bold text-ink uppercase">
                      COLLECT THIS EXPOSURE
                    </p>
                    <p className="font-sans text-xs text-ink/70 leading-relaxed">
                      An archival museum-grade silver carbon pigment print of this photo is available as part of our premium print catalogue, hand-numbered and signed by C_OBA.
                    </p>
                    <button
                      id="collect-exposure-btn"
                      onClick={() => {
                        const storeBtn = document.getElementById('nav-editions');
                        if (storeBtn) storeBtn.click();
                      }}
                      className="inline-block text-center bg-ink text-paper text-xs font-grotesk tracking-widest uppercase font-bold py-3.5 px-6 w-full cursor-pointer hover:bg-brass hover:text-paper transition-all duration-300"
                    >
                      VIEW ARCHIVAL PRINT CATALOGUE
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
