// Address of a script or stylesheet in public/ with its content hash as ?v=, so a changed file always gets a new address.
// That lets browsers keep /js/* and /css/* for a week (public/_headers), and nobody has to bump a number by hand.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const seen = new Map();

export function assetUrl(file) {
  if (!seen.has(file)) {
    const bytes = fs.readFileSync(path.join(process.cwd(), 'public', file));
    seen.set(file, `${file}?v=${crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 10)}`);
  }
  return seen.get(file);
}
