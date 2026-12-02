/* ===== 📝 學扶考古題中心：學扶篩選測驗（一～六年級）＋學力檢測（三～六年級）
   練習（主題練習、答錯出同主題類似題）、模擬考（25 題 40 分鐘）、主題分析（學生＋老師後台） ===== */
(function(){
if(!window.XF||!window.XFX)return;
const X=window.XFX,K=X.K,TOP=['數與位值','計算','分數小數','量與時間','圖形與空間','規律與關係','資料與圖表'],TC=['#1f8fb0','#3b6fd8','#e0742a','#2f9a5d','#8e44ad','#d94a6a','#6a7a2a'],TI=['🔢','➗','🍰','📏','📐','🔗','📊'];
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GN=['','一','二','三','四','五','六'];
/* ---------- 題庫 ---------- */
const Q=[],BY={},PAP={};
/* 學扶篩選：直接用學扶群島原本的題庫（同一套主題、同一份圖） */
const im=t=>E(String(t||'')).replace(/\n/g,'<br>').replace(/\[\[([\w.\-]+)\]\]/g,'<img src="xf/$1" alt="" loading="lazy">');
const XQ0=(window.__xfDbg&&window.__xfDbg.XQ)||{};Object.values(XQ0).forEach(r=>{const tp=K.indexOf(r.c);Q.push({id:'f'+r.id,src:'f',g:r.g,yr:r.p==='mock'?'模擬卷':r.p,n:r.n,q:im(r.q),o:(r.o||[]).map(im),a:r.a,t:r.t,tp:tp<0?1:tp,x:r.e||'',uo:r.uo})});
X.XL.forEach(r=>{const o={id:'l'+r[0]+'_'+r[1]+'_'+r[2],src:'l',g:r[0],yr:r[1],n:r[2],img:'xfx/q/'+r[3],a:r[4],tp:r[5],pg:r[6]};Q.push(o)});
Q.forEach(q=>{BY[q.id]=q;const k=q.src+q.g+'_'+q.yr;(PAP[k]=PAP[k]||{k,src:q.src,g:q.g,yr:q.yr,qs:[]}).qs.push(q)});
Object.values(PAP).forEach(p=>p.qs.sort((a,b)=>a.n-b.n));
const papName=p=>(p.src==='f'?'學扶篩選 ':'學力檢測 ')+(/^\d+$/.test(p.yr)?p.yr+' 年':'模擬卷');
const papersOf=g=>Object.values(PAP).filter(p=>p.g===g).sort((a,b)=>(a.src===b.src?0:a.src==='f'?-1:1)||String(a.yr).localeCompare(String(b.yr)));
/* ---------- 進度 ---------- */
const P=()=>{const p=window.prog||(window.prog={});p.xfx=p.xfx||{p:{},q:{}};p.xfx.p=p.xfx.p||{};p.xfx.q=p.xfx.q||{};return p.xfx};
const sv=()=>{try{save()}catch(e){}};
function mark(q,ok){const s=P().q;const v=s[q.id]||[0,0];v[1]++;if(ok)v[0]++;s[q.id]=v}
function topicStat(g){const s=P().q,o=TOP.map(()=>[0,0]);Object.keys(s).forEach(id=>{const q=BY[id];if(!q||(g&&q.g!==g))return;o[q.tp][0]+=s[id][0];o[q.tp][1]+=s[id][1]});return o}
/* 存檔時把摘要一起帶給老師（放在成績欄位，用 ¤ 包起來，不影響原本的測驗／證書） */
const _ts=window.testSummary;window.testSummary=function(){let a='';try{a=_ts?_ts():''}catch(e){}try{const x=P(),pp={};Object.keys(x.p).forEach(k=>{const r=x.p[k];pp[k]=[r.f,r.b,r.n]});const t={};[1,2,3,4,5,6].forEach(g=>{const s=topicStat(g);if(s.some(v=>v[1]))t[g]=s});if(Object.keys(pp).length||Object.keys(t).length)a+='¤'+JSON.stringify({p:pp,t})+'¤'}catch(e){}return a};
/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.textContent=`
#xfB{position:relative;width:66px;height:58px;border-radius:16px;border:3px solid #fff;background:radial-gradient(circle at 35% 30%,#fff3c4,#f2b11c 60%,#c98700);color:#fff;font-size:22px;font-weight:900;line-height:1;box-shadow:0 0 12px #f2b11c,0 6px 14px rgba(0,0,0,.3);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center}
#xfB small{font-size:11px;margin-top:3px;text-shadow:0 1px 2px rgba(0,0,0,.4)}
#xfW{position:fixed;inset:0;z-index:9400;background:rgba(20,14,40,.55);display:flex;align-items:center;justify-content:center;padding:10px}
#xfW .bx{width:min(860px,100%);max-height:100%;overflow:auto;background:#fffdf6;border-radius:22px;border:4px solid #f2b11c;box-shadow:0 12px 40px rgba(0,0,0,.4);padding:16px 18px 18px;position:relative;color:#2a2440}
#xfW h2{margin:0 44px 0 0;font-size:22px;color:#b37400;text-wrap:balance}#xfW .sub{font-size:13.5px;color:#7a6a50;margin-top:3px}
#xfW .xx{position:absolute;right:12px;top:10px;width:40px;height:40px;border-radius:12px;border:2px solid #eedcb0;background:#fff;font-size:20px;cursor:pointer}
#xfW .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}#xfW .tabs button{padding:7px 14px;border-radius:99px;border:2px solid #eedcb0;background:#fff;font-weight:900;cursor:pointer;color:#7a5a00}#xfW .tabs button.on{background:#f2b11c;color:#fff;border-color:#f2b11c}
#xfW .sec{font-weight:900;margin:14px 0 6px;color:#5a4a20}
#xfW .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}
#xfW .card{padding:10px 12px;border-radius:14px;border:2px solid #efe2c0;background:#fff;text-align:left;cursor:pointer;font-weight:800;color:#2a2440;font-size:15px}
#xfW .card small{display:block;font-weight:600;color:#8a7a60;font-size:12.5px;margin-top:3px}#xfW .card:hover{border-color:#f2b11c}
#xfW .tp{display:flex;align-items:center;gap:8px;margin:5px 0;font-size:14px}#xfW .tp b{width:92px;flex:none}#xfW .bar{flex:1;height:14px;border-radius:7px;background:#f1ead8;overflow:hidden}#xfW .bar i{display:block;height:100%}
#xfW .tp em{font-style:normal;width:118px;flex:none;text-align:right;color:#6a5a40;font-size:13px}#xfW .tp button{flex:none;padding:3px 10px;border-radius:9px;border:1.5px solid #ddd;background:#fff;cursor:pointer;font-size:12.5px;font-weight:800}
#xfW .top{display:flex;align-items:center;gap:10px;margin-top:8px;font-weight:800;color:#6a5a40;font-size:14px;flex-wrap:wrap}
#xfW .pg{flex:1;min-width:120px;height:10px;border-radius:6px;background:#f1ead8;overflow:hidden}#xfW .pg i{display:block;height:100%;background:#f2b11c}
#xfW .chip{display:inline-block;padding:2px 9px;border-radius:99px;color:#fff;font-size:12px;font-weight:900}
#xfW .qb{margin-top:10px;padding:14px;border-radius:16px;background:#fff;border:2px solid #efe2c0;font-size:18px;line-height:1.7}
#xfW .qb img{max-width:100%;height:auto;vertical-align:middle}#xfW .qb .qi{display:block;margin:0 auto;border-radius:8px;border:1px solid #eee}
#xfW .ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-top:12px}
#xfW .op{padding:10px 12px;border-radius:14px;border:2.5px solid #e2d6b8;background:#fff;font-size:17px;text-align:left;cursor:pointer;color:#2a2440;display:flex;gap:8px;align-items:center;min-height:52px}
#xfW .op .no{flex:none;width:30px;height:30px;border-radius:50%;background:#f2b11c;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center}
#xfW .op img{max-height:90px;max-width:100%}#xfW .op.sel{border-color:#3b6fd8;background:#eef4ff}#xfW .op.ok{border-color:#2f9a5d;background:#e8f8ee}#xfW .op.ng{border-color:#e5484d;background:#ffecec}
#xfW .ops.big .op{justify-content:center;font-size:22px;font-weight:900}
#xfW .fin{display:flex;gap:8px;margin-top:12px;align-items:center;flex-wrap:wrap}#xfW .fin input{flex:1;min-width:160px;font-size:20px;padding:8px 12px;border-radius:12px;border:2.5px solid #e2d6b8}
#xfW .act{display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap}
#xfW .bt{padding:10px 20px;border-radius:14px;border:none;font-size:16px;font-weight:900;cursor:pointer;color:#fff;background:#f2b11c;box-shadow:0 4px 0 #b37f00}#xfW .bt.g{background:#9a8a9a;box-shadow:0 4px 0 #6a5a6a}#xfW .bt.b{background:#3b6fd8;box-shadow:0 4px 0 #234a9a}#xfW .bt.gr{background:#2f9a5d;box-shadow:0 4px 0 #1f6a3d}
#xfW .bt:disabled{opacity:.45}
#xfW .fb{margin-top:12px;padding:10px 12px;border-radius:12px;font-size:16px;line-height:1.6}#xfW .fb.ok{background:#e8f8ee;color:#1f6a3d}#xfW .fb.ng{background:#ffecec;color:#a8323e}
#xfW .tmr{font-variant-numeric:tabular-nums;font-weight:900;color:#c0392b}
#xfW .nav{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px}#xfW .nav button{width:34px;height:34px;border-radius:9px;border:2px solid #e2d6b8;background:#fff;font-weight:900;cursor:pointer;font-size:13px}#xfW .nav button.d{background:#fff3c4}#xfW .nav button.cur{border-color:#3b6fd8;color:#3b6fd8}
#xfW table{border-collapse:collapse;width:100%;font-size:14px}#xfW td,#xfW th{border:1px solid #efe2c0;padding:5px 7px;text-align:left;vertical-align:top}
#xfW .qlist button{margin:2px;padding:3px 8px;border-radius:8px;border:1.5px solid #e2d6b8;background:#fff;cursor:pointer;font-size:12.5px;font-weight:800}#xfW .qlist button.w{border-color:#e5484d;color:#c0392b}#xfW .qlist button.r{border-color:#2f9a5d;color:#1f6a3d}
.xfisle{margin-top:8px}
@media (max-width:560px){#xfW .qb{font-size:16px;padding:10px}#xfW .op{font-size:15px}#xfW .tp em{width:84px}#xfW .tp b{width:76px}}`;document.head.appendChild(css);
/* ---------- 共用 ---------- */
let W=null,S=null;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function open(){if(!W){W=document.createElement('div');W.id='xfW';W.addEventListener('click',e=>{if(e.target===W)tryClose()});document.body.appendChild(W)}}
function close(){if(S&&S.tm)clearInterval(S.tm);if(W){W.remove();W=null}S=null}
function tryClose(){if(S&&S.mode==='exam'&&!S.done){if(!confirm('模擬考還沒交卷，離開的話這次不會記錄。確定要離開嗎？'))return}close()}
function myGrade(){try{const c=String((window.cSess&&cSess()||{}).cls||(window.me||{}).cls||'');const g=parseInt(c.charAt(0),10);if(g>=1&&g<=6)return g}catch(e){}return 3}
const MK='①②③④';
const fillKey=a=>{let s=String(a);const m=s.match(/答：\s*([^　]+?)\s*$/);if(m)s=m[1];return s.trim()};
const norm=s=>String(s==null?'':s).replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/＜/g,'<').replace(/＞/g,'>').replace(/＝/g,'=').replace(/[、,，;；\s]+/g,' ').replace(/[^\d<>=. \/]/g,'').trim();
const autoOK=a=>true;
function qHead(q){return '<span class="chip" style="background:'+TC[q.tp]+'">'+TI[q.tp]+' '+TOP[q.tp]+'</span> <small style="color:#8a7a60">'+E(papName(PAP[q.src+q.g+'_'+q.yr]))+' 第 '+q.n+' 題'+(q.uo?'（非官方答案）':'')+'</small>'}
function qBody(q){if(q.src==='l')return (q.pg?'<div style="font-weight:900;color:#c0392b;margin-bottom:6px">👉 請看下面這一頁的「第 '+q.n+' 題」作答</div>':'')+'<img class="qi" src="'+q.img+'" alt="第 '+q.n+' 題" loading="lazy">';return q.q}
function qOps(q,sel){if(q.t==='cmp')return '<div class="ops big">'+['＜','＝','＞'].map(v=>'<button type="button" class="op'+(sel===v?' sel':'')+'" data-v="'+v+'">'+v+'</button>').join('')+'</div>';if(q.t==='self')return '<p style="margin-top:10px;color:#8a6a00;font-weight:800">✏️ 這題要在紙上畫或連，寫好再按「看答案」自己對答案。</p>';if(q.t==='fill'){const n=Array.isArray(q.a)?q.a.length:1;return '<div class="fin">'+Array.from({length:n},(_,i)=>'<input type="text" inputmode="decimal" placeholder="第 '+(i+1)+' 格" value="'+E((sel||[])[i]||'')+'">').join('')+'</div>'}if(q.src==='l')return '<div class="ops big">'+[0,1,2,3].map(i=>'<button type="button" class="op'+(sel===i?' sel':'')+'" data-i="'+i+'"><span class="no">'+(i+1)+'</span>選 '+(i+1)+'</button>').join('')+'</div>';
  if(typeof q.a==='number')return '<div class="ops">'+q.o.map((o,i)=>o?'<button type="button" class="op'+(sel===i?' sel':'')+'" data-i="'+i+'"><span class="no">'+MK[i]+'</span><span>'+o+'</span></button>':'').join('')+'</div>';
  return '<div class="fin"><input type="text" inputmode="text" placeholder="'+(autoOK(q.a)?'輸入答案（有好幾格就用「、」隔開）':'寫在紙上，再按「看答案」對答案')+'" value="'+E(sel||'')+'"'+(autoOK(q.a)?'':' disabled')+'></div>'}
function ansText(q){if(q.t==='fill')return (Array.isArray(q.a)?q.a:[q.a]).join('、');if(q.t==='cmp'||q.t==='self')return String(q.a).replace(/\[\[[^\]]+\]\]/g,'（看圖）');if(q.src==='l')return '選 '+(q.a+1);if(typeof q.a==='number')return MK[q.a]+' '+String(q.o[q.a]||'').replace(/<img[^>]*>/g,'（圖）');return fillKey(q.a)}
function judge(q,v){if(q.t==='self')return null;if(q.t==='cmp')return v!==undefined&&norm(v)===norm(q.a);if(q.t==='fill'){const A=Array.isArray(q.a)?q.a:[q.a];if(!Array.isArray(v)||v.every(x=>!String(x).trim()))return v===undefined?false:false;return A.every((a,i)=>norm(v[i]||'')===norm(a)&&norm(a)!=='')}return v===q.a}
/* ---------- 首頁 ---------- */
function home(g){open();S=null;g=g||myGrade();const x=P(),st=topicStat(g),ps=papersOf(g);
  const tpRow=(v,i)=>{const r=v[1]?v[0]/v[1]:0;return '<div class="tp"><b style="color:'+TC[i]+'">'+TI[i]+' '+TOP[i]+'</b><div class="bar"><i style="width:'+(r*100).toFixed(0)+'%;background:'+TC[i]+'"></i></div><em>'+(v[1]?Math.round(r*100)+'%（'+v[0]+'/'+v[1]+'）':'還沒練習')+'</em><button type="button" data-tp="'+i+'">練這個</button></div>'};
  const weak=st.map((v,i)=>[v[1]>=3?v[0]/v[1]:2,i]).sort((a,b)=>a[0]-b[0])[0];
  W.innerHTML='<div class="bx"><button type="button" class="xx" aria-label="關閉">✕</button><h2>📝 學扶考古題中心</h2><div class="sub">主題練習用學扶篩選（111～115 年＋模擬卷）'+(g>=3?'＋學力檢測（109～115 年）':'')+'的題目・每題都分好主題（跟學扶小島同一套），答錯會再出同主題的類似題</div>'
   +'<div class="tabs">'+[1,2,3,4,5,6].map(k=>'<button type="button" data-g="'+k+'" class="'+(k===g?'on':'')+'">'+GN[k]+'年級</button>').join('')+'</div>'
   +'<div class="sec">🎯 我的主題分析（'+GN[g]+'年級）'+(weak&&weak[0]<2?'：最需要加強的是 <span style="color:'+TC[weak[1]]+'">'+TI[weak[1]]+' '+TOP[weak[1]]+'</span>':'')+'</div>'+st.map(tpRow).join('')
   +'<div class="act"><button type="button" class="bt" data-a="mix">🔀 綜合練習（10 題）</button>'+(Object.keys(x.q).some(id=>BY[id]&&BY[id].g===g&&x.q[id][0]<x.q[id][1])?'<button type="button" class="bt b" data-a="wrong">🔁 錯題再練</button>':'')+'<button type="button" class="bt g" data-a="list">📚 看各主題有哪些題目</button></div>'
   +'<div class="sec">⏱ 學力檢測模擬考（25 題・40 分鐘・交卷才看分數）</div>'+(ps.some(p=>p.src==='l')?'':'<p style="color:#8a7a60;font-size:14px">學力檢測只有三～六年級。</p>')+'<div class="grid">'+ps.filter(p=>p.src==='l').map(p=>{const r=x.p[p.k];return '<button type="button" class="card" data-p="'+p.k+'">'+(p.src==='f'?'🧭 ':'🏫 ')+E(papName(p))+'<small>'+p.qs.length+' 題'+(r?'・第一次 '+r.f+' 分・最高 '+r.b+' 分（'+r.n+' 次）':'・還沒考過')+'</small></button>'}).join('')+'</div><div class="sec">🧭 學扶篩選考卷（111～115 年＋模擬卷）</div><button type="button" class="card" data-a="xft" style="width:100%">📝 到「測驗島」寫學扶考卷<small>整份考卷、第一次成績會記錄給老師（原本的學扶測驗）</small></button></div>';
  W.querySelector('.xx').onclick=tryClose;W.querySelector('[data-a="xft"]').onclick=()=>{close();try{if(window.xfOpen&&xfOpen('test'))openPanel()}catch(e){}};W.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>home(+b.dataset.g));
  W.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>practice(g,+b.dataset.tp));
  W.querySelector('[data-a="mix"]').onclick=()=>practice(g,-1);const wr=W.querySelector('[data-a="wrong"]');if(wr)wr.onclick=()=>practice(g,-2);
  W.querySelector('[data-a="list"]').onclick=()=>topicList(g);
  W.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>exam(b.dataset.p))}
