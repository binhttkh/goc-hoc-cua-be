function grid(W,rows,hi){let h=`<div class="cg" style="--w:${W+1}">`;rows.forEach(r=>{if(r==='line'){h+='<span class="ln"></span>';return}
 h+=`<span>${r.op||''}</span>`;for(let i=0;i<W;i++)h+=`<span class="${r.c||''}${i===hi?' hi':''}${r.nw&&r.nw.includes(i)?' new':''}">${String(r.v[i]??'').trim()}</span>`});return h+'</div>'}
function colSteps(d){
 const a=int(d.a,0,999999),b=int(d.b,0,999999),op=d.op==='-'?'-':'+',res=op==='+'?a+b:a-b;
 if(res<0)return [{say:L('Số bị trừ phải lớn hơn số trừ.','The first number must be bigger.'),html:''}];
 const A=String(a),B=String(b),W=Math.max(A.length,B.length,String(res).length);
 const ad=A.padStart(W,' ').split(''),bd=B.padStart(W,' ').split(''),rd=Array(W).fill(''),cy=Array(W).fill('');
 const NM=L(PV,PVE),SH=L(['ĐV','Ch','Tr','Ng','CN','TN'],['O','T','H','Th','TTh','HTh']),lb=Array.from({length:W},(_,i)=>SH[W-1-i]);
 const g=(hi,nr,nc)=>grid(W,[{v:lb,c:'lb'},{v:cy,c:'cy',nw:[nc]},{v:ad},{v:bd,op:op==='+'?'+':'−'},'line',{v:rd,c:'r',nw:[nr]}],hi);
 const s=[],intro=L(d.intro,d.intro_en||'');
 if(intro)s.push({say:String(intro),html:g(-1)});
 s.push({say:L(`Đặt tính: viết ${a} ở trên, ${b} ở dưới, các hàng thẳng cột với nhau: đơn vị thẳng đơn vị, chục thẳng chục, trăm thẳng trăm. Rồi tính từ phải sang trái.`,`Write ${a} on top and ${b} underneath, lining up the columns: ones under ones, tens under tens, hundreds under hundreds. Then work from right to left.`),html:g(-1)});
 let c=0;
 for(let k=0;k<W;k++){const i=W-1-k,t=+ad[i]||0,u=+bd[i]||0,cn=NM[k];let txt,dg,nc=0;
  if(op==='+'){
   if(ad[i]===' '&&bd[i]===' '){dg=c;txt=L(`Còn nhớ 1, con viết 1 ở hàng ${cn}.`,`We still carry 1, so write 1 in the ${cn} column.`)}
   else{const sm=t+u+c;dg=sm%10;nc=sm>9?1:0;
    txt=L(`Hàng ${cn}: ${t} cộng ${u} bằng ${t+u}`+(c?`, thêm 1 đã nhớ là ${sm}.`:'.')+(nc?` Viết ${dg}, nhớ 1.`:` Viết ${dg}.`),`${cap(cn)} column: ${t} plus ${u} is ${t+u}`+(c?`, plus the 1 we carried makes ${sm}.`:'.')+(nc?` Write ${dg}, carry 1.`:` Write ${dg}.`))}
   rd[i]=String(dg)}
  else{const v=u+c,pre=c?L(`${u} thêm 1 bằng ${v}. `,`${u} plus the 1 we carried is ${v}. `):'';
   if(t>=v){dg=t-v;txt=L(`Hàng ${cn}: ${pre}${t} trừ ${v} bằng ${dg}. Viết ${dg}.`,`${cap(cn)} column: ${pre}${t} minus ${v} is ${dg}. Write ${dg}.`)}
   else{dg=10+t-v;nc=1;txt=L(`Hàng ${cn}: ${pre}${t} không trừ được ${v}, lấy ${10+t} trừ ${v} bằng ${dg}. Viết ${dg}, nhớ 1.`,`${cap(cn)} column: ${pre}${t} is smaller than ${v}, so we use ${10+t}. ${10+t} minus ${v} is ${dg}. Write ${dg}, carry 1.`)}
   if(i===0&&dg===0&&W>1){txt+=L(' Số 0 đứng đầu thì không cần viết.',' We do not write a zero at the front.');rd[i]=''}else rd[i]=String(dg)}
  if(nc&&i>0)cy[i-1]='1';
  s.push({say:txt,html:g(i,i,nc&&i>0?i-1:-1)});c=nc}
 s.push({say:L(`Vậy ${a} ${op==='+'?'cộng':'trừ'} ${b} bằng ${res}.`+(op==='-'?` Thử lại: ${res} cộng ${b} bằng ${a}. Đúng rồi!`:''),`So ${a} ${op==='+'?'plus':'minus'} ${b} equals ${res}.`+(op==='-'?` Check: ${res} plus ${b} equals ${a}. Correct!`:'')),html:g(-1)});
 return s}
