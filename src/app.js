import QRCode from 'qrcode';
import { machines } from './catalog.js';
import { guides } from './guides.js';
import { motionSvg } from './motion.js';
import { videoLinks } from './videoLinks.js';
import { videoFor } from './demoVideos.js';
import workoutMatches from './workoutMatches.json';
import { renderLibrary, renderWorkout } from './library.js';
import { brand, mediaPanel, bindMedia } from './components.js';
import {loadExerciseVideos} from './exerciseVideos.js';
import './guide.css';
const matchedVideos=await loadExerciseVideos(import.meta.env.BASE_URL);

const app=document.getElementById('app');
const BASE=import.meta.env.BASE_URL;
const PUBLIC_BASE='https://njansanjay.github.io/ajce-gym/';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=m=>`${BASE}${m.slug}/`;
const publicHref=m=>`${PUBLIC_BASE}${m.slug}/`;
const slugFromPath=()=>{const p=location.pathname.replace(/\/+$/,'').split('/').filter(Boolean);return p.at(-1)==='ajce-gym'?null:p.at(-1);};
const current=machines.find(m=>m.slug===slugFromPath());
const marks={'Chest & shoulders':'↗','Back':'↙','Arms':'⌁','Legs':'╱','Core':'◎','Cables':'⟷','Pull-up & dip':'↑','Smith machines':'▥','Cardio & rowers':'∞'};
let favorites=new Set(JSON.parse(localStorage.getItem('ajce-favorites')||'[]'));
const saveFavorites=()=>localStorage.setItem('ajce-favorites',JSON.stringify([...favorites]));

function header(){return `<header class="site-header">${brand(BASE)}<div class="header-center">FORM MADE SIMPLE. ONE MOVEMENT AT A TIME.</div><nav><a href="${BASE}exercise/">1,324 workouts ↗</a><a href="${BASE}machines/#machines">Machines ↗</a><a href="${BASE}#how-it-works">How it works ↗</a></nav></header>`;}
function footer(){return `<footer class="footer"><div class="footer-logo">AJCE-GYM</div><p>Built for the machines in our gym. Start light and ask a trainer whenever setup is unclear.</p><div><a href="${BASE}">All machines</a><a href="${BASE}#how-it-works">How it works</a><a href="https://www.acefitness.org/resources/everyone/exercise-library/" target="_blank" rel="noopener noreferrer">Exercise reference ↗</a></div><small>Reference videos show the exercise. AJCE machine setup may differ.</small></footer>`;}
function card(m){const g=guides[m.family];return `<article class="machine-card" data-category="${esc(m.category)}" data-search="${esc((m.name+' '+m.category+' '+g.label).toLowerCase())}"><div class="card-top"><span class="card-no">${String(m.number).padStart(2,'0')} / 57</span><button class="favorite ${favorites.has(m.slug)?'is-favorite':''}" type="button" data-favorite="${esc(m.slug)}" aria-label="${favorites.has(m.slug)?'Remove from':'Add to'} saved machines">${favorites.has(m.slug)?'♥':'♡'}</button></div><a class="card-link" href="${href(m)}"><div class="card-symbol machine-thumbnail">${workoutMatches[m.family]?.[0]?`<img src="${BASE}thumbnails/${workoutMatches[m.family][0].id}.png" alt="${esc(m.name)}" width="180" height="180" loading="lazy">`:`<img src="${BASE}station-photos/${m.number}.jpg" alt="${esc(m.name)} in AJCE gym" width="180" height="180" loading="lazy">`}</div><div class="card-content"><span class="pill">${esc(m.category)}</span><h3>${esc(m.name)}</h3><p>${esc(g.label)} · ${esc(m.zone)}</p><span class="card-cta">Open guide <b>↗</b></span></div></a></article>`;}

