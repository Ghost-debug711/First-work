import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  storyHref: string;
}

export default function Hero({ storyHref }: HeroProps) {
  return (
    <section
      id="cover-hero"
      className="relative h-screen w-full bg-[#111111] overflow-hidden flex flex-col justify-end"
    >
      {/* Background Image with warm tones */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1920&q=80"
          srcSet="https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=960&q=80 960w, https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1440&q=80 1440w, https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1920&q=80 1920w"
          sizes="(max-width: 600px) 960px, 100vw"
          alt="A living room looking through tall glass doors onto a planted terrace"
          fetchPriority="high"
          className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.05] saturate-[0.85]"
          referrerPolicy="no-referrer"
        />
        {/* Soft linear gradient for editorial text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-20 max-w-[1320px] mx-auto w-full px-6 md:px-20 pb-16 md:pb-24 select-none">
        <div className="max-w-2xl">
          {/* Main Display Heading */}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-serif text-5xl md:text-[80px] font-light text-white tracking-tight leading-[1.1] md:leading-[90px]"
          >
            Some Stories Stay.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            id="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-sans text-base md:text-lg text-gray-300 font-light mt-6 md:mt-8 tracking-wide leading-relaxed"
          >
            Every photograph begins long before the shutter.
          </motion.p>
        </div>

        {/* Bottom Metadata & Navigation */}
        <div className="mt-16 md:mt-24 pt-8 border-t border-white/20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <motion.div
            id="hero-metadata"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="font-grotesk text-[10px] md:text-xs tracking-[0.25em] font-semibold text-gray-400 uppercase flex items-center space-x-3"
          >
            <span>MEMORY NO. 001</span>
            <span className="text-white/45">|</span>
            <span>LAGOS</span>
            <span className="text-white/45">|</span>
            <span>NIGERIA</span>
            <span className="text-white/45">|</span>
            <span>2026</span>
          </motion.div>

          <motion.a
            id="hero-cta-btn"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            href={storyHref}
            className="group flex min-h-11 w-fit items-center space-x-3 font-grotesk text-xs md:text-sm tracking-[0.2em] font-bold text-white uppercase hover:text-brass transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span>READ THE COVER STORY</span>
            <ArrowRight
              size={14}
              className="transform group-hover:translate-x-1.5 transition-transform duration-300 text-white group-hover:text-brass"
            />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
