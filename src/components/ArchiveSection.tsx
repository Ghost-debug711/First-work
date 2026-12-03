import React, { useState } from 'react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { MEMORIES_DATA } from '../data';
import { Search, ArrowUpDown, ChevronDown, ChevronUp, FileCode2 } from 'lucide-react';

export default function ArchiveSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [cameraFilter, setCameraFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const cameras = ['all', ...Array.from(new Set(MEMORIES_DATA.map((m) => m.camera.split(' ')[0])))];

  const handleToggleRow = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const processedMemories = MEMORIES_DATA
    .filter((m) => {
      const matchSearch =
        m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCamera =
        cameraFilter === 'all' || m.camera.toLowerCase().includes(cameraFilter.toLowerCase());
      return matchSearch && matchCamera;
    })
    .sort((a, b) => {
      return sortOrder === 'desc' ? b.year - a.year : a.year - b.year;
    });

  return (
    <section id="archive-section" className="editorial-page bg-paper text-ink border-b border-linen">
      <div className="editorial-container">
        {/* Header Block */}
        <div className="border-b border-linen pb-6 mb-6 lg:mb-8">
          <p className="font-grotesk text-editorial-label tracking-[0.15em] text-brass font-bold uppercase mb-3">
            CATALOGUE RAISONNÉ
          </p>
          <h1 className="font-serif text-editorial-title font-normal tracking-tight text-ink text-balance">
            The Studio Archives
          </h1>
          <p className="font-sans text-editorial-body text-ink/70 mt-2 max-w-xl">
            A precise, systematic index of every photographic plate, film exposure, and digital file preserved in the C_OBA physical vaults.
          </p>
        </div>

        <div className="mb-6 grid gap-4 border border-linen bg-linen/35 p-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] lg:items-end">
          <div className="relative grid gap-1">
            <label htmlFor="archive-search-input" className="font-grotesk text-editorial-label font-semibold">Search by title or location</label>
            <input id="archive-search-input" type="search" placeholder="Search the catalogue" value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} className="editorial-field pr-9 text-editorial-body" />
            <Search size={16} aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3.5 text-muted-foreground" />
          </div>
          <div className="grid gap-1">
            <label htmlFor="camera-filter-select" className="font-grotesk text-editorial-label font-semibold">Camera system</label>
            <select id="camera-filter-select" value={cameraFilter} onChange={(e) => setCameraFilter(e.target.value)}
              className="editorial-field text-editorial-body">
              {cameras.map((cam) => <option key={cam} value={cam}>{cam === 'all' ? 'All systems' : cam}</option>)}
            </select>
          </div>
          <Button id="archive-sort-btn" type="button" variant="editorial-outline" size="editorial"
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')} className="justify-self-start">
            <ArrowUpDown aria-hidden="true" />
            {sortOrder === 'desc' ? 'Newest first' : 'Oldest first'}
          </Button>
        </div>
        <p role="status" className="mb-3 font-grotesk text-editorial-caption text-muted-foreground">
          {processedMemories.length} {processedMemories.length === 1 ? 'plate' : 'plates'}
        </p>

        {/* Index Table List (Zero-Elevation, Paper and Ink lines) */}
        <div id="archive-table" className="border border-linen bg-paper">
          
          {/* Table Header (Desktop Only) */}
          <div className="hidden md:grid grid-cols-12 gap-4 bg-linen/30 border-b border-linen px-6 py-4 font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-500 uppercase">
            <div className="col-span-2">PLATE NO.</div>
            <div className="col-span-3">TITLE / NOMENCLATURE</div>
            <div className="col-span-2">LOCATION</div>
            <div className="col-span-1">CHRONO</div>
            <div className="col-span-3">OPTICS & SYSTEM</div>
            <div className="col-span-1 text-right">DETAILS</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-linen">
            {processedMemories.length > 0 ? (
              processedMemories.map((m) => (
                <div key={m.id} className="group">
                  
                  {/* Primary Row Grid */}
                  <button
                    type="button"
                    aria-expanded={expandedId === m.id}
                    aria-controls={expandedId === m.id ? "archive-details-" + m.id : undefined}
                    id={`archive-row-${m.number}`}
                    onClick={() => handleToggleRow(m.id)}
                    className="grid w-full grid-cols-[1fr_auto] gap-x-4 gap-y-2 px-4 py-4 text-left focus-visible:-outline-offset-2 md:grid-cols-12 md:px-6 items-center cursor-pointer hover:bg-linen/15 transition-colors duration-300"
                  >
                    {/* Plate No */}
                    <span className="col-span-1 md:col-span-2 flex items-center space-x-2">
                      <span className="font-grotesk text-editorial-label font-bold text-brass">
                        #{m.number}
                      </span>
                      <span className="text-editorial-label font-grotesk text-gray-600 font-bold uppercase hidden md:inline">
                        / C_OBA
                      </span>
                    </span>

                    {/* Title */}
                    <span className="col-start-1 row-start-1 md:col-span-3 md:col-start-auto md:row-start-auto">
                      <span className="font-serif text-editorial-lede font-normal text-ink group-hover:text-brass transition-colors">
                        {m.title}
                      </span>
                    </span>

                    {/* Location */}
                    <span className="col-span-1 md:col-span-2 font-sans text-editorial-caption font-light text-ink/80">
                      {m.location}
                    </span>

                    {/* Year */}
                    <span className="col-span-1 md:col-span-1 font-grotesk text-editorial-label font-semibold text-gray-500">
                      {m.year}
                    </span>

                    {/* Optics & System */}
                    <span className="col-span-1 md:col-span-3 font-sans text-editorial-caption font-light text-ink/70">
                      <span className="font-semibold">{m.camera.split(' ')[0]}</span> • {m.filmStock || 'Digital'}
                    </span>

                    {/* Expand Trigger Icon */}
                    <span className="col-start-2 row-start-1 md:col-span-1 md:col-start-auto md:row-start-auto flex justify-end">
                      {expandedId === m.id ? (
                        <ChevronUp size={16} aria-hidden="true" className="text-brass" />
                      ) : (
                        <ChevronDown size={16} aria-hidden="true" className="text-gray-600 group-hover:text-ink transition-colors" />
                      )}
                    </span>
                  </button>

                  {/* Expanded Technical Detail Box */}
                  <AnimatePresence>
                    {expandedId === m.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        id={"archive-details-" + m.id}
                        className="overflow-hidden bg-linen/20"
                      >
                        <div className="px-4 md:px-6 py-6 border-t border-linen grid grid-cols-1 lg:grid-cols-12 gap-8">
                          
                          {/* Miniature Crop */}
                          <div className="col-span-1 lg:col-span-3 aspect-[4/3] bg-linen overflow-hidden border border-linen">
                            <img
                              src={m.image}
                              alt={m.title}
                              className="w-full h-full object-cover grayscale"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Descriptive Technical Notes */}
                          <div className="col-span-1 lg:col-span-6 space-y-4">
                            <h5 className="font-grotesk text-editorial-label tracking-widest text-brass font-bold uppercase">
                              METADATA EXPANSION SHEETS
                            </h5>
                            <p className="font-serif text-editorial-caption italic font-light text-ink/90">
                              "{m.caption}"
                            </p>
                            <p className="font-sans text-editorial-body text-ink/70">
                              {m.fullStory[0]}
                            </p>
                          </div>

                          {/* Specifications Sheet */}
                          <div className="col-span-1 lg:col-span-3 border-t border-linen pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 space-y-3">
                            <h5 className="font-grotesk text-editorial-label tracking-widest text-gray-600 font-bold uppercase">
                              PLATE SPECS
                            </h5>
                            <div className="space-y-1 text-editorial-caption font-sans text-ink/80">
                              <p><strong className="font-grotesk text-editorial-label text-gray-500 uppercase tracking-wider block">CAMERA BODY:</strong> {m.camera}</p>
                              <p><strong className="font-grotesk text-editorial-label text-gray-500 uppercase tracking-wider block">OPTICAL GLASS:</strong> {m.lens}</p>
                              <p><strong className="font-grotesk text-editorial-label text-gray-500 uppercase tracking-wider block">MEDIA / CHEMISTRY:</strong> {m.filmStock || 'Digital Mono'}</p>
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              ))
            ) : (
              <div className="p-12 text-center">
                <FileCode2 className="mx-auto text-linen mb-3" size={32} />
                <p className="font-grotesk text-editorial-label tracking-wider text-gray-500 uppercase">
                  No plates match those filters.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
