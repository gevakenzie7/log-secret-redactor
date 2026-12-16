import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// The three brief patterns name only ASCII characters, and every
// non-ASCII byte of the UTF-8 input is a non-word byte for them.
// Reading and writing latin1 therefore keeps every byte outside a
// match exactly as it was, while skipping UTF-8 decode/encode work
// (measured ~20% faster than the UTF-8 reference on the practice log).
const name = readdirSync('/input')[0];
if (!name) throw new Error('no input file');
const text = readFileSync('/input/' + name, 'latin1');
const clean = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync('/output/' + name.replace(/\.in$/, '.out'), clean, 'latin1');
