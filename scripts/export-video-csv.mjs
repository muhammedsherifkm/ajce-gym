import fs from 'node:fs';
const coverage=JSON.parse(fs.readFileSync('VIDEO_COVERAGE.json','utf8'));
const cell=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const rows=[['Exercise ID','Workout name','Video URL','Playback seconds','Status'],...coverage.exercises.map(e=>[e.exerciseId,e.name,e.url,e.seconds,e.status])];fs.writeFileSync('EXERCISE_VIDEO_LINKS.csv',rows.map(r=>r.map(cell).join(',')).join('\n')+'\n');
