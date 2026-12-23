import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA, PILLARS } from '../data/ecosystemData';

interface HeroSectionProps {
  onExploreEcosystem: () => void;
  onOpenCoPilot: () => void;
}

export function HeroSection({ onExploreEcosystem, onOpenCoPilot }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative bg-[#0B1915] text-white">
      <div className="relative min-h-[620px] md:min-h-[680px] lg:min-h-[720px] flex flex-col justify-end overflow-hidden">
        {!imageError ? (
          <img
            src={HERO_MEDIA.src}
            alt={HERO_MEDIA.alt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0B1915] via-[#133329] to-[#1D4034]"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1915]/94 via-[#0B1915]/58 to-[#0B1915]/38 md:via-[#0B1915]/48 md:to-[#0B1915]/30"
        />

        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-10 pt-28 pb-12 md:pb-16">
          <div className="max-w-3xl">
            <p className="text-[13px] md:text-[14px] font-medium tracking-[0.02em] text-white/88 mb-4">
              One Ecosystem · Three Pillars · Global Opportunities
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.015em] text-white [text-wrap:balance]">
              The Future of Decentralized Eco-Tourism &amp; Hospitality
            </h1>
            <p className="mt-5 text-[15px] md:text-[17px] leading-[1.6] text-white/88 max-w-2xl">
              RWA · Sovereign Wellness Finance · Global Business Integration. Connecting people,
              planet, technology, and international enterprise under a unified operating vision.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button
                type="button"
                onClick={onExploreEcosystem}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-white text-[#111518] text-[14px] font-medium rounded-sm hover:bg-[#EEF0EC] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore the Ecosystem
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCoPilot}
                className="inline-flex items-center gap-1.5 py-2 text-[14px] font-medium text-white border-b border-white/50 hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Preview SKY Co-Pilot
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 3-Pillar Directory Strip directly below the hero */}
      <div className="relative z-10 bg-[#0B1915] border-t border-white/14">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/12">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="py-6 md:py-7 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-[12px] text-white/65">
                  <span className="font-mono tabular-nums">{pillar.index}</span>
                  <span>{pillar.corridorFocus}</span>
                </div>
                <p className="mt-2 font-display text-[24px] leading-[1.15] text-white">
                  {pillar.name}
                </p>
                <p className="mt-1 text-[13px] leading-[1.5] text-white/75">{pillar.division}</p>
              </div>

              <a
                href={pillar.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-mono text-[#D6C3A1] hover:text-white transition-colors w-fit"
              >
                <span>{pillar.domain}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
