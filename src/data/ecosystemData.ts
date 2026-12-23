export type PillarId = 'spc' | 'naturechain' | 'globalpmc';

export type MarketplaceCategory =
  | 'all'
  | 'hospitality'
  | 'wellness'
  | 'greentech'
  | 'expansion'
  | 'rwa'
  | 'academy';

export interface Pillar {
  id: PillarId;
  index: string;
  name: string;
  shortName: string;
  division: string;
  domain: string;
  url: string;
  summary: string;
  capabilities: string[];
  revenueNote: string;
  verificationNote: string;
  image: string;
  imageAlt: string;
  corridorFocus: string;
}

export interface SupportFlow {
  id: string;
  source: PillarId;
  target: PillarId;
  sourceLabel: string;
  targetLabel: string;
  provides: string;
  outcome: string;
}

export interface CollaborationStep {
  step: string;
  actor: string;
  actorId: PillarId | 'copilot';
  title: string;
  description: string;
  deliverable: string;
}

export interface MarketplaceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<MarketplaceCategory, 'all'>;
  categoryLabel: string;
  divisionId: PillarId;
  divisionName: string;
  summary: string;
  deliverables: string[];
  engagementModel: string;
  image?: string;
  imageAlt?: string;
  visualMotif: 'hospitality' | 'wellness' | 'greentech' | 'expansion' | 'rwa' | 'academy';
}

export interface CoPilotModule {
  id: string;
  label: string;
  title: string;
  summary: string;
  capabilities: string[];
  accessRole: string;
  governanceNote: string;
}

export interface RevenueStream {
  id: string;
  division: string;
  sources: string;
  contractStructure: string;
  cadence: string;
}

export interface RoadmapPhase {
  phase: string;
  timeline: string;
  title: string;
  action: string;
  milestones: string[];
  geography: string;
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_eco_sanctuary_1797933810285.jpg',
  alt: 'Architectural limestone, teak, and bamboo eco-luxury sanctuary overlooking misty terraced highlands at dawn',
};

export const PILLARS: Pillar[] = [
  {
    id: 'spc',
    index: '01',
    name: 'SKY Prosperity Club',
    shortName: 'SPC',
    division: 'Hospitality, Tourism & Wellness Division',
    domain: 'skyprosperityclub.com',
    url: 'https://skyprosperityclub.com/',
    summary:
      'Customer-facing gateway connecting global travel marketplaces, hotel partnerships, holistic wellness retreats, membership privileges, and multilingual business education.',
    capabilities: [
      'Global eco-travel marketplace and curated international tour packages',
      'Partner hotel and eco-resort network across key growth corridors',
      'Holistic wellness retreats, spa collaborations, and member services',
      'Business education programs and responsible real-world asset exploration',
    ],
    revenueNote: 'Hotel bookings, travel packages, wellness retreats, and club memberships.',
    verificationNote:
      'Reflects SPC’s published focus on hospitality, tourism, wellness, education, and RWA exploration.',
    image: '/src/assets/images/pillar_spc_hospitality_1797933813422.jpg',
    imageAlt: 'Eco-luxury timber villa suite with infinity plunge pool overlooking tropical hills',
    corridorFocus: 'Vietnam · India · Thailand',
  },
  {
    id: 'naturechain',
    index: '02',
    name: 'NatureChain WEB4',
    shortName: 'NatureChain',
    division: 'Sustainability, Innovation & Technology Division',
    domain: 'web4.naturechain.co.in',
    url: 'https://www.web4.naturechain.co.in/',
    summary:
      'Proposed environmental intelligence layer supporting impact measurement, sustainable hospitality standards, digital transparency, and resource-efficient operations.',
    capabilities: [
      'Environmental impact tracking and resource-efficiency assessments',
      'Proposed sustainable tourism verification standards for partner hotels',
      'Smart hospitality telemetry and energy-optimization frameworks',
      'Transparent digital reporting aligned with institutional client needs',
    ],
    revenueNote: 'Technology licensing, sustainability assessments, and software subscriptions.',
    verificationNote:
      'Integration capabilities shown are proposed strategic roles pending technical review with NatureChain.',
    image: '/src/assets/images/pillar_naturechain_tech_1797933810308.jpg',
    imageAlt: 'Biophilic sustainable architecture pavilion with solar louvers and vertical gardens reflected in a pond',
    corridorFocus: 'India · Asia-Pacific',
  },
  {
    id: 'globalpmc',
    index: '03',
    name: 'Global PMC',
    shortName: 'Global PMC',
    division: 'Global Business Integration & Consulting Division',
    domain: 'globalpmc.org',
    url: 'https://globalpmc.org/',
    summary:
      'Cross-border advisory arm focused on India market entry, corporate consulting, strategic partnerships, executive matchmaking, and international project management.',
    capabilities: [
      'India market-entry research, structuring, and regulatory navigation',
      'Cross-border corporate partnerships and institutional matchmaking',
      'End-to-end project management for hospitality and green ventures',
      'Advisory support connecting foreign operators with local stakeholders',
    ],
    revenueNote: 'Consulting fees, project management retainers, and corporate service contracts.',
    verificationNote:
      'Built around Global PMC’s positioning as an India market-entry and consulting platform; expanded ecosystem roles are proposed.',
    image: '/src/assets/images/pillar_globalpmc_advisory_1797933810780.jpg',
    imageAlt: 'Contemporary glass tower executive boardroom overlooking a metropolitan skyline at dusk',
    corridorFocus: 'India · Vietnam · Dubai',
  },
];

