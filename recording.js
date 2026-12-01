export function pickRecordingType(Recorder,audio=false){
 if(!Recorder)return '';
 const candidates=audio?['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm']:['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp8','video/webm'];
 return candidates.find(type=>Recorder.isTypeSupported?.(type))||'';
}
export class SceneRecorder {
 constructor({draw,onTick,onResult,onError,onState}){Object.assign(this,{draw,onTick,onResult,onError,onState});this.recorder=null;this.preparing=false;this.frame=0;}
 get active(){return this.preparing||!!this.recorder;}
 async start({width,height,audio=false}){
  if(this.active)return;
  if(!globalThis.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error('Este navegador não grava o vídeo combinado. Use a gravação de tela do iPad.');
  this.preparing=true;this.onState('preparing');this.failed=false;this.cancelled=false;this.chunks=[];this.bytes=0;
  try{
   const ratio=Math.min(1,1280/Math.max(width,height));this.canvas=document.createElement('canvas');this.canvas.width=Math.max(2,Math.floor(width*ratio/2)*2);this.canvas.height=Math.max(2,Math.floor(height*ratio/2)*2);this.aspect=width/height;this.context=this.canvas.getContext('2d');
   if(audio)this.microphone=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
   if(this.cancelled){this.cleanup();this.preparing=false;this.onState('idle');return;}
   this.draw(this.context,this.canvas.width,this.canvas.height);
   this.output=this.canvas.captureStream(24);this.microphone?.getAudioTracks().forEach(track=>this.output.addTrack(track));
   const mimeType=pickRecordingType(MediaRecorder,audio);this.recorder=new MediaRecorder(this.output,{...(mimeType?{mimeType}:{}),videoBitsPerSecond:2500000});
   this.recorder.ondataavailable=e=>{if(e.data.size){this.chunks.push(e.data);this.bytes+=e.data.size;if(this.bytes>30000000)this.stop();}};
   this.recorder.onerror=()=>{this.failed=true;this.onError('A gravação foi interrompida pelo navegador. Tente um vídeo mais curto.');if(this.recorder?.state==='recording')this.recorder.stop();else this.finish();};
   this.recorder.onstop=()=>this.finish();this.started=performance.now();this.recorder.start(1000);this.preparing=false;this.onState('recording');
   const paint=()=>{if(!this.recorder||this.recorder.state!=='recording')return;try{this.draw(this.context,this.canvas.width,this.canvas.height);}catch{this.failed=true;this.onError('Não consegui compor o vídeo. Tente novamente.');this.stop();return;}this.frame=requestAnimationFrame(paint);};paint();
   this.timer=setInterval(()=>{const seconds=(performance.now()-this.started)/1000;this.onTick(seconds);if(seconds>=60)this.stop();},200);
  }catch(error){this.cleanup();this.recorder=null;this.preparing=false;this.onState('idle');throw error;}
 }
 stop(){if(this.preparing){this.cancelled=true;return;}if(this.recorder?.state==='recording'){this.onState('saving');this.recorder.stop();cancelAnimationFrame(this.frame);clearInterval(this.timer);}}
 finish(){if(!this.recorder)return;const type=this.recorder.mimeType||this.chunks[0]?.type||'video/webm',duration=(performance.now()-this.started)/1000;const blob=new Blob(this.chunks,{type});this.cleanup();this.recorder=null;this.chunks=[];this.onState('idle');if(!this.failed&&blob.size)this.onResult({blob,duration,extension:type.includes('mp4')?'mp4':'webm'});else if(!this.failed)this.onError('O vídeo ficou vazio. Tente gravar por alguns segundos.');}
 cleanup(){cancelAnimationFrame(this.frame);clearInterval(this.timer);this.output?.getTracks().forEach(track=>track.stop());this.microphone?.getTracks().forEach(track=>track.stop());this.output=null;this.microphone=null;}
}
