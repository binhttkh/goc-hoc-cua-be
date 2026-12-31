/* hỏi Claude */
async function shrink(f){try{const b=await createImageBitmap(f),k=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(x=>r(x||f),'image/jpeg',.85))}catch(e){return f}}
async function askJSON(prompt,files,web){
 if(!SAMPLE)throw {message:L('Tính năng AI chưa dùng được ở đây.','AI is not available here.')};
 const lim=await (SAMPLE.limits?SAMPLE.limits().catch(()=>null):null);
 if(files.length&&lim&&!lim.images)throw {message:L('Bản này chưa hỗ trợ gửi ảnh.','Images are not supported here.')};
 const opts={modelTier:'default'};if(files.length)opts.images=await Promise.all(files.slice(0,4).map(shrink));if(web&&lim&&lim.webSearch&&!files.length)opts.webSearch=true;
 if(SAMPLE.json)return await SAMPLE.json(prompt,opts);
 const r=await SAMPLE(prompt,opts),m=/\{[\s\S]*\}/.exec(r.text||'');if(!m)throw {message:L('AI chưa trả về đúng định dạng.','AI did not return the right format.')};return JSON.parse(m[0])}
const errMsg=e=>e&&e.code==='not_granted'?L('Bạn đã tắt quyền dùng Claude cho trang này.','You turned off Claude for this page.'):e&&e.code==='rate_limited'?L('Đang có nhiều yêu cầu, thử lại sau ít phút.','Too many requests, try again in a few minutes.'):L('Chưa làm được: ','Could not finish: ')+((e&&e.message)||e);
const plain=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().trim();
function subjFrom(name){const p=plain(name);return SUBJ.find(s=>plain(s.name)===p||plain(s.en)===p)?.id||SUBJ.find(s=>p.includes(plain(s.name))||plain(s.name).includes(p))?.id}
const DEMO_RULES=`- type là "input" (bé tự viết đáp án) hoặc "choice" (thêm "options"; "answer" phải trùng một phần tử của "options")
- Thêm bản tiếng Anh cho mỗi câu: "q_en", "explain_en", "skill_en", và "options_en" nếu là câu chọn; thêm "title_en" cho bài
- demo.kind chọn một: column (cộng/trừ đặt tính: a, b, op là "+" hoặc "-", có thể thêm intro và intro_en), colmul (nhân đặt tính: a, b là số có một chữ số), longdiv (chia đặt tính: a, b là số có một chữ số), mul (bảng nhân: a, b), div (chia đều: a, b), sort (word, cat, cats: [{name, hint, name_en, hint_en}]), spell (word, vi: từ tiếng Anh và nghĩa tiếng Việt), cards (title, items, title_en, items_en: các ý giải thích từng bước)
- Lời giải thích dùng câu ngắn, từ ngữ quen thuộc với học sinh tiểu học, bám đúng cách trình bày trong sách
- Không chép nguyên văn bài tập trong sách; soạn câu mới cùng dạng, cùng mức độ`;
const SCHEMA=s=>`{"subj":"${s}","title":"Tên bài","title_en":"Lesson title","qs":[{"q":"Đề bài","q_en":"Question","type":"input","answer":"383","skill":"Kỹ năng","skill_en":"Skill","explain":"Giải thích ngắn","explain_en":"Short explanation","demo":{"kind":"column","a":245,"b":138,"op":"+"}}]}`;
const lessonPrompt=(s,kind,n,note)=>`Bạn là giáo viên tiểu học Việt Nam. ${kind==='dc'?'Ảnh đính kèm là đề cương ôn tập cô giáo gửi':'Ảnh đính kèm là trang sách giáo khoa'} môn ${S(s).name} lớp ${cfg.grade}, sách "${bookOf(s)}", năm học ${cfg.year}.${note?` Ghi chú của phụ huynh: ${note}.`:''}
Đọc nội dung trong ảnh (chỉ lấy phần của môn ${S(s).name}) và tạo ${n} câu bài tập ôn luyện bám sát đúng nội dung, dạng bài và cách diễn đạt của sách cho học sinh lớp ${cfg.grade}.
Chỉ trả về một đối tượng JSON, không thêm chữ nào khác:
${SCHEMA(s)}
Quy định:
${DEMO_RULES}
- Nếu ảnh không đọc được hoặc không phải tài liệu học tập, trả về {"error":"lý do"}`;
const itemPrompt=(s,it,n)=>`Bạn là giáo viên tiểu học Việt Nam. Soạn ${n} câu bài tập ôn luyện cho "${it.title}"${it.group?` (thuộc "${it.group}")`:''}, môn ${S(s).name} lớp ${cfg.grade}, sách giáo khoa "${bookOf(s)}", năm học ${cfg.year}.
Bám sát đúng nội dung, từ vựng, dạng bài và cách diễn đạt của bài này trong sách (tìm hiểu nội dung bài nếu cần). Câu hỏi phải tự đủ bằng chữ, không cần nhìn hình.
Chỉ trả về một đối tượng JSON, không thêm chữ nào khác:
${SCHEMA(s)}
Quy định:
${DEMO_RULES}`;
function normLesson(l,force){
 if(!l||typeof l!=='object')throw new Error(L('không đúng định dạng','wrong format'));
 if(l.error)throw new Error(String(l.error));
 const subj=force||l.subj;if(!SUBJ.some(s=>s.id===subj)||typeof l.title!=='string'||!Array.isArray(l.qs))throw new Error(L('thiếu subj, title hoặc qs','missing subj, title or qs'));
 const str=v=>v==null?undefined:String(v),arr=v=>Array.isArray(v)?v.map(String):undefined;
 const qs=l.qs.filter(q=>q&&typeof q.q==='string'&&q.answer!=null).map(q=>({q:q.q,q_en:str(q.q_en),type:q.type==='choice'?'choice':'input',options:arr(q.options)||[],options_en:arr(q.options_en),answer:Array.isArray(q.answer)?q.answer.map(String):String(q.answer),skill:str(q.skill)||'Khác',skill_en:str(q.skill_en),explain:str(q.explain)||'',explain_en:str(q.explain_en),demo:q.demo&&typeof q.demo==='object'?q.demo:null}));
 if(!qs.length)throw new Error(L('không có câu hỏi hợp lệ','no valid questions'));
 qs.forEach(q=>{if(q.skill_en)SKEN[q.skill]=q.skill_en});
 return {id:'c'+Date.now()+Math.floor(Math.random()*1e4),subj,title:l.title.slice(0,120),title_en:str(l.title_en)?.slice(0,120),qs,grade:cfg.grade,year:cfg.year,book:bookOf(subj)}}
