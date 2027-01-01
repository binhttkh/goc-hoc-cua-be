function ordQ(sent,vi){const end=sent.slice(-1),core=sent.replace(/[.?!]$/,''),w=core.split(' '),keepCap=x=>/^(I|Đ?[A-ZĐ][a-zà-ỹ]*)$/.test(x)&&(x==='I'||/^(Mai|Lan|Nam|Hoa|Ben|Tony|Linda|Mary|Lucy|Bill|Trái|Đất)$/.test(x)),low=w.map((x,i)=>i===0&&!keepCap(x)?x.charAt(0).toLowerCase()+x.slice(1):x);
 const fix=a=>{const x=a.join(' ');return x.charAt(0).toUpperCase()+x.slice(1)+end};let sh=shuf(low),g=0;while(sh.join(' ')===low.join(' ')&&g++<20)sh=shuf(low);
 const o=new Set([sent]);g=0;while(o.size<3&&g++<40){const c=fix(shuf(low));if(c!==sent)o.add(c)}
 return CH(vi?`Sắp xếp các từ thành câu đúng: ${sh.join(' / ')}`:`Put the words in order: ${sh.join(' / ')}`,`Put the words in order: ${sh.join(' / ')}`,shuf([...o]),sent,vi?'Sắp xếp từ thành câu':'Câu tiếng Anh',vi?'Ordering words':'English sentences',CARDS('Sắp xếp thành câu','Word order',[vi?'Câu đúng phải có nghĩa, chữ đầu câu viết hoa, cuối câu có dấu câu.':'Câu tiếng Anh thường theo thứ tự: ai, cái gì + làm gì, là gì + phần còn lại.',`Câu đúng: ${sent}`],[vi?'A correct sentence makes sense, starts with a capital letter and ends with a punctuation mark.':'English sentences usually go: who or what + verb + the rest.',`Correct: ${sent}`]))}