function colmulSteps(d){
 const a=int(d.a,1,99999),b=int(d.b,1,9),res=a*b,A=String(a),W=String(res).length;
 const ad=A.padStart(W,' ').split(''),bd=String(b).padStart(W,' ').split(''),rd=Array(W).fill(''),cy=Array(W).fill('');
 const SH=L(['ĐV','Ch','Tr','Ng','CN','TN'],['O','T','H','Th','TTh','HTh']),lb=Array.from({length:W},(_,i)=>SH[W-1-i]);
 const g=(hi,nr,nc)=>grid(W,[{v:lb,c:'lb'},{v:cy,c:'cy',nw:[nc]},{v:ad},{v:bd,op:'×'},'line',{v:rd,c:'r',nw:nr}],hi);
 const s=[{say:L(`Đặt tính: viết ${a} ở trên, ${b} ở dưới thẳng hàng đơn vị. Nhân lần lượt từ phải sang trái.`,`Write ${a} on top and ${b} under the ones digit. Multiply from right to left.`),html:g(-1,[])}];
 let c=0;
 for(let k=0;k<A.length;k++){const i=W-1-k,t=+ad[i],p=b*t+c,last=k===A.length-1,nc=Math.floor(p/10);let nr=[i];
  let txt=L(`${b} nhân ${t} bằng ${b*t}`+(c?`, thêm ${c} bằng ${p}`:''),`${b} times ${t} is ${b*t}`+(c?`, plus ${c} carried makes ${p}`:''));
  if(last){const ps=String(p);ps.split('').forEach((ch,j)=>{rd[i-(ps.length-1-j)]=ch});nr=ps.split('').map((_,j)=>i-(ps.length-1-j));txt+=L(`, viết ${p}.`,`, write ${p}.`)}
  else{rd[i]=String(p%10);txt+=L(`, viết ${p%10}`+(nc?`, nhớ ${nc}.`:'.'),`, write ${p%10}`+(nc?`, carry ${nc}.`:'.'));if(nc)cy[i-1]=String(nc)}
  s.push({say:txt,html:g(i,nr,!last&&nc?i-1:-1)});c=nc}
 s.push({say:L(`Vậy ${a} nhân ${b} bằng ${res}.`,`So ${a} times ${b} equals ${res}.`),html:g(-1,[])});
 return s}
