import { stations } from './data.js';

// The physical-station inventory is the source of truth for QR addresses.
// Equivalent stations keep separate URLs so their stickers never collide.
const familyByName = {
  'Red seated chest press':'chestPress',
  'Gray fly / reverse fly':'flyReverse',
  'Red padded-arm pec deck':'pecDeck',
  'Red seated upper-body press':'unverified',
  'Red incline chest press':'inclineChest',
  'White padded-arm chest machine':'unverified',
  'White shoulder press':'shoulderPress',
  'Red plate-loaded incline press':'inclineChest',
  'Red plate-loaded decline press':'declineChest',
  'Red flat chest press':'chestPress',
  'Flat bench press 1':'flatBench',
  'Flat bench press 2':'flatBench',
  'Incline bench press 1':'inclineBench',
  'Incline bench press 2':'inclineBench',
  'Decline bench press':'declineBench',
  'White lat pulldown':'latPulldown',
  'Red lat pulldown':'latPulldown',
  'Red low cable row':'lowRow',
  'White low cable row':'lowRow',
  'Gray plate-loaded seated row':'plateRow',
  'T-bar row':'tbarRow',
  'Red preacher curl':'preacherCurl',
  'White preacher curl':'preacherCurl',
  'Wrist / forearm station':'forearm',
  'Red plate-loaded seated calf raise':'seatedCalf',
  'Gray plate-loaded seated calf raise':'seatedCalf',
  'Red standing calf raise':'standingCalf',
  'Gray shoulder-pad station by aisle':'unverified',
  'Gray shoulder-pad station by windows':'unverified',
  'Red curved-pad leg station':'unverified',
  'Red lying leg curl':'lyingLegCurl',
  'White lying leg curl':'lyingLegCurl',
  'Red standing leg station':'unverified',
  'White standing leg station':'unverified',
  'Red leg extension':'legExtension',
  'White leg extension':'legExtension',
  'Hack squat':'hackSquat',
  '45-degree leg press 1':'legPress',
  '45-degree leg press 2':'legPress',
  'Black / red waist twister':'waistTwister',
  'White waist twister':'waistTwister',
  'Plate-loaded abdominal machine':'abCrunch',
  'Hyperextension bench 1':'hyperextension',
  'Hyperextension bench 2':'hyperextension',
  'Red / black cable crossover':'cableFly',
  'White cable crossover':'cableFly',
  'Black / red cable crossover by windows':'cableFly',
  'Compact red dual-arm cable trainer':'cableTrainer',
  'Red assisted pull-up / dip':'assistedPullup',
  'White assisted pull-up / dip':'assistedPullup',
  'Black / red knee raise / dip tower':'kneeRaise',
  'Black / red Smith machine':'smith',
  'White Smith machine':'smith',
  'Treadmill':'treadmill',
  'Elliptical trainer':'elliptical',
  'Upright red mechanical rower':'rower',
  'Low red mechanical rower':'rower'
};

const slugOverrides = {
  'Red padded-arm pec deck':'pecdeck',
  'Red / black cable crossover':'cablefly',
  'White cable crossover':'cablefly-white',
  'Black / red cable crossover by windows':'cablefly-window',
  'Compact red dual-arm cable trainer':'dual-cable-trainer',
  '45-degree leg press 1':'legpress-1',
  '45-degree leg press 2':'legpress-2',
  'Treadmill':'treadmill',
  'Elliptical trainer':'elliptical'
};

const machines=stations.map((station,index)=>({
  ...station,
  name:station.name.replace(/\b(?:black|red|white|gray)\b\s*(?:\/\s*)?/gi,'').replace(/\s+/g,' ').trim().replace(/^./,c=>c.toUpperCase()),
  number:index+1,
  slug:slugOverrides[station.name] ?? station.id,
  family:familyByName[station.name],
  verified:familyByName[station.name]!=='unverified',
  variation:/plate-loaded/i.test(station.name)?'Plate loaded':/weight stack|cable|pulldown/i.test(station.name)?'Selectorized / cable':/bench press/i.test(station.name)?'Barbell bench':'Gym station'
}));

if(machines.some(m=>!m.family))throw new Error('Every station needs a guide family');
if(new Set(machines.map(m=>m.slug)).size!==machines.length)throw new Error('Every station needs a unique QR address');
export { machines };