function gramQ(str){const [x,a,b,c,e]=str.split('|'),full=x.replace('___',a);SKEN['Ngữ pháp']='Grammar';return {q:x,q_en:x,sayLang:'en',type:'choice',options:shuf([a,b,c].filter(Boolean)),answer:a,skill:'Ngữ pháp',skill_en:'Grammar',explain:e||'',demo:CARDS('Ghi nhớ','Remember',[full].concat(e?[e]:[]),[full].concat(e?[e]:[]))}}
if(D.ta&&D.ta.length){
 const BE=[['I','am'],['You','are'],['He','is'],['She','is'],['It','is'],['We','are'],['They','are'],['My mother','is'],['Nam and Mai','are'],['The cat','is'],['My friends','are'],['Tony','is']],CMP=['happy','at school','in the garden','fine','in the classroom'];
 const RULE=['"I" luôn đi với "am": I am = I\'m.','"He, She, It" và một người, một vật đi với "is": She is = She\'s.','"You, We, They" và nhiều người, nhiều vật đi với "are": They are = They\'re.'];
 GEN.tabe=()=>{const [sj,v]=pick(BE),c=pick(CMP);return {q:`${sj} ___ ${c}.`,q_en:`${sj} ___ ${c}.`,sayLang:'en',type:'choice',options:['am','is','are'],answer:v,skill:'Ngữ pháp: am, is, are',skill_en:'Grammar: am, is, are',explain:RULE[v==='am'?0:v==='is'?1:2],demo:CARDS('am, is hay are?','am, is or are?',RULE.concat([`Câu đúng: ${sj} ${v} ${c}.`]),['"I" goes with "am".','"He, She, It" (one person or thing) go with "is".','"You, We, They" (more than one) go with "are".',`Correct: ${sj} ${v} ${c}.`])}};
 const GIRL=['Mai','Lan','Linda','Mary','Lucy','My mother','My sister','My grandmother'],BOY=['Nam','Ben','Tony','Bill','My father','My brother','My grandfather'],IT=['My cat','The dog','My kite','The ball'];
 GEN.tapron=()=>{const r=Math.random(),[nm,ans]=r<.45?[pick(GIRL),'She']:r<.9?[pick(BOY),'He']:[pick(IT),'It'],tail=ans==='It'?'is very nice.':pick(['is nine years old.','is my friend.','is happy.','is at school.']);
  return {q:`This is ${nm.startsWith('My')||nm.startsWith('The')?nm.charAt(0).toLowerCase()+nm.slice(1):nm}. ___ ${tail}`,q_en:`This is ${nm.startsWith('My')||nm.startsWith('The')?nm.charAt(0).toLowerCase()+nm.slice(1):nm}. ___ ${tail}`,sayLang:'en',type:'choice',options:['He','She','It'],answer:ans,skill:'Ngữ pháp: He, She, It',skill_en:'Grammar: He, She, It',explain:'Con trai, đàn ông dùng He; con gái, phụ nữ dùng She; con vật, đồ vật dùng It.',demo:CARDS('He, She hay It?','He, She or It?',['Con trai, đàn ông (Nam, father, brother): He.','Con gái, phụ nữ (Mai, mother, sister): She.','Con vật, đồ vật (cat, kite): It.',`Đáp án: ${ans} ${tail}`],['Boys and men: He.','Girls and women: She.','Animals and things: It.',`Answer: ${ans} ${tail}`])}};
 const HV=[['I','have'],['You','have'],['We','have'],['They','have'],['He','has'],['She','has'],['My brother','has'],['Linda','has']],OBJ=['a kite','a doll','two cats','a ball','a new pen'];
 GEN.tahave=()=>{const [sj,v]=pick(HV),o=pick(OBJ);return {q:`${sj} ___ ${o}.`,q_en:`${sj} ___ ${o}.`,sayLang:'en',type:'choice',options:['have','has'],answer:v,skill:'Ngữ pháp: have, has',skill_en:'Grammar: have, has',explain:'I, You, We, They dùng "have"; He, She, It và một người dùng "has".',demo:CARDS('have hay has?','have or has?',['I, You, We, They: have.','He, She, It (một người, một vật): has.',`Câu đúng: ${sj} ${v} ${o}.`],['I, You, We, They: have.','He, She, It: has.',`Correct: ${sj} ${v} ${o}.`])}};
 GEN.taord=()=>{const q=ordQ(pick(D.taOrder||['I am eight years old.']),false);q.sayLang='en';return q};
 GEN.taread=()=>{const P=pick(D.taRead||[]),[x,a,,,e]=pick(P.qs).split('|');SKEN['Đọc hiểu tiếng Anh']='English reading';return {q:x,q_en:x,sayLang:'en',type:'choice',options:['True','False'],answer:a,skill:'Đọc hiểu tiếng Anh',skill_en:'English reading',explain:e||'',passage:{title:P.title,text:P.text,en:1},demo:CARDS('Đọc kĩ đoạn văn','Read carefully',[x,`Đáp án: ${a}.`].concat(e?[e]:[]),[x,`Answer: ${a}.`].concat(e?[e]:[]))}};
 TOC['3|Tiếng Anh Global Success|ta'].push({g:'Thử thách nâng cao',items:[{n:0,t:'Ngữ pháp: I am, You are, He is, She is',gen:'tabe'},{n:0,t:'Ngữ pháp: He, She hay It?',gen:'tapron'},{n:0,t:'Ngữ pháp: have hay has?',gen:'tahave'},{n:0,t:'Nâng cao: Sắp xếp từ thành câu',gen:'taord'},{n:0,t:'Nâng cao: Đọc hiểu – Đúng hay sai?',gen:'taread'},{n:0,t:'Nâng cao: Trộn đề thử thách',gen:'mx:tabe,tapron,tahave,taord,taread'}]})}

const tocKey=s=>`${cfg.grade}|${bookOf(s)}|${s}`;
const tocOf=s=>store.toc[tocKey(s)]||TOC[tocKey(s)]||null;
function gensFor(gen,toc,gi){
 if(!gen)return null;if(gen.startsWith('mx:')){const L2=gen.slice(3).split(',').filter(x=>GEN[x]);return L2.length?L2:null}
 const flat=(from,to)=>toc.slice(from,to).flatMap(g=>g.items.map(x=>x.gen)).filter(x=>x&&GEN[x]);
 if(gen==='mix'){const F=flat(gi,gi+1);return F.length?F:null}if(gen==='all')return flat(0,toc.length);if(gen==='all1')return flat(0,7);if(gen==='all2')return flat(7,16);return GEN[gen]?[gen]:null}
