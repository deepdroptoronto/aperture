/**
 * The three commercial editions of Angel Armor Legacy.
 *
 * These are *product editions*. They are not the four internal engine tiers
 * (Platinum, Gold, Silver, Copper), which are shared components of the engine
 * and are described in ARCHITECTURE.md.
 *
 * Only APERTURE is implemented in this repository. JARVIS and LEGACY V3 are
 * commercial editions of DeepDrop Software Inc. and are not part of this source
 * tree. This module records that fact in code so the boundary cannot drift into
 * documentation by accident.
 */
import { EditionUnavailableError } from './errors';

export type EditionId = 'aperture' | 'jarvis' | 'legacy-v3';

/** `implemented` ships here. `commercial` is sold by the company, not this repo. */
export type EditionAvailability = 'implemented' | 'commercial';

export interface Edition {
  readonly id: EditionId;
  /** Public edition name. The third edition is exactly "LEGACY V3". */
  readonly name: string;
  readonly category: string;
  readonly licence: string;
  readonly availability: EditionAvailability;
  readonly inThisRepository: boolean;
  readonly summary: string;
}

export const EDITIONS: readonly Edition[] = Object.freeze([
  Object.freeze({
    id: 'aperture',
    name: 'APERTURE',
    category: 'Free / Open Source Edition',
    licence: 'MIT',
    availability: 'implemented',
    inThisRepository: true,
    summary: 'The free and open-source edition. This repository is its reference implementation.',
  }),
  Object.freeze({
    id: 'jarvis',
    name: 'JARVIS',
    category: 'Professional / Commercial Edition',
    licence: 'Commercial, from DeepDrop Software Inc.',
    availability: 'commercial',
    inThisRepository: false,
    summary: 'The professional and commercial edition. Its features are not documented in this repository.',
  }),
  Object.freeze({
    id: 'legacy-v3',
    name: 'LEGACY V3',
    category: 'Premium / Enterprise Edition',
    licence: 'Commercial, from DeepDrop Software Inc.',
    availability: 'commercial',
    inThisRepository: false,
    summary: 'The premium and enterprise edition. Its features are not documented in this repository.',
  }),
] as const);

/** The edition this source tree builds. */
export const DEFAULT_EDITION: EditionId = 'aperture';

export function isEditionId(value: unknown): value is EditionId {
  return EDITIONS.some((edition) => edition.id === value);
}

/** Looks an edition up by id. Throws `EditionUnavailableError` for an unknown id. */
export function getEdition(id: string): Edition {
  const edition = EDITIONS.find((candidate) => candidate.id === id);
  if (!edition) {
    throw new EditionUnavailableError(
      `Unknown edition "${id}". Known editions: ${EDITIONS.map((candidate) => candidate.id).join(', ')}`,
    );
  }
  return edition;
}

/**
 * Returns the edition only when this repository can actually build it.
 *
 * JARVIS and LEGACY V3 are commercial editions: there is no code for them here,
 * so asking for one is a configuration error, not a silent downgrade.
 */
export function assertEditionImplemented(id: EditionId): Edition {
  const edition = getEdition(id);
  if (edition.availability !== 'implemented') {
    throw new EditionUnavailableError(
      `Edition "${edition.name}" is a commercial edition of DeepDrop Software Inc. and is not part of this repository. ` +
        'This source tree builds APERTURE only.',
    );
  }
  return edition;
}