function longdivSteps(d){
 const b=int(d.b,1,99),a=int(d.a,b,9999999),A=String(a),D=A.split('').map(Number),n=D.length,s=[];
 const rows=[{c:Object.fromEntries(D.map((x,i)=>[i,x])),u:[]}];let q='',lines=[],cur=0,started=false,wr=0,r=0;
 const put=(num,end)=>{const t=String(num),o={};for(let k=0;k<t.length;k++)o[end-t.length+1+k]=t[k];return o};
 const H=(hi={})=>{const hc=(ri,ci)=>(hi[ri]||[]).includes(ci);
  const L2=rows.map((R0,ri)=>`<div class="ldr2">${Array.from({length:n},(_,ci)=>`<span class="${hc(ri,ci)?'hi ':''}${(R0.u||[]).includes(ci)?'u ':''}${R0.nw===ci?'nw':''}">${R0.c[ci]??''}</span>`).join('')}</div>`).join('');
  return `<div class="st ldwrap"><div class="ld2" style="--n:${n}"><div class="ldl2">${L2}</div><div class="ldr3"><div class="ldd">${b}</div><div class="ldq2">${[...q].map((x,k)=>`<span class="${hi.q&&k===q.length-1?'hi':''}">${x}</span>`).join('')||'&nbsp;'}</div></div></div>
  <ul class="ldnote">${lines.map((x,k)=>`<li class="${k===lines.length-1?'new':''}">${esc(x)}</li>`).join('')}</ul></div>`};
 const say=(t,hi)=>s.push({say:t,html:H(hi)}),setLine=t=>{lines[lines.length-1]=t};
 say(L(`Đặt tính: viết số bị chia ${a} bên trái, số chia ${b} bên phải. Chia lần lượt từ trái sang phải. Mỗi lượt làm 3 việc: chia, nhân, trừ. Rồi hạ chữ số tiếp theo xuống.`,`Write ${a} on the left and ${b} on the right. Divide from left to right. Each round: divide, multiply, subtract, then bring down the next digit.`));
 for(let i=0;i<n;i++){cur=cur*10+D[i];
  if(!started&&cur<b&&i<n-1)continue;
  let line='',hiCur;
  if(!started){hiCur={0:Array.from({length:i+1},(_,k)=>k)};lines.push('');
   line=i>0?L(`${A.slice(0,i)} bé hơn ${b} nên lấy ${cur}. `,`${A.slice(0,i)} is less than ${b}, so use ${cur}. `):'';
   say(line+L(`Lượt 1: lấy ${cur} chia cho ${b}.`,`Round 1: divide ${cur} by ${b}.`),hiCur)}
  else{rows[wr].c[i]=D[i];rows[wr].nw=i;lines.push('');line=L(`Hạ ${D[i]}, được ${cur}; `,`Bring down ${D[i]} to make ${cur}; `);setLine(line);
   hiCur={0:[i],[wr]:Object.keys(rows[wr].c).map(Number)};say(L(`Hạ ${D[i]} xuống, viết bên phải số ${r}, được ${cur}.`,`Bring the ${D[i]} down next to ${r}: we get ${cur}.`),hiCur);delete rows[wr].nw}
  const qd=Math.floor(cur/b),p=qd*b;r=cur-p;q+=qd;
  line+=L(`${cur} chia ${b} được ${qd}, viết ${qd}. `,`${cur} ÷ ${b} = ${qd}, write ${qd}. `);setLine(line);
  say(L(`${cur} chia ${b} được ${qd}, viết ${qd} vào thương.`+(qd===0?` Vì ${cur} bé hơn ${b} nên viết 0.`:''),`${cur} divided by ${b} is ${qd}; write ${qd} in the answer.`+(qd===0?` ${cur} is less than ${b}, so write 0.`:'')),{...hiCur,q:true});
  const pr=put(p,i);rows.push({c:pr,u:Object.keys(pr).map(Number).concat(Object.keys(hiCur[started?wr:0]).length?[]:[])});
  const pRow=rows.length-1;rows[pRow].u=Array.from({length:Math.max(String(cur).length,String(p).length)},(_,k)=>i-k);
  line+=L(`${qd} nhân ${b} bằng ${p}; `,`${qd} × ${b} = ${p}; `);setLine(line);
  say(L(`${qd} nhân ${b} bằng ${p}. Viết ${p} thẳng cột, dưới ${cur}.`,`${qd} times ${b} is ${p}. Write ${p} lined up under ${cur}.`),{[pRow]:Object.keys(pr).map(Number),q:true});
  rows.push({c:put(r,i),u:[]});wr=rows.length-1;
  line+=L(`${cur} trừ ${p} bằng ${r}.`,`${cur} − ${p} = ${r}.`);setLine(line);
  say(L(`Kẻ một gạch ngang rồi trừ: ${cur} trừ ${p} bằng ${r}.`+(i===n-1?'':` Số ${r} bé hơn ${b}, đúng rồi.`),`Draw a line and subtract: ${cur} minus ${p} is ${r}.`),{[wr]:Object.keys(put(r,i)).map(Number)});
  started=true;cur=r}
 lines.push(L(`${A} : ${b} = ${+q}${r?` (dư ${r})`:''}`,`${A} ÷ ${b} = ${+q}${r?` remainder ${r}`:''}`));
 say(r?L(`Hết chữ số để hạ. Vậy ${a} chia ${b} bằng ${+q}, dư ${r}. Số dư ${r} bé hơn số chia ${b} là đúng.`,`No more digits. So ${a} divided by ${b} is ${+q}, remainder ${r}. The remainder ${r} is less than ${b}, good.`):L(`Hết chữ số để hạ, số dư bằng 0. Vậy ${a} chia ${b} bằng ${+q}, đây là phép chia hết.`,`No more digits and nothing left over. So ${a} divided by ${b} is ${+q} exactly.`),{q:false,[wr]:Object.keys(rows[wr].c).map(Number)});
 lines.push(L(`Thử lại: ${+q} × ${b}${r?` + ${r}`:''} = ${a}`,`Check: ${+q} × ${b}${r?` + ${r}`:''} = ${a}`));
 say(L(`Thử lại cho chắc: ${+q} nhân ${b}${r?` cộng ${r}`:''} bằng ${a}. Đúng rồi!`,`Let's check: ${+q} times ${b}${r?` plus ${r}`:''} equals ${a}. Correct!`));
 return s}