async function aiItem(){const it=curItem(),m=$('#aimsg'),b=$('#aigen');if(!it)return;if(b)b.disabled=true;if(m)m.textContent=L('Claude đang soạn bài, chờ khoảng nửa phút…','Claude is writing the questions, about half a minute…');
 try{const l=normLesson(await askJSON(itemPrompt(st.subj,it,6),[],true),st.subj);store.gen[it.key]={qs:l.qs,at:Date.now()};save();reset();renderLearn()}
 catch(e){const mm=$('#aimsg');if(mm)mm.textContent=errMsg(e);const bb=$('#aigen');if(bb)bb.disabled=false}}
async function aiToc(files){const m=$('#tocmsg');m.textContent=L('Claude đang tìm mục lục…','Claude is looking for the contents…');$$('#tocweb,#tocpic').forEach(x=>x.disabled=true);
 try{const s=st.subj,r=await askJSON(`${files.length?'Ảnh đính kèm là trang mục lục của':'Hãy tìm mục lục của'} sách giáo khoa môn ${S(s).name} lớp ${cfg.grade}, bộ sách "${bookOf(s)}" (dùng năm học ${cfg.year}). Liệt kê đầy đủ các chủ đề (hoặc chủ điểm, unit) và tên từng bài theo đúng thứ tự trong sách, cả tập 1 và tập 2 nếu có. Chỉ trả về JSON: {"groups":[{"name":"Chủ đề 1: ...","items":["Bài 1: ...","Bài 2: ..."]}]}. Nếu không chắc chắn, trả về {"groups":[],"error":"lý do"}.`,files,true);
  const g=(Array.isArray(r&&r.groups)?r.groups:[]).map(x=>({g:String(x.name||'').slice(0,140),items:(Array.isArray(x.items)?x.items:[]).map(t=>({t:String(t).slice(0,160)})).filter(t=>t.t)})).filter(x=>x.items.length);
  if(!g.length)throw {message:(r&&r.error)||L('không tìm thấy mục lục','no contents found')};
  store.toc[tocKey(s)]=g;save();st.sel=null;renderLearn()}
 catch(e){const mm=$('#tocmsg');if(mm)mm.textContent=errMsg(e);$$('#tocweb,#tocpic').forEach(x=>x.disabled=false)}}