/* ---------- 各主題的題目一覽 ---------- */
function topicList(g,fromT){open();const x=P().q;const qs=Q.filter(q=>q.g===g);
  W.innerHTML='<div class="bx"><button type="button" class="xx" aria-label="關閉">✕</button><h2>📚 '+GN[g]+'年級：各主題有哪些題目</h2><div class="sub">點題號就能看題目、作答。<b style="color:#1f6a3d">綠框</b>＝答對過，<b style="color:#c0392b">紅框</b>＝答錯過</div>'
   +TOP.map((t,i)=>{const L=qs.filter(q=>q.tp===i);if(!L.length)return '';const grp={};L.forEach(q=>{const k=papName(PAP[q.src+q.g+'_'+q.yr]);(grp[k]=grp[k]||[]).push(q)});
     return '<div class="sec" style="color:'+TC[i]+'">'+TI[i]+' '+t+'（'+L.length+' 題）</div><div class="qlist">'+Object.keys(grp).map(k=>'<div style="margin:3px 0"><small style="color:#8a7a60;font-weight:800">'+E(k)+'：</small>'+grp[k].map(q=>{const v=x[q.id];return '<button type="button" data-q="'+q.id+'" class="'+(v?(v[0]===v[1]?'r':'w'):'')+'">'+q.n+'</button>'}).join('')+'</div>').join('')+'</div>'}).join('')
   +'<div class="act"><button type="button" class="bt g" data-a="bk">← 回考古題中心</button></div></div>';
  W.querySelector('.xx').onclick=tryClose;W.querySelector('[data-a="bk"]').onclick=()=>fromT?close():home(g);
  W.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{S={mode:'one',g,list:[BY[b.dataset.q]],i:0,ok:0,used:new Set(),back:()=>topicList(g,fromT)};show()})}
