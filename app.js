'use strict';
const el=id=>document.getElementById(id);
let audioContext, output, source, startedAt;
let offset=0, playing=false, requestId=0;
let trackLoad;
// Mobile browsers expose playback from an audio element to the system media controls.
const mobileMedia = navigator.userAgentData?.mobile ||
 /Android|iPhone|iPad|iPod/.test(navigator.userAgent || '') ||
 (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const mobileBgm = mobileMedia && navigator.mediaSession ? new Audio() : null;
if(mobileBgm){
 mobileBgm.loop=true;
 mobileBgm.preload='none';
 mobileBgm.onpause=()=>{
  if(playing&&mobileBgm.paused)pause()
 }
}

let volume=1, muted=false;
let index=0,savedVolume=45;
try{
 const pref=JSON.parse(localStorage.getItem('aqua-drift')||'{}');
 const replacements={'study-and-relax':'lofi-music-001','la-douceur':'a-sieve'};
 const previous=tracks.findIndex(track=>track.id===(replacements[pref.track]||pref.track));
 if(previous>=0)index=previous;
 if(Number.isFinite(pref.volume))savedVolume=Math.min(100,Math.max(0,pref.volume));
}catch{}
function save(){try{localStorage.setItem('aqua-drift',JSON.stringify({track:tracks[index].id,volume:volume*100}))}catch{}}
const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
el('prev').innerHTML=icon('M6 5h2v14H6zm12 0L9 12l9 7z');el('next').innerHTML=icon('M16 5h2v14h-2zM6 5l9 7-9 7z');
function playUI(){sound.update();el('play').innerHTML=icon(!playing?'M8 4l13 8-13 8z':'M6 5h4v14H6zm8 0h4v14h-4z');el('play').title=!playing?'BGMを再生':'BGMを一時停止';el('play').setAttribute('aria-label',el('play').title)}
function volumeUI(){if(mobileBgm){mobileBgm.volume=volume;mobileBgm.muted=muted||volume===0}if(output)output.gain.value=muted?0:volume;let v=muted?0:Math.round(volume*100);el('volume').value=v;el('level').textContent=v+'%';el('mute').title=v?'消音':'消音を解除';el('mute').setAttribute('aria-label',el('mute').title);el('mute').style.opacity=v?1:.55}
volume=savedVolume/100;let audible=savedVolume||45;
el('volume').oninput=e=>{muted=false;volume=Number(e.target.value)/100;if(volume)audible=Number(e.target.value);volumeUI();save()};
el('mute').onclick=()=>{if(!volume){volume=audible/100;muted=false}else muted=!muted;volumeUI();save()};
function cover(){const c=el('cover').getContext('2d');const palettes=[['#233058','#a297bf','#f5c9bd','#39527d','#48779a'],['#171e44','#586299','#e6e4c9','#2d4269','#526c99'],['#624668','#e9a08a','#ffe7af','#4c5a80','#6d899b']];palettes.push(['#41605a','#95a66a','#fce4ae','#315865','#588d87'],['#243750','#74a2a7','#eff0c6','#304b64','#518995']);const p=palettes[Math.floor(index/3)],g=c.createLinearGradient(0,0,0,31);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);c.fillStyle=g;c.fillRect(0,0,48,48);c.fillStyle=p[2];for(let y=-5;y<=5;y++){let w=Math.floor(Math.sqrt(26-y*y));c.fillRect(32-w,15+y,w*2,1)}for(let x=0;x<48;x++){const y=24+Math.round(3*Math.sin(x/7)+2*Math.cos(x/4));c.fillStyle=p[3];c.fillRect(x,y,1,48-y)}for(let i=0;i<50;i++){c.fillStyle=i%5?p[4]:p[1];c.fillRect((i*31)%48,30+(i*13)%18,1+i%6,1)}c.fillStyle=p[0];for(let x=0;x<48;x++){let h=Math.max(0,9-x*.4+2*Math.sin(x));c.fillRect(x,48-h,1,h)}}
function trackUrl(track){
 const {id,file}=tracks[track];
 return file||'audio/bgm/'+id+'.mp3'
}
function loadTrack(track){
 if(trackLoad?.track===track)return trackLoad.promise;
 trackLoad?.controller.abort();
 const controller=new AbortController();
 const loading={track,controller};
 loading.promise=fetch(trackUrl(track),{signal:controller.signal}).then(response=>{
  if(!response.ok)throw new Error('BGM download failed');
  return response.arrayBuffer()
 }).then(bytes=>audioContext.decodeAudioData(bytes)).catch(error=>{
  if(trackLoad===loading)trackLoad=null;
  throw error
 });
 trackLoad=loading;
 return loading.promise
}
async function start(){
 const request=++requestId;
 el('error').hidden=true;
 playing=true;playUI();
 try{
  if(mobileBgm){
   if(!mobileBgm.hasAttribute('src'))mobileBgm.src=trackUrl(index);
   await mobileBgm.play();
   return
  }
  if(!audioContext){
   const AudioContextClass=window.AudioContext||window.webkitAudioContext;
   audioContext=new AudioContextClass();
   output=audioContext.createGain();
   output.connect(audioContext.destination);
   volumeUI()
  }
  // Unlock on the click, then decode the entire track before starting the loop.
  const [,buffer]=await Promise.all([audioContext.resume(),loadTrack(index)]);
  if(request!==requestId)return;
  source=audioContext.createBufferSource();
  source.buffer=buffer;
  source.loop=true;
  source.connect(output);
  startedAt=audioContext.currentTime;
  source.start(startedAt,offset)
 }catch{
  if(request!==requestId)return;
  pause();
  el('error').textContent='音源を再生できませんでした。もう一度再生してください。';
  el('error').hidden=false
 }
}
function pause(){
 ++requestId;
 playing=false;
 if(mobileBgm)mobileBgm.pause();
 if(source){
  offset=(offset+audioContext.currentTime-startedAt)%source.buffer.duration;
  source.stop();
  source.disconnect();
  source=null
 }
 playUI()
}
const trackSelect=el('track-select');
for(const genre of new Set(tracks.map(track=>track.genre))){
 const group=document.createElement('optgroup');
 group.label=genre;
 tracks.forEach((track,i)=>{if(track.genre===genre)group.append(new Option(track.title,i))});
 trackSelect.append(group)
}
trackSelect.onchange=()=>select(Number(trackSelect.value),playing);
function select(n,resume){
 pause();
 index=(n+tracks.length)%tracks.length;
 offset=0;
 const track=tracks[index];
 if(mobileBgm?.hasAttribute('src')){
  mobileBgm.src=trackUrl(index)
 }
 if(trackLoad&&trackLoad.track!==index){trackLoad.controller.abort();trackLoad=null}
 trackSelect.value=String(index);
 el('track').textContent=track.title;
 el('genre').textContent=track.genre+' · '+track.artist;
 el('track-credit').hidden=!track.source;
 if(track.source){
  el('track-source').href=track.source;
  el('track-license').href=track.license;
  el('track-license').textContent=track.licenseName;
 }
 cover();
 el('error').hidden=true;save();
 if(resume)start()
}
el('prev').onclick=()=>select(index-1,playing);
el('next').onclick=()=>select(index+1,playing);
const bgmChannel={active:()=>playing,play:start,pause};
sound.add(bgmChannel);
el('play').onclick=()=>playing?pause():sound.play(bgmChannel);
select(index,false);volumeUI();
function clock(){el('clock').textContent=new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit',hour12:false})}clock();setInterval(clock,10000);
const tank=el('tank'),expand=el('expand');
const hideTools=el('hide-tools'),ocean=el('ocean');
const ambientToggle=el('ambient-toggle'),ambientControls=el('ambient-controls');
const musicPanel=ambientControls.previousElementSibling;
function showAmbientControls(open){
 ambientControls.hidden=!open;
 ambientToggle.setAttribute('aria-expanded',String(open))
}
ambientToggle.onclick=()=>showAmbientControls(ambientControls.hidden);
ambientControls.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||ambientControls.parentElement!==tank)return;
 event.preventDefault();event.stopPropagation();
 showAmbientControls(false);
 ambientToggle.focus()
});