function genQs(list,n=6){const out=[],seen=new Set();let k=0,tries=0;const l=list.slice().sort(()=>Math.random()-.5);
 while(out.length<n&&tries<60){tries++;const q=GEN[l[k++%l.length]]();if(!seen.has(q.q)){seen.add(q.q);out.push(q)}}return out.sort((a,b)=>(a.passage?a.passage.title:'').localeCompare(b.passage?b.passage.title:''))}

/* ngân hàng câu hỏi gốc theo mức độ (public/content/bank<lớp>.js, sinh từ content-src/) */
const BANKS=[1,2,3,4,5],BKG={},BKL={};
function loadBank(g){if(!BANKS.includes(g))return Promise.resolve();if(BKG[g])return Promise.resolve();
 return new Promise(res=>{const done=()=>{regBank(g);res()};if((window.BANK||{})[g])return done();
  const s=document.createElement('script');s.src=`${import.meta.env.BASE_URL}${__CONTENT__}bank${g}.js`;s.onload=done;s.onerror=()=>res();document.head.appendChild(s)})}
function bankQ(x,subj,topic,g){
 const P=x.r?((window.BANK[g]||{}).passages||{})[x.p||topic]:null;
 let sk=x.k||(x.r?'Đọc hiểu':null),ske=null;
 if(!sk){const f=GEN[topic];if(f){try{const y=f();sk=y.skill;ske=y.skill_en}catch(e){}}}
 sk=sk||(subj==='toan'?'Giải toán':'Luyện từ và câu');ske=ske||SKEN[sk]||sk;
 const d=CARDS('Cách làm','How to solve',x.s,x.s);let q;
 if(x.o){const o=x.o.slice().sort(()=>Math.random()-.5);q=CH(x.q,x.q,o,x.a,sk,ske,d,o);q.explain=x.s[x.s.length-1];q.explain_en=q.explain}
 else q=Q(x.q,x.q,x.a,sk,ske,d);
 q.lv=x.lv;q.bank=1;if(P)q.passage={title:P.title,text:P.text};return q}
function regBank(g){const B=(window.BANK||{})[g];if(!B||BKG[g])return;BKG[g]={};
 ['toan','tv'].forEach(subj=>{const S=B[subj]||{};BKG[g][subj]={};
  Object.keys(S).forEach(topic=>{
   const parts=subj==='tv'?[['',S[topic].filter(x=>!x.r)],['r',S[topic].filter(x=>x.r)]]:[['',S[topic]]];
   parts.forEach(([suf,L2])=>{if(!L2.length)return;const id=`bk${g}_${subj}_${topic}${suf}`;
    BKL[id]=L2.map(x=>({x,subj,topic,g}));GEN[id]=()=>{const e=pick(BKL[id]);return bankQ(e.x,e.subj,e.topic,e.g)};
    BKG[g][subj][topic+suf]=id})})})}
/* bộ đề ngân hàng đi kèm các bộ tạo đề của một bài: Toán theo tên bộ tạo đề; Tiếng Việt: tvN lấy luyện từ và câu, tvdhN lấy bài đọc chủ điểm N */
/* lớp 1, 2, 4, 5: bài Tiếng Việt có mã riêng g<lớp>_tv_<chủ điểm>_<bài>; câu luyện từ và câu gắn vào mọi bài của chủ điểm, bài đọc gắn vào bài cuối chủ điểm và bài "Luyện đọc hiểu" */
function bankGens(s,gens,ctx){const B=(BKG[cfg.grade]||{})[s];if(!B||!gens)return [];
 const out=[],add=id=>{if(id&&!out.includes(id))out.push(id)};
 gens.forEach(x=>{add(B[x]);let m=/^tvdh(\d+)$/.exec(x);if(m)add(B['tv'+m[1]+'r']);
  m=/^g\d_tv_(\d+)_\d+$/.exec(x);if(m){const t='tv'+(+m[1]+1);add(B[t]);if(ctx&&ctx.read)add(B[t+'r'])}});return out}
