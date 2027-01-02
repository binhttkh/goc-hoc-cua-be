document.addEventListener('toggle',e=>{const dt=e.target;if(!(dt instanceof HTMLDetailsElement)||!dt.open||!dt.closest('.toc'))return;if(Date.now()-(window.__tocAt||0)>1500)return;
 dt.parentNode.querySelectorAll(':scope>details[open]').forEach(o=>{if(o!==dt)o.open=false});
 requestAnimationFrame(()=>{const sm=dt.querySelector('summary');try{sm.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}catch(er){sm.scrollIntoView?.()}dt.classList.remove('flash');void dt.offsetWidth;dt.classList.add('flash')})},true);
document.addEventListener('change',e=>{if(e.target.id!=='bkf')return;const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;if(f.size>5e6)return bkMsg(L('Tệp quá lớn.','File too large.'),true);f.text().then(bkAsk,()=>bkMsg(L('Không đọc được tệp.','Could not read the file.'),true))});
const tryText=()=>L('Xin chào! Bé Diều sẽ đọc to từng bước giúp con.','Hello! Kite will read each step aloud for you.');

/* điều hướng, ngôn ngữ */
const I18={title:['Góc học của bé','My Study Corner'],n0:['Hôm nay','Today'],n1:['Học bài','Lessons'],n2:['Lịch ôn thi','Revision'],n3:['Phụ huynh','Parents'],n4:['Cài đặt','Settings'],close:['Đóng','Close'],prev:['Bước trước','Back'],next:['Bước sau','Next'],rd:['Đọc to','Read aloud']};
function chrome(){document.documentElement.lang=cfg.lang;const R0=document.documentElement;R0.dataset.fs=cfg.fs||'m';R0.dataset.ff=cfg.ff||'std';const bs=$('.brand>svg');if(bs)bs.outerHTML=OWL(0);const sk=$('.saykite');if(sk&&!sk.firstChild)sk.innerHTML=OWL(0);const pc=$('#pchip');if(pc){const P=curProf();pc.innerHTML=`${OWL(0)}<span>${esc(P.name||L('Bé','Me'))}</span>`;pc.setAttribute('aria-label',L('Đổi bé đang học','Switch child'))}const gc=$('#gchip');if(gc){gc.textContent=L(`Lớp ${cfg.grade} ▾`,`Grade ${cfg.grade} ▾`);gc.onclick=showGradePick;gc.setAttribute('aria-label',L('Đổi lớp','Change grade'))}const sn=$('#starn');if(sn)sn.textContent=totalStars();const sc=$('.starc');if(sc)sc.title=L('Số sao bé đã đạt','Stars earned');$$('[data-i]').forEach(e=>{const v=I18[e.dataset.i];if(v)e.textContent=L(...v)});
 $('#hsub').textContent=L(`Lớp ${cfg.grade} · tự làm bài, có bé Diều chỉ từng bước`,`Grade ${cfg.grade} · learn on your own with Kite`);
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===cfg.lang));
 $$('nav a').forEach(a=>a.dataset.v===st.view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
const VIEWS={'hom-nay':'today','hoc-bai':'learn','lich-on-thi':'plan','phu-huynh':'parent','cai-dat':'settings'};
function render(){chrome();({today:renderToday,learn:renderLearn,plan:renderPlan,parent:renderParent,settings:renderSettings})[st.view]();const b=$('#buddy');if(b)b.hidden=st.view!=='learn';if(st.view!=='learn')$('#sheet')?.remove()}
function route(){const h=location.hash.slice(1),v=VIEWS[h]||(h?null:'today');if(!v){render();return}
 if((v==='parent'||v==='settings')&&!unlocked()){gate(()=>{st.view=v;render()},()=>{const back=Object.keys(VIEWS).find(k=>VIEWS[k]===st.view)||'hom-nay';try{history.replaceState(null,'','#'+(back==='phu-huynh'||back==='cai-dat'?'hom-nay':back))}catch(e){}if(st.view==='parent'||st.view==='settings')st.view='today';render()});return}
 st.view=v;render();if(v==='learn'&&overLimit()&&!$('#lim'))showLimit()}
const reset=()=>{st.ans={};st.sub=false;st.chk={};st.tries={};st.hint={};st.seen={};st.lock={};st.hx={};st.qi=0;st.trp={}};
function setLang(l){if(l===cfg.lang)return;cfg.lang=l;save();render();
 if($('#ov').classList.contains('on')){const i=P.i;P.tok++;hush();P.steps=stepsOf(P.q);P.i=Math.min(i,P.steps.length-1);show();if(P.on)run();else{const s=P.steps[P.i];speak(s.say,s.lang||dlang())}}}

document.addEventListener('click',e=>{const t=e.target.closest('button');
 if(e.target===$('#ov'))return closeDemo();if(e.target.id==='sheet'){$('#sheet').remove();return}if(!t)return;const d=t.dataset;
 if(d.lang)setLang(d.lang);
 else if(d.s){st.px=null;st.subj=d.s;st.sel=null;st.list=true;reset();renderLearn()}
 else if(d.k){$('#sheet')?.remove();st.px=null;st.sel=d.k;st.list=false;reset();renderLearn();if(narrow())scrollTo(0,0);if(isOne()&&autoRead())readQ(0)}
 else if(d.qi!=null){const qs=qsOf(curItem());if(!qs)return;st.qi=Math.max(0,Math.min(qs.length-1,+d.qi));hush();renderLearn();if(narrow())$('#ex')?.scrollIntoView?.({block:'start'});if(autoRead())readQ(st.qi)}
 else if(d.mt!=null){const tk=mission().tasks[+d.mt];if(!tk)return;if(tk.rev){if(!startRev(true))renderToday()}else{st.px=null;st.subj=tk.s;st.sel=tk.key;st.list=false;reset();go('hoc-bai');if(isOne()&&autoRead())setTimeout(()=>readQ(0),300)}}
 else if(d.rev!=null){startRev(true)}
 else if(d.kc!=null){const i=+d.kc;if(!kcOk(i))return;cfg.kc=i;curProf().kc=i;saveProf();save();chrome();renderToday();sfx('tap')}
 else if(d.smp!=null){const q=qsOf(curItem())?.[+d.smp];if(q)speak(q.say,'en-US',null,true)}
 else if(d.mic!=null)listen(+d.mic);
 else if(d.selfok!=null)sayOk(+d.selfok);
 else if(d.trok!=null)trCheck(+d.trok);
 else if(d.trclr!=null){const c=$('#trc'+d.trclr);if(c){c._p=[];trDraw(c);const m=$('#trm'+d.trclr);if(m)m.textContent=''}}
 else if(d.trshow!=null)trShow(+d.trshow);
 else if(d.one){cfg.one=d.one;save();renderSettings()}
 else if(d.ar){cfg.ar=d.ar;save();renderSettings()}
 else if(d.fs){cfg.fs=d.fs;save();chrome();renderSettings()}
 else if(d.ff){cfg.ff=d.ff;save();chrome();renderSettings()}
 else if(d.o!=null){st.ans[d.o]=d.v;t.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t));sfx('tap');if(st.chk[d.o]){delete st.chk[d.o];rerQ(+d.o)}updProg()}
 else if(d.chk!=null){const i=+d.chk,q=qsOf(curItem())?.[i];if(q){const a=st.ans[i];st.chk[i]=!String(a??'').trim()?'empty':right(q,a)?'ok':'no';if(st.chk[i]==='no')st.tries[i]=(st.tries[i]||0)+1;if(st.chk[i]==='ok'){st.hx[i]=1;st.lock[i]=0}rerQ(i);if(st.chk[i]!=='empty')sfx(st.chk[i]==='ok'?'ok':'no');if(st.chk[i]==='ok')buddy('joy',pick(CHEER()));else if(st.chk[i]==='no')buddy('oops',pick(ENC()))}}
 else if(d.pass!=null){const q=qsOf(curItem())?.[+d.pass];if(q&&q.passage)speak(q.passage.title+'. '+q.passage.text,q.passage.en?'en-US':'vi-VN',null,true)}
 else if(d.demo!=null){const i=+d.demo,q=qsOf(curItem())?.[i];if(q){if(!st.sub&&!canDemo(i)){st.lock[i]=1;rerQ(i);return}if(!st.sub)st.seen[i]=1;openDemo(q)}}
 else if(d.lock!=null){const i=+d.lock;st.lock[i]=1;rerQ(i);sfx('tap')}
 else if(d.play!=null){const i=+d.play,q=qsOf(curItem())?.[i];if(q&&q.audio){hush();const box=t.closest('.aud');box?.classList.add('playing');$$('.aud.playing').forEach(x=>{if(x!==box)x.classList.remove('playing')});
  const card=$('#q'+i),keys=card?card.querySelectorAll('.pk'):[];if(q.audio.kind==='notes'&&keys.length){const gap=q.audio.gap||.55;q.audio.seq.forEach((k,j)=>setTimeout(()=>{const kk=keys[k];if(kk){kk.classList.add('hit');setTimeout(()=>kk.classList.remove('hit'),gap*900)}},80+j*gap*1000))}
  playAudio(q.audio,()=>box?.classList.remove('playing'))}}
 else if(d.pk!=null){const k=+d.pk;try{tone(NOTES[k][1],mctx().currentTime+.01,.6,.28)}catch(er){}t.classList.add('hit');setTimeout(()=>t.classList.remove('hit'),350);const fr=t.closest('.pianow');if(fr){const sh=fr.querySelector('.pnow');if(sh)sh.textContent=NOTES[k][0]}}
 else if(d.hx!=null){const i=+d.hx;st.hx[i]=1;hush();rerQ(i)}
 else if(d.hint!=null){const i=+d.hint;if(st.hint[i]&&st.hx[i]){st.hx[i]=0;rerQ(i);return}st.hint[i]=Date.now();st.lock[i]=0;rerQ(i);buddy('think',L('Bé Diều gợi ý cho con rồi đó!','Kite left you a hint!'));const q=qsOf(curItem())?.[i];if(q&&cfg.tts!==false)speak(hintOf(q),q.sayLang==='en'?'en-US':dlang(),null,true);setTimeout(()=>{if(st.hint[i]&&!st.sub&&$('#q'+i))rerQ(i)},20200)}
 else if(d.speak!=null){const q=qsOf(curItem())?.[+d.speak];if(q){const lg=q.sayLang==='en'?'en-US':dlang(),lab=t.textContent;t.textContent=L('Đang đọc…','Reading…');t.classList.add('on');
  speak(qt(q)+(q.type==='choice'?'. '+(q.options||[]).map((o,k)=>`${'ABCD'[k]}: ${ot(q,k)}`).join('. '):''),lg,ok=>{t.textContent=lab;t.classList.remove('on');if(!ok){const box=t.closest('.q');if(box&&!box.querySelector('.snote')){const n=document.createElement('p');n.className='snote';n.textContent=L('Máy chưa phát được tiếng. Kiểm tra âm lượng, tắt chế độ im lặng, hoặc vào Cài đặt chọn giọng khác rồi bấm "Thử".','Could not play sound. Check the volume and silent mode, or pick another voice in Settings and press "Try".');t.closest('.qb').after(n)}}},true)}}
 else if(d.del!=null){st.exams.splice(+d.del,1);renderPlan()}
 else if(d.rm!=null){store.custom.splice(+d.rm,1);save();renderParent()}
 else if(d.gen){cfg.gender=d.gen;delete cfg.vsel[dlang().slice(0,2)];save();renderSettings();speak(tryText(),dlang(),null,true)}
 else if(d.spd){cfg.speed=d.spd;save();renderSettings();speak(tryText(),dlang(),null,true)}
 else if(d.try!=null){e.preventDefault();const l2=dlang().slice(0,2),old=cfg.vsel[l2];if(d.try)cfg.vsel[l2]=d.try;speak(tryText(),dlang(),null,true);if(d.try){if(old)cfg.vsel[l2]=old;else delete cfg.vsel[l2]}}
 else switch(t.id){
  case 'submit':case 'submit2':{const qs=qsOf(curItem());const left=qs?qs.filter((q,i)=>!String(st.ans[i]??'').trim()).length:0;if(left&&curItem()?.kind!=='exam'&&!t.dataset.sure){t.dataset.sure=1;const lab=t.textContent;t.textContent=L(`Còn ${left} câu chưa làm. Bấm lần nữa để nộp`,`${left} unanswered. Tap again to submit`);buddy('think',L('Con còn câu chưa làm đó!','Some questions are still empty!'));setTimeout(()=>{if(t.isConnected){delete t.dataset.sure;t.textContent=lab}},4000);break}submit();break}
  case 'back':st.px=null;st.list=true;renderLearn();scrollTo(0,0);break;
  case 'tocsheet':{const sh=document.createElement('div');sh.id='sheet';sh.className='sheet';sh.innerHTML=`<div class="shb" role="dialog" aria-modal="true" aria-label="${L('Mục lục','Contents')}"><div class="shh"><b>${esc(SN(st.subj))}</b><button class="ghost sm" id="shx">${L('Đóng','Close')}</button></div><div class="toc">${tocSide(st.subj)}</div></div>`;document.body.appendChild(sh);sh.querySelector('[aria-current=true]')?.scrollIntoView?.({block:'center'});break}
  case 'shx':$('#sheet')?.remove();break;
  case 'bkite':buddy('',pick(TIPS()));break;
  case 'dnext':{const nx=nextItem();$('#donev')?.remove();if(nx){st.sel=nx.key;st.px=null;reset();renderLearn();scrollTo(0,0);if(isOne()&&autoRead())readQ(0)}break}
  case 'drev':$('#donev')?.remove();startRev(false);break;
  case 'dsee':$('#donev')?.remove();break;
  case 'dhome':$('#donev')?.remove();st.px=null;go('hom-nay');break;
  case 'exquit':st.px=null;reset();go('lich-on-thi');break;
  case 'exgo':{if(!startExam($('#exs').value,$('#exk').value)){const m=$('#exmsg');if(m)m.textContent=L('Môn này chưa có đủ bài để thi thử.','Not enough lessons in this subject for a test yet.')}break}
  case 'wsprint':printWS(false);break;
  case 'wsdl':printWS(true);break;
  case 'rpcopy':{const tx=reportText(),m=$('#rpmsg');navigator.clipboard?.writeText(tx).then(()=>{m.textContent=L('Đã sao chép. Dán vào Zalo để gửi.','Copied.')},()=>{const a=$('#rptxt');a.hidden=false;a.value=tx;a.select();m.textContent=L('Hãy giữ để sao chép.','Long-press to copy.')})||(()=>{const a=$('#rptxt');a.hidden=false;a.value=tx;a.select()})();break}
  case 'pchip':profPick();break;
  case 'acsend':acSend();break;case 'acgoogle':acGoogle();break;case 'acsync':acSync(false);break;
  case 'acout':acOut();break;case 'acdel':acDel();break;
  case 'regen':{const it=curItem();if(it&&it.gens){st.qc[it.key]=genQs(it.gens);reset();renderLearn()}break}
  case 'aigen':aiItem();break;
  case 'tocweb':aiToc([]);break;
  case 'tocpic':$('#tocf').click();break;
  case 'redo':{const qs=qsOf(curItem());qs.forEach((q,i)=>{if(!right(q,st.ans[i]))delete st.ans[i]});st.sub=false;st.chk={};renderLearn();break}
  case 'reset':reset();renderLearn();break;
  case 'addx':st.exams.push({s:subjOf(cfg.grade).find(id=>!st.exams.some(e=>e.s===id))||'toan',d:iso(addD(T,10)),f:''});renderPlan();break;
  case 'scan':$('#sf').click();break;
  case 'gpk':$('#gfl').click();break;
  case 'gen':genLesson();break;
  case 'open':{st.subj=$('#gpv').dataset.subj;st.sel=$('#gpv').dataset.key;st.list=false;reset();location.hash='hoc-bai';break}
  case 'clrai':store.toc={};store.gen={};save();renderParent();break;
  case 'copy':{const p=lessonPrompt($('#gsj').value,$('#gkd').value,+$('#gct').value,$('#gnt').value.trim());navigator.clipboard.writeText(p).then(()=>$('#cmsg').textContent=L('Đã sao chép.','Copied.'),()=>{const a=$('#pr');a.hidden=false;a.value=p;a.select();$('#cmsg').textContent=L('Hãy nhấn Ctrl+C (hoặc giữ để sao chép).','Press Ctrl+C (or long-press to copy).')});break}
  case 'add':importJSON();break;
  case 'close':closeDemo();break;
  case 'prev':step(-1);break;case 'next':step(1);break;
  case 'playb':if(P.on){P.on=false;P.tok++;hush();show()}else{if(P.i===P.steps.length-1)P.i=0;P.on=true;show();run()}break}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(t.id==='sf'&&t.files.length){scanSchedule([...t.files]);t.value=''}
 else if(t.id==='tocf'&&t.files.length){aiToc([...t.files].slice(0,4));t.value=''}
 else if(t.id==='gfl'&&t.files.length){pics=[...t.files].slice(0,4);t.value='';drawThumbs();$('#gmsg').textContent=''}
 else if(t.id==='cgr'){setGrade(+t.value)}
 else if(t.id==='cyr'){cfg.year=t.value;st.sel=null;save();render()}
 else if(d.bk){bset()[d.bk]={...(bset()[d.bk]||{}),pick:t.value};st.sel=null;save();renderParent()}
 else if(t.id==='gsj'){st.gsubj=t.value;renderParent()}
 else if(t.id==='gkd')st.gkind=t.value;else if(t.id==='gct')st.gct=+t.value;
 else if(t.name==='vsel'){const l2=dlang().slice(0,2);if(t.value)cfg.vsel[l2]=t.value;else delete cfg.vsel[l2];save();$('#vnow').textContent=voiceName(resolveVoice(dlang()))}
 else if(t.id==='tts2'||t.id==='tts'){cfg.tts=t.checked;save()}
 else if(t.id==='sfx2'){cfg.sfx=t.checked;save();if(cfg.sfx)sfx('ok')}
 else if(t.id==='lim'){cfg.lim=+t.value||0;save()}
 else if(t.id==='exs'){const k=$('#exk'),cur=k.value,ks=exKinds(cfg.grade,t.value);k.innerHTML=ks.map(e=>`<option value="${e[0]}"${e[0]===cur?' selected':''}>${L(e[1],e[2])}</option>`).join('');const i=$('#exinfo');if(i)i.textContent=exInfo(cfg.grade,t.value)}
 else if(t.id==='brk2'){cfg.brk=+t.value||0;save()}
 else if(t.id==='plk'){if(t.checked)cfg.plock=true;else cfg.plock=false;save()}
});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.a!=null){st.ans[d.a]=t.value;if(st.chk[d.a]){delete st.chk[d.a];const el=$('#q'+d.a);if(el){el.classList.remove('good','bad');el.querySelector('.ifb')?.remove()}}updProg()}
 else if(d.e!=null){st.exams[+d.e][d.k]=t.value;if(d.k==='s')t.parentNode.outerHTML=erH(st.exams[+d.e],+d.e);renderOut()}
 else if(t.id==='wd'||t.id==='we'){st[t.id]=int(t.value,0,240);renderOut()}
 else if(d.bkc){bset()[d.bkc]={pick:'__other',custom:t.value.slice(0,120)};save()}
 else if(t.id==='gnt')st.gnote=t.value});
