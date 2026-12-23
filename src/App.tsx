import { useEffect, useMemo, useState } from 'react';
import { CoPilotSection } from './components/CoPilotSection';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarketplaceSection } from './components/MarketplaceSection';
import { PillarDrawer } from './components/PillarDrawer';
import { PillarsSection } from './components/PillarsSection';
import { RoadmapRevenueSection } from './components/RoadmapRevenueSection';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { VisionContactSection } from './components/VisionContactSection';
import { MARKETPLACE_ITEMS, type MarketplaceItem, type Pillar } from './data/ecosystemData';
import {
  buildConsolidatedBrief,
  toggleShortlistId,
  type EnquiryFormValues,
  type SubmittedEnquiry,
} from './utils/ecosystem';

const SHORTLIST_STORAGE_KEY = 'sky_prosperity_shortlist_v1';
const ENQUIRIES_STORAGE_KEY = 'sky_prosperity_enquiries_v1';

function readStorageArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedPillar, setSelectedPillar] = useState<Pillar | null>(null);
  const [shortlistedIds, setShortlistedIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? readStorageArray<string>(SHORTLIST_STORAGE_KEY) : [],
  );
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [submittedEnquiries, setSubmittedEnquiries] = useState<SubmittedEnquiry[]>(() =>
    typeof window !== 'undefined'
      ? readStorageArray<SubmittedEnquiry>(ENQUIRIES_STORAGE_KEY)
      : [],
  );
  const [prefilledDivision, setPrefilledDivision] = useState('');
  const [prefilledBrief, setPrefilledBrief] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlistedIds));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [shortlistedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(submittedEnquiries));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [submittedEnquiries]);

  const shortlistedTitles = useMemo(
    () =>
      MARKETPLACE_ITEMS.filter((item) => shortlistedIds.includes(item.id)).map(
        (item) => item.title,
      ),
    [shortlistedIds],
  );

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleShortlist = (id: string) => {
    setShortlistedIds((current) => toggleShortlistId(current, id));
  };

  const handleRequestService = (item: MarketplaceItem) => {
    setPrefilledDivision(item.divisionName);
    setPrefilledBrief(
      `Interested in ${item.title} (${item.divisionName}). Engagement focus: ${item.deliverables.join(', ')}.`,
    );
    scrollToId('contact');
  };

  const handleProceedFromShortlist = () => {
    const compiled = buildConsolidatedBrief(MARKETPLACE_ITEMS, shortlistedIds);
    setPrefilledDivision('Integrated Ecosystem (All Three Pillars)');
    setPrefilledBrief(compiled);
    setShortlistOpen(false);
    scrollToId('contact');
  };

  const handleRequestDivision = (divisionName: string) => {
    setPrefilledDivision(divisionName);
    setPrefilledBrief(`Seeking partnership details and consultation with ${divisionName}.`);
    scrollToId('contact');
  };

  const handleRequestCoPilotDemo = (topic: string) => {
    setPrefilledDivision('SKY Co-Pilot Integration');
    setPrefilledBrief(`Requesting integration walkthrough for ${topic}.`);
    scrollToId('contact');
  };

  const handleSubmitEnquiry = (values: EnquiryFormValues) => {
    const record: SubmittedEnquiry = {
      ...values,
      id: `enq-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      shortlistedTitles,
    };
    setSubmittedEnquiries((prev) => [record, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#F6F7F5] text-[#111518]">
      <Header onPartnerClick={() => scrollToId('contact')} />

      <main>
        <HeroSection
          onExploreEcosystem={() => scrollToId('pillars')}
          onOpenCoPilot={() => scrollToId('copilot')}
        />

        <PillarsSection onSelectPillar={setSelectedPillar} />

        <EcosystemSection />

        <MarketplaceSection
          shortlistedIds={shortlistedIds}
          onToggleShortlist={handleToggleShortlist}
          onOpenShortlist={() => setShortlistOpen(true)}
          onRequestService={handleRequestService}
        />

        <CoPilotSection onRequestDemo={handleRequestCoPilotDemo} />

        <RoadmapRevenueSection />

        <VisionContactSection
          prefilledDivision={prefilledDivision}
          prefilledBrief={prefilledBrief}
          shortlistedTitles={shortlistedTitles}
          submittedEnquiries={submittedEnquiries}
          onSubmitEnquiry={handleSubmitEnquiry}
        />
      </main>

      <Footer />

      <PillarDrawer
        pillar={selectedPillar}
        onClose={() => setSelectedPillar(null)}
        onRequestDivision={handleRequestDivision}
      />

      <ShortlistDrawer
        open={shortlistOpen}
        shortlistedIds={shortlistedIds}
        onClose={() => setShortlistOpen(false)}
        onRemoveItem={(id) => handleToggleShortlist(id)}
        onClearAll={() => setShortlistedIds([])}
        onProceedToEnquiry={handleProceedFromShortlist}
      />
    </div>
  );
}
