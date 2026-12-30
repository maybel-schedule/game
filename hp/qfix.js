/* 琬婷老師設計 © 版權所有，請勿轉載 */
/* ===== ✏️ 老師在「回報錯誤」改過的題目（首頁、探索島、冒險戰記共用，v138）
   老師存的修正放在雲端「考卷清單」（papers）裡的一筆，代號 __qfix：讀不用密碼，寫一定要老師密碼，學生改不了。
   一筆修正：{s:科目, k:題目代號, y:題型, h:1（先不要出）, 其他＝改過的字}。k 是用「原來的題目＋原來的答案」算出來的，
   所以同一題不管在探索島還是冒險戰記都會一起換；原來的題庫不動，拿掉這一筆就回到原來的樣子。
   沒有修正的時候（QF.n＝0）遊戲完全不走這裡。 ===== */
(function(){if(window.QF)return;
const ID='__qfix',LK='nature-qfix',EV=300000;
const get=()=>{try{const v=JSON.parse(localStorage.getItem(LK));return v&&Array.isArray(v.L)?v:{L:[],t:0}}catch(e){return{L:[],t:0}}};
const N=t=>String(t==null?'':t).replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/[\s\u200b\u3000，。、？！「」『』（）：；?!]/g,'');
const H=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const same=(a,b)=>N(a)===N(b);const N2=t=>N(String(t==null?'':t).replace(/(\d) +(\d+\/)/g,'$1_$2'));
/* 題目代號 */
const S={mc:(q,a,g)=>'m'+H(N(q)+'|'+N(a)+(g?'|'+H(String(g)):'')),pr:p=>'p'+H(N(p[0])+'|'+N(p[1])),so:(t,b)=>'s'+H(N(t)+'|'+b.map(N).join('|')),
  or:(t,i)=>'o'+H(N(t)+'|'+i.map(N).sort().join('|')),cl:(t,h)=>'c'+H(N(t)+'|'+N(String(h||'').replace(/<b>[^<]*<\/b>/g,'').replace(/<span[^>]*><\/span>/g,''))),fi:(q,a)=>'f'+H(N(q)+'|'+[].concat(a).map(N).join('|')),g:t=>'g'+H(N(t))/* 每次數字都不同的拖拉題，用題目名稱整組先不要出 */};
const QF=window.QF={n:0,sc:'',post:null,S,N,N2,all:()=>get().L,on:null};
let M=new Map(),PF=[],GF=0,WS=new WeakMap();
const xk=x=>x&&typeof x==='object'&&(x.k||x.w)?'|'+(x.w||'')+(x.k||''):'';
QF.sig=q=>{if(!q)return'';if(q._k)return q._k;let k=WS.get(q);if(k)return k;
  k=Array.isArray(q.pairs)?'':q.items&&q.bins?S.so(q.q,q.bins):Array.isArray(q.it)?S.or(q.q,q.it):q.html&&q.chips?S.cl(q.q,q.html):q.t==='fill'?S.fi(q.q,q.ans||q.a):Array.isArray(q.o)?S.mc(q.q,q.o[q.a||0],(q.fig||'')+xk(q.x)):'';if(k)WS.set(q,k);return k};
QF.sigs=q=>q&&Array.isArray(q.pairs)?q.pairs.slice(0,5).map(p=>p._k||S.pr(p)).join('.'):QF.sig(q);
function build(L){L=(L||get().L).filter(x=>x&&x.k&&x.s===QF.sc);M=new Map(L.map(x=>[x.k,x]));PF=L.filter(x=>x.y==='pr');GF=L.some(x=>x.y==='g');QF.n=M.size;try{if(QF.on)QF.on()}catch(e){}}
QF.setScope=s=>{QF.sc=s;build()};
/* 一組配對 */
QF.pair=p=>{if(!QF.n||!p||p._k)return p;const f=M.get(S.pr(p));if(!f||f.h)return p;const r=p.slice();r[0]=f.t!=null?f.t:p[0];r[1]=f.d!=null?f.d:p[1];r._k=f.k;return r};
QF.pairs=A=>QF.n&&PF.length?A.map(QF.pair):A;
const pHid=p=>{const f=M.get(p._k||S.pr(p));return !!(f&&f.h)};QF.pairHid=p=>!!QF.n&&pHid(p);
/* 由配對變成的選擇題（「…」說的是哪一個？） */
function viaPair(q){for(const f of PF){const a=f.t0,b=f.d0,A=f.t!=null?f.t:a,B=f.d!=null?f.d:b,t=String(q.q),ans=q.o[q.a||0];let r=null;
    if(t===`「${b}」說的是哪一個？`&&ans===a)r=`「${B}」說的是哪一個？`;else if(t===`下面哪一個是「${a}」的正確說明？`&&ans===b)r=`下面哪一個是「${A}」的正確說明？`;else if(t===`「${a}」的意思是？`&&ans===b)r=`「${A}」的意思是？`;
    if(r){if(f.h)return null;return Object.assign({},q,{q:r,o:q.o.map(o=>o===a?A:o===b?B:o),e:q.e?String(q.e).split(a).join(A).split(b).join(B):q.e,_k:QF.sig(q)})}}return q}
function mc(q,f){const c=Object.assign({},q,{_k:f.k});if(f.q!=null)c.q=f.q;const a0=q.a||0,mp=new Map((f.o||[]).map(z=>[N2(z[0]),z[1]])),tr=v=>{const k=N2(v);return mp.has(k)?mp.get(k):v};
  let o=q.o.map(tr),a=a0;if(f.a!=null){const i=o.findIndex(v=>N2(v)===N2(f.a));if(i>=0)a=i;else{a=o.length>2?(a0===o.length-1?o.length-2:o.length-1):a0;o[a]=f.a}if(c.inp!=null)c.inp=null}
  const ok=o[a],seen=new Set([N2(ok)]);o=o.filter((v,i)=>{if(i===a)return true;const k=N2(v);if(seen.has(k))return false;seen.add(k);return true});c.o=o;c.a=o.indexOf(ok);if(f.e!=null)c.e=f.e;else if(f.a!=null)c.e='';return c}
/* 一題 → 改過的題目；null＝老師說先不要出。沒有改過就原封不動 */
function one(q){if(!q||q._k)return q;if(GF&&M.has(S.g(q.q)))return null;
  if(Array.isArray(q.pairs)){if(!PF.length||!q.pairs.some(p=>M.has(S.pr(p))))return q;const P=q.pairs.filter(p=>!pHid(p)).map(QF.pair);if(P.length<3)return null;return Object.assign({},q,{pairs:P,ans:P.map(p=>p[0]+' → '+p[1]).join('；'),_k:'p'})}
  const k=QF.sig(q),f=M.get(k);if(!f)return PF.length&&Array.isArray(q.o)&&q.o.length>1?viaPair(q):q;if(f.h)return null;
  if(f.y==='so'){const I=[];for(const it of q.items){const z=(f.c||[]).find(z=>z[1]===it[1]&&same(z[0],it[0]));if(!z)I.push(it);else if(z[3]>=0)I.push([z[2],z[3]])}if(I.length<2)return null;const b=f.b||q.bins;
    return Object.assign({},q,{_k:k,q:f.q!=null?f.q:q.q,bins:b,items:I,ans:b.map((n,i)=>n+'：'+I.filter(x=>x[1]===i).map(x=>x[0]).join('、')).filter(x=>!x.endsWith('：')).join('；')})}
  if(f.y==='or'){const it=f.i||q.it;return Object.assign({},q,{_k:k,q:f.q!=null?f.q:q.q,it,ans:it.join(' → ')})}
  if(f.y==='cl'){let h=q.html,A=String(q.ans||''),C=q.chips.slice();const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    for(const[a,b]of f.w||[]){h=h.split('data-a="'+e(a)+'"').join('data-a="'+e(b)+'"').split('<b>'+a+'</b>').join('<b>'+e(b)+'</b>');const i=C.indexOf(a);if(i>=0){C=C.filter(x=>x!==b);C[C.indexOf(a)]=b}A=A.split('　').map(x=>x.slice(1)===a?x[0]+b:x).join('　')}return Object.assign({},q,{_k:k,html:h,chips:C,ans:A})}
  if(f.y==='fi')return Object.assign({},q,{_k:k,q:f.q!=null?f.q:q.q},f.a?{ans:f.a.slice()}:{},f.e!=null?{e:f.e}:{});
  return mc(q,f)}
QF.one=q=>QF.n?one(q):q;
/* 冒險戰記：出題的函式包一層，遇到「先不要出」就再抽一題 */
QF.next=f=>{let q=f();if(!QF.n||!q)return q;const q0=q;for(let i=0;i<16;i++){const r=one(q);if(r)return r;q=f();if(!q)break}return q0};
/* 探索島：用題號記住算過的代號，不用每次重算 */
const KQ=new Map();const qk=(id,x)=>{let k=KQ.get(id);if(k==null){k=x.isM?'':QF.sig(x);KQ.set(id,k)}return k};
QF.isl=(x,id)=>{if(!x||!QF.n)return x;if(x.isM){return x}const k=qk(id,x);if(M.has(k)){const f=M.get(k);if(f.h)return x;return mc(x,f)}return PF.length?viaPair(x)||x:x};
QF.hid=(x,id)=>{if(!x||!QF.n)return false;if(x.isM)return pHid([x.t0,x.d0]);const k=qk(id,x),f=M.get(k);return f?!!f.h:PF.length?viaPair(x)===null:false};
/* 影片、課文動畫裡的題目：[時間,題目,[正確答案,其他…],說明] */
QF.vq=L=>{if(!QF.n||!Array.isArray(L))return L;const R=[];for(const q of L){const r=one({q:q[1],o:q[2],a:0,e:q[3]});if(!r)continue;if(r._k){const z=q.slice();z[1]=r.q;z[2]=[r.o[r.a]].concat(r.o.filter((_,i)=>i!==r.a));if(q.length>3)z[3]=r.e;R.push(z)}else R.push(q)}return R.length?R:L};
/* 學扶島：{q,t:'mc'|'cmp'|'fill',o,a,e} */
QF.xsig=q=>!q?'':q.t==='mc'?S.mc(q.q,q.o[q.a]):q.t==='cmp'?S.mc(q.q,q.a):S.fi(q.q,q.a);
QF.xf=q=>{if(!QF.n||!q||q._k)return q;const f=M.get(QF.xsig(q));if(!f||f.h)return q;if(q.t==='mc')return mc(q,f);if(q.t==='cmp'){const c=Object.assign({},q,{_k:f.k});if(f.q!=null)c.q=f.q;if(f.a!=null)c.a=f.a;if(f.e!=null)c.e=f.e;return c}
  return Object.assign({},q,{_k:f.k,q:f.q!=null?f.q:q.q},f.a?{a:f.a.slice()}:{},f.e!=null?{e:f.e}:{})};
QF.xhid=q=>{if(!QF.n||!q)return false;const f=M.get(q._k||QF.xsig(q));return !!(f&&f.h)};
/* ---------- 從雲端拿（在背景，不擋開場；拿不到就用上次的） ---------- */
const pick=r=>{const e=(r.list||[]).find(x=>x&&x.id===ID);return e&&Array.isArray(e.links)?e.links.filter(x=>x&&x.k&&x.s):[]};
const keep=L=>{try{localStorage.setItem(LK,JSON.stringify({t:Date.now(),L}))}catch(e){}build(L)};QF.keep=r=>{if(r&&r.ok&&Array.isArray(r.list))keep(pick(r))};
let busy=0;QF.pull=async force=>{if(busy||!QF.post)return;const c=get();if(!force&&Date.now()-c.t<EV-30000){build(c.L);return}busy=1;try{const r=await QF.post({a:'papers'});QF.keep(r)}catch(e){}finally{busy=0}};
QF.start=ms=>{setTimeout(QF.pull,ms||5000);setInterval(()=>{if(!document.hidden)QF.pull()},EV)};
/* ---------- 老師：存一筆／拿掉一筆。先讀雲端最新的清單，只動 __qfix 這一筆，存完再讀回來比對 ---------- */
const can=L=>JSON.stringify(L.map(x=>Object.keys(x).sort().map(k=>[k,x[k]])).sort((a,b)=>JSON.stringify(a)<JSON.stringify(b)?-1:1)),rest=L=>JSON.stringify((L||[]).filter(x=>!(x&&x.id===ID)));
/* A＝[[題目代號, 修正或 null（改回原來的）], …] */
QF.put=async(key,s,A)=>{let r=null;try{r=await QF.post({a:'papers'})}catch(e){}if(!r||!r.ok||!Array.isArray(r.list))return'net';const old=r.list,K=new Set(A.map(x=>x[0])),L=pick(r).filter(x=>!(x.s===s&&K.has(x.k)));let add=0;for(const[k,f]of A)if(f){L.push(Object.assign({s,k,z:Date.now()},f));add=1}
  const nw=old.filter(x=>!(x&&x.id===ID));if(L.length)nw.push({id:ID,preset:true,on:false,links:L});const n0=JSON.stringify(old).length;if(add&&JSON.stringify(nw).length>(n0>45000?160000:45000))return'big';
  let w=null;try{w=await QF.post({a:'setpapers',key,list:nw})}catch(e){}if(w&&!w.ok)return w.err==='key'?'key':'net';let b=null;try{b=await QF.post({a:'papers'})}catch(e){}if(!b||!b.ok||!Array.isArray(b.list))return'net';
  if(rest(b.list)!==rest(old)){try{await QF.post({a:'setpapers',key,list:old})}catch(e){}return'lost'}if(can(pick(b))!==can(L))return'lost';keep(L);return'ok'};
/* 老師存考卷、遊戲連結時，改過的題目要留著 */
QF.merge=async L=>{const r=await QF.post({a:'papers'});if(!r||!r.ok)throw new Error('papers');const e=(r.list||[]).find(x=>x&&x.id===ID);return (L||[]).filter(x=>!(x&&x.id===ID)).concat(e?[e]:[])};
addEventListener('storage',e=>{if(e.key===LK)build()});build();
})();
