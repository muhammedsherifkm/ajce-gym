import { writeFileSync } from 'node:fs';
import { stations } from '../src/data.js';
writeFileSync(new URL('../blender/stations.json', import.meta.url), JSON.stringify(stations, null, 2));
console.log(`Exported ${stations.length} stations for Blender.`);
