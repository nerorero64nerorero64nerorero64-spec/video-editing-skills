// Browser video analyzer (tested 2026-12-02 on YouTube watch/shorts and TikTok video pages).
// Usage: paste into the page console / javascript tool, then poll window.__A.done; window.__sum() gives cuts, shot lengths, light/sat/warmth per 2s, audio dB (YouTube only), cuts-on-audio-onsets; window.__sheet(title, __A.thumbs) draws a contact sheet to screenshot.
// Limits: TikTok audio cannot be measured (site already owns the MediaElementSource); cuts hidden inside motion blur are not detected (that is what seamless transitions are).
// Set window.__MAXT=90 before __run() to analyze only the first 90 s of a long video. Poll in calls of 40 s or less (tool timeout 45 s).
window.__run=async function(){window.__A={done:false,samples:[],thumbs:[]};const A=window.__A;try{
await new Promise(r=>setTimeout(r,2500));
for(let i=0;i<60&&document.querySelector('.ad-showing');i++){const s=document.querySelector('.ytp-skip-ad-button,.ytp-ad-skip-button-modern');if(s)s.click();await new Promise(r=>setTimeout(r,1000));}
const v=[...document.querySelectorAll('video')].filter(x=>x.videoWidth).sort((a,b)=>(a.paused-b.paused)||(b.videoWidth-a.videoWidth))[0];A.w=v.videoWidth;A.h=v.videoHeight;
v.pause();v.loop=false;v.currentTime=0;await new Promise(r=>setTimeout(r,800));
let an=null;try{const ac=new AudioContext();const src=ac.createMediaElementSource(v);an=ac.createAnalyser();an.fftSize=2048;src.connect(an);await ac.resume();v.muted=false;v.volume=1;A.audio=ac.state}catch(e){A.audio=String(e);v.muted=true}
const c=document.createElement('canvas');c.width=32;c.height=18;const x=c.getContext('2d',{willReadFrequently:true});
const tc=document.createElement('canvas');tc.height=150;tc.width=Math.round(150*v.videoWidth/v.videoHeight);const tx=tc.getContext('2d');
let prev=null,lastT=-9,lastCut=-9,prevT=-1;const buf=new Float32Array(2048);await v.play();
await new Promise(res=>{const step=()=>{const t=v.currentTime;if(v.ended||t<prevT-0.5||t>=v.duration-0.05||t>(window.__MAXT||1e9)){res();return}prevT=t;
x.drawImage(v,0,0,32,18);const d=x.getImageData(0,0,32,18).data;let L=0,S=0,R=0,B=0;const h=new Array(48).fill(0);
for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);L+=.299*r+.587*g+.114*b;S+=mx?(mx-mn)/mx:0;R+=r;B+=b;h[r>>4]++;h[16+(g>>4)]++;h[32+(b>>4)]++}
const n=d.length/4;let df=0;if(prev){for(let k=0;k<48;k++)df+=Math.abs(h[k]-prev[k]);df/=6*n}prev=h;let rms=null;if(an){an.getFloatTimeDomainData(buf);let s=0;for(const q of buf)s+=q*q;rms=Math.sqrt(s/buf.length)}
A.samples.push([+t.toFixed(2),Math.round(L/n),+(S/n).toFixed(2),Math.round((R-B)/n),+df.toFixed(3),rms==null?null:+rms.toFixed(4)]);
const isCut=df>0.2&&t-lastCut>0.25;if(isCut)lastCut=t;
if(A.thumbs.length<48&&(isCut&&t-lastT>0.4||t-lastT>2.5)){lastT=t;tx.drawImage(v,0,0,tc.width,tc.height);A.thumbs.push([(isCut?'✂':'')+t.toFixed(1),tc.toDataURL('image/jpeg',.6)])}
setTimeout(step,60)};step()});v.pause()}catch(e){A.err=String(e)}A.done=true};
window.__sum=function(){const S=window.__A.samples;const cutsAt=th=>{let o=[],l=-1;for(const s of S)if(s[4]>th&&s[0]-l>0.25){o.push(s[0]);l=s[0]}return o};
const c=cutsAt(0.2);const durs=c.map((t,i)=>+((c[i+1]??S.at(-1)[0])-t).toFixed(2));const sd=[...durs].sort((a,b)=>a-b);
const per=[];for(let k=0;k<=S.at(-1)[0];k+=2){const a=S.filter(s=>s[0]>=k&&s[0]<k+2);if(!a.length)continue;const m=i=>a.reduce((x,y)=>x+(y[i]||0),0)/a.length;const r=m(5);per.push([k,Math.round(m(1)),+m(2).toFixed(2),Math.round(m(3)),r>0?Math.round(20*Math.log10(r)):null,+Math.max(...a.map(s=>s[4])).toFixed(2)])}
const db=S.map(s=>s[5]).filter(x=>x>0).map(r=>20*Math.log10(r)).sort((a,b)=>a-b);
const pk=[];for(let i=2;i<S.length-2;i++){const r=S[i][5];if(r&&r>S[i-1][5]*1.6&&r>0.08)pk.push(S[i][0])}
const near=c.filter(t=>pk.some(p=>Math.abs(p-t)<0.15)).length;
return {wh:[window.__A.w,window.__A.h],dur:S.at(-1)[0],nSamples:S.length,cuts:c,shotMedian:sd[Math.floor(sd.length/2)],shotMin:sd[0],shotMax:sd.at(-1),audio_p10_p90:[Math.round(db[Math.floor(db.length*.1)]),Math.round(db[Math.floor(db.length*.9)])],audioOnsets:pk.length,cutsOnOnsets:near,per2s_L_S_warm_dB_maxdiff:per}};
window.__run();'started'
