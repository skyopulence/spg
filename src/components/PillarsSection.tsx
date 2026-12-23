import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PILLARS, type Pillar } from '../data/ecosystemData';

interface PillarsSectionProps {
  onSelectPillar: (pillar: Pillar) => void;
}

function PillarImage({ src, alt, index }: { src: string; alt: string; index: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0E3B2E] to-[#1D4034] flex items-end p-6 text-white/80">
        <span className="font-mono text-sm tabular-nums">{index}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function PillarsSection({ onSelectPillar }: PillarsSectionProps) {
  return (
    <section id="pillars" className="scroll-mt-20 py-20 md:py-28 bg-[#F6F7F5]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[rgba(17,21,24,0.12)]">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#0E3B2E] mb-3">
              Proposed Umbrella Brand · SKY PROSPERITY GROUP Private Limited
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111518] [text-wrap:balance]">
              Three Independent Brands. One Integrated Architecture.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#4B555C]">
              Rather than operating as disconnected ventures, each brand retains its distinct domain,
              contracts, and expertise while reinforcing the others through shared customer journeys
              and a unified digital gateway.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[rgba(17,21,24,0.11)]">
          {PILLARS.map((pillar, idx) => {
            const isReversed = idx === 1;
            return (
              <article
                key={pillar.id}
                className="group py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                <div
                  className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#E5E8E3] ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <PillarImage src={pillar.image} alt={pillar.imageAlt} index={pillar.index} />
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col justify-between gap-8 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#5B656D]">
                      <span className="font-mono tabular-nums text-[#856638]">{pillar.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pillar.division}</span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(1.85rem,2.8vw,2.55rem)] font-medium leading-[1.12] text-[#111518]">
                      {pillar.name}
                    </h3>

                    <p className="mt-4 text-[15px] md:text-[16px] leading-[1.65] text-[#4B555C] max-w-[60ch]">
                      {pillar.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[rgba(17,21,24,0.09)] pt-5">
                      {pillar.capabilities.map((capability) => (
                        <li
                          key={capability}
                          className="text-[14px] leading-[1.55] text-[#2A3136] flex items-start gap-3"
                        >
                          <span className="font-mono text-[11px] text-[#0E3B2E] mt-1 shrink-0">
                            —
                          </span>
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[rgba(17,21,24,0.09)] flex flex-col gap-4">
                    <p className="text-[12px] leading-[1.55] text-[#667077]">
                      {pillar.verificationNote}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                      <button
                        type="button"
                        onClick={() => onSelectPillar(pillar)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0E3B2E] text-white text-[13px] font-medium rounded-sm hover:bg-[#144D3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B2E]"
                      >
                        View Division Dossier
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={pillar.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111518] border-b border-[rgba(17,21,24,0.3)] hover:border-[#0E3B2E] hover:text-[#0E3B2E] py-1 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Visit {pillar.domain}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