export const SUPPORT_FLOWS: SupportFlow[] = [
  {
    id: 'spc-naturechain',
    source: 'spc',
    target: 'naturechain',
    sourceLabel: 'SPC',
    targetLabel: 'NatureChain',
    provides: 'Hotels and tourism projects for sustainability initiatives',
    outcome: 'Live hospitality properties ready for environmental benchmarking and green upgrades.',
  },
  {
    id: 'spc-globalpmc',
    source: 'spc',
    target: 'globalpmc',
    sourceLabel: 'SPC',
    targetLabel: 'Global PMC',
    provides: 'International business visitors, accommodation and corporate retreats',
    outcome: 'Seamless executive travel and venue hosting for cross-border delegations.',
  },
  {
    id: 'naturechain-spc',
    source: 'naturechain',
    target: 'spc',
    sourceLabel: 'NatureChain',
    targetLabel: 'SPC',
    provides: 'Environmental tracking and sustainable hospitality technology',
    outcome: 'Verifiable sustainability practices across member hotels and eco-tours.',
  },
  {
    id: 'naturechain-globalpmc',
    source: 'naturechain',
    target: 'globalpmc',
    sourceLabel: 'NatureChain',
    targetLabel: 'Global PMC',
    provides: 'Green technology solutions for corporate clients',
    outcome: 'Integrated environmental readiness inside international market-entry mandates.',
  },
  {
    id: 'globalpmc-spc',
    source: 'globalpmc',
    target: 'spc',
    sourceLabel: 'Global PMC',
    targetLabel: 'SPC',
    provides: 'International hotel partnerships and market expansion',
    outcome: 'Qualified institutional entry into new tourism and hospitality corridors.',
  },
  {
    id: 'globalpmc-naturechain',
    source: 'globalpmc',
    target: 'naturechain',
    sourceLabel: 'Global PMC',
    targetLabel: 'NatureChain',
    provides: 'Corporate collaborations and technology adoption opportunities',
    outcome: 'Enterprise pilots deploying sustainability assessments at commercial scale.',
  },
];

