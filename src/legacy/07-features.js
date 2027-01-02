/* ===================== TÍNH NĂNG MỚI: Hôm nay, diều bay, ôn câu sai, hồ sơ, phụ huynh, thi thử… ===================== */
const dkey=(t=Date.now())=>{const d=new Date(t),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
const sod=()=>{const d=new Date();d.setHours(0,0,0,0);return +d};
const dayRec=(k=dkey())=>store.days[k]||(store.days[k]={min:0,q:0,ok:0,s:{},extra:0,les:0});
function streak(){let n=0;const t=new Date();t.setHours(12,0,0,0);const has=k=>store.days[k]&&(store.days[k].q>0||store.days[k].min>=2);if(!has(dkey(+t)))t.setDate(t.getDate()-1);while(has(dkey(+t))&&n<3650){n++;t.setDate(t.getDate()-1)}return n}
const go=h=>{if(location.hash!=='#'+h)location.hash=h;else route()};

/* màu diều và cấp độ bay */
const KC=[['#ff5a5f','#ff8a80','#e04848','Đỏ','Red'],['#3b7bf6','#7aa7ff','#2b5fd0','Xanh dương','Blue'],['#12a594','#5fd3c4','#0b7f72','Xanh ngọc','Teal'],['#ffb020','#ffd27a','#e08a00','Cam vàng','Amber'],['#8b5cf6','#b69cff','#6d3fd8','Tím','Purple'],['#ec4899','#f9a8d4','#be2a76','Hồng','Pink'],['#3f9b3a','#86d17f','#2c7a28','Xanh lá','Green'],['#1f2a5c','#4a5aa8','#101838','Đêm sao','Starry night']];
const LV2=[[0,'Bãi cỏ','the meadow'],[8,'Ngọn cây','the treetops'],[20,'Đám mây','the clouds'],[40,'Cầu vồng','the rainbow'],[70,'Đỉnh núi','the mountain top'],[110,'Đàn chim én','the swallows'],[160,'Mặt trời','the sun'],[220,'Mặt trăng','the moon'],[300,'Những vì sao','the stars'],[400,'Dải ngân hà','the Milky Way']];
const lvOf=s=>{let i=0;LV2.forEach((x,j)=>{if(s>=x[0])i=j});return i};
const kcOk=i=>i<=lvOf(totalStars());

/* sticker */
const STK=[['first','🌱','Bài đầu tiên','First lesson',S=>S.nles>=1],['s3','🔥','3 ngày liên tiếp','3-day streak',S=>S.streak>=3],['s7','🏅','7 ngày liên tiếp','7-day streak',S=>S.streak>=7],['st10','⭐','10 sao','10 stars',S=>S.stars>=10],['st50','🌟','50 sao','50 stars',S=>S.stars>=50],['st150','💫','150 sao','150 stars',S=>S.stars>=150],['p3','🎯','3 bài đúng hết','3 perfect lessons',S=>S.perfect>=3],['rev','🧠','Thuộc 5 câu từng sai','Mastered 5 old mistakes',S=>S.mastered>=5],['miss','🎁','Xong nhiệm vụ ngày','Daily mission done',S=>S.missions>=1],['m5','🏆','5 nhiệm vụ ngày','5 daily missions',S=>S.missions>=5],['sub5','🎨','Học 5 môn','Tried 5 subjects',S=>S.subs>=5],['exam','📝','Thi thử lần đầu','First practice test',S=>S.exams>=1],['ex9','👑','Thi thử từ 9 điểm','9+ on a practice test',S=>S.ex9>=1],['ear','🎵','Đôi tai âm nhạc','Music ears',S=>S.ear>=3],['say','🎤','Đọc to tiếng Anh','English speaker',S=>S.say>=1],['pen','✏️','Tập viết chăm chỉ','Neat handwriting',S=>S.pen>=1]];
function stats(){const ent=Object.entries(store.les);return {nles:ent.length,streak:streak(),stars:totalStars(),perfect:ent.filter(([,v])=>v.n&&v.ok===v.n).length,mastered:store.stk.mastered||0,missions:store.stk.missions||0,subs:new Set(ent.map(([k])=>k.split('|')[0])).size,exams:store.exh.length,ex9:store.exh.filter(e=>e.score>=9).length,ear:ent.filter(([k])=>k.includes('#ear-')).length,say:ent.filter(([k])=>k.includes('#say-')).length,pen:ent.filter(([k])=>k.includes('#trc-')).length}}
function checkStk(){const S=stats(),got=store.stk.got||(store.stk.got={}),nw=[];STK.forEach(s=>{if(!got[s[0]]&&s[4](S)){got[s[0]]=Date.now();nw.push(s)}});return nw}

/* nhiệm vụ ngày */
function pickItem(s){const its=itemsOf(s).filter(it=>it.gens&&!/#(ear|say|trc)-/.test(it.key));if(!its.length)return null;const nd=its.find(it=>!store.les[s+'|'+it.key]);
 const it=nd||its.slice().sort((a,b)=>((store.les[s+'|'+a.key]||{}).best||0)-((store.les[s+'|'+b.key]||{}).best||0))[0];return {s,key:it.key,t:it.tt||it.title}}
function mission(){const k=dkey();if(store.day&&store.day.d===k&&store.day.g===cfg.grade)return store.day;
 const subs=subjOf(cfg.grade),tasks=[];['toan','tv'].forEach(s=>{const x=pickItem(s);if(x)tasks.push(x)});
 if(revDue().length)tasks.push({rev:1});else{const rest=subs.filter(s=>!['toan','tv'].includes(s)),day=Math.floor(Date.now()/864e5);let x=null;for(let j=0;j<rest.length&&!x;j++)x=pickItem(rest[(day+j)%rest.length]);if(x)tasks.push(x)}
 store.day={d:k,g:cfg.grade,tasks,rd:0,fin:0};save();return store.day}
const taskDone=t=>t.rev?!!(store.day&&store.day.rd):((store.les[t.s+'|'+t.key]||{}).at||0)>=sod();

/* hộp ôn câu sai (lặp lại ngắt quãng: 1 → 3 → 7 ngày) */
const RIV=[1,3,7];
const qid=(s,q)=>{let h=0;const t=s+'|'+q.q+'|'+JSON.stringify(q.options||'')+'|'+[].concat(q.answer).join('/');for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return 'r'+(h>>>0).toString(36)};
function addRev(s,q){if(!q||q.type==='trace'||q.type==='speak')return;let c;try{c=JSON.parse(JSON.stringify(q))}catch(e){return}const id=qid(s,q),o=store.rev[id];store.rev[id]={q:o?o.q:c,s,box:0,due:sod()+864e5,at:Date.now()};
 const ids=Object.keys(store.rev);if(ids.length>300)ids.sort((a,b)=>store.rev[a].at-store.rev[b].at).slice(0,ids.length-300).forEach(x=>delete store.rev[x])}
const revDue=()=>Object.entries(store.rev).filter(([,r])=>r.due<=Date.now());
function startRev(early){let E=revDue();if(!E.length&&early)E=Object.entries(store.rev).sort((a,b)=>a[1].due-b[1].due);E=E.slice(0,10);if(!E.length)return false;
 st.px={key:'__rev',kind:'rev',title:'Ôn lại câu sai',title_en:'Review my mistakes',les:{qs:E.map(([,r])=>r.q)},ids:E.map(([id])=>id)};st.list=false;reset();go('hoc-bai');return true}

/* thi thử có giờ */
const EK=[['gk1','Giữa học kì I','Mid-term 1',0,.25],['ck1','Cuối học kì I','End of term 1',0,.5],['gk2','Giữa học kì II','Mid-term 2',.5,.75],['ck2','Cuối năm học','End of year',0,1]];
/* cấu trúc đề theo Thông tư 27/2020 và đề kiểm tra thực tế các trường (xem docs/de-kiem-tra-tieu-hoc.md) */
const EXSPEC=(g,s)=>{
 if(s==='toan')return {n:g<=2?10:12,mins:g===1?35:40,off:true,gk:g>=4};
 if(s==='tv')return {n:10,mins:35,off:true,gk:g>=4,note:L('Phần đọc hiểu và kiến thức Tiếng Việt. Bài thật còn có đọc thành tiếng và bài viết.','Reading comprehension and language part. The real test also has reading aloud and writing.')};
 if(s==='ta')return {n:20,mins:g<=3?35:40,off:g>=3,gk:false,note:L('Bài thật còn có phần nghe và nói với giáo viên.','The real test also has listening and speaking with the teacher.')};
 if(['kh','ls','tin','cn'].includes(s))return {n:10,mins:35,off:true,gk:false};
 return {n:10,mins:30,off:false,gk:false};
};
const exKinds=(g,s)=>{const X=EXSPEC(g,s);return EK.filter(e=>X.gk||e[0]==='ck1'||e[0]==='ck2')};
const exInfo=(g,s)=>{const X=EXSPEC(g,s);return `${L(`${X.n} câu · ${X.mins} phút`,`${X.n} questions · ${X.mins} minutes`)}${X.off?'':' · '+L('môn này không có bài kiểm tra định kì, đây là bài ôn tổng hợp','no official test for this subject, this is a review set')}${X.note?' · '+X.note:''}`};
const examItems=s=>itemsOf(s).filter(it=>it.kind==='toc'&&it.gens&&!/#(ear|say|trc)-/.test(it.key)&&!/nâng cao|thử thách/i.test(it.group||''));
function startExam(s,ek){const E=EK.find(x=>x[0]===ek)||EK[1],its=examItems(s);if(!its.length)return false;const a=Math.floor(its.length*E[3]),b=Math.max(a+1,Math.ceil(its.length*E[4]));
 let pool=its.slice(a,b);if(ek==='ck2')pool=pool.concat(its.slice(Math.floor(its.length/2)));
 const X=EXSPEC(cfg.grade,s),gens=[...new Set(pool.flatMap(it=>it.gens))],qs=gens.some(x=>BKL[x])?levelExam(s,gens,X.n):genQs(gens,X.n).filter(q=>q.type!=='trace'&&q.type!=='speak');if(!qs.length)return false;
 st.px={key:'__exam',kind:'exam',s,ek,title:`Thi thử ${SN(s)}: ${E[1]}`,title_en:`Practice test, ${SN(s)}: ${E[2]}`,les:{qs},mins:X.mins,end:Date.now()+X.mins*60000};st.subj=s;st.list=false;reset();go('hoc-bai');return true}
const sc10=(ok,n)=>Math.round(ok/n*20)/2;
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
setInterval(()=>{const it=st.px;if(!it||it.kind!=='exam'||st.sub||st.view!=='learn')return;const left=it.end-Date.now(),el=$('#etime');if(el){el.textContent=mmss(left);el.closest('.etm')?.classList.toggle('low',left<60000)}if(left<=0){buddy('think',L('Hết giờ rồi! Bé Diều nộp bài giúp con nhé.','Time\'s up! Kite is handing in your test.'));submit()}},1000);

/* làm từng câu một và tự đọc đề */
const isOne=()=>{const it=curItem();return !st.sub&&!!it&&it.kind!=='exam'&&(cfg.one==='on'||(cfg.one!=='off'&&cfg.grade<=2))};
const autoRead=()=>cfg.tts!==false&&(cfg.ar==='on'||(cfg.ar!=='off'&&cfg.grade<=2));
const qSay=q=>q.type==='speak'?qt(q):qt(q)+(q.type==='choice'?'. '+(q.options||[]).map((o,k)=>`${'ABCD'[k]}: ${ot(q,k)}`).join('. '):'');
function readQ(i){const q=qsOf(curItem())?.[i];if(q)speak(qSay(q),q.sayLang==='en'&&q.type!=='speak'?'en-US':dlang(),null,true)}
function oneH(qs){const i=Math.max(0,Math.min(st.qi||0,qs.length-1));st.qi=i;const dn=k=>String(st.ans[k]??'').trim()!=='';
 return `<div class="onebar" role="group" aria-label="${L('Chọn câu','Pick a question')}">${qs.map((q,k)=>`<button class="od${k===i?' on':''}${dn(k)?' dn':''}" data-qi="${k}" aria-label="${L('Câu','Question')} ${k+1}"${k===i?' aria-current="step"':''}>${k+1}</button>`).join('')}</div>${qH(qs[i],i,false)}
 <div class="onenav"><button class="ghost" data-qi="${i-1}"${i?'':' disabled'}>← ${L('Câu trước','Back')}</button>${i<qs.length-1?`<button class="big" data-qi="${i+1}">${L('Câu tiếp','Next')} →</button>`:`<button class="big" id="submit">${L('Nộp bài','Check my answers')}</button>`}</div>`}

/* bé Diều đồng hành */
const CHEER=()=>L(['Hoan hô! Bé Diều bay cao rồi!','Con giỏi quá!','Đúng rồi, tiếp tục nào!','Tuyệt! Thêm một câu nữa nhé.'],['Hooray! Kite is flying high!','You are so clever!','Right! Keep going!','Brilliant! One more?']);
const ENC=()=>L(['Gần đúng rồi, thử lại nhé!','Không sao, sai là để học mà!','Con đọc lại đề thật chậm nhé.','Bé Diều tin con làm được!'],['So close, try again!','It\'s okay, mistakes help us learn!','Read the question slowly again.','Kite knows you can do it!']);
const TIPS=()=>L(['Chưa chắc thì bấm "Gợi ý" nhé.','Nghe đề nếu con muốn bé Diều đọc cho con.','Làm xong nhớ bấm Kiểm tra từng câu nhé.','Tự làm trước sẽ được nhiều sao hơn đó!'],['Not sure? Tap "Hint".','Tap "Read it to me" to hear the question.','Press Check after each answer.','Trying on your own first earns more stars!']);
function buddy(m,txt){let b=$('#buddy');if(!b){b=document.createElement('div');b.id='buddy';b.innerHTML=`<div class="bub" hidden></div><button class="bk" id="bkite" aria-label="${L('Bé Diều','Kite')}"></button>`;document.body.appendChild(b)}
 b.hidden=st.view!=='learn';b.dataset.m=m||'';b.querySelector('.bk').innerHTML=OWL(m==='joy');const bb=b.querySelector('.bub');
 if(txt){bb.textContent=txt;bb.hidden=false;clearTimeout(b._t);b._t=setTimeout(()=>{bb.hidden=true;b.dataset.m=''},4500)}}

/* màn hoàn thành bài */
function nextItem(){const it=curItem();if(!it||st.px)return null;const its=itemsOf(st.subj),k=its.findIndex(x=>x.key===it.key);return k>=0?its[k+1]||null:null}
function showDone(o){$('#donev')?.remove();const d=document.createElement('div');d.className='doneov';d.id='donev';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 const nx=nextItem(),p=o.ok/o.n,M=store.day,md=M?M.tasks.filter(taskDone).length:0;
 const msg=o.kind==='exam'?(o.score>=9?L('Xuất sắc!','Outstanding!'):o.score>=7?L('Làm tốt lắm!','Well done!'):o.score>=5?L('Con đã cố gắng!','Good effort!'):L('Mình ôn thêm rồi thi lại nhé!','Let\'s review and try again!')):p===1?L('Giỏi quá! Đúng hết rồi!','Amazing! All correct!'):p>=.6?L('Làm tốt lắm!','Great work!'):L('Cố lên! Mình xem lại nhé.','Keep going! Let\'s review.');
 d.innerHTML=`<div class="dbox"><div class="dsky"><i class="c1"></i><i class="c2"></i><div class="dkite">${OWL(p>=.6)}</div></div>
 <div class="dst">${o.kind==='exam'?`<b class="dsc">${String(o.score).replace('.',',')}<small>/10</small></b>`:[1,2,3].map(k=>`<span class="ds${k<=o.stars?' on':''}" style="--k:${k}">★</span>`).join('')}</div>
 <h2>${msg}</h2><p class="dok">${o.ok}/${o.n} ${L('câu đúng','correct')}${o.kind==='rev'&&o.mastered?` · ${L(`thuộc hẳn ${o.mastered} câu`,`${o.mastered} mastered`)}`:''}</p>
 ${o.mis?`<p class="dmis">🎁 ${L('Con đã xong nhiệm vụ hôm nay! Được thưởng 2 sao.','Daily mission complete! +2 bonus stars.')}</p>`:M&&M.tasks.length&&o.kind!=='exam'?`<p class="dprog">${L(`Nhiệm vụ hôm nay: ${md}/${M.tasks.length}`,`Today's mission: ${md}/${M.tasks.length}`)}</p>`:''}
 ${o.nw.map(s=>`<p class="dnew"><span>${s[1]}</span> ${L('Sticker mới','New sticker')}: <b>${L(s[2],s[3])}</b></p>`).join('')}
 <div class="acts">${nx?`<button class="big" id="dnext">${L('Bài tiếp theo','Next lesson')} →</button>`:''}${o.kind==='rev'&&revDue().length?`<button class="big" id="drev">${L('Ôn tiếp','Review more')}</button>`:''}<button class="ghost" id="dsee">${L('Xem lại bài','See my answers')}</button><button class="ghost" id="dhome">${L('Về Hôm nay','Back to Today')}</button></div></div>`;
 document.body.appendChild(d);d.querySelector('.acts button')?.focus();for(let k=1;k<=(o.stars||0);k++)setTimeout(()=>sfx('ok'),500+k*380)}

/* hồ sơ nhiều bé */
function profPick(){if($('#pp'))return;const d=document.createElement('div');d.id='pp';d.className='gp';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');const P=curProf();
 d.innerHTML=`<div class="gpb ppb"><h2>${L('Ai đang học?','Who is learning?')}</h2>
 <div class="ppl">${PROF.list.map(p=>`<div class="ppi${p.id===PROF.cur?' on':''}"><button class="ppk" data-pf="${p.id}" aria-pressed="${p.id===PROF.cur}">${OWL(0,p.kc||0)}<b>${esc(p.name||L('Bé','Child'))}</b><small>${L('Lớp','Grade')} ${p.g||'?'}</small>${p.id===PROF.cur?`<span class="ppon">${L('Đang học','Active')}</span>`:''}</button>${p.id!==PROF.cur?`<button class="ppdel" data-pdel="${p.id}" aria-label="${L('Xoá hồ sơ','Delete profile')} ${esc(p.name||'')}" title="${L('Xoá hồ sơ','Delete profile')}">✕</button>`:''}</div>`).join('')}</div>
 <label class="fl ppname">${L('Tên của bé đang học','Name of the active child')}<input id="pnm" maxlength="24" value="${esc(P.name||'')}" placeholder="${L('Ví dụ: Bin','e.g. Ben')}"></label>
 <details class="ppadd"><summary><span class="ppplus" aria-hidden="true">＋</span>${L('Thêm bé','Add a child')} <small>${L('(dành cho phụ huynh)','(for grown-ups)')}</small></summary>
  <div class="ppform"><label class="fl">${L('Tên','Name')}<input id="pnn" maxlength="24" placeholder="${L('Tên hoặc biệt danh','Name or nickname')}"></label><label class="fl">${L('Lớp','Grade')}<select id="png">${[1,2,3,4,5].map(x=>`<option value="${x}"${x===cfg.grade?' selected':''}>${L('Lớp','Grade')} ${x}</option>`).join('')}</select></label></div>
  <button class="big ppcreate" id="padd">${L('Tạo hồ sơ','Create profile')}</button></details>
 <div class="ppfoot"><p class="sm mut">${L('Mỗi bé có sao, tiến độ và hộp ôn câu sai riêng.','Each child has their own stars, progress and review box.')}</p><button class="ghost" data-px="1">${L('Xong','Done')}</button></div></div>`;
 document.body.appendChild(d);
 d.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const ds=t.dataset;
  if(ds.px){d.remove();chrome();if(st.view==='today')renderToday()}
  else if(ds.pf&&ds.pf!==PROF.cur){save();const go=()=>{PROF.cur=ds.pf;saveProf();location.reload()};clearTimeout(acT);/* đồng bộ hồ sơ hiện tại trước khi đổi bé */Promise.race([acEmail?acSync(true):0,new Promise(r=>setTimeout(r,3000))]).finally(go)}
  else if(ds.pdel){const p=PROF.list.find(x=>x.id===ds.pdel);if(!p)return;gate(()=>{const c=document.createElement('div');c.className='gp';c.innerHTML=`<div class="gpb"><h2>${L('Xoá hồ sơ?','Delete profile?')}</h2><p>${esc(L(`Xoá hồ sơ "${p.name||'Bé'}" cùng toàn bộ sao và tiến độ. Không khôi phục được (trừ khi đã xuất dữ liệu). Nếu đang đăng nhập, hồ sơ trên tài khoản cũng bị xoá.`,`Delete "${p.name||'Child'}" and all their stars and progress. This can't be undone unless you exported the data.`))}</p><div class="row" style="justify-content:center"><button class="big" data-cf="y" style="--c:var(--coral)">${L('Xoá hẳn','Delete')}</button><button class="ghost" data-cf="n">${L('Huỷ','Cancel')}</button></div></div>`;
   c.addEventListener('click',ev=>{const b=ev.target.closest('[data-cf]');if(!b)return;if(b.dataset.cf==='y'){try{localStorage.removeItem(pkey(p.id))}catch(er){}if(p.cid&&acEmail&&CL())CL().deleteChild(p.cid).catch(()=>{});PROF.list=PROF.list.filter(x=>x.id!==p.id);saveProf();d.remove();profPick()}c.remove()});document.body.appendChild(c)})}
  else if(t.id==='padd'){const nm=$('#pnn').value.trim().slice(0,24),g=+$('#png').value||1;gate(()=>{const id='p'+Date.now().toString(36),kc=PROF.list.length%KC.length;try{localStorage.setItem(pkey(id),JSON.stringify({les:{},custom:[],cfg:{grade:g,gchose:1,gat:Date.now(),kc,lang:cfg.lang},toc:{},gen:{}}))}catch(er){}PROF.list.push({id,name:nm,kc,g});save();PROF.cur=id;saveProf();location.reload()})}});
 d.addEventListener('input',e=>{if(e.target.id==='pnm'){P.name=e.target.value.slice(0,24);saveProf();chrome();schedSync()}})}

/* khóa phụ huynh */
const unlocked=()=>cfg.plock===false||(st.unl&&Date.now()-st.unl<6e5);
function gate(ok,cancel){if(unlocked())return ok();const a=R(6,9),b=R(6,9),d=document.createElement('div');d.className='gp gate';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="gpb"><h2>🔒 ${L('Dành cho phụ huynh','For grown-ups')}</h2><p>${L('Ba mẹ giải phép tính này để mở:','Solve this to continue:')}</p><p class="gq">${a} × ${b} = ?</p><input id="gin" inputmode="numeric" autocomplete="off" aria-label="${L('Kết quả','Answer')}"><p class="sm gerr" aria-live="polite"></p><div class="row" style="justify-content:center"><button class="big" data-gt="ok">${L('Mở','Open')}</button><button class="ghost" data-gt="x">${L('Huỷ','Cancel')}</button></div></div>`;
 const fin=v=>{d.remove();if(v)ok();else if(cancel)cancel()};
 d.addEventListener('click',e=>{const t=e.target.closest('[data-gt]');if(!t)return;if(t.dataset.gt==='x')return fin(false);if(+d.querySelector('#gin').value===a*b){st.unl=Date.now();fin(true)}else{const bx=d.querySelector('.gpb');d.querySelector('.gerr').textContent=L('Chưa đúng, thử lại nhé.','Not quite, try again.');bx.classList.remove('shake');void bx.offsetWidth;bx.classList.add('shake');d.querySelector('#gin').value=''}});
 d.addEventListener('keydown',e=>{if(e.key==='Enter')d.querySelector('[data-gt=ok]').click();if(e.key==='Escape')fin(false)});document.body.appendChild(d);d.querySelector('#gin').focus()}

/* thời gian học, nghỉ mắt, giới hạn ngày */
let lastAct=Date.now(),sessMin=0,nudgeAt=0;
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true}));
function showBreak(){const d=document.createElement('div');d.id='brk';d.className='gp brk';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');let n=20;
 d.innerHTML=`<div class="gpb"><div class="bkite">${OWL(1)}</div><h2>${L('Nghỉ mắt một chút nhé!','Time for an eye break!')}</h2><ul class="btips"><li>${L('Nhìn ra thật xa, chỗ có cây xanh','Look far away, at something green')}</li><li>${L('Chớp mắt 10 lần','Blink 10 times')}</li><li>${L('Đứng dậy vươn vai thật cao','Stand up and stretch tall')}</li></ul><p class="bct"><b id="bcn">${n}</b> ${L('giây','seconds')}</p><button class="big" id="bgo" disabled>${L('Học tiếp','Back to learning')}</button></div>`;
 document.body.appendChild(d);hush();const t=setInterval(()=>{n--;const c=d.querySelector('#bcn');if(c)c.textContent=Math.max(0,n);if(n<=0){clearInterval(t);const b=d.querySelector('#bgo');b.disabled=false;b.focus();sfx('ok')}},1000);d.querySelector('#bgo').onclick=()=>{d.remove();lastAct=Date.now()}}
function showLimit(){const d=document.createElement('div');d.id='lim';d.className='gp brk';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="gpb"><div class="bkite">${OWL(1)}</div><h2>${L('Hôm nay con học đủ rồi!','That\'s enough learning for today!')}</h2><p>${L('Con giỏi lắm. Giờ mình đi chơi, đọc sách hoặc giúp ba mẹ nhé. Mai bé Diều chờ con!','Great job. Time to play, read or help at home. Kite will be waiting tomorrow!')}</p><button class="ghost" id="lmore">${L('Phụ huynh cho thêm 15 phút','Grown-up: add 15 minutes')}</button></div>`;
 document.body.appendChild(d);hush();d.querySelector('#lmore').onclick=()=>gate(()=>{dayRec().extra=(dayRec().extra||0)+15;save();d.remove()})}
const overLimit=()=>cfg.lim>0&&dayRec().min>=cfg.lim+(dayRec().extra||0);
setInterval(()=>{if(document.visibilityState!=='visible'||Date.now()-lastAct>60000||!['learn','today','plan'].includes(st.view))return;const D=dayRec();D.min+=.25;sessMin+=.25;save();
 if(cfg.brk>0&&sessMin>=cfg.brk&&!$('#brk')){sessMin=0;showBreak()}
 if(overLimit()&&!$('#lim'))showLimit();
 if(st.view==='learn'&&!st.sub&&curItem()&&Date.now()-lastAct>40000&&nudgeAt!==lastAct){nudgeAt=lastAct;buddy('think',pick(TIPS()))}},15000);

/* màn Hôm nay */
function renderToday(){const P=curProf(),M=mission(),ns=totalStars(),lv=lvOf(ns),nx=LV2[lv+1],sk=streak(),D=dayRec(),due=revDue().length,tot=Object.keys(store.rev).length,got=store.stk.got||{};
 const pct=nx?Math.round((ns-LV2[lv][0])/(nx[0]-LV2[lv][0])*100):100,done=M.tasks.filter(taskDone).length,nm=P.name||L('bé','buddy');
 const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>';
 app.innerHTML=`<div class="today">
 <section class="sky lv${lv}" aria-label="${L('Diều của con','Your kite')}"><div class="skyart" aria-hidden="true">${lv>=7?'<i class="moon"></i>'+'<i class="tw"></i>'.repeat(8):'<i class="sun"></i>'}<i class="cl a"></i><i class="cl b"></i><i class="cl c"></i>${lv>=3&&lv<7?'<i class="rb"></i>':''}<i class="hill"></i><div class="kfly" style="--h:${(lv/9).toFixed(2)}"><div class="kk">${OWL(1)}</div></div></div>
  <div class="skyinfo"><h2>${esc(L(`Chào ${nm}!`,`Hi ${nm}!`))}</h2><p>${L(`Diều của con đang bay tới <b>${LV2[lv][1]}</b>.`,`Your kite has reached <b>${LV2[lv][2]}</b>.`)}</p><div class="lvbar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><p class="sm">${nx?L(`Còn ${nx[0]-ns} sao nữa để bay tới ${nx[1]}`,`${nx[0]-ns} more stars to reach ${nx[2]}`):L('Diều đã bay cao nhất rồi!','Your kite is at the very top!')}</p>
  <div class="tchips"><span class="fire">🔥 ${sk} ${L('ngày liên tiếp','day streak')}</span><span>${star} ${ns} ${L('sao','stars')}</span><span>⏱ ${Math.round(D.min)}${cfg.lim?`/${cfg.lim+(D.extra||0)}`:''} ${L('phút hôm nay','min today')}</span></div></div></section>
 <section class="miss card2"><div class="mh"><h2>${L('Nhiệm vụ hôm nay','Today\'s mission')}</h2><span class="mc">${done}/${M.tasks.length}</span></div>
  <div class="mlist">${M.tasks.map((t,i)=>{const ok=taskDone(t),c=t.rev?'#8b5cf6':S(t.s).color;return `<button class="mt${ok?' ok':''}" data-mt="${i}" style="--c:${c}"><span class="mi">${ok?'✓':i+1}</span><span class="mtt"><small>${t.rev?L('Ôn tập','Review'):esc(SN(t.s))}</small><b>${t.rev?L(`Ôn lại ${Math.min(10,due)} câu từng sai`,`Review ${Math.min(10,due)} old mistakes`):esc(t.t)}</b></span><span class="mgo">${ok?L('Xong','Done'):L('Bắt đầu','Start')}</span></button>`}).join('')}</div>
  ${M.fin?`<p class="mfin">🎉 ${L('Hoàn thành nhiệm vụ hôm nay! Diều được thưởng 2 sao.','Mission complete! Your kite got 2 bonus stars.')}</p>`:''}</section>
 <section class="revc card2"><div><h2>🧠 ${L('Hộp ôn câu sai','Mistake box')}</h2><p class="sm">${tot?L(`Có ${tot} câu trong hộp, ${due} câu đến lúc ôn. Đúng 3 lần liên tiếp (cách nhau 1, 3, 7 ngày) là câu đó được ra khỏi hộp.`,`${tot} questions in the box, ${due} ready to review. Get one right 3 times (1, 3 and 7 days apart) and it leaves the box.`):L('Hộp đang trống. Câu nào con làm sai sẽ tự vào đây để ôn lại sau.','The box is empty. Questions you get wrong will land here for later review.')}</p></div>${tot?`<button class="big" data-rev="${due?0:1}" style="--c:#8b5cf6">${due?L('Ôn ngay','Review now'):L('Ôn sớm','Review early')}</button>`:''}</section>
 <section class="card2"><h2>${L('Bộ sưu tập sticker','Sticker collection')} <small class="mut">${Object.keys(got).length}/${STK.length}</small></h2><div class="stg">${STK.map(s=>`<div class="sk${got[s[0]]?' on':''}" title="${esc(L(s[2],s[3]))}"><span>${got[s[0]]?s[1]:'?'}</span><small>${esc(L(s[2],s[3]))}</small></div>`).join('')}</div></section>
 <section class="card2"><h2>${L('Màu diều của con','Your kite colour')}</h2><p class="sm mut">${L('Diều bay càng cao, con mở được càng nhiều màu.','The higher your kite flies, the more colours you unlock.')}</p><div class="kcg">${KC.map((c,i)=>`<button class="kc${(cfg.kc||0)===i?' on':''}" data-kc="${i}"${kcOk(i)?'':' disabled'} aria-label="${esc(L(c[3],c[4]))}${kcOk(i)?'':L(' (chưa mở)',' (locked)')}">${OWL(0,i)}<small>${kcOk(i)?esc(L(c[3],c[4])):'🔒 '+esc(L(LV2[i][1],LV2[i][2]))}</small></button>`).join('')}</div></section>
 </div>`}

/* báo cáo tuần cho phụ huynh */
const WDS=t=>L(['CN','T2','T3','T4','T5','T6','T7'],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'])[t.getDay()];
function weekData(){const days=[];for(let k=6;k>=0;k--){const t=new Date();t.setHours(12,0,0,0);t.setDate(t.getDate()-k);days.push({t,r:store.days[dkey(+t)]||{min:0,q:0,ok:0,s:{},les:0}})}
 const since=Date.now()-7*864e5,sub={},wr={};days.forEach(({r})=>Object.entries(r.s||{}).forEach(([s,v])=>{sub[s]=sub[s]||{q:0,ok:0};sub[s].q+=v.q;sub[s].ok+=v.ok}));
 Object.values(store.les).forEach(v=>{if((v.at||0)>=since)Object.entries(v.wr||{}).forEach(([k,n])=>{wr[k]=(wr[k]||0)+n})});
 const min=days.reduce((a,d)=>a+d.r.min,0),q=days.reduce((a,d)=>a+d.r.q,0),ok=days.reduce((a,d)=>a+d.r.ok,0),les=days.reduce((a,d)=>a+(d.r.les||0),0),act=days.filter(d=>d.r.q>0||d.r.min>=2).length;
 return {days,sub,weak:Object.entries(wr).sort((a,b)=>b[1]-a[1]).slice(0,3),min,q,ok,les,act}}
const subName=s=>s==='rev'?L('Ôn câu sai','Mistake review'):SN(s);
function reportH(){const W=weekData(),mx=Math.max(10,...W.days.map(d=>d.r.min)),acc=W.q?Math.round(W.ok/W.q*100):0;
 return `<div class="pc wide rep"><h2>📊 ${L('Báo cáo 7 ngày qua','Last 7 days')} · ${esc(curProf().name||L('Bé','Child'))}</h2>
 <div class="rsum"><div><b>${Math.round(W.min)}</b><small>${L('phút học','minutes')}</small></div><div><b>${W.act}/7</b><small>${L('ngày có học','active days')}</small></div><div><b>${W.les}</b><small>${L('bài đã làm','lessons')}</small></div><div><b>${acc}%</b><small>${L('câu đúng','correct')}</small></div><div><b>🔥 ${streak()}</b><small>${L('ngày liên tiếp','day streak')}</small></div></div>
 ${W.min<1?`<div class="wkempty">${L('Tuần này chưa có thời gian học. Biểu đồ số phút mỗi ngày sẽ hiện ở đây khi bé bắt đầu học.','No learning time this week yet. Daily minutes will appear here.')}</div>`:''}<div class="wk"${W.min<1?' hidden':''} aria-label="${L('Số phút học mỗi ngày','Minutes per day')}">${W.days.map(d=>`<div class="wb"><span class="wv">${Math.round(d.r.min)}</span><i style="height:${Math.max(2,Math.round(d.r.min/mx*100))}%"></i><small>${WDS(d.t)}</small></div>`).join('')}</div>
 ${Object.keys(W.sub).length?`<h3>${L('Theo môn','By subject')}</h3><div class="rsub">${Object.entries(W.sub).sort((a,b)=>b[1].q-a[1].q).map(([s,v])=>{const p=Math.round(v.ok/v.q*100);return `<div class="rs"><span>${esc(subName(s))}</span><i class="rbar"><i style="width:${p}%;background:${p>=80?'var(--teal)':p>=60?'#f59e0b':'var(--coral)'}"></i></i><b>${p}%</b><small>${v.q} ${L('câu','q')}</small></div>`}).join('')}</div>`:`<p class="mut">${L('Tuần này bé chưa làm bài nào.','No lessons this week yet.')}</p>`}
 ${W.weak.length?`<h3>${L('Cần ôn thêm','Needs more practice')}</h3><ul class="rweak">${W.weak.map(([k,n])=>`<li><b>${esc(L(k,SKEN[k]||k))}</b> · ${L(`sai ${n} câu`,`${n} wrong`)}<br><span class="sm">${esc(ADV[k]?L(...ADV[k]):L('Cho bé làm lại bài có kỹ năng này và xem "Xem cách làm".','Redo lessons with this skill and use "Show me how".'))}</span></li>`).join('')}</ul>`:''}
 <div class="row"><button class="help" id="rpcopy">${L('Sao chép báo cáo (gửi Zalo)','Copy report')}</button><span class="sm" id="rpmsg" aria-live="polite"></span></div><textarea id="rptxt" hidden readonly></textarea></div>`}
function reportText(){const W=weekData(),acc=W.q?Math.round(W.ok/W.q*100):0,nm=curProf().name||L('Bé','Child');
 return [L(`📊 Báo cáo học tập 7 ngày của ${nm} (lớp ${cfg.grade})`,`📊 7-day report for ${nm} (grade ${cfg.grade})`),L(`• Thời gian học: ${Math.round(W.min)} phút, ${W.act}/7 ngày có học, chuỗi ${streak()} ngày`,`• Time: ${Math.round(W.min)} min, ${W.act}/7 active days, ${streak()}-day streak`),L(`• Đã làm ${W.les} bài, đúng ${acc}% (${W.ok}/${W.q} câu)`,`• ${W.les} lessons, ${acc}% correct (${W.ok}/${W.q})`),
  ...Object.entries(W.sub).map(([s,v])=>`  - ${subName(s)}: ${Math.round(v.ok/v.q*100)}% (${v.q} ${L('câu','q')})`),
  W.weak.length?L('• Cần ôn thêm: ','• Practise more: ')+W.weak.map(([k])=>L(k,SKEN[k]||k)).join(', '):'',L('Gửi từ Góc học của bé','Sent from My Study Corner')].filter(Boolean).join('\n')}

/* in phiếu bài tập */
function wsHTML(it,qs){const nm=esc(L(it.tt||it.title,it.title_en||it.tt||it.title));const P=qs.filter(q=>!q.audio&&q.type!=='speak'&&q.type!=='trace');
 const body=P.map((q,i)=>`<div class="wq">${q.passage&&!(i>0&&P[i-1].passage&&P[i-1].passage.title===q.passage.title)?`<div class="wp"><b>${esc(q.passage.title)}</b><p>${esc(q.passage.text)}</p></div>`:''}<p><b>${L('Câu','Q')} ${i+1}.</b> ${esc(qt(q))}</p>${q.pic?`<div class="qpic">${picHTML(q.pic)}</div>`:''}${q.type==='choice'?`<div class="wo">${(q.options||[]).map((o,k)=>`<span>○ ${'ABCD'[k]}. ${esc(ot(q,k))}</span>`).join('')}</div>`:`<p class="wl">${L('Trả lời','Answer')}: ..............................................................</p>`}</div>`).join('');
 const key=P.map((q,i)=>{const a=String([].concat(q.answer)[0]);const k=q.type==='choice'?(q.options||[]).indexOf(a):-1;return `<li>${k>=0?'ABCD'[k]+'. '+esc(ot(q,k)):esc(a)}</li>`}).join('');
 return `<div class="ws"><h1>${L('Phiếu bài tập','Worksheet')}: ${nm}</h1><p class="wm">${esc(SN(st.subj))} · ${L('Lớp','Grade')} ${cfg.grade} · ${L('Họ tên','Name')}: ................................ ${L('Ngày','Date')}: ...............</p>${body}${P.length<qs.length?`<p class="sm">${L('(Các câu nghe, nói và tập viết làm trên app.)','(Listening, speaking and handwriting questions are done in the app.)')}</p>`:''}<div class="wkey"><h2>${L('Đáp án (dành cho phụ huynh)','Answer key (for grown-ups)')}</h2><ol>${key}</ol></div></div>`}
async function printWS(dlOnly){const it=curItem(),qs=qsOf(it);if(!qs)return;const h=wsHTML(it,qs),msg=$('#aimsg');
 if(!dlOnly){let p=$('#printv');if(!p){p=document.createElement('div');p.id='printv';document.body.appendChild(p)}p.innerHTML=h;try{window.print()}catch(e){}if(msg)msg.innerHTML=`${L('Nếu không thấy hộp thoại in, hãy tải phiếu về rồi mở để in.','If no print dialog appeared, download the worksheet and print it from there.')} <button class="ghost sm" id="wsdl">${L('Tải phiếu','Download worksheet')}</button>`;return}
 const css=[...document.styleSheets].map(sh=>{try{return [...sh.cssRules].map(r=>r.cssText).join('\n')}catch(e){return ''}}).join('\n'),name=`phieu-bai-tap-lop${cfg.grade}-${dkey()}.html`,doc=`<!DOCTYPE html><html lang="${cfg.lang}"><head><meta charset="utf-8"><title>${L('Phiếu bài tập','Worksheet')}</title><style>${css}\nbody{background:#fff;color:#000;padding:20px}</style></head><body>${h}<script>setTimeout(()=>print(),400)<\/script></body></html>`;
 try{DL=DL||(window.claude?.use?await window.claude.use('downloads'):null)}catch(e){DL=null}
 if(DL){try{await DL.save({filename:name,data:doc});if(msg)msg.textContent=L(`Đã lưu ${name}. Mở tệp là hộp thoại in hiện ra.`,`Saved ${name}. Open it to print.`);return}catch(e){if(e&&e.code==='declined')return}}
 try{const u=URL.createObjectURL(new Blob([doc],{type:'text/html'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);if(msg)msg.textContent=L(`Đã tạo ${name}.`,`Created ${name}.`)}catch(e){if(msg)msg.textContent=L('Trình duyệt này không cho tải tệp.','This browser blocks downloads.')}}

/* luyện phát âm tiếng Anh */
const SENT3=[['Hello, I am Mai.','Xin chào, mình là Mai.'],['What is your name?','Bạn tên là gì?'],['How are you?','Bạn khỏe không?'],['I am fine, thank you.','Mình khỏe, cảm ơn bạn.'],['Nice to meet you.','Rất vui được gặp bạn.'],['This is my school.','Đây là trường của mình.'],['I like football.','Mình thích bóng đá.'],['Goodbye. See you later.','Tạm biệt. Hẹn gặp lại.']];
const vocOf=()=>{const W=(VOCW[cfg.grade]||VOCW[3]||[]).filter(w=>/^[a-z][a-z' -]*$/.test(w[0]));return W.length?W:[['hello','xin chào'],['book','quyển sách'],['pen','cái bút']]};
GEN.taSay=()=>{const [en,vi]=pick(vocOf());return {q:`Con hãy đọc to: ${en}`,q_en:`Say it out loud: ${en}`,type:'speak',say:en,vi,answer:en,sayLang:'en',skill:'Phát âm',skill_en:'Pronunciation',demo:{kind:'spell',word:en,vi}}};
GEN.taSaySent=()=>{const S2=(VOCS[cfg.grade]||[]).concat(SENT3),[en,vi]=pick(S2);return {q:`Con hãy đọc to câu: ${en}`,q_en:`Say this sentence: ${en}`,type:'speak',say:en,vi,answer:en,sayLang:'en',skill:'Phát âm',skill_en:'Pronunciation',demo:CARDS('Đọc câu tiếng Anh','Reading English',['Bấm "Nghe mẫu" và nghe thật kỹ.','Đọc chậm từng từ, rồi đọc liền cả câu.',`Câu này nghĩa là: ${vi}`],['Tap "Listen" carefully.','Read word by word, then the whole sentence.',`Meaning: ${vi}`])}};
SKEN['Phát âm']='Pronunciation';SKEN['Tập viết']='Handwriting';
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const sayMatch=(a,b)=>{const w=s=>String(s).toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);const A=w(a),B=new Set(w(b)),hit=A.filter(x=>B.has(x)).length;return A.length<=2?hit===A.length:hit/A.length>=.7};
function sayOk(i){const q=qsOf(curItem())?.[i];if(!q)return;st.ans[i]=q.say;st.chk[i]='ok';st.hx[i]=1;sfx('ok');buddy('joy',pick(CHEER()));rerQ(i);updProg()}
function listen(i){const q=qsOf(curItem())?.[i],out=$('#spr'+i),btn=$(`[data-mic="${i}"]`);if(!q||!out)return;
 const self=why=>{out.innerHTML=`${why||L('Máy này chưa dùng được micro ở đây.','The microphone is not available here.')} ${L('Con đọc to cho ba mẹ nghe rồi bấm:','Say it out loud to a grown-up, then tap:')} <button class="ghost sm" data-selfok="${i}">${L('Con đã đọc to xong','I said it out loud')}</button>`};
 if(!SR)return self();let r;try{r=new SR()}catch(e){return self()}r.lang='en-US';r.interimResults=false;r.maxAlternatives=5;btn?.classList.add('on');out.textContent=L('Bé Diều đang nghe con đọc…','Kite is listening…');hush();
 r.onresult=e=>{const alts=[...e.results[0]].map(x=>x.transcript);if(alts.some(t=>sayMatch(q.say,t)))sayOk(i);else{st.tries[i]=(st.tries[i]||0)+1;out.innerHTML=L(`Bé Diều nghe thành: "<b>${esc(alts[0]||'')}</b>". Con bấm Nghe mẫu rồi đọc lại nhé!`,`Kite heard: "<b>${esc(alts[0]||'')}</b>". Tap Listen and try again!`);sfx('no');buddy('oops',pick(ENC()))}};
 r.onerror=e=>{btn?.classList.remove('on');if(['not-allowed','service-not-allowed','audio-capture'].includes(e.error))self(L('Chưa được phép dùng micro.','Microphone access was not allowed.'));else out.textContent=L('Bé Diều chưa nghe rõ, con bấm lại và đọc to hơn nhé.','Kite didn\'t catch that. Tap again and speak a bit louder.')};
 r.onend=()=>btn?.classList.remove('on');try{r.start()}catch(e){self()}}

/* tập viết: tô chữ và số */
const TRS={1:{tv:['o ô ơ a ă â','i t u ư','e ê l b h','c x n m','g y p q','k r s v d đ'],toan:['0 1 2 3 4','5 6 7 8 9']},2:{tv:['A Ă Â B C','D Đ E Ê G','H I K L M','N O Ô Ơ P','Q R S T U','Ư V X Y']}};
const traceQ=(ch,num)=>({q:num?`Con tô theo số: ${ch}`:`Con tô theo chữ: ${ch}`,q_en:num?`Trace the number: ${ch}`:`Trace the letter: ${ch}`,type:'trace',ch,answer:ch,skill:'Tập viết',skill_en:'Handwriting',demo:CARDS('Cách tô chữ','How to trace',['Ngồi thẳng lưng, cầm bút (hoặc đặt ngón tay) thật nhẹ.','Bấm "Xem mẫu" để thấy chữ hiện ra, rồi tô theo nét đứt màu hồng.','Tô chậm, đi đều tay, không nhấc tay giữa chừng nếu được.','Tô xong bấm "Chấm chữ" để bé Diều xem nhé.'],['Sit up straight and hold the pen lightly.','Tap "Watch" to see the letter, then trace the pink dashed line.','Go slowly and smoothly.','Tap "Check" when you finish.'])});
Object.entries(TRS).forEach(([g,o])=>Object.entries(o).forEach(([s,groups])=>groups.forEach((grp,gi)=>{const ch=grp.split(' ');GEN[`trc_${g}_${s}_${gi}`]=()=>traceQ(pick(ch),s==='toan')})));
const TRF='"Nunito","Baloo 2",system-ui,sans-serif';
function trFont(c){return `600 ${Math.round(c.width*.62)}px ${TRF}`}
function trGuide(c,ctx){const W=c.width,H=c.height,ch=c.dataset.ch;ctx.clearRect(0,0,W,H);ctx.fillStyle=getComputedStyle(c).getPropertyValue('--pap')||'#fff';ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='rgba(90,110,220,.22)';ctx.lineWidth=1;for(let y=W*.125;y<H;y+=W*.125){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}ctx.strokeStyle='rgba(255,90,95,.35)';ctx.beginPath();ctx.moveTo(0,H*.75);ctx.lineTo(W,H*.75);ctx.stroke();
 ctx.font=trFont(c);ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle='rgba(255,90,95,.13)';ctx.fillText(ch,W/2,H*.75);ctx.setLineDash([7,7]);ctx.strokeStyle='rgba(255,90,95,.75)';ctx.lineWidth=2;ctx.strokeText(ch,W/2,H*.75);ctx.setLineDash([])}
function trInk(c,ctx,col){ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=c.width*.07;ctx.strokeStyle=col;(c._p||[]).forEach(p=>{ctx.beginPath();p.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));if(p.length===1)ctx.lineTo(p[0][0]+.1,p[0][1]);ctx.stroke()})}
function trDraw(c){const ctx=c.getContext('2d');trGuide(c,ctx);trInk(c,ctx,'#3b7bf6')}
function initTrace(){$$('canvas.trc').forEach(c=>{if(c._ok)return;c._ok=1;const ix=+c.id.slice(3);c._p=(st.trp&&st.trp[ix])||[];const ctx=c.getContext('2d');if(!ctx)return;trDraw(c);let on=false;
 const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.addEventListener('pointerdown',e=>{if(c.dataset.done)return;e.preventDefault();on=true;try{c.setPointerCapture(e.pointerId)}catch(er){}c._p.push([pt(e)]);trDraw(c)});
 c.addEventListener('pointermove',e=>{if(!on)return;e.preventDefault();c._p[c._p.length-1].push(pt(e));trDraw(c)});
 const up=()=>{on=false};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)})}
function trScore(c){const W=c.width,H=c.height,mk=()=>{const x=document.createElement('canvas');x.width=W;x.height=H;return x},m=mk(),t=mk(),k=mk(),mx=m.getContext('2d'),tx=t.getContext('2d'),kx=k.getContext('2d');
 [mx,tx].forEach(x=>{x.font=trFont(c);x.textAlign='center';x.fillStyle='#000';x.fillText(c.dataset.ch,W/2,H*.75)});tx.lineWidth=W*.1;tx.lineJoin='round';tx.strokeStyle='#000';tx.strokeText(c.dataset.ch,W/2,H*.75);trInk(c,kx,'#000');
 const A=mx.getImageData(0,0,W,H).data,T=tx.getImageData(0,0,W,H).data,I=kx.getImageData(0,0,W,H).data;let g=0,cov=0,n=0,out=0;
 for(let p=3;p<A.length;p+=8){const ink=I[p]>100;if(A[p]>100){g++;if(ink)cov++}if(ink){n++;if(T[p]<100)out++}}return {cov:g?cov/g:0,out:n?out/n:1,n}}
function trCheck(i){const c=$('#trc'+i),m=$('#trm'+i);if(!c||!m)return;if(!(c._p||[]).length){m.textContent=L('Con tô theo nét đứt trước nhé.','Trace the dashed line first.');return}
 const r=trScore(c);if(r.cov>=.5&&r.out<=.3){c.dataset.done=1;(st.trp=st.trp||{})[i]=c._p;st.ans[i]=c.dataset.ch;st.chk[i]='ok';st.hx[i]=1;sfx('ok');buddy('joy',L('Chữ đẹp quá!','Beautiful writing!'));rerQ(i);updProg()}
 else{st.tries[i]=(st.tries[i]||0)+1;m.textContent=r.out>.3?L('Nét tô đang đi ra ngoài chữ. Con bấm Xoá rồi tô sát nét đứt hơn nhé.','Your lines go outside the letter. Clear and stay closer to the dashed line.'):L(`Con mới tô được khoảng ${Math.round(r.cov*100)}% chữ. Tô thêm cho kín nét nhé!`,`You've traced about ${Math.round(r.cov*100)}%. Keep going to cover the whole letter!`);sfx('no')}}
function trShow(i){const c=$('#trc'+i);if(!c)return;const ctx=c.getContext('2d'),W=c.width,H=c.height;let t=0;const run=()=>{t+=.025;trGuide(c,ctx);ctx.save();ctx.beginPath();ctx.rect(0,0,W*Math.min(1,t),H);ctx.clip();ctx.font=trFont(c);ctx.textAlign='center';ctx.fillStyle='rgba(255,90,95,.85)';ctx.fillText(c.dataset.ch,W/2,H*.75);ctx.restore();trInk(c,ctx,'#3b7bf6');if(t<1.4)requestAnimationFrame(run);else trDraw(c)};run();speak(c.dataset.ch,dlang(),null,true)}

/* tài khoản và đồng bộ qua Supabase (src/cloud/supabase.ts gắn vào window.GHCloud) */
const inClaude=()=>!!window.claude||/claude\.ai|claudeusercontent|anthropic/.test(location.hostname);
const CL=()=>{const C=window.GHCloud;return C&&!inClaude()&&C.enabled()?C:null};
let acEmail=null,acBusy=false,acT=0;
const devKey=()=>{let k=null;try{k=localStorage.getItem('goc-hoc-device');if(!k){k=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));localStorage.setItem('goc-hoc-device',k)}}catch(e){k=k||'nostore'}return k};
const acMsg=(t,bad)=>{const m=$('#acmsg');if(m){m.textContent=t;m.classList.toggle('bad',!!bad)}};
const acTime=t=>new Date(t).toLocaleString(cfg.lang==='en'?'en-GB':'vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'});
async function acConsent(C){if(!cfg.consentPending)return;try{await C.recordConsent();delete cfg.consentPending;save()}catch(e){}}
async function acInit(){const C=CL();if(!C)return;try{acEmail=await C.email()}catch(e){acEmail=null}
 if(acEmail){await acConsent(C);acSync(true)}
 C.onAuth(em=>{if(em===acEmail)return;acEmail=em;if(em){acConsent(C);acSync(true)}if(st.view==='settings')renderSettings()});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')acSync(true)})}
function schedSync(){if(!acEmail)return;clearTimeout(acT);acT=setTimeout(()=>acSync(true),4000)}
async function acSync(quiet){const C=CL();if(!C||!acEmail||acBusy)return;acBusy=true;if(!quiet)acMsg(L('Đang đồng bộ…','Syncing…'));
 try{const P=curProf();let kids=await C.listChildren();
  if(!P.cid){P.cid=await C.saveChild({key:devKey()+':'+P.id,nickname:P.name||'',grade:cfg.grade,kite:cfg.kc||0});saveProf();kids=await C.listChildren()}
  else await C.saveChild({id:P.cid,nickname:P.name||'',grade:cfg.grade,kite:cfg.kc||0});
  const r=await C.getState(P.cid);let changed=false;
  if(r&&r.data){const p=bkParse(JSON.stringify(r.data)),was=Object.keys(store.les).length;bkMerge(p.data);changed=true;
   const cg=p.data.cfg||{},cAt=+cg.gat||0,lAt=+cfg.gat||0;
   /* chỉ nhận lớp trên tài khoản khi nó được chọn sau lựa chọn trên máy này */
   if(+cg.grade&&+cg.grade!==cfg.grade&&(cAt||lAt?cAt>lAt:!was)){if(cAt)cfg.gat=cAt;cfg.grade=+p.data.cfg.grade;cfg.gchose=1;st.sel=null;save();await loadGrade(cfg.grade)}}
  await C.putState(P.cid,bkPack());
  let added=0;kids.forEach(k=>{if(PROF.list.some(x=>x.cid===k.id))return;const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
   try{localStorage.setItem(pkey(id),JSON.stringify({les:{},custom:[],cfg:{grade:k.grade||1,gchose:1,kc:k.kite||0,lang:cfg.lang},toc:{},gen:{}}))}catch(e){}PROF.list.push({id,cid:k.id,name:k.nickname||'',kc:k.kite||0,g:k.grade||1});added++});
  if(added)saveProf();cfg.syncAt=Date.now();save();
  if(st.view==='settings')renderSettings();else if(changed&&!quiet&&st.view!=='learn')render();else chrome();
  acMsg(L('Đã đồng bộ lúc ','Synced at ')+acTime(cfg.syncAt)+(added?L(` · thêm ${added} hồ sơ bé từ tài khoản`,` · added ${added} child profile(s)`):''))}
 catch(e){acMsg(L('Chưa đồng bộ được: ','Sync failed: ')+(e&&e.message||e),true)}finally{acBusy=false}}
async function acSend(){const C=CL();if(!C)return;const em=($('#acem')?.value||'').trim();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return acMsg(L('Email chưa đúng.','Please check the email address.'),true);
 if(!$('#acok')?.checked)return acMsg(L('Ba mẹ cần đọc và đồng ý chính sách quyền riêng tư trước.','Please read and accept the privacy policy first.'),true);
 cfg.consentPending=C.policy;save();acMsg(L('Đang gửi…','Sending…'));
 try{await C.signInEmail(em);acMsg(L(`Đã gửi link đăng nhập tới ${em}. Mở email trên máy này rồi bấm vào link (xem cả mục Thư rác).`,`We sent a sign-in link to ${em}. Open it on this device (check spam too).`))}catch(e){acMsg(L('Chưa gửi được: ','Could not send: ')+(e&&e.message||e),true)}}
async function acGoogle(){const C=CL();if(!C)return;if(!$('#acok')?.checked)return acMsg(L('Ba mẹ cần đọc và đồng ý chính sách quyền riêng tư trước.','Please read and accept the privacy policy first.'),true);cfg.consentPending=C.policy;save();try{await C.signInGoogle()}catch(e){acMsg(String(e&&e.message||e),true)}}
async function acOut(){const C=CL();if(!C)return;await acSync(true);await C.signOut();acEmail=null;renderSettings()}
function acDel(){const C=CL();if(!C)return;gate(()=>{const c=document.createElement('div');c.className='gp';c.setAttribute('role','dialog');c.setAttribute('aria-modal','true');
 c.innerHTML=`<div class="gpb"><h2>${L('Xoá tài khoản?','Delete account?')}</h2><p>${L('Tài khoản, hồ sơ các bé và toàn bộ dữ liệu đã lưu trên máy chủ sẽ bị xoá vĩnh viễn, không khôi phục được. Dữ liệu trên máy này vẫn còn cho tới khi ba mẹ xoá trình duyệt.','Your account, the children\'s profiles and all data stored on the server will be permanently deleted. Data on this device stays until you clear the browser.')}</p><div class="row" style="justify-content:center"><button class="big" data-cf="y" style="--c:var(--coral)">${L('Xoá vĩnh viễn','Delete permanently')}</button><button class="ghost" data-cf="n">${L('Huỷ','Cancel')}</button></div></div>`;
 c.addEventListener('click',async ev=>{const b=ev.target.closest('[data-cf]');if(!b)return;c.remove();if(b.dataset.cf!=='y')return;try{await C.deleteAccount();acEmail=null;PROF.list.forEach(p=>delete p.cid);saveProf();renderSettings();acMsg(L('Đã xoá tài khoản.','Account deleted.'))}catch(e){acMsg(L('Chưa xoá được: ','Could not delete: ')+(e&&e.message||e),true)}});document.body.appendChild(c)})}
function acH(){const C=CL(),h=`<h2>${L('Tài khoản và đồng bộ','Account and sync')}</h2>`;
 if(!C)return `<div class="pc">${h}<p class="mut sm">${inClaude()?L('Đăng nhập và đồng bộ giữa các máy dùng được ở bản website của Góc học của bé. Ở đây vẫn dùng Xuất / Nhập dữ liệu như bình thường.','Sign-in and sync are available on the Góc học của bé website. Here, keep using Export / Import.'):L('Bản này chưa nối máy chủ đồng bộ. App vẫn lưu tiến độ trên máy này.','Sync is not configured for this build. Progress is saved on this device.')}</p></div>`;
 if(acEmail)return `<div class="pc">${h}<p>${L('Đang đăng nhập','Signed in as')}: <b>${esc(acEmail)}</b></p><p class="sm mut">${L('Tiến độ của bé tự đồng bộ sau mỗi bài.','Progress syncs automatically after each lesson.')}${cfg.syncAt?' '+L('Lần gần nhất: ','Last: ')+acTime(cfg.syncAt):''}</p>
 <div class="row"><button class="help" id="acsync">${L('Đồng bộ ngay','Sync now')}</button><button class="ghost" id="acout">${L('Đăng xuất','Sign out')}</button></div><p class="sm" id="acmsg" aria-live="polite"></p>
 <details class="more"><summary>${L('Xoá tài khoản','Delete account')}</summary><p class="sm">${L('Xoá vĩnh viễn tài khoản và toàn bộ dữ liệu trên máy chủ.','Permanently delete the account and all server data.')}</p><button class="ghost" id="acdel" style="color:var(--coral)">${L('Xoá tài khoản','Delete account')}</button></details></div>`;
 return `<div class="pc">${h}<p class="sm mut">${L('Đăng nhập bằng email của ba mẹ để lưu tiến độ của bé lên máy chủ và dùng trên nhiều máy. Không cần mật khẩu: app gửi link đăng nhập qua email.','Sign in with a parent\'s email to back up progress and use it on several devices. No password: we email you a sign-in link.')}</p>
 <label class="fl">${L('Email của ba mẹ','Parent\'s email')}<input id="acem" type="email" autocomplete="email" inputmode="email"></label>
 <label class="chk"><input type="checkbox" id="acok"> <span>${L('Tôi là phụ huynh của bé và đồng ý với ','I am the child\'s parent and accept the ')}<a href="${import.meta.env.BASE_URL}privacy.html" target="_blank" rel="noopener">${L('Chính sách quyền riêng tư','Privacy policy')}</a>.</span></label>
 <div class="row"><button class="help" id="acsend">${L('Gửi link đăng nhập','Email me a sign-in link')}</button>${C.google?`<button class="ghost" id="acgoogle">${L('Đăng nhập bằng Google','Sign in with Google')}</button>`:''}</div><p class="sm" id="acmsg" aria-live="polite"></p></div>`}

