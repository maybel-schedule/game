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
const CSS='#rpBox{position:fixed;inset:0;z-index:160;display:flex;align-items:center;justify-content:center;background:rgba(10,15,40,.5);padding:10px;box-sizing:border-box}#rpBox .zw{width:min(680px,100%);height:min(860px,94vh);background:#fffaf2;color:#2b241a;border-radius:20px;box-shadow:0 16px 40px rgba(0,0,0,.4);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}#rpBox .zh{display:flex;align-items:center;gap:8px;padding:12px 14px;background:#8a3b12;color:#fff}#rpBox .zh b{flex:1;font-size:19px}#rpBox .zh button{border:0;border-radius:12px;min-width:44px;min-height:44px;font-size:18px;background:rgba(255,255,255,.22);color:#fff;cursor:pointer}#rpBox .zl{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px;display:flex;flex-direction:column;gap:10px}#rpBox .ztip{font-size:15px;line-height:1.5;color:#6b5a44;margin:0}#rpBox .zc{background:#fff;border:2px solid #ead9bd;border-radius:16px;padding:12px}#rpBox .zc.zn{border-color:#e5484d}#rpBox .zt{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;font-size:14px;color:#6b5a44}#rpBox .zt b{font-size:16px;color:#8a3b12}#rpBox .zt i{font-style:normal;background:#e5484d;color:#fff;border-radius:99px;padding:1px 9px;font-weight:800;font-size:13px}#rpBox .zq{font-size:18px;font-weight:800;line-height:1.5;margin:6px 0;white-space:pre-line;overflow-wrap:anywhere}#rpBox ol{list-style:none;margin:0;padding:0;display:grid;gap:5px}#rpBox li{display:flex;gap:8px;align-items:baseline;border:1.5px solid #e6dccb;border-radius:10px;padding:6px 10px;font-size:16px;overflow-wrap:anywhere}#rpBox li span{flex:1;min-width:0}#rpBox li em{flex:none;font-style:normal;font-size:13px;font-weight:800;color:#8a3b12}#rpBox li.zg{background:#e6f6ea;border-color:#4aa564;font-weight:800}#rpBox .zp{font-size:15px;line-height:1.6;color:#4a4030;margin-top:7px}#rpBox .zr{display:flex;justify-content:flex-end;margin-top:8px}#rpBox .zr button,#rpBox .zm{border:2px solid #4aa564;background:#fff;color:#22703a;border-radius:12px;min-height:44px;padding:6px 14px;font:inherit;font-size:16px;font-weight:800;cursor:pointer}#rpBox .zm{border-color:#cdbb9b;color:#6b5a44}#rpBox .zr{flex-wrap:wrap;gap:8px}#rpBox .zr .ze{border-color:#c2571b;color:#a8440d}#rpBox .ztb{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 0 8px}#rpBox .ztb table{border-collapse:collapse;font-size:16px;line-height:1.45;min-width:60%}#rpBox .ztb th,#rpBox .ztb td{border:1.5px solid #d9c7a6;padding:5px 10px;text-align:center}#rpBox .ztb th{background:#f6ead2;color:#8a3b12}#rpBox .zg2{background:#e6f6ea;border-radius:10px;padding:6px 10px;color:#1d5c30}#rpBox .ztip b{color:#1d5c30}#rpBox .zo{display:grid;gap:7px}#rpBox .zo>*{display:flex;gap:8px;align-items:center;width:100%;box-sizing:border-box;text-align:left;border:2px solid #d9c7a6;border-radius:12px;padding:8px 12px;min-height:50px;font:inherit;font-size:17px;line-height:1.4;background:#fff;color:#2b241a;overflow-wrap:anywhere}#rpBox .zo>button{cursor:pointer;touch-action:manipulation}#rpBox .zo>button:active{background:#fdf1d8}#rpBox .zo>div{border-width:1.5px;min-height:40px}#rpBox .zo span{flex:1;min-width:0}#rpBox .zo em{flex:none;font-style:normal;font-size:13px;font-weight:800;color:#8a3b12;text-align:right}#rpBox .zo>.zg{background:#e6f6ea;border-color:#4aa564;font-weight:800}#rpBox .zo>.zg em{color:#22703a}#rpBox .zo>.zy{border-color:#c2571b;background:#fff3e6;border-width:3px;font-weight:800}#rpBox .zo>button:disabled{opacity:.7}#rpBox .zk{margin-top:9px;background:#fff3e6;border:2px solid #c2571b;border-radius:14px;padding:11px 12px}#rpBox .zk p{margin:0 0 7px}#rpBox .zk1{font-size:18px;font-weight:800;line-height:1.45;color:#7a2f08}#rpBox .zk2{display:block;font-size:15px;line-height:1.5;color:#6b5a44;margin:0 0 6px}#rpBox .zk3{display:flex;gap:10px;margin-top:9px}#rpBox .zk3 button{flex:1;min-height:52px;border-radius:13px;border:2px solid #cdbb9b;background:#fff;color:#6b5a44;font:inherit;font-size:18px;font-weight:800;cursor:pointer}#rpBox .zk3 .go{flex:1.6;background:#c2571b;border-color:#c2571b;color:#fff}#rpBox .zk3 button:disabled{opacity:.6}#rpBox .zk4{font-size:15px;line-height:1.6;color:#4a4030;background:#fff;border-radius:10px;padding:8px 10px}#rpBox .zk4 s,#rpBox .zk4 q{display:block;color:#8a7c66;quotes:none}#rpBox .zk4 q{color:#2b241a}#rpBox .zk5{border:0;background:none;color:#a8440d;font:inherit;font-size:15px;font-weight:800;text-decoration:underline;min-height:44px;padding:0;cursor:pointer}#rpBox .zk6{color:#a83a34;font-weight:800;font-size:16px}#rpBox .zl textarea{width:100%;box-sizing:border-box;font:inherit;font-size:17px;line-height:1.5;padding:9px 11px;border:2px solid #d9c7a6;border-radius:12px;background:#fff;color:#2b241a}#rpBox .zr .zb{flex:1 1 60%;min-height:50px;font-size:17px;background:#2c8a49;border-color:#2c8a49;color:#fff}#rpBox .zr .ze{flex:1 1 60%;min-height:50px;font-size:17px}#rpBox .zr .zs{border:0;color:#6b5a44;font-size:15px;text-decoration:underline;padding:6px 4px;margin-left:auto}#rpBox .zf{display:block;margin:0 0 9px;border:2px solid #cdbb9b;background:#fff;color:#6b5a44;border-radius:12px;min-height:46px;padding:6px 14px;font:inherit;font-size:16px;font-weight:800;cursor:pointer}#rpBox .zw2{font-size:14px;line-height:1.5;color:#7a6c58}#rpBox .zj{display:flex;gap:10px;align-items:center;background:#f1f8f2;border-color:#bfdcc6}#rpBox .zj p{flex:1;min-width:0;margin:0;font-size:16px;line-height:1.5;overflow-wrap:anywhere}#rpBox .zj small{color:#6b5a44;font-size:14px}#rpBox .zj button{flex:none;border:2px solid #cdbb9b;background:#fff;color:#6b5a44;border-radius:12px;min-height:46px;padding:6px 12px;font:inherit;font-size:16px;font-weight:800;cursor:pointer}#rpBox .zcp{border-color:#5a6fd0;color:#33469c;background:#f1f3ff;min-height:50px;flex:none}#zcT{display:flex;flex-direction:column;gap:10px}#rpBox .zcp[hidden],#zcB[hidden]{display:none}#rpBox .zc .qr{background:#fff;border:1.5px solid #ead9bd;border-radius:12px;padding:8px 10px;margin:0 0 8px;font-size:16px;line-height:1.7;overflow:auto}#rpBox .zc .qr svg{max-width:100%;height:auto;max-height:260px}#rpBox .zc .qr table{border-collapse:collapse}#rpBox .zc .qr td,#rpBox .zc .qr th{border:1px solid #cbb88f;padding:4px 9px}';
let showOk=0,fresh=new Set();
const tmS=t=>{const d=new Date(t);return(d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const old=x=>{const s=String(x.x||'').split('｜'),q=x.lq&&!x.lq.far?x.lq:null,z=s.filter((y,i)=>i>0&&!/^~/.test(y)&&!(i===s.length-1&&i>1&&/^([✓✗]?答「|[✓✗]..題?$|沒有選?$)/.test(y)));return{sub:'冒險戰記',unit:s.length>1?s[0]:'',why:0,v:q?q.v:0,a:q&&q.o?q.a:-1,p:q&&q.o&&q.p!=null?q.p:-1,q:q&&q.q||z.join('｜')||s[0],o:q&&q.o?q.o.map(o=>o==null?'（看不出來）':o):[],right:q&&q.right||'',mine:q&&q.mine||'',old:!q}};
const FXT={1:'✏️ 妳改過了，學生看到的是新的',2:'🚫 妳設成「先不要出」',0:'✓ 答案沒錯，沒有改'};
/* hp/qedit.js 要用到才載入 */
let QEJ=null;const qeLoad=()=>window.QE?Promise.resolve(true):QEJ=QEJ||new Promise(k=>{const s=document.createElement('script');s.src=RP.qe;s.onload=()=>k(!!window.QE);s.onerror=()=>{s.remove();QEJ=null;k(false)};document.head.appendChild(s)});
const canQE=()=>!!(RP.qe&&window.QF&&QF.post&&tk());
const mark=(ids,o)=>{const Z=list();Z.forEach(x=>{if(ids.has(x.id)){x.rd=1;if(o){x.ok=1;x.fx=o.fx||0;if(o.k&&x.nf&&!x.nf.k)x.nf.k=o.k}else{delete x.ok;delete x.fx}}});put(LK,Z);if(RP.onChange)RP.onChange()};
/* v147 回報清單：直接點正確的選項就改好；答案對就收起來；可以整批複製給 Claude。
   FU＝讀到的完整題目，PD＝正在問「要不要改」的題目，JD＝剛剛處理好、還可以復原的題目 */
let LS=[],FU=new Map(),PD=new Map(),JD=new Map(),CPN=0,later=0;
const bx=()=>document.querySelector('#rpBox .zl'),cutT=t=>/…$/.test(String(t||'')),ky=t=>(window.QF?QF.N2:tN)(cl(String(t==null?'':t).replace(/…$/,''))),eq=(a,b)=>ky(a)===ky(b),hitT=(full,t)=>cutT(t)?ky(full).startsWith(ky(t)):eq(full,t);
const PRQ=/^〔(有圖|圖)〕|^短文「/,ROW=f=>/^[psocf][a-z0-9.]+$/.test(f.k||'')||/^配對：|^把下面的說明，拖到/.test(f.q||'');
/* 很早以前從聊天室送來的回報：沒有記是哪一科，不能在這裡改 */
const noS=f=>f.sub==='冒險戰記';
/* 題目或選項在回報裡放不下（太長、有圖、舊回報）：先給一顆「看完整題目」 */
const need=f=>!ROW(f)&&!noS(f)&&(f.big||cutT(f.q)||PRQ.test(f.q||'')||/〔圖/.test(f.q||'')||f.o.some(o=>cutT(o)||o==='（圖）'||o==='（看不出來）')||!f.o.length);
const fixOf=f=>window.QF&&f.k?QF.all().find(x=>x.k===f.k&&x.s!=='sci6b')||null:null;
const saveQ=(s,A)=>window.QE&&QE.put?QE.put(tk(),s,A):QF.put(tk(),s,A);
/* 這一題要顯示的選項：[{t:文字, on:現在的答案, n:幾人選, d:完整題目裡的第幾個}] */
function optsOf(g){const f=g.f,F=FU.get(g.k),n=t=>g.L.filter(([x,z])=>z.p>=0&&z.o[z.p]!=null&&hitT(t,z.o[z.p])).length;
  if(F&&F.d&&F.d.t==='mc'&&(need(f)||!f.o.length)){const w=QE.now(F.d,F.s);let O=w.o.map((_,i)=>i);const m=f.o.map(o=>{const h=O.filter(i=>hitT(F.d.o[i],o)||hitT(w.o[i],o));return h.length===1?h[0]:-1});if(m.length===O.length&&!m.includes(-1)&&new Set(m).size===m.length)O=m;return O.map(i=>({t:w.o[i],on:i===w.a,n:n(F.d.o[i])||n(w.o[i]),d:i}))}
  const x=fixOf(f),mp=x&&x.o||[],tr=t=>{const z=mp.find(z=>eq(z[0],t));return z?z[1]:t};return f.o.map((o,j)=>{const t=tr(o);return{t,on:x&&x.a!=null?hitT(x.a,t):j===f.a,n:n(o)}})}
const canTap=(g,O)=>!showOk&&canQE()&&!ROW(g.f)&&!noS(g.f)&&O.length>1&&O.some(o=>o.on);
/* 原來的說明是不是還在講舊答案：有講到新答案、又沒講到舊答案，才照樣留著 */
const talks=(e,a)=>{e=ky(e);a=ky(a);if(!a)return false;for(let i=e.indexOf(a);i>=0;i=e.indexOf(a,i+1)){if(!/^[\w.]+$/.test(a))return true;const p=e[i-1]||'',q=e[i+a.length]||'';if(!/[\w.]/.test(p)&&!/[\w]/.test(q))return true}return false};
function panel(g,i){const p=PD.get(g.k);if(!p)return'';const T='<p class="zk1">把正確答案改成「'+fr(cl(p.t))+'」？</p>',B=(a,t,c,d)=>'<button type="button" class="'+(c||'')+'" data-z="'+a+'|'+i+'"'+(d?' disabled':'')+'>'+t+'</button>',no=B('no','取消');let h='';
  if(p.st==='load')h=T+'<p class="zk2">讀取這一題中…（第一次要幾秒）</p><div class="zk3">'+no+B('x','改','go',1)+'</div>';
  else if(p.st==='msg')h='<p class="zk1">'+p.m+'</p><div class="zk3">'+no+(p.b||[]).map(b=>B(b[0],b[1],b[2])).join('')+'</div>';
  else{const w=p.st==='save',cur=p.cur;h=T+(p.nt?'<p class="zk2">'+p.nt+'</p>':'');
    if(p.ed)h+='<label class="zk2" for="zkE">學生答完會看到的說明（可以改，也可以清空）</label><textarea id="zkE" rows="'+Math.min(6,2+Math.ceil(String(p.e).length/26))+'"'+(w?' disabled':'')+'>'+E(p.e)+'</textarea>';
    else if(cur)h+='<div class="zk4">'+(p.keep?'學生答完會看到的說明，照原來的：<q>'+fr(cl(cur))+'</q>':'原來的說明是配舊答案寫的，會一起拿掉：<s>'+fr(cl(cur))+'</s>')+B('ed',p.keep?'改這段說明':'我要自己改說明','zk5',w)+'</div>';
    h+=(p.er?'<p class="zk6" role="alert">⚠️ '+p.er+'</p>':'')+'<div class="zk3">'+(w?'':no)+B('go',w?'存檔中…':'✓ 改','go',w)+'</div>'}
  return'<div class="zk">'+h+'</div>'}
const DONE={0:'👌 答案沒錯，收起來了。',1:'✅ 改好了！',2:'🚫 好，學生不會再抽到這一題。'};
function card(g,i){const f=g.f,J=g.j;if(J)return'<div class="zc zj" data-i="'+i+'"><p><b>'+DONE[J.fx]+'</b>'+(J.t!=null?'正確答案換成「'+fr(cl(J.t))+'」，全部學生大約 5 分鐘內看到新的。':J.fx===1?'全部學生大約 5 分鐘內看到新的。':'')+'<br><small>'+fr(cl(nq(f.q),40))+(J.nt?'<br>'+J.nt:'')+'</small></p><button type="button" data-z="un|'+i+'"'+(J.b?' disabled':'')+'>'+(J.b?'復原中…':'↩️ 復原')+'</button></div>';
  const nw=g.L.some(x=>fresh.has(x[0].id)),F=FU.get(g.k),O=optsOf(g),tap=canTap(g,O),ce=canQE(),p=PD.get(g.k),big=F&&F.d&&need(f),x=ROW(f)?null:fixOf(f),fx=g.L[0][0].fx||0,wait=p&&(p.st==='load'||p.st==='save');
  const q=big&&F.d.q!=null?fr(cl(QE.now(F.d,F.s).q)):qH(f),ans=O.some(o=>o.on)?'':x&&x.a!=null?[].concat(x.a).join('、'):f.right;
  return'<div class="zc'+(nw?' zn':'')+'" data-i="'+i+'"><div class="zt"><b>'+E(f.sub)+'</b><span>'+E(f.unit)+'</span>'+(nw?'<i>新</i>':'')+'</div><div class="zq">'+q+'</div>'+(big?QE.vis(Object.assign({},F.d,{q:''}),fr):tbH(f))
   +(big&&F.d.amb?'<p class="zk2">⚠️ 有幾題開頭很像，請先看清楚是不是這一題。</p>':'')+(F&&F.w?'<p class="zk2">讀取完整的題目…（第一次要幾秒）</p>':ce&&!big&&need(f)&&!(F&&F.no)?'<button type="button" class="zf" data-z="full|'+i+'">🔍 '+(f.o.length?'看圖和完整題目':'看完整題目')+'</button>':'')
   +(O.length?'<div class="zo">'+O.map((o,j)=>'<'+(tap?'button type="button" data-z="tap|'+i+'|'+j+'"'+(wait?' disabled':''):'div')+' class="'+(o.on?'zg':'')+(p&&p.t===o.t?' zy':'')+'"><span>'+(o.on?'✓ ':'')+fr(cl(o.t))+'</span>'+(o.n||o.on?'<em>'+(o.on?'現在的答案':'')+(o.n?(o.on?'<br>':'')+(g.L.length>1?o.n+' 人選':'學生選'):'')+'</em>':'')+'</'+(tap?'button':'div')+'>').join('')+'</div>':'')
   +(ans?'<div class="zp zg2">現在的正確答案：'+fr(ans)+'</div>':'')+(f.mine?'<div class="zp">學生的答案：'+fr(f.mine)+'</div>':'')+(noS(f)?'<div class="zp">這是改版前的回報，沒有記是哪一科，在這裡改不了。可以複製給 Claude 看。</div>':'')
   +(x&&x.h?'<div class="zp"><b>🚫 這一題現在先不要出。</b></div>':x&&!showOk?'<div class="zp">✏️ 妳改過這一題，上面是現在的樣子。</div>':'')+panel(g,i)
   +'<div class="zp zw2">'+g.L.slice().reverse().slice(0,12).map(([x,z])=>E((x.w?x.w+' ':'')+x.n)+'・'+tmS(x.t)+(z.why?'・'+WHY[z.why]:'')).join('<br>')+(g.L.length>12?'<br>還有 '+(g.L.length-12)+' 位':'')+'</div>'+(showOk?'<div class="zp"><b>'+FXT[fx]+'</b></div>':'')
   +'<div class="zr">'+(ce&&ROW(f)&&!noS(f)&&!showOk?'<button type="button" class="ze" data-z="edit|'+i+'">✏️ 答案不對，改答案</button>':'')+'<button type="button" class="'+(showOk?'zb0':'zb')+'" data-z="ok|'+i+'"'+(wait?' disabled':'')+'>'+(showOk?'放回清單':'✓ 答案對，收起來')+'</button>'+(ce&&!noS(f)&&(showOk||!ROW(f))?'<button type="button" class="zs" data-z="edit|'+i+'"'+(wait?' disabled':'')+'>改文字、先不要出</button>':'')+'</div></div>'}
/* 只重畫一張卡片，畫面停在原來的地方 */
function draw(g){const B=bx(),i=LS.indexOf(g);if(!B||i<0||B.querySelector('.qe'))return;const c=B.querySelector('.zc[data-i="'+i+'"]');if(!c)return;const y=B.scrollTop,o=c.querySelector('.zo'),t0=o&&o.getBoundingClientRect().top;c.outerHTML=card(g,i);B.scrollTop=y;const n=B.querySelector('.zc[data-i="'+i+'"]'),o2=n.querySelector('.zo');if(t0!=null&&o2&&t0>0)B.scrollTop+=o2.getBoundingClientRect().top-t0;return n}
const see=g=>{const n=draw(g),k=n&&n.querySelector('.zk'),B=bx();if(k){const r=k.getBoundingClientRect(),b=B.getBoundingClientRect();if(r.bottom>b.bottom)B.scrollTop+=Math.min(r.bottom-b.bottom+10,r.top-b.top-10)}};
function groups(){const A=list(),G=new Map();for(const x of A){const J=showOk?null:JD.get(x.id);if(!J&&!!x.ok!==!!showOk)continue;const f=x.nf||old(x),k=J?'J'+J.id:f.sub+'|'+cl(nq(f.q)).replace(/\s/g,'')+'|'+(f.o.length&&f.a>=0?ky(f.o[f.a]).slice(0,9):'')+(showOk?'|'+(x.fx||0):'');const g=G.get(k)||{k,f,L:[],t:0,j:J};g.L.push([x,f]);if(x.t>=g.t){g.t=x.t}if(!g.f.o.length&&f.o.length||!g.f.k&&f.k||f.tb&&!g.f.tb)g.f=f;G.set(k,g)}return[...G.values()].sort((a,b)=>b.t-a.t)}
const tailH=()=>{const nOk=list().filter(x=>x.ok).length,nF=canQE()?QF.all().filter(x=>x.s!=='sci6b').length:0;return (nF?'<button type="button" class="zm" data-z="mine">✏️ 我改過的題目（'+nF+'），可以改回來</button>':'')+(nOk||showOk?'<button type="button" class="zm" data-z="okl">'+(showOk?'回到還沒看的':'看收起來的（'+nOk+'）')+'</button>':'')};
function render(){const B=bx();if(!B)return;if(B.contains(document.activeElement)&&document.activeElement.id==='zkE'){later=1;return}later=0;
  /* 記住現在看到哪一張，重畫後停在同一張 */
  const b0=B.getBoundingClientRect().top;let ak=null,ay=0;if(!B.querySelector('.qe'))for(const c of B.querySelectorAll('.zc[data-i]')){const r=c.getBoundingClientRect();if(r.bottom>b0+5){const g=LS[+c.dataset.i];if(g&&B.scrollTop>5){ak=g.L[0][0].id;ay=r.top}break}}
  const L=LS=groups(),nO=L.filter(g=>!g.j).length,ce=canQE();
  B.innerHTML='<div class="ztip">'+(showOk?'這些是妳收起來的題目。每一題都寫著有沒有改過。':nO?ce?'<b>綠色</b>是現在的正確答案。<br>・綠色對：按「✓ 答案對，收起來」。<br>・綠色不對：<b>直接點正確的選項</b>，就改好了。':'綠色是題目現在的正確答案。要改題目，請先用老師密碼登入。':'目前沒有回報的題目。學生按「🚩」回報，這裡就看得到。')+'</div>'+(!showOk&&nO?'<button type="button" class="zm zcp" data-z="copy">'+cpT(nO)+'</button><div id="zcB" hidden></div>':'')+L.map(card).join('')+'<div id="zcT">'+tailH()+'</div>';
  if(ak!=null){const i=L.findIndex(g=>g.L.some(x=>x[0].id===ak)),c=i>=0&&B.querySelector('.zc[data-i="'+i+'"]');if(c)B.scrollTop+=c.getBoundingClientRect().top-ay}
  B.onclick=act;B.oninput=e=>{if(e.target.id==='zkE'){const g=LS[+e.target.closest('.zc').dataset.i],p=g&&PD.get(g.k);if(p)p.e=e.target.value}};
  if(!TBS&&L.some(g=>TL.test(g.f.q||'')&&!g.f.tb))tbLoad().then(()=>{const b=bx();if(b&&!b.querySelector('.qe'))render()});
  const Z=list();let ch=0;Z.forEach(x=>{if(!x.rd){x.rd=1;fresh.add(x.id);ch=1}});if(ch){put(LK,Z);if(RP.onChange)RP.onChange()}}
const byK=k=>LS.find(g=>g.k===k);
/* 讀完整的題目（第一次要把那一科的題庫打開，之後就快了） */
const full=async g=>{let r={};try{if(!(await qeLoad()))return{net:1};r=await QE.get(g.f)}catch(e){console.warn(e);r={net:1}}return r};
const NOF=g=>({st:'msg',m:'這一題找不到完整的內容（動畫、心智圖，或每次數字都不一樣的題目），在這裡改不了。可以複製給 Claude 看。',b:[['cp1','📋 複製這一題','go']]});
async function tapO(g,j){const o=optsOf(g)[j];if(!o)return;if(o.on){PD.delete(g.k);draw(g);RP.toast('這個就是現在的答案。答案對的話，按「✓ 答案對，收起來」');return}
  for(const[k,p]of[...PD])if(k!==g.k&&p.st!=='save'){PD.delete(k);const z=byK(k);if(z)draw(z)}
  const p={t:o.t,st:'load'},k=g.k;PD.set(k,p);see(g);let F=FU.get(k);if(!F||!F.D)F=await full(g);if(PD.get(k)!==p)return;const set=q=>{PD.set(k,q);const z=byK(k);if(z)see(z)};
  if(F.net)return set({st:'msg',m:'讀不到題目，還沒有改。請檢查網路，再點一次。'});if(!F.D||!F.D.length)return set(NOF(g));const d=F.d;
  if(!d||d.t!=='mc')return set({st:'msg',m:'這一題是從配對題變來的，要改那一組配對。',b:[['edit','✏️ 打開來改','go']]});
  if(d.x)return set({st:'msg',m:'聽力和拼字題的答案跟著聲音走，不能直接換。可以先不要出這一題。',b:[['edit','🚫 打開這一題','go']]});
  FU.set(k,F);const w=QE.now(d,F.s);let I=w.o.map((_,i)=>i),di=o.d;if(di==null){const a=I.filter(i=>eq(w.o[i],o.t)||eq(d.o[i],o.t)),b=a.length?a:I.filter(i=>hitT(w.o[i],o.t)||hitT(d.o[i],o.t));di=b.length===1?b[0]:-1}
  if(di<0){PD.delete(k);const z=byK(k);if(z){z.f=Object.assign({},z.f,{big:1});draw(z)}RP.toast('選項太長，已經換成完整的。請再點一次正確的選項');return}
  if(di===w.a){PD.delete(k);const z=byK(k);if(z)draw(z);RP.toast('題庫裡已經是這個答案了，學生看到的是新的');return}
  const cur=String(w.e||''),keep=!!cur&&talks(cur,w.o[di])&&!talks(cur,w.o[w.a]);
  set({st:'ask',t:o.t,di,cur,keep,e:cur,nt:[F.pair?'這一題是從配對題變來的，這樣只改這一題，配對題不會變。':'',d.msg?'這種題目每次數字都不一樣，這樣只會改到這一題。數字換了還是錯，就複製給 Claude。':'',d.amb?'有幾題長得很像，請先看清楚是不是這一題。':'',w.h?'這一題原本先不要出，改好以後會再出。':''].filter(Boolean).join('<br>')})}
async function doFix(g){const k=g.k,p=PD.get(k),F=FU.get(k);if(!p||!F||p.st!=='ask')return;p.st='save';p.er='';draw(g);const e=p.ed?String(p.e).trim():p.keep?p.cur:'',R=QE.rec(F.d,F.s,p.di,e),pv=R.prev,ids=new Set(g.L.map(x=>x[0].id));let r='net';try{r=await saveQ(F.s,[[R.k,R.r]])}catch(e){}
  if(r!=='ok'){p.st='ask';p.er=QE.err(r);const z=byK(k);if(z)see(z);return}
  PD.delete(k);done(ids,{fx:1,t:QE.now(F.d,F.s).o[p.di],nt:F.pair?'配對題裡也有這一組，沒有一起改。':'',s:F.s,k:R.k,A:[[R.k,pv]]},k)}
let JN=0;function done(ids,o,k){if(o.fx!==1||o.t==null)delete o.nt;const J=Object.assign({id:++JN,ids},o);ids.forEach(i=>JD.set(i,J));mark(ids,o);const g=byK(k);if(g){g.j=J;g.k='J'+J.id;draw(g);tipN()}}
/* 處理好幾題以後，上面的題數、下面的按鈕跟著變 */
const tipN=()=>{const b=document.querySelector('#rpBox .zcp'),n=LS.filter(g=>!g.j).length,z=document.getElementById('zcT');if(z)z.innerHTML=tailH();if(b){CPN=0;b.innerHTML=cpT(n);b.hidden=!n}};
async function undo(g){const J=g.j;if(!J||J.b)return;if(J.A){J.b=1;draw(g);let r='net';try{r=await saveQ(J.s,J.A)}catch(e){}J.b=0;if(r!=='ok'){draw(g);RP.toast('⚠️ 沒有復原成功，題目還是新的。請檢查網路，再按一次');return}}
  J.ids.forEach(i=>JD.delete(i));mark(J.ids,null);FU.clear();if(LS.includes(g)){g.j=null;render()}RP.toast(J.fx?'↩️ 已經改回原來的題目':'↩️ 放回清單了')}
/* 打開修改畫面（改文字、配對、分類、排序、先不要出） */
const edit=async g=>{const B=bx();if(!B)return;const top=B.scrollTop,back=()=>{B.onclick=null;B.innerHTML='';render();B.scrollTop=top};B.onclick=null;PD.delete(g.k);B.innerHTML='<p class="ztip">讀取題目中…</p>';if(!(await qeLoad())){RP.toast('讀不到修改的畫面，請檢查網路再按一次');back();return}
  const ids=new Set(g.L.map(x=>x[0].id)),P0=new Map(QF.all().map(x=>[x.s+'|'+x.k,x]));
  QE.open(B,g,{key:tk(),fr,E,back,copy:()=>copy([g]),done:fx=>{const N1=new Map(QF.all().map(x=>[x.s+'|'+x.k,x])),A=[];let s='';for(const[k,x]of N1)if(JSON.stringify(P0.get(k))!==JSON.stringify(x)){s=x.s;A.push([x.k,P0.get(k)||null])}for(const[k,x]of P0)if(!N1.has(k)){s=x.s;A.push([x.k,x])}
    FU.clear();if(showOk){mark(ids,{fx});back();return}const J={id:++JN,ids,fx,s,A:A.length?A:null};ids.forEach(i=>JD.set(i,J));mark(ids,{fx});back()},undo:()=>{FU.clear();mark(ids,null);back()}})};
/* ---------- 複製給 Claude：沒有姓名、班級、座號 ---------- */
const CPM=30,cpT=n=>n>CPM?'📋 複製給 Claude（第 '+(CPN+1)+'～'+Math.min(CPN+CPM,n)+' 題，共 '+n+' 題）':'📋 全部複製給 Claude（'+n+' 題）';
const txt=(g,i)=>{const f=g.f,F=FU.get(g.k),O=optsOf(g),t=x=>fp(cl(x)),tb=tbOf(f)||(F&&F.d&&F.d.tb&&F.d.tb.length?F.d.tb:null),w={},no=g.L.filter(([x,z])=>z.p<0&&!z.mine).length,big=F&&F.d&&F.d.q!=null&&need(f);g.L.forEach(([x,z])=>{const y=z.why?WHY[z.why]:'沒有寫原因';w[y]=(w[y]||0)+1});
  return['【'+(i+1)+'】'+[t(f.sub),t(f.unit),f.k?'代號 '+f.k:''].filter(Boolean).join('｜'),'題目：'+t(big?F.d.q:nq(f.q)),big&&F.d.p?'短文：'+t(F.d.p):'',tb?'表格：\n'+tb.map(r=>'  '+r.map(t).join(' | ')).join('\n'):TL.test(f.q||'')?'（這題有表格）':'',
   O.length?'選項：\n'+O.map((o,j)=>'  '+(j+1)+'. '+t(o.t)+(o.on?'（現在的答案）':'')+(o.n?'（'+o.n+' 位學生選）':'')).join('\n'):'',!O.some(o=>o.on)&&f.right?'現在的正確答案：'+t(f.right):'',f.mine?'學生的答案：'+t(f.mine):'','回報 '+g.L.length+' 次：'+Object.keys(w).map(y=>y+(w[y]>1?' ×'+w[y]:'')).join('、')+(no?'；'+(no===g.L.length?'':no+' 位')+'沒有作答':'')].filter(Boolean).join('\n')};
const cpText=L=>'學生回報的題目，請幫我看哪幾題的答案或題目要改：\n\n'+L.map(txt).join('\n\n')+'\n';
async function copyT(t){try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);return true}}catch(e){}
  const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.style.cssText='position:fixed;left:0;top:0;width:10px;height:10px;opacity:0;font-size:16px';document.body.appendChild(a);let ok=false;try{a.focus({preventScroll:true});a.select();a.setSelectionRange(0,t.length);ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
async function copy(L){const all=!L;let n=0;if(all){const A=LS.filter(g=>!g.j);n=A.length;if(CPN>=n)CPN=0;L=A.slice(CPN,CPN+CPM)}if(!L.length)return;const t=cpText(L),ok=await copyT(t),b=document.querySelector('#rpBox .zcp'),h=document.getElementById('zcB');
  if(ok){RP.toast('📋 複製好了（'+L.length+' 題，沒有學生姓名）。到和 Claude 的對話，貼上就可以');if(all&&b){const l=CPN+L.length;CPN=n>CPM?(l>=n?0:l):0;b.innerHTML='✓ 複製好了，去貼給 Claude'+(CPN?'<br>貼完再按一次，複製第 '+(CPN+1)+'～'+Math.min(CPN+CPM,n)+' 題':'')}if(h){h.hidden=true;h.innerHTML=''}return}
  if(all&&b)b.innerHTML=cpT(n);const m='<p class="zk2">這台不能自動複製。請在下面的字上長按，選「全選」，再選「拷貝」，貼給 Claude。</p><textarea readonly rows="7">'+E(t)+'</textarea>';
  if(h){h.hidden=false;h.innerHTML=m;const a=h.querySelector('textarea');a.onclick=()=>{a.focus();a.setSelectionRange(0,a.value.length)};h.scrollIntoView({block:'nearest'})}else{const q=document.getElementById('qeC');if(q)q.innerHTML=m}}
RP._txt=()=>cpText(LS.filter(g=>!g.j));
function act(e){const b=e.target.closest('[data-z]');if(!b||b.disabled)return;const[a,i,j]=b.dataset.z.split('|'),g=LS[+i],B=bx();
  if(a==='copy')return copy();if(a==='okl'){showOk=showOk?0:1;PD.clear();render();B.scrollTop=0;return}
  if(a==='mine'){B.onclick=null;B.innerHTML='<p class="ztip">讀取中…</p>';qeLoad().then(k=>{const bk=()=>{FU.clear();B.innerHTML='';render();B.scrollTop=0};if(!k){RP.toast('讀不到，請檢查網路再按一次');bk();return}QE.mine(B,{key:tk(),fr,E,back:bk})});return}
  if(!g)return;const p=PD.get(g.k),ids=new Set(g.L.map(x=>x[0].id));
  if(a==='tap')return tapO(g,+j);if(a==='go')return doFix(g);if(a==='un')return undo(g);if(a==='edit')return edit(g);if(a==='cp1')return copy([g]);
  if(a==='no'){PD.delete(g.k);if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();draw(g);if(later)render();return}
  if(a==='ed'&&p){p.ed=1;see(g);const t=document.getElementById('zkE');if(t)t.focus({preventScroll:true});return}
  if(a==='ok'){PD.delete(g.k);if(showOk){mark(ids,null);render()}else done(ids,{fx:0},g.k);return}
  if(a==='full'){const k=g.k;FU.set(k,{w:1});draw(g);full(g).then(F=>{const z=byK(k);if(F.net){FU.delete(k);if(z)draw(z);RP.toast('讀不到題目，請檢查網路，再按一次');return}
    if(F.d&&(F.d.t==='mc'||F.d.t==='pr'&&F.d.q!=null)&&F.D.length){FU.set(k,F);if(z)draw(z);return}FU.set(k,{no:1});if(!z)return;if(F.D&&F.D.length){edit(z);return}PD.set(k,NOF(z));see(z)})}}
RP.close=()=>{const o=document.getElementById('rpBox');if(o)o.remove();try{if(window.QE)QE.free()}catch(e){}fresh=new Set();LS=[];FU.clear();PD.clear();JD.clear();CPN=0;later=0};
RP.open=async()=>{RP.close();showOk=0;if(!document.getElementById('rpCss')){const s=document.createElement('style');s.id='rpCss';s.textContent=CSS;document.head.appendChild(s)}
  const o=document.createElement('div');o.id='rpBox';o.innerHTML='<div class="zw"><div class="zh"><b>🚩 回報錯誤的題目</b><button type="button" id="rpRe" aria-label="重新整理">🔄</button><button type="button" id="rpX" aria-label="關閉">✕</button></div><div class="zl"></div></div>';document.body.appendChild(o);o.onclick=e=>{if(e.target===o)RP.close()};o.querySelector('#rpX').onclick=RP.close;
  const A=list();A.forEach(x=>{if(!x.rd&&!x.ok)fresh.add(x.id)});render();
  const go=async()=>{const b=o.querySelector('#rpRe');b.disabled=true;b.textContent='…';let R=null;try{oldT=0;await RP.old();R=await RP.sync(80);if(window.QF)await QF.pull(1)}catch(e){}if(!o.isConnected)return;b.disabled=false;b.textContent='🔄';list().forEach(x=>{if(!x.rd&&!x.ok)fresh.add(x.id)});if(!o.querySelector('.qe'))render();if(!R)RP.toast('連不到雲端，先看這台已經收到的')};o.querySelector('#rpRe').onclick=go;go()};
setTimeout(()=>{if(get(OK,[]).length)RP.flush()},9000);setInterval(()=>{if(!document.hidden&&get(OK,[]).length)RP.flush()},60000);
})();
