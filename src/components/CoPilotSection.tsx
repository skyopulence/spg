import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COPILOT_MODULES } from '../data/ecosystemData';

interface CoPilotSectionProps {
  onRequestDemo: (topic: string) => void;
}

export function CoPilotSection({ onRequestDemo }: CoPilotSectionProps) {
  const [activeModuleId, setActiveModuleId] = useState(COPILOT_MODULES[0].id);
  const activeModule =
    COPILOT_MODULES.find((mod) => mod.id === activeModuleId) ?? COPILOT_MODULES[0];

  return (
    <section id="copilot" className="scroll-mt-20 py-20 md:py-28 bg-[#0B1915] text-white">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#D6C3A1] mb-3 tracking-[0.015em]">
              One Digital Identity · Proposed Platform Layer
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.015em] text-white [text-wrap:balance]">
              SKY Co-Pilot: The Common Gateway Across All Three Projects
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-white/78 tracking-[0.008em]">
              Proposed as a single digital front door connecting unified traveler profiles, partner
              coordination, sustainability checklists, consultancy requests, CRM workflows, and the
              business academy.
            </p>
          </div>
        </div>

        {/* Module Selector & Architectural Workspace Preview */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div
            role="tablist"
            aria-label="SKY Co-Pilot modules"
            className="lg:col-span-4 flex flex-col divide-y divide-white/12 border-y border-white/12"
          >
            {COPILOT_MODULES.map((mod, idx) => {
              const active = mod.id === activeModuleId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`py-4 px-3 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white/8 text-white'
                      : 'text-white/68 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-[12px] tabular-nums text-[#D6C3A1] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-[14px] font-medium truncate">{mod.label}</span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-opacity ${
                      active ? 'opacity-100 text-[#D6C3A1]' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-[#10241E] border border-white/12 p-7 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/12 text-[12px] text-white/65">
                <span>Module · {activeModule.label}</span>
                <span>{activeModule.accessRole}</span>
              </div>

              <h3 className="mt-7 font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium leading-[1.14] text-white">
                {activeModule.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.68] text-white/82 max-w-[62ch]">
                {activeModule.summary}
              </p>

              <ul className="mt-7 space-y-3.5 border-t border-white/10 pt-6">
                {activeModule.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="text-[14px] leading-[1.55] text-white/88 flex items-start gap-3"
                  >
                    <span className="font-mono text-[#D6C3A1] shrink-0">—</span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <p className="text-[12px] leading-[1.55] text-white/65 max-w-md">
                {activeModule.governanceNote}
              </p>

              <button
                type="button"
                onClick={() => onRequestDemo(`SKY Co-Pilot — ${activeModule.label}`)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#111518] text-[13px] font-medium rounded-sm hover:bg-[#EEF0EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Discuss Integration
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
