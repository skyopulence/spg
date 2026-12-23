import { ArrowUpRight } from 'lucide-react';
import { PILLARS } from '../data/ecosystemData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#0B1915] text-white/80 py-14 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5">
            <div className="text-white">
              <BrandLogo variant="light" size="md" />
            </div>
            <p className="mt-3 text-[13px] leading-[1.6] text-white/70 max-w-sm">
              One Ecosystem. Three Pillars. Global Opportunities. Uniting eco-tourism, holistic
              wellness, environmental technology, and cross-border business advisory.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[12px] font-medium text-[#D6C3A1] mb-4">Connected Brands</p>
            <ul className="space-y-2.5 text-[13px]">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <a
                    href={pillar.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/82 hover:text-white transition-colors"
                  >
                    <span>{pillar.name}</span>
                    <span className="text-white/45 font-mono text-[11px]">{pillar.domain}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D6C3A1]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] font-medium text-[#D6C3A1] mb-4">Directory</p>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <a href="#pillars" className="hover:text-white transition-colors">
                  Three Pillars
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="hover:text-white transition-colors">
                  Ecosystem Matrix
                </a>
              </li>
              <li>
                <a href="#marketplace" className="hover:text-white transition-colors">
                  Global Marketplace
                </a>
              </li>
              <li>
                <a href="#copilot" className="hover:text-white transition-colors">
                  SKY Co-Pilot
                </a>
              </li>
              <li>
                <a href="#roadmap" className="hover:text-white transition-colors">
                  Revenue &amp; Roadmap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12px] text-white/55">
          <p>
            Proposed umbrella corporate identity: SKY PROSPERITY GROUP Private Limited (subject to
            formal legal agreements).
          </p>
          <p className="whitespace-nowrap">
            © 2026 SKY PROSPERITY GROUP. Proposed concept site.
          </p>
        </div>
      </div>
    </footer>
  );
}
