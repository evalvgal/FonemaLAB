/** Model: separa una paraula catalana en sons. */
import { PHONEMES, ALIAS_MAP, CLUSTERS, DIGRAPH_LIST } from './phonemeModel.js';

export function tokenizeCatalanWord(raw) {
  const cleaned = (raw || '').toLowerCase().trim();
  const tokens = [];
  let i = 0;

  while (i < cleaned.length) {
    const two = cleaned.slice(i, i + 2);
    const three = cleaned.slice(i, i + 3);

    if (three === 't\'x') {
      tokens.push({ text: 'tx', key: 'tx' });
      i += 3;
      continue;
    }
    if (DIGRAPH_LIST.includes(two) || CLUSTERS[two]) {
      tokens.push({ text: two.toUpperCase(), key: two });
      i += 2;
      continue;
    }

    const ch = cleaned[i];
    if (/[a-zàèéíïòóúüç·'-]/i.test(ch)) {
      if (ch === '·' || ch === '-' || ch === "'") {
        i += 1;
        continue;
      }
      const mapped = PHONEMES[ch] ? ch : (ALIAS_MAP[ch] || ch);
      tokens.push({ text: ch.toUpperCase(), key: mapped });
    }
    i += 1;
  }
  return tokens;
}
