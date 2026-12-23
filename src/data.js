// Photo inventory plus stations confirmed by the owner in "Name Gym Machines".
// The placement table follows the three 2026-12-21 walkthroughs. Coordinates
// remain approximate because the footage has no measured dimensions.
const groups = [
  ['Chest & shoulders', 'left', [
    'Red seated chest press', 'Gray fly / reverse fly', 'Red padded-arm pec deck',
    'Red seated upper-body press', 'Red incline chest press', 'White padded-arm chest machine',
    'White shoulder press', 'Red plate-loaded incline press', 'Red plate-loaded decline press',
    'Red flat chest press', 'Flat bench press 1', 'Flat bench press 2',
    'Incline bench press 1', 'Incline bench press 2', 'Decline bench press'
  ]],
  ['Back', 'left', [
    'White lat pulldown', 'Red lat pulldown', 'Red low cable row', 'White low cable row',
    'Gray plate-loaded seated row', 'T-bar row'
  ]],
  ['Arms', 'left', ['Red preacher curl', 'White preacher curl', 'Wrist / forearm station']],
  ['Legs', 'right', [
    'Red plate-loaded seated calf raise', 'Gray plate-loaded seated calf raise',
    'Red standing calf raise', 'Gray shoulder-pad station by aisle',
    'Gray shoulder-pad station by windows', 'Red curved-pad leg station',
    'Red lying leg curl', 'White lying leg curl', 'Red standing leg station',
    'White standing leg station', 'Red leg extension', 'White leg extension',
    'Hack squat', '45-degree leg press 1', '45-degree leg press 2'
  ]],
  ['Core', 'right', [
    'Black / red waist twister', 'White waist twister', 'Plate-loaded abdominal machine',
    'Hyperextension bench 1', 'Hyperextension bench 2'
  ]],
  ['Cables', 'back', [
    'Red / black cable crossover', 'White cable crossover',
    'Black / red cable crossover by windows', 'Compact red dual-arm cable trainer'
  ]],
  ['Pull-up & dip', 'back', [
    'Red assisted pull-up / dip', 'White assisted pull-up / dip', 'Black / red knee raise / dip tower'
  ]],
  ['Smith machines', 'back', ['Black / red Smith machine', 'White Smith machine']],
  ['Cardio & rowers', 'back', [
    'Treadmill', 'Elliptical trainer', 'Upright red mechanical rower', 'Low red mechanical rower'
  ]]
];