/* ---------- 練習 ---------- */
function practice(g,tp){const x=P().q;let pool=Q.filter(q=>q.g===g&&(tp<0||q.tp===tp));
  if(tp===-2)pool=pool.filter(q=>x[q.id]&&x[q.id][0]<x[q.id][1]);
  const fresh=shuf(pool.filter(q=>!x[q.id])),wr=shuf(pool.filter(q=>x[q.id]&&x[q.id][0]<x[q.id][1])),old=shuf(pool.filter(q=>x[q.id]&&x[q.id][0]>=x[q.id][1]));
  const list=(tp===-2?wr:fresh.concat(wr,old)).slice(0,10);if(!list.length){alert('這個範圍目前沒有題目喔！');return}
  S={mode:'prac',g,tp,list,i:0,ok:0,n0:list.length,used:new Set(list.map(q=>q.id)),sim:0,back:()=>home(g)};show()}
function similar(q){const x=P().q;const c=Q.filter(z=>z.g===q.g&&z.tp===q.tp&&!S.used.has(z.id));if(!c.length)return null;const pref=c.filter(z=>z.src===q.src);const L=shuf((pref.length?pref:c).slice());const nw=L.filter(z=>!x[z.id]);return (nw[0]||L[0])}
function show(){open();const q=S.list[S.i];S.sel=undefined;S.ans=false;const tot=S.list.length;
  W.innerHTML='<div class="bx"><button type="button" class="xx" aria-label="關閉">✕</button><h2>'+(S.mode==='one'?'📄 看題目':S.tp>=0?TI[S.tp]+' 主題練習：'+TOP[S.tp]:S.tp===-2?'🔁 錯題再練':'🔀 綜合練習')+'</h2>'
   +(S.mode==='one'?'':'<div class="top"><span>第 '+(S.i+1)+' / '+tot+' 題</span><div class="pg"><i style="width:'+(S.i/tot*100)+'%"></i></div><span>✅ '+S.ok+'</span></div>')
   +'<div class="qb">'+qHead(q)+'<div style="margin-top:8px">'+qBody(q)+'</div></div>'+qOps(q)
   +'<div class="fbx"></div><div class="act"><button type="button" class="bt" data-a="ok">'+(q.t==='self'?'👀 看答案':'✔ 確認')+'</button></div></div>';
  W.querySelector('.xx').onclick=tryClose;
  W.querySelectorAll('.op').forEach(b=>b.onclick=()=>{if(S.ans)return;S.sel=b.dataset.v!==undefined?b.dataset.v:+b.dataset.i;W.querySelectorAll('.op').forEach(z=>z.classList.toggle('sel',z===b))});
  W.querySelector('[data-a="ok"]').onclick=check}
