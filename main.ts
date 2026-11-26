import { mkdirSync, writeFileSync } from 'node:fs';

const fortune = "Your next deploy will earn you the same title as the CEO: co-defendant.";
if (!fortune.trim() || /[\r\n\u2028\u2029]/u.test(fortune) || [...fortune].length > 120) {
  throw new Error('Invalid fortune');
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', fortune, 'utf8');
