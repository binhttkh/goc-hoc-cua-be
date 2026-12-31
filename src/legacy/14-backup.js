const bkMsg=(t,bad)=>{const m=$('#bkmsg');if(m){m.textContent=t;m.style.color=bad?'var(--no)':'var(--ok)'}};
const bkStats=d=>{const les=Object.values(d.les||{});return {n:les.length,stars:les.reduce((a,v)=>a+(v.best||0),0),custom:(d.custom||[]).length,grade:(d.cfg||{}).grade||3}};
function bkInfo(){const i=$('#bkinfo');if(!i)return;const k=bkStats(store);i.textContent=L(`Máy này đang có: ${k.n} bài đã làm, ${k.stars} sao, ${k.custom} bài phụ huynh thêm (lớp ${cfg.grade}).`,`This device has: ${k.n} lessons done, ${k.stars} stars, ${k.custom} added lessons (grade ${cfg.grade}).`)}
const bkPack=()=>({app:'goc-hoc-cua-be',v:1,at:new Date().toISOString(),data:{...store,plan:{exams:st.exams}}});
const bkName=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `goc-hoc-cua-be-lop${cfg.grade}-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}.json`};
let DL=null;
async function bkExport(){const txt=JSON.stringify(bkPack()),name=bkName();
 try{DL=DL||(window.claude?.use?await window.claude.use('downloads'):null)}catch(e){DL=null}
 if(DL){try{await DL.save({filename:name,data:txt});bkMsg(L(`Đã xuất tệp ${name}. Gửi tệp này sang máy kia rồi bấm "Nhập dữ liệu".`,`Exported ${name}. Send it to the other device and press "Import data".`));return}catch(e){if(e&&e.code==='declined')return bkMsg(L('Bạn đã huỷ lưu tệp.','You cancelled the save.'),true)}}
 try{const u=URL.createObjectURL(new Blob([txt],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);bkMsg(L(`Đã tạo tệp ${name}. Nếu không thấy tệp tải về, hãy dùng mã sao lưu bên dưới.`,`Created ${name}. If nothing downloaded, use the backup code below.`))}
 catch(e){bkCode();bkMsg(L('Trình duyệt này không cho tải tệp. Hãy dùng mã sao lưu bên dưới.','This browser blocks downloads. Use the backup code below.'),true)}}
function bkCode(){const c=$('#bkcode');if(!c)return '';const code='GHCB1:'+btoa(unescape(encodeURIComponent(JSON.stringify(bkPack()))));c.value=code;const m=$('#bkmore');if(m)m.open=true;return code}
function bkParse(txt){txt=String(txt||'').trim();if(txt.startsWith('GHCB1:'))txt=decodeURIComponent(escape(atob(txt.slice(6).replace(/\s/g,''))));const o=JSON.parse(txt);
 if(!o||o.app!=='goc-hoc-cua-be'||!o.data||typeof o.data!=='object')throw new Error('bad');const d=o.data;
 return {at:o.at,data:{les:d.les&&typeof d.les==='object'?d.les:{},custom:Array.isArray(d.custom)?d.custom:[],cfg:d.cfg&&typeof d.cfg==='object'?d.cfg:{},toc:d.toc&&typeof d.toc==='object'?d.toc:{},gen:d.gen&&typeof d.gen==='object'?d.gen:{},plan:d.plan||null,rev:d.rev&&typeof d.rev==='object'?d.rev:{},days:d.days&&typeof d.days==='object'?d.days:{},exh:Array.isArray(d.exh)?d.exh:[],stk:d.stk&&typeof d.stk==='object'?d.stk:{},bonus:+d.bonus||0}}}
function bkMerge(d){for(const [k,v] of Object.entries(d.les)){const o=store.les[k];store.les[k]=!o?v:{...((v.at||0)>(o.at||0)?v:o),best:Math.max(v.best||0,o.best||0)}}
 const ids=new Set(store.custom.map(x=>x.id));d.custom.forEach(x=>{if(x&&!ids.has(x.id))store.custom.push(x)});Object.assign(store.toc,d.toc);Object.assign(store.gen,d.gen);
 for(const [k,v] of Object.entries(d.rev||{}))if(!store.rev[k]||(v.at||0)>(store.rev[k].at||0))store.rev[k]=v;
 for(const [k,v] of Object.entries(d.days||{})){const o=store.days[k];store.days[k]=!o?v:(v.min||0)+(v.q||0)>(o.min||0)+(o.q||0)?v:o}
 const ex=new Set(store.exh.map(e=>e.at));(d.exh||[]).forEach(e=>{if(e&&!ex.has(e.at))store.exh.push(e)});store.exh.sort((a,b)=>a.at-b.at);
 const sk=d.stk||{};store.stk.got={...(sk.got||{}),...(store.stk.got||{})};store.stk.mastered=Math.max(store.stk.mastered||0,sk.mastered||0);store.stk.missions=Math.max(store.stk.missions||0,sk.missions||0);store.bonus=Math.max(store.bonus||0,d.bonus||0);save()}
function bkApply(p,mode){const d=p.data;
 if(mode==='replace'){store.les=d.les;store.custom=d.custom;store.toc=d.toc;store.gen=d.gen;store.rev=d.rev;store.days=d.days;store.exh=d.exh;store.stk=d.stk;store.bonus=d.bonus;store.day=null;Object.keys(cfg).forEach(k=>delete cfg[k]);Object.assign(cfg,d.cfg)}
 else{bkMerge(d);if(d.cfg.grade)cfg.grade=d.cfg.grade;if(d.cfg.bk)cfg.bk={...cfg.bk,...d.cfg.bk};cfg.gchose=1}
 if(d.plan&&Array.isArray(d.plan.exams)&&d.plan.exams.length)st.exams=d.plan.exams;
 cfg.lang=cfg.lang==='en'?'en':'vi';cfg.grade=+cfg.grade||3;cfg.bk=cfg.bk&&typeof cfg.bk==='object'?cfg.bk:{};cfg.vsel=cfg.vsel&&typeof cfg.vsel==='object'?cfg.vsel:{};cfg.gchose=1;
 st.sel=null;reset();save();loadGrade(cfg.grade).then(()=>{render();const k=bkStats(store);bkMsg(L(`Đã nhập xong. Máy này giờ có ${k.n} bài đã làm, ${k.stars} sao.`,`Imported. This device now has ${k.n} lessons done, ${k.stars} stars.`))})}
function bkAsk(txt){let p;try{p=bkParse(txt)}catch(e){return bkMsg(L('Tệp hoặc mã không đúng. Hãy chọn tệp đã xuất từ Góc học của bé.','That file or code is not valid. Choose a file exported from this app.'),true)}
 const k=bkStats(p.data),when=p.at?new Date(p.at).toLocaleString(cfg.lang==='en'?'en-GB':'vi-VN'):'';
 const box=document.createElement('div');box.className='gp';box.innerHTML=`<div class="gpb"><h2>${L('Nhập dữ liệu?','Import data?')}</h2><p>${esc(L(`Tệp xuất lúc ${when}: ${k.n} bài đã làm, ${k.stars} sao, ${k.custom} bài phụ huynh thêm, lớp ${k.grade}.`,`Exported ${when}: ${k.n} lessons done, ${k.stars} stars, ${k.custom} added lessons, grade ${k.grade}.`))}</p>
 <p class="sm mut">${L('"Gộp" giữ dữ liệu đang có trên máy này và thêm dữ liệu mới. "Thay thế" xoá dữ liệu trên máy này và dùng dữ liệu trong tệp.','"Merge" keeps this device\'s data and adds the new data. "Replace" erases this device\'s data and uses the file.')}</p>
 <div class="row" style="justify-content:center"><button class="help" data-m="merge">${L('Gộp','Merge')}</button><button class="ghost" data-m="replace">${L('Thay thế','Replace')}</button><button class="ghost" data-m="x">${L('Huỷ','Cancel')}</button></div></div>`;
 box.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;box.remove();if(b.dataset.m!=='x')bkApply(p,b.dataset.m)});document.body.appendChild(box)}
document.addEventListener('click',e=>{const sm=e.target.closest('.toc summary');if(sm)window.__tocAt=Date.now();const t=e.target.closest('button');if(!t)return;
 if(t.dataset.dm){cfg.demo=t.dataset.dm;save();renderSettings();return}
 if(t.id==='bkexp')bkExport();else if(t.id==='bkimp')$('#bkf')?.click();
 else if(t.id==='bkcopy'){const c=bkCode();try{navigator.clipboard.writeText(c).then(()=>bkMsg(L('Đã chép mã. Dán mã này vào ô "Mã sao lưu" trên máy kia.','Code copied. Paste it into the backup code box on the other device.')),()=>bkMsg(L('Đã tạo mã. Hãy bôi đen và chép mã trong ô.','Code made. Select and copy it from the box.')))}catch(er){bkMsg(L('Đã tạo mã. Hãy bôi đen và chép mã trong ô.','Code made. Select and copy it from the box.'))}}
 else if(t.id==='bkpaste')bkAsk($('#bkcode')?.value)});