function check(){const q=S.list[S.i];if(S.ans)return;let v=S.sel;const ins=[...W.querySelectorAll('.fin input')];if(ins.length)v=ins.map(x=>x.value);
  if((typeof q.a==='number'||q.t==='cmp')&&v===undefined){alert('先選一個答案喔！');return}
  if(q.t==='fill'&&v.some(x=>!String(x).trim())){alert('每一格都要填喔！');return}
  const ok=judge(q,v);S.ans=true;
  if(ok===null){/* 自己對答案 */const fb=W.querySelector('.fbx');fb.innerHTML='<div class="fb" style="background:#fff8e6">✏️ 正確答案：<b>'+im(q.a)+'</b>'+(q.x?'<br><small>'+E(q.x)+'</small>':'')+'<div class="act"><button type="button" class="bt gr" data-s="1">✔ 我答對了</button><button type="button" class="bt g" data-s="0">✘ 我答錯了</button></div></div>';W.querySelector('[data-a="ok"]').style.display='none';
    fb.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>after(q,b.dataset.s==='1'));return}
  W.querySelectorAll('.op').forEach(b=>{const i=b.dataset.v!==undefined?b.dataset.v:+b.dataset.i;const right=q.t==='cmp'?norm(i)===norm(q.a):i===q.a;if(right)b.classList.add('ok');else if(i===v)b.classList.add('ng')});after(q,ok)}