export const COLLABORATION_STEPS: CollaborationStep[] = [
  {
    step: '01',
    actor: 'Global PMC',
    actorId: 'globalpmc',
    title: 'Market Entry & Local Structuring',
    description:
      'Conducts India hospitality market research, identifies qualified local operating partners, and coordinates legal, tax, and corporate advisory workstreams.',
    deliverable: 'Market-entry roadmap, partner shortlist, and expansion brief.',
  },
  {
    step: '02',
    actor: 'SKY Prosperity Club',
    actorId: 'spc',
    title: 'Hospitality Network & Executive Visits',
    description:
      'Coordinates hotel partnerships, executive delegation itineraries, corporate retreat hosting, and consumer travel booking distribution channels.',
    deliverable: 'Curated site-visit travel, accommodation agreements, and booking listings.',
  },
  {
    step: '03',
    actor: 'NatureChain WEB4',
    actorId: 'naturechain',
    title: 'Sustainability & Smart Operations',
    description:
      'Proposes baseline environmental assessments, energy-efficiency specifications, and transparent reporting frameworks tailored to the new properties.',
    deliverable: 'Resource-efficiency proposal and sustainability reporting architecture.',
  },
  {
    step: '04',
    actor: 'SKY Co-Pilot',
    actorId: 'copilot',
    title: 'Unified Project Tracking & Governance',
    description:
      'Brings every stakeholder into one shared digital interface for milestone communication, bookings, partner documentation, and enquiry tracking.',
    deliverable: 'Single workspace connecting executives, operators, and advisory teams.',
  },
];

export const MARKETPLACE_CATEGORIES: { id: MarketplaceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'hospitality', label: 'Eco-Tourism' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'greentech', label: 'Green Infra' },
  { id: 'expansion', label: 'Expansion' },
  { id: 'rwa', label: 'RWA Services' },
  { id: 'academy', label: 'Academy' },
];

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'eco-tourism-hospitality',
    index: '01',
    title: 'Eco-Tourism & Hospitality',
    category: 'hospitality',
    categoryLabel: 'Eco-Tourism & Hospitality',
    divisionId: 'spc',
    divisionName: 'SKY Prosperity Club',
    summary:
      'Partner hotels, nature resorts, curated international tours, and sustainable travel programs coordinated across verified hospitality operators.',
    deliverables: ['Partner hotel bookings', 'Curated eco-tours', 'Corporate retreat itineraries'],
    engagementModel: 'Per-booking commission & annual partner listings',
    image: '/src/assets/images/pillar_spc_hospitality_1797933813422.jpg',
    imageAlt: 'Minimalist eco-luxury resort villa suite facing forested mountains',
    visualMotif: 'hospitality',
  },
  {
    id: 'holistic-wellness',
    index: '02',
    title: 'Holistic Wellness',
    category: 'wellness',
    categoryLabel: 'Holistic Wellness',
    divisionId: 'spc',
    divisionName: 'SKY Prosperity Club',
    summary:
      'Restorative wellness retreats, destination spa collaborations, mindfulness residencies, and practitioner-led workshops for individuals and executive groups.',
    deliverables: ['Retreat curation', 'Spa operator partnerships', 'Executive wellness cohorts'],
    engagementModel: 'Retreat packages & membership tier access',
    image: '/src/assets/images/market_wellness_spa_1797933811003.jpg',
    imageAlt: 'Travertine stone and cedar timber spa sanctuary with warm thermal basin',
    visualMotif: 'wellness',
  },
  {
    id: 'green-infrastructure',
    index: '03',
    title: 'Green Infrastructure',
    category: 'greentech',
    categoryLabel: 'Green Infrastructure',
    divisionId: 'naturechain',
    divisionName: 'NatureChain WEB4',
    summary:
      'Sustainable property advisory, energy-efficiency retrofits, environmental tracking protocols, and smart hospitality technology deployment.',
    deliverables: ['Environmental baseline audits', 'Resource-efficiency planning', 'Smart-hotel readiness'],
    engagementModel: 'Licensing, assessments & recurring software plans',
    image: '/src/assets/images/market_green_infra_1797933811838.jpg',
    imageAlt: 'Net-zero hillside eco-luxury hotel complex with timber louvers and landscaped terraces',
    visualMotif: 'greentech',
  },
  {
    id: 'global-business-expansion',
    index: '04',
    title: 'Global Business Expansion',
    category: 'expansion',
    categoryLabel: 'Cross-Border Advisory',
    divisionId: 'globalpmc',
    divisionName: 'Global PMC',
    summary:
      'Structured market entry, cross-border matchmaking, partner due diligence, and corporate consulting between India, Vietnam, Thailand, and Dubai.',
    deliverables: ['Market-entry studies', 'Partner introductions', 'Project management office'],
    engagementModel: 'Fixed-scope mandates & retained advisory',
    visualMotif: 'expansion',
  },
  {
    id: 'rwa-services',
    index: '05',
    title: 'Real-World Asset Services',
    category: 'rwa',
    categoryLabel: 'Documentation & Transparency',
    divisionId: 'spc',
    divisionName: 'SKY Prosperity Club · Advisory',
    summary:
      'Structured property information rooms, asset documentation workflows, and operational transparency frameworks. Any regulated offering requires independent legal review.',
    deliverables: ['Asset dossier preparation', 'Operational reporting', 'Compliance readiness scoping'],
    engagementModel: 'Institutional scoping & compliance-gated engagements',
    visualMotif: 'rwa',
  },
  {
    id: 'global-business-academy',
    index: '06',
    title: 'Global Business Academy',
    category: 'academy',
    categoryLabel: 'Education & Training',
    divisionId: 'spc',
    divisionName: 'SKY Business Academy',
    summary:
      'Entrepreneurship cohorts, sustainable hospitality management training, and multilingual executive education bridging Asian and global business practices.',
    deliverables: ['Hospitality operator workshops', 'Cross-border entrepreneurship', 'Multilingual curriculum'],
    engagementModel: 'Per-course tuition & enterprise training licenses',
    visualMotif: 'academy',
  },
];

