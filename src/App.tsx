import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import EditorialLetter from './components/EditorialLetter';
import CoverStorySection from './components/CoverStorySection';
import StoriesSection from './components/StoriesSection';
import ArchiveSection from './components/ArchiveSection';
import JournalSection from './components/JournalSection';
import ExperienceSection from './components/ExperienceSection';
import EditionsSection from './components/EditionsSection';
import BookSection from './components/BookSection';
import { BookOpen, Sparkles, MapPin, Award, Shield, Notebook } from 'lucide-react';

const sections = ['home', 'stories', 'archive', 'journal', 'experience', 'editions', 'book'];

function sectionFromUrl() {
  const section = window.location.hash.slice(1);
  return sections.includes(section) ? section : 'home';
}

export default function App() {
  const [activeTab, setSection] = useState(sectionFromUrl);
  const previousSection = useRef(activeTab);
  const mainRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const syncSection = () => setSection(sectionFromUrl());
    window.addEventListener('hashchange', syncSection);
    window.addEventListener('popstate', syncSection);
    return () => {
      window.removeEventListener('hashchange', syncSection);
      window.removeEventListener('popstate', syncSection);
    };
  }, []);

  useEffect(() => {
    if (previousSection.current === activeTab) return;
    previousSection.current = activeTab;
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
  }, [activeTab]);

  function setActiveTab(tab: string) {
    if (!sections.includes(tab) || tab === activeTab) return;
    window.history.pushState(null, '', '#' + tab);
    setSection(tab);
  }

  return (
    <div className="bg-paper text-ink min-h-screen flex flex-col font-sans selection:bg-linen selection:text-ink">
      
      {/* Header component with transparent/solid transition based on home tab */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCoverOverlay={activeTab === 'home'}
      />

      {/* Main Content Area */}
      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* Home Tab - Exactly replicates the requested screenshot */}
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              {/* Cover Hero Screen (Screenshot Part 1) */}
              <Hero onBeginReading={() => setActiveTab('stories')} />

              {/* Centered Quote & Dear Reader Editorial Letter (Screenshot Part 2) */}
              <EditorialLetter />

              {/* Cover Story Section: "The Afternoon She Became a Doctor" (Screenshot Part 3) */}
              <CoverStorySection onNavigateToArchive={() => setActiveTab('archive')} />

              {/* Extra curated showcase for a cohesive premium experience */}
              <section id="curated-showcase" className="bg-linen/20 py-24 md:py-32 px-6 md:px-20 border-b border-linen">
                <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                  <div className="space-y-4">
                    <div className="flex justify-center md:justify-start">
                      <Award className="text-brass" size={24} />
                    </div>
                    <h4 className="font-serif text-xl font-light">Archival Standard</h4>
                    <p className="font-sans text-xs text-ink/70 leading-relaxed font-light">
                      Every print is custom chemically developed using fine mineral carbon pigments on 308gsm Hahnemühle cotton rag. Crafted to endure for over a century.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-center md:justify-start">
                      <BookOpen className="text-brass" size={24} />
                    </div>
                    <h4 className="font-serif text-xl font-light">Raw Monograph</h4>
                    <p className="font-sans text-xs text-ink/70 leading-relaxed font-light">
                      Our hardcover monograph contains raw field journals, lens exposure logs, and darkroom chemical formulas from the Lagos Island shores.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-center md:justify-start">
                      <MapPin className="text-brass" size={24} />
                    </div>
                    <h4 className="font-serif text-xl font-light">Lagos Geography</h4>
                    <p className="font-sans text-xs text-ink/70 leading-relaxed font-light">
                      Investigating the warm-mist atmosphere and structural brutalism of Nigeria's coastal ports. A study of light, weight, and climate.
                    </p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* Stories (Journal Gallery) Tab */}
          {activeTab === 'stories' && (
            <motion.div
              key="stories-tab"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
            >
              <StoriesSection />
            </motion.div>
          )}

          {/* Archive Catalogue Tab */}
          {activeTab === 'archive' && (
            <motion.div
              key="archive-tab"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
            >
              <ArchiveSection />
            </motion.div>
          )}

          {/* Philosophy / Journal Tab */}
          {activeTab === 'journal' && (
            <motion.div
              key="journal-tab"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
            >
              <JournalSection setActiveTab={setActiveTab} />
            </motion.div>
          )}

          {/* The Experience Step-by-Step Tab */}
          {activeTab === 'experience' && (
            <motion.div
              key="experience-tab"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
            >
              <ExperienceSection />
            </motion.div>
          )}

          {/* Editions & Print Shop Tab */}
          {activeTab === 'editions' && (
            <motion.div
              key="editions-tab"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
            >
              <EditionsSection />
            </motion.div>
          )}

          {/* Reservation / Booking Your Story Tab */}
          {activeTab === 'book' && (
            <motion.div
              key="book-tab"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: reduceMotion ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
            >
              <BookSection />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Minimalistic, clean paper-and-ink footer */}
      <footer id="main-footer" className="bg-paper text-ink border-t border-linen py-16 px-6 md:px-20">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Col 1: Brand Info (Span 4) */}
          <div className="md:col-span-4 space-y-4 text-center md:text-left">
            <h4 className="font-serif text-xl font-light tracking-wide">C_OBA Studio</h4>
            <p className="font-sans text-xs text-ink/65 font-light leading-relaxed max-w-xs">
              A physical and digital archive investigating brutalist coastal architecture, raw light structures, and fine-art cotton prints.
            </p>
          </div>

          {/* Col 2: Studio Locations (Span 4) */}
          <div className="md:col-span-4 space-y-2 text-center">
            <p className="font-grotesk text-[9px] tracking-widest font-bold text-gray-400 uppercase">
              STUDIO CO-ORDINATES
            </p>
            <p className="font-sans text-xs text-ink/80 font-light">
              Lagos Island • London, Clerkenwell • Berlin, Mitte
            </p>
            <p className="font-grotesk text-[9px] tracking-widest font-bold text-brass uppercase pt-1">
              VISITS BY CURATOR APPOINTMENT ONLY
            </p>
          </div>

          {/* Col 3: Copyright and printing statement (Span 4) */}
          <div className="md:col-span-4 space-y-2 text-center md:text-right text-gray-500">
            <p className="font-sans text-[11px] font-light leading-relaxed">
              All exposures registered with the National Photographic Registry. Hand-printed in Munich, Germany.
            </p>
            <p className="font-grotesk text-[9px] tracking-widest font-bold uppercase mt-2">
              © {new Date().getFullYear()} C_OBA STUDIO. ALL RIGHTS PRESERVED.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
