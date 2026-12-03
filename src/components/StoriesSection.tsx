import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Search, Bookmark, Maximize2 } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface Story {
  id: string;
  slug: string;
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
  photoCredit?: { name: string; url: string; alt: string };
}

const INTEGRATED_STORIES: Story[] = [
  {
    id: 'story-001',
    slug: 'the-inhabited-space',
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
    slug: 'homecoming',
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
    slug: 'the-gaze-of-the-elder',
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
    slug: 'shadow-and-structure',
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
    slug: 'the-afternoon-she-became-a-doctor',
    number: '002',
    title: 'The Afternoon She Became a Doctor',
    tagline: 'GRADUATIONS',
    category: 'GRADUATIONS',
    location: 'University of Nigeria',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=1200&q=80',
    photoCredit: {
      name: 'RUT MIIT / Unsplash',
      url: 'https://unsplash.com/photos/hpRGrfOIybc',
      alt: 'Graduates in black robes throw their caps in the air',
    },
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
    slug: 'generations-of-grace',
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
    slug: 'quiet-embraces',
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
    slug: 'brand-authenticity',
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

export const featuredStoryHref = '#/stories/the-afternoon-she-became-a-doctor';

export function findStory(slug?: string) {
  return INTEGRATED_STORIES.find((story) => story.slug === slug);
}

function storyHref(story: Story) {
  return `#/stories/${story.slug}`;
}

function focusStoryHeading(heading: HTMLHeadingElement | null) {
  if (!heading) return;
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}

export default function StoriesSection({ selectedStory }: { selectedStory?: Story }) {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter & Search Logic
  const isFiltered = activeFilter !== 'ALL' || searchQuery.trim() !== '';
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
    <section id="stories-section" className="editorial-page bg-paper text-ink border-b border-linen selection:bg-linen">
      <div className="editorial-container">
        <AnimatePresence mode="wait">
          {!selectedStory ? (
            <motion.div
              key="stories-gallery-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8 lg:space-y-12"
            >
              {/* SECTION HEADER & HERO INFO */}
              <div className="space-y-6 max-w-3xl">
                <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold uppercase block">
                  COLLECTION
                </span>
                <h1 className="font-serif text-editorial-title font-normal tracking-tight text-ink text-balance">
                  Every Story Has a Place.
                </h1>
                <p className="font-sans text-editorial-body text-ink/75 max-w-2xl">
                  Explore a curated collection of moments, each preserved with intention and care. From quiet portraiture to dynamic cityscapes, our archive is a living history.
                </p>
              </div>

              {/* FILTER & SEARCH ROW */}
              <div className="grid gap-3 border-y border-linen bg-linen/35 p-3 lg:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)] lg:items-end">
                {/* Filters */}
                <div role="group" aria-label="Story categories" className="flex flex-wrap gap-1">
                  {FILTER_CATEGORIES.map((cat) => (
                    <Button
                      key={cat}
                      id={'filter-' + cat.toLowerCase()}
                      type="button"
                      variant="editorial-quiet"
                      size="editorial"
                      aria-pressed={activeFilter === cat}
                      onClick={() => setActiveFilter(cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>

                {/* Search Box on the Right */}
                <div className="relative grid gap-1">
                  <label htmlFor="find-story-input" className="font-grotesk text-editorial-label font-semibold">Search stories</label>
                  <input
                    type="search"
                    id="find-story-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find a Story"
                    className="editorial-field pr-9 font-sans text-editorial-body"
                  />
                  <Search size={14} aria-hidden="true" className="pointer-events-none absolute right-3 bottom-4 text-muted-foreground" />
                </div>
              </div>

              {/* ASYMMETRICAL EDITORIAL GALLERY GRID */}
              {isFiltered && (
                <p role="status" className="font-grotesk text-editorial-caption text-muted-foreground">
                  {filteredStories.length} {filteredStories.length === 1 ? 'story' : 'stories'} found
                </p>
              )}
              {filteredStories.length === 0 ? (
                <div className="flex flex-col items-start gap-4 border border-linen bg-ivory p-6">
                  <p className="font-sans text-editorial-body">Try another search or choose a different category.</p>
                  <Button type="button" variant="editorial-outline" size="editorial" onClick={() => {
                    setActiveFilter('ALL');
                    setSearchQuery('');
                    document.getElementById('filter-all')?.focus();
                  }}>
                    Clear filters
                  </Button>
                </div>
              ) : isFiltered ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredStories.map((item) => (
                    <a key={item.slug} href={storyHref(item)} className="group flex flex-col gap-3 border-b border-linen pb-5">
                      <img src={item.image} alt={item.photoCredit?.alt ?? item.title} loading="lazy"
                        className="aspect-[4/3] w-full bg-linen object-cover" referrerPolicy="no-referrer" />
                      <p className="font-grotesk text-editorial-label text-muted-foreground">Memory no. {item.number} · {item.location}</p>
                      <h2 className="font-serif text-editorial-subtitle underline-offset-4 group-hover:underline">{item.title}</h2>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="space-y-12 lg:space-y-20">
                  {/* First Pair of Asymmetrical Cards (Item 1 & 2) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-start">
                    
                    {/* Item 1: Wide Landscape (The Inhabited Space) */}
                    {filteredStories[0] && (
                      <motion.a
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-7 flex flex-col space-y-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                        href={storyHref(filteredStories[0])}
                        aria-label={`Read ${filteredStories[0].title}`}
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
                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-editorial-label tracking-widest font-semibold px-2 py-1 uppercase border border-linen z-10">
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
                          <p className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[0].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[0].tagline}</span>
                          </p>
                          <h3 className="font-serif text-editorial-subtitle font-normal text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[0].title}
                          </h3>
                          <span className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </motion.a>
                    )}

                    {/* Item 2: Vertical portrait styled card (Homecoming) */}
                    {filteredStories[1] && (
                      <motion.a
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="md:col-span-5 md:pt-16 flex flex-col space-y-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                        href={storyHref(filteredStories[1])}
                        aria-label={`Read ${filteredStories[1].title}`}
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-linen border border-linen relative">
                          <img
                            src={filteredStories[1].image}
                            alt={filteredStories[1].title}
                            className="w-full h-full object-cover grayscale-5 group-hover:scale-[1.01] transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          
                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-editorial-label tracking-widest font-semibold px-2 py-1 uppercase border border-linen">
                            PLATE NO. {filteredStories[1].number}
                          </div>
                        </div>

                        {/* Metadata */}
                        <div className="space-y-1">
                          <p className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[1].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[1].tagline}</span>
                          </p>
                          <h3 className="font-serif text-editorial-subtitle font-normal text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[1].title}
                          </h3>
                          <span className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </motion.a>
                    )}

                  </div>

                  {/* CENTERED QUOTE SEPARATOR */}
                  <div className="py-12 border-y border-linen/50 my-16 text-center max-w-3xl mx-auto">
                    <blockquote className="space-y-3">
                      <p className="font-serif text-editorial-subtitle italic font-light tracking-tight text-ink">
                        "Every photograph becomes someone else's history."
                      </p>
                      <cite className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-brass uppercase block mt-2 not-italic">
                        — C_OBA
                      </cite>
                    </blockquote>
                  </div>

                  {/* Second Pair of Asymmetrical Cards (Item 3 & 4) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-start">
                    
                    {/* Item 3: Square/Vertical Magazine Cover look (The Gaze of the Elder) */}
                    {filteredStories[2] && (
                      <motion.a
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-5 flex flex-col space-y-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                        href={storyHref(filteredStories[2])}
                        aria-label={`Read ${filteredStories[2].title}`}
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
                                <p className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-white/80 select-none uppercase">
                                  {filteredStories[2].overlaySubtitle}
                                </p>
                              )}
                            </div>
                            <div className="flex justify-between items-end border-t border-white/20 pt-4 select-none">
                              <span className="font-grotesk text-editorial-label tracking-widest font-semibold uppercase">ABUJA SECTOR</span>
                              <span className="font-serif text-editorial-caption italic">STUDIO SHOT</span>
                            </div>
                          </div>

                          {/* Top-Right Plate */}
                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-editorial-label tracking-widest font-semibold px-2 py-1 uppercase border border-linen z-20">
                            PLATE NO. {filteredStories[2].number}
                          </div>

                          {/* Gradient darkening */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/35 pointer-events-none" />
                        </div>

                        {/* Metadata */}
                        <div className="space-y-1">
                          <p className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[2].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[2].tagline}</span>
                          </p>
                          <h3 className="font-serif text-editorial-subtitle font-normal text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[2].title}
                          </h3>
                          <span className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </motion.a>
                    )}

                    {/* Item 4: Wide horizontal with Overlay "LAGOS JOURNAL" (Shadow & Structure) */}
                    {filteredStories[3] && (
                      <motion.a
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="md:col-span-7 md:pt-12 flex flex-col space-y-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                        href={storyHref(filteredStories[3])}
                        aria-label={`Read ${filteredStories[3].title}`}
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

                          <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-editorial-label tracking-widest font-semibold px-2 py-1 uppercase border border-linen z-20">
                            PLATE NO. {filteredStories[3].number}
                          </div>

                          {/* Gradient screen */}
                          <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                        </div>

                        {/* Metadata */}
                        <div className="space-y-1">
                          <p className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-bold uppercase flex items-center space-x-2">
                            <span>MEMORY NO.{filteredStories[3].number}</span>
                            <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                            <span>{filteredStories[3].tagline}</span>
                          </p>
                          <h3 className="font-serif text-editorial-subtitle font-normal text-ink group-hover:text-brass transition-colors duration-300">
                            {filteredStories[3].title}
                          </h3>
                          <span className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                            <span>READ STORY</span>
                            <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </motion.a>
                    )}

                  </div>

                  {/* Standard Grid layout for any additional filtered items (e.g. 5th, 6th, etc.) */}
                  {filteredStories.length > 4 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 pt-12">
                      {filteredStories.slice(4).map((story, idx) => (
                        <motion.a
                          key={story.id}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className="flex flex-col space-y-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                          href={storyHref(story)}
                          aria-label={`Read ${story.title}`}
                        >
                          <div className="aspect-[3/2] overflow-hidden bg-linen border border-linen relative">
                            <img
                              src={story.image}
                              alt={story.title}
                              className="w-full h-full object-cover grayscale-10 group-hover:scale-[1.01] transition-transform duration-700"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-editorial-label tracking-widest font-semibold px-2 py-1 uppercase border border-linen">
                              PLATE NO. {story.number}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <p className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-bold uppercase flex items-center space-x-2">
                              <span>MEMORY NO.{story.number}</span>
                              <span className="w-6 h-[1px] bg-linen/70 inline-block" />
                              <span>{story.tagline}</span>
                            </p>
                            <h3 className="font-serif text-editorial-subtitle font-normal text-ink group-hover:text-brass transition-colors duration-300">
                              {story.title}
                            </h3>
                            <span className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 hover:text-brass uppercase inline-flex items-center space-x-1 border-b border-linen pb-0.5 group-hover:border-brass transition-all mt-1">
                              <span>READ STORY</span>
                              <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                            </span>
                          </div>
                        </motion.a>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* BOTTOM CENTER CTA PANEL (READY TO DEFINE YOUR OWN LEGACY?) */}
              <div className="flex flex-col items-start gap-4 border-t border-linen pt-8">
                <h3 className="font-serif text-editorial-subtitle font-normal tracking-tight text-ink">
                  Ready to define your own visual legacy?
                </h3>

                <Button asChild variant="editorial-outline" size="editorial">
              <a id="discover-experience-btn" href="#/experience">
                  <span>DISCOVER THE EXPERIENCE</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1.5 transition-transform" />
                </a>
            </Button>
              </div>

            </motion.div>
          ) : (
            <motion.article
              key={selectedStory.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8 md:space-y-12"
            >
              <Button asChild variant="editorial-outline" size="editorial">
              <a
                id="back-to-gallery-btn" href="#/stories"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                All stories
              </a>
              </Button>

              <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 items-start">
                <header className="space-y-3 lg:col-start-8 lg:col-span-5 lg:row-start-1">
                  <p className="font-grotesk text-editorial-label tracking-[0.12em] font-bold text-gray-700 uppercase">
                    Memory no. {selectedStory.number} · {selectedStory.location}
                  </p>
                  <h1
                    ref={focusStoryHeading}
                    tabIndex={-1}
                    className="font-serif text-editorial-title font-normal tracking-tight text-ink text-balance focus:outline-none"
                  >
                    {selectedStory.title}
                  </h1>
                  <p className="font-grotesk text-editorial-label tracking-wide text-gray-600 font-semibold">
                    {selectedStory.photoCredit ? 'Story by' : 'Exposure registered by'} {selectedStory.photographer} · {selectedStory.year}
                  </p>
                </header>

                <figure className="space-y-3 lg:col-start-1 lg:col-span-7 lg:row-start-1 lg:row-span-2">
                  <div className={`overflow-hidden bg-linen border border-linen ${selectedStory.photoCredit ? 'aspect-[3/2]' : 'aspect-[4/5]'}`}>
                    <img
                      src={selectedStory.image}
                      srcSet={`${selectedStory.image.replace('w=1200', 'w=640')} 640w, ${selectedStory.image} 1200w`}
                      sizes="(min-width: 1480px) 720px, (min-width: 1024px) 50vw, (min-width: 768px) calc(100vw - 10rem), calc(100vw - 3rem)"
                      alt={selectedStory.photoCredit?.alt ?? selectedStory.title}
                      className={`w-full h-full ${selectedStory.photoCredit ? 'object-contain' : 'object-cover'}`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <figcaption className="space-y-1 text-gray-700">
                    <p className="max-w-[66ch] font-serif text-editorial-caption italic">“{selectedStory.caption}”</p>
                    {selectedStory.photoCredit && (
                      <p className="font-grotesk text-editorial-label">
                        Illustrative photograph · <a className="underline underline-offset-2" href={selectedStory.photoCredit.url}>{selectedStory.photoCredit.name}</a>
                      </p>
                    )}
                  </figcaption>
                  {selectedStory.photoCredit && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button type="button" variant="outline" size="editorial">
                          <Maximize2 data-icon="inline-start" aria-hidden="true" />
                          View full image
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[calc(100%-2rem)] gap-4 overflow-y-auto p-4 sm:max-w-5xl sm:p-6">
                        <DialogHeader className="pr-11">
                          <DialogTitle className="text-editorial-subtitle font-normal text-balance">{selectedStory.title}</DialogTitle>
                          <DialogDescription className="max-w-[66ch] font-serif text-editorial-caption italic">“{selectedStory.caption}”</DialogDescription>
                        </DialogHeader>
                        <figure className="flex flex-col gap-2">
                          <img
                            src={selectedStory.image}
                            alt={selectedStory.photoCredit.alt}
                            width={1200}
                            height={800}
                            className="mx-auto max-h-[66dvh] w-auto max-w-full object-contain"
                            referrerPolicy="no-referrer"
                          />
                          <figcaption className="font-grotesk text-editorial-label text-muted-foreground">
                            Illustrative photograph · <a className="underline underline-offset-2" href={selectedStory.photoCredit.url}>{selectedStory.photoCredit.name}</a>
                          </figcaption>
                        </figure>
                      </DialogContent>
                    </Dialog>
                  )}
                  {!selectedStory.photoCredit && (
                    <dl className="grid grid-cols-3 gap-3 border border-linen bg-paper/50 p-4 text-xs">
                      <div><dt className="font-semibold text-gray-600">Camera</dt><dd>{selectedStory.camera}</dd></div>
                      <div><dt className="font-semibold text-gray-600">Lens</dt><dd>{selectedStory.lens}</dd></div>
                      <div><dt className="font-semibold text-gray-600">Medium</dt><dd>{selectedStory.filmStock}</dd></div>
                    </dl>
                  )}
                </figure>

                <div className="space-y-7 lg:col-start-8 lg:col-span-5 lg:row-start-2">
                  <div className="space-y-5 max-w-[60ch] font-sans text-editorial-body text-ink/85">
                    {selectedStory.fullStory.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <div className="space-y-4 border border-linen bg-linen/25 p-6">
                    <h2 className="font-grotesk text-editorial-label tracking-widest font-bold text-ink uppercase">
                      {selectedStory.photoCredit ? 'Fine-art editions' : 'Collect this exposure'}
                    </h2>
                    <p className="font-sans text-editorial-caption text-ink/75">
                      {selectedStory.photoCredit
                        ? 'Explore the C_OBA studio print catalogue.'
                        : 'An archival museum-grade silver carbon pigment print of this photo is available as part of our premium print catalogue, hand-numbered and signed by C_OBA.'}
                    </p>
                    <Button asChild size="editorial" className="w-full whitespace-normal text-center">
                      <a id="collect-exposure-btn" href="#/editions">View archival print catalogue</a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