function after(q,ok){mark(q,ok);sv();if(ok)S.ok++;try{if(window.sfx)sfx(ok?'ok':'ng')}catch(e){}
  let sim=null;if(!ok&&S.mode==='prac'&&S.sim<5){sim=similar(q);if(sim){S.sim++;S.used.add(sim.id);S.list.splice(S.i+1,0,sim)}}
  const fb=W.querySelector('.fbx');fb.innerHTML='<div class="fb '+(ok?'ok':'ng')+'">'+(ok?'🎉 答對了！':'差一點！正確答案是 <b>'+E(ansText(q))+'</b>')+(q.x&&!ok?'<br><small>'+E(q.x)+'</small>':'')+(sim?'<br>👉 下一題是同一個主題（'+TOP[q.tp]+'）的類似題，再試一次！':'')+'</div>';
  const a=W.querySelector('.act');a.innerHTML='<button type="button" class="bt b" data-a="nx">'+(S.i+1<S.list.length?'下一題 ▶':S.mode==='one'?'← 回去':'看結果')+'</button>';a.querySelector('button').onclick=()=>{S.i++;if(S.i<S.list.length)show();else done()}}
function done(){if(S.mode==='one'){S.back();return}const g=S.g;
  W.innerHTML='<div class="bx"><button type="button" class="xx" aria-label="關閉">✕</button><h2>練習完成！</h2><div style="text-align:center;padding:10px"><div style="font-size:52px;font-weight:900;color:#b37400">'+S.ok+' / '+S.list.length+'</div><div>答對 '+S.ok+' 題'+(S.sim?'（含 '+S.sim+' 題類似題）':'')+'</div></div><div class="act"><button type="button" class="bt" data-a="ag">🔁 再練一次</button><button type="button" class="bt g" data-a="bk">← 回考古題中心</button></div></div>';
  const tp=S.tp;W.querySelector('.xx').onclick=close;W.querySelector('[data-a="ag"]').onclick=()=>practice(g,tp);W.querySelector('[data-a="bk"]').onclick=()=>home(g)}