/* đề thi ghép theo tỉ lệ mức 1 ≈ 50%, mức 2 ≈ 30%, mức 3 ≈ 20%, xếp từ dễ đến khó */
function levelExam(s,gens,n){
 const bk=[...new Set(gens.filter(x=>BKL[x]))],plain=gens.filter(x=>!BKL[x]),pool=bk.flatMap(id=>BKL[id]);
 const take=(L2,k)=>L2.slice().sort(()=>Math.random()-.5).slice(0,k);
 const mk=e=>bankQ(e.x,e.subj,e.topic,e.g);let head=[];
 if(s==='tv'){const rd=bk.filter(id=>id.endsWith('r'));if(rd.length){const id=pick(rd),ps=[...new Set(BKL[id].map(e=>e.x.p))],pp=pick(ps);head=BKL[id].filter(e=>e.x.p===pp).sort((a,b)=>a.x.lv-b.x.lv).slice(0,Math.min(5,Math.ceil(n/2))).map(mk)}}
 const rest=pool.filter(e=>!e.x.r),m=n-head.length;
 let n3=Math.round(m*.2),n2=Math.round(m*.3);
 const L3=take(rest.filter(e=>e.x.lv===3),n3),L2b=take(rest.filter(e=>e.x.lv===2),n2);
 const need1=m-L3.length-L2b.length,L1=take(rest.filter(e=>e.x.lv===1),need1);
 const seen=new Set(head.map(q=>q.q)),uniq=L3=>L3.filter(q=>!seen.has(q.q)&&(seen.add(q.q),true));
 const gq=plain.length?genQs(plain,need1-L1.length+6).filter(q=>q.type!=='trace'&&q.type!=='speak'&&!(head.length&&q.passage)):[];
 const lv1=uniq([...L1.map(mk),...gq.map(q=>(q.lv=q.lv||1,q))]).slice(0,need1);
 let out=[...head,...lv1,...uniq(L2b.map(mk)),...uniq(L3.map(mk))];
 if(out.length<n)out=out.concat(uniq(take(rest,n).map(mk)).slice(0,n-out.length));
 const tail=out.filter(q=>!q.passage).sort((a,b)=>(a.lv||1)-(b.lv||1));
 return [...out.filter(q=>q.passage),...tail].slice(0,n)}

