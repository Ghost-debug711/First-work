import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

interface HeroProps {
  storyHref: string;
}

export default function Hero({ storyHref }: HeroProps) {
  return (
    <section
      id="cover-hero"
      className="relative flex min-h-[min(46rem,88svh)] w-full flex-col justify-end overflow-hidden bg-ink pt-32 md:min-h-[86svh]"
    >
      {/* Background Image with warm tones */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1920&q=80"
          srcSet="https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=960&q=80 960w, https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1440&q=80 1440w, https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&w=1920&q=80 1920w"
          sizes="(max-width: 600px) 960px, 100vw"
          alt="A living room looking through tall glass doors onto a planted terrace"
          fetchPriority="high"
          className="w-full h-full object-cover object-[58%_50%] md:object-center filter brightness-[0.7] contrast-[1.05] saturate-[0.85]"
          referrerPolicy="no-referrer"
        />
        {/* Soft linear gradient for editorial text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10" />
      </div>

      {/* Hero Content Overlay */}
      <div className="editorial-container relative z-20 pb-9 md:pb-16">
        <div className="max-w-2xl">
          {/* Main Display Heading */}
          <h1
            id="hero-title"



            className="font-serif text-editorial-display font-normal text-white tracking-tight"
          >
            Some Stories Stay.
          </h1>

          {/* Subtitle */}
          <p
            id="hero-subtitle"



            className="font-sans text-editorial-lede text-gray-200 font-normal mt-5 md:mt-7 max-w-[42ch]"
          >
            Every photograph begins long before the shutter.
          </p>
        </div>

        {/* Bottom Metadata & Navigation */}
        <div className="mt-9 border-t pt-5 md:mt-14 md:pt-6 border-white/20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div
            id="hero-metadata"



            className="font-grotesk text-editorial-label tracking-[0.15em] font-semibold text-gray-300 uppercase flex flex-wrap items-center gap-x-3 gap-y-1"
          >
            <span>MEMORY NO. 001</span>
            <span className="text-white/45">|</span>
            <span>LAGOS</span>
            <span className="text-white/45">|</span>
            <span>NIGERIA</span>
            <span className="text-white/45">|</span>
            <span>2026</span>
          </div>

          <Button asChild variant="cover" size="editorial" className="w-full sm:w-fit">
            <a
              id="hero-cta-btn"
              href={storyHref}



            >
              Read the cover story
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
