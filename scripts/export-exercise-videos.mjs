import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync('public/workouts.json','utf8'));
const read=path=>fs.existsSync(path)?JSON.parse(fs.readFileSync(path,'utf8')):{};
const primary=read('data/youtube-search-results.json'),second=read('data/youtube-second-pass.json'),final=read('data/youtube-final-pass.json'),curated=read('data/curated-exercise-videos.json');
const semantic=read('data/youtube-semantic-pass.json'),aliases=read('data/exercise-search-aliases.json');
const videos={},rows=[];
const valid=(e,v)=>{
 if(!v||!/^[\w-]{11}$/.test(v.id)||!(v.duration>0&&v.duration<=60||v.playbackLimit===40))return false;
 const name=e.name.toLowerCase(),title=v.title.toLowerCase();
 const conflicts=['reverse','incline','decline','kneeling','standing','seated','lying','neutral','parallel','hammer','underhand','overhand','wide','narrow','close','single','alternating','alternate'].filter(word=>new RegExp(`\\b${word}\\b`).test(title)&&!new RegExp(`\\b${word}\\b`).test(name));
 return !conflicts.length&&!/\b(vs|versus|alternative|alternatives)\b/i.test(title);
};
for(const e of data){
 const semanticVideo=semantic[e.id]?.status==='matched'?{...semantic[e.id].video,reviewedAlias:aliases[e.id]}:null;
 const candidates=[curated[e.id],semanticVideo,final[e.id]?.video,primary[e.id]?.video,second[e.id]?.video];
 const v=candidates.find(v=>v&&(v===curated[e.id]||v===semanticVideo||valid(e,v)));
 if(v){const start=v.start??0;videos[e.id]={...v,start,end:Math.min(start+60,v.end??(v.playbackLimit===40?start+40:v.duration))};}
 rows.push({exerciseId:e.id,name:e.name,status:videos[e.id]?'matched':'needs-source',url:videos[e.id]?`https://www.youtube.com/watch?v=${v.id}`:'',seconds:videos[e.id]?videos[e.id].end-videos[e.id].start:null});
}
fs.writeFileSync('public/exercise-videos.json',JSON.stringify(videos));
fs.writeFileSync('VIDEO_COVERAGE.json',JSON.stringify({total:data.length,matched:Object.keys(videos).length,needsSource:data.length-Object.keys(videos).length,method:'Curated matches plus automatic exercise-title and duration checks; not a visual review of all videos. Exact-title Shorts without duration metadata and longer exact-name demonstrations use a 40-second embedded playback window.',exercises:rows},null,2));
console.log(`${Object.keys(videos).length}/${data.length} exercise-ID video sources; all playback windows <=60 seconds.`);