/* bài mẫu cũ */
const TVC=[{name:'Sự vật',name_en:'Naming words',hint:'Gọi tên người, con vật, đồ vật, cây cối. Ví dụ: bạn Lan, con mèo, cái bàn.',hint_en:'Names of people, animals, things or plants. For example: bạn Lan, con mèo, cái bàn.'},{name:'Hoạt động',name_en:'Action words',hint:'Chỉ việc làm, cử động. Thử hỏi: đang làm gì? Ví dụ: chạy, đọc, viết.',hint_en:'Things we do or ways we move. Ask: what is someone doing? For example: chạy, đọc, viết.'},{name:'Đặc điểm',name_en:'Describing words',hint:'Chỉ màu sắc, hình dáng, tính nết. Thử hỏi: như thế nào? Ví dụ: đỏ, cao, ngoan.',hint_en:'Colours, shapes or personality. Ask: what is it like? For example: đỏ, cao, ngoan.'}];
const TNC=[{name:'Thực vật',name_en:'Plants',hint:'Cây cối: có rễ, thân, lá, đứng yên một chỗ để lớn lên.',hint_en:'Plants have roots, stems and leaves, and grow in one place.'},{name:'Động vật',name_en:'Animals',hint:'Con vật: tự di chuyển được, phải ăn thức ăn để sống.',hint_en:'Animals can move by themselves and must eat food to live.'}];
const tvq=(w,c)=>({q:`Từ "${w}" là từ chỉ gì?`,q_en:`What kind of word is "${w}"?`,type:'choice',options:TVC.map(x=>x.name),options_en:TVC.map(x=>x.name_en),answer:c,skill:'Từ chỉ '+c.toLowerCase(),demo:{kind:'sort',word:w,cat:c,cats:TVC}});
const tnq=(w,c)=>({q:`"${w}" thuộc nhóm nào?`,q_en:`Which group does "${w}" belong to?`,type:'choice',options:TNC.map(x=>x.name),options_en:TNC.map(x=>x.name_en),answer:c,skill:'Phân biệt thực vật và động vật',demo:{kind:'sort',word:w,cat:c,cats:TNC}});
const taq=(w,vi,alt)=>({q:`Viết từ tiếng Anh: ${vi}`,q_en:`Write the English word for: ${vi}`,type:'input',answer:alt?[w,alt]:w,skill:'Đánh vần từ vựng',demo:{kind:'spell',word:w,vi}});
const BASE=[
{subj:'tv',title:'Từ chỉ sự vật, hoạt động, đặc điểm',title_en:'Naming, action and describing words',qs:[tvq('chạy','Hoạt động'),tvq('cái bàn','Sự vật'),tvq('xanh biếc','Đặc điểm'),tvq('đọc','Hoạt động'),tvq('chăm chỉ','Đặc điểm')]},
{subj:'ta',title:'Từ vựng: đồ dùng học tập',title_en:'Vocabulary: school things',qs:[taq('pencil','cái bút chì'),taq('ruler','cái thước kẻ'),taq('book','quyển sách'),taq('eraser','cục tẩy','rubber'),{q:'"school bag" nghĩa là gì?',q_en:'What does "school bag" mean?',type:'choice',options:['cái cặp sách','cái bàn học','cây bút mực'],answer:'cái cặp sách',skill:'Nghĩa của từ',demo:{kind:'spell',word:'school bag',vi:'cái cặp sách'}}]},
{subj:'tnxh',title:'Thực vật và động vật',title_en:'Plants and animals',qs:[tnq('cây lúa','Thực vật'),tnq('con cá','Động vật'),tnq('cây xương rồng','Thực vật'),{q:'Cây cần những gì để sống và lớn lên?',q_en:'What do plants need to live and grow?',type:'choice',options:['Nước, không khí và ánh sáng','Chỉ cần đất','Chỉ cần bóng tối'],options_en:['Water, air and light','Only soil','Only darkness'],answer:'Nước, không khí và ánh sáng',skill:'Nhu cầu sống của cây',demo:CARDS('Cây cần gì để sống?','What do plants need?',['Nước: rễ hút nước từ đất lên.','Không khí: lá trao đổi khí qua những lỗ rất nhỏ.','Ánh sáng: lá dùng ánh sáng mặt trời để làm thức ăn cho cây.','Thiếu một trong ba thứ đó, cây sẽ héo và chậm lớn.'],['Water: the roots take up water from the soil.','Air: leaves take in air through tiny holes.','Light: leaves use sunlight to make food for the plant.','Without any one of these, the plant wilts and grows slowly.'])}]}];