/* ---------- 模擬考 ---------- */
function exam(k){const p=PAP[k];if(!p)return;S={mode:'exam',p,i:0,ans:{},t0:Date.now(),lim:40*60,done:false};S.tm=setInterval(()=>{if(!S||S.mode!=='exam'||S.done)return;const left=S.lim-Math.floor((Date.now()-S.t0)/1000);const el=W&&W.querySelector('.tmr');if(el)el.textContent=Math.floor(Math.max(0,left)/60)+':'+String(Math.max(0,left)%60).padStart(2,'0');if(left<=0){alert('⏰ 時間到，自動交卷！');submit()}},1000);eshow()}
function eshow(){open();const p=S.p,q=p.qs[S.i],sel=S.ans[q.id];const left=S.lim-Math.floor((Date.now()-S.t0)/1000);
  W.innerHTML='<div class="bx"><button type="button" class="xx" aria-label="關閉">✕</button><h2>⏱ 模擬考・'+E(papName(p))+'（'+GN[p.g]+'年級）</h2><div class="top"><span>第 '+(S.i+1)+' / '+p.qs.length+' 題</span><span>已作答 '+Object.keys(S.ans).length+' 題</span><span>剩下 <span class="tmr">'+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</span></span></div>'
   +'<div class="qb"><small style="color:#8a7a60">第 '+q.n+' 題'+(q.uo?'（非官方答案）':'')+'</small><div style="margin-top:6px">'+qBody(q)+'</div></div>'+qOps(q,sel)
   +'<div class="nav">'+p.qs.map((z,i)=>'<button type="button" data-j="'+i+'" class="'+(S.ans[z.id]!==undefined&&S.ans[z.id]!==''?'d ':'')+(i===S.i?'cur':'')+'">'+z.n+'</button>').join('')+'</div>'
   +'<div class="act"><button type="button" class="bt g" data-a="pv"'+(S.i?'':' disabled')+'>◀ 上一題</button><button type="button" class="bt b" data-a="nx">'+(S.i+1<p.qs.length?'下一題 ▶':'檢查一下')+'</button><button type="button" class="bt" data-a="sb">📤 交卷</button></div></div>';
  W.querySelector('.xx').onclick=tryClose;const keep=()=>{const inp=W.querySelector('.fin input');if(inp&&!inp.disabled)S.ans[q.id]=inp.value};
  W.querySelectorAll('.op').forEach(b=>b.onclick=()=>{S.ans[q.id]=+b.dataset.i;W.querySelectorAll('.op').forEach(z=>z.classList.toggle('sel',z===b));const nb=W.querySelector('.nav button.cur');if(nb)nb.classList.add('d')});
  W.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{keep();S.i=+b.dataset.j;eshow()});
  W.querySelector('[data-a="pv"]').onclick=()=>{keep();if(S.i>0){S.i--;eshow()}};W.querySelector('[data-a="nx"]').onclick=()=>{keep();if(S.i+1<p.qs.length){S.i++;eshow()}};
  W.querySelector('[data-a="sb"]').onclick=()=>{keep();const un=p.qs.filter(z=>S.ans[z.id]===undefined||S.ans[z.id]==='').length;const self=p.qs.filter(z=>typeof z.a!=='number'&&!autoOK(z.a)).length;if(un-self>0&&!confirm('還有 '+(un-self)+' 題沒作答，確定要交卷嗎？'))return;submit()}}
function submit(){if(!S||S.done)return;S.done=true;clearInterval(S.tm);const p=S.p;const sec=Math.round((Date.now()-S.t0)/1000);
  const res=p.qs.map(q=>({q,v:S.ans[q.id],ok:judge(q,S.ans[q.id])}));S.res=res;eresult(sec)}
