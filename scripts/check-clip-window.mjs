import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
const players=[];
globalThis.window={YT:{PlayerState:{PLAYING:1},Player:class{
 constructor(frame,options){this.options=options;this.time=10;this.paused=false;players.push(this);}
 getCurrentTime(){return this.time;}
 seekTo(time){this.time=time;}
 pauseVideo(){this.paused=true;this.options.events.onStateChange({data:2});}
 play(){this.paused=false;this.options.events.onStateChange({data:1});}
}}};
const {enforceClip}=await import('../src/clipPlayer.js');
await enforceClip({isConnected:true},{start:10,end:50,duration:120});
const player=players[0];player.play();player.time=51;await wait(220);
assert.equal(player.paused,true,'Playback must stop at the clip end');
assert.ok(player.time<50&&player.time>49,'Player must remain inside the short segment');
player.time=100;player.play();assert.equal(player.time,10,'Seeking beyond the clip must restart inside it');
player.time=0;await wait(220);assert.equal(player.time,10,'Seeking before the segment must return to its start');
await enforceClip(null,null);
console.log('Passed clip end stop, replay/seek bounds, and player cleanup.');
