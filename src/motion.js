// Small original SVG loops. They are schematic movement cues, not recordings
// of the gym's exact machines. Trainer video links can replace them later.
const stroke='stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const thin='stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"';
const accent='stroke="var(--coral)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const person=(x=180,y=125)=>`<g class="mannequin">
  <ellipse cx="${x}" cy="${y-41}" rx="20" ry="25" fill="#c8d5d1" stroke="#758e8e" stroke-width="3"/>
  <path d="M${x-8} ${y-15}v12h16v-12 M${x-29} ${y+4}Q${x} ${y-12} ${x+29} ${y+4}L${x+24} ${y+69}Q${x} ${y+83} ${x-24} ${y+69}Z" fill="#c8d5d1" stroke="#758e8e" stroke-width="3"/>
  <path class="muscle muscle-chest" d="M${x-24} ${y+14}q11-11 23-4v18q-13 5-23-4zm25-4q12-7 23 4v10q-10 9-23 4z"/>
  <path class="muscle muscle-core" d="M${x-12} ${y+34}h24v28h-24z"/>
  <path d="M${x-23} ${y+69}L${x-28} ${y+112}M${x+22} ${y+69}L${x+31} ${y+112}" stroke="#c8d5d1" stroke-width="17" stroke-linecap="round"/>
  <path class="muscle muscle-legs" d="M${x-27} ${y+74}l-1 24m51-24 6 24" stroke-width="13" stroke-linecap="round"/>
  <g class="person-arm person-arm-left"><path d="M${x-26} ${y+8}L${x-47} ${y+47}L${x-36} ${y+70}" stroke="#c8d5d1" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path class="muscle muscle-arms" d="M${x-30} ${y+18}L${x-44} ${y+44}" stroke-width="10" stroke-linecap="round"/></g>
  <g class="person-arm person-arm-right"><path d="M${x+26} ${y+8}L${x+47} ${y+47}L${x+36} ${y+70}" stroke="#c8d5d1" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path class="muscle muscle-arms" d="M${x+30} ${y+18}L${x+44} ${y+44}" stroke-width="10" stroke-linecap="round"/></g>
  </g>`;
const seated=()=>`<path d="M95 232 H235 M116 232 V286 M211 232 V286 M100 125 V226" ${thin}/>${person(150,125)}`;
const standing=()=>person(170,105);
const mark=(label)=>`<text x="23" y="36" class="svg-kicker">${label}</text><text x="23" y="288" class="svg-caption">CONTROLLED RANGE OF MOTION</text>`;
const scene=(body,moving,label,cls='travel')=>{const focus=/LEG|SQUAT|CALF|ELLIPTICAL|TREADMILL/.test(label)?'legs':/CRUNCH|HINGE|KNEE|ROTATION/.test(label)?'core':/ROW|PULLDOWN|PULL-UP/.test(label)?'back':/CURL|CABLE/.test(label)?'arms':'chest';return `<svg class="motion-${cls} focus-${focus}" viewBox="0 0 460 310" role="img" aria-label="Illustrative ${label} movement loop" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" opacity=".08"/></pattern></defs><rect width="460" height="310" fill="url(#grid)"/>${mark(label)}<g class="svg-body">${body}</g><g class="svg-moving ${cls}">${moving}</g><path d="M405 69l22 9-21 9" fill="none" stroke="var(--coral)" stroke-width="4"/><text x="343" y="61" class="svg-caption">MOVE</text></svg>`;};
const diagrams={
  press:()=>scene(seated()+`<path d="M150 143L230 159 M150 143L230 132 M250 91V230" ${thin}/>` ,`<path d="M225 144H294" ${accent}/><circle cx="295" cy="144" r="11" fill="var(--coral)"/>`,'PRESS','right'),
  pressUp:()=>scene(seated()+`<path d="M150 145L220 135 M250 55V210" ${thin}/>` ,`<path d="M218 135L271 90" ${accent}/><circle cx="271" cy="90" r="9" fill="var(--coral)"/>`,'INCLINE PRESS','upRight'),
  pressDown:()=>scene(seated()+`<path d="M150 145L218 150 M260 70V240" ${thin}/>` ,`<path d="M218 150L275 185" ${accent}/><circle cx="275" cy="185" r="9" fill="var(--coral)"/>`,'DECLINE PRESS','downRight'),
  overhead:()=>scene(seated()+`<path d="M150 145L190 135 M120 46H290" ${thin}/>` ,`<path d="M188 132V73 M188 73H265" ${accent}/>`,'SHOULDER PRESS','up'),
  bench:()=>scene(`<path d="M84 224H315 M118 225V280 M287 225V280" ${thin}/><circle cx="150" cy="190" r="17" fill="currentColor"/><path d="M167 193H275 M225 193L258 222 M177 193L128 220" ${stroke}/><path d="M75 80V185 M326 80V185" ${thin}/>` ,`<path d="M88 119H327" ${accent}/><circle cx="100" cy="119" r="12" fill="var(--coral)"/><circle cx="315" cy="119" r="12" fill="var(--coral)"/>`,'BENCH PRESS','up'),
  benchUp:()=>diagrams.bench().replace('BENCH PRESS','INCLINE BENCH').replace('svg-moving up','svg-moving upRight'),
  benchDown:()=>diagrams.bench().replace('BENCH PRESS','DECLINE BENCH').replace('svg-moving up','svg-moving downRight'),
  fly:()=>scene(seated()+`<path d="M245 82V228" ${thin}/>` ,`<path d="M178 144L250 95 M178 144L250 196" ${accent}/><circle cx="250" cy="95" r="10" fill="var(--coral)"/><circle cx="250" cy="196" r="10" fill="var(--coral)"/>`,'CHEST FLY','fold'),
  pulldown:()=>scene(seated()+`<path d="M260 54V230 M80 61H332 M150 141L120 83 M150 141L215 83" ${thin}/>` ,`<path d="M112 84H238" ${accent}/>`,'LAT PULLDOWN','down'),
  row:()=>scene(seated()+`<path d="M150 145L248 161 M330 55V240" ${thin}/>` ,`<path d="M306 160H356" ${accent}/>`,'SEATED ROW','left'),
  curl:()=>scene(seated()+`<path d="M158 142L216 187 M174 184H285" ${thin}/>` ,`<path d="M216 187L276 206" ${accent}/><circle cx="276" cy="206" r="9" fill="var(--coral)"/>`,'PREACHER CURL','curl'),
  calf:()=>scene(standing()+`<path d="M83 250H273 M86 91H250" ${thin}/>` ,`<path d="M110 255H235" ${accent}/>`,'CALF RAISE','upSmall'),
  legCurl:()=>scene(`<path d="M76 188H305 M105 188V265 M272 188V265" ${thin}/><circle cx="125" cy="143" r="16" fill="currentColor"/><path d="M144 151H265 M222 160L275 189" ${stroke}/>` ,`<path d="M275 190L344 215" ${accent}/>`,'LEG CURL','curlLeg'),
  legExtend:()=>scene(seated()+`<path d="M150 190H246 M265 90V240" ${thin}/>` ,`<path d="M243 200L243 262" ${accent}/>`,'LEG EXTENSION','extendLeg'),
  squat:()=>scene(standing()+`<path d="M68 246H330 M90 63H276" ${thin}/>` ,`<path d="M105 70H260" ${accent}/>`,'SQUAT','squat'),
  legPress:()=>scene(seated()+`<path d="M151 207L231 183 M224 183L300 136 M275 77L360 209" ${thin}/>` ,`<path d="M275 78L342 190" ${accent}/>`,'LEG PRESS','sled'),
  twist:()=>scene(standing()+`<path d="M125 256H267 M162 153H235" ${thin}/>` ,`<path d="M121 143H268" ${accent}/>`,'TORSO ROTATION','twist'),
  crunch:()=>scene(seated()+`<path d="M266 72V253" ${thin}/>` ,`<path d="M145 137L196 177" ${accent}/>`,'AB CRUNCH','crunch'),
  hinge:()=>scene(standing()+`<path d="M67 256H306 M100 177H224" ${thin}/>` ,`<path d="M175 119L232 168" ${accent}/>`,'HIP HINGE','hinge'),
  cable:()=>scene(standing()+`<path d="M65 67V259 M292 67V259 M65 67H292" ${thin}/>` ,`<path d="M82 145L153 147 M224 147L275 145" ${accent}/>`,'CABLE MOVEMENT','fold'),
  pullup:()=>scene(standing()+`<path d="M67 61H304 M80 61V263 M290 61V263" ${thin}/>` ,`<path d="M128 70H219" ${accent}/>`,'ASSISTED PULL-UP','upSmall'),
  kneeRaise:()=>scene(standing()+`<path d="M76 100H278 M88 100V252 M267 100V252" ${thin}/>` ,`<path d="M167 209L218 234" ${accent}/>`,'KNEE RAISE','raiseKnee'),
  walk:()=>scene(standing()+`<path d="M58 263H350 M100 273H340 M260 77V171" ${thin}/>` ,`<path d="M96 264H338" ${accent}/>`,'TREADMILL WALK','belt'),
  elliptical:()=>scene(standing()+`<ellipse cx="179" cy="250" rx="100" ry="20" ${thin}/><path d="M257 100V245" ${thin}/>` ,`<path d="M116 250H192" ${accent}/>`,'ELLIPTICAL','elliptical'),
  rower:()=>scene(seated()+`<path d="M100 264H340 M270 120V264" ${thin}/>` ,`<path d="M168 150L268 150" ${accent}/>`,'ROWING STROKE','left'),
  neutral:()=>scene(`<path d="M100 245H310 M130 91V245 M290 91V245 M130 91H290" ${thin}/><circle cx="210" cy="162" r="55" fill="none" stroke="currentColor" stroke-width="5" opacity=".45"/>` ,`<text x="188" y="181" font-size="65" fill="var(--coral)" font-weight="800">?</text>`,'CHECK WITH STAFF','pulse')
};
export function motionSvg(type){return (diagrams[type]??diagrams.neutral)();}
