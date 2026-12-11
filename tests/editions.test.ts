import test from 'node:test';
import assert from 'node:assert/strict';
import { cassetteManifest } from '../src/cassettes';
import {
  assertEditionImplemented,
  DEFAULT_EDITION,
  EDITIONS,
  getEdition,
  isEditionId,
} from '../src/editions';
import { EditionUnavailableError } from '../src/errors';
import { createAperture } from '../src/platinum/engine';
import { startAperture } from './helpers';

test('the three editions are declared in the approved order', () => {
  assert.deepEqual(
    EDITIONS.map((edition) => edition.name),
    ['APERTURE', 'JARVIS', 'LEGACY V3'],
  );
  assert.deepEqual(
    EDITIONS.map((edition) => edition.category),
    ['Free / Open Source Edition', 'Professional / Commercial Edition', 'Premium / Enterprise Edition'],
  );
  assert.equal(EDITIONS[2].name, 'LEGACY V3', 'the third edition is exactly LEGACY V3');
});

test('only APERTURE is implemented in this repository', () => {
  assert.equal(DEFAULT_EDITION, 'aperture');
  assert.equal(getEdition('aperture').availability, 'implemented');
  assert.equal(getEdition('aperture').inThisRepository, true);

  for (const id of ['jarvis', 'legacy-v3'] as const) {
    assert.equal(getEdition(id).availability, 'commercial');
    assert.equal(getEdition(id).inThisRepository, false);
  }
});

test('asking for a commercial edition fails loudly instead of downgrading', () => {
  assert.equal(assertEditionImplemented('aperture').id, 'aperture');

  for (const id of ['jarvis', 'legacy-v3'] as const) {
    assert.throws(() => assertEditionImplemented(id), EditionUnavailableError);
  }
  assert.throws(() => getEdition('nope'), EditionUnavailableError);
});

test('isEditionId narrows only known ids', () => {
  assert.equal(isEditionId('aperture'), true);
  assert.equal(isEditionId('jarvis'), true);
  assert.equal(isEditionId('legacy-v3'), true);
  assert.equal(isEditionId('b1'), false);
  assert.equal(isEditionId(undefined), false);
});

test('the engine refuses to boot as a commercial edition', () => {
  assert.throws(() => createAperture({ manifest: cassetteManifest, edition: 'jarvis' }), EditionUnavailableError);
  assert.throws(() => createAperture({ manifest: cassetteManifest, edition: 'legacy-v3' }), EditionUnavailableError);
});

test('the engine boots as APERTURE and reports it on /health', async (t) => {
  const harness = await startAperture({ manifest: cassetteManifest, edition: 'aperture' });
  t.after(() => harness.close());

  const health = (await (await fetch(`${harness.url}/health`)).json()) as { edition: string; tier: string };
  assert.equal(health.edition, 'aperture');
  assert.equal(health.tier, 'platinum');
});