function eresult(sec){const p=S.p,res=S.res;const pend=res.filter(r=>r.ok===null);const c=res.filter(r=>r.ok===true).length;const tot=res.length;
  const fin=!pend.length;const score=Math.round(c/tot*100);
  if(fin&&!S.saved){S.saved=1;const x=P();const r=x.p[p.k]||{f:score,b:0,n:0};r.b=Math.max(r.b,score);r.n++;r.l=score;x.p[p.k]=r;res.forEach(z=>mark(z.q,z.ok));sv()}
  const tp=TOP.map(()=>[0,0]);res.forEach(z=>{tp[z.q.tp][1]++;if(z.ok)tp[z.q.tp][0]++});
  W.innerHTML='<div class="bx"><button type="button" class="xx" aria-label="關閉">✕</button><h2>📊 成績單・'+E(papName(p))+'（'+GN[p.g]+'年級）</h2>'
   +(fin?'<div style="text-align:center;padding:6px"><div style="font-size:56px;font-weight:900;color:#b37400">'+score+' 分</div><div>答對 '+c+' / '+tot+' 題'+(sec?'・用了 '+Math.floor(sec/60)+' 分 '+(sec%60)+' 秒':'')+'</div></div>':'<div class="fb" style="background:#fff8e6">✏️ 還有 <b>'+pend.length+'</b> 題要自己對答案（寫在紙上的題目），對完就會算出分數。</div>')
   +'<div class="sec">🎯 這份考卷的主題分析</div>'+tp.map((v,i)=>v[1]?'<div class="tp"><b style="color:'+TC[i]+'">'+TI[i]+' '+TOP[i]+'</b><div class="bar"><i style="width:'+(v[0]/v[1]*100).toFixed(0)+'%;background:'+TC[i]+'"></i></div><em>'+v[0]+' / '+v[1]+' 題</em></div>':'').join('')
   +'<div class="sec">📝 每一題</div><table><tr><th>題</th><th>主題</th><th>你的答案</th><th>正確答案</th><th></th></tr>'+res.map((z,j)=>'<tr><td>'+z.q.n+'</td><td><span class="chip" style="background:'+TC[z.q.tp]+'">'+TOP[z.q.tp]+'</span></td><td>'+(z.v===undefined||z.v===''?'—':typeof z.q.a==='number'?(z.q.src==='l'?z.v+1:MK[z.v]):E(z.v))+'</td><td>'+E(ansText(z.q))+'</td><td>'+(z.ok===null?'<button type="button" class="bt gr" style="padding:4px 10px;font-size:13px" data-s="'+j+'_1">我對</button> <button type="button" class="bt g" style="padding:4px 10px;font-size:13px" data-s="'+j+'_0">我錯</button>':z.ok?'✅':'❌ <button type="button" data-v="'+j+'" style="font-size:12px;border-radius:8px;border:1.5px solid #ddd;background:#fff;cursor:pointer">看題目</button>')+'</td></tr>').join('')+'</table>'
   +'<div class="act">'+(res.some(z=>z.ok===false)?'<button type="button" class="bt b" data-a="fx">🔁 錯的題目：做同主題類似題</button>':'')+'<button type="button" class="bt g" data-a="bk">← 回考古題中心</button></div></div>';
  W.querySelector('.xx').onclick=close;W.querySelector('[data-a="bk"]').onclick=()=>home(p.g);
  W.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const [j,v]=b.dataset.s.split('_');res[+j].ok=v==='1';eresult(sec)});
  W.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const z=res[+b.dataset.v];const keepS=S;S={mode:'one',g:p.g,list:[z.q],i:0,ok:0,used:new Set(),back:()=>{S=keepS;eresult(sec)}};show()});
  const fx=W.querySelector('[data-a="fx"]');if(fx)fx.onclick=()=>{const wrong=res.filter(z=>z.ok===false).map(z=>z.q);const used=new Set(p.qs.map(z=>z.id));const L=[];wrong.forEach(q=>{const c=shuf(Q.filter(z=>z.g===q.g&&z.tp===q.tp&&!used.has(z.id)));if(c[0]){used.add(c[0].id);L.push(c[0])}});if(!L.length){alert('找不到類似題了');return}S={mode:'prac',g:p.g,tp:-1,list:L.slice(0,10),i:0,ok:0,n0:L.length,used,sim:0,back:()=>home(p.g)};show()}}
window.xfxOpen=g=>home(g);
/* ---------- 島上的入口：每座學扶小島的關卡地圖下面 ---------- */
const islEntry=(g,where)=>{if(!(g>=1&&g<=6)||!window.pbody)return;const st=topicStat(g),n=st.reduce((s,v)=>s+v[1],0);const d=document.createElement('div');d.className='xfisle';
  d.innerHTML='<div class="sect">📝 主題練習＋學力檢測（每題都分好主題）</div><button class="task" type="button"><span class="ic">📝</span><span class="tx"><b>'+GN[g]+'年級考古題中心</b><span>主題練習'+(g>=3?'・學力檢測模擬考（25 題 40 分鐘）':'')+'・我的主題分析'+(n?'・已練 '+n+' 題':'')+'</span></span><span class="bd">▶</span></button>';
  d.querySelector('button').onclick=()=>home(g);if(where==='top')pbody.insertBefore(d,pbody.children[1]||null);else pbody.appendChild(d)};