/* phụ huynh */
let pics=[];
function renderParent(){
 const g=cfg.grade,subs=subjOf(g),gs=subs.includes(st.gsubj)?st.gsubj:subs[1];st.gsubj=gs;
 const mine=store.custom;
 app.innerHTML=`<div class="par">${reportH()}
 <div class="pc wide"><h2>${L('Thiết lập sách giáo khoa','Textbook setup')}</h2>
 <div class="row"><label class="fl">${L('Lớp','Grade')}<select id="cgr">${[1,2,3,4,5].map(x=>`<option value="${x}"${x===g?' selected':''}>${L('Lớp','Grade')} ${x}</option>`).join('')}</select></label>
 <label class="fl">${L('Năm học','School year')}<select id="cyr">${yearsOf(g).slice().reverse().map(y=>`<option${y===cfg.year?' selected':''}>${y}</option>`).join('')}</select></label></div>
 <div class="yr">${cfg.year===UNI?L('Từ năm học 2026–2027, học sinh cả nước dùng thống nhất bộ sách "Kết nối tri thức với cuộc sống" của NXB Giáo dục Việt Nam (Quyết định 3588/QĐ-BGDĐT ngày 26/12/2025). Môn Tiếng Anh dùng sách Global Success. Nếu trường dạy ngoại ngữ khác hoặc chương trình riêng, chọn "Sách khác" và nhập tên.','From the 2026–2027 school year, every school in Vietnam uses the "Kết nối tri thức với cuộc sống" series from Vietnam Education Publishing House (Decision 3588/QĐ-BGDĐT, 26/12/2025). English uses Global Success. If the school uses another language or programme, choose "Other" and type the name.'):L('Trước năm học 2026–2027, mỗi trường chọn sách riêng trong danh mục Bộ đã phê duyệt. Xem danh mục trường đã công bố rồi chọn đúng sách cho từng môn. Danh sách Tiếng Anh ở đây chỉ gồm một số sách phổ biến; nếu không thấy, chọn "Sách khác".','Before 2026–2027, each school chose its own books from the approved list. Check your school\'s published list and pick the right book for each subject. The English list shows some common titles only; if yours is missing, choose "Other".')}</div>
 <div class="bks">${subs.map(id=>{const o=seriesOf(id,cfg.year),b=bset()[id]||{},oth=b.pick==='__other',pk=bookOf(id);return `<div class="bkr" style="--c:${S(id).color}"><b><i></i>${esc(SN(id))}</b><select data-bk="${id}" aria-label="${esc(SN(id))}">${o.map(x=>`<option${!oth&&x===pk?' selected':''}>${esc(x)}</option>`).join('')}<option value="__other"${oth?' selected':''}>${L('Sách khác…','Other…')}</option></select>${oth?`<input data-bkc="${id}" value="${esc(b.custom||'')}" placeholder="${L('Tên sách','Book title')}" aria-label="${L('Tên sách','Book title')}">`:''}</div>`}).join('')}</div></div>
 <div class="pc"><h2>${L('Tạo bài từ ảnh','Make a lesson from photos')}</h2>
 <p class="mut sm ai"${SAMPLE?' hidden':''} data-noai>${L('Tính năng AI chỉ dùng được khi đăng nhập Claude. Dùng cách bên dưới: sao chép câu lệnh, gửi kèm ảnh cho Claude, rồi dán kết quả.','AI only works when signed in to Claude. Use the steps below: copy the prompt, send it with the photo to Claude, then paste the result.')}</p>
 <div class="row"><label class="fl">${L('Môn','Subject')}<select id="gsj">${subOpts(gs)}</select></label>
 <label class="fl">${L('Ảnh là','Photo of')}<select id="gkd"><option value="sgk">${L('Trang sách giáo khoa','Textbook page')}</option><option value="dc"${st.gkind==='dc'?' selected':''}>${L('Đề cương cô gửi','Teacher\'s outline')}</option></select></label>
 <label class="fl">${L('Số câu','Questions')}<select id="gct">${[5,8,10].map(x=>`<option${x===(st.gct||5)?' selected':''}>${x}</option>`).join('')}</select></label></div>
 <p class="sm mut" style="margin:10px 0 0">${L('Sách','Book')}: <b>${esc(bookOf(gs))}</b> · ${L('Lớp','Grade')} ${g} · ${cfg.year}</p>
 <label class="fl" style="margin-top:10px">${L('Ghi chú (không bắt buộc)','Note (optional)')}<input id="gnt" value="${esc(st.gnote||'')}" placeholder="${L('Ví dụ: Bài 12, trang 45','e.g. Lesson 12, page 45')}"></label>
 <div class="row ai"${SAMPLE?'':' hidden'}><input type="file" id="gfl" accept="image/*" multiple hidden><button id="gpk" class="ghost">${L('Chọn ảnh (tối đa 4)','Choose photos (up to 4)')}</button><button id="gen" class="help" style="--c:var(--coral)">${L('Tạo bài bằng AI','Make lesson with AI')}</button></div>
 <div class="thumbs" id="thm"></div><p id="gmsg" class="sm" aria-live="polite"></p><div id="gpv"></div>
 <details class="more"${SAMPLE?'':' open'}><summary>${L('Cách khác: tự gửi cho Claude rồi dán kết quả','Another way: send it to Claude yourself and paste the result')}</summary>
 <ol><li>${L('Bấm sao chép câu lệnh (đã điền sẵn lớp, môn, bộ sách).','Copy the prompt (grade, subject and book already filled in).')}</li><li>${L('Mở Claude, gửi ảnh kèm câu lệnh.','Open Claude and send it with the photo.')}</li><li>${L('Dán kết quả vào ô dưới rồi bấm "Thêm bài".','Paste the result below and tap "Add lesson".')}</li></ol>
 <div class="row" style="margin-top:0"><button id="copy" class="ghost">${L('Sao chép câu lệnh','Copy prompt')}</button><span id="cmsg" class="mut sm"></span></div>
 <textarea id="pr" readonly aria-label="${L('Câu lệnh mẫu','Prompt')}" hidden></textarea>
 <textarea id="imp" aria-label="${L('Dán JSON bài mới','Paste lesson JSON')}" placeholder='{"subj":"toan","title":"...","qs":[...]}'></textarea>
 <div class="row"><button id="add" class="help" style="--c:var(--teal)">${L('Thêm bài','Add lesson')}</button><span id="imsg" class="sm" aria-live="polite"></span></div></details></div>
 <div class="pc"><h2>${L('Bài phụ huynh đã thêm','Lessons you added')}</h2>${mine.length?`<ul class="cus">${mine.map((l,i)=>`<li><span><b>${esc(SN(l.subj))}</b> · ${L('Lớp','Grade')} ${l.grade||3} · ${esc(L(l.title,l.title_en||l.title))} (${l.qs.length} ${L('câu','questions')})</span><button class="ghost" data-rm="${i}">${L('Xóa','Remove')}</button></li>`).join('')}</ul>`:`<p class="mut sm">${L('Chưa có bài nào.','None yet.')}</p>`}
 ${Object.keys(store.toc).length||Object.keys(store.gen).length?`<div class="row"><button id="clrai" class="ghost">${L('Xóa mục lục và bài do AI tạo','Clear AI contents and lessons')}</button></div>`:''}
 <p class="mut sm">${L('Bài thêm, kết quả học và thiết lập được lưu trong trình duyệt của máy này.','Lessons, results and settings are saved in this browser on this device.')}</p></div></div>`;
 drawThumbs()}
