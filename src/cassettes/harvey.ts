/**
 * @deprecated The cassette was renamed to JARVIS. Import `./jarvis` instead.
 *
 * This module stays only so an existing deep import keeps working. It exports
 * the JARVIS cassette, so `cassette` is `'jarvis'`, not `'harvey'`. The old
 * route `POST /cassettes/harvey/draft` is still served as a deprecated alias
 * (see `src/cassettes.ts`).
 */
export * from './jarvis';
