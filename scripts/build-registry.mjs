import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRegistry, REGISTRY_FILE } from './validate.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reg = buildRegistry(root);
fs.writeFileSync(path.join(root, REGISTRY_FILE), JSON.stringify(reg, null, 2) + '\n');
console.log(`Registry ditulis: ${reg.assets.length} aset.`);