function renderHome(){
  document.title='AJCE-GYM — Know your machine';
  const categories=['All',...new Set(machines.map(m=>m.category))];
  app.innerHTML=`${header()}<main>
    <section class="home-hero"><div class="hero-wave hero-wave-a"></div><div class="hero-wave hero-wave-b"></div><div class="hero-content"><span class="eyebrow dark"><span class="spark">✳</span> YOUR GYM, EXPLAINED.</span><h1>KNOW YOUR<br><em>MACHINE.</em></h1><p>Simple setup. Clear movement. Common mistakes to skip. One guide for every station on the floor.</p><div class="hero-actions"><a href="#machines" class="button button-dark">Explore 57 machines <span>↗</span></a><a href="${BASE}exercise/" class="text-button">Browse all 1,324 workouts ↗</a></div></div><div class="hero-preview"><div class="window-bar"><span>the form lab</span><span>− &nbsp; □ &nbsp; ×</span></div><div class="preview-inner"><span class="eyebrow light">01 / 57 · START HERE</span><div class="preview-motion"><iframe class="home-preview-video" src="https://www.youtube-nocookie.com/embed/CIykDiF4sfg?autoplay=1&mute=1&loop=1&playlist=CIykDiF4sfg&playsinline=1&controls=1" title="Seated chest press demonstration by PureGym" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><div class="preview-caption"><strong>Better reps start with better setup.</strong><span>Every machine has a place to begin.</span></div><a href="${BASE}red-seated-chest-press/" class="preview-link">Meet the chest press <b>↗</b></a></div></div><div class="hero-corner">SCAN. LEARN. MOVE.</div></section>
    <section class="intro-strip" id="how-it-works"><div><span>✳</span><h2>One scan.<br>One clear answer.</h2></div><p>Each physical machine has its own address. Scan its QR code, check the setup, watch the exercise GIF, and read what to avoid before your first rep.</p><div class="steps-mini"><span>01 &nbsp; SCAN</span><span>02 &nbsp; SET UP</span><span>03 &nbsp; MOVE</span></div></section>
    <section class="directory" id="machines"><div class="section-head"><div><span class="eyebrow dark">THE MACHINE DIRECTORY</span><h2>Find your station.</h2><p><strong id="visible-count">57</strong> physical stations · distinct QR addresses · <span id="saved-count">${favorites.size}</span> saved</p></div><div class="search-box"><span>⌕</span><input id="machine-search" type="search" autocomplete="off" placeholder="Search machines" aria-label="Search machines"><kbd>/</kbd></div></div><div id="filter-list" class="filter-list">${categories.map((c,i)=>`<button type="button" data-filter="${esc(c)}" class="filter-chip ${i===0?'selected':''}">${esc(c)}</button>`).join('')}<button type="button" data-filter="Saved" class="filter-chip">♥ Saved</button></div><div class="directory-state"><span id="result-label">SHOWING ALL MACHINES</span><span id="sort-label">57 GUIDES ↘</span></div><div id="card-grid" class="card-grid">${machines.map(card).join('')}</div><div id="empty-state" class="empty-state" hidden><span>⌕</span><h3>Nothing here yet.</h3><p>Try a different machine name or clear the filters.</p><button id="clear-filters" type="button">Show all machines</button></div></section>
  </main>${footer()}`;
  let filter='All',query='';
  const update=()=>{let visible=0;document.querySelectorAll('.machine-card').forEach(el=>{const matchText=el.dataset.search.includes(query),matchCat=filter==='All'||(filter==='Saved'?favorites.has(el.querySelector('[data-favorite]').dataset.favorite):el.dataset.category===filter);const show=matchText&&matchCat;el.hidden=!show;if(show)visible++;});$('#visible-count').textContent=visible;$('#sort-label').textContent=`${visible} GUIDES ↘`;$('#result-label').textContent=filter==='All'?'SHOWING ALL MACHINES':`SHOWING ${filter.toUpperCase()}`;$('#empty-state').hidden=visible!==0;$('#saved-count').textContent=favorites.size;};
  $('#machine-search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();update();});
  $('#filter-list').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x===b));update();});
  $('#clear-filters').addEventListener('click',()=>{filter='All';query='';$('#machine-search').value='';document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x.dataset.filter==='All'));update();});
  app.addEventListener('click',e=>{const b=e.target.closest('[data-favorite]');if(!b)return;e.preventDefault();const slug=b.dataset.favorite;if(favorites.has(slug))favorites.delete(slug);else favorites.add(slug);saveFavorites();b.classList.toggle('is-favorite');b.textContent=favorites.has(slug)?'♥':'♡';b.setAttribute('aria-label',`${favorites.has(slug)?'Remove from':'Add to'} saved machines`);update();});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement?.tagName!=='INPUT'){e.preventDefault();$('#machine-search').focus();}});
}

