// Spinal Tap's view of the shared evidence base (evidence/sources/*.yml, read through
// @freeweights/evidence). Every <Source>, <Evidence>, <Tag source> and article `sources` id is a record id.
import { loadRecords, type EvidenceRecord, type Finding, type Grade } from '@freeweights/evidence';
import { parse } from 'yaml';
import cardsRaw from '../data/evidence-cards.yml?raw';

const load = loadRecords();
if (load.problems.length)
  throw new Error(`evidence base has problems:\n${load.problems.map((p) => `${p.file}: ${p.message}`).join('\n')}`);

export type { EvidenceRecord, Finding, Grade };

/** The record for an id; unknown ids fail the build. */
export function record(id: string, where = 'citation'): EvidenceRecord {
  const r = load.byId.get(id);
  if (!r) throw new Error(`${where}: unknown evidence record "${id}"`);
  return r;
}

/** "Kent P, Haines T, O'Sullivan P, et al." for long author lists, the full list otherwise. */
export function authorList(r: EvidenceRecord): string {
  return r.authors.length > 5 ? `${r.authors.slice(0, 3).join(', ')}, et al.` : r.authors.join(', ');
}

/** "Kent" from "Kent P"; an organisation author is shown whole. */
export function firstAuthor(r: EvidenceRecord): string {
  const a = r.authors[0];
  return /^[\p{Lu}][\p{L}'-]+( [\p{Lu}][\p{L}'-]+)* [A-Z]{1,3}$/u.test(a) ? a.replace(/ [A-Z]{1,3}$/, '') : a;
}

/** Replaces Spinal Tap's old tiers one for one: A = copy, B = summarise, C = link. */
export function tier(r: EvidenceRecord): 'A' | 'B' | 'C' {
  return r.licence?.reuse === 'copy' ? 'A' : r.licence?.reuse === 'summarise' ? 'B' : 'C';
}

export const TOPICS = [
  ['treatment', 'Treatment and care'],
  ['imaging', 'Imaging and natural history'],
  ['biomechanics', 'Biomechanics'],
  ['pain-science', 'Pain science'],
  ['training', 'Training'],
  ['return-to-sport', 'Return to sport'],
] as const;
export type Topic = (typeof TOPICS)[number][0];

export const GRADE_ORDER: Grade[] = ['established', 'promising', 'contested', 'speculative', 'convention'];

const DESIGN_NAMES: Record<string, string> = {
  'meta-analysis': 'Meta-analysis', 'umbrella-review': 'Umbrella review', 'systematic-review': 'Systematic review',
  rct: 'RCT', crossover: 'Crossover trial', cohort: 'Cohort study', 'cross-sectional': 'Cross-sectional study',
  mechanistic: 'Lab study', 'narrative-review': 'Narrative review', consensus: 'Consensus statement',
  preprint: 'Preprint', guideline: 'Guideline', textbook: 'Textbook', dataset: 'Dataset', media: 'Web resource',
  other: 'Other',
};
export const designName = (r: EvidenceRecord) => DESIGN_NAMES[r.design] ?? r.design;

/** "Meta-analysis of 38 studies, 1,320 participants." */
export function designText(r: EvidenceRecord): string {
  const { studies, participants } = r.sample;
  const parts = [studies != null && `${studies.toLocaleString('en')} studies`, participants != null && `${participants.toLocaleString('en')} participants`].filter(Boolean);
  return parts.length ? `${designName(r)}: ${parts.join(', ')}.` : `${designName(r)}.`;
}

export interface Card { id: string; topic: Topic; record: EvidenceRecord; finding: Finding }

const topicIds = new Set<string>(TOPICS.map(([t]) => t));
/** Evidence cards: one finding of one record each, listed in src/data/evidence-cards.yml. */
export const cards: Card[] = (parse(cardsRaw) as { id: string; finding: number; topic: string }[]).map((c) => {
  const r = record(c.id, 'evidence-cards.yml');
  const finding = r.findings[c.finding];
  if (!finding) throw new Error(`evidence-cards.yml: ${c.id} has no finding ${c.finding}`);
  if (!topicIds.has(c.topic)) throw new Error(`evidence-cards.yml: ${c.id} has unknown topic ${c.topic}`);
  return { id: c.id, topic: c.topic as Topic, record: r, finding };
});

export function card(id: string): Card {
  const c = cards.find((x) => x.id === id);
  if (!c) throw new Error(`<Evidence id="${id}">: no evidence card for this record (add it to src/data/evidence-cards.yml)`);
  return c;
}
