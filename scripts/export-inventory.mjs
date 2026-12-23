import { writeFileSync } from 'node:fs';
import { stations } from '../src/data.js';

const categories=[...new Set(stations.map(s=>s.category))];
const lines=[
  '# AJCE Gym equipment inventory',
  '',
  `**${stations.length} fixed exercise stations** are represented in the 3D preview. This includes bench press stations and hyperextension benches. Dumbbells, loose plates, bars, and ordinary movable benches are shown as fixtures and are not counted.`,
  '',
  'This is a photo and video based count, supplemented by owner notes. Names and positions are approximate until checked on site.',
  '',
  '| Zone | Count |', '| --- | ---: |',
  ...categories.map(c=>`| ${c} | ${stations.filter(s=>s.category===c).length} |`),
  `| **Total** | **${stations.length}** |`,
  ''
];
for(const c of categories){
  lines.push(`## ${c}`,'');
  for(const s of stations.filter(s=>s.category===c))lines.push(`- ${s.name}${s.confidence.startsWith('Type needs')?' (type needs confirmation)':''}`);
  lines.push('');
}
writeFileSync(new URL('../EQUIPMENT.md', import.meta.url),lines.join('\n'));
console.log(`Wrote EQUIPMENT.md with ${stations.length} stations.`);
