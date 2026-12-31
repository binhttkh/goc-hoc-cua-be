const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL=['#ff5a5f','#12a594','#3b7bf6','#f59e0b','#a855f7','#3f9b3a','#ec4899','#0ea5e9','#84cc16','#f97316'];
const narrow=()=>matchMedia('(max-width:760px)').matches;

/* lưu trên máy */
const PKEY='goc-hoc-profiles';let PROF={list:[{id:'p0',name:'',kc:0}],cur:'p0'};
try{const v=JSON.parse(localStorage.getItem(PKEY));if(v&&Array.isArray(v.list)&&v.list.length&&v.list.some(x=>x.id===v.cur))PROF=v}catch(e){}
const saveProf=()=>{try{localStorage.setItem(PKEY,JSON.stringify(PROF))}catch(e){}};
const pkey=id=>id==='p0'?'goc-hoc-be-v1':'goc-hoc-be-v1-'+id,curProf=()=>PROF.list.find(p=>p.id===PROF.cur)||PROF.list[0];
const KEY=pkey(PROF.cur);
const blank=()=>({les:{},custom:[],cfg:{},toc:{},gen:{},rev:{},days:{},exh:[],stk:{},day:null,bonus:0});
let store=blank();
try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object')store={les:v.les||{},custom:Array.isArray(v.custom)?v.custom:[],cfg:v.cfg||{},toc:v.toc||{},gen:v.gen||{},rev:v.rev&&typeof v.rev==='object'?v.rev:{},days:v.days&&typeof v.days==='object'?v.days:{},exh:Array.isArray(v.exh)?v.exh:[],stk:v.stk&&typeof v.stk==='object'?v.stk:{},day:v.day||null,bonus:+v.bonus||0}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const cfg=store.cfg;cfg.lang=cfg.lang==='en'?'en':'vi';cfg.grade=+cfg.grade||3;cfg.bk=cfg.bk&&typeof cfg.bk==='object'?cfg.bk:{};delete cfg.books;
cfg.gender=cfg.gender==='m'?'m':'f';cfg.speed=['slow','mid','fast'].includes(cfg.speed)?cfg.speed:'mid';cfg.vsel=cfg.vsel||{};cfg.tts=cfg.tts!==false;cfg.sfx=cfg.sfx!==false;cfg.demo=cfg.demo==='open'?'open':'try';cfg.kc=Math.max(0,Math.min(7,+cfg.kc||0));cfg.lim=+cfg.lim||0;cfg.brk=cfg.brk==null?20:+cfg.brk||0;
{const P=curProf();P.g=cfg.grade;if(P.kc==null)P.kc=cfg.kc}
store.custom.forEach((l,i)=>{if(!l.id)l.id='c'+Date.now()+i});
const L=(v,e)=>cfg.lang==='en'?e:v;
const VOCW={},VOCS={};

