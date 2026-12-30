/* 琬婷老師設計 © 版權所有，請勿轉載 */
/* ===== 🚩 題目回報（探索島、冒險戰記、首頁共用）
   學生：RP.sheet() 選原因 → 用「島主信箱」同一條路送給老師（只有老師看得到），送不出去先記在這台，之後再送。
   老師：RP.sift() 從私訊裡把回報挑出來放進清單，RP.open() 在首頁打開。 ===== */
(function(){if(window.RP)return;
const PX='【回報】',LIM=176,DAY=5,LK='adv-qreport',SK='nature-rpseen',HK='nature-rph',UK='nature-dmun',OK='nature-rpout',DK='nature-rpdone',NK='nature-rpday',TK='nature-rpskip',KK='nature-dmkeep';
const WHY=['','答案怪怪的','沒有答案，或有兩個答案','不能作答（按不動、看不到圖、聽不到）'];
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl=(s,n)=>{s=String(s==null?'':s).replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/</g,'＜').replace(/>/g,'＞').replace(/｜/g,'|').replace(/¶/g,'').replace(/\s+/g,' ').trim();const a=[...s];return n&&a.length>n?a.slice(0,n-1).join('')+'…':s};
/* 分數 {1 2/3} 換成看得懂的樣子；圖片代號（[[…]]、〔🖼…〕）純文字時寫（圖），畫面上直接放圖（v139） */
const fp=t=>String(t==null?'':t).replace(/(?:\[\[|〔🖼)[^\]〕]*…$/,'（圖）').replace(/(?:\[|〔)…$/,'…').replace(/\[\[[^\]]+\]\]|〔🖼[^〕]*〕/g,'（圖）').replace(/〔🔊[a-z0-9]*:?([^〕]*)〕/g,(m,x)=>/[\u3400-\u9fff]/.test(x)?'（🔊 '+x+'）':/^[A-Za-z][A-Za-z ',.?!-]*$/.test(x)?'（🔊 '+x+'）':'（🔊）').replace(/〔圖[^〕]*〕/g,'（圖）').replace(/\{(?:([^{}\/ ]+) )?([^{}\/]+)\/([^{}\/]+)\}/g,(m,w,n,d)=>(w?w+'又':'')+n+'/'+d);
const IMG=p=>/\.\.|^\/|\/\//.test(p)?'（圖）':'<img class="rpim" src="'+p+'" alt="題目圖片" style="display:inline-block;vertical-align:middle;max-width:100%;max-height:240px;margin:4px 2px;border-radius:8px;background:#fff" onerror="this.replaceWith(\'（圖）\')">';
const fr=t=>{const K=[],put=p=>{K.push(IMG(p));return'\u0001'+(K.length-1)+'\u0001'};return E(fp(String(t==null?'':t).replace(/\u0001/g,'').replace(/\[\[(L:)?([\w.\-]+)\]\]/g,(m,l,f)=>put((l?'xfx/q/':'xf/')+f)).replace(/〔🖼([\w\/.\-]+)〕/g,(m,p)=>put(p)))).replace(/\u0001(\d+)\u0001/g,(m,i)=>K[i]||'')};
const hs=t=>{let h=2166136261;t=String(t);for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const day=()=>new Date().toDateString(),HD=/^【回報】([0-9a-z]{5}) (\d)\/(\d) ([\s\S]*)$/;
const RP=window.RP={PX,WHY,post:null,who:()=>null,key:()=>'',toast:t=>{try{(window.toast||console.log)(t)}catch(e){}},onChange:null};
const nm=()=>{try{return RP.who()}catch(e){return null}},tk=()=>{try{return RP.key()||''}catch(e){return ''}};
RP.is=x=>String(x||'').indexOf(PX)===0;
/* 題目太長：剪短文字，圖片代號留著 */const cq=(q,n)=>{const t=cl(q);if([...t].length<=n)return t;const C=(t.match(/\[\[(?:L:)?[\w.\-]{1,40}\]\]|〔🖼[\w\/.\-]{1,60}〕/g)||[]).slice(0,1).join('');return C&&n-C.length>30?cl(t.split(C).join(''),n-C.length)+C:cl(t,n)};
/* ---------- 一則回報 → 1～2 則訊息（每則 200 字以內），老師那邊不用題庫就看得懂 ---------- */
const enc=(r,id)=>{const d=i=>i==null||i<0||i>9?'-':String(i),o=(r.o||[]).slice(0,8),kk=/^[a-z0-9.]{0,48}$/.test(r.k||'')?r.k||'':'',ks=/^[ai][a-z]{0,2}$/.test(r.src||'')?r.src:'',code=(r.why||0)+(r.v>0?'o':r.v<0?'x':'-')+d(r.a)+d(r.p);
  const tb=Array.isArray(r.tb)&&r.tb.length?r.tb.map(x=>x.map(c=>cl(c,30).replace(/‖/g,'|')).join('‖')).join('¶'):'';for(const[Q,O,X,Z]of(tb?[[150,40,70,1],[130,28,60,1]]:[]).concat([[150,40,70],[130,28,60],[110,20,44],[90,14,30],[70,10,24]])){const b=[cl(r.sub,12),cl(r.unit,26),code,cq(r.q,Q),o.map(x=>cl(x,O)||'（圖）').join('¶'),cl(r.right,X),cl(r.mine,X),kk,ks,Z?tb:''].join('｜').replace(/｜+$/,'');if(b.length>LIM*2)continue;
    const n=b.length>LIM?2:1;return n===1?[PX+id+' 1/1 '+b]:[PX+id+' 1/2 '+b.slice(0,LIM),PX+id+' 2/2 '+b.slice(LIM)]}
  return[PX+id+' 1/1 '+[cl(r.sub,12),cl(r.unit,26),code,cq(r.q,90),'','','',kk,ks].join('｜')]};
const dec=b=>{const f=String(b).split('｜'),c=f[2]||'0---',n=x=>x==='-'||x==null||isNaN(+x)?-1:+x;return{sub:f[0]||'',unit:f[1]||'',why:+c[0]||0,v:c[1]==='o'?1:c[1]==='x'?-1:0,a:n(c[2]),p:n(c[3]),q:f[3]||'',o:f[4]?f[4].split('¶'):[],right:f[5]||'',mine:f[6]||'',k:f[7]||'',src:f[8]||'',tb:f[9]?f[9].split('¶').map(x=>x.split('‖')):null}};
/* v146 題目的表格：回報裡有帶就用帶的；沒有就查 hp/tbl.js（全部有表格的題目，清單裡有這種題目才載入）。真的有表格才顯示，舊回報多標的「〔有表格〕」拿掉 */
const TL=/^〔有表格〕/,nq=q=>String(q||'').replace(TL,'');let TBJ=null,TBS=0,TK0=null,TQ=null,TT=null;const tbLoad=()=>TBJ=TBJ||new Promise(k=>{const s=document.createElement('script');s.src='hp/tbl.js?cb965662';s.onload=()=>{try{const mp=t=>new Map(t.split(' ').map(x=>{const i=x.indexOf(':');return[x.slice(0,i),parseInt(x.slice(i+1),36)]}));TK0=mp(window.RPT.K);TQ=mp(window.RPT.Q);TT=window.RPT.T.split('\n');TBS=1}catch(e){TBS=2}k()};s.onerror=()=>{s.remove();TBS=2;k()};document.head.appendChild(s)});
const tN=t=>String(t==null?'':t).replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/[\s\u200b\u3000，。、？！「」『』（）：；?!]/g,'');
const tbOf=f=>{if(f.tb)return f.tb;if(TBS!==1||!TL.test(f.q||''))return null;let i=f.k?TK0.get(String(f.k).slice(1)):null;if(i==null){const t=tN(nq(f.q));if(/…$/.test(t)&&t.length<29)return null;i=TQ.get(hs(t.replace(/…$/,'').slice(0,28)))}return i==null?null:TT[i].split('~').map(r=>r.split('\t'))};
const tbH=f=>{const t=tbOf(f);return t?'<div class="ztb"><table>'+t.map((r,i)=>'<tr>'+r.map(c=>i?'<td>'+fr(c)+'</td>':'<th>'+fr(c)+'</th>').join('')+'</tr>').join('')+'</table></div>':''},qH=f=>fr(nq(f.q))+(TL.test(f.q||'')&&!tbOf(f)&&TBS===2?'<span style="font-size:14px;color:#6b5a44">（這題有表格，現在讀不到，請按「看完整題目」）</span>':'');
RP._tb=tbOf;
RP._enc=enc;RP._dec=dec;
/* ---------- 學生：送出 ---------- */
let busy=0,tm=null;const okD=()=>{const d=get(NK,{});return d.d===day()?d:{d:day(),n:0,max:0}};
RP.flush=async()=>{if(busy||!RP.post)return;const w=nm();let L=get(OK,[]).filter(x=>Date.now()-x.t<5*864e5);if(!w||tk()||!L.length)return;const k=w.cls+'-'+(+w.seat);if(okD().max)return;busy=1;
  try{for(const it of L.filter(x=>x.k===k)){while(it.m.length){
      /* 送之前先看老師有沒有還沒讀的回覆：有的話，❗ 要留著 */
      if(!it.pk){it.pk=1;try{const p=await RP.post({a:'dmget',peek:1,cls:w.cls,seat:w.seat,pin:w.pin});if(p&&p.ok&&+p.unread>0)put(KK,{k,n:+p.unread})}catch(e){}}
      let r=null;try{r=await RP.post({a:'dmsend',cls:w.cls,seat:w.seat,pin:w.pin,text:it.m[0]})}catch(e){r=e&&e.err?e:null}
      if(r&&r.ok){it.m.shift();save(it);if(it.m.length)await new Promise(z=>setTimeout(z,1300));continue}
      if(r&&r.err==='max'){const d=okD();d.max=1;put(NK,d);return}
      it.tr=(it.tr||0)+(r?1:0);if(it.tr>6)it.m=[];save(it);if(it.m.length)return}}}
  finally{busy=0}
  function save(it){const A=get(OK,[]),i=A.findIndex(x=>x.id===it.id);if(i<0)return;if(it.m.length)A[i]=it;else A.splice(i,1);put(OK,A)}};
RP.kick=()=>{clearTimeout(tm);tm=setTimeout(RP.flush,400)};
RP.keep=()=>{const w=nm(),k=get(KK,null);return w&&k&&k.k===w.cls+'-'+(+w.seat)?k.n:0};RP.keepOff=()=>{try{localStorage.removeItem(KK)}catch(e){}};
RP.add=r=>{r.sub=r.sub||RP.sub||'';const sig=hs(cl(r.sub)+'|'+cl(r.q)+'|'+cl(r.right||(r.o&&r.o[r.a])||'')),T=tk();
  if(T){const id='t-'+Date.now().toString(36);push([item(id,'島主（自己試的）','',Date.now(),dec(enc(r,'00000').map(x=>HD.exec(x)[4]).join('')))]);return'ok'}
  const w=nm();if(!w)return'no';const k=w.cls+'-'+(+w.seat),D=get(DK,[]);if(D.includes(k+sig))return'dup';const d=okD();if(d.n>=DAY)return'max';
  d.n++;put(NK,d);D.push(k+sig);put(DK,D.slice(-200));let id='';while(id.length<5)id+=Math.floor(Math.random()*36).toString(36);
  const L=get(OK,[]);L.push({id,k,t:Date.now(),m:enc(r,id)});put(OK,L.slice(-20));RP.kick();return'ok'};
/* 選原因的小視窗。r＝題目，cb＝選好以後（換一題）。doc＝動畫自己的畫面 */
RP.sheet=(r,cb,doc)=>{doc=doc||document;const old=doc.getElementById('rpSh');if(old)old.remove();const o=doc.createElement('div');o.id='rpSh';o.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(10,15,40,.55);display:flex;align-items:center;justify-content:center;padding:14px;font-family:inherit';
  const S=get(TK,[]).filter(t=>Date.now()-t<6e5),wait=()=>cb&&S.length>=3?Math.ceil(30-(Date.now()-(r.t0||0))/1000):0;
  const B='display:block;width:100%;min-height:50px;margin:8px 0 0;padding:10px 14px;border-radius:14px;border:2px solid #e3b04b;background:#fff8e6;color:#3a2a10;font:inherit;font-size:17px;font-weight:800;text-align:left;cursor:pointer';
  o.innerHTML='<div role="dialog" aria-label="回報這一題" style="width:min(430px,100%);max-height:92vh;overflow:auto;background:#fff;color:#222;border-radius:18px;padding:16px;box-shadow:0 16px 40px rgba(0,0,0,.4)"><b style="font-size:19px">🚩 這一題怎麼了？</b><p id="rpShT" style="margin:6px 0 0;font-size:15px;line-height:1.5;color:#5c5346"></p>'+[1,2,3].map(i=>'<button type="button" data-y="'+i+'" style="'+B+'">'+WHY[i]+'</button>').join('')+'<button type="button" data-y="0" style="'+B+';background:#fff;border-color:#d5d8de;text-align:center">取消，回去作答</button></div>';
  const tx=o.querySelector('#rpShT');let iv=null;const upd=()=>{const n=wait(),bs=o.querySelectorAll('[data-y]');bs.forEach(b=>{if(b.dataset.y!=='0'){b.disabled=n>0;b.style.opacity=n>0?.45:1}});tx.textContent=n>0?'你剛剛跳過好幾題了，再想一下。'+n+' 秒後可以按':cb?'告訴老師，這一題先跳過，'+(r.skip||'換一題給你')+'。不算對，也不算錯。':'告訴老師，老師會看到這一題。';if(n<=0&&iv){clearInterval(iv);iv=null}};if(wait()>0)iv=setInterval(upd,500);upd();
  const end=()=>{clearInterval(iv);o.remove()};['pointerdown','keydown','click'].forEach(t=>o.addEventListener(t,e=>e.stopPropagation()));
  o.onclick=e=>{if(e.target===o){end();return}const b=e.target.closest('[data-y]');if(!b||b.disabled)return;const y=+b.dataset.y;end();if(!y)return;let z='ok';try{z=RP.add(Object.assign({},r,{why:y}))}catch(x){}
    if(cb){S.push(Date.now());put(TK,S.slice(-10))}
    RP.toast(z==='ok'?'🚩 已經告訴老師了，謝謝你！':z==='dup'?'🚩 這一題你回報過了':z==='max'?'🚩 今天已經回報 '+DAY+' 題，謝謝你！明天再幫忙':'🚩 要登入才能告訴老師');if(cb)try{cb(y)}catch(x){console.warn(x)}};
  (doc.body||doc.documentElement).appendChild(o)};
/* ---------- 老師：清單 ---------- */
const list=()=>get(LK,[]),item=(id,n,w,t,f)=>({id,n,w,t,x:f.sub+'｜'+(f.unit?f.unit+'｜':'')+f.q,nf:f,lq:{v:f.v,q:f.q,o:f.o.length?f.o:undefined,a:f.a,p:f.p,no:f.p<0&&!f.mine?1:0,right:f.o.length&&f.a>=0?'':f.right,mine:f.mine}});
function push(A){if(!A.length)return 0;const L=list(),S=get(SK,[]),h=new Set(S.concat(L.map(x=>x.id)));let n=0;for(const x of A){if(h.has(x.id))continue;h.add(x.id);S.push(x.id);L.push(x);n++}if(n){L.sort((a,b)=>a.t-b.t);put(LK,L.slice(-300));put(SK,S.slice(-900));if(RP.onChange)RP.onChange()}return n}
RP.push=push;RP.unread=()=>list().filter(x=>!x.rd&&!x.ok).length;
/* 一位學生的整串私訊 → 挑出回報 */
RP.take=(M,x)=>{const G={},A=[];for(const m of M||[]){if(m.w!=='s')continue;const h=HD.exec(m.x);if(!h)continue;const g=G[h[1]]=G[h[1]]||{t:+new Date(m.t)||Date.now(),n:+h[3],p:{}};g.p[h[2]]=h[4]}
  for(const id in G){const g=G[id];if(!g.p[1])continue;A.push(item(x.cls+'-'+(+x.seat)+'-'+id,String(x.name||'同學').slice(0,12),x.cls+' 班 '+(+x.seat)+' 號',g.t,dec(g.p[1]+(g.p[2]||''))))}return push(A)};
RP.sift=async(R,max)=>{const H=get(HK,{}),U=get(UK,{}),key=tk();let n=0;for(const x of R||[]){const k=x.cls+'-'+(+x.seat),t=+new Date(x.t)||0,rep=x.lw!=='t'&&RP.is(x.last);x.un=+x.un||0;
    if(RP.post&&key&&(rep||!x.un)&&t>(H[k]||0)&&n<(max||6)){n++;let r=null;try{r=await RP.post({a:'dmthread',key,cls:x.cls,seat:x.seat})}catch(e){}
      if(r&&r.ok){RP.take(r.list,x);H[k]=t;put(HK,H);const S=(r.list||[]).filter(m=>m.w==='s');if(x.un){const p=S.slice(-x.un).filter(m=>!RP.is(m.x)).length;if(p){U[k]=(U[k]||0)+p;put(UK,U)}}x.un=0}}
    else if(rep)x.un=0;
    x.un+=U[k]||0;if(rep)x.last='🚩 回報了一題'}return R};
RP.opened=(c,s)=>{const U=get(UK,{}),k=c+'-'+(+s);if(U[k]){delete U[k];put(UK,U)}};
/* 信箱裡的回報訊息，換成看得懂的一行 */
RP.dm=M=>(M||[]).filter(m=>{const h=HD.exec(m.x);return!h||h[2]==='1'}).map(m=>{const h=HD.exec(m.x);return h?Object.assign({},m,{x:'🚩 回報了一題：'+fp(cl(nq(dec(h[4]).q),60))}):m});
/* 以前用聊天室送的回報（冒險戰記 v125 以前） */
let oldT=0;RP.old=async()=>{const key=tk();if(!key||!RP.post||Date.now()-oldT<6e5)return;oldT=Date.now();try{const r=await RP.post({a:'chget',since:0,key});if(r&&r.ok)push((r.list||[]).filter(m=>m&&typeof m.x==='string'&&m.x.indexOf(PX)>=0).map(m=>({id:m.id||'c'+hs(m.n+m.x),n:String(m.n||'同學').slice(0,12),x:m.x.slice(m.x.indexOf(PX)+PX.length),t:+m.t||Date.now()})))}catch(e){}};
RP.sync=async max=>{const key=tk();if(!key||!RP.post)return null;const r=await RP.post({a:'dmlist',key});if(r&&r.ok){await RP.sift(r.list||[],max);return r.list||[]}return null};
/* ---------- 老師：回報清單視窗 ---------- */
const CSS='#rpBox{position:fixed;inset:0;z-index:160;display:flex;align-items:center;justify-content:center;background:rgba(10,15,40,.5);padding:10px;box-sizing:border-box}#rpBox .zw{width:min(680px,100%);height:min(860px,94vh);background:#fffaf2;color:#2b241a;border-radius:20px;box-shadow:0 16px 40px rgba(0,0,0,.4);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}#rpBox .zh{display:flex;align-items:center;gap:8px;padding:12px 14px;background:#8a3b12;color:#fff}#rpBox .zh b{flex:1;font-size:19px}#rpBox .zh button{border:0;border-radius:12px;min-width:44px;min-height:44px;font-size:18px;background:rgba(255,255,255,.22);color:#fff;cursor:pointer}#rpBox .zl{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px;display:flex;flex-direction:column;gap:10px}#rpBox .ztip{font-size:15px;line-height:1.5;color:#6b5a44;margin:0}#rpBox .zc{background:#fff;border:2px solid #ead9bd;border-radius:16px;padding:12px}#rpBox .zc.zn{border-color:#e5484d}#rpBox .zt{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;font-size:14px;color:#6b5a44}#rpBox .zt b{font-size:16px;color:#8a3b12}#rpBox .zt i{font-style:normal;background:#e5484d;color:#fff;border-radius:99px;padding:1px 9px;font-weight:800;font-size:13px}#rpBox .zq{font-size:18px;font-weight:800;line-height:1.5;margin:6px 0;white-space:pre-line;overflow-wrap:anywhere}#rpBox ol{list-style:none;margin:0;padding:0;display:grid;gap:5px}#rpBox li{display:flex;gap:8px;align-items:baseline;border:1.5px solid #e6dccb;border-radius:10px;padding:6px 10px;font-size:16px;overflow-wrap:anywhere}#rpBox li span{flex:1;min-width:0}#rpBox li em{flex:none;font-style:normal;font-size:13px;font-weight:800;color:#8a3b12}#rpBox li.zg{background:#e6f6ea;border-color:#4aa564;font-weight:800}#rpBox .zp{font-size:15px;line-height:1.6;color:#4a4030;margin-top:7px}#rpBox .zr{display:flex;justify-content:flex-end;margin-top:8px}#rpBox .zr button,#rpBox .zm{border:2px solid #4aa564;background:#fff;color:#22703a;border-radius:12px;min-height:44px;padding:6px 14px;font:inherit;font-size:16px;font-weight:800;cursor:pointer}#rpBox .zm{border-color:#cdbb9b;color:#6b5a44}#rpBox .zr{flex-wrap:wrap;gap:8px}#rpBox .zr .ze{border-color:#c2571b;color:#a8440d}#rpBox .ztb{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 0 8px}#rpBox .ztb table{border-collapse:collapse;font-size:16px;line-height:1.45;min-width:60%}#rpBox .ztb th,#rpBox .ztb td{border:1.5px solid #d9c7a6;padding:5px 10px;text-align:center}#rpBox .ztb th{background:#f6ead2;color:#8a3b12}#rpBox .zg2{background:#e6f6ea;border-radius:10px;padding:6px 10px;color:#1d5c30}';
let showOk=0,fresh=new Set();
const tmS=t=>{const d=new Date(t);return(d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const old=x=>{const s=String(x.x||'').split('｜'),q=x.lq&&!x.lq.far?x.lq:null,z=s.filter((y,i)=>i>0&&!/^~/.test(y)&&!(i===s.length-1&&i>1&&/^([✓✗]?答「|[✓✗]..題?$|沒有選?$)/.test(y)));return{sub:'冒險戰記',unit:s.length>1?s[0]:'',why:0,v:q?q.v:0,a:q&&q.o?q.a:-1,p:q&&q.o&&q.p!=null?q.p:-1,q:q&&q.q||z.join('｜')||s[0],o:q&&q.o?q.o.map(o=>o==null?'（看不出來）':o):[],right:q&&q.right||'',mine:q&&q.mine||'',old:!q}};
const FXT={1:'✏️ 你改過了，學生看到的是新的',2:'🚫 你設成「先不要出」',0:'✓ 題目沒錯，沒有改'};
/* v138：每一題兩個按鈕。看完整題目、修改（hp/qedit.js，按了才載入）；題目沒錯，收起來 */
let QEJ=null;const qeLoad=()=>window.QE?Promise.resolve(true):QEJ=QEJ||new Promise(k=>{const s=document.createElement('script');s.src=RP.qe;s.onload=()=>k(!!window.QE);s.onerror=()=>{s.remove();QEJ=null;k(false)};document.head.appendChild(s)});
const canQE=()=>!!(RP.qe&&window.QF&&QF.post&&tk());
const mark=(ids,o)=>{const Z=list();Z.forEach(x=>{if(ids.has(x.id)){x.rd=1;if(o){x.ok=1;x.fx=o.fx||0}else{delete x.ok;delete x.fx}}});put(LK,Z);if(RP.onChange)RP.onChange()};
const edit=async g=>{const B=document.querySelector('#rpBox .zl');if(!B)return;const top=B.scrollTop,back=()=>{render();B.scrollTop=top};B.innerHTML='<p class="ztip">讀取題目中…</p>';if(!(await qeLoad())){RP.toast('讀不到修改的畫面，請檢查網路再按一次');back();return}
  QE.open(B,g,{key:tk(),fr,E,back,done:fx=>{if(g.L)mark(new Set(g.L.map(x=>x[0].id)),{fx});back()},undo:()=>{if(g.L)mark(new Set(g.L.map(x=>x[0].id)),null);back()}})};
function render(){const B=document.querySelector('#rpBox .zl');if(!B)return;const A=list(),G=new Map();for(const x of A){if(!!x.ok!==!!showOk)continue;const f=x.nf||old(x),k=f.sub+'|'+cl(nq(f.q)).replace(/\s/g,'')+(showOk?'|'+(x.fx||0):'');const g=G.get(k)||{k,f,L:[],t:0};g.L.push([x,f]);if(x.t>=g.t){g.t=x.t}if(!g.f.o.length&&f.o.length||!g.f.k&&f.k||f.tb&&!g.f.tb)g.f=f;G.set(k,g)}
  const L=[...G.values()].sort((a,b)=>b.t-a.t),nOk=A.filter(x=>x.ok).length,ce=canQE(),nF=ce?QF.all().length:0;
  B.innerHTML='<p class="ztip">'+(showOk?'這些是你收起來的題目。每一題都寫著有沒有改過。':L.length?ce?'綠色是現在的正確答案。<br>✓ 綠色的對：按「題目沒錯，收起來」，題目不會變。<br>✏️ 綠色的不對：按「看完整題目、修改」，改好存檔，全部學生就會換成新的。':'綠色是題目現在的正確答案。要改題目，請先用老師密碼登入。':'目前沒有回報的題目。學生按「🚩」回報，這裡就看得到。')+'</p>'+L.map((g,i)=>{const f=g.f,nw=g.L.some(x=>fresh.has(x[0].id));const pk={};g.L.forEach(([x,z])=>{const s=z.p>=0?z.o[z.p]:null;if(s!=null)pk[s]=(pk[s]||0)+1});const fx=g.L[0][0].fx||0;
    return'<div class="zc'+(nw?' zn':'')+'"><div class="zt"><b>'+E(f.sub)+'</b><span>'+E(f.unit)+'</span>'+(nw?'<i>新</i>':'')+'</div><div class="zq">'+qH(f)+'</div>'+tbH(f)+(f.o.length?'<ol>'+f.o.map((o,j)=>'<li class="'+(j===f.a?'zg':'')+'"><span>'+(j===f.a?'✓ ':'')+fr(o)+'</span>'+(pk[o]?'<em>'+(g.L.length>1?pk[o]+' 人選':'學生選')+'</em>':'')+'</li>').join('')+'</ol>':'')+(f.right&&!(f.o.length&&f.a>=0)?'<div class="zp zg2">現在的正確答案：'+fr(f.right)+'</div>':'')+(f.mine?'<div class="zp">學生的答案：'+fr(f.mine)+'</div>':'')+(f.old?'<div class="zp">這是改版前的回報，選項沒有一起送來。</div>':'')+'<div class="zp">'+g.L.slice().reverse().slice(0,12).map(([x,z])=>E((x.w?x.w+' ':'')+x.n)+'・'+tmS(x.t)+(z.why?'・'+WHY[z.why]:'')).join('<br>')+(g.L.length>12?'<br>還有 '+(g.L.length-12)+' 位':'')+'</div>'+(showOk?'<div class="zp"><b>'+FXT[fx]+'</b></div>':'')+'<div class="zr">'+(ce?'<button type="button" class="ze" data-e="'+i+'">✏️ '+(fx?'看題目、再修改':'看完整題目、修改')+'</button>':'')+'<button type="button" data-g="'+i+'">'+(showOk?'放回清單':'✓ 題目沒錯，收起來')+'</button></div></div>'}).join('')+(nF?'<button type="button" class="zm" id="rpMy">✏️ 我改過的題目（'+nF+'），可以改回來</button>':'')+(nOk||showOk?'<button type="button" class="zm" id="rpOkL">'+(showOk?'回到還沒看的':'看收起來的（'+nOk+'）')+'</button>':'');
  B.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{mark(new Set(L[+b.dataset.g].L.map(x=>x[0].id)),showOk?null:{fx:0});render()});
  B.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>edit(L[+b.dataset.e]));
  const m=B.querySelector('#rpOkL');if(m)m.onclick=()=>{showOk=showOk?0:1;render();B.scrollTop=0};
  const y=B.querySelector('#rpMy');if(y)y.onclick=async()=>{B.innerHTML='<p class="ztip">讀取中…</p>';if(!(await qeLoad())){RP.toast('讀不到，請檢查網路再按一次');render();return}QE.mine(B,{key:tk(),fr,E,back:()=>{render();B.scrollTop=0}})};
  if(!TBS&&L.some(g=>TL.test(g.f.q||'')&&!g.f.tb))tbLoad().then(()=>{const b=document.querySelector('#rpBox .zl');if(b&&!b.querySelector('.qe')){const y=b.scrollTop;render();b.scrollTop=y}});
  const Z=list();let ch=0;Z.forEach(x=>{if(!x.rd){x.rd=1;fresh.add(x.id);ch=1}});if(ch){put(LK,Z);if(RP.onChange)RP.onChange()}}
RP.close=()=>{const o=document.getElementById('rpBox');if(o)o.remove();try{if(window.QE)QE.free()}catch(e){}fresh=new Set()};
RP.open=async()=>{RP.close();showOk=0;if(!document.getElementById('rpCss')){const s=document.createElement('style');s.id='rpCss';s.textContent=CSS;document.head.appendChild(s)}
  const o=document.createElement('div');o.id='rpBox';o.innerHTML='<div class="zw"><div class="zh"><b>🚩 回報錯誤的題目</b><button type="button" id="rpRe" aria-label="重新整理">🔄</button><button type="button" id="rpX" aria-label="關閉">✕</button></div><div class="zl"></div></div>';document.body.appendChild(o);o.onclick=e=>{if(e.target===o)RP.close()};o.querySelector('#rpX').onclick=RP.close;
  const A=list();A.forEach(x=>{if(!x.rd&&!x.ok)fresh.add(x.id)});render();
  const go=async()=>{const b=o.querySelector('#rpRe');b.disabled=true;b.textContent='…';let R=null;try{oldT=0;await RP.old();R=await RP.sync(80);if(window.QF)await QF.pull(1)}catch(e){}if(!o.isConnected)return;b.disabled=false;b.textContent='🔄';list().forEach(x=>{if(!x.rd&&!x.ok)fresh.add(x.id)});if(!o.querySelector('.qe'))render();if(!R)RP.toast('連不到雲端，先看這台已經收到的')};o.querySelector('#rpRe').onclick=go;go()};
setTimeout(()=>{if(get(OK,[]).length)RP.flush()},9000);setInterval(()=>{if(!document.hidden&&get(OK,[]).length)RP.flush()},60000);
})();