function expandUI(){
 const full=document.fullscreenElement===tank||tank.classList.contains('expanded');
 if(!full){
  ocean.title='タップして餌をあげる';
  tank.classList.remove('controls-hidden');
 }
 if(full&&ambientControls.parentElement!==tank){
  showAmbientControls(false);
  tank.append(ambientControls)
 }else if(!full&&ambientControls.parentElement===tank){
  const focusWasInPanel=ambientControls.contains(document.activeElement);
  musicPanel.after(ambientControls);
  showAmbientControls(true);
  if(focusWasInPanel)expand.focus({preventScroll:true})
 }
 ambientToggle.hidden=!full;
 if(!full)ambientToggle.setAttribute('aria-expanded','false');
 hideTools.hidden=!full;
 expand.title=full?'全画面表示を終了':'水槽を全画面表示';
 expand.setAttribute('aria-label',expand.title)
}
hideTools.onclick=()=>{
 showAmbientControls(false);
 tank.classList.add('controls-hidden');
 ocean.focus({preventScroll:true});
 ocean.title='タップして操作を表示';
};
function restoreTools(event){
 if(!tank.classList.contains('controls-hidden'))return;
 if(event.type==='keydown'&&![' ','Enter'].includes(event.key))return;
 event.preventDefault();event.stopImmediatePropagation();
 tank.classList.remove('controls-hidden');
 ocean.title='タップして餌をあげる';
 if(event.type==='keydown')hideTools.focus();
}
ocean.addEventListener('click',restoreTools,true);
ocean.addEventListener('keydown',restoreTools,true);
expand.onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else if(tank.classList.contains('expanded'))tank.classList.remove('expanded');else try{await tank.requestFullscreen()}catch{tank.classList.add('expanded')}expandUI()};
document.onfullscreenchange=expandUI;document.addEventListener('keydown',e=>{if(e.key==='Escape'){tank.classList.remove('expanded');expandUI()}});