export const COPILOT_MODULES: CoPilotModule[] = [
  {
    id: 'profile',
    label: 'Unified Profile',
    title: 'One Login Across Three Divisions',
    summary:
      'A single digital identity connecting travelers, property operators, sustainability leads, and corporate executives across SPC, NatureChain, and Global PMC without duplicated onboarding.',
    capabilities: [
      'Single sign-on with consolidated organization and traveler profile',
      'Role-based access controls separating individual, partner, and corporate views',
      'Consent-based data sharing between independent corporate entities',
    ],
    accessRole: 'Members, Partners & Corporate Clients',
    governanceNote: 'Records remain logically partitioned per legal entity agreement.',
  },
  {
    id: 'partners',
    label: 'Partner Dashboard',
    title: 'Corporate Partnership Coordination',
    summary:
      'Shared workspace where hotel groups, investors, and advisory leads manage joint opportunities, site-visit schedules, and international partner introductions.',
    capabilities: [
      'Joint venture pipeline tracking across India and Vietnam corridors',
      'Integrated booking visibility for executive delegations and retreats',
      'Centralized enquiry routing and shared CRM history',
    ],
    accessRole: 'Global PMC & Hospitality Operators',
    governanceNote: 'Role-gated partner folders protect commercial confidentiality.',
  },
  {
    id: 'impact',
    label: 'Impact Reporting',
    title: 'Sustainability & Resource Tracking',
    summary:
      'Proposed dashboard layer translating energy, water, waste, and sustainable-hospitality checklists into clear reports for property owners and corporate travelers.',
    capabilities: [
      'Property-level environmental assessment checklists',
      'Annual resource-efficiency comparison views',
      'Exportable transparency briefs for ESG-aligned corporate partners',
    ],
    accessRole: 'NatureChain WEB4 & Hotel Owners',
    governanceNote: 'Proposed module subject to NatureChain technical integration.',
  },
  {
    id: 'consultancy',
    label: 'Consultancy Desk',
    title: 'Structured Advisory Requests',
    summary:
      'Unified intake and milestone portal for market-entry studies, legal coordination referrals, hospitality expansion briefs, and multilingual guidance.',
    capabilities: [
      'Multi-division scoping forms routing directly to qualified leads',
      'Milestone sign-off and document exchange logs',
      'Planned multilingual assistant layer for international enquiries',
    ],
    accessRole: 'International Enterprises & Founders',
    governanceNote: 'Separate service agreements apply per engaged division.',
  },
  {
    id: 'academy',
    label: 'Business Academy',
    title: 'Training & Ecosystem Knowledge',
    summary:
      'Integrated learning portal hosting hospitality standards, sustainable operations guides, cross-border entrepreneurship courses, and multilingual workshops.',
    capabilities: [
      'Cohort scheduling and team enrollment tracking',
      'Operational playbooks for eco-resort and wellness partners',
      'Cross-cultural market briefings for expanding hospitality teams',
    ],
    accessRole: 'Operators, Students & Partner Teams',
    governanceNote: 'Independent course enrollment and corporate training billing.',
  },
];