/* môn học, lớp, năm học, sách */
const SUBJ=[{id:'toan',name:'Toán',en:'Math',color:'#ff5a5f'},{id:'tv',name:'Tiếng Việt',en:'Vietnamese',color:'#12a594'},{id:'ta',name:'Tiếng Anh',en:'English',color:'#3b7bf6'},{id:'dd',name:'Đạo đức',en:'Ethics',color:'#a855f7'},{id:'tnxh',name:'Tự nhiên và Xã hội',en:'Nature and Society',color:'#3f9b3a'},{id:'kh',name:'Khoa học',en:'Science',color:'#0ea5e9'},{id:'ls',name:'Lịch sử và Địa lí',en:'History and Geography',color:'#b45309'},{id:'tin',name:'Tin học',en:'Informatics',color:'#e08a00'},{id:'cn',name:'Công nghệ',en:'Technology',color:'#64748b'},{id:'am',name:'Âm nhạc',en:'Music',color:'#ec4899'},{id:'mt',name:'Mĩ thuật',en:'Fine Arts',color:'#f97316'},{id:'gdtc',name:'Giáo dục thể chất',en:'Physical Education',color:'#16a34a'},{id:'hdtn',name:'Hoạt động trải nghiệm',en:'Experiential Activities',color:'#7c3aed'}];
const S=id=>SUBJ.find(s=>s.id===id)||{id,name:id,en:id,color:'#64748b'};
const SN=id=>L(S(id).name,S(id).en);
const subjOf=g=>g<=2?['tv','toan','ta','dd','tnxh','am','mt','gdtc','hdtn']:g===3?['tv','toan','ta','dd','tnxh','tin','cn','am','mt','gdtc','hdtn']:['tv','toan','ta','dd','ls','kh','tin','cn','am','mt','gdtc','hdtn'];
const START={1:2020,2:2021,3:2022,4:2023,5:2024},UNI='2026-2027';
const yearsOf=g=>{const r=[];for(let y=START[g];y<=2026;y++)r.push(`${y}-${y+1}`);return r};
if(!yearsOf(cfg.grade).includes(cfg.year))cfg.year=UNI;
const EN_OLD=['Tiếng Anh Global Success','Family and Friends (National Edition)','Explore Our World','i-Learn Smart Start','Guess What!','EXTRA & Friends'];
const seriesOf=(s,y)=>y===UNI?[s==='ta'?'Tiếng Anh Global Success':'Kết nối tri thức với cuộc sống']:s==='ta'?EN_OLD:['Kết nối tri thức với cuộc sống','Chân trời sáng tạo','Cánh Diều'];
const bset=()=>cfg.bk[cfg.grade+'|'+cfg.year]||(cfg.bk[cfg.grade+'|'+cfg.year]={});
const bookOf=s=>{const b=bset()[s]||{},o=seriesOf(s,cfg.year);if(b.pick==='__other')return b.custom||L('Sách khác','Other book');return o.includes(b.pick)?b.pick:o[0]};

/* tiện ích số */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const fmt=n=>{const s=String(n);return n>=1000?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s};
const int=(v,lo,hi)=>Math.min(hi,Math.max(lo,parseInt(v,10)||0));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const PV=['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn'],PVE=['ones','tens','hundreds','thousands','ten thousands','hundred thousands'];
const SKEN={'Cộng có nhớ':'Adding with carrying','Trừ có nhớ':'Subtracting with regrouping','Giải toán có lời văn':'Word problems','Bảng nhân':'Times tables','Bảng chia':'Division facts','Từ chỉ hoạt động':'Action words','Từ chỉ sự vật':'Naming words','Từ chỉ đặc điểm':'Describing words','Đánh vần từ vựng':'Spelling','Nghĩa của từ':'Word meanings','Phân biệt thực vật và động vật':'Plants vs animals','Nhu cầu sống của cây':'What plants need','Khác':'Other'};
const ADV={'Cộng có nhớ':['Khi tổng một hàng từ 10 trở lên, viết chữ số hàng đơn vị và nhớ 1 sang hàng bên trái.','When a column adds up to 10 or more, write the ones digit and carry 1 to the left.'],'Trừ có nhớ':['Hàng nào không trừ được thì lấy thêm 10; trừ xong nhớ 1 cộng vào số trừ ở hàng bên trái.','If the top digit is too small, add 10 to it, then carry 1 to the bottom number on the left.'],'Giải toán có lời văn':['Đọc kỹ đề, gạch chân từ khóa: "nhiều hơn" thì cộng, "ít hơn" thì trừ, "gấp" thì nhân, "chia đều" thì chia.','Read slowly and underline key words: "more" means add, "fewer" means subtract, "times as many" means multiply, "shared equally" means divide.'],'Bảng nhân':['Mỗi tối đọc một bảng nhân, rồi đếm thêm để kiểm tra.','Say one times table each evening and count on to check.'],'Bảng chia':['Dùng bảng nhân để tìm kết quả phép chia.','Use the times tables to find division answers.'],'Đánh vần từ vựng':['Nghe, đọc to rồi viết lại mỗi từ 3 lần.','Listen, say it aloud, then write each word 3 times.'],'Nhân với số có một chữ số':['Nhân từ phải sang trái, nhớ cộng phần nhớ vào lần nhân tiếp theo.','Multiply from right to left and add what you carried to the next step.'],'Chia cho số có một chữ số':['Chia từ trái sang phải; mỗi lượt: chia, nhân, trừ, hạ.','Divide from left to right; each round: divide, multiply, subtract, bring down.']};

