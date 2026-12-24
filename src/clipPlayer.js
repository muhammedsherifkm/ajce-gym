// Enforce the same short playback window when a viewer seeks or replays.
let apiReady;
function loadAPI(){
 if(window.YT?.Player)return Promise.resolve(window.YT);
 if(!apiReady)apiReady=new Promise(resolve=>{
  const previous=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=()=>{previous?.();resolve(window.YT);};
  const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;document.head.append(script);
 });
 return apiReady;
}
let active=null;
export async function enforceClip(frame,video){
 active?.dispose();active=null;
 if(!frame||!video)return;
 const token={dispose(){}};active=token;
 const YT=await loadAPI();if(active!==token||!frame.isConnected)return;
 const start=Math.max(0,video.start??0),end=Math.min(start+60,video.end??video.duration??start+40);
 let timer,player;
 const clamp=()=>{
  if(!player?.getCurrentTime)return;
  const time=player.getCurrentTime();
  if(time>=end){player.pauseVideo();player.seekTo(end-.1,true);}
  else if(time<start-.25)player.seekTo(start,true);
 };
 player=new YT.Player(frame,{events:{onStateChange(event){
  clearInterval(timer);
  if(event.data===YT.PlayerState.PLAYING){
   const time=player.getCurrentTime();if(time>=end-.2||time<start-.25)player.seekTo(start,true);
   timer=setInterval(clamp,150);
  }
 }}});
 token.dispose=()=>{clearInterval(timer);};
}
