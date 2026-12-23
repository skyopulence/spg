import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COLLABORATION_STEPS,
  SUPPORT_FLOWS,
  type PillarId,
} from '../data/ecosystemData';
import { filterSupportFlows } from '../utils/ecosystem';

const FILTER_OPTIONS: { id: PillarId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Flows' },
  { id: 'spc', label: 'SPC' },
  { id: 'naturechain', label: 'NatureChain' },
  { id: 'globalpmc', label: 'Global PMC' },
];

export function EcosystemSection() {
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>('all');
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const visibleFlows = useMemo(
    () => filterSupportFlows(SUPPORT_FLOWS, selectedPillar),
    [selectedPillar],
  );

  const activeStep = COLLABORATION_STEPS[activeStepIndex] ?? COLLABORATION_STEPS[0];

  const isHighlightedEdge = (from: PillarId, to: PillarId) => {
    if (selectedPillar === 'all') {
      return true;
    }
    return from === selectedPillar || to === selectedPillar;
  };

  return (
    <section
      id="ecosystem"
      className="scroll-mt-20 py-20 md:py-28 bg-white border-y border-[rgba(17,21,24,0.09)]"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Header & Interactive Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[rgba(17,21,24,0.1)]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0E3B2E] mb-3">
              Integrated Ecosystem Architecture
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111518] [text-wrap:balance]">
              How Every Division Reinforces the Others
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#4B555C]">
              Select a pillar to inspect its inbound and outbound value exchange across hospitality,
              environmental technology, and cross-border advisory.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter ecosystem flows by pillar"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F4F0] rounded-sm shrink-0"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedPillar === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPillar(opt.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#111518] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#525C65] hover:text-[#111518]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Diagram + Support Matrix Split */}
        <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Architectural Triad SVG */}
          <div className="lg:col-span-5 bg-[#F6F7F5] border border-[rgba(17,21,24,0.08)] p-6 md:p-8">
            <div className="flex items-center justify-between text-[12px] text-[#5B656D] mb-4">
              <span>Reciprocal Network Model</span>
              <span className="font-mono tabular-nums">{visibleFlows.length} active links</span>
            </div>

            <svg
              viewBox="0 0 420 350"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram showing SKY Prosperity Club, NatureChain WEB4, and Global PMC connected around SKY Co-Pilot"
            >
              <defs>
                <marker
                  id="arrow-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E3B2E" />
                </marker>
                <marker
                  id="arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#C4CAC6" />
                </marker>
              </defs>

              {/* Soft orbital guide */}
              <circle
                cx="210"
                cy="185"
                r="128"
                fill="none"
                stroke="rgba(17,21,24,0.08)"
                strokeDasharray="3 5"
              />

              {/* Connectors between pillars */}
              <line
                x1="176"
                y1="95"
                x2="96"
                y2="245"
                stroke={isHighlightedEdge('spc', 'naturechain') ? '#0E3B2E' : '#C4CAC6'}
                strokeWidth={isHighlightedEdge('spc', 'naturechain') ? '1.8' : '1'}
                markerStart={
                  isHighlightedEdge('naturechain', 'spc')
                    ? 'url(#arrow-active)'
                    : 'url(#arrow-muted)'
                }
                markerEnd={
                  isHighlightedEdge('spc', 'naturechain')
                    ? 'url(#arrow-active)'
                    : 'url(#arrow-muted)'
                }
              />
              <line
                x1="244"
                y1="95"
                x2="324"
                y2="245"
                stroke={isHighlightedEdge('spc', 'globalpmc') ? '#0E3B2E' : '#C4CAC6'}
                strokeWidth={isHighlightedEdge('spc', 'globalpmc') ? '1.8' : '1'}
                markerStart={
                  isHighlightedEdge('globalpmc', 'spc')
                    ? 'url(#arrow-active)'
                    : 'url(#arrow-muted)'
                }
                markerEnd={
                  isHighlightedEdge('spc', 'globalpmc')
                    ? 'url(#arrow-active)'
                    : 'url(#arrow-muted)'
                }
              />
              <line
                x1="138"
                y1="274"
                x2="282"
                y2="274"
                stroke={isHighlightedEdge('naturechain', 'globalpmc') ? '#0E3B2E' : '#C4CAC6'}
                strokeWidth={isHighlightedEdge('naturechain', 'globalpmc') ? '1.8' : '1'}
                markerStart={
                  isHighlightedEdge('globalpmc', 'naturechain')
                    ? 'url(#arrow-active)'
                    : 'url(#arrow-muted)'
                }
                markerEnd={
                  isHighlightedEdge('naturechain', 'globalpmc')
                    ? 'url(#arrow-active)'
                    : 'url(#arrow-muted)'
                }
              />

              {/* Spokes to central SKY Co-Pilot hub */}
              <line
                x1="210"
                y1="100"
                x2="210"
                y2="162"
                stroke="rgba(133,102,56,0.4)"
                strokeWidth="1"
              />
              <line
                x1="118"
                y1="252"
                x2="176"
                y2="216"
                stroke="rgba(133,102,56,0.4)"
                strokeWidth="1"
              />
              <line
                x1="302"
                y1="252"
                x2="244"
                y2="216"
                stroke="rgba(133,102,56,0.4)"
                strokeWidth="1"
              />

              {/* Central Hub: SKY Co-Pilot */}
              <g>
                <rect
                  x="152"
                  y="164"
                  width="116"
                  height="52"
                  rx="2"
                  fill="#0B1915"
                />
                <text
                  x="210"
                  y="188"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  SKY Co-Pilot
                </text>
                <text
                  x="210"
                  y="204"
                  textAnchor="middle"
                  fill="#D6C3A1"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Shared Gateway
                </text>
              </g>

              {/* Top Node: SPC */}
              <g
                className="cursor-pointer"
                onClick={() => setSelectedPillar(selectedPillar === 'spc' ? 'all' : 'spc')}
              >
                <rect
                  x="130"
                  y="32"
                  width="160"
                  height="64"
                  rx="2"
                  fill={selectedPillar === 'spc' ? '#0E3B2E' : '#FFFFFF'}
                  stroke={selectedPillar === 'spc' ? '#0E3B2E' : 'rgba(17,21,24,0.2)'}
                  strokeWidth="1.2"
                />
                <text
                  x="210"
                  y="59"
                  textAnchor="middle"
                  fill={selectedPillar === 'spc' ? '#FFFFFF' : '#111518'}
                  fontSize="13.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  SKY Prosperity Club
                </text>
                <text
                  x="210"
                  y="78"
                  textAnchor="middle"
                  fill={selectedPillar === 'spc' ? 'rgba(255,255,255,0.78)' : '#5B656D'}
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Travel &amp; Wellness
                </text>
              </g>

              {/* Bottom Left Node: NatureChain */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  setSelectedPillar(selectedPillar === 'naturechain' ? 'all' : 'naturechain')
                }
              >
                <rect
                  x="18"
                  y="246"
                  width="136"
                  height="64"
                  rx="2"
                  fill={selectedPillar === 'naturechain' ? '#0E3B2E' : '#FFFFFF'}
                  stroke={selectedPillar === 'naturechain' ? '#0E3B2E' : 'rgba(17,21,24,0.2)'}
                  strokeWidth="1.2"
                />
                <text
                  x="86"
                  y="273"
                  textAnchor="middle"
                  fill={selectedPillar === 'naturechain' ? '#FFFFFF' : '#111518'}
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  NatureChain
                </text>
                <text
                  x="86"
                  y="292"
                  textAnchor="middle"
                  fill={selectedPillar === 'naturechain' ? 'rgba(255,255,255,0.78)' : '#5B656D'}
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Green Technology
                </text>
              </g>

              {/* Bottom Right Node: Global PMC */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  setSelectedPillar(selectedPillar === 'globalpmc' ? 'all' : 'globalpmc')
                }
              >
                <rect
                  x="266"
                  y="246"
                  width="136"
                  height="64"
                  rx="2"
                  fill={selectedPillar === 'globalpmc' ? '#0E3B2E' : '#FFFFFF'}
                  stroke={selectedPillar === 'globalpmc' ? '#0E3B2E' : 'rgba(17,21,24,0.2)'}
                  strokeWidth="1.2"
                />
                <text
                  x="334"
                  y="273"
                  textAnchor="middle"
                  fill={selectedPillar === 'globalpmc' ? '#FFFFFF' : '#111518'}
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Global PMC
                </text>
                <text
                  x="334"
                  y="292"
                  textAnchor="middle"
                  fill={selectedPillar === 'globalpmc' ? 'rgba(255,255,255,0.78)' : '#5B656D'}
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Business Consulting
                </text>
              </g>
            </svg>
          </div>

          {/* Hairline Support Matrix Table */}
          <div className="lg:col-span-7 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[480px]">
              <thead>
                <tr className="border-b border-[rgba(17,21,24,0.16)] text-[12px] font-medium text-[#5B656D]">
                  <th className="py-3 pr-4">Project</th>
                  <th className="py-3 pr-4">Supports</th>
                  <th className="py-3">Value Provided</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(17,21,24,0.09)]">
                {visibleFlows.map((flow) => (
                  <tr
                    key={flow.id}
                    data-testid="support-flow-row"
                    className="align-top transition-colors hover:bg-[#F6F7F5]"
                  >
                    <td className="py-4 pr-4 text-[14px] font-medium text-[#111518] whitespace-nowrap">
                      {flow.sourceLabel}
                    </td>
                    <td className="py-4 pr-4 text-[14px] text-[#0E3B2E] font-medium whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        {flow.targetLabel}
                      </span>
                    </td>
                    <td className="py-4 text-[14px] leading-[1.55] text-[#4B555C]">
                      <p className="text-[#111518] font-medium">{flow.provides}</p>
                      <p className="mt-1 text-[13px] text-[#667077]">{flow.outcome}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Practical Example: Vietnam Hotel Group -> India */}
        <div className="mt-10 pt-14 border-t border-[rgba(17,21,24,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#856638] mb-3">
                Practical Example of Collaboration
              </p>
              <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-medium leading-[1.14] text-[#111518] [text-wrap:balance]">
                A Vietnamese Hotel Group Expanding Into India
              </h3>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#4B555C]">
                Instead of sourcing separate vendors for market research, hospitality distribution,
                and sustainability planning, the ecosystem delivers one coordinated sequence.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Collaboration walkthrough steps"
                className="grid grid-cols-2 sm:grid-cols-4 border-b border-[rgba(17,21,24,0.12)]"
              >
                {COLLABORATION_STEPS.map((step, index) => {
                  const active = index === activeStepIndex;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStepIndex(index)}
                      className={`py-3.5 pr-3 text-left border-b-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0E3B2E] text-[#111518]'
                          : 'border-transparent text-[#667077] hover:text-[#111518]'
                      }`}
                    >
                      <span className="font-mono text-[12px] tabular-nums block">
                        Step {step.step}
                      </span>
                      <span className="text-[13px] font-medium block mt-0.5 truncate">
                        {step.actor}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="py-8 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-[13px] text-[#5B656D]">
                  <span className="font-mono tabular-nums text-[#856638]">{activeStep.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStep.actor}</span>
                </div>
                <h4 className="font-display text-[28px] leading-[1.15] text-[#111518]">
                  {activeStep.title}
                </h4>
                <p className="text-[15px] leading-[1.65] text-[#4B555C] max-w-[62ch]">
                  {activeStep.description}
                </p>
                <p className="pt-4 border-t border-[rgba(17,21,24,0.08)] text-[13px] text-[#111518]">
                  <span className="text-[#667077]">Primary deliverable · </span>
                  {activeStep.deliverable}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
