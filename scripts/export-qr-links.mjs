import { writeFile } from 'node:fs/promises';
import { machines } from '../src/catalog.js';

const csvCell = value => `"${String(value).replaceAll('"','""')}"`;
const rows = [['Number','Machine','Category','QR URL','Verified'],...machines.map(m=>[m.number,m.name,m.category,`https://njansanjay.github.io/ajce-gym/${m.slug}/`,m.verified?'yes':'needs staff check'])];
await writeFile(new URL('../QR_LINKS.csv',import.meta.url),rows.map(row=>row.map(csvCell).join(',')).join('\n')+'\n');
console.log(`Exported ${machines.length} station URLs.`);