/* danh sách bài của một môn */
function itemsOf(s){const out=[],k=tocKey(s),toc=tocOf(s);
 if(toc)toc.forEach((g,gi)=>g.items.forEach((it,ii)=>{let gens=gensFor(it.gen,toc,gi);if(s==='am'&&gens)gens=gens.concat(['amMix']);if(gens){const bg=bankGens(s,gens,{read:ii===g.items.length-1||/đọc hiểu/i.test(it.t||'')});if(bg.length)gens=gens.concat(bg)}out.push({key:`${k}#${gi}-${ii}`,kind:'toc',title:it.n?`Bài ${it.n}: ${it.t}`:it.t,n:it.n||0,tt:it.t,group:g.g,gi,gens})}));
 if(s==='am')EAR.forEach(([g,t],i)=>out.push({key:`${k}#ear-${i}`,kind:'toc',title:t,tt:t,n:0,group:L('Luyện tai cùng đàn','Ear training'),gi:99,gens:[g]}));
 if(s==='ta')[['taSay','Đọc to từ vựng','Say the words'],['taSaySent','Đọc to câu ngắn','Say short sentences']].forEach(([g,t,te],i)=>out.push({key:`${k}#say-${i}`,kind:'toc',title:t,tt:t,title_en:te,n:0,group:L('Luyện phát âm','Pronunciation'),gi:98,gens:[g]}));
 {const T=(TRS[cfg.grade]||{})[s];if(T)T.forEach((grp,i)=>out.push({key:`${k}#trc-${i}`,kind:'toc',title:grp,tt:(s==='toan'?'Tô số: ':'Tô chữ: ')+grp,title_en:(s==='toan'?'Trace numbers: ':'Trace letters: ')+grp,n:0,group:L('Tập viết','Handwriting'),gi:97,gens:[`trc_${cfg.grade}_${s}_${i}`]}))}
 store.custom.forEach(l=>{if((l.grade||3)===cfg.grade&&l.subj===s)out.push({key:l.id,kind:'custom',title:l.title,title_en:l.title_en,les:l})});
 if(cfg.grade===3)BASE.forEach((l,i)=>{if(l.subj===s)out.push({key:'s'+i,kind:'sample',title:l.title,title_en:l.title_en,les:l})});
 return out}
const ttl=it=>L(it.title,it.title_en||it.title);
const curItem=()=>{if(st.px)return st.px;const its=itemsOf(st.subj);return its.find(x=>x.key===st.sel)||null};
function qsOf(it){if(!it)return null;if(it.les)return it.les.qs;if(it.gens)return st.qc[it.key]||(st.qc[it.key]=genQs(it.gens));return store.gen[it.key]?.qs||null}
const qt=q=>L(q.q,q.q_en||q.q);
const ot=(q,i)=>L(q.options[i],(q.options_en||[])[i]||q.options[i]);
const skn=q=>{const k=q.skill||'Khác';return L(k,q.skill_en||SKEN[k]||k)};
const norm=v=>String(v??'').trim().toLowerCase().replace(/\s+/g,' ');
const tight=v=>norm(v).replace(/\s/g,'').replace(/(\d)\.(?=\d{3}(\D|$))/g,'$1').replace(/\./g,',');
const right=(q,a)=>norm(a)!==''&&[].concat(q.answer).some(x=>q.type==='choice'?norm(x)===norm(a):tight(x)===tight(a));

/* ngày */
const today=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parse=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const dd=(a,b)=>Math.round((b-a)/864e5);
const WD=()=>L(['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'],['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']);
const dm=d=>`${d.getDate()}/${d.getMonth()+1}`;
const T=today();

let st={chk:{},tries:{},hint:{},seen:{},lock:{},hx:{},view:'learn',subj:'toan',sel:'3|Kết nối tri thức với cuộc sống|toan#0-1',list:narrow(),qc:{},ans:{},sub:false,wd:45,we:75,
 exams:[['toan',8],['tv',9],['dd',12],['ta',13],['tnxh',14]].map(([s,n])=>({s,d:iso(addD(T,n)),f:''}))};

