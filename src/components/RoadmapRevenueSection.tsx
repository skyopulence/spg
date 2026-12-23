import { useState } from 'react';
import { REVENUE_STREAMS, ROADMAP_PHASES } from '../data/ecosystemData';

export function RoadmapRevenueSection() {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const activePhase = ROADMAP_PHASES[activePhaseIndex] ?? ROADMAP_PHASES[0];

  return (
    <section
      id="roadmap"
      className="scroll-mt-20 py-20 md:py-28 bg-white border-b border-[rgba(17,21,24,0.09)]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 space-y-24">
        {/* Revenue Model */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[rgba(17,21,24,0.12)]">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#0E3B2E] mb-3">
                Sustainable Business Revenue Model
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111518] [text-wrap:balance]">
                Distinct Revenue Lines. Separate Financial Governance.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[14px] leading-[1.65] text-[#4B555C]">
                Financial records and contracts remain separate for each service line. Any
                regulated financial or real-world asset offering undergoes independent legal and
                compliance review before launch.
              </p>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[rgba(17,21,24,0.16)] text-[12px] font-medium text-[#5B656D]">
                  <th className="py-3.5 pr-6">Division</th>
                  <th className="py-3.5 pr-6">Primary Revenue Sources</th>
                  <th className="py-3.5 pr-6">Contract Structure</th>
                  <th className="py-3.5 text-right">Cadence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(17,21,24,0.09)]">
                {REVENUE_STREAMS.map((row) => (
                  <tr key={row.id} className="align-top hover:bg-[#F6F7F5] transition-colors">
                    <td className="py-5 pr-6 text-[14px] font-semibold text-[#111518] whitespace-nowrap">
                      {row.division}
                    </td>
                    <td className="py-5 pr-6 text-[14px] leading-[1.55] text-[#4B555C] max-w-sm">
                      {row.sources}
                    </td>
                    <td className="py-5 pr-6 text-[13px] leading-[1.55] text-[#5B656D]">
                      {row.contractStructure}
                    </td>
                    <td className="py-5 text-[13px] font-mono tabular-nums text-[#0E3B2E] text-right whitespace-nowrap">
                      {row.cadence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5-Phase Implementation Roadmap */}
        <div className="pt-16 border-t border-[rgba(17,21,24,0.12)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#856638] mb-3">
                Implementation Roadmap
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111518] [text-wrap:balance]">
                Phased Integration Across 180 Days
              </h2>
            </div>
            <p className="text-[13px] leading-[1.55] text-[#667077] max-w-sm">
              Indicative timelines subject to technical resources, partner agreements, and local
              regulatory requirements.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Implementation roadmap phases"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-y border-[rgba(17,21,24,0.12)] divide-y sm:divide-y-0 sm:divide-x divide-[rgba(17,21,24,0.09)]"
          >
            {ROADMAP_PHASES.map((phase, idx) => {
              const active = idx === activePhaseIndex;
              return (
                <button
                  key={phase.phase}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePhaseIndex(idx)}
                  className={`p-5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0E3B2E] text-white'
                      : 'bg-[#F6F7F5] text-[#111518] hover:bg-[#ECEFE9]'
                  }`}
                >
                  <span
                    className={`font-mono text-[12px] tabular-nums block ${
                      active ? 'text-[#D6C3A1]' : 'text-[#856638]'
                    }`}
                  >
                    {phase.timeline}
                  </span>
                  <span className="mt-1.5 text-[14px] font-medium block">{phase.phase}</span>
                  <span
                    className={`mt-1 text-[12px] block truncate ${
                      active ? 'text-white/80' : 'text-[#5B656D]'
                    }`}
                  >
                    {phase.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-[13px] text-[#5B656D]">
                <span className="font-mono tabular-nums text-[#856638]">{activePhase.phase}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activePhase.timeline}</span>
                <span aria-hidden="true">·</span>
                <span>{activePhase.geography}</span>
              </div>
              <h3 className="mt-3 font-display text-[32px] font-medium leading-[1.14] text-[#111518]">
                {activePhase.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#4B555C] max-w-[58ch]">
                {activePhase.action}
              </p>
            </div>

            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[rgba(17,21,24,0.1)] pt-6 lg:pt-0 lg:pl-10">
              <p className="text-[12px] font-medium text-[#5B656D] mb-4">Key Phase Milestones</p>
              <ul className="space-y-3.5">
                {activePhase.milestones.map((milestone) => (
                  <li
                    key={milestone}
                    className="text-[14px] leading-[1.6] text-[#111518] flex items-start gap-3"
                  >
                    <span className="font-mono text-[#0E3B2E] shrink-0">—</span>
                    <span>{milestone}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
