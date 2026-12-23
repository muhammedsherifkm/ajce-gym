// Public YouTube embeds for exercise reference. The filmed unit may differ from
// AJCE equipment. Do not reuse a demonstration for an unidentified station.
const watch = id => `https://www.youtube.com/watch?v=${id}`;

export const demoVideos = {
  chestPress: { id:'CIykDiF4sfg', title:'Seated chest press', by:'PureGym' },
  flyReverse: { id:'jWOwdMdtAfk', title:'Reverse pec deck', by:'Kaylee Jollota', also:[{id:'eGjt4lk6g34',title:'Chest fly direction',by:'PureGym'}] },
  pecDeck: { id:'eGjt4lk6g34', title:'Chest fly machine', by:'PureGym' },
  inclineChest: { id:'ycJk61Olw1Q', title:'Incline machine chest press', by:'Live Lean TV' },
  shoulderPress: { id:'TnhIyp4kmO8', title:'Shoulder press machine', by:'PureGym' },
  declineChest: { id:'Uf545BwgtY4', title:'Plate loaded decline press', by:'Life Fitness / Hammer Strength' },
  flatBench: { id:'CjHIKDQ4RQo', title:'Barbell bench press', by:'PureGym' },
  inclineBench: { id:'BjGLs6KGWUc', title:'Incline barbell bench press', by:'NASM' },
  declineBench: { id:'XP-Gc02eUFI', title:'Decline barbell bench press', by:'Live Lean TV' },
  latPulldown: { id:'JGeRYIZdojU', title:'Lat pulldown', by:'PureGym' },
  lowRow: { id:'lJoozxC0Rns', title:'Seated cable row', by:'PureGym' },
  plateRow: { id:'IInLlVU7QrA', title:'Plate loaded seated row', by:'Snap Fitness' },
  tbarRow: { id:'mrTz8JVjF8U', title:'T-bar row machine', by:'Gerardi Performance' },
  preacherCurl: { id:'dnJ1vNlhzHY', title:'Preacher curl machine', by:'Max Euceda' },
  forearm: { id:'js6Z2yvgrG4', title:'Wrist curls on machine', by:'BODYLINE ACADEMY' },
  seatedCalf: { id:'3ZRe_QpvRPg', title:'Seated calf raise', by:'PureGym' },
  standingCalf: { id:'B30JglFGx8Y', title:'Standing calf raise machine', by:'Ryan Jewers' },
  lyingLegCurl: { id:'SbSNUXPRkc8', title:'Lying leg curl', by:'PureGym' },
  legExtension: { id:'4ZDm5EbiFI8', title:'Leg extension', by:'PureGym' },
  hackSquat: { id:'scs5XcsZuc8', title:'Hack squat machine', by:'PureGym' },
  legPress: { id:'q4W4_VJbKW0', title:'45 degree leg press', by:'PureGym' },
  waistTwister: { id:'97boSjZ0erk', title:'Rotary torso machine', by:'Tri Cities Gold’s Gym' },
  abCrunch: { id:'otN6V8TsnL8', title:'Abdominal crunch machine', by:'Carbon Gym' },
  hyperextension: { id:'osj4gCzJuVI', title:'45 degree back extension', by:'Fitonomy' },
  cableFly: { id:'XY6JrX1wyxk', title:'Cable crossover', by:'NASM' },
  cableTrainer: { id:'r2OsxncBdg0', title:'Dual adjustable pulley setup', by:'Gymleco' },
  assistedPullup: { id:'wFj808u2HWU', title:'Assisted pull-up machine', by:'PureGym', also:[{id:'iw_vFukjqnA',title:'Assisted dip movement',by:'Colossus Fitness'}] },
  kneeRaise: { id:'JO85XZqDgEY', title:'Knee raise and dip tower', by:'eHowFitness' },
  smith: { id:'ixKXJr1ltxM', title:'Smith machine setup and use', by:'Fitness 19' },
  treadmill: { id:'HxsFneJFM2c', title:'Treadmill setup and use', by:'PureGym' },
  elliptical: { id:'yISC2qwdh9I', title:'Cross trainer setup and use', by:'PureGym' },
  rower: { id:'fJeB8qsJyh4', title:'Seated mechanical row example', by:'Ark Fit', note:'The AJCE rower design needs an on-site check before copying this stroke.' }
};

export const videoFor = machine => {
  const base=demoVideos[machine.family];
  return machine.verified && base ? {...base,url:watch(base.id)} : null;
};