function mulSteps(d){
 const a=int(d.a,1,12),b=int(d.b,1,10);
 const gs=k=>Array.from({length:k},(_,j)=>`<div class="grp${j===k-1?' new':''}" style="--c:${COL[j%10]}">${'<i></i>'.repeat(a)}</div>`).join('');
 const s=[],intro=L(d.intro,d.intro_en||'');if(intro)s.push({say:String(intro),html:`<div class="st"><div class="expr">${a} × ${b}</div></div>`});
 s.push({say:L(`${a} nhân ${b} nghĩa là ${a} được lấy ${b} lần. Mình xếp ${b} nhóm, mỗi nhóm có ${a} chấm tròn.`,`${a} times ${b} means ${a} taken ${b} times. We make ${b} groups with ${a} dots in each.`),html:`<div class="st"><div class="expr">${a} × ${b}</div><p class="vi">${L(`${a} được lấy ${b} lần`,`${a} taken ${b} times`)}</p></div>`});
 for(let k=1;k<=b;k++)s.push({say:k===1?L(`Lần thứ nhất: ${a}.`,`First time: ${a}.`):L(`Lần thứ ${k}: thêm ${a} nữa, được ${a*k}.`,`Time ${k}: add ${a} more, that makes ${a*k}.`),html:`<div class="st"><div class="gs">${gs(k)}</div><div class="expr">${Array(k).fill(a).join(' + ')} = ${a*k}</div></div>`});
 const m=Array.from({length:b},(_,k)=>a*(k+1));
 s.push({say:L(`Vậy ${a} nhân ${b} bằng ${a*b}. Đếm thêm ${a}: ${m.join(', ')}.`,`So ${a} times ${b} equals ${a*b}. Count in ${a}s: ${m.join(', ')}.`),html:`<div class="st"><div class="gs">${gs(b).replace(/ new/g,'')}</div><div class="expr">${a} × ${b} = ${a*b}</div><p class="vi">${m.join(' · ')}</p></div>`});
 return s}
function divSteps(d){
 const b=int(d.b,1,10),a=int(d.a,b,100),q=Math.floor(a/b),rm=a%b;
 const v=(r,ex)=>`<div class="st"><div class="pile">${'<i></i>'.repeat(a-r*b)}</div><div class="bk">${Array.from({length:b},(_,k)=>`<div>${Array.from({length:r},(_,j)=>`<i class="${j===r-1?'new':''}" style="--c:${COL[k%10]}"></i>`).join('')}</div>`).join('')}</div><div class="expr">${ex}</div></div>`;
 const intro=L(d.intro,d.intro_en||'');
 const s=[{say:intro?String(intro):L(`${a} chia ${b} nghĩa là chia đều ${a} chấm tròn vào ${b} nhóm, nhóm nào cũng bằng nhau.`,`${a} divided by ${b} means sharing ${a} dots equally into ${b} groups.`),html:v(0,`${a} : ${b} = ?`)}];
 for(let r=1;r<=q;r++)s.push({say:r===1?L(`Lượt 1: mỗi nhóm nhận 1 chấm. Còn lại ${a-b} chấm.`,`Round 1: each group gets 1 dot. ${a-b} dots left.`):L(`Lượt ${r}: mỗi nhóm nhận thêm 1 chấm. Còn lại ${a-r*b} chấm.`,`Round ${r}: each group gets 1 more dot. ${a-r*b} dots left.`),html:v(r,L(`Mỗi nhóm: ${r}`,`Each group: ${r}`))});
 s.push({say:L(`${rm?`Còn dư ${rm} chấm. `:'Hết rồi! '}Mỗi nhóm có ${q} chấm. Vậy ${a} chia ${b} bằng ${q}${rm?`, dư ${rm}`:''}. Thử lại: ${q} nhân ${b} bằng ${q*b}.`,`${rm?`${rm} dots are left over. `:'All shared! '}Each group has ${q} dots. So ${a} divided by ${b} equals ${q}${rm?`, remainder ${rm}`:''}. Check: ${q} times ${b} equals ${q*b}.`),html:v(q,`${a} : ${b} = ${q}`).replace(/ class="new"/g,'')});
 return s}
