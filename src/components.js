import {enforceClip} from './clipPlayer.js';
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const brand=base=>`<a class="wordmark" href="${base}" aria-label="AJCE-GYM home"><img class="brand-logo" src="${base}logo.png" alt="AJCE Fitness Club"><span>AJCE-GYM</span></a>`;
const videoFrame=v=>v?`<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?enablejsapi=1&playsinline=1&rel=0&start=${Math.max(0,v.start??0)}&end=${Math.min((v.start??0)+60,v.end??v.duration??60)}" title="${esc(v.title)} demonstration" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`:'';
export function mediaPanel(base,exercises,videos){const video=videos?.[exercises[0]?.id]??null;return `<section class="movement-panel">${exercises.length>1?`<div class="variation-tabs" role="group" aria-label="Choose exercise">${exercises.map((e,i)=>`<button type="button" data-variation="${i}" aria-pressed="${i===0}">${esc(e.id==='0596'?'Chest fly (pecs)':e.id==='0602'?'Reverse fly (rear shoulders)':e.name)}</button>`).join('')}</div>`:''}<div class="media-columns ${video?'':'single-media'}"><div class="gif-canvas">${exercises.length?`<img id="machine-gif" src="${base}${exercises[0].gif}" width="180" height="180" alt="${esc(exercises[0].name)} movement">`:'<span>Machine identification pending</span>'}</div><div class="video-canvas" ${video?'':'hidden'}>${videoFrame(video)}</div></div><div class="media-bottom"><small>GIF © <a href="https://gymvisual.com/" target="_blank" rel="noopener">Gym visual</a><span id="video-credit">${video?` · Video: ${esc(video.by)} · ${video.end-video.start}s clip`:''}</span></small></div></section>`;}
export function bindMedia(base,exercises,videos,onChange){
 enforceClip(document.querySelector('.video-canvas iframe'),videos?.[exercises[0]?.id]);
 document.querySelectorAll('[data-variation]').forEach(button=>button.onclick=()=>{
  const e=exercises[Number(button.dataset.variation)],v=videos?.[e.id];
  const img=document.querySelector('#machine-gif');img.src=base+e.gif;img.alt=e.name;
  const canvas=document.querySelector('.video-canvas');canvas.hidden=!v;canvas.innerHTML=videoFrame(v);
  enforceClip(canvas.querySelector('iframe'),v);
  document.querySelector('.media-columns').classList.toggle('single-media',!v);
  document.querySelector('#video-credit').textContent=v?` · Video: ${v.by} · ${v.end-v.start}s clip`:'';
  document.querySelectorAll('[data-variation]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const url=new URL(location.href);url.searchParams.set('exercise',e.id);history.replaceState(null,'',url);onChange?.(e);
 });
}