/* chẩn đoán lỗi */
const dig=(x,i)=>Math.floor(x/10**i)%10;
const noCarry=(a,b)=>{let r=0;for(let i=0;i<7;i++)r+=((dig(a,i)+dig(b,i))%10)*10**i;return r};
const absD=(a,b)=>{let r=0;for(let i=0;i<7;i++)r+=Math.abs(dig(a,i)-dig(b,i))*10**i;return r};
const noBack=(a,b)=>{let r=0;for(let i=0;i<7;i++)r+=((dig(a,i)-dig(b,i)+10)%10)*10**i;return r};
const mulNoCarry=(a,b)=>{let r=0;for(let i=0;i<7;i++)r+=((dig(a,i)*b)%10)*10**i;return r};
function diag(q,a){
 const d=q.demo||{},n=parseInt(String(a??'').replace(/\D/g,''),10);
 if(!String(a??'').trim())return L('Con chưa làm câu này. Bấm "Xem cách làm" để bé Diều chỉ nhé.','You skipped this one. Tap "Show me how" and Kite will help.');
 if(d.kind==='sort'){const c=(d.cats||[]).find(c=>c.name===d.cat)||{};return L(`"${d.word}" thuộc nhóm ${d.cat}. ${c.hint||''}`,`"${d.word}" belongs to ${c.name_en||d.cat}. ${c.hint_en||c.hint||''}`)}
 if(d.kind==='column'){const A=+d.a,B=+d.b;
  if(d.op==='+'){if(n===A-B)return L('Con đã làm phép trừ, đề bài cần phép cộng.','You subtracted, but this needs adding.');if(n===noCarry(A,B))return L('Con quên "nhớ 1" sang hàng bên trái khi tổng một hàng từ 10 trở lên.','You forgot to carry 1 to the left when a column made 10 or more.')}
  else{if(n===A+B)return L('Con đã làm phép cộng, đề bài cần phép trừ.','You added, but this needs subtracting.');if(n===absD(A,B))return L('Ở hàng không trừ được, con đã lấy số bé trừ số lớn. Phải lấy thêm 10 rồi nhớ 1 sang hàng bên trái.','Where the top digit was smaller, you took the small one from the big one. Add 10 to the top digit, then carry 1 to the left.');if(n===noBack(A,B))return L('Con đã lấy thêm 10 đúng rồi, nhưng quên "nhớ 1" cộng vào hàng bên trái.','You added 10 correctly but forgot to carry 1 to the next column.')}
  return L('Con xem lại: các số đã thẳng hàng chưa, có tính từ phải sang trái và nhớ đúng không.','Check: are the digits lined up, did you work right to left, and carry correctly?')}
 if(d.kind==='colmul'){if(n===+d.a+ +d.b)return L('Con đã cộng, đề bài cần phép nhân.','You added, but this needs multiplying.');if(n===mulNoCarry(+d.a,+d.b))return L('Con quên cộng phần nhớ vào lần nhân tiếp theo.','You forgot to add the carried number in the next step.');return L('Con nhân lại từng chữ số từ phải sang trái và nhớ cẩn thận nhé.','Multiply each digit again from right to left and carry carefully.')}
 if(d.kind==='longdiv'){if(n===d.a*d.b)return L('Con đã làm phép nhân, đề bài cần phép chia.','You multiplied, but this needs dividing.');return L(`Mẹo kiểm tra: thương × ${d.b} phải bằng ${d.a}.`,`Check: your answer × ${d.b} should equal ${d.a}.`)}
 if(d.kind==='mul'){if(n===d.a+d.b)return L('Con đã cộng hai số. Phép nhân là lấy một số nhiều lần.','You added the numbers. Multiplying means taking a number many times.');if(n===d.a*(d.b-1)||n===d.a*(d.b+1))return L(`Gần đúng rồi! Con đếm thiếu hoặc thừa một lần ${d.a}.`,`So close! You counted one ${d.a} too few or too many.`);return L(`Con ôn lại bảng nhân ${d.a} nhé.`,`Let's practise the ${d.a} times table.`)}
 if(d.kind==='div'){if(n===d.a*d.b)return L('Con đã làm phép nhân, đề bài cần phép chia.','You multiplied, but this needs dividing.');if(n===d.a-d.b)return L('Con đã làm phép trừ. Chia đều là chia thành các phần bằng nhau.','You subtracted. Sharing equally means making equal groups.');return L(`Mẹo: tìm số nào nhân với ${d.b} thì bằng ${d.a}.`,`Tip: find the number that times ${d.b} makes ${d.a}.`)}
 if(d.kind==='spell'&&q.type!=='choice'){const w=String(d.word).toLowerCase(),x=norm(a);if(x.length===w.length-1)return L('Con viết thiếu một chữ cái.','One letter is missing.');if(x.length===w.length+1)return L('Con viết thừa một chữ cái.','There is one extra letter.');if([...x].sort().join('')===[...w].sort().join(''))return L('Đủ chữ cái rồi nhưng sai thứ tự.','All the letters are there, but in the wrong order.');return L('Con nghe lại cách đánh vần từng chữ cái nhé.','Listen to the spelling letter by letter again.')}
 return ''}

/* các bước minh họa */
