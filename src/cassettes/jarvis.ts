import type { Cassette } from '../copper/types';

export type JarvisTone = 'warm' | 'direct' | 'formal';

export interface JarvisPayload {
  to?: string;
  company?: string;
  product?: string;
  notes?: string;
  tone?: JarvisTone;
}

export interface JarvisDraft {
  to: string;
  subject: string;
  body: string;
  tone: JarvisTone;
  draftedBy: 'jarvis';
}

const GREETING: Record<JarvisTone, string> = {
  warm: 'Hope your week is going well.',
  direct: 'Straight to the point:',
  formal: 'I hope this message finds you well.',
};

const CTA: Record<JarvisTone, string> = {
  warm: 'Worth a 20 minute call next week?',
  direct: 'Reply with a time and I will send the invite.',
  formal: 'Would a 20 minute call next week be convenient?',
};

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined;
}

export const cassette = 'jarvis';

/**
 * JARVIS — offline sales-draft cassette.
 *
 * Deterministic string assembly: no model calls, no API keys, no network. It
 * exists to demonstrate the Copper lifecycle — wake, work, sleep — and to show
 * what a cassette looks like. It is a demonstration, not a product.
 *
 * Plain business logic: no routing, no tracking, no gateway code. Everything it
 * keeps in memory lives on this instance, so `teardown()` + module eviction is
 * all that is needed to make it cheap again.
 */
export function create(): Cassette<JarvisPayload, JarvisDraft> {
  // Bounded, instance-scoped cache so repeat payloads do not re-draft.
  const cache = new Map<string, JarvisDraft>();
  const CACHE_LIMIT = 50;

  return {
    handle(payload) {
      const to = text(payload.to) ?? 'there';
      const company = text(payload.company) ?? 'your team';
      const product = text(payload.product) ?? 'the platform';
      const notes = text(payload.notes) ?? 'cutting infrastructure spend without slowing the roadmap';
      const tone: JarvisTone = payload.tone === 'direct' || payload.tone === 'formal' ? payload.tone : 'warm';

      const key = `${to}|${company}|${product}|${notes}|${tone}`;
      const cached = cache.get(key);
      if (cached) {
        return cached;
      }

      const draft: JarvisDraft = {
        to,
        subject: `${product} for ${company}`,
        body: [
          `Hi ${to},`,
          '',
          GREETING[tone],
          '',
          `We built ${product} for teams like ${company}: ${notes}`,
          CTA[tone],
          '',
          '— JARVIS',
        ].join('\n'),
        tone,
        draftedBy: 'jarvis',
      };

      if (cache.size >= CACHE_LIMIT) {
        const oldest = cache.keys().next();
        if (!oldest.done) {
          cache.delete(oldest.value);
        }
      }
      cache.set(key, draft);
      return draft;
    },

    teardown() {
      cache.clear();
    },
  };
}
