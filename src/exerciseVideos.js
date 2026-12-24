export let exerciseVideos={};
let loading;
export async function loadExerciseVideos(base){
 if(!loading)loading=fetch(base+'exercise-videos.json').then(r=>r.ok?r.json():{}).catch(()=>({}));
 exerciseVideos=await loading;return exerciseVideos;
}
export const exactVideo=e=>exerciseVideos[e.id]??null;
