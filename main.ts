import { mkdirSync, writeFileSync } from 'node:fs';

const fortune = "At your next standup, the CTO will ask what is blocking you. You will mute him and report progress.";
if (!fortune.trim() || /[\r\n\u2028\u2029]/u.test(fortune) || [...fortune].length > 120) {
  throw new Error('Invalid fortune');
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', fortune, 'utf8');
