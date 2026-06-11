import { generateSearchIndex } from '../lib/search-index';
import fs from 'fs/promises';
import path from 'path';

async function main() {
  console.log('Generating search index...');
  const entries = await generateSearchIndex();
  const outPath = path.join(process.cwd(), 'public', 'search-index.json');
  await fs.writeFile(outPath, JSON.stringify(entries));
  console.log(`Written ${entries.length} entries to ${outPath}`);
}

main().catch(err => { console.error(err); process.exit(1); });
