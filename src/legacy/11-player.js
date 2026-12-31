/* trình phát từng bước */
const P={q:null,steps:[],i:0,on:false,tok:0};
const dlang=()=>cfg.lang==='en'?'en-US':'vi-VN';
function show(){const s=P.steps[P.i];$('#stage').innerHTML=s.html;$('#bub').textContent=s.say;$('#mt').textContent=qt(P.q);
 $('#dots').innerHTML=P.steps.map((_,k)=>`<i class="${k<=P.i?'on':''}"></i>`).join('');
 $('#prev').disabled=P.i===0;$('#next').disabled=P.i===P.steps.length-1;
 $('#playb').textContent=P.on?L('Tạm dừng','Pause'):(P.i===P.steps.length-1?L('Xem lại','Replay'):L('Tự chạy','Play'))}
function note(t){const n=$('#vnote');n.textContent=t||'';n.hidden=!t}
function run(){const t=++P.tok,s=P.steps[P.i];
 speak(s.say,s.lang||autoLang(s.say,dlang()),ok=>{if(t!==P.tok||!P.on)return;if(!ok)note(L('Có bước không phát được tiếng, bé đọc chữ trong khung nhé. Có thể đổi giọng trong Cài đặt.','A step could not be played aloud, so read the words in the box. You can change the voice in Settings.'));
  const wait=ok?650:readMs(s.say);if(P.i<P.steps.length-1)setTimeout(()=>{if(t!==P.tok||!P.on)return;P.i++;show();run()},wait);else{P.on=false;show()}})}
function openDemo(q){P.q=q;P.steps=stepsOf(q);P.i=0;P.on=true;$('#tts').checked=cfg.tts;$('#ov').classList.add('on');note(resolveVoice(dlang())?'':L('Máy này chưa có giọng đọc phù hợp, bé đọc chữ trong khung nhé.','This device has no matching voice, so read the words in the box.'));show();run();$('#close').focus()}
function closeDemo(){P.tok++;P.on=false;hush();$('#ov').classList.remove('on')}
function step(n){P.tok++;P.on=false;hush();P.i=Math.max(0,Math.min(P.steps.length-1,P.i+n));show();const s=P.steps[P.i];speak(s.say,s.lang||autoLang(s.say,dlang()))}

/* học bài */
function scoreH(qs,canNew){
 const res=qs.map((q,i)=>right(q,st.ans[i])),ok=res.filter(Boolean).length,n=qs.length,self=res.filter((x,i)=>x&&!st.seen[i]).length,p=ok/n,pts=(self+(ok-self)/2)/n,stars=pts>=.9?3:pts>=.6?2:ok?1:0;
 const wrong={};qs.forEach((q,i)=>{if(!res[i]){const k=q.skill||'Khác';(wrong[k]=wrong[k]||{q,ix:[]}).ix.push(i)}});
 const msg=p===1?L('Giỏi quá! Con làm đúng hết rồi.','Brilliant! You got them all right.'):p>=.6?L('Con làm tốt lắm! Xem lại mấy câu sai bên dưới nhé.','Great work! Let\'s look at the ones to fix below.'):L('Không sao, mình cùng xem lại cách làm từng câu nhé.','That\'s okay, let\'s go through each one together.');
 const EXs=curItem()?.kind==='exam';
 return `<div class="score"><div class="owl">${OWL(p>=.6)}</div><div class="n">${EXs?`${String(sc10(ok,n)).replace('.',',')}<small>/10</small>`:`${ok}/${n}`}</div><div><div class="stars" aria-label="${stars}/3">${'<b>★</b>'.repeat(stars)}${'★'.repeat(3-stars)}</div><h3>${msg}</h3><p class="sm selfx">${L(`Tự làm đúng: ${self} câu`,`Solved on your own: ${self}`)}${ok-self?L(` · Đúng sau khi xem cách làm: ${ok-self} câu`,` · Right after watching how: ${ok-self}`):''}${ok-self?`<br>${L('Lần sau con thử tự làm trước để được nhiều sao hơn nhé!','Next time try on your own first to earn more stars!')}`:''}</p></div>
 ${Object.keys(wrong).length?`<ul class="imp">${Object.entries(wrong).map(([k,w])=>`<li><span><b>${L('Cần cải thiện','To improve')}: ${esc(skn(w.q))}.</b> ${esc(ADV[k]?L(...ADV[k]):L('Ôn lại phần này và xem lại cách làm.','Review this part and watch how to do it again.'))}</span><button class="help" data-demo="${w.ix[0]}">${L('Xem cách làm câu','Show me how, question')} ${w.ix[0]+1}</button></li>`).join('')}</ul>`:''}
 <div class="acts">${ok<n&&!EXs?`<button id="redo" class="help">${L('Làm lại câu sai','Redo wrong answers')}</button>`:''}${canNew?`<button id="regen" class="help" style="--c:var(--teal)">${L('Làm bài mới','New questions')}</button>`:''}<button id="reset" class="ghost">${L('Làm lại từ đầu','Start again')}</button></div></div>`}
const PRAISE=()=>L(['Giỏi lắm! Đúng rồi.','Tuyệt vời!','Chính xác, con giỏi quá!','Đúng rồi, cố lên nhé!'],['Great job! Correct.','Awesome!','Exactly right!','Correct, keep going!']);