function sortSteps(d){
 const cats=(Array.isArray(d.cats)&&d.cats.length?d.cats:TVC).map(c=>({id:String(c.name),nm:String(L(c.name,c.name_en||c.name)),hint:String(L(c.hint,c.hint_en||c.hint)||'')})),w=String(d.word??''),cat=cats.find(c=>c.id===String(d.cat))||{nm:String(d.cat??''),hint:''};
 const bx=(hi,extra)=>`<div class="st"><div class="boxes">${cats.map(c=>`<div class="box${c.id===hi?' hi':''}"><h3>${esc(c.nm)}</h3><p>${esc(c.hint)}</p>${hi&&c.id===hi?`<span class="wc new">${esc(w)}</span>`:''}</div>`).join('')}</div>${extra||''}</div>`;
 return [{say:L(`Có ${cats.length} nhóm. `,`There are ${cats.length} groups. `)+cats.map(c=>`${c.nm}: ${c.hint}`).join(' '),html:bx()},
  {say:L(`Bây giờ xét "${w}". Con thử đặt câu hỏi mẹo trong từng nhóm xem hợp với nhóm nào.`,`Now look at "${w}". Try the question tip in each group to see where it fits.`),html:bx('',`<span class="wc new">${esc(w)}</span>`)},
  {say:L(`"${w}" thuộc nhóm ${cat.nm}. ${cat.hint}`,`"${w}" belongs to ${cat.nm}. ${cat.hint}`),html:bx(cat.id)}]}
function spellSteps(d){
 const w=String(d.word??''),vi=String(d.vi??'');
 const lt=k=>`<div class="lt">${[...w].map((ch,i)=>ch===' '?'<span class="sp"></span>':`<span class="${i===k?'new':''}">${i<=k?esc(ch):''}</span>`).join('')}</div>`;
 const s=[{say:L(`"${vi}" trong tiếng Anh là:`,'Let\'s spell this word in English.'),html:`<div class="st"><p class="vi">${esc(vi)}</p>${lt(-1)}</div>`},{say:w,lang:'en-US',html:`<div class="st"><p class="vi">${esc(vi)}</p>${lt(-1)}</div>`}];
 [...w].forEach((ch,i)=>{if(ch!==' ')s.push({say:ch.toUpperCase(),lang:'en-US',html:`<div class="st"><p class="vi">${esc(vi)}</p>${lt(i)}</div>`})});
 s.push({say:`${w}. ${w}.`,lang:'en-US',html:`<div class="st"><p class="vi">${esc(vi)}</p>${lt(w.length)}<div class="expr new">${esc(w)}</div></div>`});
 return s}
function cardsSteps(d){
 const en=cfg.lang==='en'&&Array.isArray(d.items_en)&&d.items_en.length;
 const it=((en?d.items_en:d.items)||[]).map(String),tt=String(L(d.title,d.title_en||d.title)||'');
 const v=k=>`<div class="st"><div class="expr">${esc(tt)}</div><div class="cl">${it.slice(0,k).map((x,i)=>`<div class="${i===k-1?'new':''}"><b>${i+1}</b>${esc(x)}</div>`).join('')}${k?'':it.map((x,i)=>`<div class="todo"><b>${i+1}</b>${L('Bước','Step')} ${i+1}</div>`).join('')}</div></div>`;
 return [{say:tt,html:v(0)}].concat(it.map((x,i)=>({say:x,html:v(i+1)})))}
function stepsOf(q){const d=q.demo||{},f={column:colSteps,colmul:colmulSteps,longdiv:longdivSteps,mul:mulSteps,div:divSteps,sort:sortSteps,spell:spellSteps,cards:cardsSteps,frac:fracSteps}[d.kind];
 const s=f?f(d):[];return s.length?s:[{say:L(q.explain,q.explain_en||q.explain)||L('Câu này chưa có phần minh họa. Con đọc lại đề thật chậm nhé.','There is no picture for this one yet. Read the question again slowly.'),html:`<div class="st"><div class="expr">${esc(qt(q))}</div></div>`}]}

/* giọng đọc */
let TTS=null,SAMPLE=null;