function drawThumbs(){const t=$('#thm');if(!t)return;t.innerHTML='';pics.forEach(f=>{try{const im=document.createElement('img');im.alt='';im.src=URL.createObjectURL(f);t.appendChild(im)}catch(e){}});if(pics.length&&!t.children.length)t.textContent=pics.length+L(' ảnh',' photos')}
function previewLesson(l){const pv=$('#gpv');pv.innerHTML=`<div class="pv"><b>${L('Đã thêm vào mục Học bài','Added to Lessons')}: <span id="pvt"></span></b><ol id="pvq"></ol><button id="open" class="help" style="--c:var(--teal)">${L('Mở bài ngay','Open lesson')}</button></div>`;
 $('#pvt').textContent=L(l.title,l.title_en||l.title);const ol=$('#pvq');l.qs.forEach(q=>{const li=document.createElement('li');li.textContent=qt(q);ol.appendChild(li)});pv.dataset.subj=l.subj;pv.dataset.key=l.id}
async function genLesson(){const m=$('#gmsg'),b=$('#gen');if(!pics.length){m.textContent=L('Chọn ít nhất một ảnh trước nhé.','Choose at least one photo first.');return}
 b.disabled=true;m.textContent=L('Claude đang đọc ảnh và soạn bài, chờ khoảng nửa phút…','Claude is reading the photos and writing the lesson, about half a minute…');
 try{const s=$('#gsj').value,l=normLesson(await askJSON(lessonPrompt(s,$('#gkd').value,+$('#gct').value,$('#gnt').value.trim()),pics),s);store.custom.push(l);save();m.textContent='';previewLesson(l);pics=[];drawThumbs()}
 catch(e){m.textContent=errMsg(e)}finally{b.disabled=false}}