function unitNote(m){
  if(!m.verified)return 'This machine’s exercise type has not been confirmed from the photos. Ask AJCE staff to identify and demonstrate it before use.';
  if(/plate-loaded/i.test(m.name))return 'Load both sides equally and check the machine’s plate stops or collars.';
  if(/bench press/i.test(m.name))return 'Use a spotter or correctly set safety catches for this barbell station.';
  if(/assisted/i.test(m.name))return 'More counterweight on this machine means more assistance.';
  if(/leg press/i.test(m.name))return 'Check the sled lock and safety stops on this exact unit.';
  if(/cable/i.test(m.name))return 'Check the handle clips and pulley height on this exact cable unit.';
  return 'Check the seat, pad, and pin settings on this exact unit before adding load.';
}
function youtubeEmbed(url){if(!url)return null;try{const u=new URL(url);let id;if(u.hostname==='youtu.be')id=u.pathname.slice(1);else if(u.hostname==='youtube.com'||u.hostname==='www.youtube.com')id=u.pathname.startsWith('/shorts/')?u.pathname.split('/')[2]:u.searchParams.get('v');if(!id||!/^[A-Za-z0-9_-]{11}$/.test(id))return null;return `https://www.youtube-nocookie.com/embed/${id}`;}catch{return null;}}
function related(m){return machines.filter(x=>x.slug!==m.slug&&(x.family===m.family||x.category===m.category)).slice(0,4);}
async function openQr(m){const overlay=$('#qr-overlay');const url=publicHref(m);const svg=await QRCode.toString(url,{type:'svg',margin:2,width:256,color:{dark:'#1e1b1b',light:'#ffffff'}});$('#qr-art').innerHTML=svg;$('#qr-url').textContent=url;$('#qr-download').onclick=()=>{const blob=new Blob([svg],{type:'image/svg+xml'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`ajce-${m.slug}-qr.svg`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};overlay.hidden=false;$('#qr-close').focus();}
function renderMachine(m){
  const g=guides[m.family];if(!g)throw new Error(`Missing guide for ${m.name}`);
  document.title=`${m.name} | AJCE-GYM guide`;
  const selectedId=new URLSearchParams(location.search).get('exercise');
  const gifs=m.verified?[...(workoutMatches[m.family]??[])].sort((a,b)=>(b.id===selectedId)-(a.id===selectedId)):[];
  const reference=videoFor(m);
  const chosenVideo=videoLinks[m.slug]??reference?.url;
  const video=youtubeEmbed(chosenVideo);
  const videoId=video?.split('/').at(-1);
  const loopingVideo=video?`${video}?autoplay=1&mute=1&loop=1&playlist=${videoId}&playsinline=1&controls=1&rel=0`:null;
  app.innerHTML=`${header()}<main class="guide-main"><div class="breadcrumbs"><a href="${BASE}">All machines</a><span>›</span><a href="${BASE}machines/#machines">${esc(m.category)}</a><span>›</span><strong>${esc(m.name)}</strong></div><section class="guide-hero"><div class="guide-hero-copy"><span class="eyebrow light"><span class="spark">✳</span> MACHINE ${String(m.number).padStart(2,'0')} / 57</span><div class="guide-category">${esc(m.category)} <span>↗</span> ${esc(m.variation)}</div><h1>${esc(m.name)}<span class="period">.</span></h1><p>${esc(g.muscles)}</p><div class="guide-actions"><button id="show-qr" class="button button-peach" type="button">Get machine QR <span>▦</span></button><button id="copy-link" class="button button-outline" type="button">Copy link <span>↗</span></button><button class="favorite favorite-page ${favorites.has(m.slug)?'is-favorite':''}" type="button" id="save-machine" aria-label="Save machine">${favorites.has(m.slug)?'♥':'♡'}</button></div></div></section>${mediaPanel(BASE,gifs,matchedVideos)}
    <div class="under-hero"><span>01 &nbsp; FIND THE MACHINE</span><span>02 &nbsp; SET IT UP</span><span>03 &nbsp; MOVE WITH CONTROL</span></div>
    <section class="guide-body"><div class="guide-primary"><div class="section-title"><span class="eyebrow dark">01 / THE SETUP</span><h2>Before the first rep.</h2></div><div class="instruction-list">${g.setup.map((s,i)=>`<div class="instruction"><span>${String(i+1).padStart(2,'0')}</span><p>${esc(s)}</p></div>`).join('')}</div><div class="section-title move-title"><span class="eyebrow dark">02 / THE MOVEMENT</span><h2>Make every rep count.</h2></div><div class="instruction-list">${g.steps.map((s,i)=>`<div class="instruction"><span>${String(i+1).padStart(2,'0')}</span><p>${esc(s)}</p></div>`).join('')}</div><div class="coach-cue"><span>✳ &nbsp; COACH'S CUE</span><strong>${esc(g.cue)}</strong></div></div><aside class="guide-aside"><div class="mistake-panel"><span class="eyebrow light">03 / WATCH OUT FOR</span><h2>Common mistakes.</h2><ul>${g.mistakes.map((s,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span>${esc(s)}</li>`).join('')}</ul></div><div class="unit-panel"><span class="eyebrow dark">THIS EXACT STATION</span><p>${esc(unitNote(m))}</p><div class="unit-id"><span>STATION</span><code>${String(m.number).padStart(2,'0')}</code></div></div></aside></section>
    <section class="more-machines"><div class="section-head"><div><span class="eyebrow dark">KEEP EXPLORING</span><h2>Nearby in the directory.</h2></div><a href="${BASE}machines/#machines" class="text-button">See all 57 ↗</a></div><div class="related-grid">${related(m).map(x=>`<a href="${href(x)}"><span>${String(x.number).padStart(2,'0')} / ${esc(x.category)}</span><strong>${esc(x.name)}</strong><b>↗</b></a>`).join('')}</div></section>
  </main>${footer()}<div id="qr-overlay" class="qr-overlay" hidden><div class="qr-dialog" role="dialog" aria-modal="true" aria-label="Machine QR code"><button id="qr-close" class="qr-close" type="button" aria-label="Close QR code">×</button><span class="eyebrow dark">SCAN THIS STATION</span><h2>${esc(m.name)}</h2><div id="qr-art" class="qr-art"></div><p id="qr-url"></p><button id="qr-download" type="button" class="button button-dark">Download QR as SVG ↓</button><small>Print and attach this code to this machine only.</small></div></div><div id="toast" role="status" aria-live="polite"></div>`;
  bindMedia(BASE,gifs,matchedVideos);
  $('#show-qr').onclick=()=>openQr(m);
  $('#qr-close').onclick=()=>{$('#qr-overlay').hidden=true;};
  $('#qr-overlay').onclick=e=>{if(e.target.id==='qr-overlay')e.currentTarget.hidden=true;};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#qr-overlay').hidden=true;});
  $('#copy-link').onclick=async()=>{try{await navigator.clipboard.writeText(publicHref(m));const t=$('#toast');t.textContent='Machine link copied';t.classList.add('visible');setTimeout(()=>t.classList.remove('visible'),2200);}catch{location.href=publicHref(m);}};
  $('#save-machine').onclick=e=>{if(favorites.has(m.slug))favorites.delete(m.slug);else favorites.add(m.slug);saveFavorites();e.currentTarget.classList.toggle('is-favorite');e.currentTarget.textContent=favorites.has(m.slug)?'♥':'♡';};

}

if((location.pathname.includes('/workouts/')||location.pathname.includes('/exercise/'))&&!['workouts','exercise'].includes(slugFromPath()))renderWorkout(app,BASE,slugFromPath());
else if(['workouts','exercise'].includes(slugFromPath()))renderLibrary(app,BASE);
else if(slugFromPath()==='machines')renderHome();
else if(current)renderMachine(current);
else if(slugFromPath())app.innerHTML=`${header()}<main class="not-found"><span class="eyebrow dark">404 / MACHINE NOT FOUND</span><h1>Wrong turn?</h1><p>That QR address is not in the AJCE inventory.</p><a class="button button-dark" href="${BASE}">Explore all machines ↗</a></main>${footer()}`;
else renderLibrary(app,BASE);
