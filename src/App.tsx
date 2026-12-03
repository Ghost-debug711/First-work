import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import EditorialLetter from './components/EditorialLetter';
import CoverStorySection from './components/CoverStorySection';
import StoriesSection, { featuredStoryHref, findStory } from './components/StoriesSection';
import ArchiveSection from './components/ArchiveSection';
import JournalSection from './components/JournalSection';
import ExperienceSection from './components/ExperienceSection';
import EditionsSection from './components/EditionsSection';
import BookSection from './components/BookSection';
import { BookOpen, Sparkles, MapPin, Award, Shield, Notebook } from 'lucide-react';

const tabs = ['home', 'stories', 'archive', 'journal', 'experience', 'editions', 'book'];

function readRoute() {
  return window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : 'home';
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [tab, storySlug] = route.split('/');
  const activeTab = tabs.includes(tab) ? tab : 'home';
  const story = activeTab === 'stories' ? findStory(storySlug) : undefined;

  useEffect(() => {
    const onRouteChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onRouteChange);
    return () => window.removeEventListener('hashchange', onRouteChange);
  }, []);

  function setActiveTab(nextTab: string) {
    window.location.hash = nextTab === 'home' ? '' : `/${nextTab}`;
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = story ? `${story.title} · C_OBA` : 'C_OBA · Photography Journal & Fine-Art Editions';
  }, [route, story]);

  return (
    <div className="bg-paper text-ink min-h-screen flex flex-col font-sans selection:bg-linen selection:text-ink">
      
      {/* Header component with transparent/solid transition based on home tab */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCoverOverlay={activeTab === 'home'}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* Home Tab - Exactly replicates the requested screenshot */}
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Cover Hero Screen (Screenshot Part 1) */}
              <Hero storyHref={featuredStoryHref} />

              {/* Centered Quote & Dear Reader Editorial Letter (Screenshot Part 2) */}
              <EditorialLetter />

              {/* Cover Story Section: "The Afternoon She Became a Doctor" (Screenshot Part 3) */}
              <CoverStorySection storyHref={featuredStoryHref} onNavigateToArchive={() => setActiveTab('archive')} />

              {/* Extra curated showcase for a cohesive premium experience */}
              <section id="curated-showcase" className="bg-linen/20 py-24 md:py-32 px-6 md:px-20 border-b border-linen">
                <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                  <div className="space-y-4">
                    <div className="flex justify-center md:justify-start">
                      <Award className="text-brass" size={24} />
                    </div>
                    <h4 className="font-serif text-editorial-subtitle font-normal">Archival Standard</h4>
                    <p className="font-sans text-editorial-caption text-ink/70 font-light">
                      Every print is custom chemically developed using fine mineral carbon pigments on 308gsm Hahnemühle cotton rag. Crafted to endure for over a century.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-center md:justify-start">
                      <BookOpen className="text-brass" size={24} />
                    </div>
                    <h4 className="font-serif text-editorial-subtitle font-normal">Raw Monograph</h4>
                    <p className="font-sans text-editorial-caption text-ink/70 font-light">
                      Our hardcover monograph contains raw field journals, lens exposure logs, and darkroom chemical formulas from the Lagos Island shores.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-center md:justify-start">
                      <MapPin className="text-brass" size={24} />
                    </div>
                    <h4 className="font-serif text-editorial-subtitle font-normal">Lagos Geography</h4>
                    <p className="font-sans text-editorial-caption text-ink/70 font-light">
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <StoriesSection selectedStory={story} />
            </motion.div>
          )}

          {/* Archive Catalogue Tab */}
          {activeTab === 'archive' && (
            <motion.div
              key="archive-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ArchiveSection />
            </motion.div>
          )}

          {/* Philosophy / Journal Tab */}
          {activeTab === 'journal' && (
            <motion.div
              key="journal-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <JournalSection setActiveTab={setActiveTab} />
            </motion.div>
          )}

          {/* The Experience Step-by-Step Tab */}
          {activeTab === 'experience' && (
            <motion.div
              key="experience-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ExperienceSection />
            </motion.div>
          )}

          {/* Editions & Print Shop Tab */}
          {activeTab === 'editions' && (
            <motion.div
              key="editions-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <EditionsSection />
            </motion.div>
          )}

          {/* Reservation / Booking Your Story Tab */}
          {activeTab === 'book' && (
            <motion.div
              key="book-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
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
            <h4 className="font-serif text-editorial-lede font-normal tracking-wide">C_OBA Studio</h4>
            <p className="font-sans text-editorial-caption text-ink/65 font-light max-w-xs">
              A physical and digital archive investigating brutalist coastal architecture, raw light structures, and fine-art cotton prints.
            </p>
          </div>

          {/* Col 2: Studio Locations (Span 4) */}
          <div className="md:col-span-4 space-y-2 text-center">
            <p className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-600 uppercase">
              STUDIO CO-ORDINATES
            </p>
            <p className="font-sans text-editorial-caption text-ink/80 font-light">
              Lagos Island • London, Clerkenwell • Berlin, Mitte
            </p>
            <p className="font-grotesk text-editorial-label tracking-widest font-bold text-brass uppercase pt-1">
              VISITS BY CURATOR APPOINTMENT ONLY
            </p>
          </div>

          {/* Col 3: Copyright and printing statement (Span 4) */}
          <div className="md:col-span-4 space-y-2 text-center md:text-right text-gray-500">
            <p className="font-sans text-editorial-caption font-light">
              All exposures registered with the National Photographic Registry. Hand-printed in Munich, Germany.
            </p>
            <p className="font-grotesk text-editorial-label tracking-widest font-bold uppercase mt-2">
              © {new Date().getFullYear()} C_OBA STUDIO. ALL RIGHTS PRESERVED.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