try{const _xo=window.xfOpen;if(_xo)window.xfOpen=function(kind,id){const r=_xo.apply(this,arguments);try{if(r&&kind==='isle'){const I=byId(id);islEntry(I&&I.U&&I.U.unit)}else if(r&&kind==='test'){const g=+(localStorage.getItem('nature-xfg')||0)||myGrade();islEntry(g,'top')}}catch(e){}return r}}catch(e){}
const addBtn=()=>{if(document.getElementById('xfB'))return;const b=document.createElement('button');b.type='button';b.id='xfB';b.innerHTML='📝<small>考古題</small>';b.title='學扶考古題中心';b.onclick=()=>home();const qd=document.getElementById('qdock');(qd||document.body).appendChild(b);if(!qd){b.style.cssText='position:fixed;right:14px;bottom:calc(452px + env(safe-area-inset-bottom));z-index:30'}};
if(document.readyState==='complete')setTimeout(addBtn,600);else addEventListener('load',()=>setTimeout(addBtn,600));
/* ---------- 老師後台：考古題成績＋主題分析＋各主題題目一覽 ---------- */
function teacher(list){const src=document.getElementById('tSrc');if(!src)return;let box=document.getElementById('tXfx');if(box)box.remove();
  const parse=t=>{const m=String(t||'').match(/¤(\{.*?\})¤/);if(!m)return null;try{return JSON.parse(m[1])}catch(e){return null}};
  const rows=(list||[]).filter(x=>x.cls!=='').map(r=>({r,o:parse(r.tests)})).sort((a,b)=>String(a.r.cls).localeCompare(String(b.r.cls))||(+a.r.seat)-(+b.r.seat));
  const has=rows.filter(x=>x.o);let g=window.__xfxG||0;const gs=[...new Set(has.flatMap(x=>Object.keys(x.o.t||{}).map(Number).concat(Object.keys(x.o.p||{}).map(k=>+k.replace(/^[fl](\d)_.*/,'$1')))))].sort();if(!g||!gs.includes(g))g=gs[0]||myGrade();
  box=document.createElement('details');box.id='tXfx';box.open=true;box.style.cssText='background:#fff8e6;border:2px solid #f2b11c;border-radius:14px;padding:10px 12px;margin:10px 0';src.parentNode.insertBefore(box,src.nextSibling);
  const draw=()=>{const R=has.filter(x=>(x.o.t&&x.o.t[g])||Object.keys(x.o.p||{}).some(k=>+k.replace(/^[fl](\d)_.*/,'$1')===g));const ps=papersOf(g).filter(p=>R.some(x=>x.o.p&&x.o.p[p.k]));
    const cell=v=>{if(!v||!v[1])return '<td style="color:#bbb">—</td>';const r=v[0]/v[1];return '<td style="background:'+(r>=.8?'#e8f8ee':r>=.6?'#fff8e6':'#ffecec')+'"><b>'+Math.round(r*100)+'%</b><small> '+v[0]+'/'+v[1]+'</small></td>'};
    box.innerHTML='<summary style="font-weight:900;cursor:pointer">📝 學扶考古題：成績與主題分析（'+R.length+' 位學生）</summary><p style="margin:6px 0;font-size:13px">年級：<select id="xfxG">'+[1,2,3,4,5,6].map(k=>'<option value="'+k+'"'+(k===g?' selected':'')+'>'+GN[k]+'年級</option>').join('')+'</select>　<button class="secondary" type="button" id="xfxCsv" style="min-height:32px;padding:2px 10px">📋 複製表格（貼到 Excel）</button>　<button class="secondary" type="button" id="xfxList" style="min-height:32px;padding:2px 10px">📚 看各主題有哪些題目</button></p>'
     +'<div style="overflow:auto"><table class="ttab"><tr><th>班級</th><th>座號</th><th>姓名</th>'+TOP.map((t,i)=>'<th style="color:'+TC[i]+'">'+TI[i]+' '+t+'</th>').join('')+'<th>最弱主題</th>'+ps.map(p=>'<th>'+E(papName(p))+'<br><small>第一次／最高</small></th>').join('')+'</tr>'
     +(R.length?R.map(x=>{const t=(x.o.t||{})[g]||TOP.map(()=>[0,0]);const wk=t.map((v,i)=>[v[1]>=3?v[0]/v[1]:2,i]).sort((a,b)=>a[0]-b[0])[0];return '<tr><td>'+E(x.r.cls)+'</td><td>'+E(x.r.seat)+'</td><td>'+E(x.r.name)+'</td>'+t.map(cell).join('')+'<td>'+(wk&&wk[0]<2?'<b style="color:'+TC[wk[1]]+'">'+TOP[wk[1]]+'</b>':'—')+'</td>'+ps.map(p=>{const v=(x.o.p||{})[p.k];return v?'<td><b>'+v[0]+'</b>／'+v[1]+'<small> ('+v[2]+'次)</small></td>':'<td style="color:#bbb">—</td>'}).join('')+'</tr>'}).join(''):'<tr><td colspan="12" style="color:#888">這個年級還沒有學生練習考古題</td></tr>')+'</table></div>'
     +(R.length?'<p style="font-size:13px;margin:8px 0 0">🏫 全班平均：'+TOP.map((t,i)=>{let a=0,b=0;R.forEach(x=>{const v=((x.o.t||{})[g]||[])[i];if(v){a+=v[0];b+=v[1]}});return '<b style="color:'+TC[i]+'">'+t+'</b> '+(b?Math.round(a/b*100)+'%':'—')}).join('・')+'</p>':'');
    box.querySelector('#xfxG').onchange=e=>{g=+e.target.value;window.__xfxG=g;draw()};
    box.querySelector('#xfxList').onclick=()=>{open();topicList(g,true)};
    box.querySelector('#xfxCsv').onclick=()=>{const hd=['班級','座號','姓名'].concat(TOP.map(t=>t+' 答對率'),['最弱主題'],ps.flatMap(p=>[papName(p)+' 第一次',papName(p)+' 最高']));const L=[hd.join('\t')].concat(R.map(x=>{const t=(x.o.t||{})[g]||TOP.map(()=>[0,0]);const wk=t.map((v,i)=>[v[1]>=3?v[0]/v[1]:2,i]).sort((a,b)=>a[0]-b[0])[0];return [x.r.cls,x.r.seat,x.r.name].concat(t.map(v=>v[1]?Math.round(v[0]/v[1]*100)+'%':''),[wk&&wk[0]<2?TOP[wk[1]]:''],ps.flatMap(p=>{const v=(x.o.p||{})[p.k];return v?[v[0],v[1]]:['','']})).join('\t')}));const txt=L.join('\n');(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>{try{toast('已複製，可以直接貼到 Excel')}catch(e){}}).catch(()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove()})}};draw()}
try{const _ct=cTestTable;cTestTable=window.cTestTable=function(list){const r=_ct.apply(this,arguments);try{teacher(list)}catch(e){console.warn(e)}return r}}catch(e){}
window.xfxTeacher=teacher;window.__XFXQ=Q;
})();
