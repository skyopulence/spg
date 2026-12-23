import test from 'node:test';
import assert from 'node:assert/strict';
import { MARKETPLACE_ITEMS, SUPPORT_FLOWS } from '../data/ecosystemData';
import {
  buildConsolidatedBrief,
  filterMarketplaceItems,
  filterSupportFlows,
  toggleShortlistId,
  validateEnquiryForm,
} from './ecosystem';

test('filterSupportFlows returns all flows for "all" and scoped flows for a pillar', () => {
  assert.equal(filterSupportFlows(SUPPORT_FLOWS, 'all').length, 6);

  const natureChainFlows = filterSupportFlows(SUPPORT_FLOWS, 'naturechain');
  assert.equal(natureChainFlows.length, 4);
  for (const flow of natureChainFlows) {
    assert.ok(flow.source === 'naturechain' || flow.target === 'naturechain');
  }
});

test('filterMarketplaceItems filters by category and search query accurately', () => {
  const wellnessOnly = filterMarketplaceItems(MARKETPLACE_ITEMS, 'wellness', '');
  assert.equal(wellnessOnly.length, 1);
  assert.equal(wellnessOnly[0]?.id, 'holistic-wellness');

  const vietnamSearch = filterMarketplaceItems(MARKETPLACE_ITEMS, 'all', 'vietnam');
  assert.equal(vietnamSearch.length, 1);
  assert.equal(vietnamSearch[0]?.id, 'global-business-expansion');

  const emptyResult = filterMarketplaceItems(MARKETPLACE_ITEMS, 'rwa', 'nonexistent');
  assert.equal(emptyResult.length, 0);
});

test('toggleShortlistId adds and removes IDs idempotently', () => {
  const first = toggleShortlistId([], 'holistic-wellness');
  assert.deepEqual(first, ['holistic-wellness']);

  const second = toggleShortlistId(first, 'green-infrastructure');
  assert.deepEqual(second, ['holistic-wellness', 'green-infrastructure']);

  const removed = toggleShortlistId(second, 'holistic-wellness');
  assert.deepEqual(removed, ['green-infrastructure']);
});

test('buildConsolidatedBrief compiles selected services into a clear summary', () => {
  assert.equal(buildConsolidatedBrief(MARKETPLACE_ITEMS, []), '');
  const brief = buildConsolidatedBrief(MARKETPLACE_ITEMS, [
    'holistic-wellness',
    'global-business-expansion',
  ]);
  assert.match(brief, /Holistic Wellness/);
  assert.match(brief, /Global Business Expansion/);
  assert.match(brief, /Global PMC/);
});

test('validateEnquiryForm flags missing/invalid fields and accepts valid enquiries', () => {
  const invalid = validateEnquiryForm({
    fullName: 'A',
    organization: '',
    email: 'invalid-email',
    division: 'All Divisions',
    corridor: 'India – Vietnam',
    brief: 'Short',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.brief);

  const valid = validateEnquiryForm({
    fullName: 'Ananya Mehta',
    organization: 'Lotus Hospitality Group',
    email: 'ananya@lotushospitality.example',
    division: 'Global PMC',
    corridor: 'Vietnam – India',
    brief: 'Exploring a cross-border eco-resort expansion partnership across northern India.',
  });
  assert.deepEqual(valid, {});
});
