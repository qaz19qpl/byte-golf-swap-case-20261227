import { readFileSync, readdirSync, writeFileSync } from 'fs';
const [x] = readdirSync('/input');
const b = readFileSync('/input/' + x);
for (const i in b) {
  const c = b[i] | 32;
  if (96<c&c<123) b[i]^=32;
}
writeFileSync('/output/' + x.slice(0, -2) + 'out', b);