async function scanSchedule(files){const m=$('#smsg');m.textContent=L('Claude đang đọc lịch…','Claude is reading the schedule…');
 try{const names=subjOf(cfg.grade).map(id=>S(id).name).join(', ');
  const r=await askJSON(`Ảnh là lịch kiểm tra cuối kì của học sinh lớp ${cfg.grade}. Hôm nay là ngày ${iso(T)} (năm học ${cfg.year}). Liệt kê từng bài kiểm tra gồm môn và ngày. Tên môn dùng đúng một trong: ${names}. Nếu ảnh không ghi năm, chọn năm để ngày đó gần nhất sau hôm nay. Chỉ trả về JSON: {"exams":[{"subject":"Toán","date":"YYYY-MM-DD"}]}. Nếu không đọc được, trả về {"exams":[],"error":"lý do"}.`,files);
  const ex=(Array.isArray(r&&r.exams)?r.exams:[]).map(e=>({s:subjFrom(String(e.subject||'')),d:String(e.date||''),f:''})).filter(e=>e.s&&parse(e.d));
  if(!ex.length)throw {message:(r&&r.error)||L('không tìm thấy môn và ngày nào','no subjects or dates found')};
  st.exams=ex;renderPlan();$('#smsg').textContent=L(`Đã điền ${ex.length} bài kiểm tra. Phụ huynh kiểm tra lại cho đúng nhé.`,`Filled in ${ex.length} tests. Please double-check them.`)}
 catch(e){m.textContent=errMsg(e)}}
function importJSON(){const m=$('#imsg');
 try{const o=JSON.parse($('#imp').value),arr=Array.isArray(o)?o:[o];arr.forEach(l=>store.custom.push(normLesson(l)));save();renderParent();$('#imsg').textContent=L(`Đã thêm ${arr.length} bài.`,`Added ${arr.length} lesson(s).`)}
 catch(e){m.textContent=L('Chưa đọc được: ','Could not read it: ')+e.message}}