// name, x, z, facing degrees, area. The long axis runs from the entrance
// (negative z) to the AJCE mural (positive z); x<0 is the left machine row.
const placements = [
  ['Red seated chest press',-12,-11,90,'Left machine row'],
  ['White lat pulldown',-9,-11,90,'Left machine row'],
  ['White shoulder press',-6,-11,90,'Left machine row'],
  ['White padded-arm chest machine',-12,-8.3,90,'Left machine row'],
  ['White low cable row',-9,-8.3,90,'Left machine row'],
  ['Gray fly / reverse fly',-6,-8.3,90,'Left machine row'],
  ['Red padded-arm pec deck',-12,-5.6,90,'Left machine row'],
  ['Red lat pulldown',-9,-5.6,90,'Left machine row'],
  ['Red seated upper-body press',-6,-5.6,90,'Left machine row'],
  ['Red incline chest press',-12,-2.9,90,'Left machine row'],
  ['Red low cable row',-9,-2.9,90,'Left machine row'],
  ['Red plate-loaded incline press',-6,-2.9,90,'Left machine row'],
  ['Red plate-loaded decline press',-12,-.2,90,'Left machine row'],
  ['Gray plate-loaded seated row',-9,-.2,90,'Left machine row'],
  ['Red flat chest press',-6,-.2,90,'Left machine row'],
  ['Flat bench press 1',-12,2.5,90,'Bench area'],
  ['Flat bench press 2',-9,2.5,90,'Bench area'],
  ['Incline bench press 1',-6,2.5,90,'Bench area'],
  ['Incline bench press 2',-12,5.2,90,'Bench area'],
  ['Decline bench press',-9,5.2,90,'Bench area'],
  ['T-bar row',-6,5.2,90,'Bench area'],
  ['Red preacher curl',-12,7.9,90,'Rear strength area'],
  ['White preacher curl',-9,7.9,90,'Rear strength area'],
  ['Wrist / forearm station',-6,7.9,90,'Rear strength area'],

  ['Red plate-loaded seated calf raise',6,-11,-90,'Right machine row'],
  ['Gray plate-loaded seated calf raise',9,-11,-90,'Right machine row'],
  ['Red standing calf raise',12,-11,-90,'Right machine row'],
  ['Gray shoulder-pad station by aisle',6,-8.3,-90,'Right machine row'],
  ['Gray shoulder-pad station by windows',9,-8.3,-90,'Right machine row'],
  ['Red curved-pad leg station',12,-8.3,-90,'Right machine row'],
  ['Red lying leg curl',6,-5.6,-90,'Right machine row'],
  ['White lying leg curl',9,-5.6,-90,'Right machine row'],
  ['Red standing leg station',12,-5.6,-90,'Right machine row'],
  ['White standing leg station',6,-2.9,-90,'Right machine row'],
  ['Red leg extension',9,-2.9,-90,'Right machine row'],
  ['White leg extension',12,-2.9,-90,'Right machine row'],
  ['Hack squat',6,-.2,-90,'Right machine row'],
  ['45-degree leg press 1',9,-.2,-90,'Right machine row'],
  ['45-degree leg press 2',12,-.2,-90,'Right machine row'],
  ['Black / red waist twister',6,2.5,-90,'Right machine row'],
  ['White waist twister',9,2.5,-90,'Right machine row'],
  ['Plate-loaded abdominal machine',12,2.5,-90,'Right machine row'],
  ['Hyperextension bench 1',6,5.2,-90,'Free-weight edge'],
  ['Hyperextension bench 2',9,5.2,-90,'Free-weight edge'],

  ['Red / black cable crossover',-3,-10,0,'Central machines'],
  ['White cable crossover',3,-10,0,'Central machines'],
  ['Black / red cable crossover by windows',-3,-4,0,'Central machines'],
  ['Compact red dual-arm cable trainer',3,-4,0,'Central machines'],
  ['Red assisted pull-up / dip',-3,-7,0,'Central machines'],
  ['White assisted pull-up / dip',3,-7,0,'Central machines'],
  ['Black / red knee raise / dip tower',-3,3,0,'Central machines'],
  ['Black / red Smith machine',3,3,0,'Central machines'],
  ['White Smith machine',-3,6,0,'Central machines'],
  ['Treadmill',3,6,0,'Central machines'],
  ['Elliptical trainer',-3,9,0,'Rear machines'],
  ['Upright red mechanical rower',3,9,0,'Rear machines'],
  ['Low red mechanical rower',-3,11.6,0,'Rear machines']
];
const byName = new Map(placements.map(([name,x,z,degrees,zone]) =>
  [name,{x,z,rotation:degrees*Math.PI/180,zone}]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const stations=[];
for(const [category,,names] of groups){
  for(const name of names){
    const position=byName.get(name);
    if(!position)throw new Error(`No walkthrough placement for ${name}`);
    const uncertain=/upper-body|padded-arm|shoulder-pad|curved-pad|standing leg/.test(name.toLowerCase());
    stations.push({id:slug(name),name,category,...position,
      confidence:uncertain?'Type needs on-site confirmation':'Identified from photos or owner notes',
      source:'Gym walkthroughs and photo survey, December 2026'});
  }
}
if(stations.length!==placements.length)throw new Error('Walkthrough placement list contains an unmatched station');

export { stations, groups };
