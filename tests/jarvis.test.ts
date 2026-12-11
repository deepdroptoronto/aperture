import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { CassetteRuntime } from '../src/copper/loader';
import type { CassetteRequest } from '../src/copper/types';
import { cassette as jarvisName, create as createJarvis } from '../src/cassettes/jarvis';
import type { JarvisDraft, JarvisPayload } from '../src/cassettes/jarvis';

const cassettesDir = path.join(__dirname, '..', 'src', 'cassettes');
const jarvisPath = require.resolve(path.join(cassettesDir, 'jarvis.js'));

function request(): CassetteRequest {
  return { cassette: 'jarvis', route: { cassette: 'jarvis', method: 'POST', path: '/cassettes/jarvis/draft' }, headers: {} };
}

const payload: JarvisPayload = {
  to: 'dana@acme.test',
  company: 'Acme Logistics',
  product: 'Aperture',
  notes: 'halving memory spend',
};

test('the cassette is registered as jarvis', () => {
  assert.equal(jarvisName, 'jarvis');
});

test('the draft is deterministic and carries the jarvis identity', () => {
  const cassette = createJarvis();
  const first = cassette.handle(payload, request()) as JarvisDraft;
  const second = cassette.handle(payload, request()) as JarvisDraft;

  assert.equal(first.draftedBy, 'jarvis');
  assert.equal(first.to, 'dana@acme.test');
  assert.equal(first.subject, 'Aperture for Acme Logistics');
  assert.match(first.body, /halving memory spend/);
  assert.match(first.body, /— JARVIS$/);
  assert.deepEqual(first, second, 'the same payload must produce the same draft');
  assert.equal(first, second, 'a repeat payload is served from the instance cache');
});

test('tone changes the wording but not the shape', () => {
  const cassette = createJarvis();
  const warm = cassette.handle({ ...payload, tone: 'warm' }, request()) as JarvisDraft;
  const formal = cassette.handle({ ...payload, tone: 'formal' }, request()) as JarvisDraft;
  const direct = cassette.handle({ ...payload, tone: 'direct' }, request()) as JarvisDraft;

  assert.equal(warm.tone, 'warm');
  assert.equal(formal.tone, 'formal');
  assert.equal(direct.tone, 'direct');
  assert.notEqual(warm.body, formal.body);
  assert.notEqual(warm.body, direct.body);
  assert.equal(warm.subject, formal.subject);
});

test('missing fields fall back instead of throwing', () => {
  const cassette = createJarvis();
  const draft = cassette.handle({}, request()) as JarvisDraft;

  assert.equal(draft.to, 'there');
  assert.equal(draft.tone, 'warm');
  assert.match(draft.subject, /the platform for your team/);
});

test('teardown clears the instance cache', async () => {
  const runtime = new CassetteRuntime({ rootDir: cassettesDir });
  const first = (await runtime.invoke('jarvis', './jarvis', payload, request())) as JarvisDraft;

  assert.equal(await runtime.sleep('jarvis'), true);
  assert.equal(require.cache[jarvisPath], undefined, 'the module is evicted on sleep');

  const second = (await runtime.invoke('jarvis', './jarvis', payload, request())) as JarvisDraft;
  assert.deepEqual(second, first, 'a fresh instance rebuilds the same draft');
  assert.notEqual(second, first, 'the cache did not survive teardown');

  await runtime.close();
});

test('the cassette makes no network calls and reads no credentials', () => {
  const source = readFileSync(jarvisPath, 'utf8');

  for (const forbidden of ['fetch(', 'node:http', 'node:https', 'axios', 'process.env', 'OPENAI']) {
    assert.equal(source.includes(forbidden), false, `jarvis must not use ${forbidden}`);
  }
});