/* cài đặt */
function renderSettings(){
 const lang=dlang(),l2=lang.slice(0,2),cur=resolveVoice(lang),vs=devVoices(l2),hasG=vs.some(v=>gOf(v)===cfg.gender),sel=cfg.vsel[l2]||'';
 const opt=(id,name,tag)=>`<label><input type="radio" name="vsel" value="${esc(id)}"${id===sel?' checked':''}><span>${esc(name)} <em>${esc(tag)}</em></span><button class="ghost" data-try="${esc(id)}">${L('Nghe thử','Try')}</button></label>`;
 const gt=v=>({f:L('Nữ','Female'),m:L('Nam','Male')})[gOf(v)]||L('Chưa rõ','Unknown');
 app.innerHTML=`<div class="set">
 <div class="pc"><h2>${L('Ngôn ngữ','Language')}</h2><p class="mut sm">${L('Áp dụng cho chữ trên màn hình, phụ đề và lời đọc. Mặc định là Tiếng Việt.','Used for on-screen text, subtitles and narration. Vietnamese is the default.')}</p>
 <div class="seg" role="group"><button data-lang="vi" aria-pressed="${cfg.lang==='vi'}">Tiếng Việt</button><button data-lang="en" aria-pressed="${cfg.lang==='en'}">English</button></div></div>
 <div class="pc"><h2>${L('Giọng đọc','Voice')}</h2>
 <div class="seg" role="group" aria-label="${L('Giọng nam hay nữ','Male or female voice')}"><button data-gen="f" aria-pressed="${cfg.gender==='f'}">${L('Giọng nữ','Female')}</button><button data-gen="m" aria-pressed="${cfg.gender==='m'}">${L('Giọng nam','Male')}</button></div>
 ${!hasG&&!sel?`<p class="warn">${cfg.gender==='m'?L('Máy này chưa có giọng nam cho ngôn ngữ đang chọn.','This device has no male voice for this language.'):L('Máy này chưa có giọng nữ cho ngôn ngữ đang chọn.','This device has no female voice for this language.')} ${TTS?L('App đang dùng giọng Claude. Mở "Chọn giọng cụ thể" và bấm Nghe thử để chọn giọng ưng ý.','The app is using a Claude voice. Open "Choose a specific voice" and tap Try to pick one you like.'):L('Có thể cài thêm giọng trong phần cài đặt ngôn ngữ, giọng nói của máy.','You can add voices in your device\'s language or speech settings.')}</p>`:''}
 <p class="cur">${L('Đang dùng','Now using')}: <span id="vnow"></span></p>
 <div class="row"><button class="help" data-try="">${L('Nghe thử','Try it')}</button></div>
 <h3 style="margin-top:18px;font-size:20px">${L('Tốc độ đọc','Speaking speed')}</h3>
 <div class="seg" role="group"><button data-spd="slow" aria-pressed="${cfg.speed==='slow'}">${L('Chậm','Slow')}</button><button data-spd="mid" aria-pressed="${cfg.speed==='mid'}">${L('Vừa','Normal')}</button><button data-spd="fast" aria-pressed="${cfg.speed==='fast'}">${L('Nhanh','Fast')}</button></div>
 <label style="display:flex;gap:10px;align-items:center;margin-top:14px;font-weight:700;min-height:44px"><input type="checkbox" id="tts2"${cfg.tts?' checked':''} style="width:22px;height:22px;min-height:0"> ${L('Tự đọc to khi xem cách làm','Read aloud automatically in "Show me how"')}</label>
 <label style="display:flex;gap:10px;align-items:center;margin-top:6px;font-weight:700;min-height:44px"><input type="checkbox" id="sfx2"${cfg.sfx?' checked':''} style="width:22px;height:22px;min-height:0"> ${L('Âm thanh vui khi làm bài (đúng, sai, hoàn thành)','Fun sounds while practising (right, wrong, finished)')}</label>
 <details class="more"${sel?' open':''}><summary>${L('Chọn giọng cụ thể','Choose a specific voice')}</summary>
 <div class="vl"><label><input type="radio" name="vsel" value=""${sel?'':' checked'}><span>${L('Tự chọn theo giọng nam/nữ ở trên','Pick automatically from male/female above')}</span></label>
 ${vs.map(v=>opt('dev:'+v.voiceURI,v.name,L('Giọng của máy','Device voice')+' · '+gt(v))).join('')}
 ${TTS?CLV.map(c=>opt('cl:'+c,'Claude: '+cap(c),L('Chưa ghi rõ nam/nữ, hãy nghe thử','Not labelled male/female, try it'))).join(''):''}</div>
 ${!vs.length&&!TTS?`<p class="warn">${L('Máy này chưa có giọng đọc cho ngôn ngữ đang chọn.','This device has no voice for this language.')}</p>`:''}</details></div>
<div class="pc"><h2>${L('Học tập và sức khoẻ','Learning and wellbeing')}</h2>
 <p class="fl2">${L('Làm từng câu một','One question at a time')}</p><div class="seg" role="group"><button data-one="auto" aria-pressed="${(cfg.one||'auto')==='auto'}">${L('Tự động (lớp 1–2)','Auto (grades 1–2)')}</button><button data-one="on" aria-pressed="${(cfg.one||'auto')==='on'}">${L('Luôn bật','Always')}</button><button data-one="off" aria-pressed="${(cfg.one||'auto')==='off'}">${L('Tắt','Off')}</button></div>
 <p class="fl2">${L('Tự đọc đề khi sang câu mới','Read each question aloud')}</p><div class="seg" role="group"><button data-ar="auto" aria-pressed="${(cfg.ar||'auto')==='auto'}">${L('Tự động (lớp 1–2)','Auto (grades 1–2)')}</button><button data-ar="on" aria-pressed="${(cfg.ar||'auto')==='on'}">${L('Luôn bật','Always')}</button><button data-ar="off" aria-pressed="${(cfg.ar||'auto')==='off'}">${L('Tắt','Off')}</button></div>
 <p class="fl2">${L('Cỡ chữ','Text size')}</p><div class="seg" role="group"><button data-fs="m" aria-pressed="${(cfg.fs||'m')==='m'}">${L('Thường','Normal')}</button><button data-fs="l" aria-pressed="${(cfg.fs||'m')==='l'}">${L('To','Large')}</button><button data-fs="xl" aria-pressed="${(cfg.fs||'m')==='xl'}">${L('Rất to','Extra large')}</button></div>
 <p class="fl2">${L('Kiểu chữ','Font')}</p><div class="seg" role="group"><button data-ff="std" aria-pressed="${(cfg.ff||'std')==='std'}">${L('Mặc định','Default')}</button><button data-ff="easy" aria-pressed="${(cfg.ff||'std')==='easy'}">${L('Chữ rõ, dễ đọc','Clear, easy to read')}</button></div>
 <div class="row"><label class="fl">${L('Giới hạn học mỗi ngày','Daily time limit')}<select id="lim">${[0,15,20,30,45,60,90].map(v=>`<option value="${v}"${(cfg.lim||0)===v?' selected':''}>${v?v+L(' phút',' min'):L('Không giới hạn','No limit')}</option>`).join('')}</select></label>
 <label class="fl">${L('Nhắc nghỉ mắt sau','Eye break every')}<select id="brk2">${[0,10,15,20,30].map(v=>`<option value="${v}"${(cfg.brk||0)===v?' selected':''}>${v?v+L(' phút',' min'):L('Không nhắc','Never')}</option>`).join('')}</select></label></div>
 <label class="chk"><input type="checkbox" id="plk"${cfg.plock===false?'':' checked'}> ${L('Khoá phụ huynh: phải giải phép tính mới vào được Phụ huynh và Cài đặt','Grown-up lock: solve a sum to open Parents and Settings')}</label></div>
  <div class="pc"><h2>${L('Xem cách làm','Show me how')}</h2>
 <p class="mut sm">${L('Để bé tập suy nghĩ, nút "Xem cách làm" chỉ mở sau khi bé đã thử làm và bấm Kiểm tra, hoặc 20 giây sau khi xem Gợi ý. Câu đúng sau khi xem cách làm chỉ được nửa điểm sao.','To build thinking, "Show me how" opens only after your child has tried and pressed Check, or 20 seconds after a Hint. Answers right after watching earn half a star point.')}</p>
 <div class="seg" role="group"><button data-dm="try" aria-pressed="${cfg.demo==='try'}">${L('Thử làm trước (khuyên dùng)','Try first (recommended)')}</button><button data-dm="open" aria-pressed="${cfg.demo==='open'}">${L('Luôn cho xem','Always available')}</button></div></div>
 <div class="pc"><h2>${L('Sao lưu và chuyển dữ liệu','Back up and move data')}</h2>
 <p class="mut sm">${L('Dữ liệu của bé (kết quả, số sao, bài phụ huynh thêm, cài đặt, lịch ôn) chỉ lưu trong trình duyệt của máy này. Hãy xuất ra một tệp rồi nhập vào máy khác để học tiếp.','Your child\'s data (results, stars, added lessons, settings, revision plan) is kept only in this browser. Export it to a file, then import it on another device.')}</p>
 <p class="sm" id="bkinfo"></p>
 <div class="row"><button class="help" id="bkexp">${L('Xuất dữ liệu','Export data')}</button><button class="ghost" id="bkimp">${L('Nhập dữ liệu','Import data')}</button><input type="file" id="bkf" accept=".json,application/json,text/plain" hidden></div>
 <details class="more" id="bkmore"><summary>${L('Không tải được tệp? Dùng mã sao lưu','Can\'t download? Use a backup code')}</summary>
 <p class="sm mut">${L('Chép mã dưới đây gửi qua Zalo hoặc email, rồi dán vào ô này trên máy kia và bấm "Nhập từ mã".','Copy the code below, send it by message or email, then paste it into this box on the other device and press "Import from code".')}</p>
 <textarea id="bkcode" rows="4" spellcheck="false" aria-label="${L('Mã sao lưu','Backup code')}"></textarea>
 <div class="row"><button class="ghost" id="bkcopy">${L('Tạo và chép mã','Make and copy code')}</button><button class="ghost" id="bkpaste">${L('Nhập từ mã','Import from code')}</button></div></details>
 <p class="sm" id="bkmsg" aria-live="polite"></p></div>${acH()}</div>`;
 $('#vnow').textContent=voiceName(cur);bkInfo()}
/* sao lưu và chuyển dữ liệu */
