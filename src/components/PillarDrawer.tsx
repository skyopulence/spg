import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { SUPPORT_FLOWS, type Pillar } from '../data/ecosystemData';

interface PillarDrawerProps {
  pillar: Pillar | null;
  onClose: () => void;
  onRequestDivision: (divisionName: string) => void;
}

export function PillarDrawer({ pillar, onClose, onRequestDivision }: PillarDrawerProps) {
  useEffect(() => {
    if (!pillar) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pillar, onClose]);

  if (!pillar) {
    return null;
  }

  const outbound = SUPPORT_FLOWS.filter((f) => f.source === pillar.id);
  const inbound = SUPPORT_FLOWS.filter((f) => f.target === pillar.id);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1915]/55 backdrop-blur-[2px]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pillar-drawer-title"
        className="w-full max-w-xl bg-[#F6F7F5] text-[#111518] h-full overflow-y-auto flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="sticky top-0 z-10 bg-[#F6F7F5]/95 backdrop-blur-sm border-b border-[rgba(17,21,24,0.1)] px-6 md:px-8 py-5 flex items-center justify-between gap-4">
            <div className="text-[12px] text-[#5B656D] flex items-center gap-2">
              <span className="font-mono tabular-nums text-[#856638]">{pillar.index}</span>
              <span aria-hidden="true">·</span>
              <span>Division Dossier</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close division dossier"
              className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#111518] hover:bg-[#E7EAE5] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E8E3]">
            <img
              src={pillar.image}
              alt={pillar.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="px-6 md:px-8 py-8 space-y-8">
            <div>
              <p className="text-[13px] font-medium text-[#0E3B2E]">{pillar.division}</p>
              <h2
                id="pillar-drawer-title"
                className="mt-2 font-display text-[34px] leading-[1.1] text-[#111518]"
              >
                {pillar.name}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#4B555C]">{pillar.summary}</p>
              <p className="mt-3 text-[12px] leading-[1.55] text-[#667077]">
                {pillar.verificationNote}
              </p>
            </div>

            <div className="border-t border-[rgba(17,21,24,0.1)] pt-6">
              <h3 className="font-display text-[22px] text-[#111518] mb-3">
                Primary Capabilities
              </h3>
              <ul className="space-y-2.5">
                {pillar.capabilities.map((cap) => (
                  <li key={cap} className="text-[14px] leading-[1.55] text-[#2A3136] flex gap-3">
                    <span className="font-mono text-[#0E3B2E] shrink-0">—</span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[rgba(17,21,24,0.1)] pt-6">
              <h3 className="font-display text-[22px] text-[#111518] mb-3">Revenue Mandate</h3>
              <p className="text-[14px] leading-[1.6] text-[#4B555C]">{pillar.revenueNote}</p>
              <p className="mt-2 text-[12px] text-[#667077]">
                Primary Corridor Focus · {pillar.corridorFocus}
              </p>
            </div>

            <div className="border-t border-[rgba(17,21,24,0.1)] pt-6 space-y-5">
              <h3 className="font-display text-[22px] text-[#111518]">
                Cross-Ecosystem Exchange
              </h3>
              <div className="space-y-3">
                <p className="text-[12px] font-medium text-[#0E3B2E]">
                  How {pillar.shortName} supports other pillars
                </p>
                {outbound.map((flow) => (
                  <div
                    key={flow.id}
                    className="py-3 border-b border-[rgba(17,21,24,0.08)] text-[14px]"
                  >
                    <p className="font-medium text-[#111518]">
                      {flow.sourceLabel} → {flow.targetLabel}
                    </p>
                    <p className="text-[#4B555C] mt-1 leading-[1.5]">{flow.provides}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <p className="text-[12px] font-medium text-[#856638]">
                  Support received from partner pillars
                </p>
                {inbound.map((flow) => (
                  <div
                    key={flow.id}
                    className="py-3 border-b border-[rgba(17,21,24,0.08)] text-[14px]"
                  >
                    <p className="font-medium text-[#111518]">
                      {flow.sourceLabel} → {flow.targetLabel}
                    </p>
                    <p className="text-[#4B555C] mt-1 leading-[1.5]">{flow.provides}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-[#FFFFFF] border-t border-[rgba(17,21,24,0.1)] px-6 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <a
            href={pillar.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-mono text-[#4B555C] hover:text-[#111518]"
          >
            <span>{pillar.domain}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestDivision(pillar.name);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0E3B2E] text-white text-[13px] font-medium rounded-sm hover:bg-[#144D3D] transition-colors cursor-pointer"
          >
            Enquire With {pillar.shortName}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
