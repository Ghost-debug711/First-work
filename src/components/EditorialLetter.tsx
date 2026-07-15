import React from 'react';
import { motion } from 'motion/react';

export default function EditorialLetter() {
  return (
    <section
      id="editorial-letter"
      className="bg-paper text-ink py-24 md:py-36 px-6 md:px-20 border-b border-linen"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Large Centered Quote Spread */}
        <div className="text-center max-w-4xl mx-auto mb-24 md:mb-36">
          <motion.p
            id="editorial-quote"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl md:text-[44px] italic font-light tracking-tight text-ink leading-relaxed"
          >
            "The photographs we return to are rarely the perfect ones."
          </motion.p>
        </div>

        {/* Two Column Layout (Golden Ratio Composition) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Vertical Photograph (Span 5) */}
          <motion.div
            id="editorial-portrait-wrapper"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2 }}
            className="lg:col-span-5 flex flex-col space-y-4"
          >
            <div className="aspect-[3/4] overflow-hidden bg-linen border border-linen relative group">
              <img
                src="https://images.unsplash.com/photo-1611042553975-08733608b2db?auto=format&fit=crop&w=1200&q=80"
                alt="Portrait of artist looking at concrete galleries in Lagos"
                className="w-full h-full object-cover grayscale-20 transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 right-4 bg-paper/90 text-ink font-grotesk text-[8px] tracking-widest font-semibold px-2 py-1 uppercase border border-linen select-none">
                M.001
              </span>
            </div>
            
            {/* Minimalist Caption beneath the Image */}
            <p
              id="editorial-portrait-caption"
              className="font-grotesk text-[10px] tracking-[0.2em] text-gray-500 font-semibold uppercase mt-2"
            >
              MEMORY NO.001 / LAGOS / NIGERIA / SINCE 2024
            </p>
          </motion.div>

          {/* Right Column: Text & Editorial Letter (Span 7) */}
          <motion.div
            id="editorial-letter-text"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-8 lg:pl-8"
          >
            <h2
              id="editorial-letter-heading"
              className="font-serif text-3xl md:text-[40px] font-light tracking-tight leading-tight"
            >
              Dear Reader,
            </h2>

            <div className="space-y-6 font-sans text-base md:text-[17px] text-ink/80 font-light leading-[1.8] tracking-wide">
              <p>
                Photography has never been about perfect photographs. It has
                always been about remembering how something felt.
              </p>
              <p>
                Every story I photograph becomes part of someone else's
                history. That responsibility never becomes ordinary. When the camera focuses,
                the boundaries of space and memory dissolve.
              </p>
              <p>
                This digital and physical print catalog is an open invitation to join me in these moments of silence. To see the warm shadows, touch the heavy paper, and carry a piece of Lagos coastline with you wherever you reside.
              </p>
            </div>

            {/* Signature */}
            <div className="pt-4 flex flex-col space-y-1">
              <p className="font-serif text-xl italic font-light tracking-wide text-brass">
                — C_OBA
              </p>
              <p className="font-grotesk text-[9px] tracking-[0.15em] text-gray-400 font-bold uppercase">
                Studio Lead, Lagos
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
