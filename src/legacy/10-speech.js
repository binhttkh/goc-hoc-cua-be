const canSS='speechSynthesis' in window;
const CLV=['buttery','airy','glassy','rounded'];
const FEM=/female|\bnữ\b|hoai ?my|\blinh\b|zira|aria|jenny|samantha|karen|victoria|tessa|moira|fiona|serena|susan|hazel|libby|sonia|natasha|catherine|allison|\bava\b|\bkate\b|emma|ana\b|google us english|google tiếng việt|google vietnamese/i;
const MAL=/\bmale\b|\bnam\b|namminh|nam minh|\ban\b|\bminh\b|david|mark|daniel|\balex\b|\bfred\b|\bguy\b|ryan|george|james|thomas|rishi|aaron|arthur|oliver|\btom\b|christopher|eric|andrew|brian/i;
const gOf=v=>FEM.test(v.name)?'f':MAL.test(v.name)?'m':'';
let voicesP=null;
const voicesReady=()=>voicesP||(voicesP=new Promise(r=>{if(!canSS)return r();try{if(speechSynthesis.getVoices().length)return r();speechSynthesis.addEventListener('voiceschanged',()=>r(),{once:true});setTimeout(r,1500)}catch(e){r()}}));
const devVoices=l2=>{try{return canSS?speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().replace('_','-').startsWith(l2)).sort((a,b)=>(b.localService?1:0)-(a.localService?1:0)):[]}catch(e){return []}};
const devBy=uri=>{try{return speechSynthesis.getVoices().find(v=>v.voiceURI===uri)}catch(e){return null}};
function resolveVoice(lang){const l2=lang.slice(0,2),sel=cfg.vsel[l2];
 if(sel){if(sel.startsWith('cl:')&&TTS)return sel;if(sel.startsWith('dev:')&&devBy(sel.slice(4)))return sel}
 if(TTS)return 'cl:';
 const vs=devVoices(l2),m=vs.find(v=>gOf(v)===cfg.gender);if(m)return 'dev:'+m.voiceURI;if(vs[0])return 'dev:'+vs[0].voiceURI;return null}
