import type {
  MarketplaceCategory,
  MarketplaceItem,
  PillarId,
  SupportFlow,
} from '../data/ecosystemData';

export interface EnquiryFormValues {
  fullName: string;
  organization: string;
  email: string;
  division: string;
  corridor: string;
  brief: string;
}

export interface EnquiryErrors {
  fullName?: string;
  email?: string;
  brief?: string;
}

export interface SubmittedEnquiry extends EnquiryFormValues {
  id: string;
  submittedAt: string;
  shortlistedTitles: string[];
}

export function filterSupportFlows(
  flows: SupportFlow[],
  selectedPillar: PillarId | 'all',
): SupportFlow[] {
  if (selectedPillar === 'all') {
    return flows;
  }
  return flows.filter(
    (flow) => flow.source === selectedPillar || flow.target === selectedPillar,
  );
}

export function filterMarketplaceItems(
  items: MarketplaceItem[],
  category: MarketplaceCategory,
  searchQuery: string,
): MarketplaceItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      item.title,
      item.categoryLabel,
      item.divisionName,
      item.summary,
      ...item.deliverables,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function toggleShortlistId(currentIds: string[], id: string): string[] {
  if (currentIds.includes(id)) {
    return currentIds.filter((existingId) => existingId !== id);
  }
  return [...currentIds, id];
}

export function buildConsolidatedBrief(
  items: MarketplaceItem[],
  shortlistedIds: string[],
): string {
  const selected = items.filter((item) => shortlistedIds.includes(item.id));
  if (selected.length === 0) {
    return '';
  }
  const labels = selected.map((item) => `${item.title} (${item.divisionName})`);
  return `Interested in an integrated engagement covering: ${labels.join('; ')}.`;
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (values.brief.trim().length < 15) {
    errors.brief = 'Please share a brief overview (at least 15 characters).';
  }

  return errors;
}

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