document.addEventListener('keydown',e=>{if(!$('#ov').classList.contains('on')){if(e.key==='Enter'&&e.target.dataset?.a!=null){e.preventDefault();const nx=$(`#a${+e.target.dataset.a+1}`);if(nx)nx.focus();else e.target.blur()}return}
 if(e.key==='Escape')closeDemo();else if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1)});
addEventListener('hashchange',route);
if(canSS)try{speechSynthesis.getVoices();speechSynthesis.addEventListener('voiceschanged',()=>{if(st.view==='settings')renderSettings()})}catch(e){}
const use=window.claude?.use;
if(use){use('tts').then(t=>{TTS=t||null;if(TTS&&st.view==='settings')renderSettings()}).catch(()=>{});
 use('sample').then(s=>{SAMPLE=s||null;if(SAMPLE){$$('.ai').forEach(x=>{x.hidden=x.hasAttribute('data-noai')});const dt=$('details.more');if(dt&&st.view==='parent')dt.open=false;const tm=$('#tocmsg');if(tm)tm.textContent='';const am=$('#aimsg');if(am&&!am.textContent.startsWith('C'))am.textContent=''}}).catch(()=>{})}

const hot=window.claude?.hot;
hot?.snapshot?.(()=>({st}));
function setGrade(g){cfg.grade=g;cfg.gchose=1;cfg.gat=Date.now();{const P=curProf();P.g=g;saveProf()}setTimeout(()=>typeof schedSync==='function'&&schedSync(),0);if(!yearsOf(cfg.grade).includes(cfg.year))cfg.year=UNI;st.sel=null;st.list=false;reset();save();$('#gp')?.remove();loadGrade(g).then(render)}
function showGradePick(){if($('#gp'))return;const d=document.createElement('div');d.id='gp';d.className='gp';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="gpb"><div class="owl">${OWL(true)}</div><h2>${L('Bé học lớp mấy?','Which grade is your child in?')}</h2><p class="sm mut">${L('Chọn lớp để mở đúng sách, mục lục và bài tập. Có thể đổi lại bất cứ lúc nào ở góc trên.','Pick a grade to open the right books, contents and exercises. You can change it any time from the top.')}</p>
 <div class="gpl">${[1,2,3,4,5].map(n=>`<button data-g="${n}" aria-pressed="${n===cfg.grade}"><b>${n}</b><span>${L('Lớp','Grade')} ${n}</span></button>`).join('')}</div>${cfg.gchose?`<button class="ghost" data-g="x">${L('Đóng','Close')}</button>`:''}</div>`;
 d.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='x'){d.remove();return}setGrade(+b.dataset.g)});document.body.appendChild(d);d.querySelector('[data-g]')?.focus?.()}
if(import.meta.env.MODE==='e2e')window.__ui={showBreak,showLimit,profPick,gate,showDone,showGradePick,acDel};
const start=d=>{if(d&&d.st)st={...st,...d.st};loadGrade(cfg.grade).then(()=>{route();if(!cfg.gchose)showGradePick();acInit()})};
hot?.ready?hot.ready(start):start(hot?.data??{});
