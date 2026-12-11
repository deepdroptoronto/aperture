import type { Manifest } from './manifest';

/**
 * The cassette table. This is the only place a route may be declared: if it is
 * not here, the Gold Kernel will refuse to boot.
 *
 * `src/cassettes/` holds the cassette implementations. This file is the
 * manifest, not the implementation directory.
 */
export const cassetteManifest: Manifest = {
  version: 1,
  cassettes: [
    {
      name: 'jarvis',
      moduleId: './cassettes/jarvis',
      routes: [
        { method: 'POST', path: '/cassettes/jarvis/draft' },
        // Deprecated alias for the pre-rename route. Same cassette, same
        // behaviour; remove in a later major release.
        { method: 'POST', path: '/cassettes/harvey/draft' },
      ],
    },
    {
      name: 'ledger',
      moduleId: './cassettes/ledger',
      routes: [{ method: 'POST', path: '/cassettes/ledger/invoices' }],
    },
  ],
};
