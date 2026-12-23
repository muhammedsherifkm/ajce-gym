// Photo-based inventory plus stations confirmed by the owner in "Name Gym Machines".
// Positions are a navigable approximation, not a measured floor plan.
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

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const stations = [];
for (const [category, zone, names] of groups) {
  names.forEach((name, index) => {
    let x, z, rotation;
    if (zone === 'left') {
      const n = stations.filter(s => s.zone === 'left').length;
      x = -12.4 + (n % 3) * 2.75;
      z = -10.7 + Math.floor(n / 3) * 2.7;
      rotation = Math.PI / 2;
    } else if (zone === 'right') {
      const n = stations.filter(s => s.zone === 'right').length;
      x = 6.8 + (n % 3) * 2.75;
      z = -10.7 + Math.floor(n / 3) * 2.7;
      rotation = -Math.PI / 2;
    } else {
      const n = stations.filter(s => s.zone === 'back').length;
      x = -11.4 + (n % 8) * 3.2;
      z = 10.0 - Math.floor(n / 8) * 3.0;
      rotation = Math.PI;
    }
    const uncertain = /upper-body|padded-arm|shoulder-pad|curved-pad|standing leg/.test(name.toLowerCase());
    stations.push({ id: slug(name), name, category, zone, x, z, rotation,
      confidence: uncertain ? 'Type needs on-site confirmation' : 'Identified from photos or owner notes',
      source: index < 0 ? '' : 'Gym photo and video survey, December 2026' });
  });
}

export { stations, groups };
