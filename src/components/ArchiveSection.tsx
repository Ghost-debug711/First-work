import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MEMORIES_DATA } from '../data';
import { Search, SlidersHorizontal, ArrowUpDown, ChevronDown, ChevronUp, FileCode2 } from 'lucide-react';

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
    <section id="archive-section" className="bg-paper text-ink min-h-screen py-32 px-6 md:px-20 border-b border-linen">
      <div className="max-w-[1320px] mx-auto">
        {/* Header Block */}
        <div className="border-b border-linen pb-8 mb-12">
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

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center mb-10 pb-6 border-b border-linen">
          
          {/* Search Input (Bottom-bordered) */}
          <div className="md:col-span-5 relative">
            <Search size={16} className="absolute left-0 bottom-2 text-gray-400" />
            <input
              id="archive-search-input"
              type="text"
              placeholder="Search the catalogue"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-b border-linen focus:border-ink font-grotesk text-editorial-body tracking-wider py-2 pl-7 uppercase outline-hidden transition-colors"
            />
          </div>

          {/* Camera Filter Selection */}
          <div className="md:col-span-4 flex items-center space-x-2">
            <SlidersHorizontal size={14} className="text-gray-400" />
            <span className="font-grotesk text-editorial-label tracking-widest text-gray-500 uppercase font-bold">DEVICE:</span>
            <select
              id="camera-filter-select"
              value={cameraFilter}
              onChange={(e) => setCameraFilter(e.target.value)}
              className="bg-transparent border-b border-linen focus:border-ink font-grotesk text-editorial-body tracking-wider py-1.5 uppercase outline-hidden transition-colors cursor-pointer w-full min-w-0"
            >
              {cameras.map((cam) => (
                <option key={cam} value={cam} className="bg-paper text-ink">
                  {cam === 'all' ? 'ALL SYSTEMS' : cam}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Toggles */}
          <div className="md:col-span-3 flex justify-end">
            <button
              id="archive-sort-btn"
              onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
              className="group flex items-center space-x-2 font-grotesk text-editorial-label tracking-widest uppercase py-1.5 px-3 border border-linen hover:border-ink transition-colors cursor-pointer focus:outline-hidden"
            >
              <ArrowUpDown size={12} className="text-gray-400 group-hover:text-ink transition-colors" />
              <span>YEAR: {sortOrder === 'desc' ? 'NEWEST FIRST' : 'OLDEST FIRST'}</span>
            </button>
          </div>

        </div>

        {/* Index Table List (Zero-Elevation, Paper and Ink lines) */}
        <div id="archive-table" className="border border-linen bg-paper">
          
          {/* Table Header (Desktop Only) */}
          <div className="hidden md:grid grid-cols-12 gap-4 bg-linen/30 border-b border-linen px-8 py-4 font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-500 uppercase">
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
                  <div
                    id={`archive-row-${m.number}`}
                    onClick={() => handleToggleRow(m.id)}
                    className="grid grid-cols-2 md:grid-cols-12 gap-4 px-6 md:px-8 py-5 items-center cursor-pointer hover:bg-linen/15 transition-colors duration-300"
                  >
                    {/* Plate No */}
                    <div className="col-span-1 md:col-span-2 flex items-center space-x-2">
                      <span className="font-grotesk text-editorial-label font-bold text-brass">
                        #{m.number}
                      </span>
                      <span className="text-editorial-label font-grotesk text-gray-600 font-bold uppercase hidden md:inline">
                        / C_OBA
                      </span>
                    </div>

                    {/* Title */}
                    <div className="col-span-1 md:col-span-3">
                      <h4 className="font-serif text-editorial-lede font-normal text-ink group-hover:text-brass transition-colors">
                        {m.title}
                      </h4>
                    </div>

                    {/* Location */}
                    <div className="col-span-1 md:col-span-2 font-sans text-editorial-caption font-light text-ink/80">
                      {m.location}
                    </div>

                    {/* Year */}
                    <div className="col-span-1 md:col-span-1 font-grotesk text-editorial-label font-semibold text-gray-500">
                      {m.year}
                    </div>

                    {/* Optics & System */}
                    <div className="col-span-1 md:col-span-3 font-sans text-editorial-caption font-light text-ink/70">
                      <span className="font-semibold">{m.camera.split(' ')[0]}</span> • {m.filmStock || 'Digital'}
                    </div>

                    {/* Expand Trigger Icon */}
                    <div className="col-span-1 md:col-span-1 flex justify-end">
                      {expandedId === m.id ? (
                        <ChevronUp size={16} className="text-brass" />
                      ) : (
                        <ChevronDown size={16} className="text-gray-400 group-hover:text-ink transition-colors" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Technical Detail Box */}
                  <AnimatePresence>
                    {expandedId === m.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden bg-linen/20"
                      >
                        <div className="px-6 md:px-8 pb-8 pt-2 border-t border-linen grid grid-cols-1 lg:grid-cols-12 gap-8">
                          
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
                          <div className="col-span-1 lg:col-span-3 border-l border-linen lg:pl-6 space-y-3">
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
                  No registered exposures found matching query.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