const voiceName=id=>!id?L('Không có giọng đọc','No voice'):id.startsWith('cl:')?L('Giọng Claude','Claude voice')+(id.slice(3)?`: ${cap(id.slice(3))}`:L(' (mặc định)',' (default)')):(devBy(id.slice(4))||{}).name||id.slice(4);
const rate=()=>({slow:.8,mid:.95,fast:1.1})[cfg.speed];
const readMs=t=>Math.min(9000,1300+String(t).length*60)/rate();
const chunk=t=>{const out=[];String(t).split(/(?<=[.!?;])\s+/).forEach(p=>{while(p.length>170){let k=p.lastIndexOf(',',170);if(k<60)k=p.lastIndexOf(' ',170);if(k<20)k=170;out.push(p.slice(0,k+1));p=p.slice(k+1).trim()}if(p)out.push(p)});return out.length?out:[String(t)]};
let curTok=0,keep=0;
function stopDev(){try{canSS&&speechSynthesis.cancel()}catch(e){}}
function hush(){curTok++;clearInterval(keep);try{TTS&&TTS.stop()}catch(e){}stopDev()}
const VIU={'km²':'ki-lô-mét vuông','m²':'mét vuông','dm²':'đề-xi-mét vuông','mm²':'mi-li-mét vuông','cm³':'xăng-ti-mét khối','dm³':'đề-xi-mét khối','m³':'mét khối',ha:'héc-ta','cm²':'xăng-ti-mét vuông',mm:'mi-li-mét',cm:'xăng-ti-mét',dm:'đề-xi-mét',km:'ki-lô-mét',m:'mét',kg:'ki-lô-gam',g:'gam',ml:'mi-li-lít',l:'lít','°c':'độ C'},ENU={'km²':'square kilometres','m²':'square metres','dm²':'square decimetres','mm²':'square millimetres','cm³':'cubic centimetres','dm³':'cubic decimetres','m³':'cubic metres',ha:'hectares','cm²':'square centimetres',mm:'millimetres',cm:'centimetres',dm:'decimetres',km:'kilometres',m:'metres',kg:'kilograms',g:'grams',ml:'millilitres',l:'litres','°c':'degrees Celsius'};
function spk(t,lang){t=String(t);const vi=!lang.startsWith('en'),U=vi?VIU:ENU;
 let p;do{p=t;t=t.replace(/(\d) (?=\d{3}(?!\d))/g,'$1')}while(p!==t);
 t=t.replace(/dấu \?/g,vi?'dấu chấm hỏi':'question mark');
 t=t.replace(/\/giờ/g,vi?' trên giờ':' per hour').replace(/(\d)\s*%/g,vi?'$1 phần trăm':'$1 percent').replace(/π/g,vi?'pi':'pi').replace(/(\d)°(?!C)/g,vi?'$1 độ':'$1 degrees');
 t=t.replace(/\((km²|cm²|dm²|mm²|m²|cm³|dm³|m³|ha|mm|cm|dm|km|kg|ml|m|g|l|đồng|dong)\)/gi,(m0,u)=>' '+(U[u.toLowerCase()]||u));
 t=t.replace(/(\d)\s*\/\s*(\d+)/g,(m0,a,b)=>vi?`${a} phần ${b}`:(a==='1'?'one '+ORD(+b):`${a} over ${b}`));
 t=t.replace(/(\d)\s*(km²|cm²|dm²|mm²|m²|cm³|dm³|m³|ha|mm|cm|dm|km|kg|ml|°C|g|l|m)(?![a-zà-ỹ²³])/gi,(m0,d,u)=>d+' '+(U[u.toLowerCase()]||u));
 t=t.replace(/(km²|cm²|dm²|mm²|m²|cm³|dm³|m³)/g,u=>U[u]).replace(/\bkm trên giờ|km per hour/g,vi?'ki-lô-mét trên giờ':'kilometres per hour').replace(/(\s)ha(?=[\s.,)?]|$)/g,'$1'+U.ha);
 t=t.replace(/(\d)\s+\?\s+(\d)/g,vi?'$1 và $2':'$1 and $2');
 t=t.replace(/\s*×\s*/g,vi?' nhân ':' times ').replace(/\s*÷\s*/g,vi?' chia ':' divided by ').replace(/([\d?)])\s*:\s*(?=[\d?(])/g,vi?'$1 chia ':'$1 divided by ').replace(/\s*\+\s*/g,vi?' cộng ':' plus ').replace(/([\d?)])\s*[−–]\s*(?=[\d?(])/g,vi?'$1 trừ ':'$1 minus ').replace(/(\d)\s+-\s+(?=\d)/g,vi?'$1 trừ ':'$1 minus ').replace(/\s*=\s*/g,vi?' bằng ':' equals ').replace(/\s*>\s*/g,vi?' lớn hơn ':' is greater than ').replace(/\s*<\s*/g,vi?' bé hơn ':' is less than ');
 t=vi?t.replace(/bằng \?/g,'bằng mấy').replace(/(^|[\s(,])\?(?=\s*(nhân|chia|cộng|trừ|bằng))/g,'$1số nào '):t.replace(/equals \?/g,'equals what').replace(/(^|[\s(,])\?(?=\s*(times|divided|plus|minus|equals))/g,'$1what number ');
 t=t.replace(/_{2,}/g,vi?' chỗ trống ':' blank ').replace(/…/g,vi?' chỗ trống ':' blank ').replace(/\s\/\s/g,', ').replace(/[()]/g,', ');
 if(vi)t=t.replace(/\b([IVX]{2,5})\b/g,m0=>m0.split('').join(' '));
 return t.replace(/\s+/g,' ').trim()}
const VIRX=/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const autoLang=(t,def)=>cfg.lang==='vi'&&!VIRX.test(t)&&/[a-z]{3,}/i.test(t)?'en-US':def;
function speak(text,lang,cb,force){
 text=spk(text||'',lang);
 const my=++curTok;let done=false;const fin=ok=>{if(!done){done=true;cb&&cb(ok!==false)}};
 if(!text||(!force&&!cfg.tts)){if(cb)setTimeout(()=>fin(true),readMs(text||''));return}
 const v=resolveVoice(lang);
 if(v&&v.startsWith('cl:')&&TTS){stopDev();try{TTS.stop()}catch(e){}
  TTS.speak(text,{voice:v.slice(3)||(cfg.gender==='m'?'rounded':'airy'),language:lang.slice(0,2),rate:rate()}).then(()=>fin(true),e=>{if(my!==curTok)return fin(true);if(e&&e.code==='viewer_stopped')return fin(true);devSpeak(text,lang,null,fin,my)});return}
 devSpeak(text,lang,v,fin,my)}
function devSpeak(text,lang,v,fin,my){
 if(!canSS){setTimeout(()=>fin(false),readMs(text));return}
 voicesReady().then(()=>{if(my!==curTok)return;stopDev();
  setTimeout(()=>{if(my!==curTok)return;let retried=false;const parts=chunk(text);let dv=v&&v.startsWith('dev:')?devBy(v.slice(4)):devVoices(lang.slice(0,2))[0];let i=0;
   clearInterval(keep);keep=setInterval(()=>{if(my!==curTok)return clearInterval(keep);try{speechSynthesis.resume()}catch(e){}},4000);
   const next=()=>{if(my!==curTok)return;if(i>=parts.length){clearInterval(keep);return fin(true)}
    const p=parts[i++],u=new SpeechSynthesisUtterance(p);u.lang=dv?dv.lang:lang;if(dv)u.voice=dv;u.rate=rate();let ended=false,started=false;
    const wd=setTimeout(()=>{if(!ended){ended=true;next()}},readMs(p)*2.2+2500);
    u.onstart=()=>{started=true};
    const sw=setTimeout(()=>{if(ended||started||my!==curTok)return;ended=true;clearTimeout(wd);
     if(!retried){retried=true;stopDev();const alt=devVoices(lang.slice(0,2)).find(x=>x.localService&&x!==dv)||null;dv=alt;i--;setTimeout(next,120)}else{clearInterval(keep);fin(false)}},2200);
    u.onend=()=>{clearTimeout(sw);if(!ended){ended=true;clearTimeout(wd);next()}};
    u.onerror=e=>{clearTimeout(sw);if(ended)return;ended=true;clearTimeout(wd);if(my!==curTok||e.error==='interrupted'||e.error==='canceled')return;clearInterval(keep);fin(false)};
    try{speechSynthesis.speak(u)}catch(e){ended=true;clearTimeout(wd);fin(false)}};
   next()},90)})}
document.addEventListener('pointerdown',()=>{try{if(canSS){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}},{once:true,capture:true});

