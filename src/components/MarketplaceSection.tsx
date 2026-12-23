import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Check, Search, X } from 'lucide-react';
import {
  MARKETPLACE_CATEGORIES,
  MARKETPLACE_ITEMS,
  type MarketplaceCategory,
  type MarketplaceItem,
} from '../data/ecosystemData';
import { filterMarketplaceItems } from '../utils/ecosystem';

interface MarketplaceSectionProps {
  shortlistedIds: string[];
  onToggleShortlist: (id: string) => void;
  onOpenShortlist: () => void;
  onRequestService: (item: MarketplaceItem) => void;
}

function EditorialPlate({ item }: { item: MarketplaceItem }) {
  const [imageError, setImageError] = useState(false);

  if (item.image && !imageError) {
    return (
      <img
        src={item.image}
        alt={item.imageAlt ?? item.title}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  const palette =
    item.visualMotif === 'expansion'
      ? {
          bg: '#0E241E',
          accent: '#C8B28B',
          eyebrow: 'Cross-Border Advisory',
          caption: 'India · Vietnam · Thailand · Dubai',
        }
      : item.visualMotif === 'rwa'
        ? {
            bg: '#182228',
            accent: '#B9C4CC',
            eyebrow: 'Compliance-Gated Framework',
            caption: 'Asset Dossiers · Operational Transparency',
          }
        : {
            bg: '#212622',
            accent: '#C9B896',
            eyebrow: 'Executive Learning',
            caption: 'Hospitality Standards · Multilingual Cohorts',
          };

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-6 text-white overflow-hidden"
      style={{ backgroundColor: palette.bg }}
    >
      <svg
        viewBox="0 0 320 180"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        {item.visualMotif === 'expansion' && (
          <g fill="none" stroke={palette.accent} strokeWidth="0.9">
            <circle cx="88" cy="96" r="54" />
            <circle cx="164" cy="86" r="68" />
            <circle cx="238" cy="98" r="46" />
            <line x1="28" y1="96" x2="292" y2="96" strokeDasharray="3 4" />
          </g>
        )}
        {item.visualMotif === 'rwa' && (
          <g fill="none" stroke={palette.accent} strokeWidth="0.9">
            <rect x="44" y="34" width="110" height="112" />
            <rect x="166" y="54" width="110" height="92" />
            <line x1="44" y1="70" x2="154" y2="70" />
            <line x1="44" y1="106" x2="154" y2="106" />
            <line x1="166" y1="88" x2="276" y2="88" />
          </g>
        )}
        {item.visualMotif === 'academy' && (
          <g fill="none" stroke={palette.accent} strokeWidth="0.9">
            <path d="M40 132 L160 44 L280 132" />
            <path d="M72 132 L160 66 L248 132" />
            <path d="M104 132 L160 88 L216 132" />
            <line x1="40" y1="132" x2="280" y2="132" />
          </g>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-end text-[12px] font-mono text-white/70">
        <span>{item.divisionName}</span>
      </div>

      <div className="relative z-10">
        <p className="font-mono text-[11px] text-[#D6C3A1] tracking-[0.02em] mb-1">
          {palette.eyebrow}
        </p>
        <p className="font-display text-[36px] leading-none text-white/95 tabular-nums">
          {item.index}
        </p>
        <p className="mt-2 text-[12px] text-white/76">{palette.caption}</p>
      </div>
    </div>
  );
}

export function MarketplaceSection({
  shortlistedIds,
  onToggleShortlist,
  onOpenShortlist,
  onRequestService,
}: MarketplaceSectionProps) {
  const [category, setCategory] = useState<MarketplaceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(
    () => filterMarketplaceItems(MARKETPLACE_ITEMS, category, searchQuery),
    [category, searchQuery],
  );

  return (
    <section id="marketplace" className="scroll-mt-20 py-20 md:py-28 bg-[#F6F7F5]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[rgba(17,21,24,0.12)]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0E3B2E] mb-3">SKY Global Marketplace</p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111518] [text-wrap:balance]">
              Six Integrated Service Tracks Under One Gateway
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#4B555C]">
              Explore offerings across travel, holistic wellness, sustainable infrastructure,
              cross-border expansion, asset documentation, and executive training. Save multiple
              tracks to send a single consolidated brief.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenShortlist}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[rgba(17,21,24,0.24)] bg-white text-[#111518] text-[13px] font-medium rounded-sm hover:border-[#0E3B2E] hover:text-[#0E3B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <Bookmark className="w-4 h-4" aria-hidden="true" />
            <span>Shortlist ({shortlistedIds.length})</span>
          </button>
        </div>

        {/* Category Filter Tabs & Search Toolbar */}
        <div className="py-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-[rgba(17,21,24,0.08)]">
          <div
            role="tablist"
            aria-label="Filter marketplace services"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEFE9] rounded-sm"
          >
            {MARKETPLACE_CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#111518] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#525C65] hover:text-[#111518]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full xl:w-72">
            <label htmlFor="marketplace-search" className="sr-only">
              Search marketplace services
            </label>
            <Search
              className="w-4 h-4 text-[#667077] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="marketplace-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services or regions..."
              className="w-full pl-9 pr-9 py-2 bg-white border border-[rgba(17,21,24,0.16)] rounded-sm text-[13px] text-[#111518] placeholder:text-[#78828A] focus:outline-none focus:border-[#0E3B2E]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#667077] hover:text-[#111518] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Service Catalog Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center border-b border-[rgba(17,21,24,0.08)]">
            <p className="font-display text-[26px] text-[#111518]">No matching service tracks</p>
            <p className="mt-2 text-[14px] text-[#5B656D]">
              Try clearing your search or selecting all categories to view the full marketplace.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 bg-[#0E3B2E] text-white text-[13px] font-medium rounded-sm hover:bg-[#144D3D] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredItems.map((item) => {
              const isSaved = shortlistedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  data-testid="marketplace-card"
                  className="group flex flex-col justify-between border-b border-[rgba(17,21,24,0.12)] pb-7"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#E5E8E3]">
                      <EditorialPlate item={item} />
                    </div>

                    <div className="mt-5 flex items-center gap-2 text-[12px] text-[#5B656D]">
                      <span className="font-mono tabular-nums text-[#856638]">{item.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.divisionName}</span>
                    </div>

                    <h3 className="mt-2 font-display text-[26px] font-medium leading-[1.16] text-[#111518]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[14px] leading-[1.6] text-[#4B555C]">{item.summary}</p>

                    <p className="mt-4 text-[12px] leading-[1.55] text-[#667077]">
                      {item.deliverables.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[rgba(17,21,24,0.08)] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onRequestService(item)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0E3B2E] hover:text-[#144D3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Request Service</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleShortlist(item.id)}
                      aria-pressed={isSaved}
                      aria-label={
                        isSaved
                          ? `Remove ${item.title} from shortlist`
                          : `Save ${item.title} to shortlist`
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSaved
                          ? 'bg-[#0E3B2E] border-[#0E3B2E] text-white'
                          : 'bg-transparent border-[rgba(17,21,24,0.18)] text-[#394249] hover:border-[#0E3B2E] hover:text-[#0E3B2E]'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Shortlist</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