export const REVENUE_STREAMS: RevenueStream[] = [
  {
    id: 'rev-spc',
    division: 'SKY Prosperity Club',
    sources: 'Hotel bookings, travel packages, wellness retreats, and membership services',
    contractStructure: 'Separate hospitality & membership entity agreements',
    cadence: 'Transactional & Annual',
  },
  {
    id: 'rev-naturechain',
    division: 'NatureChain WEB4',
    sources: 'Technology licensing, sustainability assessments, and software subscriptions',
    contractStructure: 'Dedicated technology & advisory statements of work',
    cadence: 'Recurring & Project-Based',
  },
  {
    id: 'rev-globalpmc',
    division: 'Global PMC',
    sources: 'Consulting fees, project management retainers, and corporate service contracts',
    contractStructure: 'Independent consulting engagement letters',
    cadence: 'Retained & Milestone-Based',
  },
  {
    id: 'rev-marketplace',
    division: 'Unified Marketplace',
    sources: 'Service facilitation fees, curated business listings, and enterprise subscriptions',
    contractStructure: 'Clear fee-allocation schedules across participating brands',
    cadence: 'Recurring & Fee-Based',
  },
  {
    id: 'rev-academy',
    division: 'Business Academy',
    sources: 'Professional courses, executive workshops, and hospitality training programs',
    contractStructure: 'Direct enrollment or institutional training contracts',
    cadence: 'Per-Cohort & Licensed',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    timeline: 'Days 1–15',
    title: 'Unified Branding & Cross-Linking',
    action: 'Align umbrella positioning across all three independent web properties and establish clear cross-navigation.',
    milestones: [
      'Confirm umbrella corporate identity and domain architecture',
      'Publish shared ecosystem positioning language across SPC, NatureChain, and Global PMC',
      'Establish cross-referral links preserving each brand’s domain authority',
    ],
    geography: 'Global Digital Presence',
  },
  {
    phase: 'Phase 2',
    timeline: 'Days 16–30',
    title: 'Common Marketplace & Enquiry Intake',
    action: 'Launch the unified SKY Global Marketplace catalog and structured multi-division enquiry routing.',
    milestones: [
      'Publish core service categories spanning travel, wellness, tech, and consulting',
      'Activate consolidated enquiry form with division-level triage',
      'Separate contract and billing templates per service line',
    ],
    geography: 'Cross-Border Online',
  },
  {
    phase: 'Phase 3',
    timeline: 'Days 31–60',
    title: 'SKY Co-Pilot, CRM & Partner Dashboards',
    action: 'Integrate shared digital identity workflows, CRM tracking, and role-based partner access.',
    milestones: [
      'Roll out unified login and consent-based data-sharing architecture',
      'Connect consultancy desk and hospitality partner pipeline views',
      'Complete technical review with NatureChain on sustainability dashboards',
    ],
    geography: 'Shared Platform',
  },
  {
    phase: 'Phase 4',
    timeline: 'Days 61–90',
    title: 'India & Vietnam Integrated Pilots',
    action: 'Run end-to-end pilot engagements combining hospitality partnerships, consulting, and sustainability assessments.',
    milestones: [
      'Execute pilot hotel expansion and corporate retreat briefs',
      'Deliver baseline environmental assessment workflows on pilot properties',
      'Gather client outcomes and refine inter-division handover protocols',
    ],
    geography: 'India · Vietnam',
  },
  {
    phase: 'Phase 5',
    timeline: 'Days 91–180',
    title: 'Regional Expansion Evaluation',
    action: 'Assess operational performance and regulatory readiness before expanding into additional hubs.',
    milestones: [
      'Evaluate partnership pipelines in Thailand and Dubai',
      'Conduct independent legal and compliance review for any regulated RWA concepts',
      'Scale academy workshops and enterprise marketplace subscriptions',
    ],
    geography: 'Thailand · Dubai · Beyond',
  },
];
