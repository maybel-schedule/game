/* ===== ⚡ 挑戰競技場（撤離行動・淘汰賽・推塔對戰・島嶼大亨・速通挑戰）=====
   角色、裝備、寵物全部原創；題目全部來自本群島題庫 */
(function(){'use strict';
if(window.AX&&window.AX.ready)return;
const T=window.THREE;if(!T)return;
const AX=window.AX=window.AX||{};AX.ready=1;
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const snd=k=>{try{if(window.sfx)sfx(k)}catch(e){}};
const DAY=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
Object.assign(AX,{$,$$,E,rnd,ri,pick,clamp,lerp,shuf,snd,DAY});

/* ---------- 存檔：全部放在 prog.ax（跟著原本的雲端進度一起同步）
   金幣＝累積賺到 earn － 累積花掉 spent（兩個都只會變大，雲端合併取最大值也不會出錯） */
function A(){const P=window.prog||(window.prog={});const a=P.ax=P.ax||{};
  a.earn=a.earn||0;a.spent=a.spent||0;a.own=a.own||{};a.own.volt=a.own.volt||1;a.hero=a.hero||'volt';a.wt=a.wt||{};a.pets=a.pets||{};a.pet=a.pet||'';
  a.rk=a.rk||0;a.rkw=a.rkw||0;a.rkl=a.rkl||0;a.best=a.best||{};a.bld=a.bld||{};a.tc=a.tc||0;a.st=a.st||{};a.xd=a.xd||{};a.ach=a.ach||{};return a}
const coins=()=>{const a=A();return Math.max(0,Math.round(a.earn-a.spent))};
function gsave(){try{(0,eval)('save')()}catch(e){}}
function addCoin(n){n=Math.round(n);if(n<=0)return;const a=A();a.earn+=n;gsave();hudCoins()}
function spend(n){const a=A();if(coins()<n)return false;a.spent+=n;gsave();hudCoins();return true}
function stat(k,n){const a=A();a.st[k]=(a.st[k]||0)+(n||1)}
Object.assign(AX,{A,coins,addCoin,spend,gsave,stat});
const GISL=()=>{try{return typeof ISLANDS!=='undefined'?ISLANDS:(window.ISLANDS||[])}catch(e){return []}},GUN=()=>{try{return typeof UNITS!=='undefined'?UNITS:(window.UNITS||[])}catch(e){return []}};

/* ---------- 英雄、武器、寵物 ---------- */
const HEROES=[
 {id:'volt',nm:'雷恩',ti:'雷霆騎士',cls:'劍士',c1:0x2a6cff,c2:0x00e5ff,c3:0x141b33,wpn:'sword',sk:'x2',skn:'雷霆一擊',ski:'⚡',skd:'下一題答對，獎勵／傷害 ×2',cost:0,
  wn:['能量劍','雷光長劍','天穹・雷霆劍']},
 {id:'frost',nm:'雪舞',ti:'霜刃忍者',cls:'刺客',c1:0xa9c8e8,c2:0x6fd6ff,c3:0x1c2a44,wpn:'dagger',sk:'time',skn:'冰封時間',ski:'❄️',skd:'這一題的時間 +10 秒',cost:300,
  wn:['冰晶短刃','雙子霜刃','絕對零度・雙刃']},
 {id:'blaze',nm:'焰虎',ti:'烈焰拳師',cls:'鬥士',c1:0xe8432a,c2:0xffb21a,c3:0x2a120c,wpn:'fist',sk:'fury',skn:'烈焰狂暴',ski:'🔥',skd:'接下來 3 題答對，獎勵 ×1.5',cost:500,
  wn:['熔岩拳套','火山重拳','煉獄・焚天拳']},
 {id:'nova',nm:'星璃',ti:'星光射手',cls:'射手',c1:0x7b4dff,c2:0xffd54f,c3:0x1b1236,wpn:'bow',sk:'elim',skn:'星之洞察',ski:'🔭',skd:'刪掉一個錯誤選項',cost:800,
  wn:['星辰短弓','流星長弓','銀河・創世弓']},
 {id:'mech',nm:'鐵衛',ti:'鋼鐵機甲',cls:'坦克',c1:0x56697a,c2:0x39ff88,c3:0x161c20,wpn:'cannon',sk:'shield',skn:'能量護盾',ski:'🛡️',skd:'下一次答錯不受懲罰',cost:1200,
  wn:['電漿手砲','雙管粒子砲','泰坦・殲滅砲']},
 {id:'shade',nm:'夜嵐',ti:'幻影法師',cls:'法師',c1:0x2c1748,c2:0xff3df0,c3:0x0c0614,wpn:'staff',sk:'retry',skn:'幻影分身',ski:'🌀',skd:'答錯時可以再選一次',cost:2000,
  wn:['暗影法杖','虛空權杖','永夜・混沌之杖']}];
const HBY={};HEROES.forEach(h=>HBY[h.id]=h);
const WCOST=[0,400,1000],WMUL=[1,1.1,1.25],WTN=['精良','史詩','傳說'],WTC=['#5ec8ff','#c77dff','#ffcc33'];
const PETS=[
 {id:'p1',nm:'電光狐',r:'c',c:0xffa53a,c2:0xfff3e0,k:'fox'},{id:'p2',nm:'泡泡史萊姆',r:'c',c:0x4fe3a5,k:'slime'},
 {id:'p3',nm:'晶石龜',r:'r',c:0x3fb8ff,k:'turtle'},{id:'p4',nm:'火焰龍寶',r:'r',c:0xff5a36,k:'dragon'},
 {id:'p5',nm:'星雲水母',r:'e',c:0xc77dff,k:'jelly'},{id:'p6',nm:'機械貓頭鷹',r:'e',c:0x9fb3c8,k:'owl'},
 {id:'p7',nm:'暗影小貓',r:'l',c:0x7a3cff,k:'cat'},{id:'p8',nm:'黃金鳳凰',r:'l',c:0xffb300,k:'phoenix'},
 {id:'p9',nm:'棉花糖兔',r:'c',c:0xffd6e8,c2:0xffffff,k:'bunny'},{id:'p10',nm:'冰晶企鵝',r:'r',c:0x4fc3ff,k:'peng'},
 {id:'p11',nm:'竹林熊貓',r:'e',c:0xf7f7f2,k:'panda'},{id:'p12',nm:'彩虹獨角獸',r:'l',c:0xfff4fb,c2:0xffe3f3,k:'uni'}];
const PBY={};PETS.forEach(p=>PBY[p.id]=p);
const PR={c:['普通','#9fb3c8',0.05],r:['稀有','#3fb8ff',0.10],e:['史詩','#c77dff',0.15],l:['傳說','#ffcc33',0.25]};
const hero=()=>{const h=HBY[A().hero]||HEROES[0];return AX.skinned?AX.skinned(h):h};
const wtier=id=>clamp(A().wt[id||A().hero]||0,0,2);
const petBonus=()=>{const p=PBY[A().pet];return p&&A().pets[p.id]?PR[p.r][2]:0};
const gainMul=()=>WMUL[wtier()]*(1+petBonus());
Object.assign(AX,{HEROES,HBY,PETS,PBY,PR,WCOST,WMUL,WTN,WTC,hero,wtier,petBonus,gainMul});

/* ---------- 題目：全部來自本群島題庫（單選題、是非題） ---------- */
let POOL=[],POOLK='';
function scopeUnits(){try{return GUN().filter(U=>GISL().some(I=>I.U===U||I.U&&I.U.key===U.key))}catch(e){return []}}
/* 學扶群島（?s=xuefu）的題目在 D.xfq：只取選擇題 */
let XFM=null;function xfList(){try{return (typeof D!=='undefined'&&D&&D.xfq)||[]}catch(e){return []}}
function xfPool(sc){const L=xfList();if(!L.length)return [];if(!XFM){XFM={};L.forEach(x=>XFM[x.id]=x)}let g=0;if(sc){const U=GUN().find(u=>u.key===sc);if(U)g=+U.unit}
  return L.filter(x=>x.t==='mc'&&x.o&&x.o.length>=2&&x.a>=0&&x.a<x.o.length&&(!g||x.g===g)).map(x=>'xf:'+x.id)}
function xpFor(ok,qid){try{if(qid&&window.prog){if(ok)delete prog.wrong[qid];else prog.wrong[qid]=1}}catch(e){}
  if(!ok)return;const a=A(),d=DAY();if(a.xd.d!==d){a.xd={d,n:0}}if(a.xd.n>=80)return;a.xd.n++;try{window.__noChest=1;if(window.gainXP)gainXP(1)}catch(e){}window.__noChest=0}
const FMT=(t,rich)=>{let h=E(t);if(rich)h=h.replace(/\[\[([\w.-]+\.(?:webp|png|jpe?g|gif|svg))\]\]/g,'<img src="xf/$1" alt="" loading="lazy">');return h.replace(/\n/g,'<br>')};
Object.assign(AX,{qNext,scopeUnits,FMT});

/* ---------- 共用：材質、文字標籤、粒子 ---------- */
const MS=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:.35,envMapIntensity:.3},o||{}));
let DOT=null;function dotTex(){if(DOT)return DOT;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);DOT=new T.CanvasTexture(c);return DOT}
const GL=(c,i)=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i==null?1.4:i,roughness:.3,metalness:0});
const BS=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
function M(geo,mat,sh){const m=new T.Mesh(geo,mat);if(sh!==false){m.castShadow=true;m.receiveShadow=true}return m}
function label(txt,o){o=o||{};const c=document.createElement('canvas'),fs=o.fs||64,pad=fs*0.35;const x=c.getContext('2d');x.font='900 '+fs+'px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
  const w=Math.ceil(x.measureText(txt).width+pad*2),h=Math.ceil(fs*1.45);c.width=w;c.height=h;x.font='900 '+fs+'px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';x.textBaseline='middle';x.textAlign='center';
  if(o.bg){x.fillStyle=o.bg;const r=h/2;x.beginPath();x.moveTo(r,0);x.arcTo(w,0,w,h,r);x.arcTo(w,h,0,h,r);x.arcTo(0,h,0,0,r);x.arcTo(0,0,w,0,r);x.fill()}
  if(o.glow){x.shadowColor=o.glow;x.shadowBlur=fs*0.4}x.lineWidth=fs*0.12;x.strokeStyle=o.stroke||'rgba(0,0,0,.65)';x.strokeText(txt,w/2,h/2);x.fillStyle=o.color||'#fff';x.fillText(txt,w/2,h/2);
  const tx=new T.CanvasTexture(c);tx.anisotropy=4;const sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:o.depth!==false,depthWrite:false}));const z=o.size||1;sp.scale.set(z*w/h,z,1);sp.renderOrder=o.ro||5;return sp}
function gridTex(bg,line,n,glow){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,512);
  if(glow){x.shadowColor=line;x.shadowBlur=8}x.strokeStyle=line;x.lineWidth=2;const s=512/n;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(i*s,0);x.lineTo(i*s,512);x.stroke();x.beginPath();x.moveTo(0,i*s);x.lineTo(512,i*s);x.stroke()}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
function noiseTex(base,var_,n){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,256);
  for(let i=0;i<(n||2600);i++){const v=Math.random();x.fillStyle='rgba('+(v>0.5?'255,255,255':'0,0,0')+','+(Math.random()*var_)+')';const s=Math.random()*3+1;x.fillRect(Math.random()*256,Math.random()*256,s,s)}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
/* 漂浮光點 */
function sparks(n,spread,col,size){const g=new T.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=rnd(-spread,spread);p[i*3+1]=rnd(0,spread*0.7);p[i*3+2]=rnd(-spread,spread)}
  g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({color:col,size:(size||0.08)*2.2,map:dotTex(),transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Points(g,m);o.userData.sp=spread;return o}
/* 爆炸／打擊特效：一團向外飛的光點 */
const BURSTS=[];
function burst(scene,pos,col,n,spd,life){n=n||40;const g=new T.BufferGeometry(),p=new Float32Array(n*3),v=[];for(let i=0;i<n;i++){p[i*3]=pos.x;p[i*3+1]=pos.y;p[i*3+2]=pos.z;const d=new T.Vector3(rnd(-1,1),rnd(-0.2,1.2),rnd(-1,1)).normalize().multiplyScalar(rnd(0.4,1)*(spd||5));v.push(d)}
  g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({color:col,size:0.45,map:dotTex(),transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false});const o=new T.Points(g,m);scene.add(o);
  BURSTS.push({o,v,t:0,life:life||0.9,scene})}
function ring(scene,pos,col,r0,r1,life){const m=new T.Mesh(new T.RingGeometry(0.85,1,48),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.9,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.copy(pos);scene.add(m);BURSTS.push({o:m,ring:[r0||0.3,r1||4],t:0,life:life||0.6,scene})}
function fxTick(dt){for(let i=BURSTS.length-1;i>=0;i--){const b=BURSTS[i];b.t+=dt;const k=b.t/b.life;
  if(b.ring){const r=lerp(b.ring[0],b.ring[1],1-Math.pow(1-k,2));b.o.scale.set(r,r,r);b.o.material.opacity=0.9*(1-k)}
  else{const a=b.o.geometry.attributes.position;for(let j=0;j<b.v.length;j++){a.array[j*3]+=b.v[j].x*dt;a.array[j*3+1]+=b.v[j].y*dt;a.array[j*3+2]+=b.v[j].z*dt;b.v[j].y-=6*dt;b.v[j].multiplyScalar(0.97)}a.needsUpdate=true;b.o.material.opacity=1-k}
  if(k>=1){b.scene.remove(b.o);b.o.geometry.dispose();if(b.o.material.map===DOT)b.o.material.map=null;b.o.material.dispose();BURSTS.splice(i,1)}}}
Object.assign(AX,{MS,GL,BS,M,label,gridTex,noiseTex,sparks,burst,ring});

/* ---------- 畫面：全螢幕競技場、3D 繪圖、光暈 ---------- */
const CSS=`
#ax .axm small,#ax .axm p{text-wrap:pretty}#ax{position:fixed;inset:0;z-index:9500;background:#04060d;color:#eaf6ff;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}
#ax[hidden]{display:none}
#gfx{z-index:9800!important}
#axc{position:absolute;inset:0;width:100%;height:100%;display:block}
#ax .ly{position:absolute;inset:0;pointer-events:none}
#ax .ly>*{pointer-events:auto}
#ax .glass{background:linear-gradient(160deg,rgba(18,28,58,.82),rgba(8,12,28,.78));border:1px solid rgba(110,200,255,.35);box-shadow:0 0 0 1px rgba(0,0,0,.4),0 10px 40px rgba(0,0,0,.5),inset 0 0 30px rgba(0,160,255,.08);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:14px}
#ax .tt{font-weight:900;font-style:italic;letter-spacing:1px;background:linear-gradient(90deg,#fff,#8fe9ff 50%,#ffd86b);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 8px rgba(0,200,255,.45))}
#ax button{font:inherit;cursor:pointer;color:#fff;border:0}
#ax .btn{position:relative;padding:10px 20px;font-weight:900;font-size:16px;letter-spacing:1px;background:linear-gradient(135deg,#00b4ff,#6a5cff);clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);box-shadow:0 0 18px rgba(0,180,255,.5);transition:transform .12s,filter .12s}
#ax .btn:hover{filter:brightness(1.15);transform:translateY(-1px)}#ax .btn:active{transform:scale(.97)}
#ax .btn.gold{background:linear-gradient(135deg,#ffcf3a,#ff7a18);color:#2a1300}
#ax .btn.red{background:linear-gradient(135deg,#ff4d6d,#b5179e)}
#ax .btn.green{background:linear-gradient(135deg,#2bff9a,#00a86b);color:#00240f}
#ax .btn.gray{background:linear-gradient(135deg,#46536b,#2a3347);box-shadow:none}
#ax .btn[disabled]{filter:grayscale(1) brightness(.6);cursor:not-allowed}
#ax .x{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:12px;font-size:20px;background:rgba(10,16,35,.75);border:1px solid rgba(120,200,255,.4)!important;z-index:30}
#ax .coin{display:inline-flex;align-items:center;gap:6px;font-weight:900;color:#ffe27a;text-shadow:0 0 10px rgba(255,200,0,.6)}
#ax .coin i{font-style:normal;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6b0,#ffb300 55%,#b36b00);color:#6a3b00;font-size:12px;box-shadow:0 0 10px #ffb300}
/* 題目卡 */
#axQ{position:absolute;left:50%;bottom:14px;transform:translateX(-50%) translateY(140%);width:min(860px,calc(100% - 20px));transition:transform .35s cubic-bezier(.2,1.3,.4,1);z-index:20;padding:14px 16px 14px}
#axQ.on{transform:translateX(-50%) translateY(0)}
#axQ .qh{display:flex;align-items:center;gap:10px;margin-bottom:6px;font-size:13px;color:#9fd8ff}
#axQ .qh b{color:#fff;background:linear-gradient(90deg,#ff3d77,#ff9a3d);padding:2px 10px;border-radius:99px;font-size:12px}
#axQ .tb{flex:1;height:8px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden}
#axQ .tb i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#2bff9a,#00d0ff);box-shadow:0 0 10px #00d0ff;transform-origin:left}
#axQ .tb.low i{background:linear-gradient(90deg,#ff3d3d,#ffb13d);box-shadow:0 0 10px #ff3d3d}
#axQ .qtext{font-size:clamp(16px,2.3vw,21px);font-weight:800;line-height:1.5;margin:4px 2px 10px;color:#fff;max-height:30vh;overflow:auto}
#axQ .op button img{max-height:70px;max-width:100%;background:#fff;border-radius:6px;vertical-align:middle}#axQ .ex img{max-height:50px;background:#fff;border-radius:4px;vertical-align:middle}#axQ .qtext img{max-height:22vh;max-width:100%;border-radius:8px;background:#fff;vertical-align:middle}
#axQ .op{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#axQ .op button{display:flex;align-items:center;gap:10px;text-align:left;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.07);border:1.5px solid rgba(140,210,255,.3)!important;font-size:clamp(14px,2vw,17px);font-weight:700;line-height:1.35;min-height:52px;transition:transform .1s,background .15s}
#axQ .op button:hover{background:rgba(120,200,255,.18);transform:translateY(-1px)}
#axQ .op button em{flex:none;font-style:normal;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;font-weight:900;background:var(--k);color:#04101c;box-shadow:0 0 12px var(--k)}
#axQ .op button.sel{background:rgba(0,200,255,.28);border-color:#00e5ff!important;box-shadow:0 0 18px rgba(0,229,255,.5)}
#axQ .op button.ok{background:rgba(40,255,150,.28);border-color:#2bff9a!important;box-shadow:0 0 20px rgba(43,255,154,.6)}
#axQ .op button.ng{background:rgba(255,60,90,.3);border-color:#ff4d6d!important;animation:axShake .35s}
#axQ .op button.gone{opacity:.25;pointer-events:none;text-decoration:line-through}
#axQ .ex{margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(255,80,110,.14);border:1px solid rgba(255,110,140,.45);font-size:15px;line-height:1.55}
#axQ .ex b{color:#7dffb8}
#axQ .qf{display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px}
#axQ .sk{display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:99px;background:linear-gradient(135deg,rgba(255,210,60,.25),rgba(255,120,40,.2));border:1px solid rgba(255,210,80,.6)!important;font-weight:900;font-size:14px}
#axQ .sk[disabled]{opacity:.35}
@media (max-width:560px){#axQ .op{grid-template-columns:1fr}#axQ{padding:10px}#axQ .op button{min-height:44px}}
@keyframes axShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
/* 大字橫幅 */
#axBn{position:absolute;left:0;right:0;padding:0 14px;top:32%;text-align:center;z-index:25;pointer-events:none;opacity:0}
#axBn.go{animation:axBn 1.6s ease forwards}
#axBn b{display:inline-block;font-size:clamp(34px,7vw,78px);font-weight:900;font-style:italic;letter-spacing:3px;background:linear-gradient(180deg,#fff 20%,var(--bc,#00e5ff));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 18px var(--bc,#00e5ff)) drop-shadow(0 4px 0 rgba(0,0,0,.6))}
#axBn small{display:block;font-size:clamp(14px,2.4vw,22px);font-weight:800;color:#fff;text-shadow:0 2px 8px #000;margin-top:4px}
@keyframes axBn{0%{opacity:0;transform:scale(2.2)}12%{opacity:1;transform:scale(.95)}20%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1.05)}}
/* 小提示 */
#axTo{position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:26;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none}
#axTo div{padding:8px 16px;border-radius:99px;font-weight:900;font-size:15px;background:rgba(8,14,30,.85);border:1px solid var(--tc,#00e5ff);box-shadow:0 0 16px var(--tc,#00e5ff);animation:axTo 2.2s ease forwards;white-space:nowrap}
@keyframes axTo{0%{opacity:0;transform:translateY(-10px)}10%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
/* 結算 */
#ax .res{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,calc(100% - 24px));padding:22px;text-align:center;z-index:28;animation:axPop .45s cubic-bezier(.2,1.4,.4,1)}
#ax .res h2{margin:0 0 4px;font-size:clamp(30px,6vw,46px)}
#ax .res .rw{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:14px 0}
#ax .res .rw span{padding:8px 14px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(140,210,255,.3);font-weight:800}
#ax .res .bt{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px}
@keyframes axPop{0%{opacity:0;transform:translate(-50%,-50%) scale(.7)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
/* HUD 共用 */
#ax .hud{position:absolute;top:12px;left:12px;display:flex;gap:8px;flex-wrap:wrap;z-index:15;max-width:calc(100% - 80px)}
#ax .hud>div{padding:7px 12px;font-weight:900;font-size:15px;display:flex;align-items:center;gap:6px}
#ax .hp i{display:inline-block;width:18px;height:16px;margin-right:1px;background:#ff3d6a;clip-path:path('M9 15 L1.5 7.5 A4 4 0 0 1 9 3 A4 4 0 0 1 16.5 7.5 Z');filter:drop-shadow(0 0 4px #ff3d6a)}
#ax .hp i.off{background:#3a4258;filter:none}
#ax .jbtn{position:absolute;right:22px;bottom:22px;width:96px;height:96px;border-radius:50%;font-size:22px;font-weight:900;background:radial-gradient(circle at 35% 30%,#ffe680,#ff8a00);color:#3a1a00;box-shadow:0 0 30px #ff9a00;z-index:19}
`;
let R=null,CMP=null,BLOOM=null,ENVT=null,S=null,C=null,mode=null,running=false,last=0,root=null,perf={n:0,t:0,low:false};
/* 平板、Chromebook、手機：一開始就用省電畫質（不開光暈、不開陰影、解析度 1），避免卡頓、黑屏 */
const LOWDEV=(()=>{try{const u=navigator.userAgent||'';return /iPad|iPhone|Android|Mobile|CrOS|Silk|Kindle/i.test(u)||(navigator.maxTouchPoints>1&&/Macintosh/.test(u))||(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)}catch(e){return false}})();
const Q={bloom:!LOWDEV};AX.LOWDEV=LOWDEV;
function el(){if(root)return root;const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  root=document.createElement('div');root.id='ax';root.hidden=true;root.innerHTML='<canvas id="axc"></canvas><div class="ly" id="axL"></div><div id="axQ" class="glass"></div><div id="axBn"></div><div id="axTo"></div>';document.body.appendChild(root);
  addEventListener('resize',resize);document.addEventListener('keydown',e=>{if(!root.hidden&&mode&&mode.key)mode.key(e,true)});document.addEventListener('keyup',e=>{if(!root.hidden&&mode&&mode.key)mode.key(e,false)});
  return root}
/* 解析度：螢幕密度 × 雙指放大倍率（放大時也要清晰），最高 2；卡頓時才往下調，但最低 1.25（高密度螢幕）／1 */
function prWant(){let d=(window.devicePixelRatio||1);try{const vv=window.visualViewport;if(vv&&vv.scale>1.01)d*=vv.scale}catch(e){}return Math.max(1,Math.min(2,d,perf.cap||9))}
function prSync(){if(!R)return;const w=prWant();if(Math.abs(w-perf.pr)>.01){perf.pr=w;R.setPixelRatio(w);const c=R.domElement;R.setSize(innerWidth,innerHeight,false);if(CMP)CMP.setSize(innerWidth,innerHeight)}}
try{if(window.visualViewport)visualViewport.addEventListener('resize',()=>{try{prSync()}catch(e){}})}catch(e){}
addEventListener('resize',()=>{try{prSync()}catch(e){}});
function initR(){if(R)return true;let cv=$('#axc');if(!cv){cv=document.createElement('canvas');cv.id='axc';root.insertBefore(cv,root.firstChild)}
  try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:LOWDEV?'default':'high-performance',preserveDrawingBuffer:false})}catch(e){return false}
  perf.cap=9;perf.pr=prWant();R.setPixelRatio(perf.pr);R.shadowMap.enabled=!LOWDEV;R.shadowMap.type=LOWDEV?T.BasicShadowMap:T.PCFSoftShadowMap;perf.nb=LOWDEV?1:perf.nb;if(LOWDEV)perf.lite=true;
  /* 黑屏保護：繪圖環境遺失時，自動重建並回到大廳（進度、晶幣都有存） */
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();perf.lost=1;try{const b=$('#axBn');toast('畫面重新整理中…','#ffd23f')}catch(_){}setTimeout(()=>{if(perf.lost)rebuild()},1500)},false);
  cv.addEventListener('webglcontextrestored',()=>{if(perf.lost)rebuild()},false);
  try{if(T.RoomEnvironment&&!LOWDEV){const pm=new T.PMREMGenerator(R);ENVT=pm.fromScene(new T.RoomEnvironment(),0.04).texture;pm.dispose()}}catch(e){ENVT=null}
  resize();return true}
function rebuild(){perf.lost=0;const was=running;try{setMode(null)}catch(e){}try{R&&R.dispose()}catch(e){}R=null;CMP=null;ENVT=null;const old=$('#axc');if(old){const n=document.createElement('canvas');n.id='axc';old.replaceWith(n)}
  perf.nb=1;perf.low=true;if(initR()){if(was)AX.hub();setTimeout(()=>toast('畫面剛剛重新整理，已回到大廳（進度和晶幣都有保存）','#2bff9a'),300)}else AX.close()}
/* 離開競技場：釋放 3D 記憶體，讓主地圖更順 */
function releaseR(){try{if(R){R.dispose();if(R.forceContextLoss){perf.lost=0;const c=R.domElement;c.addEventListener('webglcontextlost',e=>e.preventDefault(),{once:true});R.forceContextLoss()}}}catch(e){}R=null;CMP=null;BLOOM=null;ENVT=null;const old=$('#axc');if(old){const n=document.createElement('canvas');n.id='axc';old.replaceWith(n)}}
AX.releaseR=releaseR;
function resize(){if(!R||!root||root.hidden)return;const w=innerWidth,h=innerHeight;R.setSize(w,h,false);if(C){C.aspect=w/h;C.updateProjectionMatrix()}if(CMP){CMP.setSize(w,h)}if(mode&&mode.resize)mode.resize(w,h)}
function useScene(sc,cam,bl,env){S=sc;C=cam;if(ENVT&&!sc.environment&&env!==false)sc.environment=ENVT;CMP=null;BLOOM=null;
  if(bl!==false&&Q.bloom&&!perf.nb&&T.EffectComposer&&T.UnrealBloomPass&&T.RenderPass){try{CMP=new T.EffectComposer(R);CMP.addPass(new T.RenderPass(sc,cam));const b0=bl||[0.85,0.55,0.78];const b=[b0[0]*.6,Math.min(.35,b0[1]),Math.max(.88,b0[2])];BLOOM=new T.UnrealBloomPass(new T.Vector2(innerWidth/2,innerHeight/2),b[0],b[1],b[2]);CMP.addPass(BLOOM)}catch(e){CMP=null}}
  resize();if(perf.lite)setTimeout(()=>{try{litePass()}catch(e){}},0)}
function disposeScene(sc){if(!sc)return;sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map&&m.map!==DOT)m.map.dispose();m.dispose()})}})}
function loop(now){if(!running)return;requestAnimationFrame(loop);const dt=Math.min(0.05,(now-last)/1000||0.016);last=now;if(document.hidden)return;
  try{if(mode&&mode.update)mode.update(dt,now/1000)}catch(e){console.error(e)}fxTick(dt);
  if(perf.lite){if(!perf.lp||now-perf.lp>600){perf.lp=now;try{litePass()}catch(e){}}}
  if(S&&C){if(CMP)CMP.render(dt);else R.render(S,C)}
  perf.n++;if(!perf.t)perf.t=now;else if(now-perf.t>2500){const fps=perf.n*1000/(now-perf.t);perf.n=0;perf.t=now;perf.fps=fps;if(!window.AX_NOLOW)tune(fps)}}
/* 自動調整畫質：先關光暈、再關陰影、再降解析度，維持流暢 */
function tune(fps){if(fps>=50){perf.good=(perf.good||0)+1;if(perf.good>=3&&perf.cap<9){perf.good=0;perf.cap=perf.cap+.25>=2?9:perf.cap+.25;prSync()}return}if(fps>=40){perf.good=0;return}perf.good=0;
  if(CMP&&fps<46){CMP=null;BLOOM=null;perf.nb=1;return}
  if(R.shadowMap.enabled&&fps<36){R.shadowMap.enabled=false;S&&S.traverse(o=>{if(o.material)o.material.needsUpdate=true});perf.low=true;return}
  if(!perf.lite&&fps<40){perf.lite=true;litePass();return}
  if(perf.pr>1.26&&fps<30){perf.cap=Math.max(1.25,perf.pr-0.25);prSync()}}
/* 輕量畫質（平板或偵測到卡頓）：把 PBR 材質換成便宜的 Lambert（顏色、發光、透明都保留），點光源最多留 2 盞 */
const LM=new WeakMap();
function liteMat(m){if(!m||!m.isMeshStandardMaterial)return m;let n=LM.get(m);if(n)return n;
  n=new T.MeshLambertMaterial({color:m.color,emissive:m.emissive,emissiveIntensity:m.emissiveIntensity,map:m.map,emissiveMap:m.emissiveMap,transparent:m.transparent,opacity:m.opacity,side:m.side,vertexColors:m.vertexColors,depthWrite:m.depthWrite,alphaTest:m.alphaTest,fog:m.fog});
  n.name=m.name;n.userData=m.userData;n.color=m.color;n.emissive=m.emissive;
  /* 跟原本材質共用顏色與數值：遊戲中改原材質或改新材質都會生效 */
  ['opacity','emissiveIntensity','visible','transparent','map','emissiveMap','depthWrite'].forEach(k=>{try{Object.defineProperty(n,k,{get(){return m[k]},set(v){m[k]=v},configurable:true})}catch(e){}});
  LM.set(m,n);return n}
function litePass(){if(!S||!perf.lite)return;const pl=[];S.traverse(o=>{if(o.material){if(Array.isArray(o.material))o.material=o.material.map(liteMat);else o.material=liteMat(o.material)}if(o.isPointLight)pl.push(o);if(o.isMesh&&o.castShadow&&!R.shadowMap.enabled)o.castShadow=false});
  if(pl.length>2){pl.sort((a,b)=>b.intensity-a.intensity);pl.slice(2).forEach(l=>{if(!l.__off){l.__off=1;l.visible=false}})}}
AX.lite=()=>{perf.lite=true;litePass()};
function start(){running=true;window.AXON=1;last=performance.now();requestAnimationFrame(loop)}
function stopR(){running=false;window.AXON=0}
function setMode(m){try{if(typeof ACT!=='undefined'&&ACT.stop)ACT.stop(true)}catch(e){}if(mode&&mode.exit)try{mode.exit()}catch(e){}closeQ(true);const L=$('#axL');L.innerHTML='';const old=S;mode=m;S=null;C=null;CMP=null;if(old)disposeScene(old);if(m&&m.enter)m.enter(L)}
function layer(){return $('#axL')}
function banner(txt,sub,col,ms){const b=$('#axBn');b.style.setProperty('--bc',col||'#00e5ff');b.innerHTML='<b>'+E(txt)+'</b>'+(sub?'<small>'+E(sub)+'</small>':'');b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}
function toast(txt,col){const t=$('#axTo');const d=document.createElement('div');d.style.setProperty('--tc',col||'#00e5ff');d.textContent=txt;t.appendChild(d);setTimeout(()=>d.remove(),2300)}
function hudCoins(){$$('#ax [data-coin]').forEach(x=>x.textContent=coins().toLocaleString())}
const coinHTML=()=>'<span class="coin"><i>◆</i><span data-coin>'+coins().toLocaleString()+'</span></span>';
AX.dbg=()=>({R,S,C,CMP});Object.assign(AX,{useScene,setMode,layer,banner,toast,hudCoins,coinHTML,disposeScene,get S(){return S},get C(){return C},get R(){return R},get BLOOM(){return BLOOM},perf});


/* ---------- 題目引擎：🔗配合題、🧩拖拉填空、📖閱讀素養、選擇題；答錯一定接「類似題」 ---------- */
const G={uses:0,x2:0,fury:0,shield:0,retry:0};AX.G=G;
function newGame(){G.uses=1+wtier();G.x2=0;G.fury=0;G.shield=0;G.retry=0;G.ok=0;G.n=0;G.combo=0;G.maxc=0;G.lw=null;G.seen=new Set();G.types={}}
AX.newGame=newGame;
const QP={k:null};const RN=()=>G.rng?G.rng():Math.random();const shufR=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(RN()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
AX.seed=function(n){if(n==null){G.rng=null;return}let t=n>>>0;G.rng=function(){t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,1|t);r^=r+Math.imul(r^r>>>7,61|r);return ((r^r>>>14)>>>0)/4294967296};QP.bag={}};
function islList(){const sc=A().scope||'';return GISL().filter(I=>!sc||(I.U&&I.U.key===sc))}
const hasMM=I=>{try{return typeof mmHas==='function'&&mmHas(I)&&!!mmD(I)&&mmD(I).branches.some(b=>mmAns(b).length)}catch(e){return false}};
function pools(){const sc=A().scope||'';if(QP.k===sc)return QP;QP.k=sc;
  let ids=[];try{ids=pkPool(sc||undefined)}catch(e){}if(!ids.length)try{ids=pkPool()}catch(e){}if(!ids.length)ids=xfPool(sc);if(!ids.length&&sc)ids=xfPool('');QP.c=ids;
  QP.r=[];try{if(typeof rlIds==='function')QP.r=rlIds(islList().map(I=>I.id)).filter(id=>{try{const x=getQ(id);return x&&x.psg&&x.o&&x.o.length>=2}catch(e){return false}})}catch(e){}
  QP.m=islList().filter(I=>(I.S&&I.S.match||[]).filter(p=>p&&p[0]&&p[1]).length>=4);
  QP.d=islList().filter(hasMM);QP.bag={};return QP}
AX.pools=pools;
/* 題型比例：配合題、拖拉、閱讀素養為主，選擇題穿插 */
const TW={m:.3,d:.3,r:.25,c:.15},TN={m:'match',d:'drag',r:'read',c:'mc'},TBACK={match:'m',drag:'d',read:'r',mc:'c'};
function pickType(allow){const P=pools();const av=Object.keys(TW).filter(k=>(k==='m'?P.m.length:k==='d'?P.d.length:k==='r'?P.r.length:P.c.length)&&(!allow||allow.includes(TN[k])));if(!av.length)return 'c';
  let s=av.reduce((a,k)=>a+TW[k],0),r=RN()*s;for(const k of av){if(r<TW[k])return k;r-=TW[k]}return av[0]}
function draw(key,list){const P=pools();if(!P.bag[key]||!P.bag[key].length)P.bag[key]=shufR(list.map((_,i)=>i));return list[P.bag[key].pop()]}
const strip=t=>String(t||'').replace(/<[^>]+>/g,'');
function mkMC(id,tag){let x=null;try{x=getQ(id)}catch(e){}if(!x||!x.o||x.o.length<2)return null;let Q;try{Q=prep(x)}catch(e){return null}
  const o={type:x.psg?'read':'mc',qid:id,q:String(Q.q),opts:Q.opts.map(String),ans:String(Q.ans),e:Q.e||'',I:x.I&&x.I.id,tag:tag||(x.psg?'📖 閱讀素養':'')+(x.I&&x.I.U?((x.psg?'・':'')+'第'+x.I.U.unit+'單元 '+(x.I.S&&x.I.S.name||'')):''),raw:{q:x.q,ans:x.o[x.a]}};if(x.psg)o.psg=x.psg;return o}
function mkXF(id){const x=XFM&&XFM[id.slice(3)];if(!x)return null;return {type:'mc',qid:'',q:String(x.q),opts:x.o.map(String),ans:String(x.o[x.a]),e:x.e||'',tag:(x.g?x.g+' 年級':'')+(x.p?'・'+x.p+' 年考題':''),rich:1,raw:{q:x.q,ans:x.o[x.a]},xg:x.g,xc:x.c}}
function mkMatch(I,must){const L=(I.S.match||[]).map((p,i)=>[strip(p[0]),strip(p[1]),i]).filter(p=>p[0]&&p[1]);const pick=[],usedL=new Set(),usedR=new Set();
  const add=p=>{if(pick.length<4&&!usedL.has(p[0])&&!usedR.has(p[1])){pick.push(p);usedL.add(p[0]);usedR.add(p[1])}};(must||[]).forEach(i=>{const p=L.find(z=>z[2]===i);if(p)add(p)});shufR(L).forEach(add);
  if(pick.length<3)return null;return {type:'match',pairs:pick,I:I.id,tag:'🔗 配合題・'+(I.S.name||'')}}
function mkDrag(I,bi){const D=mmD(I);if(!D)return null;const B=D.branches;if(bi==null||!B[bi])bi=Math.floor(RN()*B.length);let b=B[bi];if(!mmAns(b).length){bi=B.findIndex(x=>mmAns(x).length);b=B[bi]}if(!b)return null;
  let lines=mmLines(b).map(l=>strip(l[1])).filter(t=>/\[[^\]]+\]/.test(t));if(lines.length>4){const st=Math.floor(RN()*(lines.length-3));lines=lines.slice(st,st+4)}
  const ans=[];lines.forEach(t=>t.replace(/\[([^\]]+)\]/g,(m,a)=>{ans.push(a);return m}));if(!ans.length)return null;
  const others=[];B.forEach((x,j)=>{if(j!==bi)mmAns(x).forEach(a=>{a=strip(a);if(!ans.includes(a)&&!others.includes(a))others.push(a)})});
  const dis=shufR(others).slice(0,Math.min(3,Math.max(2,6-ans.length)));
  return {type:'drag',lines,ans,bank:shufR(ans.concat(dis)),I:I.id,bi,tag:'🧩 拖拉填空・'+(I.S.name||'')+'「'+strip(b.t)+'」'}}
/* 類似題：同一座島、相似的內容 */
function similar(lw){const P=pools();let x=null;
  if(lw.type==='match'){const I=P.m.find(I=>I.id===lw.I);if(I)x=mkMatch(I,lw.must)}
  else if(lw.type==='drag'){const I=P.d.find(I=>I.id===lw.I);if(I){const n=mmD(I).branches.length;let bi=lw.bi;if(n>1&&Math.random()<.6){do{bi=Math.floor(Math.random()*n)}while(bi===lw.bi)}x=mkDrag(I,bi)}}
  else if(lw.type==='read'&&typeof rlPick==='function'){try{const r=rlPick(islList().map(I=>I.id),G.seen,{psg:lw.psg},null);if(r)x=mkMC(r.id)}catch(e){}}
  else if(lw.raw&&typeof simil==='function'){const src=lw.qid?P.c.filter(id=>lw.I&&id.indexOf(lw.I+'|')===0&&id!==lw.qid&&!G.seen.has(id)):P.c.filter(id=>id.slice(0,3)==='xf:'&&!G.seen.has(id)&&XFM[id.slice(3)]&&XFM[id.slice(3)].g===lw.xg&&XFM[id.slice(3)].c===lw.xc);
    const sc=shuf(src).slice(0,140).map(id=>{let y=null;if(id.slice(0,3)==='xf:'){const z=XFM[id.slice(3)];y=z&&{q:z.q,ans:z.o[z.a]}}else{try{const g=getQ(id);y=g&&g.o&&{q:g.q,ans:g.o[g.a]}}catch(e){}}return [y?simil(lw.raw,y):0,id]}).sort((a,b)=>b[0]-a[0]).slice(0,4).filter(z=>z[0]>0);
    if(sc.length){const id=pick(sc)[1];x=id.slice(0,3)==='xf:'?mkXF(id):mkMC(id)}}
  if(x){x.sim=1;x.tag='🔁 類似題・'+(x.tag||'')}return x}
function qNext(allow){const P=pools();
  if(G.lw&&(!allow||allow.includes(G.lw.type))){const x=similar(G.lw);G.lw=null;if(x){if(x.qid)G.seen.add(x.qid);return x}}
  for(let k=0;k<30;k++){const t=pickType(allow);let x=null;
    if(t==='m')x=mkMatch(draw('m',P.m));else if(t==='d')x=mkDrag(draw('d',P.d));
    else{const L=t==='r'?P.r:P.c;let id=draw(t,L);for(let j=0;j<8&&G.seen&&G.seen.has(id);j++)id=draw(t,L);if(id)x=id.slice(0,3)==='xf:'?mkXF(id):mkMC(id);if(x&&x.qid)G.seen&&G.seen.add(x.qid)}
    if(x)return x}
  return {type:'mc',qid:'',q:'題庫還在載入，先回答這題：水在 100°C 會怎樣？',opts:['沸騰','結冰','消失'],ans:'沸騰',e:''}}
Object.assign(AX,{qNext});

/* ---------- 題目卡 ---------- */
const QCSS=`#axQ .psgx{max-height:30vh;overflow:auto;margin:2px 0 8px;padding:10px 12px;border-radius:10px;background:rgba(255,248,225,.1);border:1px solid rgba(255,215,120,.45);font-size:15px;line-height:1.7;color:#ffefc6}
#axQ .psgx b{color:#ffd86b}#axQ .psgx table{border-collapse:collapse;margin-top:6px;font-size:14px}#axQ .psgx td,#axQ .psgx th{border:1px solid rgba(255,220,150,.4);padding:3px 8px}
#axQ .mt{display:grid;grid-template-columns:1fr 1.35fr;gap:8px 14px}#axQ .mt>div{display:flex;flex-direction:column;gap:7px}
#axQ .mt button{min-height:46px;padding:8px 10px;border-radius:11px;text-align:left;background:rgba(255,255,255,.07);border:1.5px solid rgba(140,210,255,.3)!important;font-weight:800;font-size:clamp(13px,1.9vw,16px);line-height:1.35;touch-action:none;position:relative}
#axQ .mt button.sel{border-color:#00e5ff!important;box-shadow:0 0 14px rgba(0,229,255,.6);background:rgba(0,200,255,.2)}
#axQ .mt button[data-c]{border-color:var(--pc)!important;background:color-mix(in srgb,var(--pc) 22%,transparent)}
#axQ .mt button[data-c]:before{content:attr(data-c);position:absolute;right:-9px;top:-9px;width:22px;height:22px;border-radius:50%;background:var(--pc);color:#04101c;font-size:12px;display:grid;place-items:center;font-weight:900}
#axQ .mt button.ok{border-color:#2bff9a!important;background:rgba(43,255,154,.2)}#axQ .mt button.ng{border-color:#ff4d6d!important;background:rgba(255,60,90,.25);animation:axShake .35s}#axQ .mt button.lk{opacity:.85;pointer-events:none}
#axQ .dl{display:flex;flex-direction:column;gap:8px;margin:2px 0 10px}#axQ .dl div{font-size:clamp(14px,2vw,17px);font-weight:700;line-height:2.1}
#axQ .sl{display:inline-flex;align-items:center;justify-content:center;min-width:88px;min-height:34px;margin:0 3px;padding:0 10px;vertical-align:middle;border-radius:9px;border:2px dashed rgba(120,220,255,.6);background:rgba(0,150,255,.1);color:#fff;font-weight:900;cursor:pointer;line-height:1.3}
#axQ .sl.f{border-style:solid;border-color:#00e5ff;background:rgba(0,200,255,.25)}#axQ .sl.hov{background:rgba(255,220,0,.3);border-color:#ffd23f}#axQ .sl.ok{border-color:#2bff9a;background:rgba(43,255,154,.25)}#axQ .sl.ng{border-color:#ff4d6d;background:rgba(255,60,90,.3)}#axQ .sl.lk{pointer-events:none}
#axQ .bk{display:flex;flex-wrap:wrap;gap:8px;padding:8px;border-radius:12px;background:rgba(0,0,0,.25);min-height:50px}
#axQ .ch{padding:8px 14px;border-radius:10px;font-weight:900;font-size:clamp(14px,2vw,17px);background:linear-gradient(135deg,#2a3f8f,#5a2a9f);border:1.5px solid rgba(180,200,255,.5)!important;touch-action:none;cursor:grab}
#axQ .ch.sel{background:linear-gradient(135deg,#00b4ff,#6a5cff);box-shadow:0 0 14px rgba(0,229,255,.7)}#axQ .ch.used{opacity:.25;pointer-events:none}
.axfl{position:fixed;z-index:99999;pointer-events:none;transform:translate(-50%,-50%) scale(1.08);opacity:.92}
#axQ .cf{margin-left:auto}`;
let QS=null;const PC=['#ffcf3a','#ff6bd6','#2bff9a','#7aa8ff','#ff9a3d','#c79bff'];
function closeQ(force){const q=$('#axQ');if(!q)return;q.classList.remove('on');if(QS){clearInterval(QS.iv);if(force&&QS.res){const r=QS.res;QS=null;r({ok:false,abort:true})}QS=null}}
const TF={mc:1,read:2.4,match:2.1,drag:2.4};
/* 拖曳：手指／滑鼠都可以；也可以「先點、再點」 */
function dragAble(el,onDrop,onTap){let f=null,sx=0,sy=0,mv=false,id=null;
  el.addEventListener('pointerdown',e=>{if(el.disabled)return;e.stopPropagation();sx=e.clientX;sy=e.clientY;mv=false;id=e.pointerId;try{el.setPointerCapture(id)}catch(_){}});
  el.addEventListener('pointermove',e=>{if(id!==e.pointerId)return;if(!mv&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){mv=true;f=el.cloneNode(true);f.classList.add('axfl');f.style.width=el.offsetWidth+'px';document.body.appendChild(f)}
    if(mv&&f){f.style.left=e.clientX+'px';f.style.top=e.clientY+'px';$$('#axQ .hov').forEach(x=>x.classList.remove('hov'));const t=document.elementFromPoint(e.clientX,e.clientY);const d=t&&t.closest('[data-drop]');if(d)d.classList.add('hov')}});
  const up=e=>{if(id!==e.pointerId)return;id=null;$$('#axQ .hov').forEach(x=>x.classList.remove('hov'));if(f){f.remove();f=null}if(mv){const t=document.elementFromPoint(e.clientX,e.clientY);const d=t&&t.closest('[data-drop]');if(d)onDrop(d)}else onTap()};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',()=>{id=null;if(f){f.remove();f=null}})}
function ask(o){o=o||{};if(!$('#axQcss')){const s=document.createElement('style');s.id='axQcss';s.textContent=QCSS;document.head.appendChild(s)}
 return new Promise(res=>{const q=$('#axQ');const x=o.q||qNext(o.types);AX.cur=x;const h=hero();const K=['#ff4d6d','#3da5ff','#ffcf3a','#2bff9a'],LT='ABCD';const ty=x.type;
  let time=Math.round((o.time||20)*(TF[ty]||1)),left=time,done=false,retried=false,sel=-1;const gone=new Set();const t0=performance.now();
  const free=o.free&&(ty==='mc'||ty==='read');
  let body='';
  if(ty==='mc'||ty==='read'){const P=x.psg;if(P)body+='<div class="psgx"><b>📖 '+E(P.t||'閱讀素養')+'</b><br>'+E(P.p).replace(/\n/g,'<br>')+(P.tbl?'<table>'+P.tbl.map((r,i)=>'<tr>'+r.map(c=>(i?'<td>':'<th>')+E(c)+(i?'</td>':'</th>')).join('')+'</tr>').join('')+'</table>':'')+'</div>';
    body+='<div class="qtext">'+FMT(x.q,x.rich)+'</div><div class="op">'+x.opts.map((t,i)=>'<button type="button" data-i="'+i+'" style="--k:'+K[i%4]+'"><em>'+(/^[○✕]/.test(t)?t[0]:LT[i])+'</em><span>'+FMT(/^[○✕] /.test(t)?t.slice(2):t,x.rich)+'</span></button>').join('')+'</div>'}
  else if(ty==='match'){x.R=x.R||shufR(x.pairs.map((_,i)=>i));body+='<div class="qtext" style="font-size:17px">🔗 把左邊和右邊<b style="color:#ffd86b">配成一對</b>（拖過去，或先點左邊再點右邊）</div><div class="mt"><div>'+x.pairs.map((p,i)=>'<button type="button" data-l="'+i+'">'+E(p[0])+'</button>').join('')+'</div><div>'+x.R.map(j=>'<button type="button" data-r="'+j+'" data-drop="1">'+E(x.pairs[j][1])+'</button>').join('')+'</div></div>'}
  else if(ty==='drag'){let k=0;body+='<div class="qtext" style="font-size:17px">🧩 把詞語<b style="color:#ffd86b">拖進空格</b>（或先點詞語、再點空格）<small style="color:#9fd8ff;font-weight:700">・用「、」隔開的空格順序可以對調</small></div><div class="dl">'+x.lines.map(t=>'<div>'+E(t).replace(/\[([^\]]+)\]/g,()=>'<span class="sl" data-k="'+(k++)+'" data-drop="1">　</span>')+'</div>').join('')+'</div><div class="bk">'+x.bank.map((w,i)=>'<button type="button" class="ch" data-w="'+i+'">'+E(w)+'</button>').join('')+'</div>'}
  q.innerHTML='<div class="qh"><b>'+(o.title?E(o.title):'答題')+'</b><span>'+E(x.tag||'')+'</span><div class="tb"><i></i></div><span class="tl" style="min-width:34px;text-align:right;font-weight:900;color:#fff">'+time+'</span></div>'+body
   +'<div class="qf"><button type="button" class="sk"'+(G.uses>0&&!o.noSkill?'':' disabled')+' title="'+E(h.skd)+'">'+h.ski+' '+E(h.skn)+' ×<span>'+G.uses+'</span></button><span style="font-size:13px;color:#9fb8d8">'+(free?'⏳ 時間到才公布，可以改選':'')+(G.combo>=2?' 🔥 連擊 ×'+G.combo:'')+'</span>'+(ty==='match'||ty==='drag'?'<button type="button" class="btn green cf" disabled>✔ 確認</button>':'')+'</div>';
  QS={res,iv:0};q.classList.add('on');q.scrollTop=0;snd('c');
  const bar=$('.tb i',q),tb=$('.tb',q),tl=$('.tl',q),cf=$('.cf',q);
  /* ===== 配合題 ===== */
  const link={},lock=new Set();let selL=-1;
  const paint=()=>{const used={};let c=0;Object.keys(link).forEach(l=>{used[link[l]]=PC[c%PC.length]+'|'+(++c)});
    $$('[data-l]',q).forEach(b=>{const l=+b.dataset.l;b.classList.toggle('sel',l===selL);if(link[l]!=null){const u=used[link[l]].split('|');b.style.setProperty('--pc',u[0]);b.dataset.c=u[1]}else{b.removeAttribute('data-c')}});
    $$('[data-r]',q).forEach(b=>{const r=+b.dataset.r;const u=used[r];if(u){const z=u.split('|');b.style.setProperty('--pc',z[0]);b.dataset.c=z[1]}else b.removeAttribute('data-c')});
    if(cf)cf.disabled=Object.keys(link).length<x.pairs.length};
  const setLink=(l,r)=>{if(lock.has(l))return;Object.keys(link).forEach(k=>{if(link[k]===r&&!lock.has(+k))delete link[k]});link[l]=r;selL=-1;snd('c');paint()};
  if(ty==='match'){$$('[data-l]',q).forEach(b=>{const l=+b.dataset.l;dragAble(b,d=>{if(d.dataset.r!=null)setLink(l,+d.dataset.r)},()=>{if(done||lock.has(l))return;if(link[l]!=null&&selL!==l){delete link[l];selL=l}else selL=selL===l?-1:l;paint()})});
    $$('[data-r]',q).forEach(b=>b.onclick=()=>{if(done)return;if(selL>=0)setLink(selL,+b.dataset.r)})}
  /* ===== 拖拉填空 ===== */
  const slot={};let selW=-1;
  const paintD=()=>{$$('.sl',q).forEach(s=>{const k=+s.dataset.k;const w=slot[k];s.textContent=w!=null?x.bank[w]:'　';s.classList.toggle('f',w!=null)});const used=new Set(Object.values(slot));$$('.ch',q).forEach(c=>{const w=+c.dataset.w;c.classList.toggle('used',used.has(w));c.classList.toggle('sel',w===selW)});if(cf)cf.disabled=Object.keys(slot).length<x.ans.length};
  const put=(k,w)=>{if(lock.has(k))return;Object.keys(slot).forEach(z=>{if(slot[z]===w&&!lock.has(+z))delete slot[z]});slot[k]=w;selW=-1;snd('c');paintD()};
  if(ty==='drag'){$$('.ch',q).forEach(c=>{const w=+c.dataset.w;dragAble(c,d=>{if(d.dataset.k!=null)put(+d.dataset.k,w)},()=>{if(done)return;selW=selW===w?-1:w;paintD()})});
    $$('.sl',q).forEach(s=>s.onclick=()=>{if(done)return;const k=+s.dataset.k;if(lock.has(k))return;if(selW>=0)put(k,selW);else if(slot[k]!=null){delete slot[k];paintD()}})}
  /* ===== 判定 ===== */
  const dOK=()=>{const vals=x.ans.map((a,k)=>slot[k]!=null?x.bank[slot[k]]:null);const grp=window.mmGrp?mmGrp(x.lines):x.ans.map((_,i)=>i);return window.mmMatch?mmMatch(vals,x.ans,grp):vals.map((v,k)=>v===x.ans[k])};
  const judge=()=>{if(ty==='match')return x.pairs.every((p,i)=>link[i]===i);if(ty==='drag')return dOK().every(Boolean);return sel>=0&&x.opts[sel]===x.ans};
  const finish=(i,timeout)=>{if(done)return;if(ty==='mc'||ty==='read')sel=i;const ok=!timeout||free?judge():false;
    const okNow=ty==='mc'||ty==='read'?(i>=0&&x.opts[i]===x.ans):judge();
    if(!okNow&&G.retry&&!retried&&!timeout&&!free){retried=true;G.retry=0;toast('🌀 幻影分身！再試一次（對的會鎖住）','#ff3df0');
      if(ty==='mc'||ty==='read'){gone.add(i);$$('.op button',q)[i].classList.add('ng','gone')}
      else if(ty==='match'){x.pairs.forEach((p,l)=>{const b=$('[data-l="'+l+'"]',q);if(link[l]===l){lock.add(l);b.classList.add('ok','lk');$('[data-r="'+l+'"]',q).classList.add('ok','lk')}else{delete link[l]}});paint()}
      else{const oa=dOK();x.ans.forEach((a,k)=>{const s=$('.sl[data-k="'+k+'"]',q);if(oa[k]){lock.add(k);s.classList.add('ok','lk')}else delete slot[k]});paintD()}return}
    done=true;clearInterval(QS.iv);const fin=timeout&&!free?false:okNow;
    if(ty==='mc'||ty==='read'){$$('.op button',q).forEach((b,j)=>{b.disabled=true;if(x.opts[j]===x.ans)b.classList.add('ok');else if(j===i)b.classList.add('ng')})}
    else if(ty==='match'){x.pairs.forEach((p,l)=>{const b=$('[data-l="'+l+'"]',q);b.disabled=true;b.classList.add(link[l]===l?'ok':'ng')});$$('[data-r]',q).forEach(b=>b.disabled=true)}
    else{const oa=dOK();x.ans.forEach((a,k)=>{const s=$('.sl[data-k="'+k+'"]',q);s.classList.add(oa[k]?'ok':'ng')});$$('.ch',q).forEach(c=>c.disabled=true)}
    if(cf)cf.remove();
    let mult=1,shield=false;G.n++;G.types[ty]=(G.types[ty]||0)+1;
    try{AX.fever(fin?G.combo+1:0)}catch(e){}try{AX.axGain(fin,fin?G.combo+1:0)}catch(e){}
    if(fin){G.ok++;G.combo++;G.maxc=Math.max(G.maxc,G.combo);if(G.x2){mult*=2;G.x2=0}if(G.fury>0){mult*=1.5;G.fury--}if(x.sim)toast('👍 類似題答對了，觀念抓到了！','#2bff9a');snd(G.combo>=3?'r':'c')}
    else{G.combo=0;if(G.shield){G.shield=0;shield=true;toast('🛡️ 能量護盾抵擋了懲罰！','#39ff88')}
      G.lw={type:ty,I:x.I,qid:x.qid,raw:x.raw,psg:x.psg,bi:x.bi,xg:x.xg,xc:x.xc,must:ty==='match'?x.pairs.map((p,l)=>link[l]===l?-1:p[2]).filter(v=>v>=0):null}}
    if(ty==='mc'||ty==='read')xpFor(fin,x.qid);else xpFor(fin,'');
    const out={ok:fin,mult,shield,qid:x.qid,pick:i,timeout:!!timeout,ms:performance.now()-t0,q:x,type:ty};AX.lastAns=out;try{AX.pass&&AX.pass.onAnswer(out)}catch(e){}
    if(o.onDone)o.onDone(out);
    if(fin){setTimeout(()=>{closeQ();res(out)},o.fast?380:750)}
    else{let ca='';if(ty==='match')ca=x.pairs.map(p=>'<div>• '+E(p[0])+' ↔ <b>'+E(p[1])+'</b></div>').join('');else if(ty==='drag')ca=x.lines.map(t=>'<div>'+E(t).replace(/\[([^\]]+)\]/g,(m,a)=>'<b>'+E(a)+'</b>')+'</div>').join('');else ca='<b>'+FMT(x.ans,x.rich)+'</b>'+(x.e?'<div style="margin-top:4px;color:#d9e6ff">'+E(x.e)+'</div>':'');
      const ex=document.createElement('div');ex.className='ex';ex.innerHTML=(timeout?'⏰ 時間到！':'❌ 答錯了！')+' 正確答案：'+ca+'<div style="margin-top:6px;color:#ffd86b;font-size:13px">🔁 下一題會出<b>類似題</b>，看清楚再挑戰！</div>';q.insertBefore(ex,$('.qf',q));
      const go=document.createElement('button');go.className='btn';go.type='button';go.textContent='看懂了 ▶';$('.qf',q).appendChild(go);let fired=false;const nx=()=>{if(fired)return;fired=true;closeQ();res(out)};go.onclick=nx;setTimeout(nx,o.exMs||(ty==='mc'?(x.e?7000:3800):9000));ex.scrollIntoView&&ex.scrollIntoView({block:'nearest'})}};
  if(ty==='mc'||ty==='read')$$('.op button',q).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(done||gone.has(i))return;if(free){sel=i;$$('.op button',q).forEach(z=>z.classList.toggle('sel',z===b));if(o.onPick)o.onPick(i);snd('c');/* 選好答案後最多再等 10 秒就公布 */if(left>10){left=10;time=Math.max(time,10)}}else finish(i)});
  if(cf)cf.onclick=()=>finish(-1,false);
  const skb=$('.sk',q);skb.onclick=()=>{if(G.uses<=0||done)return;G.uses--;$('span',skb).textContent=G.uses;if(G.uses<=0)skb.disabled=true;snd('r');
    if(h.sk==='x2'){G.x2=1;toast('⚡ 雷霆一擊準備！答對 ×2','#00e5ff')}
    else if(h.sk==='time'){left+=10;time+=10;toast('❄️ 冰封時間 +10 秒','#6fd6ff')}
    else if(h.sk==='fury'){G.fury=3;toast('🔥 烈焰狂暴！接下來 3 題 ×1.5','#ffb21a')}
    else if(h.sk==='elim'){if(ty==='mc'||ty==='read'){const w=x.opts.map((t,j)=>j).filter(j=>x.opts[j]!==x.ans&&!gone.has(j));if(w.length>1||(w.length===1&&x.opts.length>2)){const j=pick(w);gone.add(j);$$('.op button',q)[j].classList.add('gone');if(sel===j)sel=-1}}
      else if(ty==='match'){const l=x.pairs.map((_,i)=>i).find(i=>!lock.has(i)&&link[i]!==i);if(l!=null){Object.keys(link).forEach(k=>{if(link[k]===l)delete link[k]});link[l]=l;lock.add(l);$('[data-l="'+l+'"]',q).classList.add('ok','lk');$('[data-r="'+l+'"]',q).classList.add('ok','lk');paint()}}
      else{const k=x.ans.findIndex((a,k)=>!lock.has(k)&&!(slot[k]!=null&&x.bank[slot[k]]===a));if(k>=0){const w=x.bank.findIndex((b,i)=>b===x.ans[k]&&!Object.keys(slot).some(z=>+z!==k&&slot[z]===i&&lock.has(+z)));Object.keys(slot).forEach(z=>{if(slot[z]===w)delete slot[z]});slot[k]=w;lock.add(k);$('.sl[data-k="'+k+'"]',q).classList.add('ok','lk');paintD()}}
      toast('🔭 星之洞察：幫你解開一格','#ffd54f')}
    else if(h.sk==='shield'){G.shield=1;toast('🛡️ 能量護盾啟動！','#39ff88')}
    else if(h.sk==='retry'){G.retry=1;toast('🌀 幻影分身：答錯可以再試一次','#ff3df0')}
    if(o.onSkill)o.onSkill(h.sk)};
  let pz=0,lt=performance.now();QS.iv=setInterval(()=>{if(done)return;const nw=performance.now(),dt=(nw-lt)/1000;lt=nw;if(o.paused&&o.paused())return;left-=Math.min(dt,1);bar.style.transform='scaleX('+clamp(left/time,0,1)+')';tl.textContent=Math.max(0,Math.ceil(left));tb.classList.toggle('low',left<=5);
    if(o.tick)o.tick(left);if(left<=0){if(free)finish(sel,true);else finish(-1,true)}},100)})}
/* 測試用：自動作答（只有老師的測試腳本會用到） */
AX.debugSolve=function(right){const x=AX.cur,q=$('#axQ.on');if(!x||!q)return false;right=right!==false;
  if(x.type==='mc'||x.type==='read'){const i=x.opts.indexOf(x.ans);const b=$$('.op button',q)[right?i:(i+1)%x.opts.length];if(b&&!b.disabled)b.click();return true}
  if(x.type==='match'){x.pairs.forEach((p,l)=>{const r=right?l:(l+1)%x.pairs.length;$('[data-l="'+l+'"]',q).dispatchEvent(new PointerEvent('pointerdown',{pointerId:9,bubbles:true}));$('[data-l="'+l+'"]',q).dispatchEvent(new PointerEvent('pointerup',{pointerId:9,bubbles:true}));const rb=$('[data-r="'+r+'"]',q);rb&&rb.click()})}
  if(x.type==='drag'){const used=new Set();x.ans.forEach((a,k)=>{const want=right?a:(x.bank.find(z=>!x.ans.includes(z))||a);const w=x.bank.findIndex((b,i)=>b===want&&!used.has(i));used.add(w);const c=$('.ch[data-w="'+w+'"]',q);if(!c)return;c.dispatchEvent(new PointerEvent('pointerdown',{pointerId:9,bubbles:true}));c.dispatchEvent(new PointerEvent('pointerup',{pointerId:9,bubbles:true}));$('.sl[data-k="'+k+'"]',q).click()})}
  const cf=$('.cf',q);if(cf&&!cf.disabled)cf.click();return true};
Object.assign(AX,{ask,closeQ});

/* 🔥 連擊狂熱：連對 3 題以上畫面邊緣燃燒＋大字＋震動；5 題以上金色 FEVER；答錯紅光 */
(function(){const css='#axFv{position:absolute;inset:0;z-index:30;pointer-events:none;overflow:hidden}'
 +'#axFv .ed{position:absolute;inset:0;box-shadow:inset 0 0 0 0 transparent;transition:box-shadow .4s}#axFv.f1 .ed{box-shadow:inset 0 0 60px 10px rgba(255,120,40,.65)}#axFv.f2 .ed{box-shadow:inset 0 0 90px 18px rgba(255,210,60,.8);animation:fvE 0.6s infinite alternate}#axFv.bad .ed{box-shadow:inset 0 0 110px 24px rgba(255,40,70,.75)}'
 +'@keyframes fvE{to{box-shadow:inset 0 0 120px 26px rgba(255,90,200,.8)}}'
 +'#axFv .sp{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%) scale(.3) rotate(-8deg);font-size:clamp(34px,7vw,72px);font-weight:900;font-style:italic;white-space:nowrap;color:#fff;-webkit-text-stroke:2px #000;text-shadow:0 0 24px var(--fc),0 6px 0 #000;opacity:0}'
 +'#axFv .sp.go{animation:fvS 1.1s cubic-bezier(.2,1.6,.4,1) forwards}@keyframes fvS{0%{opacity:0;transform:translate(-50%,-50%) scale(.3) rotate(-8deg)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.15) rotate(-4deg)}70%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(-4deg)}100%{opacity:0;transform:translate(-50%,-80%) scale(1.1) rotate(-4deg)}}'
 +'#ax.shk{animation:fvK .35s}@keyframes fvK{20%{transform:translate(-6px,3px)}40%{transform:translate(5px,-4px)}60%{transform:translate(-4px,2px)}80%{transform:translate(3px,-1px)}}'
 +'#axQ .tb.low{animation:fvT .5s infinite}@keyframes fvT{50%{filter:drop-shadow(0 0 8px #ff3d5a)}}';
 let el=null,tm=0;const ensure=()=>{const r=document.getElementById('ax');if(!r)return null;if(!document.getElementById('axFvCss')){const st=document.createElement('style');st.id='axFvCss';st.textContent=css;document.head.appendChild(st)}
   if(!el||!el.isConnected){el=document.createElement('div');el.id='axFv';el.innerHTML='<div class="ed"></div><div class="sp"></div>';r.appendChild(el)}return el};
 const shake=()=>{const r=document.getElementById('ax');if(!r)return;r.classList.remove('shk');void r.offsetWidth;r.classList.add('shk')};
 AX.fever=function(c){const e=ensure();if(!e)return;clearTimeout(tm);const sp=e.querySelector('.sp');
   if(c<=0){e.className='bad';shake();tm=setTimeout(()=>{e.className=''},700);return}
   e.className=c>=5?'f2':c>=3?'f1':'';
   if(c>=3){const t=c>=10?'🌈 無敵 ×'+c+'！':c>=7?'⚡ 超神 ×'+c+'！':c>=5?'🔥 FEVER ×'+c+'！':'🔥 連擊 ×'+c;sp.style.setProperty('--fc',c>=5?'#ffcc33':'#ff7a2a');sp.textContent=t;sp.classList.remove('go');void sp.offsetWidth;sp.classList.add('go');if(c>=5)shake();try{snd(c>=5?'l':'up')}catch(_){}}
   tm=setTimeout(()=>{if(e.className!=='f2')e.className=e.className},100)};
 /* 離開競技場就清掉 */
 setInterval(()=>{const r=document.getElementById('ax');if(el&&(!r||r.hidden))el.className=''},1500)})();

/* ⬆️ 競技場等級（Lv.1～50）＋答對也給少量人物經驗（每天最多 15） */
(function(){const MAXL=50,XPD=15;const need=l=>80+l*20;
  const lvOf=x=>{let l=1;x=x||0;while(l<MAXL&&x>=need(l)){x-=need(l);l++}return {l,cur:x,nx:l>=MAXL?0:need(l)}};AX.axLv=()=>lvOf(A().axp||0);
  const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
  AX.axGain=function(ok,combo){const a=A();const l0=lvOf(a.axp).l;const g=ok?10+Math.min(10,(combo||0)*2):2;a.axp=(a.axp||0)+g;
    gsave();const L=lvOf(a.axp);if(L.l>l0)try{localStorage.setItem('chLv',L.l);window.chStatNow&&chStatNow()}catch(e){}try{const c=document.getElementById('axLvC');if(c)c.outerHTML=AX.axLvHTML()}catch(e){}
    try{const p=document.getElementById('axLvP');if(p){p.textContent='+'+g+' 競技場經驗'+(ok&&((A().xd||{}).n||0)<80?'・人物經驗 +1':'');p.classList.remove('go');void p.offsetWidth;p.classList.add('go')}else{popXP(g);const p2=document.getElementById('axLvP');if(p2&&ok&&((A().xd||{}).n||0)<80)p2.textContent+='・人物經驗 +1'}}catch(e){}
    if(L.l>l0){addCoin(0);setTimeout(()=>levelUp(L.l),(combo||0)>=3?1150:150)}};
  function popXP(g){const r=document.getElementById('ax');if(!r)return;const d=document.createElement('div');d.id='axLvP';d.className='go';d.textContent='+'+g+' 競技場經驗';r.appendChild(d)}
  function levelUp(l){const rw=30+l*10+(l%10===0?300:0);addCoin(rw);gsave();try{AX.hudCoins()}catch(e){}
    const r=document.getElementById('ax');if(!r)return;const d=document.createElement('div');d.className='axLU';d.innerHTML='<div class="r"></div><b>⬆️ 競技場 Lv.'+l+'！</b><small>獎勵 ◆'+rw+(l%10===0?'・🎉 每 10 級大獎！':'')+'</small>';r.appendChild(d);
    for(let i=0;i<26;i++){const c=document.createElement('i');c.className='axCf';c.style.left=(Math.random()*100)+'%';c.style.background=['#ffcc33','#ff4d8d','#2bff9a','#3da5ff','#c77dff'][i%5];c.style.animationDelay=(Math.random()*.4)+'s';c.style.setProperty('--dx',(Math.random()*200-100)+'px');d.appendChild(c)}
    try{snd('l')}catch(e){}setTimeout(()=>d.remove(),2600)}
  AX.axLvHTML=()=>{const L=AX.axLv();const pc=L.nx?Math.round(L.cur/L.nx*100):100;return '<div class="glass" id="axLvC" title="競技場等級：答對題目就會升級，每升一級送晶幣" style="padding:5px 12px;min-width:120px"><b style="color:#9fe8ff">⚔️ 競技場 Lv.'+L.l+'</b><div style="height:7px;border-radius:5px;background:rgba(0,0,0,.45);margin-top:3px;overflow:hidden"><i style="display:block;height:100%;width:'+pc+'%;background:linear-gradient(90deg,#3da5ff,#2bff9a)"></i></div><small style="font-size:11px;color:#bcd2ee">'+(L.nx?L.cur+' / '+L.nx:'MAX')+'</small></div>'};
  const st=document.createElement('style');st.textContent='#axLvP{position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:31;pointer-events:none;font-weight:900;font-size:20px;color:#9fe8ff;text-shadow:0 0 10px #3da5ff,0 2px 0 #000;opacity:0}#axLvP.go{animation:axLvA 1.2s ease-out}@keyframes axLvA{0%{opacity:0;transform:translate(-50%,10px)}20%{opacity:1}100%{opacity:0;transform:translate(-50%,-40px)}}'
   +'.axLU{position:absolute;inset:0;z-index:32;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}.axLU b{font-size:clamp(36px,7vw,72px);font-weight:900;font-style:italic;color:#fff;-webkit-text-stroke:2px #000;text-shadow:0 0 30px #2bff9a,0 6px 0 #000;animation:axLuB 2.6s cubic-bezier(.2,1.6,.4,1) forwards}.axLU small{font-size:20px;font-weight:900;color:#ffe066;text-shadow:0 2px 0 #000;animation:axLuB 2.6s .1s cubic-bezier(.2,1.6,.4,1) both}'
   +'.axLU .r{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;border:6px solid #2bff9a;box-shadow:0 0 30px #2bff9a;animation:axLuR 1s ease-out forwards}@keyframes axLuR{to{transform:scale(18);opacity:0}}'
   +'@keyframes axLuB{0%{transform:scale(.2);opacity:0}15%{transform:scale(1.15);opacity:1}25%{transform:scale(1)}85%{opacity:1}100%{opacity:0;transform:translateY(-30px)}}'
   +'.axCf{position:absolute;top:-10px;width:10px;height:16px;border-radius:2px;animation:axCfA 2.2s linear forwards}@keyframes axCfA{to{transform:translate(var(--dx),110vh) rotate(720deg)}}';document.head.appendChild(st)})();
/* ================= 🎮 答對後的「自由操作時間」（約 15 秒）：搖桿／方向鍵移動＋動作鍵 ================= */
const ACT={on:false};AX.ACT=ACT;
const ACSS='#axAct.ov{position:absolute;inset:0;z-index:18;pointer-events:none}'
 +'#axAct.ov .tb{position:absolute;left:50%;top:clamp(74px,11vh,110px);transform:translateX(-50%);width:min(540px,calc(100% - 130px));text-align:center;pointer-events:none;padding:8px 14px 10px;border-radius:16px;background:rgba(6,10,28,.78);border:1px solid rgba(255,255,255,.18);box-shadow:0 6px 24px rgba(0,0,0,.45)}'
 +'#axAct.ov .tb>b{display:block;font-size:clamp(18px,3.2vw,26px);font-weight:900;font-style:italic;color:#fff;text-shadow:0 0 14px var(--ac),0 2px 0 #000}'
 +'#axAct.ov .tb small b{font-weight:900}#axAct.ov .tb small{display:block;text-wrap:balance;font-size:13px;color:#dff4ff;text-shadow:0 1px 3px #000;margin-top:2px}'
 +'#axAct.ov .bar{height:10px;margin-top:6px;border-radius:6px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.35);overflow:hidden}'
 +'#axAct.ov .bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,var(--ac),#fff);box-shadow:0 0 10px var(--ac)}'
 +'#axAct.ov .asc{display:flex;justify-content:center;align-items:center;gap:8px;margin-top:8px;flex-wrap:nowrap;white-space:nowrap;pointer-events:none}#axAct.ov .asc:empty{display:none}#axAct.ov .asc .ch{display:inline-flex;align-items:center;gap:4px;padding:3px 12px;border-radius:99px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);font-weight:900;font-size:16px;line-height:1.3;color:#ffe9a8;text-shadow:0 1px 2px #000}#axAct.ov .asc .ch b{color:#fff;font-size:18px}'
 +'#axAct.ov .jy{position:absolute;left:22px;bottom:22px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.08),rgba(255,255,255,.16));border:2px solid rgba(255,255,255,.4);pointer-events:auto;touch-action:none}'
 +'#axAct.ov .jy i{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,var(--ac));box-shadow:0 0 18px var(--ac)}'
 +'#axAct.ov .ab{position:absolute;right:26px;bottom:34px;width:112px;height:112px;border-radius:50%;font-size:20px;font-weight:900;color:#fff;background:radial-gradient(circle at 35% 30%,#ffb35c,#ff3d5a);border:3px solid #fff;box-shadow:0 0 22px #ff3d5a;pointer-events:auto;touch-action:none;line-height:1.15}'
 +'#axAct.ov .ab:active,#axAct.ov .ab.dn{transform:scale(.92)}'
 +'#axAct.ov .askp{position:absolute;right:16px;top:66px;padding:8px 14px;border-radius:12px;font-weight:900;font-size:14px;color:#cfe3ff;background:rgba(10,16,36,.75);border:1px solid rgba(255,255,255,.3);pointer-events:auto}'
 +'#axAct.ov .kb{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);font-size:12px;color:#9fb8d8;text-shadow:0 1px 2px #000;pointer-events:none}'
 +'#ax.acting #axL>*:not(.x):not(.hud):not(#wT):not(#wP){opacity:.12!important;transition:opacity .3s}'
 +'@media (max-width:700px){#axAct.ov .tb{padding:6px 10px 8px}#axAct.ov .tb>b{font-size:18px}#axAct.ov .tb small{font-size:11.5px}#axAct.ov .asc .ch{font-size:13px;padding:2px 8px}#axAct.ov .asc .ch b{font-size:15px}#axAct.ov .jy{width:120px;height:120px}#axAct.ov .ab{width:92px;height:92px;font-size:17px}}';
/* o:{sec,title,hint,btn,col,alive(),start(inp),tick(dt,inp,left),end(skipped),score()} → Promise */
function act(o){return new Promise(done=>{
  if(!$('#axActCss')){const s=document.createElement('style');s.id='axActCss';s.textContent=ACSS;document.head.appendChild(s)}
  const root=$('#ax');if(!root||root.hidden||(o.alive&&!o.alive())){done({skipped:true});return}
  const sec=o.sec||15,col=o.col||'#2bff9a';const L=document.createElement('div');L.id='axAct';L.className='ov';L.style.setProperty('--ac',col);
  L.innerHTML='<div class="tb"><b>'+E(o.title||'🎮 自由行動！')+'</b><small>'+(o.hint||'')+'</small><div class="bar"><i></i></div><div class="asc"></div></div>'
   +'<div class="jy"><i></i></div>'+(o.btn?'<button type="button" class="ab">'+o.btn+'</button>':'')+'<button type="button" class="askp">⏭ 跳過・下一題</button>'
   +'<div class="kb">電腦：方向鍵／WASD 移動'+(o.btn?'・空白鍵 '+E(o.btn.replace(/<[^>]*>/g,'')):'')+'</div>';
  root.appendChild(L);root.classList.add('acting');
  const inp={x:0,y:0,act:false,hold:false,kx:0,ky:0,jx:0,jy:0};ACT.on=true;ACT.inp=inp;
  /* 搖桿 */
  const jy=$('.jy',L),kn=$('i',jy);let jid=null;
  const jmove=e=>{const r=jy.getBoundingClientRect(),R=r.width/2;let dx=e.clientX-r.left-R,dy=e.clientY-r.top-R;const l=Math.hypot(dx,dy);if(l>R){dx*=R/l;dy*=R/l}kn.style.transform='translate('+dx+'px,'+dy+'px)';inp.jx=dx/R;inp.jy=-dy/R};
  jy.addEventListener('pointerdown',e=>{jid=e.pointerId;try{jy.setPointerCapture(jid)}catch(_){}jmove(e);e.preventDefault()});
  jy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
  const jup=e=>{if(e.pointerId!==jid)return;jid=null;inp.jx=inp.jy=0;kn.style.transform=''};jy.addEventListener('pointerup',jup);jy.addEventListener('pointercancel',jup);
  const ab=$('.ab',L);if(ab){ab.addEventListener('pointerdown',e=>{e.preventDefault();inp.act=true;inp.hold=true;ab.classList.add('dn')});const au=()=>{inp.hold=false;ab.classList.remove('dn')};ab.addEventListener('pointerup',au);ab.addEventListener('pointerleave',au);ab.addEventListener('pointercancel',au)}
  /* 鍵盤 */
  const K={};const kset=()=>{inp.kx=(K.r?1:0)-(K.l?1:0);inp.ky=(K.u?1:0)-(K.d?1:0)};
  const map=c=>({ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'})[c];
  const kd=e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const m=map(e.code);if(m){K[m]=1;kset();e.preventDefault();e.stopPropagation()}else if(e.code==='Space'||e.code==='KeyJ'||e.code==='Enter'){if(!inp.hold)inp.act=true;inp.hold=true;e.preventDefault();e.stopPropagation()}};
  const ku=e=>{const m=map(e.code);if(m){K[m]=0;kset()}else if(e.code==='Space'||e.code==='KeyJ'||e.code==='Enter')inp.hold=false};
  document.addEventListener('keydown',kd,true);document.addEventListener('keyup',ku,true);
  let fin=false,skipped=false;const bar=$('.bar i',L),scE=$('.asc',L);
  const stop=sk=>{if(fin)return;fin=true;skipped=!!sk;ACT.on=false;ACT.stop=null;document.removeEventListener('keydown',kd,true);document.removeEventListener('keyup',ku,true);L.remove();root.classList.remove('acting');try{o.end&&o.end(skipped)}catch(e){console.warn(e)}done({skipped})};
  ACT.stop=stop;$('.askp',L).onclick=()=>stop(true);
  try{o.start&&o.start(inp)}catch(e){console.warn(e)}
  banner(o.title||'自由行動！',(o.sec||15)+' 秒',col,1100);snd('up');
  let left=sec,lt=performance.now();const t0=lt;
  const f=now=>{if(fin)return;const dt=Math.min(.05,(now-lt)/1000);lt=now;
    if(o.alive&&!o.alive()){stop(true);return}if($('#ax').hidden){stop(true);return}
    left=sec-(now-t0)/1000;inp.x=clamp(inp.jx+inp.kx,-1,1);inp.y=clamp(inp.jy+inp.ky,-1,1);const l=Math.hypot(inp.x,inp.y);if(l>1){inp.x/=l;inp.y/=l}
    try{o.tick&&o.tick(dt,inp,left)}catch(e){console.warn(e)}inp.act=false;
    bar.style.width=Math.max(0,left/sec*100)+'%';if(o.score){const h=o.score();if(h!==scE.__h){scE.__h=h;scE.innerHTML=h.split('　').filter(x=>x.trim()).map(x=>'<span class="ch">'+x+'</span>').join('')}}
    if(left<=0){stop(false);return}requestAnimationFrame(f)};
  requestAnimationFrame(f);
  /* 保險：就算畫面卡住或切到背景，時間到也一定會結束，不會卡在操作時間 */
  const safe=setInterval(()=>{if(fin){clearInterval(safe);return}if(performance.now()-t0>(sec+2)*1000){clearInterval(safe);stop(false)}},1000)})}
AX.act=act;

/* 🕹 常駐搖桿（整場遊戲都能用）：AX.joy(layer,{col}) → {x,y,destroy}；y 往上是正 */
AX.joy=function(L,o){o=o||{};if(!$('#axJoyCss')){const st=document.createElement('style');st.id='axJoyCss';st.textContent='.axJoy{position:absolute;left:22px;bottom:22px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.08),rgba(255,255,255,.18));border:2px solid rgba(255,255,255,.45);pointer-events:auto;touch-action:none;z-index:6;box-shadow:0 0 18px rgba(0,0,0,.35)}.axJoy i{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,var(--jc));box-shadow:0 0 16px var(--jc);transition:transform .06s}.axJoy.dn{border-color:#fff}#ax.acting .axJoy{display:none}@media (max-width:700px){.axJoy{width:116px;height:116px}}';document.head.appendChild(st)}
  const J={x:0,y:0};const el=document.createElement('div');el.className='axJoy';el.style.setProperty('--jc',o.col||'#00e5ff');el.innerHTML='<i></i>';L.appendChild(el);const kn=el.firstChild;let id=null;
  const mv=e=>{const r=el.getBoundingClientRect(),R=r.width/2;let dx=e.clientX-r.left-R,dy=e.clientY-r.top-R;const l=Math.hypot(dx,dy);if(l>R){dx*=R/l;dy*=R/l}kn.style.transform='translate('+dx+'px,'+dy+'px)';const m=Math.hypot(dx,dy)/R;const dz=m<.12?0:1;J.x=dx/R*dz;J.y=-dy/R*dz};
  el.addEventListener('pointerdown',e=>{id=e.pointerId;try{el.setPointerCapture(id)}catch(_){}el.classList.add('dn');mv(e);e.preventDefault();e.stopPropagation()});el.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
  const up=e=>{if(e.pointerId!==id)return;id=null;J.x=J.y=0;kn.style.transform='';el.classList.remove('dn')};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  J.el=el;J.destroy=()=>{el.remove();J.x=J.y=0};return J};

/* ---------- 3D 英雄（全部用基本形狀組成的原創角色）---------- */
function mkWeapon(h,tier,gm,am,dm){const W=new T.Group();const big=1+tier*0.15;
  if(h.wpn==='sword'){const hd=M(new T.CylinderGeometry(.035,.035,.26,8),dm);W.add(hd);const gd=M(new T.BoxGeometry(.3+tier*.08,.06,.09),am);gd.position.y=.15;W.add(gd);
    const gem=M(new T.OctahedronGeometry(.05),gm);gem.position.set(0,.15,.05);W.add(gem);
    const bl=M(new T.BoxGeometry(.11*big,.95*big,.025),MS(0xdff6ff,{metalness:.9,roughness:.15}));bl.position.y=.18+.48*big;W.add(bl);
    const core=M(new T.BoxGeometry(.035,.9*big,.032),gm,false);core.position.y=bl.position.y;W.add(core);
    const tip=M(new T.ConeGeometry(.078*big,.18,4),MS(0xdff6ff,{metalness:.9,roughness:.15}));tip.rotation.y=Math.PI/4;tip.scale.z=.25;tip.position.y=.18+.95*big+.09;W.add(tip);
    if(tier>=2){[-1,1].forEach(s=>{const f=M(new T.ConeGeometry(.04,.32,4),gm,false);f.position.set(s*.12,.32,0);f.rotation.z=s*-0.9;W.add(f)})}}
  else if(h.wpn==='dagger'){const b=new T.Group();const hd=M(new T.CylinderGeometry(.03,.03,.16,8),dm);b.add(hd);const bl=M(new T.ConeGeometry(.06*big,.55*big,4),MS(0xe9fbff,{metalness:.9,roughness:.1}));bl.scale.z=.3;bl.position.y=.1+.27*big;b.add(bl);
    const ice=M(new T.ConeGeometry(.025,.5*big,4),gm,false);ice.position.y=bl.position.y;b.add(ice);if(tier>=1){const r=M(new T.TorusGeometry(.06,.012,6,16),gm,false);r.rotation.x=Math.PI/2;r.position.y=.08;b.add(r)}W.add(b);W.userData.dual=b}
  else if(h.wpn==='fist'){const f=M(new T.BoxGeometry(.2*big,.2*big,.22*big),am);W.add(f);for(let i=0;i<3;i++){const k=M(new T.ConeGeometry(.03,.1+tier*.03,6),gm,false);k.rotation.x=Math.PI/2;k.position.set((i-1)*.06,.05,.13*big);W.add(k)}
    const lava=M(new T.BoxGeometry(.21*big,.05,.23*big),gm,false);lava.position.y=-.05;W.add(lava);W.userData.dual=1}
  else if(h.wpn==='bow'){const arc=M(new T.TorusGeometry(.45*big,.025,8,32,Math.PI*1.05),am);arc.rotation.z=-Math.PI*0.525+Math.PI/2;W.add(arc);
    const glowArc=M(new T.TorusGeometry(.45*big,.012,6,32,Math.PI*1.05),gm,false);glowArc.rotation.copy(arc.rotation);glowArc.position.z=.02;W.add(glowArc);
    const g=new T.BufferGeometry().setFromPoints([new T.Vector3(-.04,.45*big,0),new T.Vector3(-.04,-.45*big,0)]);const st=new T.Line(g,new T.LineBasicMaterial({color:h.c2}));W.add(st);
    [-1,1].forEach(s=>{const w=M(new T.ConeGeometry(.05,.22+tier*.08,4),gm,false);w.position.set(.42*big*0.25,s*.47*big,0);w.rotation.z=s*0.6;W.add(w)});W.rotation.y=Math.PI/2}
  else if(h.wpn==='cannon'){const br=M(new T.CylinderGeometry(.11*big,.13*big,.6*big,14),am);br.rotation.x=Math.PI/2;br.position.z=.2;W.add(br);
    for(let i=0;i<2+tier;i++){const r=M(new T.TorusGeometry(.125*big,.018,6,18),gm,false);r.position.z=.05+i*.14;W.add(r)}const mz=M(new T.CylinderGeometry(.07,.07,.05,12),gm,false);mz.rotation.x=Math.PI/2;mz.position.z=.2+.3*big;W.add(mz);W.userData.muzzle=mz;
    if(tier>=2){const b2=br.clone();b2.position.x=.18;b2.scale.setScalar(.7);W.add(b2)}}
  else if(h.wpn==='staff'){const sh=M(new T.CylinderGeometry(.03,.035,1.5,8),dm);sh.position.y=.35;W.add(sh);const top=new T.Group();top.position.y=1.15;W.add(top);
    const cr=M(new T.OctahedronGeometry(.12*big),gm,false);cr.scale.y=1.5;top.add(cr);for(let i=0;i<2+tier;i++){const r=M(new T.TorusGeometry(.2*big+i*.05,.01,6,32),gm,false);r.rotation.set(Math.random()*3,Math.random()*3,0);top.add(r)}W.userData.spin=top}
  return W}
function mkHero(h,tier,opt){opt=opt||{};tier=tier==null?wtier(h.id):tier;const g=new T.Group(),P={};
  const am=MS(h.c1,{metalness:.65,roughness:.3,envMapIntensity:1.2}),dm=MS(h.c3,{metalness:.35,roughness:.55,envMapIntensity:.8}),gm=GL(h.c2,1.6+tier*0.7),skin=MS(0xffd9b8,{roughness:.7,metalness:0});
  const hip=new T.Group();hip.position.y=.95;g.add(hip);P.hip=hip;
  const leg=x=>{const L=new T.Group();L.position.set(x,0,0);hip.add(L);const th=M(new T.CylinderGeometry(.12,.1,.42,10),dm);th.position.y=-.22;L.add(th);
    const kn=M(new T.SphereGeometry(.105,12,8),am);kn.position.set(0,-.46,.02);L.add(kn);const sn=M(new T.CylinderGeometry(.11,.085,.38,10),am);sn.position.y=-.66;L.add(sn);
    const bt=M(new T.BoxGeometry(.19,.13,.32),dm);bt.position.set(0,-.88,.05);L.add(bt);const ln=M(new T.BoxGeometry(.2,.025,.05),gm,false);ln.position.set(0,-.82,.21);L.add(ln);return L};
  P.lL=leg(-.14);P.lR=leg(.14);
  const tor=new T.Group();hip.add(tor);P.tor=tor;
  const ab=M(new T.CylinderGeometry(.2,.18,.25,12),dm);ab.position.y=.12;tor.add(ab);
  const belt=M(new T.TorusGeometry(.2,.035,8,20),am);belt.rotation.x=Math.PI/2;belt.position.y=.02;tor.add(belt);
  const ch=M(new T.CylinderGeometry(.32,.21,.42,6),am);ch.position.y=.45;ch.scale.z=.72;tor.add(ch);
  const core=M(new T.OctahedronGeometry(.075),gm,false);core.position.set(0,.47,.22);tor.add(core);P.core=core;
  [-1,1].forEach(s=>{const ln=M(new T.BoxGeometry(.03,.3,.02),gm,false);ln.position.set(s*.14,.42,.2);ln.rotation.z=s*.35;tor.add(ln)});
  /* 肩甲＋手臂 */
  const arm=s=>{const A=new T.Group();A.position.set(s*.36,.6,0);tor.add(A);
    const pd=M(new T.SphereGeometry(.17,14,10,0,Math.PI*2,0,Math.PI/2),am);pd.scale.set(1.1,.85,1);pd.position.y=.03;A.add(pd);
    const tr=M(new T.TorusGeometry(.165,.018,6,20),gm,false);tr.rotation.x=Math.PI/2;tr.position.y=.03;A.add(tr);if(tier>=1){const sp=M(new T.ConeGeometry(.05,.18,6),am);sp.position.set(s*.08,.16,0);sp.rotation.z=-s*.5;A.add(sp)}
    const up=M(new T.CylinderGeometry(.075,.07,.32,10),dm);up.position.y=-.2;A.add(up);const el=new T.Group();el.position.y=-.38;A.add(el);
    const fa=M(new T.CylinderGeometry(.09,.075,.3,10),am);fa.position.y=-.15;el.add(fa);const hd=M(new T.SphereGeometry(.07,10,8),dm);hd.position.y=-.33;el.add(hd);
    const hand=new T.Group();hand.position.y=-.34;el.add(hand);return {A,el,hand}};
  const aL=arm(-1),aR=arm(1);P.aL=aL.A;P.aR=aR.A;P.eL=aL.el;P.eR=aR.el;
  /* 頭盔 */
  const hd=new T.Group();hd.position.y=.9;hd.scale.setScalar(1.22);tor.add(hd);P.head=hd;
  const nk=M(new T.CylinderGeometry(.07,.09,.12,10),dm);nk.position.y=-.1;hd.add(nk);
  const face=M(new T.SphereGeometry(.17,16,12),skin);face.position.y=.08;face.scale.set(.95,1,.95);hd.add(face);
  const helm=M(new T.SphereGeometry(.205,18,14,0,Math.PI*2,0,Math.PI*.58),am);helm.position.y=.1;hd.add(helm);
  const vis=M(new T.SphereGeometry(.19,18,10,-Math.PI*0.36,Math.PI*0.72,Math.PI*0.42,Math.PI*0.16),gm,false);vis.position.y=.1;vis.scale.set(1.04,1,1.08);hd.add(vis);
  const jaw=M(new T.BoxGeometry(.3,.07,.2),am);jaw.position.set(0,-.03,.05);hd.add(jaw);
  if(h.id==='volt'){[-1,1].forEach(s=>{const f=M(new T.ConeGeometry(.04,.32,4),gm,false);f.position.set(s*.17,.3,-.04);f.rotation.z=-s*.75;f.rotation.x=-.4;hd.add(f)});const cr=M(new T.BoxGeometry(.04,.12,.3),am);cr.position.set(0,.3,-.02);hd.add(cr)}
  if(h.id==='frost'){const m=M(new T.BoxGeometry(.32,.12,.06),dm);m.position.set(0,.02,.15);hd.add(m);const sc=M(new T.BoxGeometry(.06,.04,.6),gm,false);sc.position.set(.1,.14,-.35);sc.rotation.x=.6;hd.add(sc);P.scarf=sc;const sc2=sc.clone();sc2.position.x=-.1;sc2.rotation.x=.5;hd.add(sc2)}
  if(h.id==='blaze'){[-1,1].forEach(s=>{const hn=M(new T.ConeGeometry(.05,.3,8),MS(0x2a1208,{metalness:.5}));hn.position.set(s*.16,.3,.02);hn.rotation.z=-s*.6;hd.add(hn);const ft=M(new T.ConeGeometry(.03,.12,6),gm,false);ft.position.set(s*.24,.44,.02);hd.add(ft)});const mh=M(new T.ConeGeometry(.08,.25,6),gm,false);mh.position.set(0,.36,-.06);hd.add(mh);P.flame=mh}
  if(h.id==='nova'){const tia=M(new T.TorusGeometry(.2,.015,6,24,Math.PI),gm,false);tia.position.set(0,.2,0);tia.rotation.x=-.3;hd.add(tia);const st=M(new T.OctahedronGeometry(.06),GL(0xffffff,2));st.position.set(0,.34,.1);hd.add(st);P.star=st;
    const hr=M(new T.ConeGeometry(.16,.5,10),MS(0xf6e3ff,{roughness:.6,metalness:0}));hr.position.set(0,-.1,-.16);hr.rotation.x=.25;hd.add(hr)}
  if(h.id==='mech'){const bx=M(new T.BoxGeometry(.4,.3,.36),am);bx.position.y=.12;hd.add(bx);const vv=M(new T.BoxGeometry(.32,.06,.02),gm,false);vv.position.set(0,.13,.185);hd.add(vv);
    const an=M(new T.CylinderGeometry(.012,.012,.3,6),dm);an.position.set(.14,.38,-.05);hd.add(an);const at=M(new T.SphereGeometry(.03,8,6),gm,false);at.position.set(.14,.54,-.05);hd.add(at);face.visible=false;helm.visible=false;vis.visible=false}
  if(h.id==='shade'){const hood=M(new T.ConeGeometry(.27,.55,14,1,true),MS(h.c1,{roughness:.8,metalness:0,side:T.DoubleSide}));hood.position.set(0,.2,-.03);hd.add(hood);helm.visible=false;
    [-1,1].forEach(s=>{const e=M(new T.SphereGeometry(.03,8,6),gm,false);e.position.set(s*.06,.1,.16);hd.add(e)});face.material=MS(0x120a1c,{roughness:.9})}
  /* 披風 */
  if(['volt','nova','shade','blaze'].includes(h.id)){const cg=new T.PlaneGeometry(.62,.95,6,8);cg.translate(0,-.47,0);const cape=M(cg,MS(h.id==='blaze'?0x5a1206:(h.id==='nova'?0x3a1f80:h.c3===0x0c0614?0x3a0f50:0x0f2a66),{side:T.DoubleSide,roughness:.7,metalness:.1}));
    cape.position.set(0,.72,-.2);cape.rotation.x=.12;tor.add(cape);P.cape=cape;P.capeBase=cg.attributes.position.array.slice()}
  /* 武器 */
  const W=mkWeapon(h,tier,gm,am,dm);P.W=W;
  if(h.wpn==='sword'){aR.hand.add(W);W.rotation.x=Math.PI/2*0.9}
  else if(h.wpn==='dagger'){aR.hand.add(W);W.rotation.x=Math.PI/2;const W2=mkWeapon(h,tier,gm,am,dm);aL.hand.add(W2);W2.rotation.x=Math.PI/2;P.W2=W2}
  else if(h.wpn==='fist'){aR.hand.add(W);const W2=mkWeapon(h,tier,gm,am,dm);aL.hand.add(W2);P.W2=W2}
  else if(h.wpn==='bow'){aL.hand.add(W)}
  else if(h.wpn==='cannon'){aR.hand.add(W);W.position.y=.02}
  else if(h.wpn==='staff'){aR.hand.add(W);W.position.y=-.35}
  /* 傳說武器：腳下光環＋光翼 */
  if(tier>=2){const rg=M(new T.RingGeometry(.55,.62,48),new T.MeshBasicMaterial({color:h.c2,transparent:true,opacity:.7,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}),false);rg.rotation.x=-Math.PI/2;rg.position.y=.02;g.add(rg);P.aura=rg;
    const wing=s=>{const wg=new T.Group();for(let i=0;i<4;i++){const f=M(new T.BoxGeometry(.04,.5-i*.07,.02),GL(h.c2,1.2),false);f.position.set(s*(.12+i*.1),.15+i*.06,0);f.rotation.z=-s*(0.5+i*0.18);wg.add(f)}wg.position.set(0,.55,-.28);tor.add(wg);return wg};P.wL=wing(-1);P.wR=wing(1)}
  if(tier>=1){const pl=new T.PointLight(h.c2,.8,3);pl.position.set(0,1.3,.4);g.add(pl);P.pl=pl}
  g.traverse(o=>{if(o.isMesh&&!o.material.emissive)o.castShadow=true});
  g.userData={P,h,tier,ph:Math.random()*6,atk:0};
  return g}
/* 動作：spd 0~1（走/跑），atk 0~1 出招 */
function animHero(g,t,dt,spd,atk){const U=g.userData,P=U.P;if(!P)return;const s=clamp(spd||0,0,1.6),w=t*(6+s*6)+U.ph;
  const sw=Math.sin(w)*0.75*s,idle=Math.sin(t*2+U.ph);
  P.lL.rotation.x=sw;P.lR.rotation.x=-sw;P.hip.position.y=.95+Math.abs(Math.cos(w))*0.06*s+idle*0.012*(1-Math.min(1,s));
  P.aL.rotation.x=-sw*0.8+(1-s)*idle*0.04;P.aR.rotation.x=sw*0.8-(1-s)*idle*0.04;P.eL.rotation.x=-.25-s*.5;P.eR.rotation.x=-.25-s*.5;
  P.tor.rotation.x=s*0.18;P.tor.rotation.y=Math.sin(w)*0.12*s;P.head.rotation.y=Math.sin(t*.7+U.ph)*0.15*(1-Math.min(1,s));
  if(atk>0){const a=Math.sin(atk*Math.PI);P.aR.rotation.x=-2.4*a;P.aR.rotation.z=-.3*a;P.eR.rotation.x=-.2;P.tor.rotation.y=-.5*a;if(U.h.wpn==='bow'||U.h.wpn==='fist'){P.aL.rotation.x=-1.5*a;P.aR.rotation.x=-1.5*a}}else P.aR.rotation.z=0;
  if(P.cape){const p=P.cape.geometry.attributes.position,b=P.capeBase;for(let i=0;i<p.count;i++){const y=b[i*3+1];p.array[i*3+2]=b[i*3+2]-(Math.sin(t*4+b[i*3]*3+y*4)*0.04+s*0.25)*(-y)}p.needsUpdate=true}
  if(P.core)P.core.rotation.y=t*2;if(P.W&&P.W.userData.spin)P.W.userData.spin.rotation.y=t*1.5;if(P.aura){P.aura.rotation.z=t;P.aura.scale.setScalar(1+Math.sin(t*3)*0.05)}
  if(P.wL){P.wL.rotation.y=.3+Math.sin(t*2)*0.15;P.wR.rotation.y=-.3-Math.sin(t*2)*0.15}if(P.star)P.star.rotation.y=t*3;if(P.flame)P.flame.scale.y=1+Math.sin(t*14)*0.2;if(P.scarf)P.scarf.rotation.x=.6+Math.sin(t*6)*0.15+s*.4}
/* ---------- 寵物：每一種外型都不一樣（大眼睛、腮紅、小腳），稀有度越高特效越華麗 ---------- */
const PFX={};
function pfxMat(c,o){return new T.MeshBasicMaterial({color:c,transparent:true,opacity:o==null?.9:o,blending:T.AdditiveBlending,depthWrite:false})}
function mkPet(p){const g=new T.Group(),b=new T.Group();g.add(b);const c=p.c,k=p.k,U=g.userData;
  const body=MS(c,{roughness:.55,metalness:.05}),c2=p.c2!=null?MS(p.c2,{roughness:.6,metalness:0}):MS(0xffffff,{roughness:.6,metalness:0}),gm=GL(c,1.2),dark=MS(0x1a1d2b,{roughness:.3,metalness:0});
  const S=(r,m,x,y,z,sx,sy,sz,par)=>{const o=M(new T.SphereGeometry(r,16,12),m,false);o.position.set(x,y,z);if(sx)o.scale.set(sx,sy,sz);(par||b).add(o);return o};
  const C=(r,h,m,x,y,z,rx,rz,seg)=>{const o=M(new T.ConeGeometry(r,h,seg||10),m,false);o.position.set(x,y,z);o.rotation.set(rx||0,0,rz||0);b.add(o);return o};
  /* 身體外型 */
  const shape={slime:[.33,1.18,.82,1.1],jelly:[.3,1,.85,1],bunny:[.27,1,1.05,.95],peng:[.27,.95,1.2,.9],panda:[.3,1.05,.95,1],uni:[.27,1.1,.95,1.15],turtle:[.26,1.1,.8,1.1],owl:[.28,1,1.08,.95]}[k]||[.28,1,1,1];
  const R=shape[0];const glass=k==='slime'||k==='jelly';
  const bd=S(R,glass?MS(c,{roughness:.08,metalness:0,transparent:true,opacity:.82}):body,0,0,0,shape[1],shape[2],shape[3]);U.bd=bd;
  /* 肚子 */
  if(!glass&&k!=='turtle'){const bl=S(R*.62,k==='panda'?MS(0xffffff,{roughness:.6,metalness:0}):c2,0,-.06,R*.55*shape[3],1,.95,.45)}
  /* 大眼睛＋亮點、腮紅、小嘴巴 */
  const ez=R*.86*shape[3],ey=.04;
  [-1,1].forEach(s=>{
    if(k==='panda'){const pt=S(.085,dark,s*.11,ey,ez-.02,1,1.25,.45);pt.rotation.z=s*.5}
    const e=S(k==='owl'?.075:.062,dark,s*.105,ey,ez,1,1.15,.5);
    S(.022,BS(0xffffff),s*.105+.022,ey+.03,ez+.035);S(.011,BS(0xffffff),s*.105-.018,ey-.022,ez+.035);
    const ck=M(new T.CircleGeometry(.045,16),new T.MeshBasicMaterial({color:0xff7aa8,transparent:true,opacity:.55,depthWrite:false}),false);ck.position.set(s*.17,-.035,ez-.01);ck.rotation.y=s*.5;b.add(ck)});
  if(k==='peng'||k==='owl'){const bk=C(.045,.1,MS(0xffa726,{roughness:.5,metalness:0}),0,-.035,ez+.03,Math.PI/2,0,8)}
  else{const mo=M(new T.TorusGeometry(.028,.009,6,12,Math.PI),dark,false);mo.position.set(0,-.05,ez+.005);mo.rotation.z=Math.PI;b.add(mo)}
  /* 小腳 */
  if(!['jelly','phoenix','owl','dragon'].includes(k)){[-1,1].forEach(s=>S(.07,k==='peng'?MS(0xffa726,{roughness:.5,metalness:0}):k==='panda'?dark:body,s*.12,-R*shape[2]+.02,.06,1.2,.6,1.4))}
  /* 各種族的特徵 */
  if(k==='fox'||k==='cat'){[-1,1].forEach(s=>{C(.09,.22,body,s*.15,R*.95,0,0,-s*.3,4);C(.05,.13,k==='cat'?MS(0xffb3d1,{roughness:.6,metalness:0}):c2,s*.15,R*.93,.03,0,-s*.3,4)});
    const tl=new T.Group();tl.position.set(0,-.05,-R*.95);b.add(tl);const t1=M(new T.SphereGeometry(.11,12,10),body,false);t1.scale.set(.8,.8,2.2);t1.position.z=-.18;tl.add(t1);if(k==='fox'){const tp=M(new T.SphereGeometry(.07,10,8),c2,false);tp.position.z=-.38;tl.add(tp)}tl.rotation.x=.5;U.tail=tl;
    if(k==='cat'){const st=M(new T.OctahedronGeometry(.05),GL(0xffe066,1.8),false);st.position.set(0,R*.75,.12);b.add(st);U.star=st}}
  if(k==='bunny'){[-1,1].forEach(s=>{const ea=new T.Group();ea.position.set(s*.1,R*.9,-.02);ea.rotation.z=-s*.18;b.add(ea);const o=M(new T.SphereGeometry(.065,12,10),body,false);o.scale.set(1,3.2,.6);o.position.y=.17;ea.add(o);const in_=M(new T.SphereGeometry(.035,10,8),MS(0xffb3d1,{roughness:.6,metalness:0}),false);in_.scale.set(1,3.2,.4);in_.position.set(0,.17,.03);ea.add(in_);(U.ears=U.ears||[]).push(ea)});S(.07,c2,0,-.06,-R*.95)}
  if(k==='peng'){bd.material=MS(0x2b3550,{roughness:.4,metalness:.1});[-1,1].forEach(s=>{const f=S(.05,MS(0x2b3550,{roughness:.4,metalness:.1}),s*R*1.02,-.04,0,.5,1.8,1);f.rotation.z=s*.4;(U.flip=U.flip||[]).push(f)});const sc=M(new T.TorusGeometry(R*.75,.035,8,20),MS(c,{roughness:.6,metalness:0}),false);sc.rotation.x=Math.PI/2;sc.position.y=-.09;b.add(sc);
    const ic=M(new T.OctahedronGeometry(.06),GL(0x9ff0ff,1.6),false);ic.position.set(0,R*1.25,0);b.add(ic);U.star=ic}
  if(k==='panda'){[-1,1].forEach(s=>S(.075,dark,s*.18,R*.85,-.02,1,1,.6));const bm=M(new T.CylinderGeometry(.018,.018,.42,6),MS(0x58c95a,{roughness:.6,metalness:0}),false);bm.position.set(.26,-.05,.12);bm.rotation.z=-.35;b.add(bm);const lf=C(.04,.12,MS(0x7be07d,{roughness:.6,metalness:0}),.33,.15,.12,0,-1.2,4)}
  if(k==='uni'){const hn=new T.Group();hn.position.set(0,R*1.05,.1);hn.rotation.x=.35;b.add(hn);[0xff7ab8,0xffe066,0x7fe7ff].forEach((cc,i)=>{const h=M(new T.ConeGeometry(.045-i*.01,.08,10),GL(cc,1.3),false);h.position.y=.04+i*.07;hn.add(h)});U.star=hn;
    [0xff7ab8,0xffb86b,0xffe066,0x7be07d,0x7fb8ff,0xc79bff].forEach((cc,i)=>{const m=S(.06,MS(cc,{roughness:.5,metalness:0}),0,R*.85-i*.06,-R*.6-i*.02,1,1,1.1)});[-1,1].forEach(s=>C(.05,.12,body,s*.13,R*.92,-.04,0,-s*.25,6))}
  if(k==='turtle'){const sh=M(new T.SphereGeometry(R*1.2,16,10,0,Math.PI*2,0,Math.PI/2),MS(0x2f8fc7,{metalness:.3,roughness:.3}),false);sh.position.set(0,-.02,-.12);sh.scale.set(1,1.05,.95);b.add(sh);for(let i=0;i<6;i++){const cr=M(new T.OctahedronGeometry(.05),GL(i%2?0x7ff0ff:0xc7a6ff,1.6),false);const a=i/6*Math.PI*2;cr.position.set(Math.cos(a)*.2,.2,Math.sin(a)*.2-.12);b.add(cr)}}
  if(k==='dragon'||k==='phoenix'||k==='owl'){const wg=[];[-1,1].forEach(s=>{const w=new T.Group();w.position.set(s*R*.9,.06,-.06);b.add(w);for(let i=0;i<3;i++){const f=M(new T.SphereGeometry(.07,10,8),k==='owl'?body:i===2?gm:MS(k==='dragon'?0xffa070:0xffd54f,{roughness:.5,metalness:0}),false);f.scale.set(2.2-i*.4,.35,.9);f.position.set(s*(.08+i*.07),.04-i*.05,0);w.add(f)}wg.push(w)});U.wings=wg;
    if(k==='dragon'){[-1,1].forEach(s=>C(.035,.14,MS(0xffe0a0,{roughness:.5,metalness:0}),s*.1,R*.98,-.02,0,-s*.3,6));for(let i=0;i<3;i++)C(.04,.09,MS(0xffd54f,{roughness:.5,metalness:0}),0,R*.85-i*.12,-R*.55-i*.05,-.7-i*.3,0,4);const tl=C(.07,.32,body,0,-.12,-R*1.05,-1.9,0,8);U.tail=tl}
    if(k==='phoenix'){for(let i=0;i<3;i++)C(.035,.2,GL(0xff5a00,1.8),(i-1)*.07,R*1.05,-.03,0,(i-1)*-.45,6);const tl=new T.Group();tl.position.set(0,-.05,-R);b.add(tl);[0xffd54f,0xff7a00,0xff3d5a].forEach((cc,i)=>{const f=M(new T.ConeGeometry(.06,.45,6),GL(cc,1.5),false);f.rotation.x=-1.75;f.rotation.z=(i-1)*.35;f.position.set((i-1)*.06,0,-.2);tl.add(f)});U.tail=tl}
    if(k==='owl'){[-1,1].forEach(s=>{const r=M(new T.TorusGeometry(.085,.014,6,16),GL(0x39ff88,1.6),false);r.position.set(s*.105,ey,ez+.02);b.add(r);C(.04,.12,body,s*.15,R*.98,0,0,-s*.2,4)})}}
  if(k==='jelly'){U.ten=[];for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const tn=M(new T.CylinderGeometry(.022,.006,.42,6),GL(i%2?c:0xffb3f0,1.2),false);tn.position.set(Math.cos(a)*.15,-.38,Math.sin(a)*.15);b.add(tn);U.ten.push(tn)}const cr=M(new T.TorusGeometry(R*.75,.02,6,24),GL(0xfff0a8,1.4),false);cr.rotation.x=Math.PI/2;cr.position.y=.12;b.add(cr)}
  if(k==='slime'){S(.06,BS(0xffffff),-.14,.18,.2);const lf=C(.05,.12,MS(0x58c95a,{roughness:.6,metalness:0}),.02,R*.82,0,0,.3,4);const core=S(.1,GL(0xffffff,.8),0,-.05,0)}
  /* 稀有度特效：普通＝小星星、稀有＝閃光環繞、史詩＝光球環繞＋光環、傳說＝皇冠光環＋流星＋光暈 */
  const fx=new T.Group();g.add(fx);U.fx=fx;const rc=new T.Color(PR[p.r][1]).getHex();
  const star=(cc,r)=>{const o=M(new T.OctahedronGeometry(r),pfxMat(cc,.95),false);return o};
  if(p.r==='c'){const s1=star(0xfff3a8,.035);s1.position.set(.32,.32,0);fx.add(s1)}
  if(p.r==='r'){for(let i=0;i<3;i++){const s1=star(i%2?0x9fe8ff:0xffffff,.04);const a=i/3*Math.PI*2;s1.position.set(Math.cos(a)*.48,.1,Math.sin(a)*.48);fx.add(s1)}}
  if(p.r==='e'){for(let i=0;i<4;i++){const o=M(new T.SphereGeometry(.045,10,8),pfxMat(i%2?rc:0xffffff,.9),false);const a=i/4*Math.PI*2;o.position.set(Math.cos(a)*.5,.05,Math.sin(a)*.5);fx.add(o)}const hl=M(new T.TorusGeometry(.17,.015,6,28),pfxMat(0xfff0a8,.9),false);hl.rotation.x=Math.PI/2;hl.position.y=R*1.35+.12;g.add(hl);U.halo=hl}
  if(p.r==='l'){for(let i=0;i<6;i++){const s1=star(i%2?0xffe066:0xffffff,.045);const a=i/6*Math.PI*2;s1.position.set(Math.cos(a)*.55,Math.sin(i)*.12,Math.sin(a)*.55);fx.add(s1)}
    const cw=new T.Group();cw.position.y=R*1.3+.14;g.add(cw);const cb=M(new T.CylinderGeometry(.12,.1,.06,10,1,true),GL(0xffcc33,1.6),false);cw.add(cb);for(let i=0;i<5;i++){const tp=M(new T.ConeGeometry(.025,.07,4),GL(0xffcc33,1.6),false);const a=i/5*Math.PI*2;tp.position.set(Math.cos(a)*.11,.06,Math.sin(a)*.11);cw.add(tp)}U.halo=cw;
    const au=M(new T.SphereGeometry(R*1.9,16,12),pfxMat(rc,.13),false);g.add(au);U.aura=au}
  const rg=M(new T.RingGeometry(.3,.36,32),new T.MeshBasicMaterial({color:PR[p.r][1],transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}),false);rg.rotation.x=-Math.PI/2;rg.position.y=-.42;g.add(rg);
  U.b=b;U.k=k;U.ph=Math.random()*6;U.rg=rg;U.R=R;return g}
function animPet(g,t){const U=g.userData,b=U.b,k=U.k,ph=U.ph;
  /* 每一種的待機動作都不一樣 */
  if(k==='bunny'){const h=Math.abs(Math.sin(t*4+ph));b.position.y=h*.16;b.scale.set(1+(1-h)*.08,1-(1-h)*.1,1)}
  else if(k==='slime'){const q=Math.sin(t*5+ph);b.position.y=Math.max(0,q)*.06;b.scale.set(1+q*.08,1-q*.1,1+q*.08)}
  else if(k==='peng'){b.position.y=Math.abs(Math.sin(t*5+ph))*.04;b.rotation.z=Math.sin(t*5+ph)*.16;if(U.flip)U.flip.forEach((f,i)=>f.rotation.z=(i?-1:1)*(.4+Math.abs(Math.sin(t*10))*.5))}
  else if(k==='jelly'){b.position.y=Math.sin(t*2+ph)*.12;b.scale.set(1+Math.sin(t*4)*.05,1-Math.sin(t*4)*.05,1+Math.sin(t*4)*.05);if(U.ten)U.ten.forEach((x,i)=>x.rotation.x=Math.sin(t*4+i)*.35)}
  else if(k==='owl'){b.position.y=Math.sin(t*3+ph)*.06;b.rotation.z=Math.sin(t*1.3+ph)*.22}
  else if(k==='panda'){b.position.y=Math.abs(Math.sin(t*2.5+ph))*.05;b.rotation.z=Math.sin(t*2.5+ph)*.12}
  else{b.position.y=Math.sin(t*3+ph)*0.08;b.rotation.z=Math.sin(t*2+ph)*0.08}
  if(U.wings)U.wings.forEach((w,i)=>w.rotation.z=(i?-1:1)*Math.sin(t*(k==='owl'?8:12))*0.5);if(U.tail)U.tail.rotation.y=Math.sin(t*5)*0.5;if(U.ears)U.ears.forEach((e,i)=>e.rotation.x=Math.sin(t*3+i)*.15);
  if(U.star)U.star.rotation.y=t*3;if(U.fx){U.fx.rotation.y=t*1.4;U.fx.children.forEach((o,i)=>{o.rotation.y=t*4;const s=.75+Math.sin(t*5+i*1.3)*.35;o.scale.setScalar(s)})}
  if(U.halo){U.halo.rotation.y=t*1.5;U.halo.position.y=U.R*1.3+.14+Math.sin(t*2)*.03}if(U.aura)U.aura.material.opacity=.1+Math.sin(t*2.4)*.05;U.rg.rotation.z=t}
/* ---------- 淘汰賽的蛋仔機器人 ---------- */
const EGGC=[0xff6b9a,0x5ec8ff,0xffd54f,0x7dff9b,0xc79bff,0xff9f43,0x4dd0e1,0xf06292,0xaed581,0x9575cd,0xffab91,0x81d4fa];
function mkEgg(col,i){const g=new T.Group(),b=new T.Group();g.add(b);const bm=MS(col,{roughness:.35,metalness:.05});
  const bd=M(new T.SphereGeometry(.42,22,18),bm);bd.scale.set(1,1.22,1);bd.position.y=.55;b.add(bd);
  const vz=M(new T.SphereGeometry(.3,18,12,-Math.PI*.4,Math.PI*.8,Math.PI*.3,Math.PI*.32),MS(0x141826,{roughness:.15,metalness:.4}));vz.position.y=.6;vz.scale.set(1.2,1.1,1.35);b.add(vz);
  [-1,1].forEach(s=>{const e=M(new T.SphereGeometry(.05,8,6),GL(0xffffff,1.4),false);e.position.set(s*.11,.68,.38);b.add(e);const f=M(new T.SphereGeometry(.1,10,8),bm);f.scale.set(1,.55,1.3);f.position.set(s*.16,.08,.04);g.add(f)});
  const acc=i%5;if(acc===0){const cr=M(new T.CylinderGeometry(.14,.16,.12,5,1,true),MS(0xffd23f,{metalness:.9,roughness:.2,side:T.DoubleSide}));cr.position.y=1.12;b.add(cr)}
  if(acc===1){const h=M(new T.ConeGeometry(.08,.25,8),GL(0xffffff,.6));h.position.set(0,1.15,.05);b.add(h)}
  if(acc===2){const cp=M(new T.SphereGeometry(.24,14,8,0,Math.PI*2,0,Math.PI/2),MS(0x263238));cp.position.y=.95;b.add(cp);const br=M(new T.BoxGeometry(.3,.03,.2),MS(0x263238));br.position.set(0,.96,.2);b.add(br)}
  if(acc===3){[-1,1].forEach(s=>{const e=M(new T.SphereGeometry(.09,10,8),bm);e.position.set(s*.25,1.02,0);b.add(e)})}
  g.userData={b,ph:Math.random()*6};return g}
Object.assign(AX,{mkHero,animHero,mkPet,animPet,mkEgg,EGGC});

/* ---------- 段位 ---------- */
const RANKS=[['青銅','#c98a52'],['白銀','#cfd8e3'],['黃金','#ffcc33'],['白金','#5ff2d0'],['鑽石','#6fb8ff'],['星耀','#c77dff'],['傳說','#ff4d6d']];
function rankOf(rk){rk=Math.max(0,rk||0);const i=Math.min(6,Math.floor(rk/5));return {i,nm:RANKS[i][0],col:RANKS[i][1],st:i<6?rk%5:rk-30,max:i<6?5:0}}
function rankBadge(rk,sz){const r=rankOf(rk);sz=sz||44;const st=r.max?'★'.repeat(r.st)+'<i style="opacity:.25">'+'★'.repeat(r.max-r.st)+'</i>':'★×'+r.st;
  return '<span style="display:inline-flex;align-items:center;gap:8px"><svg width="'+sz+'" height="'+sz+'" viewBox="0 0 40 40" style="filter:drop-shadow(0 0 6px '+r.col+')"><path d="M20 2 L35 9 V21 C35 30 28 36 20 39 C12 36 5 30 5 21 V9 Z" fill="'+r.col+'" stroke="#fff" stroke-width="1.5"/><path d="M20 8 L29 12.5 V21 C29 27 25 31 20 33 C15 31 11 27 11 21 V12.5 Z" fill="rgba(0,0,0,.35)"/><text x="20" y="25" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">'+(r.i+1)+'</text></svg><span style="line-height:1.1"><b style="color:'+r.col+';font-size:'+(sz*0.38)+'px">'+r.nm+'</b><br><small style="color:#ffd86b;letter-spacing:1px">'+st+'</small></span></span>'}
Object.assign(AX,{RANKS,rankOf,rankBadge});

/* ---------- 大廳：英雄展示台 ---------- */
const MODES=[
 {k:'ext',ic:'🎯',nm:'撤離行動',en:'EXTRACTION',d:'潛入廢墟搜刮物資、躲開巡邏無人機，倒數結束前跑到撤離點！',c:'#ff7a18'},
 {k:'egg',ic:'🥚',nm:'蛋蛋淘汰賽',en:'KNOCKOUT',d:'站上正確答案的平台，錯的會掉下去，撐到最後就是冠軍！',c:'#ff4dd2'},
 {k:'moba',ic:'⚔️',nm:'峽谷推塔',en:'LANE BATTLE',d:'答對出招擊退敵軍、推倒主堡，從青銅一路衝上傳說！',c:'#00b4ff'},
 {k:'isl',ic:'🏝️',nm:'島嶼大亨',en:'TYCOON',d:'蓋建築自動生產晶幣、孵出稀有寵物，打造你的浮空島。',c:'#2bff9a'},
 {k:'run',ic:'⏱️',nm:'極速挑戰',en:'SPEED RUN',d:'10 題極速衝刺，答錯加 5 秒，挑戰鑽石獎牌！',c:'#ffd23f'}];
AX.MODES=MODES;
/* 開放條件：這個群島的「第三單元」小島金旗全部升起才能玩（老師給的個人今日密碼也可以）*/
function who(){try{const S=window.cSess&&cSess();if(S)return {cls:String(S.cls),seat:String(S.seat)};if(typeof me!=='undefined'&&me&&me.cls)return {cls:String(me.cls),seat:String(me.seat)}}catch(e){}return null}
function passKey(w){try{return GDAY()+'|'+w.cls+'-'+w.seat}catch(e){return ''}}
/* 🎉 挑戰競技場全面開放：不用先完成第三單元（要恢復限制，把 AX_OPEN 改成 false） */const AX_OPEN=true;
function lockInfo(){try{if(AX_OPEN||window.XF||window.GR===40||window.TESTMODE||typeof islStars!=='function'||(typeof isTeacher==='function'&&isTeacher()))return {locked:false};
  const Us=GUN();if(Us.length<1)return {locked:false};const U=Us[Math.min(2,Us.length-1)];const L=GISL().filter(I=>I.U===U||(I.U&&I.U.key===U.key));if(!L.length)return {locked:false};
  const n=L.filter(I=>islStars(I.id)===4).length;const w=who();let pass=false;try{pass=!!w&&localStorage.getItem('nature-gg')===passKey(w)}catch(e){}
  return {locked:n<L.length&&!pass,U,L,n,tot:L.length}}catch(e){return {locked:false}}}
function modeLock(k){return ''}
AX.modeLock=modeLock;AX.lockInfo=lockInfo;
function lockUI(L,li){L.innerHTML='<button class="x" type="button" data-q aria-label="離開">✕</button><div class="glass" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,calc(100% - 24px));padding:22px;text-align:center">'
  +'<div style="font-size:54px">🔒</div><div class="tt" style="font-size:28px">挑戰競技場還沒開放</div><p style="font-size:16px;line-height:1.7">把<b style="color:#ffd86b">第'+E(li.U.unit)+'單元「'+E(li.U.unit_t||'')+'」</b>的小島金旗<b>全部升起</b>，競技場就會自動開放！<br>目前：<b style="font-size:22px;color:#2bff9a">'+li.n+' / '+li.tot+'</b> 面金旗</p>'
  +'<div style="text-align:left;margin:8px 0;max-height:34vh;overflow:auto">'+li.L.map(I=>{const s=islStars(I.id);const dg=window.islDiag?islDiag(I.id):[];return '<div style="padding:6px 10px;margin:4px 0;border-radius:10px;background:rgba(255,255,255,.06)"><div style="display:flex;justify-content:space-between"><span>'+(s===4?'🚩':'🏳️')+' '+E(I.code+' '+(I.S&&I.S.name||''))+'</span><b style="color:'+(s===4?'#2bff9a':'#ffd86b')+'">'+(s===4?'金旗 ✓':s+' / 4 ★')+'</b></div>'+(s<4&&dg.length?'<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">'+dg.map(t=>'<span style="font-size:12px;padding:2px 8px;border-radius:99px;background:'+(t.ok?'rgba(43,255,154,.18)':'rgba(255,80,110,.2)')+';border:1px solid '+(t.ok?'#2bff9a':'#ff6b81')+'">'+(t.ok?'✓ ':'✗ ')+t.ic+E(t.nm)+(t.ok?'':t.best>=0?'（最好 '+t.best+'，要 '+t.pass+'）':'（還沒做）')+'</span>').join('')+'</div>':'')+'</div>'}).join('')+'</div>'+'<div style="font-size:12.5px;color:#9fd8ff">每座島的 4 項任務都拿到星星，才會升起金旗。明明做完了卻沒算到？可能是在別台平板做的 → 按下面「🔄 重新讀取雲端進度」</div><button type="button" class="btn" id="axSync" style="margin-top:6px">🔄 重新讀取雲端進度</button>'
  +'<div style="margin-top:10px;padding:10px;border-radius:12px;background:rgba(255,210,60,.1);border:1px solid rgba(255,210,60,.4)"><b>🔑 有特殊情況？</b><div style="font-size:13px;color:#cfe3ff">找老師拿「你自己的今日密碼」，輸入後今天就能玩。</div><div style="display:flex;gap:8px;justify-content:center;margin-top:8px"><input id="axPw" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="4 位數密碼" style="width:130px;padding:8px;border-radius:10px;border:1px solid #6fb8ff;background:#0a1022;color:#fff;font:inherit;font-size:18px;text-align:center"><button type="button" class="btn gold" id="axPwGo">解鎖</button></div><div style="font-size:12.5px;color:#cfe3ff;margin-top:4px">這台平板目前登入：<b style="color:#ffd86b">'+E(typeof ggWho==='function'?ggWho():'')+'</b>（密碼要是這個座號的）</div><small id="axPwM" style="color:#ff9aa8"></small></div>'
  +'<button type="button" class="btn gray" data-q2 style="margin-top:12px">回群島去闖關</button></div>';
  const q=()=>AX.close();$('[data-q]',L).onclick=q;$('[data-q2]',L).onclick=q;
  const sy=$('#axSync',L);if(sy)sy.onclick=async()=>{sy.disabled=true;sy.textContent='讀取中…';try{if(typeof cSess==='function'&&cSess()&&typeof cStale==='function'){window.__staleFix=0;await cStale(null)}else{toast('這台平板沒有登入雲端帳號，請先登入','#ffd23f')}}catch(e){}setTimeout(()=>{window.__staleFix=0;AX.hub()},1200)};
  $('#axPwGo',L).onclick=()=>{const w=who();const v=$('#axPw',L).value.trim();let ok=false;try{ok=typeof ggCheck==='function'?ggCheck(v):(!!w&&v===ggCode(w.cls,w.seat))}catch(e){}
    if(ok){try{const w2=w||{cls:'0',seat:'0'};localStorage.setItem('nature-gg',passKey(w2))}catch(e){}snd('l');AX.hub()}else{$('#axPwM',L).innerHTML=w?'密碼不對。請確認是<b>'+E(w.cls)+' 班 '+E(w.seat)+' 號</b>自己的密碼；確定沒錯的話請 <button type="button" class="btn gray" style="padding:3px 10px;font-size:13px" onclick="location.reload()">🔄 重新整理</button> 更新到最新版再試':'請先登入帳號（班級、座號）才能用密碼解鎖';$('#axPw',L).value=''}}}
const HUB={};
function hubEnter(L){const li=lockInfo();if(li.locked){const sc0=new T.Scene();sc0.background=new T.Color(0x05070f);const c0=new T.PerspectiveCamera(40,innerWidth/innerHeight,.1,100);sc0.add(sparks(300,8,0x7fdcff,.06));useScene(sc0,c0,false);return lockUI(L,li)}const sc=new T.Scene();sc.background=new T.Color(0x05070f);sc.fog=new T.Fog(0x05070f,16,48);
  const cam=new T.PerspectiveCamera(40,innerWidth/innerHeight,0.1,100);
  sc.add(new T.HemisphereLight(0x6fa8ff,0x0a0614,.55));const key=new T.DirectionalLight(0xffffff,1.1);key.position.set(3,6,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);sc.add(key);
  const rim1=new T.PointLight(0x00e5ff,2.2,12);rim1.position.set(-3,2.5,-2);sc.add(rim1);const rim2=new T.PointLight(0xff3df0,1.8,12);rim2.position.set(3,2,-2.5);sc.add(rim2);
  const ft=gridTex('#070b18','#1c6dff',16,true);ft.repeat.set(6,6);const fl=M(new T.CircleGeometry(16,64),MS(0xffffff,{map:ft,metalness:.7,roughness:.35}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
  const ped=M(new T.CylinderGeometry(1.3,1.45,.3,48),MS(0x10182c,{metalness:.8,roughness:.25}));ped.position.y=.15;sc.add(ped);
  const r1=M(new T.TorusGeometry(1.36,.025,8,64),GL(0x00e5ff,2),false);r1.rotation.x=Math.PI/2;r1.position.y=.3;sc.add(r1);
  const r2=M(new T.TorusGeometry(1.48,.02,8,64),GL(0xff3df0,2),false);r2.rotation.x=Math.PI/2;r2.position.y=.05;sc.add(r2);
  const hol=M(new T.RingGeometry(1.6,2.4,64,1),new T.MeshBasicMaterial({color:0x1c6dff,transparent:true,opacity:.18,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}),false);hol.rotation.x=-Math.PI/2;hol.position.y=.02;sc.add(hol);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=rnd(6,10);const bm=M(new T.CylinderGeometry(.04,.04,14,6),new T.MeshBasicMaterial({color:i%2?0x00e5ff:0xff3df0,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}),false);bm.position.set(Math.cos(a)*r,7,Math.sin(a)*r-3);sc.add(bm)}
  const sp=sparks(260,8,0x7fdcff,.06);sc.add(sp);HUB.sp=sp;
  HUB.sc=sc;HUB.cam=cam;HUB.ped=ped;HUB.r1=r1;HUB.r2=r2;HUB.yaw=0;HUB.drag=null;HUB.show=A().hero;
  placeHero(A().hero);useScene(sc,cam,[0.9,0.6,0.72]);layoutCam();
  hubUI(L);
  const cv=$('#axc');HUB.pd=e=>{if(e.target!==cv)return;HUB.drag=e.clientX};HUB.pm=e=>{if(HUB.drag==null)return;HUB.yaw+=(e.clientX-HUB.drag)*0.012;HUB.drag=e.clientX};HUB.pu=()=>HUB.drag=null;
  cv.addEventListener('pointerdown',HUB.pd);addEventListener('pointermove',HUB.pm);addEventListener('pointerup',HUB.pu)}
function layoutCam(){const w=innerWidth,h=innerHeight,wide=w/h>1.15;HUB.wide=wide;const cam=HUB.cam;if(!cam)return;
  if(wide){cam.position.set(-1.5,1.6,7.4);cam.lookAt(-1.5,1.15,0);if(HUB.grp)HUB.grp.position.x=0.9}else{cam.position.set(0,1.9,8.2);cam.lookAt(0,1.55,0);if(HUB.grp)HUB.grp.position.x=0}}
function placeHero(id){const sc=HUB.sc;if(HUB.grp){sc.remove(HUB.grp);disposeScene(HUB.grp)}const g=new T.Group();const h=AX.skinned?AX.skinned(HBY[id]):HBY[id];const hr=mkHero(h,id===A().hero||A().own[id]?wtier(id):0);hr.position.y=.3;g.add(hr);HUB.hero=hr;
  const p=PBY[A().pet];if(p&&A().pets[p.id]&&id===A().hero){const pt=mkPet(p);pt.scale.setScalar(.75);pt.position.set(-1,1.3,.3);g.add(pt);HUB.pet=pt}else HUB.pet=null;
  if(!(A().own[id])){hr.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color&&o.material.color.multiplyScalar(.25);if(o.material.emissive)o.material.emissiveIntensity=.3}})}
  sc.add(g);HUB.grp=g;HUB.ped.position.x=0;layoutCam();g.position.x=HUB.wide?0.9:0;HUB.ped.position.x=g.position.x;HUB.r1.position.x=g.position.x;HUB.r2.position.x=g.position.x;HUB.show=id}
function hubUpdate(dt,t){if(!HUB.hero){if(AX.S)AX.S.children.forEach(o=>{if(o.isPoints)o.rotation.y=t*.05});return}if(HUB.drag==null)HUB.yaw+=dt*0.35;HUB.hero.rotation.y=HUB.yaw;animHero(HUB.hero,t,dt,0,0);if(HUB.pet){animPet(HUB.pet,t);HUB.pet.position.x=Math.cos(t*.6)*1.45;HUB.pet.position.z=Math.sin(t*.6)*1.45-.3;HUB.pet.position.y=2.1+Math.sin(t*1.3)*.1;HUB.pet.rotation.y=-t*.6}
  HUB.r1.rotation.z=t;HUB.sp.rotation.y=t*0.03;HUB.sp.position.y=Math.sin(t*.5)*.2}
function hubUI(L){const a=A(),h=hero(),r=rankOf(a.rk);const best=a.best||{};
  const stx=k=>{const S=AX.M2().stg[k];const n=Object.values(S.s).reduce((x,y)=>x+y,0);return '🗺 闖關第 '+Math.min(20,S.max)+' / 20 關・★'+n+'/60'};const bestTx=k=>k==='ext'||k==='egg'||k==='run'?stx(k):k==='moba'?r.nm+' '+(r.max?r.st+'★':'★'+r.st)+'｜'+(a.rkw||0)+' 勝 '+(a.rkl||0)+' 敗':k==='isl'?'建築 '+Object.values(a.bld).reduce((s,v)=>s+v,0)+' 級・寵物 '+Object.keys(a.pets).length+' 隻':(best.run?'最佳 '+(best.run/1000).toFixed(1)+' 秒':'還沒有紀錄');
  L.innerHTML='<button class="x" type="button" data-q aria-label="離開競技場">✕</button>'
   +'<div id="axHd" style="position:absolute;left:16px;top:12px;right:70px;display:flex;align-items:center;gap:14px;flex-wrap:wrap"><div><div class="tt" style="font-size:clamp(24px,4vw,36px);line-height:1">⚡ 挑戰競技場</div><div style="font-size:12px;color:#8fb3d9;letter-spacing:3px">CHALLENGE ARENA・題目來自本群島題庫</div></div>'
   +'<div class="glass" style="padding:4px 12px 4px 4px;display:flex;align-items:center;gap:8px">'+AX.avatarHTML(AX.M2().frame,40)+'<span style="line-height:1.15"><b>'+E((AX.sess()&&AX.sess().name)||(window.me&&me.name)||'挑戰者')+'</b><br><small style="color:#ffd86b;font-weight:900">'+(AX.M2().title?'「'+E(AX.TITLES[AX.M2().title])+'」':'還沒有稱號')+'</small></span></div>'+'<div class="glass" style="padding:6px 14px">'+coinHTML()+'</div><div class="glass" style="padding:4px 12px">'+rankBadge(a.rk,34)+'</div>'+(AX.axLvHTML?AX.axLvHTML():'')+'</div>'+'<div id="axAct" style="position:absolute;right:14px;top:72px;display:flex;flex-direction:column;gap:8px;align-items:flex-end;z-index:5"><button type="button" class="btn gold" data-x="pass">🎫 賽季通行證<i class="axdot" hidden></i></button><button type="button" class="btn red" data-x="boss">🐉 全班世界 BOSS</button><button type="button" class="btn" data-x="daily">🏆 今日極速排行</button><button type="button" class="btn gray" data-x="eggs">🏅 稱號・彩蛋</button></div>'
   +'<div id="axModes" style="position:absolute;left:14px;top:92px;bottom:96px;width:min(380px,calc(100% - 28px));display:flex;flex-direction:column;gap:9px;overflow:auto;padding:4px 6px 4px 2px">'
   +MODES.map((m,i)=>{const lk=modeLock(m.k);return '<button type="button" class="glass axm" data-m="'+m.k+'" style="--mc:'+m.c+';animation-delay:'+(i*0.06)+'s'+(lk?';opacity:.55':'')+'"><span class="mi">'+(lk?'🔒':m.ic)+'</span><span class="mt"><b>'+m.nm+'<em>'+m.en+'</em></b><span>'+m.d+'</span><small>'+(lk?'🔒 '+lk:E(bestTx(m.k)))+'</small></span><span class="mg">'+(lk?'🔒':'▶')+'</span></button>'}).join('')+'</div>'
   +'<div class="glass" id="axHero" style="position:absolute;right:14px;bottom:14px;padding:12px 16px;min-width:250px;max-width:calc(100% - 28px)"><div style="font-size:12px;color:#8fb3d9;letter-spacing:2px">出戰英雄・'+E(h.cls)+'</div><div style="font-size:24px;font-weight:900">'+E(h.ti)+'・'+E(h.nm)+'</div>'
   +'<div style="font-size:13px;color:'+WTC[wtier()]+';font-weight:800">⚔ '+E(h.wn[wtier()])+'（'+WTN[wtier()]+'）</div><div style="font-size:13px;color:#cfe3ff;margin:2px 0 8px">'+h.ski+' 技能「'+E(h.skn)+'」：'+E(h.skd)+'</div>'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-p="heroes">🦸 英雄庫</button><button type="button" class="btn gold" data-p="pets">🐾 寵物</button><button type="button" class="btn gray" data-p="scope">📚 題目範圍</button></div></div>'
   +'<div id="axTip" style="position:absolute;left:50%;bottom:6px;transform:translateX(-50%);font-size:13px;color:#ffd86b;font-weight:800;pointer-events:none;text-align:center;max-width:90%;text-shadow:0 1px 4px #000"></div>';
  if(!$('#axmCSS')){const s=document.createElement('style');s.id='axmCSS';s.textContent='#ax .axm{display:flex;align-items:center;gap:12px;padding:10px 12px;text-align:left;border-left:4px solid var(--mc)!important;animation:axIn .45s both;transition:transform .15s,box-shadow .15s}#ax .axm:hover{transform:translateX(6px);box-shadow:0 0 26px color-mix(in srgb,var(--mc) 60%,transparent)}#ax .axm .mi{font-size:34px;width:52px;height:52px;display:grid;place-items:center;border-radius:12px;background:radial-gradient(circle,color-mix(in srgb,var(--mc) 45%,transparent),transparent 70%);flex:none}#ax .axm .mt{flex:1;min-width:0}#ax .axm b{display:flex;align-items:baseline;gap:8px;font-size:19px}#ax .axm b em{font-size:11px;letter-spacing:2px;color:var(--mc);font-style:italic}#ax .axm .mt>span{display:block;font-size:12.5px;color:#bcd2ee;line-height:1.4}#ax .axm small{display:block;font-size:12px;color:#ffd86b;margin-top:2px;font-weight:800}#ax .axm .mg{color:var(--mc);font-size:20px;font-weight:900}#ax .axdot{position:absolute;right:-5px;top:-5px;width:14px;height:14px;border-radius:50%;background:#ff2d4a;box-shadow:0 0 10px #ff2d4a;animation:axGlow 1s infinite alternate}#ax #axAct .btn{padding:8px 14px;font-size:14px}@media (max-width:760px){#axAct{top:auto!important;bottom:auto;right:8px!important;top:66px!important;transform:scale(.82);transform-origin:top right}}@keyframes axIn{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:none}}@media (max-width:760px){#axModes{top:auto!important;bottom:190px!important;max-height:42vh}#axHero{left:14px;right:14px!important;min-width:0!important}}';document.head.appendChild(s)}
  $$('[data-m]',L).forEach(b=>b.onclick=()=>{snd('c');const k=b.dataset.m;const lk=modeLock(k);if(lk){toast('🔒 '+MODES.find(m=>m.k===k).nm+'：'+lk,'#ffd23f');return}if(k==='ext'||k==='egg'||k==='run')AX.stageUI(k);else AX.play(k)});$$('[data-x]',L).forEach(b=>b.onclick=()=>{snd('c');const k=b.dataset.x;if(k==='pass')AX.passUI();else if(k==='boss'){const lk=modeLock('boss');if(lk){toast('🔒 世界 BOSS：'+lk,'#ffd23f');return}AX.play('boss')}else if(k==='daily'){AX.daily=true;AX.stage=0;newGame();setMode(AX.M.run)}else AX.eggsUI()});const tt=$('.tt',L);if(tt){tt.style.cursor='pointer';tt.onclick=()=>{HUB.tt=(HUB.tt||0)+1;if(HUB.tt>=7)AX.secret('hub')}}AX.hubDot();{const TIPS=['💡 晶幣可以買英雄、升級武器、孵寵物，還能裝飾你的浮空島！','💡 浮空島的建築會自動生產晶幣，記得去「島嶼大亨」收成！','💡 闖關第一次通關有晶幣，三星再送 ◆50','💡 帶寵物出門，每一局多拿 5%～25% 晶幣','💡 賽季通行證每天都有新任務，完成可以領晶幣和造型','💡 冠軍獎盃塔、屠龍紀念碑這些稀有裝飾買不到，要靠成就解鎖！','💡 島經營得越用心，越可能被選進前 10 名，浮在 Boss 島旁邊給全班看','👆 拖曳可以旋轉英雄'];let ti=0;const tp=$('#axTip',L);const sh=()=>{if(!tp.isConnected){clearInterval(HUB.tipIv);return}tp.textContent=TIPS[ti++%TIPS.length]};clearInterval(HUB.tipIv);sh();HUB.tipIv=setInterval(sh,6000)}$('[data-q]',L).onclick=()=>AX.close();{/* 直式平板：標題列換兩行時，模式清單自動往下排，不會蓋住段位 */const fitH=()=>{const h=$('#axHd'),m=$('#axModes');if(h&&m&&h.isConnected){const lr=L.getBoundingClientRect();m.style.top=Math.max(92,h.getBoundingClientRect().bottom-lr.top+10)+'px'}};fitH();setTimeout(fitH,250);if(!AX.__fitH){AX.__fitH=1;addEventListener('resize',()=>{const h=$('#axHd');if(h)setTimeout(()=>{const m=$('#axModes'),L2=h.parentNode;if(m&&L2){m.style.top=Math.max(92,h.getBoundingClientRect().bottom-L2.getBoundingClientRect().top+10)+'px'}},120)})}}$$('[data-p]',L).forEach(b=>b.onclick=()=>{snd('c');panel(b.dataset.p)})}
/* 英雄庫／寵物／題目範圍 面板 */
function skinRow(hid){const M=AX.M2();const ks=Object.keys(M.skins).filter(k=>AX.SKINS[k]);const cur=M.skin[hid]||'';return '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;align-items:center"><small style="color:#9fb8d8">🎨 造型</small><button type="button" data-sk="'+hid+'|" style="padding:2px 8px;border-radius:99px;font-size:12px;background:'+(cur?'rgba(255,255,255,.08)':'#00b4ff')+'">預設</button>'+(ks.length?ks.map(k=>{const c=AX.SKINS[k].c;return '<button type="button" data-sk="'+hid+'|'+k+'" style="padding:2px 8px;border-radius:99px;font-size:12px;background:'+(cur===k?'#00b4ff':'rgba(255,255,255,.08)')+';border-left:10px solid #'+c.c2.toString(16).padStart(6,'0')+'!important">'+E(AX.SKINS[k].nm)+'</button>'}).join(''):'<small style="color:#7f93b3">闖首領關、升段位、通行證可以拿到造型</small>')+'</div>'}
function panel(k){const L=layer();let ov=$('#axPn');if(ov)ov.remove();ov=document.createElement('div');ov.id='axPn';ov.className='glass';ov.style.cssText='position:absolute;left:14px;top:82px;bottom:14px;width:min(430px,calc(100% - 28px));padding:14px;overflow:auto;z-index:22;animation:axIn .3s both';L.appendChild(ov);
  const draw=()=>{const a=A();let h='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b class="tt" style="font-size:24px">'+(k==='heroes'?'🦸 英雄庫':k==='pets'?'🐾 我的寵物':'📚 題目範圍')+'</b><span>'+coinHTML()+' <button type="button" class="btn gray" data-c style="padding:6px 12px;margin-left:6px">返回</button></span></div>';
    if(k==='heroes'){h+=HEROES.map(x=>{const own=!!a.own[x.id],cur=a.hero===x.id,t=wtier(x.id);return '<div class="axhc'+(HUB.show===x.id?' on':'')+'" data-v="'+x.id+'" style="--hc:#'+x.c2.toString(16).padStart(6,'0')+'"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div><b style="font-size:18px">'+E(x.ti)+'・'+E(x.nm)+'</b> <small style="color:#9fb8d8">'+E(x.cls)+'</small><div style="font-size:12.5px;color:#cfe3ff">'+x.ski+' '+E(x.skn)+'：'+E(x.skd)+'</div>'
      +(own?'<div style="font-size:12.5px;color:'+WTC[t]+';font-weight:800">⚔ '+E(x.wn[t])+'（'+WTN[t]+'）技能 '+(1+t)+' 次・獎勵 ×'+WMUL[t]+'</div>'+skinRow(x.id):'')+'</div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">'
      +(own?(cur?'<span style="color:#2bff9a;font-weight:900">✔ 出戰中</span>':'<button type="button" class="btn green" data-use="'+x.id+'" style="padding:6px 12px">出戰</button>')+(t<2?'<button type="button" class="btn gold" data-up="'+x.id+'" style="padding:6px 10px;font-size:13px"'+(coins()<WCOST[t+1]?' disabled':'')+'>升級武器 ◆'+WCOST[t+1]+'</button>':'<span style="color:#ffcc33;font-size:12px;font-weight:900">★ 傳說武器</span>')
        :'<button type="button" class="btn gold" data-buy="'+x.id+'" style="padding:6px 12px"'+(coins()<x.cost?' disabled':'')+'>🔓 ◆'+x.cost+'</button>')+'</div></div></div>'}).join('')+'<p style="font-size:12.5px;color:#8fb3d9">點英雄可以在中間預覽。晶幣在各個模式答題就能賺到；武器升級後技能次數變多、獎勵變多，傳說武器還會長出光翼！</p>'}
    if(k==='pets'){const own=PETS.filter(p=>a.pets[p.id]);h+='<p style="font-size:13px;color:#cfe3ff;margin:0 0 8px">寵物會跟著英雄出戰，每一局晶幣獎勵加成：普通 +5%、稀有 +10%、史詩 +15%、傳說 +25%。寵物蛋要到<b>島嶼大亨</b>的孵化屋購買。</p>';
      h+=own.length?own.map(p=>'<div class="axhc" style="--hc:'+PR[p.r][1]+'"><div style="display:flex;justify-content:space-between;align-items:center"><div><b style="font-size:17px">'+E(p.nm)+'</b> <small style="color:'+PR[p.r][1]+';font-weight:900">'+PR[p.r][0]+'</small><div style="font-size:12.5px;color:#cfe3ff">晶幣 +'+Math.round(PR[p.r][2]*100)+'%・擁有 '+a.pets[p.id]+' 隻</div></div>'+(a.pet===p.id?'<span style="color:#2bff9a;font-weight:900">✔ 跟隨中</span>':'<button type="button" class="btn green" data-pet="'+p.id+'" style="padding:6px 12px">帶出門</button>')+'</div></div>').join(''):'<p style="color:#ffd86b;font-weight:800">還沒有寵物！去島嶼大亨的孵化屋孵一顆蛋吧 🥚</p>';
      h+='<div style="margin-top:10px;font-size:13px;color:#8fb3d9">圖鑑 '+own.length+' / '+PETS.length+'：'+PETS.map(p=>a.pets[p.id]?E(p.nm):'？？？').join('、')+'</div>'}
    if(k==='scope'){const U=scopeUnits();h+='<p style="font-size:13px;color:#cfe3ff;margin:0 0 8px">所有模式的題目都從這個群島的題庫抽出。可以選全部，或只練某一個單元：</p>'+'<button type="button" class="axhc'+(!a.scope?' on':'')+'" data-sc="" style="width:100%;text-align:left">📚 全部單元</button>'+U.map(u=>'<button type="button" class="axhc'+(a.scope===u.key?' on':'')+'" data-sc="'+E(u.key)+'" style="width:100%;text-align:left">第'+E(u.unit)+'單元・'+E(u.unit_t||u.t||'')+'</button>').join('')}
    ov.innerHTML=h;
    $('[data-c]',ov).onclick=()=>{ov.remove();if(HUB.show!==A().hero)placeHero(A().hero)};
    $$('[data-v]',ov).forEach(d=>d.onclick=e=>{if(e.target.closest('button'))return;placeHero(d.dataset.v);draw()});
    $$('[data-use]',ov).forEach(b=>b.onclick=()=>{a.hero=b.dataset.use;gsave();snd('r');placeHero(a.hero);draw();hubUI(layer());layer().appendChild(ov)});
    $$('[data-buy]',ov).forEach(b=>b.onclick=()=>{const x=HBY[b.dataset.buy];if(!spend(x.cost))return;a.own[x.id]=1;a.hero=x.id;gsave();snd('l');banner('新英雄解鎖！',x.ti+'・'+x.nm,'#'+x.c2.toString(16).padStart(6,'0'));placeHero(x.id);draw();hubUI(layer());layer().appendChild(ov)});
    $$('[data-up]',ov).forEach(b=>b.onclick=()=>{const id=b.dataset.up,t=wtier(id);if(!spend(WCOST[t+1]))return;a.wt[id]=t+1;gsave();snd('l');const x=HBY[id];banner('武器進化！',x.wn[t+1]+'（'+WTN[t+1]+'）',WTC[t+1]);placeHero(id);draw();hubUI(layer());layer().appendChild(ov)});
    $$('[data-sk]',ov).forEach(b=>b.onclick=()=>{const [hid,k]=b.dataset.sk.split('|');const M=AX.M2();if(k)M.skin[hid]=k;else delete M.skin[hid];gsave();snd('r');placeHero(hid);draw()});
    $$('[data-pet]',ov).forEach(b=>b.onclick=()=>{a.pet=b.dataset.pet;gsave();snd('r');placeHero(a.hero);draw()});
    $$('[data-sc]',ov).forEach(b=>b.onclick=()=>{a.scope=b.dataset.sc;gsave();snd('c');draw()})};
  if(!$('#axhcCSS')){const s=document.createElement('style');s.id='axhcCSS';s.textContent='#ax .axhc{display:block;margin:0 0 8px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(140,210,255,.22)!important;border-left:4px solid var(--hc,#00e5ff)!important;cursor:pointer;color:#fff;font:inherit;font-weight:800}#ax .axhc.on{background:rgba(0,200,255,.14);box-shadow:0 0 16px rgba(0,229,255,.35)}';document.head.appendChild(s)}
  draw()}
const HUBM={enter:hubEnter,update:hubUpdate,resize:()=>{layoutCam()},exit:()=>{const cv=$('#axc');cv.removeEventListener('pointerdown',HUB.pd);removeEventListener('pointermove',HUB.pm);removeEventListener('pointerup',HUB.pu);HUB.grp=null;HUB.hero=null}};
AX.hub=()=>setMode(HUBM);
AX.hubDot=function(){const d=$('#axAct .axdot');if(d)d.hidden=!(AX.pass&&AX.pass.claimable()>0)};
/* 開／關 */
AX.open=function(){el();root.hidden=false;if(!initR()){root.hidden=true;alert('這台裝置不支援 3D，沒辦法進入競技場');return}A();try{if(typeof isTeacher==='function'&&isTeacher()&&AX.teachFull)AX.teachFull()}catch(e){}start();AX.hub();try{if(window.bgm)bgm.stop()}catch(e){}};
AX.close=function(){setMode(null);stopR();root.hidden=true;try{AX.releaseR&&AX.releaseR()}catch(e){}try{gsave();if(window.refreshCard)refreshCard()}catch(e){}try{window.axHomesRefresh&&axHomesRefresh()}catch(e){}};
AX.play=function(k){if(lockInfo().locked&&!(k==='isl'&&AX.visit&&AX.visit.ax&&AX.visit.ax.tpl)){AX.hub();return}const m=AX.M&&AX.M[k];if(m){newGame();if(k!=='run')AX.daily=false;setMode(m)}};
AX.winBonus=function(k){const a=A();a.dly=a.dly||{};if(a.dly[k]===DAY())return '';a.dly[k]=DAY();AX.mainEnergy&&AX.mainEnergy(3);gsave();return '今日首勝：主遊戲寶箱能量 +3'};
/* 共用的結算畫面 */
AX.result=function(o){const L=layer();const d=document.createElement('div');d.className='glass res';
  d.innerHTML='<div style="font-size:13px;letter-spacing:4px;color:'+(o.col||'#00e5ff')+';font-weight:900">'+E(o.en||'RESULT')+'</div><h2 class="tt">'+E(o.title)+'</h2>'+(o.sub?'<div style="font-size:16px;color:#d6e8ff">'+o.sub+'</div>':'')
   +(o.stars!=null?AX.starHTML(o.stars):'')+(o.rew?'<div style="color:#ff9ad5;font-weight:900;margin:4px 0">🎁 '+o.rew+'</div>':'')+'<div class="rw">'+(o.rows||[]).map(r=>'<span>'+r+'</span>').join('')+'</div>'+(o.coin!=null?'<div style="font-size:28px;font-weight:900" class="coin"><i>◆</i>+'+o.coin+'</div>':'')+(o.extra||'')
   +'<div class="bt">'+(o.next?'<button type="button" class="btn gold" data-n>▶ 下一關（第 '+o.next+' 關）</button>':'')+'<button type="button" class="btn" data-a>🔁 '+(o.stage?'重玩這一關':'再玩一次')+'</button><button type="button" class="btn gray" data-h>🏠 回大廳</button></div>';
  L.appendChild(d);const nb=$('[data-n]',d);if(nb)nb.onclick=()=>{snd('c');AX.stage=o.next;AX.play(o.again)};$('[data-a]',d).onclick=()=>{snd('c');AX.play(o.again)};$('[data-h]',d).onclick=()=>{snd('c');AX.hub()};if(o.win)snd('l')};
AX.M={};

/* ================= 讓學生一直想回來：闖關、造型、稱號、頭像框、賽季通行證、世界 BOSS、排行榜、隱藏彩蛋 ================= */
const SKINS={
 neon:{nm:'霓虹電音',c:{c1:0x1a1a2e,c2:0x39ff14,c3:0x0d0d1a}},night:{nm:'暗夜幻影',c:{c1:0x1b1b24,c2:0xff2e63,c3:0x08080c}},steel:{nm:'鋼鐵戰魂',c:{c1:0x8a96a8,c2:0xff7a18,c3:0x2a2f38}},ember:{nm:'餘燼魔神',c:{c1:0x3a0f08,c2:0xff4500,c3:0x140402}},
 sakura:{nm:'櫻花武士',c:{c1:0xffb7d5,c2:0xff4d94,c3:0x3a1028}},jade:{nm:'翡翠森林',c:{c1:0x1f8a5a,c2:0xc6ff6b,c3:0x0f2a1c}},candy:{nm:'糖果派對',c:{c1:0xff8fd8,c2:0x7ef9ff,c3:0x5a2a7a}},rainbow:{nm:'彩虹獨角',c:{c1:0xf2f2ff,c2:0xff6bd6,c3:0x6a5cff}},
 ice:{nm:'冰晶極光',c:{c1:0x9fe8ff,c2:0xb388ff,c3:0x1d2b4f}},galaxy:{nm:'銀河星耀',c:{c1:0x2b1a6b,c2:0x7ef9ff,c3:0x0b0626}},thunder:{nm:'雷霆疾風',c:{c1:0x24324a,c2:0xfff23a,c3:0x10161f}},chrome:{nm:'極光鍍鉻',c:{c1:0xd9e2ec,c2:0x00ffd5,c3:0x404a57}},
 royal:{nm:'皇家騎士',c:{c1:0x2a3f9f,c2:0xffd23f,c3:0x141c40}},dragon:{nm:'赤焰龍魂',c:{c1:0x8b1010,c2:0xffa21a,c3:0x2a0505}},cosmic:{nm:'宇宙星神',c:{c1:0x14002e,c2:0xd16bff,c3:0x05000f}},gold:{nm:'黃金傳說',c:{c1:0xffc83d,c2:0xfff3b0,c3:0x5a3a00}},
 snow:{nm:'雪境遊俠',c:{c1:0xeef6ff,c2:0x5ad1ff,c3:0x34506e}},aurora:{nm:'極光王者',c:{c1:0x0e2a3a,c2:0x5bffb0,c3:0x07141c}},boss:{nm:'屠龍英雄',c:{c1:0x5a0f2a,c2:0xffd23f,c3:0x1a0410}}};
const TITLES={ext10:'撤離專家',ext20:'幽靈特務',egg10:'派對之星',egg20:'不倒蛋王',run10:'極速閃電',run20:'光速傳說',r3:'峽谷新星',r4:'峽谷霸主',r6:'傳說英雄',pass20:'賽季先鋒',pass30:'賽季王者',boss:'屠龍勇者',egg:'彩蛋獵人',first:'競技新人'};
const FRAMES={base:['基本框','#5a6b85'],frost:['冰晶框','#7fdcff'],flame:['烈焰框','#ff7a18'],aurora:['極光框','#5bffb0'],gold:['黃金框','#ffcc33'],boss:['龍王框','#ff3d5a'],secret:['祕密框','#c77dff']};
const STG_SKIN={ext:{5:'neon',10:'night',15:'steel',20:'ember'},egg:{5:'sakura',10:'jade',15:'candy',20:'rainbow'},run:{5:'ice',10:'galaxy',15:'thunder',20:'chrome'}};
const RANK_REW={2:['royal',null],3:['dragon','r3'],4:['galaxy','r4'],5:['cosmic',null],6:['gold','r6']};
const MAXST=20;
Object.assign(AX,{SKINS,TITLES,FRAMES});
function M2(){const a=A();a.stg=a.stg||{};['ext','egg','run'].forEach(k=>{a.stg[k]=a.stg[k]||{max:1,s:{}}});a.skins=a.skins||{};a.skin=a.skin||{};a.titles=a.titles||{};a.frames=a.frames||{base:1};a.frame=a.frame||'base';a.secret=a.secret||{};a.bossC=a.bossC||{};a.dly=a.dly||{};return a}
/* 主遊戲獎勵：直接送一件主遊戲裝備（跟寶箱一樣） */
function mainGear(r,why){try{if(typeof chestPick==='function'&&typeof chestGive==='function'){const g=chestPick(r);if(g){chestGive(g,why);return true}}}catch(e){}return false}
function mainEnergy(n){try{if(typeof chestAdd==='function')chestAdd(n)}catch(e){}}
function giveSkin(k,why){const a=M2();if(!SKINS[k]||a.skins[k])return false;a.skins[k]=1;gsave();setTimeout(()=>banner('🎨 新造型：'+SKINS[k].nm,why||'可以在英雄庫換上','#ff6bd6'),400);return true}
function giveTitle(k){const a=M2();if(!TITLES[k]||a.titles[k])return false;a.titles[k]=1;if(!a.title){a.title=k;a.tn=TITLES[k]}gsave();toast('🏅 獲得稱號「'+TITLES[k]+'」','#ffd23f');return true}
function giveFrame(k){const a=M2();if(!FRAMES[k]||a.frames[k])return false;a.frames[k]=1;gsave();toast('🖼 獲得頭像框「'+FRAMES[k][0]+'」','#7fdcff');return true}
Object.assign(AX,{giveSkin,giveTitle,giveFrame,mainGear,mainEnergy,M2});
/* 英雄套用造型 */
AX.skinned=function(h){const a=M2();const k=a.skin[h.id];return k&&SKINS[k]&&a.skins[k]?Object.assign({},h,SKINS[k].c,{skinK:k}):h};

/* ---------- 闖關（撤離行動、蛋蛋淘汰賽、極速挑戰各 20 關，每 5 關是首領關）---------- */
const SNAME={ext:'撤離行動',egg:'蛋蛋淘汰賽',run:'極速挑戰'};
const STAR_RULE={ext:['成功撤離','帶出物資達到目標值','而且一滴血都沒扣'],egg:['進入前 3 名','拿下冠軍','冠軍＋答對率 90% 以上'],run:['抵達終點','拿到金牌以上','拿到鑽石獎牌']};
function stageUI(mk){const a=M2(),S=a.stg[mk];const L=layer();let ov=$('#axPn');if(ov)ov.remove();ov=document.createElement('div');ov.id='axPn';ov.className='glass';ov.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(760px,calc(100% - 20px));max-height:calc(100% - 20px);padding:16px;overflow:auto;z-index:22;animation:axPop .35s both';L.appendChild(ov);
  const tot=Object.values(S.s).reduce((x,y)=>x+y,0);let sel=Math.min(S.max,MAXST);
  const drawS=()=>{let h='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><b class="tt" style="font-size:26px">'+E(SNAME[mk])+'・闖關</b><span style="font-weight:900;color:#ffd86b">★ '+tot+' / '+MAXST*3+'</span><button type="button" class="btn gray" data-c style="padding:6px 12px">返回</button></div>'
   +'<div style="font-size:13px;color:#cfe3ff;margin:4px 0 10px">⭐ 星星：'+STAR_RULE[mk].map((t,i)=>'★'.repeat(i+1)+' '+t).join('　')+'<br>👑 每 5 關是<b style="color:#ff6b81">首領關</b>，第一次打贏送<b>限定造型</b>＋<b>主遊戲裝備</b>！</div>'
   +'<div class="axst">'+Array.from({length:MAXST},(_,i)=>{const n=i+1,st=S.s[n]||0,lock=n>S.max,boss=n%5===0;return '<button type="button" data-n="'+n+'" class="'+(lock?'lk ':'')+(boss?'bs ':'')+(n===sel?'on':'')+'"'+(lock?' disabled':'')+'><b>'+(lock?'🔒':boss?'👑':'')+n+'</b><i>'+(lock?'':'★'.repeat(st)+'<u>'+'★'.repeat(3-st)+'</u>')+'</i></button>'}).join('')+'</div>';
   const bs=sel%5===0,rk=STG_SKIN[mk][sel];
   h+='<div class="glass" style="margin-top:10px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><b style="font-size:20px">第 '+sel+' 關'+(bs?' 👑 首領關':'')+'</b><div style="font-size:13px;color:#cfe3ff">'+stageDesc(mk,sel)+'</div>'+(bs&&rk?'<div style="font-size:13px;color:#ff9ad5;font-weight:800">🎁 首通獎勵：造型「'+SKINS[rk].nm+'」'+(sel>=10?'＋稱號「'+TITLES[mk+(sel>=20?'20':'10')]+'」':'')+'＋主遊戲'+(sel>=20?'傳說':sel>=10?'史詩':'稀有')+'裝備'+(M2().skins[rk]?'（已領取）':'')+'</div>':'<div style="font-size:12.5px;color:#ffd86b">首次通關 ◆'+(50+sel*10)+'・三星再 ◆50</div>')+'</div><button type="button" class="btn gold" data-go style="font-size:19px;padding:12px 26px">▶ 開始挑戰</button></div>';
   ov.innerHTML=h;$('[data-c]',ov).onclick=()=>ov.remove();$$('[data-n]',ov).forEach(b=>b.onclick=()=>{sel=+b.dataset.n;snd('c');drawS()});$('[data-go]',ov).onclick=()=>{snd('c');AX.stage=sel;AX.play(mk)}};
  if(!$('#axstCSS')){const s=document.createElement('style');s.id='axstCSS';s.textContent='#ax .axst{display:grid;grid-template-columns:repeat(10,1fr);gap:7px}@media (max-width:640px){#ax .axst{grid-template-columns:repeat(5,1fr)}}#ax .axst button{aspect-ratio:1;border-radius:12px;background:rgba(255,255,255,.07);border:1.5px solid rgba(140,210,255,.35)!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:48px}#ax .axst b{font-size:17px}#ax .axst i{font-style:normal;font-size:11px;color:#ffd23f;letter-spacing:-1px}#ax .axst i u{text-decoration:none;opacity:.25}#ax .axst .bs{border-color:#ff6b81!important;background:rgba(255,60,100,.14)}#ax .axst .on{box-shadow:0 0 0 2px #00e5ff,0 0 18px rgba(0,229,255,.6);background:rgba(0,200,255,.2)}#ax .axst .lk{opacity:.4}';document.head.appendChild(s)}
  drawS()}
function stageDesc(mk,n){if(mk==='ext')return '無人機 '+(Math.min(14,4+Math.floor(n/2))+(n%5===0?2:0))+' 架・限時 '+Math.round(Math.max(150,225-n*4)/60*10)/10+' 分鐘・目標物資 ◆'+(170+n*20)+(n%5===0?'・<b>首領無人機守住撤離點</b>':'');
  if(mk==='egg')return '電腦對手答對率約 '+Math.round(Math.min(.96,.78+n*.012)*100)+'%・答題時間更短'+(n%5===0?'・<b>巨無霸蛋王登場、橫桿更多</b>':'');
  return Math.min(18,9+Math.floor(n/2))+' 道關卡門・獎牌標準更嚴格'+(n%5===0?'・<b>最後是要連對 2 題的首領門</b>':'')}
AX.stageUI=stageUI;
/* 通關結算：回傳獎勵說明 */
AX.stageClear=function(mk,n,stars){const a=M2(),S=a.stg[mk];if(!n)return '';const old=S.s[n]||0;let msg=[];
  if(stars>0){if(!old){const c=Math.round((50+n*10)*gainMul());addCoin(c);msg.push('首次通關 ◆'+c);if(n>=S.max&&n<MAXST)S.max=n+1}
    if(stars===3&&old<3){addCoin(50);msg.push('三星 ◆50')}if(stars>old){S.s[n]=stars;AX.pass&&AX.pass.ev('stars',stars-old)}
    if(n%5===0&&!old){const sk=STG_SKIN[mk][n];if(sk&&giveSkin(sk,SNAME[mk]+'第 '+n+' 關首領獎勵'))msg.push('🎨 造型「'+SKINS[sk].nm+'」');if(n>=10)giveTitle(mk+(n>=20?'20':'10'));
      if(mainGear(n>=20?'l':n>=10?'e':'r','👑 競技場首領關獎勵！'))msg.push('🎁 主遊戲裝備');if(n===20)giveFrame(mk==='ext'?'flame':mk==='egg'?'aurora':'frost')}}
  gsave();return msg.join('・')};
AX.starHTML=st=>'<div style="font-size:42px;letter-spacing:6px;margin:4px 0;filter:drop-shadow(0 0 10px #ffb300)">'+[0,1,2].map(i=>'<span style="color:'+(i<st?'#ffd23f':'rgba(255,255,255,.18)')+';display:inline-block;animation:axPop .4s '+(i*.25)+'s both">★</span>').join('')+'</div>';
/* 段位升級獎勵 */
AX.rankReward=function(i0,i1){if(i1<=i0)return;for(let i=i0+1;i<=i1;i++){const r=RANK_REW[i];if(r){if(r[0])giveSkin(r[0],'晉升'+RANKS[i][0]+'獎勵');if(r[1])giveTitle(r[1])}mainGear(i>=5?'l':i>=3?'e':'r','⚔️ 峽谷推塔晉升'+RANKS[i][0]+'！')}};

/* ---------- 🎫 賽季通行證（每月一季）＋每日／每週任務 ---------- */
const DLIST=[['ok15','答對 15 題','ok',15,60],['m3','答對 3 題配合題','t_match',3,50],['d3','答對 3 題拖拉填空','t_drag',3,50],['r2','答對 2 題閱讀素養','t_read',2,50],['sim2','答對 2 題「類似題」','sim',2,60],['c5','連擊達到 5','combo',5,50],
 ['ext1','成功撤離 1 次','extOk',1,60],['egg1','淘汰賽進前 3 名','eggTop3',1,60],['moba1','峽谷推塔贏 1 場','mobaWin',1,60],['run1','極速挑戰拿到金牌以上','runGold',1,60],['isl1','島嶼收成 1 次','harvest',1,30],['boss1','對世界 BOSS 造成 50 傷害','bossDmg',50,60]];
const WLIST=[['wok','本週答對 120 題','ok',120,220],['wst','本週闖關拿到 12 顆星','stars',12,200],['wmo','本週推塔贏 4 場','mobaWin',4,200],['wbo','本週對世界 BOSS 造成 250 傷害','bossDmg',250,220],['wsim','本週答對 15 題類似題','sim',15,200]];
const TIERN=30,TXP=100;
function seasonKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)}
function seasonName(){const m=new Date().getMonth()+1;return ({12:'❄️ 冰雪賽季',1:'🧧 新春賽季',2:'🌸 春櫻賽季',3:'🌱 萌芽賽季',4:'🌧 雨林賽季',5:'🌊 海洋賽季',6:'☀️ 盛夏賽季',7:'🏝 海島賽季',8:'🌌 星空賽季',9:'🍂 秋風賽季',10:'🎃 南瓜賽季',11:'🍁 楓紅賽季'})[m]}
function weekKey(){const d=new Date();const j=new Date(d.getFullYear(),0,1);return d.getFullYear()+'w'+Math.ceil(((d-j)/864e5+j.getDay()+1)/7)}
function tierRew(t){if(t===30)return ['skin','aurora'];if(t===10)return ['skin','snow'];if(t===20)return ['title','pass20'];if(t===5)return ['frame','frost'];if(t===15)return ['frame','gold'];if(t===25)return ['frame','flame'];if(t===8||t===16||t===24)return ['gear',t===24?'e':'r'];if(t===28)return ['gear','e'];if(t%3===0)return ['egg',1];return ['coin',60+t*5]}
function rewTxt(r){return r[0]==='skin'?'🎨 造型「'+SKINS[r[1]].nm+'」':r[0]==='title'?'🏅 稱號「'+TITLES[r[1]]+'」':r[0]==='frame'?'🖼 '+FRAMES[r[1]][0]:r[0]==='gear'?'🎁 主遊戲'+(r[1]==='e'?'史詩':'稀有')+'裝備':r[0]==='egg'?'🥚 寵物蛋（普通）':'◆'+r[1]}
function P0(){const a=M2();const sk=seasonKey();if(!a.pass||a.pass.s!==sk)a.pass={s:sk,xp:0,cl:{}};const p=a.pass;const d=DAY(),wk=weekKey();
  if(!p.d||p.d.day!==d){const seed=d%97;const pool=DLIST.slice();const pickd=[];let r=seed;while(pickd.length<4){r=(r*31+7)%pool.length;const it=pool.splice(r%pool.length,1)[0];if(it)pickd.push(it[0])}p.d={day:d,ids:pickd,m:{},dn:{}}}
  if(!p.w||p.w.wk!==wk)p.w={wk,m:{},dn:{}};return p}
const PASS={
  ev(k,n){if(n===0)return;n=n||1;const p=P0();let lv0=Math.floor(p.xp/TXP);
    const upd=(L,ids,B,label)=>{ids.forEach(id=>{const it=L.find(z=>z[0]===id);if(!it||it[2]!==k||B.dn[id])return;B.m[id]=k==='combo'?Math.max(B.m[id]||0,n):(B.m[id]||0)+n;if(B.m[id]>=it[3]){B.dn[id]=1;p.xp+=it[4];toast('✅ '+label+'完成：'+it[1]+'（通行證 +'+it[4]+'）','#2bff9a');snd('r')}})};
    upd(DLIST,p.d.ids,p.d,'每日任務');upd(WLIST,WLIST.map(z=>z[0]),p.w,'每週任務');
    const lv1=Math.floor(p.xp/TXP);if(lv1>lv0&&lv0<TIERN)setTimeout(()=>banner('通行證升級！','第 '+Math.min(TIERN,lv1)+' 級・快去領獎勵','#ffd23f'),900);gsave();AX.hubDot&&AX.hubDot()},
  onAnswer(o){if(!o.ok)return;this.ev('ok');this.ev('t_'+o.type);if(o.q&&o.q.sim)this.ev('sim');this.ev('combo',G.combo)},
  claimable(){const p=P0();const lv=Math.min(TIERN,Math.floor(p.xp/TXP));let n=0;for(let t=1;t<=lv;t++)if(!p.cl[t])n++;return n},
  claim(t){const p=P0();if(p.cl[t]||Math.floor(p.xp/TXP)<t)return;p.cl[t]=1;const r=tierRew(t);
    if(r[0]==='coin')addCoin(r[1]);else if(r[0]==='skin')giveSkin(r[1],'賽季通行證第 '+t+' 級');else if(r[0]==='title')giveTitle(r[1]);else if(r[0]==='frame')giveFrame(r[1]);else if(r[0]==='gear')mainGear(r[1],'🎫 賽季通行證第 '+t+' 級獎勵！');else if(r[0]==='egg'){const P=pick(PETS.filter(z=>z.r==='c'||z.r==='r'));const a=A();a.pets[P.id]=(a.pets[P.id]||0)+1;if(!a.pet)a.pet=P.id;toast('🥚 孵出 '+P.nm+'！','#ffd23f')}
    if(t===30)giveTitle('pass30');snd('l');gsave()}};
AX.pass=PASS;
function passUI(){const L=layer();let ov=$('#axPn');if(ov)ov.remove();ov=document.createElement('div');ov.id='axPn';ov.className='glass';ov.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(860px,calc(100% - 20px));max-height:calc(100% - 20px);padding:16px;overflow:auto;z-index:22;animation:axPop .35s both';L.appendChild(ov);
  const drawP=()=>{const p=P0();const lv=Math.min(TIERN,Math.floor(p.xp/TXP)),into=p.xp%TXP;const dleft=Math.max(0,Math.ceil((new Date(new Date().getFullYear(),new Date().getMonth()+1,1)-new Date())/864e5));
    const ms=(L,ids,B)=>ids.map(id=>{const it=L.find(z=>z[0]===id);if(!it)return '';const v=Math.min(it[3],B.m[id]||0),dn=B.dn[id];return '<div class="axms'+(dn?' dn':'')+'"><span>'+(dn?'✅':'🎯')+' '+E(it[1])+'</span><i><u style="width:'+(v/it[3]*100)+'%"></u></i><small>'+v+'/'+it[3]+'・+'+it[4]+'</small></div>'}).join('');
    ov.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><b class="tt" style="font-size:26px">🎫 '+seasonName()+'通行證</b><span style="color:#cfe3ff;font-size:13px">賽季剩 '+dleft+' 天</span><button type="button" class="btn gray" data-c style="padding:6px 12px">返回</button></div>'
     +'<div style="display:flex;align-items:center;gap:10px;margin:8px 0"><b style="font-size:30px;color:#ffd23f">Lv.'+lv+'</b><div style="flex:1;height:14px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden"><div style="height:100%;width:'+(lv>=TIERN?100:into/TXP*100)+'%;background:linear-gradient(90deg,#ffcf3a,#ff7a18);box-shadow:0 0 12px #ffb300"></div></div><span style="font-weight:900">'+(lv>=TIERN?'MAX':into+'/'+TXP)+'</span></div>'
     +'<div class="axtr">'+Array.from({length:TIERN},(_,i)=>{const t=i+1,r=tierRew(t),got=p.cl[t],can=!got&&t<=lv,big=['skin','title','frame','gear'].includes(r[0]);return '<button type="button" data-t="'+t+'" class="'+(got?'got ':'')+(can?'can ':'')+(big?'big':'')+'"'+(can?'':' disabled')+'><small>Lv.'+t+'</small><b>'+rewTxt(r)+'</b><em>'+(got?'✔ 已領':can?'點我領取':'🔒')+'</em></button>'}).join('')+'</div>'
     +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px" class="axmw"><div><b style="font-size:17px">☀️ 每日任務</b><small style="color:#8fb3d9"> 每天換新</small>'+ms(DLIST,p.d.ids,p.d)+'</div><div><b style="font-size:17px">📅 每週任務</b>'+ms(WLIST,WLIST.map(z=>z[0]),p.w)+'</div></div>'
     +'<p style="font-size:12.5px;color:#8fb3d9;margin:10px 0 0">完成任務拿通行證經驗，升級領獎勵：晶幣、寵物蛋、限定造型、頭像框、稱號，還有<b style="color:#ffd86b">主遊戲的裝備</b>！每個月換新賽季。</p>';
    $('[data-c]',ov).onclick=()=>{ov.remove();AX.hub()};$$('[data-t]',ov).forEach(b=>b.onclick=()=>{PASS.claim(+b.dataset.t);drawP()});
    const tr=$('.axtr',ov);const first=tr.querySelector('.can')||tr.children[Math.max(0,lv-2)];if(first)tr.scrollLeft=first.offsetLeft-20};
  if(!$('#axpCSS')){const s=document.createElement('style');s.id='axpCSS';s.textContent='#ax .axtr{display:flex;gap:8px;overflow-x:auto;padding:6px 2px 10px;scroll-behavior:smooth}#ax .axtr button{flex:none;width:112px;min-height:108px;border-radius:12px;padding:8px;background:rgba(255,255,255,.06);border:1.5px solid rgba(140,210,255,.25)!important;display:flex;flex-direction:column;gap:4px;justify-content:space-between;text-align:center}#ax .axtr small{color:#8fb3d9;font-weight:900}#ax .axtr b{font-size:13px;line-height:1.3}#ax .axtr em{font-style:normal;font-size:12px;color:#9fb8d8}#ax .axtr .big{border-color:rgba(255,120,210,.6)!important;background:rgba(255,80,200,.1)}#ax .axtr .can{border-color:#ffd23f!important;box-shadow:0 0 16px rgba(255,210,60,.6);animation:axGlow 1.2s infinite alternate}#ax .axtr .can em{color:#ffd23f;font-weight:900}#ax .axtr .got{opacity:.45}@keyframes axGlow{to{box-shadow:0 0 26px rgba(255,210,60,.9)}}#ax .axms{display:grid;grid-template-columns:1fr 90px;gap:2px 8px;align-items:center;margin-top:7px;font-size:14px;font-weight:800}#ax .axms i{grid-column:1/3;height:7px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;order:3}#ax .axms i u{display:block;height:100%;background:linear-gradient(90deg,#2bff9a,#00d0ff)}#ax .axms small{text-align:right;color:#ffd86b}#ax .axms.dn{opacity:.6}@media (max-width:640px){#ax .axmw{grid-template-columns:1fr!important}}';document.head.appendChild(s)}
  drawP()}
AX.passUI=passUI;

/* ---------- 🥚 隱藏彩蛋 ---------- */
const SECRETS={hub:['大廳的祕密','（提示：競技場的大標題好像可以點…）',60],ext:['廢墟裡的祕密寶箱','（提示：撤離行動地圖上有一個不會發光的箱子）',100],egg:['金色氣球','（提示：淘汰賽場邊有一顆特別的氣球）',100],run:['跑道上的流星','（提示：極速挑戰時抬頭看看天空）',100],isl:['黃金蘑菇','（提示：浮空島上偶爾會長出來）',100],boss:['BOSS 的弱點','（提示：世界 BOSS 的頭頂…）',120]};
AX.secret=function(k){const a=M2();if(a.secret[k])return false;a.secret[k]=Date.now();const s=SECRETS[k];addCoin(s[2]);gsave();snd('l');banner('🥚 發現隱藏彩蛋！',s[0]+'・◆'+s[2],'#c77dff');PASS.ev('egg');
  if(Object.keys(a.secret).length>=Object.keys(SECRETS).length){giveTitle('egg');giveFrame('secret')}else if(Object.keys(a.secret).length===3)giveFrame('secret');return true};
function eggsUI(){const a=M2();const L=layer();let ov=$('#axPn');if(ov)ov.remove();ov=document.createElement('div');ov.id='axPn';ov.className='glass';ov.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100% - 20px));max-height:calc(100% - 20px);padding:16px;overflow:auto;z-index:22;animation:axPop .35s both';L.appendChild(ov);
  const ks=Object.keys(SECRETS),n=ks.filter(k=>a.secret[k]).length;
  const drawE=()=>{const tl=Object.keys(a.titles),fr=Object.keys(a.frames);
   ov.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b class="tt" style="font-size:24px">🏅 稱號・頭像框・彩蛋</b><button type="button" class="btn gray" data-c style="padding:6px 12px">返回</button></div>'
   +'<div style="margin-top:8px"><b>🏅 我的稱號</b>（點一下戴上）<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'+(tl.length?tl.map(k=>'<button type="button" class="axhc'+(a.title===k?' on':'')+'" data-ti="'+k+'" style="margin:0">'+E(TITLES[k])+'</button>').join(''):'<span style="color:#8fb3d9">還沒有稱號：打贏首領關、晉升段位、通行證都拿得到！</span>')+'</div></div>'
   +'<div style="margin-top:12px"><b>🖼 頭像框</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">'+Object.keys(FRAMES).map(k=>{const own=a.frames[k];return '<button type="button" data-fr="'+k+'" '+(own?'':'disabled ')+'style="width:74px;padding:6px 4px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(140,210,255,.25)!important;opacity:'+(own?1:.35)+'">'+avatarHTML(k,42)+'<div style="font-size:11px;margin-top:2px">'+E(FRAMES[k][0])+(a.frame===k?' ✔':'')+'</div></button>'}).join('')+'</div></div>'
   +'<div style="margin-top:12px"><b>🥚 隱藏彩蛋 '+n+' / '+ks.length+'</b><div style="font-size:13px;color:#cfe3ff;margin-top:4px">'+ks.map(k=>a.secret[k]?'<div>✅ '+E(SECRETS[k][0])+'</div>':'<div style="color:#8fb3d9">❓ ？？？ '+E(SECRETS[k][1])+'</div>').join('')+'</div><div style="font-size:12.5px;color:#ffd86b;margin-top:4px">找到 3 個送「祕密框」，全部找到送稱號「彩蛋獵人」！</div></div>';
   $('[data-c]',ov).onclick=()=>{ov.remove();AX.hub()};$$('[data-ti]',ov).forEach(b=>b.onclick=()=>{a.title=b.dataset.ti;a.tn=TITLES[a.title]||'';gsave();snd('c');drawE()});$$('[data-fr]',ov).forEach(b=>b.onclick=()=>{a.frame=b.dataset.fr;gsave();snd('c');drawE()})};drawE()}
AX.eggsUI=eggsUI;
function avatarHTML(fk,sz){const f=FRAMES[fk]||FRAMES.base,h=hero();const c='#'+h.c2.toString(16).padStart(6,'0');sz=sz||46;
  return '<span style="display:inline-grid;place-items:center;width:'+sz+'px;height:'+sz+'px;border-radius:50%;background:radial-gradient(circle at 35% 30%,'+c+',#0a1022 70%);border:3px solid '+f[1]+';box-shadow:0 0 12px '+f[1]+(fk==='gold'||fk==='boss'||fk==='secret'?',0 0 22px '+f[1]:'')+';font-size:'+(sz*.48)+'px">'+h.ski+'</span>'}
AX.avatarHTML=avatarHTML;

/* ---------- 雲端（全班世界 BOSS、今日排行榜）---------- */
function sess(){try{return typeof cSess==='function'?cSess():null}catch(e){return null}}
async function api(o){const S=sess();let url='';try{url=(typeof CLOUD_URL!=='undefined'&&CLOUD_URL)||''}catch(e){}if(!S||!S.cls||!url||typeof cPost!=='function')return null;try{const r=await cPost(Object.assign({cls:S.cls,seat:S.seat,pin:S.pin,w:window.WKEY||'nature'},o));return r&&r.ok?r:null}catch(e){return null}}
AX.api=api;AX.sess=sess;

/* ================= 模式一：撤離行動 ================= */
(function(){
const LOOT={c:[['廢電線',8],['螺絲零件包',10],['舊電池',12],['破損晶片',14]],r:[['磁鐵模組',25],['礦石樣本',28],['濾水芯',30]],e:[['量子電池',55],['晶體核心',65],['無人機引擎',70]],l:[['黑盒子資料',140],['星核碎片',180]]};
const CR={c:[0xd8e6f5,'普通','#d8e6f5'],r:[0x3fa9ff,'稀有','#3fa9ff'],e:[0xb45cff,'史詩','#c77dff'],l:[0xffb300,'傳說','#ffcc33']};
const X={};AX._X=X;const B=33,BAG=8;let TOTAL=240;const EXP=[[-B+4,-B+4],[B-4,-B+4],[B-4,B-6]];
function obst(x,z,w,d,h,mat,sc){const m=M(new T.BoxGeometry(w,h,d),mat);m.position.set(x,h/2,z);sc.add(m);X.obs.push({x,z,hw:w/2,hd:d/2});return m}
function free(x,z,r){if(Math.abs(x)>B-2||Math.abs(z)>B-2)return false;return !X.obs.some(o=>Math.abs(x-o.x)<o.hw+r&&Math.abs(z-o.z)<o.hd+r)}
function enter(L){const SG=X.sg=AX.stage||1;TOTAL=Math.max(150,225-SG*4);X.target=170+SG*20;X.bossSt=SG%5===0;const sc=new T.Scene();sc.background=new T.Color(0x070b18);sc.fog=new T.Fog(0x070b18,34,80);X.sc=sc;X.obs=[];X.crates=[];X.drones=[];X.bag=[];X.hp=3;X.t=TOTAL;X.state='play';X.busy=false;X.keys={};X.tgt=null;X.ex=0;X.kills=0;X.alarm=0;
  const cam=new T.PerspectiveCamera(50,innerWidth/innerHeight,0.1,200);X.cam=cam;
  sc.add(new T.HemisphereLight(0x7a98d8,0x201810,1.0));const moon=new T.DirectionalLight(0xc8d8ff,1.05);moon.position.set(-12,24,8);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);const sc2=moon.shadow.camera;sc2.left=-26;sc2.right=26;sc2.top=26;sc2.bottom=-26;sc2.far=80;sc.add(moon);sc.add(moon.target);X.moon=moon;
  const gt=noiseTex('#1b1f27',.07,3000);gt.repeat.set(10,10);const gr=M(new T.PlaneGeometry(B*2+20,B*2+20),MS(0xffffff,{map:gt,roughness:.95,metalness:0}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;sc.add(gr);X.ground=gr;
  /* 道路標線 */
  for(let i=-B;i<B;i+=4){const l=M(new T.PlaneGeometry(.3,1.8),BS(0xd8b23a),false);l.rotation.x=-Math.PI/2;l.position.set(0,.02,i);sc.add(l);const l2=l.clone();l2.rotation.z=Math.PI/2;l2.position.set(i,.02,0);sc.add(l2)}
  /* 圍牆 */
  const wm=MS(0x3a404a,{roughness:.9});[[0,-B-1,B*2+4,1],[0,B+1,B*2+4,1],[-B-1,0,1,B*2+4],[B+1,0,1,B*2+4]].forEach(w=>obst(w[0],w[1],w[2],w[3],3,wm,sc));
  /* 貨櫃、廢墟、油桶 */
  const CC=[0x9c3b2b,0x1f6f78,0xc99a2e,0x3b5b8c,0x5c6b3a,0x7a3d6b];const ribT=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,64);for(let i=0;i<128;i+=10){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(i,0,3,64);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(i+3,0,1,64)}x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,0,128,4);x.fillRect(0,60,128,4);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,1);return t})();const CMT=CC.map(c=>MS(c,{roughness:.6,metalness:.4,map:ribT}));
  for(let gx=-3;gx<=3;gx++)for(let gz=-3;gz<=3;gz++){const cx=gx*9.4,cz=gz*9.4;if(Math.abs(gx)<1&&gz>=2||(gx===0&&gz===0)||Math.abs(cx)<3||Math.abs(cz)<3)continue;if(Math.random()<.28||EXP.some(e=>Math.hypot(e[0]-cx,e[1]-cz)<8))continue;
    const kind=Math.random();if(kind<.6){const rot=Math.random()<.5;const w=rot?2.5:6,d=rot?6:2.5;const ci=ri(0,CC.length-1);const m=CMT[ci];const ox=cx+rnd(-2,2),oz=cz+rnd(-2,2);obst(ox,oz,w,d,2.6,m,sc);
        if(Math.random()<.45){const m2=CMT[ri(0,CC.length-1)];const c2=M(new T.BoxGeometry(w,2.6,d),m2);c2.position.set(ox,3.9,oz);c2.rotation.y=rnd(-.15,.15);sc.add(c2)}}
    else if(kind<.85){const m=MS(0x4b4f57,{roughness:.95});const ox=cx+rnd(-2,2),oz=cz+rnd(-2,2);obst(ox,oz,rnd(3,5),.8,rnd(1.6,3.2),m,sc);obst(ox+rnd(-1,1),oz+1.8,.8,rnd(2,3.5),rnd(1.2,2.4),m,sc)}
    else{for(let b=0;b<3;b++){const bx=cx+rnd(-2.5,2.5),bz=cz+rnd(-2.5,2.5);const br=M(new T.CylinderGeometry(.5,.5,1.2,14),MS(pick([0x1f6f78,0x9c3b2b,0xc99a2e]),{metalness:.5,roughness:.4}));br.position.set(bx,.6,bz);sc.add(br);X.obs.push({x:bx,z:bz,hw:.5,hd:.5})}}}
  /* 路燈 */
  let pls=0;[[-6,-6],[6,6],[-6,14],[14,-14],[-20,8],[20,20],[-24,-22]].forEach(([x,z])=>{const p=M(new T.CylinderGeometry(.08,.1,6,8),MS(0x2a2f38,{metalness:.7}));p.position.set(x,3,z);sc.add(p);const hd=M(new T.BoxGeometry(.9,.15,.35),GL(0xffd27a,2),false);hd.position.set(x+.35,6,z);sc.add(hd);
    if(pls<4){const pl=new T.PointLight(0xffc870,1.4,16,1.6);pl.position.set(x+.35,5.6,z);sc.add(pl);pls++}const gl=M(new T.CircleGeometry(3.2,24),new T.MeshBasicMaterial({color:0xffc870,transparent:true,opacity:.08,depthWrite:false}),false);gl.rotation.x=-Math.PI/2;gl.position.set(x+.35,.03,z);sc.add(gl)});
  /* 撤離點 */
  X.exits=EXP.map(([x,z])=>{const g=new T.Group();g.position.set(x,0,z);const pad=M(new T.CylinderGeometry(2.6,2.6,.12,40),MS(0x0a2a1a,{metalness:.5}));pad.position.y=.06;g.add(pad);
    const rg=M(new T.TorusGeometry(2.5,.07,8,48),GL(0x2bff9a,2.4),false);rg.rotation.x=Math.PI/2;rg.position.y=.14;g.add(rg);const bm=M(new T.CylinderGeometry(2.4,2.4,30,32,1,true),new T.MeshBasicMaterial({color:0x2bff9a,transparent:true,opacity:.09,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}),false);bm.position.y=15;g.add(bm);
    const lb=label('撤離點',{color:'#7dffb8',glow:'#2bff9a',size:1.1,depth:false});lb.position.y=4;g.add(lb);const H=M(new T.CylinderGeometry(.35,.35,.06,6),GL(0x2bff9a,1.5),false);H.position.y=.16;g.add(H);sc.add(g);
    return {g,x,z,rg}});
  /* 物資箱 */
  const tiers=['l','l','e','e','e','r','r','r','r','c','c','c','c','c'];
  tiers.forEach(t=>{let x,z,k=0;do{x=rnd(-B+3,B-3);z=rnd(-B+3,B-6);k++}while((!free(x,z,1.4)||Math.hypot(x,z-(B-4))<8||X.crates.some(c=>Math.hypot(c.x-x,c.z-z)<6))&&k<300);
    const g=new T.Group();g.position.set(x,0,z);g.rotation.y=rnd(0,6);const col=CR[t][0];
    const bx=M(new T.BoxGeometry(1.3,.8,.9),MS(t==='l'?0x3a2a08:0x1b2433,{metalness:.7,roughness:.35}));bx.position.y=.4;g.add(bx);
    const lid=new T.Group();lid.position.set(0,.8,-.45);g.add(lid);const lm=M(new T.BoxGeometry(1.34,.16,.94),MS(t==='l'?0x5a4210:0x26324a,{metalness:.7,roughness:.3}));lm.position.set(0,.08,.47);lid.add(lm);
    [[0,.42,.46,1.32,.06,.02],[0,.42,-.46,1.32,.06,.02],[.66,.42,0,.02,.06,.9],[-.66,.42,0,.02,.06,.9]].forEach(a=>{const s=M(new T.BoxGeometry(a[3],a[4],a[5]),GL(col,2),false);s.position.set(a[0],a[1],a[2]);g.add(s)});
    const lk=M(new T.BoxGeometry(.2,.22,.06),GL(col,2.2),false);lk.position.set(0,.6,.47);g.add(lk);
    const bm=M(new T.CylinderGeometry(.5,.5,t==='l'?18:10,16,1,true),new T.MeshBasicMaterial({color:col,transparent:true,opacity:t==='l'?.16:.1,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}),false);bm.position.y=(t==='l'?9:5);g.add(bm);
    const lb=label((t==='l'?'💎 ':'')+CR[t][1]+'物資',{color:CR[t][2],glow:CR[t][2],size:.55});lb.position.y=1.7;g.add(lb);sc.add(g);X.obs.push({x,z,hw:.6,hd:.6});
    X.crates.push({g,x,z,t,lid,bm,lb,open:false,lock:0,need:t==='l'?(SG>=10?3:2):(t==='e'&&SG>=12?2:1),got:0})});
  /* 🥚 隱藏彩蛋：一個不會發光的舊箱子 */
  {let x,z,k=0;do{x=rnd(-B+3,B-3);z=rnd(-B+3,B-6);k++}while((!free(x,z,1.4)||X.crates.some(c=>Math.hypot(c.x-x,c.z-z)<5))&&k<300);const sb=M(new T.BoxGeometry(.9,.6,.7),MS(0x3a2e22,{roughness:.95}));sb.position.set(x,.3,z);sb.rotation.y=rnd(0,3);sc.add(sb);X.sec={x,z,o:sb};X.obs.push({x,z,hw:.45,hd:.45})}
  /* 無人機 */
  const ND=Math.min(14,4+Math.floor(SG/2))+(X.bossSt?2:0);for(let i=0;i<ND;i++){const isB=X.bossSt&&i===0;const g=new T.Group();const bd=M(new T.SphereGeometry(.45,16,12),MS(0x2a2f3a,{metalness:.8,roughness:.25}));bd.scale.y=.55;g.add(bd);const ey=M(new T.SphereGeometry(.16,12,8),GL(0xff2d4a,2.5),false);ey.position.set(0,-.12,.3);g.add(ey);
    const props=[];[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([a,b])=>{const ar=M(new T.BoxGeometry(.06,.05,.85),MS(0x1a1d24),false);ar.position.set(a/2,0,b/2);ar.rotation.y=Math.atan2(a,b);g.add(ar);const p=M(new T.CylinderGeometry(.3,.3,.02,16),new T.MeshBasicMaterial({color:0x9fb3c8,transparent:true,opacity:.35}),false);p.position.set(a,.08,b);g.add(p);props.push(p)});
    const cone=M(new T.ConeGeometry(3.2,3.4,28,1,true),new T.MeshBasicMaterial({color:0xff3d5a,transparent:true,opacity:.1,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}),false);cone.position.y=-1.8;g.add(cone);
    const spot=M(new T.CircleGeometry(3.2,32),new T.MeshBasicMaterial({color:0xff3d5a,transparent:true,opacity:.22,depthWrite:false,blending:T.AdditiveBlending}),false);spot.rotation.x=-Math.PI/2;sc.add(spot);
    const wp=[];const cx=rnd(-B+8,B-8),cz=rnd(-B+8,B-14);for(let k=0;k<4;k++)wp.push(new T.Vector3(clamp(cx+rnd(-12,12),-B+3,B-3),3.6,clamp(cz+rnd(-12,12),-B+3,B-3)));
    if(isB){g.scale.setScalar(2.2);const bl=label('👑 首領無人機',{color:'#ff6b81',size:.5,bg:'rgba(60,0,10,.6)',depth:false});bl.position.y=1;g.add(bl);const bb=M(new T.CylinderGeometry(.25,.25,30,12,1,true),new T.MeshBasicMaterial({color:0xff2d4a,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),false);bb.position.y=7;g.add(bb);g.userData.beam=bb;for(let k=0;k<4;k++){let x=0,z=0,n=0;do{x=rnd(-16,16);z=rnd(-22,8);n++}while(!free(x,z,1.5)&&n<200);wp[k].set(x,5,z)}}
    g.position.copy(wp[0]);sc.add(g);X.drones.push({g,ey,cone,spot,props,wp,wi:1,cd:3,alive:true,spd:rnd(2.9,3.7)+SG*.09,boss:isB,hp:isB?3:1});if(isB){X.bossD=X.drones[X.drones.length-1];spot.scale.setScalar(1.6)}}
  /* 英雄 */
  const hr=mkHero(hero());hr.position.set(0,0,B-7);sc.add(hr);X.hero=hr;const p=PBY[A().pet];if(p&&A().pets[p.id]){X.pet=mkPet(p);X.pet.scale.setScalar(.8);sc.add(X.pet)}
  const mk=M(new T.RingGeometry(.35,.5,24),new T.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.8,depthWrite:false}),false);mk.rotation.x=-Math.PI/2;mk.visible=false;sc.add(mk);X.mk=mk;
  sc.add(sparks(220,B,0x8fb7ff,.07));
  useScene(sc,cam,[0.7,0.5,0.85],false);if(X.bossSt)X.exits.forEach(e=>(e.rg.material.emissive.setHex(0xff2d4a),e.rg.material.color.setHex(0xff2d4a)));
  /* HUD */
  L.innerHTML='<button class="x" type="button" data-q aria-label="離開">✕</button><div class="hud"><div class="glass hp" id="xHp"></div><div class="glass" id="xT">⏱</div><div class="glass" id="xBag">🎒 0/'+BAG+'</div></div>'
   +'<canvas id="xMap" width="170" height="170" style="position:absolute;right:12px;top:66px;width:150px;height:150px;border-radius:12px;background:rgba(6,10,22,.75);border:1px solid rgba(110,200,255,.4);pointer-events:none"></canvas>'
   +'<button type="button" class="btn gold" id="xAct" style="position:absolute;left:50%;bottom:28px;transform:translateX(-50%);font-size:20px;padding:14px 28px;display:none">🔓 搜刮物資（E）</button>'
   +'<div class="glass" id="xBoss" style="position:absolute;left:50%;top:62px;transform:translateX(-50%);padding:6px 14px;font-weight:900;color:#ff9aa8;display:none;z-index:16;pointer-events:none"></div>'+'<div class="glass" id="xEx" style="position:absolute;left:50%;top:38%;transform:translateX(-50%);padding:12px 20px;font-size:20px;font-weight:900;display:none;color:#7dffb8;text-align:center"></div>'
   +'<div id="xVig" style="position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px rgba(255,0,40,.0);transition:box-shadow .3s"></div>'
   +'<div class="glass" id="xHelp" style="position:absolute;left:12px;bottom:176px;transition:opacity .5s;padding:10px 14px;font-size:13px;line-height:1.6;max-width:330px">🎯 <b>任務</b>：搜刮發光的物資箱（答對才打得開），<b>'+Math.round(TOTAL/6)/10+' 分鐘內</b>跑到綠色<b>撤離點</b>站 3 秒。<br>🕹 <b>移動</b>：左下角搖桿、點地面、或 WASD<br>🚁 被無人機紅光照到要答題，答錯扣血；血量歸零或時間到，背包的東西會<b>全部掉光</b>！</div>';
  $('[data-q]',L).onclick=()=>{X.state='end';AX.hub()};$('#xAct',L).onclick=act;X.joy=AX.joy(L,{col:'#00e5ff'});setTimeout(()=>{const h=$('#xHelp');if(h)h.style.opacity='.35'},12000);const xa=$('#xAct',L);if(xa){xa.style.left='auto';xa.style.right='18px';xa.style.transform='none';xa.style.bottom='34px';xa.style.maxWidth='min(300px,48vw)'};setTimeout(()=>{const h=$('#xHelp');if(h)h.style.opacity='.55'},9000);
  const cv=$('#axc');X.down=e=>{if(e.target!==cv||X.busy||X.state!=='play')return;const r=cv.getBoundingClientRect();const v=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const rc=new T.Raycaster();rc.setFromCamera(v,cam);const hit=rc.intersectObject(X.ground)[0];if(hit){X.tgt=hit.point.clone();X.mk.position.set(hit.point.x,.05,hit.point.z);X.mk.visible=true}};cv.addEventListener('pointerdown',X.down);
  hud();banner('第 '+SG+' 關'+(X.bossSt?' 👑 首領關':''),X.bossSt?'先擊落首領無人機才能撤離！':'目標：帶出 ◆'+X.target+' 的物資','#ff7a18')}
function hud(){const h=$('#xHp');if(!h)return;h.innerHTML='HP '+[0,1,2].map(i=>'<i class="'+(i<X.hp?'':'off')+'"></i>').join('');const m=Math.max(0,Math.ceil(X.t));$('#xT').innerHTML='⏱ '+Math.floor(m/60)+':'+String(m%60).padStart(2,'0');$('#xT').style.color=X.t<60?'#ff6b81':'';
  $('#xBag').innerHTML='🎒 '+X.bag.length+'/'+BAG+'　<span class="coin"><i>◆</i>'+bagVal()+'</span>'}
const bagVal=()=>X.bag.reduce((s,b)=>s+b[1],0);
function nearCrate(){const p=X.hero.position;let best=null,bd=2.4;X.crates.forEach(c=>{if(c.open)return;const d=Math.hypot(c.x-p.x,c.z-p.z);if(d<bd){bd=d;best=c}});return best}
async function act(){if(X.sec&&!X.sec.got&&Math.hypot(X.sec.x-X.hero.position.x,X.sec.z-X.hero.position.z)<2.2){X.sec.got=1;burst(X.sc,new T.Vector3(X.sec.x,1,X.sec.z),0xc77dff,80,6,1.2);AX.secret('ext');return}const c=nearCrate();if(!c||X.busy||X.state!=='play')return;if(c.lock>0){toast('🔒 警報冷卻中…再等 '+Math.ceil(c.lock)+' 秒','#ff6b81');return}if(X.bag.length>=BAG){toast('🎒 背包滿了！快去撤離','#ffcc33');return}
  X.busy=true;X.tgt=null;X.mk.visible=false;$('#xAct').style.display='none';
  let r;try{r=await ask({title:c.t==='l'?'💎 傳說保險箱（要連續答對 '+c.need+' 題）':'🔓 破解'+CR[c.t][1]+'物資箱',time:22})}catch(e){console.error(e);X.busy=false;return}if(X.state!=='play')return;
  if(r.ok){c.got++;if(c.got<c.need){X.busy=false;toast('🔓 第一道鎖解開！再答對一題','#ffcc33');return act()}
    c.open=true;c.lid.rotation.x=-1.9;c.bm.visible=false;c.lb.visible=false;const it=pick(LOOT[c.t]);const v=Math.round(it[1]*r.mult);X.bag.push([it[0],v,c.t]);burst(X.sc,new T.Vector3(c.x,1,c.z),CR[c.t][0],60,6);ring(X.sc,new T.Vector3(c.x,.1,c.z),CR[c.t][0],.3,4);
    toast('＋ '+CR[c.t][1]+'：'+it[0]+'（◆'+v+'）'+(r.mult>1?' ×'+r.mult:''),CR[c.t][2]);snd(c.t==='l'||c.t==='e'?'l':'r')}
  else{c.got=0;c.lock=8;if(!r.shield)hurt('🚨 警報響了！扣 1 滴血');X.alarm=1.2}
  X.busy=false;hud()}
function hurt(msg){X.hp--;toast(msg,'#ff3d5a');const v=$('#xVig');if(v){v.style.boxShadow='inset 0 0 160px rgba(255,0,40,.75)';setTimeout(()=>v.style.boxShadow='',400)}hud();if(X.hp<=0)end(false,'你被擊倒了！')}
async function spotted(d){X.busy=true;X.tgt=null;d.ey.material.emissiveIntensity=5;banner('被發現了！','無人機鎖定你','#ff3d5a');
  let r;try{r=await ask({title:d.boss?'👑 首領無人機（還要打 '+d.hp+' 次）':'🚁 無人機鎖定！答對就能擊落它',time:18})}catch(e){console.error(e);X.busy=false;return}if(X.state!=='play')return;
  if(r.ok&&d.boss&&--d.hp>0){d.cd=2;burst(X.sc,d.g.position.clone(),0xff7a18,60,7,1);toast('💥 首領無人機受傷！剩 '+d.hp+' 次','#ff9a3d');X.busy=false;hud();return}
  if(r.ok){d.alive=false;if(d.boss){X.bossD=null;banner('首領無人機擊落！','撤離點解除封鎖','#2bff9a');X.exits.forEach(e=>(e.rg.material.emissive.setHex(0x2bff9a),e.rg.material.color.setHex(0x2bff9a)))}burst(X.sc,d.g.position.clone(),0xff7a18,80,8,1.2);ring(X.sc,new T.Vector3(d.g.position.x,.1,d.g.position.z),0xff7a18,.3,5);X.sc.remove(d.g);X.sc.remove(d.spot);X.kills++;
    if(X.bag.length<BAG){const v=Math.round(20*r.mult);X.bag.push(['無人機晶片',v,'r']);toast('💥 擊落無人機！撿到無人機晶片（◆'+v+'）','#ff9a3d')}else toast('💥 擊落無人機！','#ff9a3d');snd('r')}
  else{d.cd=7;if(!r.shield)hurt('⚡ 被無人機電擊！扣 1 滴血')}
  X.busy=false;hud()}
function end(ok,why){if(X.state!=='play')return;X.state='end';closeQ();const n=X.bag.length,raw=bagVal();let coin=0;const a=A();const stars=ok?(raw>=X.target?(X.hp>=3?3:2):1):0;const rew=AX.stageClear('ext',X.sg,stars);if(ok){AX.pass.ev('extOk');const wb=AX.winBonus('ext');X.wb=wb}
  if(ok){coin=Math.round(raw*gainMul())+10;addCoin(coin);a.best.ext=Math.max(a.best.ext||0,coin);stat('extOk');burst(X.sc,X.hero.position.clone().setY(1),0x2bff9a,120,9,1.4)}else{stat('extFail');coin=0}
  gsave();setTimeout(()=>AX.result({en:ok?'EXTRACTED':'MISSION FAILED',title:ok?'成功撤離！':'撤離失敗',col:ok?'#2bff9a':'#ff3d5a',win:ok,sub:ok?'帶出 '+n+' 件物資':E(why)+'背包裡的 '+n+' 件物資全部掉光了…',
    stars,stage:X.sg,next:ok&&X.sg<20?X.sg+1:0,rew:[rew,ok?X.wb:''].filter(Boolean).join('・'),rows:['🗺 第 '+X.sg+' 關'+(X.bossSt?' 👑':''),'🎒 物資 ◆'+raw+' / 目標 ◆'+X.target,'🎯 答對 '+G.ok+'/'+G.n,'🚁 擊落無人機 '+X.kills,'❤️ 剩餘血量 '+Math.max(0,X.hp),ok&&petBonus()?'🐾 寵物加成 +'+Math.round(petBonus()*100)+'%':''].filter(Boolean),coin:ok?coin:0,again:'ext',
    extra:ok&&n?'<div style="font-size:13px;color:#bcd2ee;margin-top:6px">'+X.bag.map(b=>'<span style="color:'+CR[b[2]][2]+'">'+E(b[0])+'</span>').join('、')+'</div>':''}),ok?900:600)}
function update(dt,t){if(!X.hero)return;const p=X.hero.position;let mv=0;
  /* 防卡住：鎖住移動但畫面上沒有題目超過 2.5 秒 → 自動解鎖 */if(X.busy&&X.state==='play'){const q=document.querySelector('#axQ.on');if(q)X.bz=0;else{X.bz=(X.bz||0)+dt;if(X.bz>2.5){X.busy=false;X.bz=0}}}else X.bz=0;
  if(X.state==='play'&&!X.busy){X.t-=dt;if(X.t<=0){X.t=0;hud();return end(false,'時間到，沒來得及撤離！')}
    if(Math.floor(X.t+dt)!==Math.floor(X.t)){hud();if(Math.ceil(X.t)===60){banner('最後 60 秒！','快去撤離點','#ff3d5a');snd('up')}}
    const k=X.keys;let vx=(k.d?1:0)-(k.a?1:0),vz=(k.s?1:0)-(k.w?1:0);if(X.joy&&(X.joy.x||X.joy.y)){vx=X.joy.x;vz=-X.joy.y}
    if(vx||vz){X.tgt=null;X.mk.visible=false}else if(X.tgt){vx=X.tgt.x-p.x;vz=X.tgt.z-p.z;if(Math.hypot(vx,vz)<.3){X.tgt=null;X.mk.visible=false;vx=vz=0}}
    const l=Math.hypot(vx,vz);if(l>0){const sp=6.2;const nx=p.x+vx/l*sp*dt,nz=p.z+vz/l*sp*dt;const stuck=!free(p.x,p.z,.45);/* 卡在障礙物裡：讓他可以走出來 */if(stuck||free(nx,p.z,.45))p.x=clamp(nx,-B+2.2,B-2.2);if(stuck||free(p.x,nz,.45))p.z=clamp(nz,-B+2.2,B-2.2);const ang=Math.atan2(vx,vz);let da=ang-X.hero.rotation.y;while(da>Math.PI)da-=Math.PI*2;while(da<-Math.PI)da+=Math.PI*2;X.hero.rotation.y+=da*Math.min(1,dt*12);mv=1}
    /* 物資提示 */
    const c=nearCrate();const ab=$('#xAct');const ns=X.sec&&!X.sec.got&&Math.hypot(X.sec.x-p.x,X.sec.z-p.z)<2.2;if(ns&&ab){ab.style.display='block';ab.innerHTML='❓ 這個舊箱子怪怪的…（E）'}else if(ab){ab.style.display=c?'block':'none';if(c)ab.innerHTML=c.lock>0?'🔒 冷卻中 '+Math.ceil(c.lock)+' 秒':(c.t==='l'?'💎 破解傳說保險箱（E）':'🔓 搜刮'+CR[c.t][1]+'物資（E）')}
    /* 撤離 */
    const ex=X.exits.find(e=>Math.hypot(e.x-p.x,e.z-p.z)<2.5);const eb=$('#xEx');if(ex&&X.bossD){eb.style.display='block';eb.innerHTML='🔒 撤離點被<b style="color:#ff6b81">首領無人機</b>封鎖了！<br><small style="font-size:13px;color:#cfe3ff">跟著畫面上方的 👑 箭頭和<b>紅色光柱</b>找到它，走進紅色圓圈裡，答對 3 題把它打下來</small>';X.ex=0}else if(ex){X.ex+=dt;eb.style.display='block';eb.innerHTML='🚁 撤離中… '+Math.max(0,3-X.ex).toFixed(1)+' 秒<br><small style="font-size:13px;color:#cfe3ff">背包 '+X.bag.length+' 件・◆'+bagVal()+'</small>';if(X.ex>=3){eb.style.display='none';end(true)}}else{X.ex=0;if(eb)eb.style.display='none'}
    /* 無人機 */
    X.drones.forEach(d=>{if(!d.alive)return;d.cd=Math.max(0,d.cd-dt);const w=d.wp[d.wi];const dv=w.clone().sub(d.g.position);if(dv.length()<.5)d.wi=(d.wi+1)%d.wp.length;else d.g.position.add(dv.normalize().multiplyScalar(d.spd*dt));
      d.spot.position.set(d.g.position.x,.06,d.g.position.z);if(!X.busy&&d.cd<=0&&Math.hypot(d.g.position.x-p.x,d.g.position.z-p.z)<(d.boss?5:3.1)){spotted(d)}})}
  X.crates.forEach(c=>{if(c.lock>0)c.lock=Math.max(0,c.lock-dt);if(!c.open){c.lb.position.y=1.7+Math.sin(t*2+c.x)*.1;c.bm.material.opacity=(c.t==='l'?.16:.1)*(c.lock>0?.3:1)}});
  X.drones.forEach(d=>{if(!d.alive)return;d.props.forEach(pp=>pp.rotation.y+=dt*40);d.g.position.y=3.6+Math.sin(t*2+d.wi)*.2;d.cone.material.opacity=.08+Math.sin(t*6)*.03;d.ey.material.emissiveIntensity=lerp(d.ey.material.emissiveIntensity,2.5,dt*2);d.g.rotation.y+=dt*.8});
  X.exits.forEach(e=>{e.rg.scale.setScalar(1+Math.sin(t*3)*.04)});
  {const xb=$('#xBoss');if(xb){const d=X.bossD;if(d&&d.alive&&X.state==='play'){const dx=d.g.position.x-p.x,dz=d.g.position.z-p.z,dist=Math.hypot(dx,dz);const ang=Math.atan2(dx,-dz)*180/Math.PI;xb.style.display='block';xb.innerHTML='👑 首領無人機 <span style="display:inline-block;transform:rotate('+ang.toFixed(0)+'deg)">⬆</span> '+Math.round(dist)+' 公尺'+(dist<5?'（就在附近！）':'');if(d.g.userData.beam)d.g.userData.beam.material.opacity=.25+Math.sin(t*5)*.12}else xb.style.display='none'}}
  animHero(X.hero,t,dt,mv,0);if(X.pet){const tp=p.clone().add(new T.Vector3(-.9,1.4,-.6));X.pet.position.lerp(tp,Math.min(1,dt*4));animPet(X.pet,t)}
  X.cam.position.lerp(new T.Vector3(p.x,p.y+10,p.z+8.5),Math.min(1,dt*5));X.cam.lookAt(p.x,p.y+.5,p.z);X.moon.position.set(p.x-12,24,p.z+8);X.moon.target.position.set(p.x,0,p.z);
  if((X.mf=(X.mf||0)+1)%6===0)mini()}
function mini(){const c=$('#xMap');if(!c)return;const x=c.getContext('2d'),S=170/(B*2+4),o=B+2;x.clearRect(0,0,170,170);x.fillStyle='rgba(80,100,130,.55)';X.obs.forEach(b=>x.fillRect((b.x-b.hw+o)*S,(b.z-b.hd+o)*S,b.hw*2*S,b.hd*2*S));
  X.exits.forEach(e=>{x.fillStyle='#2bff9a';x.beginPath();x.arc((e.x+o)*S,(e.z+o)*S,6,0,7);x.fill()});
  X.crates.forEach(cr=>{if(cr.open)return;x.fillStyle=CR[cr.t][2];x.fillRect((cr.x+o)*S-3,(cr.z+o)*S-3,6,6)});
  X.drones.forEach(d=>{if(!d.alive)return;x.strokeStyle='#ff3d5a';x.lineWidth=d.boss?3:1;x.beginPath();x.arc((d.g.position.x+o)*S,(d.g.position.z+o)*S,(d.boss?5:3.1)*S,0,7);x.stroke();if(d.boss){x.font='16px sans-serif';x.textAlign='center';x.fillText('👑',(d.g.position.x+o)*S,(d.g.position.z+o)*S+6)}});x.lineWidth=1;
  const p=X.hero.position;x.fillStyle='#00e5ff';x.beginPath();x.arc((p.x+o)*S,(p.z+o)*S,4.5,0,7);x.fill();x.strokeStyle='#fff';x.stroke()}
function key(e,dn){const m={w:'w',arrowup:'w',s:'s',arrowdown:'s',a:'a',arrowleft:'a',d:'d',arrowright:'d'}[String(e.key).toLowerCase()];if(m){X.keys[m]=dn;if(!$('#axQ.on'))e.preventDefault()}if(dn&&String(e.key).toLowerCase()==='e'&&!$('#axQ.on'))act()}
AX.M.ext={enter,update,key,exit:()=>{X.state='end';const cv=$('#axc');if(X.down)cv.removeEventListener('pointerdown',X.down);X.hero=null}};
})();

/* ================= 模式二：蛋蛋淘汰賽 ================= */
(function(){
const Y={};AX._Y=Y;const TC=[0xff4d6d,0x3da5ff,0xffcf3a,0x2bff9a],TP=[[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]],LET='ABCD';
const NAMES=['布丁蛋','閃電蛋','呆萌蛋','火箭蛋','棉花蛋','忍者蛋','泡泡蛋','鑽石蛋','小熊蛋','彩虹蛋','爆米花蛋','星星蛋','雲朵蛋','海苔蛋'];
function skyMat(){return new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:new T.Color(0x2b7bff)},b:{value:new T.Color(0xffb3e6)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a;uniform vec3 b;varying vec3 p;void main(){float t=clamp(p.y*1.4+.35,0.,1.);gl_FragColor=vec4(mix(b,a,t),1.);}'})}
function cloud(sc,x,y,z,s){const g=new T.Group();const m=MS(0xffffff,{roughness:1,metalness:0});for(let i=0;i<5;i++){const c=M(new T.SphereGeometry(rnd(1,1.8),12,10),m,false);c.position.set(rnd(-2,2),rnd(-.3,.5),rnd(-1,1));g.add(c)}g.position.set(x,y,z);g.scale.setScalar(s);sc.add(g);return g}
/* 👀 怎麼玩：上方狀態列隨時告訴你現在要做什麼＋開場三步驟說明 */
function eggPill(){const L=AX.layer&&AX.layer();if(!L)return;let el=document.getElementById('eggPill');if(!el){el=document.createElement('div');el.id='eggPill';el.style.cssText='position:absolute;left:50%;top:64px;transform:translateX(-50%);z-index:8;padding:8px 18px;border-radius:99px;background:rgba(40,10,60,.78);border:2px solid #ffcf3a;color:#fff;font-weight:900;font-size:clamp(14px,2.2vw,18px);white-space:nowrap;box-shadow:0 0 16px rgba(255,207,58,.5);pointer-events:none;max-width:calc(100% - 24px);overflow:hidden;text-overflow:ellipsis';L.appendChild(el)}
  const qOn=!!document.querySelector('#axQ.on');const st=Y.state;let t='';
  if(st==='intro')t='🥚 準備開始…';else if(st==='ask')t=Y.mePick==null?(qOn?'👆 點一個答案 → 你的蛋會跑到那塊平台！':'👆 打開題目，點答案選平台！'):'✅ 你站在「'+Y.pLet+'」平台・時間到才公布，還可以改選';else if(st==='reveal')t='📢 公布答案！錯的平台會掉下去';else if(st==='sweep')t='🌀 旋轉橫桿來了！看準時機按「跳！」';else if(st==='act')t='⭐ 操作時間！用搖桿搶星星、按「衝撞」';else if(st==='wait')t='⏳ 下一回合準備中…';else if(st==='end')t='';
  if(el.textContent!==t){el.textContent=t;el.style.display=t?'block':'none'}}
function eggHow(L){if(AX._eggHow)return;AX._eggHow=1;const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:rgba(20,6,40,.55);pointer-events:auto';
  d.innerHTML='<div style="width:min(440px,calc(100% - 30px));padding:18px 20px;border-radius:22px;background:linear-gradient(160deg,#ff9ed2,#9b6bff);border:3px solid #fff;color:#fff;box-shadow:0 10px 40px rgba(0,0,0,.4);text-align:left"><div style="font-size:26px;font-weight:900;text-align:center;margin-bottom:8px;text-shadow:0 2px 0 rgba(0,0,0,.3)">🥚 蛋蛋淘汰賽怎麼玩？</div>'
   +'<div style="font-size:17px;line-height:1.7;font-weight:800;background:rgba(0,0,0,.18);border-radius:14px;padding:10px 14px">① 題目出現，<b style="color:#fff36b">點一個答案</b><br>② 你的蛋會跑到 <b style="color:#fff36b">A／B／C／D</b> 那塊平台<br>③ 時間到才公布，<b style="color:#ffd0d0">錯的平台掉下去</b>就出局！<br>④ 最後還站著的就是冠軍 🏆</div>'
   +'<div style="font-size:14px;margin:8px 2px">💡 時間到之前都可以改選；答對後還有 15 秒可以用搖桿搶星星！</div><button type="button" class="btn gold" style="display:block;margin:6px auto 0;padding:10px 30px;font-size:18px">我懂了，開始！</button></div>';
  L.appendChild(d);const go=()=>{if(!d.isConnected)return;d.remove();const f=Y.howGo;Y.howGo=null;if(f)setTimeout(f,500)};d.querySelector('button').onclick=go;setTimeout(go,12000)}
function enter(L){setTimeout(()=>{try{eggHow(L)}catch(e){if(Y.howGo)Y.howGo()}},300);Y.sg=AX.stage||1;Y.bossSt=Y.sg%5===0;const sc=new T.Scene();Y.sc=sc;Y.state='intro';Y.round=0;Y.ppl=[];Y.n=0;Y.jumps=0;Y.bonus=0;
  const sky=new T.Mesh(new T.SphereGeometry(120,24,16),skyMat());sc.add(sky);sc.fog=new T.Fog(0xffc8ee,80,200);
  const cam=new T.PerspectiveCamera(48,innerWidth/innerHeight,.1,300);Y.cam=cam;
  sc.add(new T.HemisphereLight(0xffffff,0x8a6bd6,.85));const sun=new T.DirectionalLight(0xffffff,1);sun.position.set(8,18,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const s2=sun.shadow.camera;s2.left=-14;s2.right=14;s2.top=14;s2.bottom=-14;sc.add(sun);
  Y.clouds=[];for(let i=0;i<16;i++)Y.clouds.push(cloud(sc,rnd(-60,60),rnd(-22,-8),rnd(-60,40),rnd(1,2.6)));
  /* 底座 */
  const base=M(new T.CylinderGeometry(9.5,6,2.2,8),MS(0x6a4bd6,{roughness:.5,metalness:.2}));base.position.y=-1.6;sc.add(base);
  const rim=M(new T.TorusGeometry(9.6,.25,10,8),MS(0xffe066,{metalness:.6,roughness:.3}));rim.rotation.x=Math.PI/2;rim.rotation.z=Math.PI/8;rim.position.y=-.5;sc.add(rim);
  /* 四塊答案平台＋中央待命台 */
  Y.tiles=TP.map((p,i)=>{const g=new T.Group();g.position.set(p[0],0,p[1]);const top=M(new T.BoxGeometry(5,.5,5),MS(TC[i],{roughness:.35,metalness:.1}));top.position.y=-.25;g.add(top);
    const st=M(new T.BoxGeometry(5.05,.12,5.05),MS(0xffffff,{roughness:.4}),false);st.position.y=-.02;st.scale.set(.86,1,.86);g.add(st);const in_=M(new T.BoxGeometry(4.3,.14,4.3),MS(TC[i],{roughness:.25,emissive:TC[i],emissiveIntensity:.25}),false);in_.position.y=.0;g.add(in_);
    const lb=label(LET[i],{color:'#fff',glow:'#'+TC[i].toString(16).padStart(6,'0'),size:1.8,fs:96});lb.position.y=3.2;g.add(lb);sc.add(g);return {g,top,in_,lb,y:0,vy:0,fall:false,off:false,i}});
  const cp=M(new T.CylinderGeometry(1.5,1.5,.5,32),MS(0xffffff,{roughness:.3}));cp.position.y=-.25;sc.add(cp);Y.cp=cp;Y.cpy=-.25;
  /* 裝飾：彈跳柱、氣球、旋轉風車 */
  Y.deco=[];[[-8,-8],[8,-8],[-8,8],[8,8]].forEach(([x,z],i)=>{const b=M(new T.CylinderGeometry(.6,.8,3,16),MS(TC[(i+1)%4],{roughness:.3}));b.position.set(x,0,z);sc.add(b);const tp=M(new T.SphereGeometry(.8,16,12),MS(0xffffff,{roughness:.2}));tp.position.set(x,1.8,z);sc.add(tp);Y.deco.push(tp)});
  const gi=ri(0,13);for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const gold=i===gi;const bl=M(new T.SphereGeometry(gold?.42:.55,14,12),gold?MS(0xffd23f,{metalness:.9,roughness:.15}):MS(pick(EGGC),{roughness:.2,metalness:.1}),false);bl.scale.y=1.2;bl.position.set(Math.cos(a)*13,rnd(3,8),Math.sin(a)*13);sc.add(bl);Y.deco.push(bl);if(gold)Y.gold=bl}
  const cv=$('#axc');Y.down=e=>{if(e.target!==cv||!Y.gold)return;const r=cv.getBoundingClientRect();const v=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const rc=new T.Raycaster();rc.setFromCamera(v,Y.cam);if(rc.intersectObject(Y.gold).length){Y.gt=(Y.gt||0)+1;Y.gold.scale.multiplyScalar(1.12);if(Y.gt>=3){burst(Y.sc,Y.gold.position.clone(),0xffd23f,90,7,1.2);Y.sc.remove(Y.gold);Y.gold=null;AX.secret('egg')}}};cv.addEventListener('pointerdown',Y.down);
  /* 旋轉橫桿（事件用） */
  const bar=new T.Group();const bm=M(new T.CylinderGeometry(.28,.28,22,16),MS(0xff3d77,{roughness:.3,emissive:0xff3d77,emissiveIntensity:.35}));bm.rotation.z=Math.PI/2;bm.position.x=0;bar.add(bm);
  for(let i=-5;i<=5;i++){if(!i)continue;const s=M(new T.TorusGeometry(.3,.06,6,16),MS(0xffffff),false);s.rotation.y=Math.PI/2;s.position.x=i*2;bar.add(s)}const hub=M(new T.CylinderGeometry(.6,.6,1.2,16),MS(0xffe066,{metalness:.5}));bar.add(hub);bar.position.y=.45;bar.visible=false;sc.add(bar);Y.bar=bar;
  /* 玩家＋11 顆蛋 */
  const me=mkHero(hero());me.scale.setScalar(.95);sc.add(me);const ml=label('你',{color:'#00e5ff',glow:'#00e5ff',size:.6});ml.position.y=2.4;me.add(ml);
  Y.ppl.push({o:me,me:true,alive:true,x:0,z:0,tx:0,tz:0,y:0,vy:0,fall:false,nm:'你'});
  shuf(NAMES).slice(0,11).forEach((nm,i)=>{const king=Y.bossSt&&i===0;if(king)nm='👑 巨無霸蛋王';const e=mkEgg(king?0xffc83d:EGGC[i%EGGC.length],king?0:i);if(king)e.scale.setScalar(1.6);sc.add(e);const lb=label(nm,{color:'#fff',size:.3,bg:'rgba(20,10,40,.55)'});lb.position.y=1.75;e.add(lb);Y.ppl.push({o:e,me:false,alive:true,x:0,z:0,tx:0,tz:0,y:0,vy:0,fall:false,nm,ph:Math.random()*6,iq:king?.25:rnd(-.08,.08),king})});
  gather();Y.ppl.forEach(p=>{p.x=p.tx;p.z=p.tz});
  sc.add(sparks(160,14,0xffffff,.09));
  useScene(sc,cam,false);
  L.innerHTML='<button class="x" type="button" data-q aria-label="離開">✕</button><div class="hud"><div class="glass" id="yR">第 1 回合</div><div class="glass" id="yA">🥚 剩 12 人</div></div>'
   +'<button type="button" class="jbtn" id="yJ" style="display:none">跳！<br><small style="font-size:12px">空白鍵</small></button>'
   +'<div class="glass" id="yHelp" style="position:absolute;left:12px;bottom:12px;padding:10px 14px;font-size:13px;line-height:1.6;max-width:330px;transition:opacity .4s">🥚 <b>規則</b>：題目出現後，點選答案，英雄就會跑到那塊平台上。<b>時間到才公布</b>，錯的平台會<b>掉下去</b>！<br>⚠ 不選的話會留在中央白色台子，也會掉下去喔。<br>🌀 有時會出現<b>旋轉橫桿</b>，看準時機按「跳！」</div>';
  $('[data-q]',L).onclick=()=>{Y.state='end';AX.hub()};$('#yJ',L).onclick=()=>jump(Y.ppl[0]);
  hud();banner('第 '+Y.sg+' 關'+(Y.bossSt?' 👑 首領關':''),Y.bossSt?'巨無霸蛋王登場！':'撐到最後就是冠軍！','#ff4dd2');const st0=()=>{if(Y.state==='intro')round()};if(AX._eggHow)setTimeout(st0,2200);else{Y.howGo=st0}}
function alive(){return Y.ppl.filter(p=>p.alive)}
function hud(){const r=$('#yR');if(!r)return;r.textContent='第 '+Math.max(1,Y.round)+' 回合';$('#yA').textContent='🥚 剩 '+alive().length+' 人'}
function gather(){alive().forEach(p=>{const a=rnd(0,Math.PI*2),r=rnd(0,1.1);p.tx=Math.cos(a)*r;p.tz=Math.sin(a)*r})}
function spotIn(i){return [TP[i][0]+rnd(-1.7,1.7),TP[i][1]+rnd(-1.7,1.7)]}
function tileAt(x,z){for(let i=0;i<4;i++){if(Math.abs(x-TP[i][0])<=2.55&&Math.abs(z-TP[i][1])<=2.55)return i}return -1}
async function round(){if(Y.state==='end')return;Y.round++;Y.state='ask';Y.mePick=null;hud();gather();
  const P=AX.pools();const canPz=P.m.length||P.d.length;if(Y.round>1&&canPz&&Math.random()<.45)return puzzle();
  const x=AX.qNext(['mc','read']);const n=Math.min(4,x.opts.length);Y.tiles.forEach((t,i)=>{t.off=i>=n;t.lb.visible=!t.off;t.in_.material.emissiveIntensity=t.off?0:.25;t.top.material.color.setHex(t.off?0x6c6f80:TC[i]);t.in_.material.color.setHex(t.off?0x50535f:TC[i]);if(i<n){const tf=/^[○✕]/.test(x.opts[i]);const key=(tf?x.opts[i][0]:LET[i])+i;Y.lc=Y.lc||{};if(!Y.lc[key]){Y.lc[key]=label(tf?x.opts[i][0]:LET[i],{color:'#fff',glow:'#'+TC[i].toString(16).padStart(6,'0'),size:1.8,fs:96}).material}t.lb.material=Y.lc[key]}});
  const ci=x.opts.indexOf(x.ans);const pc=bacc();const time=Math.max(9,17-Y.sg*.25-Y.round*.6);
  /* 機器人：隨機時間決定站哪裡 */
  alive().forEach(p=>{if(p.me)return;const ok=Math.random()<pc+p.iq;let i=ok?ci:pick([...Array(n).keys()].filter(k=>k!==ci));if(i==null)i=ci;p.dec=rnd(1.5,time-2);p.pick=i;p.moved=false;
    if(Math.random()<.25){p.dec2=p.dec+rnd(1,3);p.pick2=Math.random()<pc?ci:i}else p.dec2=null});
  Y.qt=0;
  const r=await AX.ask({q:x,title:'第 '+Y.round+' 回合・站上正確答案！',time,free:true,onPick:i=>{Y.mePick=i;Y.pLet=(/^[○✕]/.test(x.opts[i])?x.opts[i][0]:LET[i]);const s=spotIn(i);Y.ppl[0].tx=s[0];Y.ppl[0].tz=s[1]},tick:left=>{Y.qt=time-left}});
  if(Y.state==='end'||r.abort)return;reveal(ci,n,r)}
function bacc(){return Math.max(.6,Math.min(.96,.78+Y.sg*.012)-Y.round*.015)}
/* 🧩 解謎回合（配合題／拖拉填空）：答錯的人，腳下地板會塌陷 */
async function puzzle(){Y.state='ask';banner('🧩 解謎回合','配合題／拖拉填空・答錯腳下會塌陷！','#ffcf3a');alive().forEach(p=>{const s=spotIn(ri(0,3));p.tx=s[0];p.tz=s[1]});Y.tiles.forEach((t,i)=>{t.off=false;t.lb.visible=false;t.top.material.color.setHex(TC[i]);t.in_.material.color.setHex(TC[i])});
  const r=await AX.ask({types:['match','drag'],title:'第 '+Y.round+' 回合・🧩 解謎回合',time:Math.max(9,17-Y.sg*.25-Y.round*.5)});if(Y.state==='end'||r.abort)return;Y.state='reveal';
  const pc=bacc();banner(r.ok?'解開了！':'失敗了…',r.ok?'站穩了':'腳下開始塌陷！',r.ok?'#2bff9a':'#ff3d5a');
  setTimeout(()=>{if(Y.state==='end')return;alive().forEach(p=>{let fail=p.me?!r.ok:Math.random()>pc+(p.iq||0);if(p.me&&fail&&r.shield){toast('🛡️ 能量護盾保護了你！','#39ff88');fail=false}if(fail){const h=M(new T.CircleGeometry(.8,20),BS(0x05050a),false);h.rotation.x=-Math.PI/2;h.position.set(p.x,.02,p.z);Y.sc.add(h);setTimeout(()=>Y.sc&&Y.sc.remove(h),1800);p.fall=true;p.vy=1;p.alive=false}});snd('x');setTimeout(()=>afterFall(r),1900)},1200)}
function reveal(ci,n,r){Y.state='reveal';const me=Y.ppl[0];
  Y.tiles.forEach((t,i)=>{if(i===ci){t.in_.material.emissive.setHex(0x2bff9a);t.in_.material.emissiveIntensity=1.2}else if(!t.off){t.top.material.color.setHex(0xff2d4a);t.in_.material.emissive.setHex(0xff2d4a)}});
  banner(r.ok?'答對了！':'答錯了…','正確答案：'+LET[ci],r.ok?'#2bff9a':'#ff3d5a');
  setTimeout(()=>{if(Y.state==='end')return;Y.tiles.forEach((t,i)=>{if(i!==ci&&!t.off){t.fall=true;t.vy=0}});Y.cpFall=true;snd('x');
    alive().forEach(p=>{const ti=tileAt(p.x,p.z);const safe=ti===ci;if(p.me&&!safe&&r.shield){const s=spotIn(ci);p.x=p.tx=s[0];p.z=p.tz=s[1];p.y=2;p.vy=4;toast('🛡️ 能量護盾把你彈回安全平台！','#39ff88');return}if(!safe){p.fall=true;p.vy=2;p.alive=false}});
    setTimeout(()=>afterFall(r),1900)},1300)}
function afterFall(r){if(Y.state==='end')return;const me=Y.ppl[0];hud();
  if(!me.alive)return finish(false);if(r.ok&&r.mult>1)Y.bonus+=10;
  if(alive().length<=1||Y.round>=12)return finish(true);
  /* 平台重新升起 */
  Y.tiles.forEach((t,i)=>{t.fall=false;t.g.position.y=-8;t.rise=true;t.g.rotation.set(0,0,0);t.top.material.color.setHex(TC[i]);t.in_.material.emissive.setHex(TC[i])});Y.cpFall=false;Y.cp.position.y=-8;Y.cp.rotation.set(0,0,0);Y.cpRise=true;
  Y.ppl.forEach(p=>{if(!p.alive){p.o.visible=false}});
  const nx=()=>{if(Y.state==='end')return;if(Y.round%(Y.bossSt?2:3)===0)setTimeout(sweep,900);else setTimeout(round,1200)};
  if(r.ok)setTimeout(()=>eggAct().then(nx),900);else nx()}
/* ⭐ 答對後 15 秒搶星星大亂鬥：用搖桿跑去吃星星（◆+3），按「衝撞」把擋路的蛋撞飛 */
function eggAct(){if(Y.state==='end'||!Y.sc)return Promise.resolve();Y.state='act';Y.st=[];Y.stT=0;Y.gotS=0;Y.dcd=0;const me=Y.ppl[0];me.face=0;
  return act({sec:15,title:'⭐ 搶星星大亂鬥！',col:'#ffcf3a',btn:'💥<br>衝撞',hint:'跑去吃 <b style="color:#ffd23f">星星</b>（◆+3）、<b style="color:#ff6bd6">粉紅超級星</b> ×3，別被其他蛋搶走！按「衝撞」把旁邊的蛋撞飛',
    alive:()=>Y.state==='act'&&!!Y.sc&&me.alive,score:()=>'⭐ <b>'+Y.gotS+'</b> 顆　◆ <b>+'+Y.gotS*3+'</b>',
    tick:(dt,inp)=>{const sc=Y.sc;if(Math.abs(inp.x)+Math.abs(inp.y)>.1){me.face=Math.atan2(inp.x,-inp.y);me.tx=clamp(me.x+inp.x*1.3,-5.9,5.9);me.tz=clamp(me.z-inp.y*1.3,-5.9,5.9)}else if(Y.dcd<.5){me.tx=me.x;me.tz=me.z}
      Y.dcd-=dt;if(inp.act&&Y.dcd<=0){Y.dcd=.9;const dx=Math.sin(me.face),dz=Math.cos(me.face);me.tx=clamp(me.x+dx*2.6,-5.9,5.9);me.tz=clamp(me.z+dz*2.6,-5.9,5.9);snd('c');ring(sc,new T.Vector3(me.x,.1,me.z),0xffcf3a,.3,2.2,.35);
        alive().forEach(p=>{if(p.me)return;const d=Math.hypot(p.x-me.x-dx,p.z-me.z-dz);if(d<1.9){const L0=Math.hypot(p.x-me.x,p.z-me.z)||1,ux=(p.x-me.x)/L0,uz=(p.z-me.z)/L0;p.tx=clamp(p.x+ux*3,-5.9,5.9);p.tz=clamp(p.z+uz*3,-5.9,5.9);p.vy=6;p.stun=1.2;burst(sc,new T.Vector3(p.x,.8,p.z),0xffffff,20,5,.5)}})}
      if(!Y.EG)Y.EG={g:new T.OctahedronGeometry(.38),m:GL(0xffd23f,2.6),m2:GL(0xff6bd6,3)};Y.stT-=dt;if(Y.stT<=0&&Y.st.length<6){Y.stT=rnd(.5,1);const sup=Math.random()<.15;const m=new T.Mesh(Y.EG.g,sup?Y.EG.m2:Y.EG.m);m.userData.sup=sup;m.scale.set(sup?1.8:1,sup?2.3:1.3,sup?1.8:1);m.position.set(rnd(-5.5,5.5),.8,rnd(-5.5,5.5));sc.add(m);Y.st.push(m)}
      alive().forEach(p=>{if(p.me)return;p.stun=Math.max(0,(p.stun||0)-dt);p.th=(p.th||0)-dt;if(p.th<=0&&p.stun<=0){p.th=rnd(.9,1.8);const s=Y.st.length&&Math.random()<.65?pick(Y.st):null;p.tx=s?s.position.x:rnd(-5,5);p.tz=s?s.position.z:rnd(-5,5)}});
      for(let i=Y.st.length-1;i>=0;i--){const m=Y.st[i];m.rotation.y+=dt*3;const who=alive().find(p=>Math.hypot(p.x-m.position.x,p.z-m.position.z)<.9);if(who){burst(sc,m.position.clone(),who.me?0xffd23f:0x9fb3c8,who.me?30:12,5,.5);if(who.me){const k=m.userData.sup?3:1;Y.gotS+=k;Y.bonus+=3*k;snd(k>1?'up':'c');if(k>1)toast('🌟 超級星星 ×3！','#ff6bd6')}sc.remove(m);Y.st.splice(i,1)}}},
    end:()=>{(Y.st||[]).forEach(m=>Y.sc&&Y.sc.remove(m));Y.st=[];if(Y.state==='act')Y.state='wait';if(Y.gotS)toast('⭐ 搶到 '+Y.gotS+' 顆星星 ◆+'+Y.gotS*3,'#ffd23f')}})}
/* 🌀 旋轉橫桿 */
function sweep(){if(Y.state==='end')return;Y.state='sweep';banner('旋轉橫桿！','看準時機按「跳！」','#ffcf3a');
  alive().forEach(p=>{const i=ri(0,3);const s=spotIn(i);p.tx=s[0];p.tz=s[1]});
  setTimeout(()=>{if(Y.state==='end')return;Y.bar.visible=true;Y.bar.rotation.y=0;Y.sw=0;Y.hitSet=new Set();$('#yJ').style.display='block';alive().forEach(p=>{p.ang=Math.atan2(-p.z,p.x)})},1600)}
function jump(p){if(!p||!p.alive||p.y>.05||p.fall)return;p.vy=7.2;if(p.me)snd('c')}
function finish(win){if(Y.state==='end')return;Y.state='end';closeQ();$('#yJ')&&($('#yJ').style.display='none');const a=A();const place=win?1:alive().length+1;const acc=G.n?G.ok/G.n:0;const stars=win?(acc>=.9?3:2):place<=3?1:0;const rew=AX.stageClear('egg',Y.sg,stars);if(place<=3)AX.pass.ev('eggTop3');const wb=win?AX.winBonus('egg'):'';
  let coin=win?120:place<=3?70:15+Y.round*5;coin=Math.round((coin+Y.bonus+Y.jumps*5)*gainMul());addCoin(coin);
  if(win){stat('eggWin');banner('冠軍！','你是最後的蛋！','#ffd23f');for(let i=0;i<6;i++)setTimeout(()=>burst(Y.sc,new T.Vector3(rnd(-5,5),rnd(3,6),rnd(-5,5)),pick(EGGC),70,7,1.5),i*250)}
  a.best.egg=Math.min(a.best.egg||99,place);gsave();
  setTimeout(()=>AX.result({en:win?'CHAMPION':'ELIMINATED',title:win?'🏆 冠軍！':'第 '+place+' 名',col:win?'#ffd23f':'#ff4dd2',win,sub:win?'撐過 '+Y.round+' 回合，拿下冠軍！':'撐過 '+(Y.round-1)+' 回合，下次再拚冠軍！',
    stars,stage:Y.sg,next:stars&&Y.sg<20?Y.sg+1:0,rew:[rew,wb].filter(Boolean).join('・'),rows:['🗺 第 '+Y.sg+' 關'+(Y.bossSt?' 👑':''),'🎯 答對 '+G.ok+'/'+G.n+'（'+Math.round(acc*100)+'%）','🌀 成功跳過橫桿 '+Y.jumps+' 次','🔥 最高連擊 '+G.maxc],coin,again:'egg'}),win?2000:900)}
function update(dt,t){if(!Y.sc)return;eggPill();
  Y.clouds.forEach((c,i)=>{c.position.x+=dt*(.6+i%3*.2);if(c.position.x>70)c.position.x=-70});Y.deco.forEach((d,i)=>d.position.y+=Math.sin(t*2+i)*dt*.4);
  Y.tiles.forEach(tl=>{if(tl.fall){tl.vy-=22*dt;tl.g.position.y+=tl.vy*dt;tl.g.rotation.x+=dt*.8;tl.g.rotation.z+=dt*.5}else if(tl.rise){tl.g.position.y+=(0-tl.g.position.y)*Math.min(1,dt*6);if(Math.abs(tl.g.position.y)<.01){tl.g.position.y=0;tl.rise=false}}
    if(Y.state==='ask'&&!tl.off){tl.lb.position.y=3.2+Math.sin(t*3+tl.i)*.2}});
  if(Y.cpFall){Y.cp.position.y-=dt*18;Y.cp.rotation.x+=dt}else if(Y.cpRise){Y.cp.position.y+=(-.25-Y.cp.position.y)*Math.min(1,dt*6)}
  /* 機器人決策 */
  if(Y.state==='ask')alive().forEach(p=>{if(p.me)return;if(!p.moved&&Y.qt>=p.dec){p.moved=true;const s=spotIn(p.pick);p.tx=s[0];p.tz=s[1]}if(p.dec2&&Y.qt>=p.dec2){p.dec2=null;const s=spotIn(p.pick2);p.tx=s[0];p.tz=s[1]}});
  /* 橫桿 */
  if(Y.state==='sweep'&&Y.bar.visible){Y.sw+=dt;const sp=1.25;Y.bar.rotation.y=Y.sw*sp;const th=(Y.sw*sp)%Math.PI;
    alive().forEach(p=>{let d=Math.atan2(-p.z,p.x)-Y.bar.rotation.y;d=((d%Math.PI)+Math.PI)%Math.PI;const near=Math.min(d,Math.PI-d);
      if(!p.me&&!p.jumped&&near<.32&&near>.08){p.jumped=true;if(Math.random()<.85)jump(p)}
      if(near<.07&&p.y<.35&&!Y.hitSet.has(p)){Y.hitSet.add(p);if(p.me){toast('💫 被橫桿掃到！暈頭轉向～','#ffcf3a');p.vy=5;p.y=.4}else{p.alive=false;p.fall=true;p.vy=6;p.kx=-Math.sin(Y.bar.rotation.y)*8;p.kz=-Math.cos(Y.bar.rotation.y)*8;snd('x')}}
      else if(p.me&&near<.07&&p.y>=.35&&!Y.hitSet.has(p)){Y.hitSet.add(p);Y.jumps++;toast('✨ 完美跳躍！＋◆5','#2bff9a')}
      if(near>.5)p.jumped=false});
    if(Y.sw*sp>=Math.PI*2){Y.bar.visible=false;$('#yJ').style.display='none';Y.state='wait';Y.ppl.forEach(p=>{p.jumped=false;if(!p.alive)setTimeout(()=>p.o.visible=false,1200)});hud();setTimeout(()=>{if(alive().length<=1)finish(Y.ppl[0].alive);else round()},1400)}}
  /* 角色移動 */
  Y.ppl.forEach(p=>{const o=p.o;if(!o.visible)return;let spd=0;
    if(p.fall){p.vy-=20*dt;p.y+=p.vy*dt;if(p.kx){p.x+=p.kx*dt;p.z+=p.kz*dt}o.rotation.x+=dt*4;o.rotation.z+=dt*3}
    else{const dx=p.tx-p.x,dz=p.tz-p.z,l=Math.hypot(dx,dz);if(l>.08){const v=Math.min(l,(p.me?7.5:6.5)*dt);p.x+=dx/l*v;p.z+=dz/l*v;o.rotation.y=Math.atan2(dx,dz);spd=1}
      if(p.vy||p.y>0){p.vy-=20*dt;p.y+=p.vy*dt;if(p.y<=0){p.y=0;p.vy=0}}}
    o.position.set(p.x,p.y+(!p.me&&spd?Math.abs(Math.sin(t*14+(p.ph||0)))*.25:0),p.z);
    if(p.me)animHero(o,t,dt,spd,0);else{const b=o.userData.b;b.rotation.z=Math.sin(t*(spd?14:3)+(p.ph||0))*(spd?.18:.05);if(Y.state==='reveal'&&p.alive&&!p.fall)o.position.y+=Math.abs(Math.sin(t*9+(p.ph||0)))*.3}});
  const me=Y.ppl[0];const fx=me.alive?me.x*.35:0,fz=me.alive?me.z*.35:0;Y.cam.position.lerp(new T.Vector3(fx+Math.sin(t*.1)*1.5,12.5,fz+13),Math.min(1,dt*2));Y.cam.lookAt(fx*.6,0,fz*.6)}
function key(e,dn){if(dn&&(e.code==='Space')){e.preventDefault();jump(Y.ppl[0])}}
AX.M.egg={enter,update,key,exit:()=>{if(AX.ACT.stop)AX.ACT.stop(true);Y.state='end';const cv=$('#axc');if(Y.down)cv.removeEventListener('pointerdown',Y.down);Y.sc=null}};
})();

/* ================= 模式三：峽谷推塔（段位賽）================= */
(function(){
const Z={};AX._Z=Z;const BLUE=0x2f8bff,RED=0xff3b4f;
function hpBar(w,col){const g=new T.Group();const bg=new T.Sprite(new T.SpriteMaterial({color:0x111522,depthTest:false}));bg.center.set(0,.5);bg.scale.set(w,.16,1);bg.position.x=-w/2;bg.renderOrder=8;
  const fg=new T.Sprite(new T.SpriteMaterial({color:col,depthTest:false}));fg.center.set(0,.5);fg.scale.set(w,.12,1);fg.position.x=-w/2;fg.renderOrder=9;g.add(bg);g.add(fg);g.userData={fg,w};return g}
function setHp(u){const b=u.bar;if(!b)return;b.userData.fg.scale.x=Math.max(.001,b.userData.w*u.hp/u.max)}
function mkMinion(team,kind){const g=new T.Group();const c=team?RED:BLUE;const s=kind==='elite'?1.7:kind==='super'?1.45:1;
  const bd=M(new T.BoxGeometry(.6,.55,.5),MS(team?0x3a1418:0x14223a,{metalness:.6,roughness:.35}));bd.position.y=.65;g.add(bd);
  const hd=M(new T.BoxGeometry(.42,.32,.38),MS(team?0x5a1c22:0x1f3a66,{metalness:.6,roughness:.3}));hd.position.y=1.12;g.add(hd);
  const ey=M(new T.BoxGeometry(.3,.07,.02),GL(c,2.2),false);ey.position.set(0,1.14,.2);g.add(ey);
  [-1,1].forEach(k=>{const l=M(new T.BoxGeometry(.16,.4,.18),MS(0x222833,{metalness:.5}));l.position.set(k*.16,.2,0);g.add(l)});
  const ar=M(new T.BoxGeometry(.12,.5,.12),MS(0x222833,{metalness:.5}));ar.position.set(.38,.62,.1);g.add(ar);const bl=M(new T.BoxGeometry(.05,.6,.08),GL(c,1.6),false);bl.position.set(.4,.75,.4);bl.rotation.x=1.2;g.add(bl);
  if(kind!=='norm'){const cr=M(new T.ConeGeometry(.12,.35,6),GL(c,2),false);cr.position.y=1.45;g.add(cr);[-1,1].forEach(k=>{const sp=M(new T.SphereGeometry(.18,10,8),MS(team?0x5a1c22:0x1f3a66,{metalness:.7}));sp.position.set(k*.38,.95,0);g.add(sp)})}
  g.scale.setScalar(s);g.rotation.y=team?-Math.PI/2:Math.PI/2;return g}
function mkTower(team,core){const g=new T.Group();const c=team?RED:BLUE;const s=core?1.35:1;
  const b=M(new T.CylinderGeometry(1.3,1.6,1,8),MS(0x2a2f3a,{metalness:.6,roughness:.4}));b.position.y=.5;g.add(b);
  const sh=M(new T.CylinderGeometry(.55,.85,core?2.2:3.2,8),MS(team?0x40161c:0x16264a,{metalness:.7,roughness:.3}));sh.position.y=core?2.1:2.6;g.add(sh);
  for(let i=0;i<3;i++){const r=M(new T.TorusGeometry(.75-i*.08,.05,6,24),GL(c,1.8),false);r.rotation.x=Math.PI/2;r.position.y=1.2+i*(core?.7:.95);g.add(r)}
  const cr=M(new T.OctahedronGeometry(core?1.1:.6),GL(c,2.2),false);cr.position.y=core?4.3:4.8;cr.scale.y=1.4;g.add(cr);g.userData.cr=cr;
  const pl=new T.PointLight(c,1.2,9);pl.position.y=4.5;g.add(pl);g.scale.setScalar(s);return g}
function unit(team,kind,x){const lv=Z.diff;const st={norm:[130,12,3],super:[320,24,2.6],elite:[420,28,2.4]}[kind];const o=mkMinion(team,kind);const u={team,kind,o,x,z:rnd(-1.6,1.6),hp:st[0]*(team?lv:1),max:st[0]*(team?lv:1),dmg:st[1]*(team?(1+(lv-1)*.6):1),spd:st[2],cd:rnd(0,.8),range:1.3,str:false};
  u.bar=hpBar(kind==='norm'?1:1.4,team?RED:BLUE);u.bar.position.y=kind==='norm'?1.75:2.6;o.add(u.bar);o.position.set(x,0,u.z);Z.sc.add(o);Z.units.push(u);return u}
function structure(team,x,core){const o=mkTower(team,core);o.position.set(x,0,0);Z.sc.add(o);const em=team?(1+(Z.diff-1)*.9):1;const u={team,str:true,core,o,x,z:0,hp:Math.round((core?1500:950)*em),max:Math.round((core?1500:950)*em),cd:0,range:7.5,dmg:Math.round(46*(team?Z.diff:1))};u.bar=hpBar(3,team?RED:BLUE);u.bar.position.y=core?7.2:6.4;o.add(u.bar);if(team){const sh=new T.Mesh(new T.SphereGeometry(2.6,20,14),new T.MeshBasicMaterial({color:0xffb84d,transparent:true,opacity:0,depthWrite:false}));sh.position.y=2.6;o.add(sh);o.userData.sh=sh}Z.units.push(u);return u}
function barricade(x){const g=new T.Group();for(let i=-1;i<=1;i++){const b=M(new T.BoxGeometry(.5,1.4,1.6),MS(0x4a2a1a,{roughness:.8}));b.position.set(0,.7,i*1.9);g.add(b);const sp=M(new T.ConeGeometry(.2,.8,5),MS(0x8a8a8a,{metalness:.6}));sp.position.set(-.3,1.5,i*1.9);sp.rotation.z=Math.PI/2.6;g.add(sp)}g.position.set(x,0,0);Z.sc.add(g);
  const em=1+(Z.diff-1)*.8,u={team:1,str:true,core:false,bar2:1,o:g,x,z:0,hp:Math.round(300*em),max:Math.round(300*em),cd:0,range:0,dmg:0};u.bar=hpBar(2.2,0xffb84d);u.bar.position.y=2.6;g.add(u.bar);Z.units.push(u);return u}
function enter(L){const sc=new T.Scene();Z.sc=sc;Z.units=[];Z.proj=[];Z.state='play';Z.t=0;Z.wave=2;Z.ecast=9;Z.n=0;Z.dead=[];Z.combo=0;Z.ult=0;
  const rk=rankOf(A().rk);Z.diff=1.3+rk.i*.17+Math.min(10,A().rk||0)*.015;Z.rk0=A().rk;
  sc.background=new T.Color(0x0b1424);sc.fog=new T.Fog(0x0b1424,55,130);const cam=new T.PerspectiveCamera(45,innerWidth/innerHeight,.1,200);Z.cam=cam;
  sc.add(new T.HemisphereLight(0x9cc4ff,0x1a2410,.7));const sun=new T.DirectionalLight(0xfff0d8,1.05);sun.position.set(-10,25,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const s2=sun.shadow.camera;s2.left=-38;s2.right=38;s2.top=14;s2.bottom=-14;s2.far=70;sc.add(sun);
  const gt=noiseTex('#1f3a25',.25,6000);gt.repeat.set(12,4);const gr=M(new T.PlaneGeometry(90,40),MS(0xffffff,{map:gt,roughness:.95,metalness:0}));gr.rotation.x=-Math.PI/2;sc.add(gr);
  const lt=noiseTex('#5a5246',.2,4000);lt.repeat.set(16,1);const ln=M(new T.PlaneGeometry(70,6.5),MS(0xffffff,{map:lt,roughness:.9,metalness:0}),false);ln.rotation.x=-Math.PI/2;ln.position.y=.02;ln.receiveShadow=true;sc.add(ln);
  [-1,1].forEach(s=>{const e=M(new T.PlaneGeometry(70,.25),GL(s<0?0x2bd4ff:0xffd23f,.6),false);e.rotation.x=-Math.PI/2;e.position.set(0,.03,s*3.3);sc.add(e)});
  /* 峽谷岩壁、樹 */
  for(let i=0;i<46;i++){const s=i%2?1:-1,x=rnd(-44,44);const r=M(new T.DodecahedronGeometry(rnd(1.6,3.4),0),MS(pick([0x3d4250,0x4a4f5e,0x343846]),{roughness:.9,metalness:.1}));r.position.set(x,rnd(.5,2),s*rnd(8,14));r.rotation.set(rnd(0,3),rnd(0,3),0);r.scale.y=rnd(1,2.2);sc.add(r)}
  for(let i=0;i<34;i++){const s=i%2?1:-1,x=rnd(-40,40),z=s*rnd(5,8.5);const tr=M(new T.CylinderGeometry(.15,.22,1.2,6),MS(0x4a3020));tr.position.set(x,.6,z);sc.add(tr);const lf=M(new T.ConeGeometry(rnd(.9,1.4),rnd(2.2,3.2),7),MS(pick([0x1f6b3a,0x2a7d46,0x175a30]),{roughness:.8}));lf.position.set(x,2.4,z);sc.add(lf)}
  const glowP=sparks(200,40,0x8fe9ff,.08);glowP.position.y=0;sc.add(glowP);
  /* 防禦塔、主堡 */
  Z.bT=structure(0,-16,false);Z.bC=structure(0,-29,true);Z.rT=structure(1,16,false);Z.rC=structure(1,29,true);Z.bar=[barricade(7)];if(Z.diff>=1.6)Z.bar.push(barricade(22.5));
  /* 我方英雄＋敵方將軍 */
  const hr=mkHero(hero());hr.position.set(-20,0,-2.2);hr.rotation.y=Math.PI/2;sc.add(hr);Z.hero=hr;Z.hx=-20;Z.hz=-2.2;Z.ctl=0;
  const EH={id:'boss',ti:'暗黑將軍',nm:'',c1:0x3a0d12,c2:0xff2d2d,c3:0x120406,wpn:'staff',cls:''};const eh=mkHero(EH,2);eh.scale.setScalar(1.25);eh.position.set(20,0,2.2);eh.rotation.y=-Math.PI/2;sc.add(eh);Z.eh=eh;Z.ex=20;Z.estun=0;
  const el=label('暗黑將軍',{color:'#ff6b7a',size:.5,bg:'rgba(40,0,0,.6)'});el.position.y=2.6;eh.add(el);
  const p=PBY[A().pet];if(p&&A().pets[p.id]){Z.pet=mkPet(p);Z.pet.scale.setScalar(.8);sc.add(Z.pet)}
  useScene(sc,cam,[0.45,0.4,0.92]);
  L.innerHTML='<button class="x" type="button" data-q aria-label="離開">✕</button><div class="hud"><div class="glass" style="padding:4px 10px">'+rankBadge(A().rk,30)+'</div><div class="glass" id="zS">🔵 我方 vs 🔴 敵方</div><div class="glass" id="zU">⚡ 大招 0/3</div></div>'
   +'<div class="glass" id="zHelp" style="position:absolute;right:12px;top:66px;padding:10px 14px;font-size:13px;line-height:1.6;max-width:300px;transition:opacity .4s">⚔ <b>規則</b>：小兵會自動往前推進。<br>✅ 答對：英雄出招，還有 <b>10 秒親自操控英雄</b>！答對 3 題召喚<b>超級兵</b>，連續答對 3 題放<b>大招</b>！<br>❌ 答錯／超時：敵方派出<b>菁英巨像</b>，將軍也會反擊。<br>🪓 敵方有<b>路障</b>要先打破；🛡️ 塔旁邊有敵兵時塔會被保護，<b>要先清兵</b>！<br>🏆 推倒敵方主堡就贏了，段位越高敵人越多越強！</div>';
  $('[data-q]',L).onclick=()=>{Z.state='end';AX.hub()};setTimeout(()=>{const h=$('#zHelp');if(h)h.style.opacity='.5'},9000);
  for(let i=0;i<3;i++){unit(0,'norm',-24-i*1.2);unit(1,'norm',24+i*1.2)}
  banner('峽谷推塔',rankOf(A().rk).nm+' 段位賽・推倒敵方主堡！','#00b4ff');setTimeout(qLoop,1800)}
function fire(from,to,col,dmg,big,aoe){const m=M(new T.SphereGeometry(big?.38:.18,12,10),GL(col,3),false);m.position.copy(from);Z.sc.add(m);Z.proj.push({m,to,dmg,col,big,aoe,spd:big?20:16})}
function guarded(u){return u.str&&u.team===1&&!u.bar2&&Z.units.some(v=>v.team===1&&!v.str&&v.hp>0&&Math.abs(v.x-u.x)<6.5)}
function hit(u,d){if(u.hp<=0)return;if(guarded(u)){if(!Z.gT||Z.t-Z.gT>3){Z.gT=Z.t;toast('🛡️ 塔被敵兵保護著！先清掉塔附近的小兵','#ffb84d')}d*=.25;if(u.o.userData.sh)u.o.userData.sh.material.opacity=.7}u.hp-=d;setHp(u);if(u.hp<=0){u.hp=0;die(u)}}
function die(u){burst(Z.sc,u.o.position.clone().setY(1),u.team?RED:BLUE,u.str?120:30,u.str?10:5,u.str?1.5:.8);if(u.str){ring(Z.sc,new T.Vector3(u.x,.2,0),u.team?RED:BLUE,1,10,1);snd('x');
    Z.sc.remove(u.o);toast(u.bar2?'🪓 打破敵方路障！':u.team?'💥 摧毀敵方'+(u.core?'主堡！':'防禦塔！'):'⚠ 我方'+(u.core?'主堡':'防禦塔')+'被摧毀了！',u.team?'#2bff9a':'#ff3d5a');if(u.core&&!u.bar2)end(!!u.team)}
  else{Z.dead.push({o:u.o,t:0});if(Z.ctl&&u.team===1){Z.kills=(Z.kills||0)+1;if(Z.kills%3===0)banner(Z.kills>=9?'無人能擋！':Z.kills>=6?'大殺特殺！':'三連殺！','操控時間擊倒 '+Z.kills+' 個','#00e5ff',800)}}}
function front(team){const L=Z.units.filter(u=>u.team===team&&!u.str&&u.hp>0);if(!L.length)return null;return L.reduce((a,b)=>team?(b.x<a.x?b:a):(b.x>a.x?b:a))}
function nearestEnemy(x,team,range){let best=null,bd=range;Z.units.forEach(u=>{if(u.team===team||u.hp<=0)return;if(u.str&&u.core&&Z.units.some(v=>v.team===u.team&&v.str&&!v.core&&v.hp>0))return;const d=Math.abs(u.x-x);if(d<bd){bd=d;best=u}});return best}
async function qLoop(){while(Z.state==='play'){const r=await ask({title:'⚔ 答對出招！'+(Z.combo>=2?'（再對 1 題放大招）':''),time:14,fast:true,exMs:5000});if(Z.state!=='play'||r.abort)return;Z.n++;
    if(r.ok){Z.combo++;Z.ult=Math.min(3,Z.ult+1);const dmg=90*r.mult*WMUL[wtier()];const tg=nearestEnemy(Z.hx,0,16)||nearestEnemy(Z.hx,0,99);Z.atk=1;
      if(tg)fire(Z.hero.position.clone().add(new T.Vector3(.6,1.4,0)),tg,hero().c2,dmg,true,2.6);
      if(G.ok%(Z.diff<1.5?2:3)===0){const s=unit(0,'super',Math.max(-27,Z.hx-1));toast('🛡️ 召喚超級兵！','#00e5ff')}
      if(Z.ult>=3){Z.ult=0;setTimeout(ult,500)}}
    else{Z.combo=0;Z.ult=0;if(!r.shield){const fx=Math.min(27,(front(1)||{x:22}).x+2);unit(1,'elite',fx);if(Z.diff>=1.8)unit(1,'super',fx+1);toast('⚠ 敵方派出菁英巨像'+(Z.diff>=1.8?'＋超級兵':'')+'！','#ff3d5a');Z.ecast=Math.min(Z.ecast,.5)}}
    hud();await new Promise(r=>setTimeout(r,450));if(r.ok&&Z.state==='play')await mobaAct()}}
/* ⚔ 答對後 15 秒親自操控英雄：移動、自動普攻變快、按技能鍵範圍爆擊 */
function mobaAct(){if(Z.state!=='play'||!Z.sc)return Promise.resolve();Z.ctl=1;Z.kills=0;Z.scd=0;const h=hero();const zh=$('#zHelp');if(zh)zh.style.opacity='0';
  return act({sec:10,title:'🕹 英雄操控時間！',col:'#00b4ff',btn:h.ski+'<br>技能',hint:'用搖桿帶英雄衝上前線（靠近敵人會自動攻擊，速度加倍）・按「技能」範圍爆擊・打塔要先清小兵',
    alive:()=>Z.state==='play'&&!!Z.sc,score:()=>'⚔ 擊倒 <b>'+Z.kills+'</b>',
    tick:(dt,inp)=>{Z.hx=clamp(Z.hx+inp.x*9*dt,-27,26);Z.hz=clamp(Z.hz-inp.y*7*dt,-2.9,2.9);if(Math.abs(inp.x)>.1)Z.hero.rotation.y=inp.x<0?-Math.PI/2:Math.PI/2;
      Z.scd-=dt;if(inp.act){if(Z.scd<=0){Z.scd=1.8;Z.atk=1;const p=new T.Vector3(Z.hx+(Z.hero.rotation.y<0?-1.5:1.5),.3,Z.hz);burst(Z.sc,p.clone().setY(1),h.c2,60,8,.9);ring(Z.sc,p,h.c2,.3,4.2,.5);snd('l');
        Z.units.forEach(u=>{if(u.team!==1||u.hp<=0)return;if(u.str){if(Math.abs(u.x-p.x)<4.6&&!(u.core&&Z.units.some(v=>v.team===1&&v.str&&!v.core&&v.hp>0)))hit(u,40*WMUL[wtier()])}else if(Math.hypot(u.x-p.x,u.z-p.z)<3.8)hit(u,85*WMUL[wtier()])})}}},
    end:()=>{Z.ctl=0;if(Z.hero)Z.hero.rotation.y=Math.PI/2;if(Z.kills)toast('🕹 操控時間擊倒 '+Z.kills+' 個敵人！','#2bff9a')}})}
function ult(){if(Z.state!=='play')return;const h=hero();banner(h.skn+'！','英雄大招・全場轟炸','#'+h.c2.toString(16).padStart(6,'0'));snd('l');const cx=(front(0)||{x:Z.hx+6}).x+4;
  for(let i=0;i<7;i++)setTimeout(()=>{if(Z.state!=='play')return;const x=cx+rnd(-5,5),z=rnd(-2.5,2.5);const p=new T.Vector3(x,.3,z);burst(Z.sc,p,h.c2,50,8,1);ring(Z.sc,p,h.c2,.3,4.5,.6);Z.units.forEach(u=>{if(u.team===1&&u.hp>0&&Math.hypot(u.x-x,u.z-z)<3.4)hit(u,u.str?55:120)})},i*130);
  Z.estun=2.5}
function hud(){const z=$('#zU');if(!z)return;z.innerHTML='⚡ 大招 '+'◆'.repeat(Z.ult)+'<span style="opacity:.3">'+'◆'.repeat(3-Z.ult)+'</span>　🔥 連擊 '+Z.combo;
  const sb=$('#zS');const f=u=>Math.max(0,Math.round(u.hp/u.max*100));sb.innerHTML='🔵 塔 '+f(Z.bT)+'%・堡 '+f(Z.bC)+'%　🔴 塔 '+f(Z.rT)+'%・堡 '+f(Z.rC)+'%'}
function end(win){if(Z.state!=='play')return;Z.state='end';closeQ();const a=A();const acc=G.n?G.ok/G.n:0;const mvp=win&&acc>=.85&&G.n>=6;let d=win?1+(mvp?1:0):-1;
  if(!win&&a.rk<5)d=0;const r0=rankOf(a.rk);a.rk=Math.max(0,a.rk+d);if(win)a.rkw++;else a.rkl++;const r1=rankOf(a.rk);if(r1.i>r0.i)try{window.chNews&&chNews('rank',{x:r1.nm})}catch(e){};try{window.chStatNow&&chStatNow()}catch(e){};
  let coin=Math.round(((win?80:20)+G.ok*(win?4:3))*gainMul());addCoin(coin);if(r1.i>r0.i)AX.rankReward(r0.i,r1.i);let wb='';if(win){AX.pass.ev('mobaWin');wb=AX.winBonus('moba')}gsave();
  if(win)for(let i=0;i<5;i++)setTimeout(()=>burst(Z.sc,new T.Vector3(29+rnd(-3,3),rnd(2,6),rnd(-3,3)),pick([0xffd23f,0x2bff9a,0x00e5ff]),80,9,1.5),i*200);
  setTimeout(()=>AX.result({en:win?'VICTORY':'DEFEAT',title:win?'勝利！':'失敗…',col:win?'#ffd23f':'#ff3d5a',win,
    sub:(r1.i>r0.i?'🎉 晉升 <b style="color:'+r1.col+'">'+r1.nm+'</b>！':r1.i<r0.i?'掉到 '+r1.nm+'，再接再厲！':'')+'<div style="margin-top:8px">'+rankBadge(a.rk,46)+'</div>'+(d>0?'<div style="color:#ffd86b;font-weight:900">★ +'+d+(mvp?'（MVP 加星！）':'')+'</div>':d<0?'<div style="color:#ff6b81;font-weight:900">★ −1</div>':(!win?'<div style="color:#9fd8ff">青銅段位保護：不扣星</div>':'')),
    rew:[r1.i>r0.i?'晉升獎勵：造型＋主遊戲裝備':'',wb].filter(Boolean).join('・'),rows:['🎯 答對 '+G.ok+'/'+G.n+'（'+Math.round(acc*100)+'%）','🔥 最高連擊 '+G.maxc,mvp?'🏅 MVP':''].filter(Boolean),coin,again:'moba'}),win?1600:1000)}
function update(dt,t){if(!Z.sc)return;
  if(Z.state==='play'){if(!Z.ctl)Z.t+=dt;Z.wave-=dt;if(Z.wave<=0){Z.wave=15;Z.wn=(Z.wn||0)+1;for(let i=0;i<3;i++)unit(0,'norm',-27-i*1.1);const en=3+Math.max(0,Math.floor((Z.diff-1.4)/.3));for(let i=0;i<en;i++)unit(1,'norm',27+i*1.1);if(Z.wn%3===0){unit(1,'super',30);toast('🔴 敵方超級兵出動！','#ff3d5a')}}
    /* 敵方將軍放技能 */
    Z.estun=Math.max(0,Z.estun-dt);if(Z.estun<=0){Z.ecast-=dt;if(Z.ecast<=0){Z.ecast=rnd(11,15)/Z.diff;const f=front(0);if(f){const p=new T.Vector3(f.x,.3,f.z);Z.eatk=1;setTimeout(()=>{if(Z.state!=='play')return;burst(Z.sc,p,RED,60,8,1.1);ring(Z.sc,p,RED,.3,4,.6);Z.units.forEach(u=>{if(u.team===0&&!u.str&&u.hp>0&&Math.hypot(u.x-p.x,u.z-p.z)<3)hit(u,55*Z.diff)})},500);toast('☄ 暗黑將軍施放隕石！','#ff3d5a')}}}
    /* 單位 AI */
    Z.units.forEach(u=>{if(u.hp<=0)return;u.cd-=dt;const tg=nearestEnemy(u.x,u.team,u.range+(u.str?0:.4));
      if(tg&&!(u.bar2)){if(u.cd<=0){u.cd=u.str?1.1:.8;if(u.str){fire(u.o.position.clone().setY(u.core?5.8:6.4),tg,u.team?RED:BLUE,u.dmg,false)}else{hit(tg,u.dmg);u.atk=1}}}
      else if(!u.str){u.x+=(u.team?-1:1)*u.spd*dt;const ah=Z.units.find(v=>v!==u&&v.team===u.team&&!v.str&&v.hp>0&&Math.abs(v.x-u.x)<.7&&Math.abs(v.z-u.z)<.6);if(ah)u.z+=(u.z>ah.z?1:-1)*dt*1.5;u.z=clamp(u.z,-2.6,2.6)}
      if(!u.str){u.o.position.set(u.x,Math.abs(Math.sin(t*10+u.x))*.08,u.z);if(u.atk>0){u.atk-=dt*4;u.o.rotation.z=Math.sin(u.atk*Math.PI)*.3*(u.team?1:-1)}}});
    Z.units=Z.units.filter(u=>u.hp>0||u.str);
    /* 我方英雄跟在前線後面、普攻 */
    if(!Z.ctl){const f=front(0);const want=clamp(f?f.x-2.2:-20,-26,22);Z.hx+=(want-Z.hx)*Math.min(1,dt*1.5);Z.hz+=(-2.2-Z.hz)*Math.min(1,dt*2)}Z.hero.position.x=Z.hx;Z.hero.position.z=Z.hz;Z.hcd=(Z.hcd||0)-dt;if(Z.hcd<=0){const e=nearestEnemy(Z.hx,0,6.5);if(e){Z.hcd=Z.ctl?.5:1.2;fire(Z.hero.position.clone().add(new T.Vector3(.5,1.3,0)),e,hero().c2,(Z.ctl?22:10)*WMUL[wtier()],false)}}
    const ef=front(1);const ew=clamp(ef?ef.x+2.2:20,-22,26);Z.ex+=(ew-Z.ex)*Math.min(1,dt*1.2);Z.eh.position.x=Z.ex;
    if(Z.t>360){const s0=Z.bT.hp/Z.bT.max+Z.bC.hp/Z.bC.max,s1=Z.rT.hp/Z.rT.max+Z.rC.hp/Z.rC.max;toast('⏰ 時間到！比較雙方塔的血量','#ffd23f');end(s1<s0-.15)}
    if((Z.hf=(Z.hf||0)+1)%20===0)hud()}
  /* 投射物 */
  for(let i=Z.proj.length-1;i>=0;i--){const p=Z.proj[i],to=p.to.o.position.clone().setY(p.to.str?3:1);const d=to.clone().sub(p.m.position);const l=d.length();
    if(l<.5||p.to.hp<=0){Z.sc.remove(p.m);p.m.geometry.dispose();Z.proj.splice(i,1);if(p.to.hp>0){hit(p.to,p.dmg);burst(Z.sc,p.m.position,p.col,p.big?50:12,p.big?7:3,.6)}
      if(p.aoe){ring(Z.sc,new T.Vector3(p.to.x,.2,p.to.z),p.col,.3,p.aoe+1,.5);Z.units.forEach(u=>{if(u!==p.to&&u.team===p.to.team&&!u.str&&u.hp>0&&Math.abs(u.x-p.to.x)<p.aoe)hit(u,p.dmg*.5)})}continue}
    p.m.position.add(d.multiplyScalar(Math.min(1,p.spd*dt/l)))}
  Z.dead=Z.dead.filter(d=>{d.t+=dt;d.o.position.y-=dt*1.5;d.o.rotation.x+=dt*3;if(d.t>.6){Z.sc.remove(d.o);return false}return true});
  Z.units.forEach(u=>{const sh=u.o.userData.sh;if(sh&&u.hp>0){const g=guarded(u);sh.material.opacity=Math.max(g?.16+.06*Math.sin(t*4):0,sh.material.opacity-dt*1.5)}});
  Z.units.forEach(u=>{if(u.str&&u.hp>0&&u.o.userData.cr){u.o.userData.cr.rotation.y=t*1.5;u.o.userData.cr.position.y=(u.core?4.3:4.8)+Math.sin(t*2)*.15}});
  Z.atk=Math.max(0,(Z.atk||0)-dt*2.2);Z.eatk=Math.max(0,(Z.eatk||0)-dt*2);animHero(Z.hero,t,dt,Math.abs(Z.hx-(Z.phx||Z.hx))+Math.abs(Z.hz-(Z.phz||Z.hz))>.01?1:0,Z.atk);Z.phx=Z.hx;Z.phz=Z.hz;animHero(Z.eh,t,dt,0,Z.eatk);if(Z.estun>0)Z.eh.rotation.z=Math.sin(t*10)*.05;else Z.eh.rotation.z=0;
  if(Z.pet){Z.pet.position.lerp(Z.hero.position.clone().add(new T.Vector3(-1,1.5,-1)),Math.min(1,dt*4));animPet(Z.pet,t)}
  const cx=clamp(Z.hx+5,-18,18);Z.cam.position.lerp(new T.Vector3(cx,15,17),Math.min(1,dt*2));Z.cam.lookAt(cx,0,-.5)}
AX.M.moba={enter,update,exit:()=>{Z.state='end';if(AX.ACT.stop)AX.ACT.stop(true);Z.sc=null}};
})();

/* ================= 模式四：島嶼大亨＋寵物孵化屋 ================= */
(function(){
const I={};AX._I=I;
const BL=[
 {k:'mine',nm:'晶礦場',ic:'⛏️',rate:30,cost:[150,400,900],d:'挖出發光的晶礦'},
 {k:'wind',nm:'風力發電廠',ic:'🌬️',rate:40,cost:[220,550,1200],d:'風車轉動產生電力'},
 {k:'farm',nm:'水耕溫室',ic:'🌱',rate:55,cost:[300,700,1500],d:'不用土也能種菜'},
 {k:'lab',nm:'科學實驗室',ic:'🧪',rate:75,cost:[420,950,2000],d:'研究新科技'},
 {k:'tower',nm:'氣象瞭望塔',ic:'📡',rate:100,cost:[600,1300,2700],d:'觀測天氣與星空'},
 {k:'port',nm:'太空港',ic:'🚀',rate:150,cost:[900,2000,4000],d:'發射火箭探索宇宙'}];
const EGGS=[{k:'c',nm:'普通蛋',cost:150,w:{c:70,r:25,e:5,l:0},col:0xdfe8f2},{k:'r',nm:'稀有蛋',cost:450,w:{c:20,r:50,e:25,l:5},col:0x3fb8ff},{k:'l',nm:'傳說蛋',cost:1000,w:{c:0,r:30,e:45,l:25},col:0xffb300}];
const CAP=8;
const rateNow=()=>BL.reduce((s,b)=>s+(A().bld[b.k]||0)*b.rate,0);
function settle(){const a=A();const now=Date.now();if(!a.tc){a.tc=now;a.bank=a.bank||0;return}const h=Math.min(CAP,(now-a.tc)/3600000);a.bank=Math.min(rateNow()*CAP,(a.bank||0)+rateNow()*h);a.tc=now}
const stored=()=>{const a=A();const h=a.tc?Math.min(CAP,(Date.now()-a.tc)/3600000):0;return Math.floor(Math.min(rateNow()*CAP,(a.bank||0)+rateNow()*h))};
/* ---------- 🎨 島嶼裝飾（晶幣買，或用競技場成就解鎖）---------- */
const DECO=[
 {k:'fl',nm:'彩色旗幟',c:80},{k:'lp',nm:'星光路燈',c:100},{k:'tr',nm:'櫻花樹',c:120},{k:'cs',nm:'寶箱山',c:200},{k:'cr',nm:'水晶柱',c:250},{k:'fn',nm:'水晶噴泉',c:300},{k:'rk',nm:'火箭模型',c:350},{k:'ar',nm:'彩虹拱門',c:400},{k:'st',nm:'英雄金像',c:600},
 {k:'tb',nm:'冠軍獎盃塔',lock:'闖關總星數達到 30 顆',ok:()=>sumStars()>=30},{k:'dg',nm:'屠龍紀念碑',lock:'和全班打倒一次世界 BOSS',ok:()=>Object.keys(AX.M2().bossC||{}).length>0},{k:'lg',nm:'鑽石段位旗',lock:'峽谷推塔升到鑽石',ok:()=>rankOf(A().rk).i>=4},{k:'eg',nm:'彩蛋神殿',lock:'找到 3 個隱藏彩蛋',ok:()=>Object.keys(AX.M2().secret||{}).length>=3}];
const DBY={};DECO.forEach(d=>DBY[d.k]=d);const NDS=6;
function sumStars(){const st=AX.M2().stg;return ['ext','egg','run'].reduce((s,k)=>s+Object.values(st[k].s).reduce((x,y)=>x+y,0),0)}
const V=()=>I.view;
const bldLv=(k,i)=>V()?(+String(V().ax.b||'000000')[i]||0):(A().bld[k]||0);
const decoMap=()=>{if(!V())return A().deco||{};const o={};String(V().ax.d||'').split(',').forEach(z=>{if(z.length>=3)o[z[0]]=z.slice(1)});return o};
function mkDeco(k){const g=new T.Group();const gl=c=>GL(c,1.6);
  if(k==='fl'){const p=M(new T.CylinderGeometry(.05,.05,2.4,8),MS(0xdddddd));p.position.y=1.2;g.add(p);[0xff4d6d,0xffcf3a,0x3da5ff].forEach((c,i)=>{const f=M(new T.PlaneGeometry(.7,.4),MS(c,{side:T.DoubleSide}));f.position.set(.36,2.2-i*.45,0);g.add(f)})}
  if(k==='lp'){const p=M(new T.CylinderGeometry(.06,.09,2.2,8),MS(0x2a2f38,{metalness:.7}));p.position.y=1.1;g.add(p);const h=M(new T.SphereGeometry(.22,12,10),gl(0xfff2a8),false);h.position.y=2.3;g.add(h)}
  if(k==='tr'){const t=M(new T.CylinderGeometry(.1,.16,1.2,6),MS(0x6a4a2a));t.position.y=.6;g.add(t);for(let i=0;i<4;i++){const l=M(new T.SphereGeometry(rnd(.45,.6),10,8),MS(pick([0xffb7d5,0xff8fc6,0xffd1e6]),{roughness:.8}));l.position.set(rnd(-.4,.4),1.4+rnd(0,.5),rnd(-.4,.4));g.add(l)}}
  if(k==='cs'){for(let i=0;i<4;i++){const b=M(new T.BoxGeometry(.6,.4,.45),MS(0x8a5a2b,{metalness:.3}));b.position.set((i%2)*.65-.3,.2+Math.floor(i/2)*.42,0);g.add(b);const s=M(new T.BoxGeometry(.62,.06,.47),MS(0xffd23f,{metalness:.9}));s.position.copy(b.position);s.position.y+=.12;g.add(s)}}
  if(k==='cr'){const c=M(new T.OctahedronGeometry(.5),gl(0x7fe7ff),false);c.scale.y=2.4;c.position.y=1.3;g.add(c);g.userData.spin=c}
  if(k==='fn'){const b=M(new T.CylinderGeometry(1,1.1,.4,20),MS(0xdfe6ef));b.position.y=.2;g.add(b);const w=M(new T.CylinderGeometry(.9,.9,.05,20),MS(0x4fc3ff,{roughness:.1,emissive:0x0a3a6a}),false);w.position.y=.38;g.add(w);const c=M(new T.OctahedronGeometry(.3),gl(0x7fe7ff),false);c.position.y=1.1;g.add(c);g.userData.spin=c}
  if(k==='rk'){const b=M(new T.CylinderGeometry(.22,.26,1.3,12),MS(0xf2f5f9));b.position.y=.9;g.add(b);const n=M(new T.ConeGeometry(.22,.45,12),MS(0x3d7bff));n.position.y=1.8;g.add(n);const f=M(new T.ConeGeometry(.16,.35,10),gl(0xff9a1a),false);f.rotation.x=Math.PI;f.position.y=.1;g.add(f)}
  if(k==='ar'){[0xff4d6d,0xff9a3d,0xffcf3a,0x2bff9a,0x3da5ff,0x9b5cff].forEach((c,i)=>{const t=M(new T.TorusGeometry(1.2-i*.08,.05,6,24,Math.PI),MS(c,{emissive:c,emissiveIntensity:.3}),false);t.position.y=.05;g.add(t)})}
  if(k==='st'){const ped=M(new T.CylinderGeometry(.6,.7,.5,8),MS(0xdfe6ef));ped.position.y=.25;g.add(ped);const h=V()?HBY[V().ax.h]||HEROES[0]:hero();const hr=mkHero(Object.assign({},h,{c1:0xffc83d,c2:0xfff3b0,c3:0x8a6a10}),0);hr.position.y=.5;hr.scale.setScalar(.8);g.add(hr)}
  if(k==='tb'){const b=M(new T.CylinderGeometry(.5,.6,.4,8),MS(0x2a2f3a));b.position.y=.2;g.add(b);for(let i=0;i<3;i++){const cup=M(new T.CylinderGeometry(.32-i*.06,.14,.5,12),MS(0xffc83d,{metalness:.9,roughness:.2}));cup.position.y=.7+i*.6;g.add(cup)}const s=M(new T.OctahedronGeometry(.18),gl(0xfff3b0),false);s.position.y=2.3;g.add(s);g.userData.spin=s}
  if(k==='dg'){const b=M(new T.BoxGeometry(1,1.6,.4),MS(0x3a3f4e,{flatShading:true}));b.position.y=.8;g.add(b);const e=M(new T.OctahedronGeometry(.25),gl(0xff3d5a),false);e.position.set(0,1.2,.25);g.add(e);[-1,1].forEach(s=>{const w=M(new T.ConeGeometry(.3,1.2,3),MS(0x5a0f2a));w.position.set(s*.7,1.4,0);w.rotation.z=-s*1.1;g.add(w)})}
  if(k==='lg'){const p=M(new T.CylinderGeometry(.05,.05,2.8,8),MS(0xffd23f,{metalness:.8}));p.position.y=1.4;g.add(p);const f=M(new T.PlaneGeometry(.9,.6),MS(0x2f7bf0,{side:T.DoubleSide,emissive:0x0a2a6a}));f.position.set(.47,2.5,0);g.add(f);const d=M(new T.OctahedronGeometry(.16),gl(0x9feaff),false);d.position.set(.47,2.5,.05);g.add(d)}
  if(k==='eg'){const b=M(new T.CylinderGeometry(.8,.9,.3,6),MS(0xe9dcff));b.position.y=.15;g.add(b);for(let i=0;i<4;i++){const c=M(new T.CylinderGeometry(.06,.06,1.2,6),MS(0xffffff));const a=i/4*Math.PI*2+.78;c.position.set(Math.cos(a)*.6,.9,Math.sin(a)*.6);g.add(c)}const e=M(new T.SphereGeometry(.28,14,12),MS(0xc77dff,{metalness:.6,emissive:0x40106a}));e.scale.y=1.3;e.position.y=.9;g.add(e);g.userData.spin=e}
  return g}
function mkHall(){const g=new T.Group();const w=MS(0xf4f1ea,{roughness:.6});const b=M(new T.BoxGeometry(2.4,.3,1.6),w);b.position.y=.15;g.add(b);
  [[-1,-.6],[1,-.6],[-1,.6],[1,.6]].forEach(([x,z])=>{const c=M(new T.CylinderGeometry(.09,.1,1.4,10),w);c.position.set(x,1,z);g.add(c)});const rf=M(new T.ConeGeometry(1.6,.6,4),MS(0xc2a46a,{roughness:.5}));rf.rotation.y=Math.PI/4;rf.position.y=2;rf.scale.z=.7;g.add(rf);
  const tro=new T.Group();tro.position.y=.3;g.add(tro);g.userData.tro=tro;const lb=label('🏛 榮譽展示館',{size:.42,bg:'rgba(60,40,0,.6)'});lb.position.y=2.75;g.add(lb);return g}
function fillHall(h,sum){const tro=h.userData.tro;while(tro.children.length)tro.remove(tro.children[0]);const items=[];
  const rk=rankOf(sum.rk);items.push(new T.Color(RANKS[rk.i][1]).getHex());if(sum.s>=10)items.push(0xcd7f32);if(sum.s>=30)items.push(0xc0c0c0);if(sum.s>=50)items.push(0xffd23f);if(sum.bd>0)items.push(0xff3d5a);if(sum.ch>0)items.push(0xff6bd6);if(sum.se>=3)items.push(0xc77dff);
  items.slice(0,6).forEach((c,i)=>{const cup=M(new T.CylinderGeometry(.13,.06,.26,10),MS(c,{metalness:.9,roughness:.2,emissive:c,emissiveIntensity:.25}),false);cup.position.set(-.75+i*.3,.25,0);tro.add(cup);const st=M(new T.CylinderGeometry(.03,.03,.1,6),MS(c,{metalness:.9}),false);st.position.set(-.75+i*.3,.07,0);tro.add(st)})}
function mySum(){const a=AX.M2();return {rk:a.rk||0,s:sumStars(),bd:a.bd||0,ch:(a.st||{}).eggWin||0,se:Object.keys(a.secret||{}).length,t:a.tn||'',sk:Object.keys(a.skins||{}).length,pn:Object.keys(a.pets||{}).length,w:a.rkw||0}}
function mkB(k,lv){const g=new T.Group();if(!lv){const r=M(new T.RingGeometry(1.1,1.35,32),new T.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.6,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}),false);r.rotation.x=-Math.PI/2;r.position.y=.05;g.add(r);const pl=label('＋ 建造',{color:'#9feaff',size:.45,bg:'rgba(0,30,60,.6)'});pl.position.y=1;g.add(pl);g.userData.holo=r;return g}
  const gold=lv>=3,acc=GL(lv>=3?0xffcc33:lv===2?0xc77dff:0x00e5ff,1.8);const base=M(new T.CylinderGeometry(1.3,1.4,.25,8),MS(0x39404d,{metalness:.5}));base.position.y=.12;g.add(base);
  if(k==='mine'){const rk=M(new T.DodecahedronGeometry(1,0),MS(0x5a5f6e,{roughness:.9}));rk.position.y=.8;rk.scale.set(1,.8,1);g.add(rk);for(let i=0;i<2+lv*2;i++){const c=M(new T.OctahedronGeometry(rnd(.15,.3)),GL(pick([0x3fe0ff,0xc77dff,0x2bff9a]),1.8),false);const a=rnd(0,6);c.position.set(Math.cos(a)*.7,rnd(.6,1.4),Math.sin(a)*.7);c.scale.y=1.8;g.add(c)}
    const ct=M(new T.BoxGeometry(.5,.3,.35),MS(0x8a5a2b,{metalness:.4}));ct.position.set(.9,.4,.6);g.add(ct)}
  if(k==='wind'){const tw=M(new T.CylinderGeometry(.12,.22,2.6+lv*.4,10),MS(0xe8eef5,{metalness:.3}));tw.position.y=1.4+lv*.2;g.add(tw);const hub=new T.Group();hub.position.set(0,2.7+lv*.4,.25);g.add(hub);for(let i=0;i<3;i++){const bl=M(new T.BoxGeometry(.14,1.3+lv*.15,.04),MS(0xffffff));bl.position.y=.65;const pv=new T.Group();pv.rotation.z=i*2.094;pv.add(bl);hub.add(pv)}const c=M(new T.SphereGeometry(.14,10,8),acc,false);hub.add(c);g.userData.spin=hub}
  if(k==='farm'){const dm=M(new T.SphereGeometry(1.15,20,12,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:0xbff6ff,transparent:true,opacity:.35,roughness:.05,metalness:.2}),false);dm.position.y=.25;g.add(dm);for(let i=0;i<6+lv*3;i++){const p=M(new T.ConeGeometry(.12,.4,6),MS(pick([0x2bd46a,0x7ddc4a,0x1faa5a])),false);p.position.set(rnd(-.7,.7),.45,rnd(-.7,.7));g.add(p)}const lt=M(new T.TorusGeometry(1.15,.03,6,32),acc,false);lt.rotation.x=Math.PI/2;lt.position.y=.27;g.add(lt)}
  if(k==='lab'){const b=M(new T.CylinderGeometry(.9,1,1,10),MS(0xdfe6ef,{metalness:.4}));b.position.y=.75;g.add(b);const d=M(new T.SphereGeometry(.9,18,10,0,Math.PI*2,0,Math.PI/2),MS(0x9fb3c8,{metalness:.7,roughness:.2}));d.position.y=1.25;g.add(d);const tb=M(new T.CylinderGeometry(.12,.12,.8,10),GL(0x2bff9a,1.6),false);tb.position.set(.8,1.1,.5);g.add(tb);const an=M(new T.CylinderGeometry(.03,.03,1,6),MS(0x444c58));an.position.y=2.4;g.add(an);const ab=M(new T.SphereGeometry(.08,8,6),acc,false);ab.position.y=2.95;g.add(ab)}
  if(k==='tower'){const tw=M(new T.CylinderGeometry(.35,.6,3+lv*.5,8),MS(0x6a7383,{metalness:.5}));tw.position.y=1.6+lv*.25;g.add(tw);const top=new T.Group();top.position.y=3.2+lv*.5;g.add(top);const dish=M(new T.SphereGeometry(.55,14,8,0,Math.PI*2,0,Math.PI/2.5),MS(0xffffff,{metalness:.4,side:T.DoubleSide}));dish.rotation.x=-1.1;top.add(dish);const bc=M(new T.SphereGeometry(.12,10,8),acc,false);bc.position.set(0,.35,.25);top.add(bc);g.userData.spin=top}
  if(k==='port'){const pad=M(new T.CylinderGeometry(1.2,1.2,.15,24),MS(0x2a2f3a,{metalness:.6}));pad.position.y=.3;g.add(pad);const rk=new T.Group();rk.position.y=.38;g.add(rk);const bd=M(new T.CylinderGeometry(.3,.35,1.8+lv*.3,14),MS(0xf2f5f9,{metalness:.4}));bd.position.y=.9+lv*.15;rk.add(bd);const ns=M(new T.ConeGeometry(.3,.6,14),MS(0xff3d5a));ns.position.y=2.1+lv*.3;rk.add(ns);
    [0,2.094,4.19].forEach(a=>{const f=M(new T.BoxGeometry(.05,.5,.4),MS(0xff3d5a));f.position.set(Math.cos(a)*.35,.3,Math.sin(a)*.35);f.rotation.y=-a;rk.add(f)});const fl=M(new T.ConeGeometry(.22,.5,10),GL(0xff9a1a,2.5),false);fl.rotation.x=Math.PI;fl.position.y=-.2;rk.add(fl);g.userData.rk=rk}
  const lr=M(new T.TorusGeometry(1.45,.05,6,32),acc,false);lr.rotation.x=Math.PI/2;lr.position.y=.26;g.add(lr);
  const lb=label(BL.find(b=>b.k===k).nm+' Lv.'+lv,{color:gold?'#ffcc33':'#fff',size:.42,bg:'rgba(10,20,40,.6)'});lb.position.y=k==='tower'?5:3.6;g.add(lb);g.scale.setScalar(.85+lv*.08);return g}
function enter(L){I.view=AX.visit||null;AX.visit=null;if(!I.view)settle();const sc=new T.Scene();I.sc=sc;
  sc.background=new T.Color(0x8ec5ff);sc.fog=new T.Fog(0xbfe0ff,60,160);const cam=new T.PerspectiveCamera(45,innerWidth/innerHeight,.1,300);I.cam=cam;I.yaw=.6;I.drag=null;
  const sky=new T.Mesh(new T.SphereGeometry(140,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:new T.Color(0x3d7bff)},b:{value:new T.Color(0xffd6a8)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a;uniform vec3 b;varying vec3 p;void main(){gl_FragColor=vec4(mix(b,a,clamp(p.y*1.5+.3,0.,1.)),1.);}'}));sc.add(sky);
  sc.add(new T.HemisphereLight(0xffffff,0x6a5a8a,.85));const sun=new T.DirectionalLight(0xfff2dd,1.1);sun.position.set(10,20,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const s2=sun.shadow.camera;s2.left=-12;s2.right=12;s2.top=12;s2.bottom=-12;sc.add(sun);
  const gt=noiseTex('#3fae5a',.2,4000);gt.repeat.set(4,4);const top=M(new T.CylinderGeometry(9,8.6,1,40),MS(0xffffff,{map:gt,roughness:.9,metalness:0}));top.position.y=-.5;sc.add(top);
  const rock=M(new T.ConeGeometry(8.6,9,10,3),MS(0x6b5a4a,{roughness:.95,flatShading:true}));rock.rotation.x=Math.PI;rock.position.y=-5.5;sc.add(rock);
  for(let i=0;i<10;i++){const c=M(new T.OctahedronGeometry(rnd(.4,.9)),GL(pick([0x3fe0ff,0xc77dff,0xffd23f]),1.4),false);const a=i/10*Math.PI*2;c.position.set(Math.cos(a)*rnd(4,7),-rnd(3,8),Math.sin(a)*rnd(4,7));sc.add(c)}
  const path=M(new T.RingGeometry(3.6,4.4,48),MS(0xd9c7a0,{roughness:1,side:T.DoubleSide}),false);path.rotation.x=-Math.PI/2;path.position.y=.01;sc.add(path);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2+.26;const x=Math.cos(a)*8,z=Math.sin(a)*8;const tr=M(new T.CylinderGeometry(.1,.15,.8,6),MS(0x6a4a2a));tr.position.set(x,.4,z);sc.add(tr);const lf=M(new T.SphereGeometry(rnd(.5,.7),10,8),MS(pick([0x2a9d4a,0x4cc26a,0xf7a8c8]),{roughness:.8}));lf.position.set(x,1.1,z);sc.add(lf)}
  /* 中央：英雄＋孵化屋 */
  const vh=I.view?(()=>{const h=HBY[I.view.ax.h]||HEROES[0];const sk=SKINS[I.view.ax.hs];return sk?Object.assign({},h,sk.c):h})():hero();const hr=mkHero(vh,I.view?0:undefined);hr.position.set(0,0,.6);sc.add(hr);I.hero=hr;
  const hall=mkHall();hall.position.set(2.2,0,-1.6);hall.rotation.y=-.5;sc.add(hall);fillHall(hall,I.view?I.view.ax:mySum());I.hall=hall;
  I.dslots=Array.from({length:NDS},(_,i)=>{const a=(i+.5)/BL.length*Math.PI*2;return {i,x:Math.cos(a)*6.3,z:Math.sin(a)*6.3,g:null}});drawD();
  /* 👑 島主範本島：把其餘裝飾也全部擺上外圈 */
  if(I.view&&I.view.ax.tpl){const ex=['cs','cr','rk','lg','tr','lp','fl'];ex.forEach((k,i)=>{const a=(i+.5)/ex.length*Math.PI*2+.2,g=mkDeco(k);g.scale.setScalar(.8);g.position.set(Math.cos(a)*7.35,0,Math.sin(a)*7.35);g.rotation.y=-Math.atan2(g.position.z,g.position.x)+Math.PI/2;sc.add(g)})}
  const hatch=new T.Group();hatch.position.set(-2.2,0,-1.6);const hb=M(new T.CylinderGeometry(.9,1,.3,16),MS(0xffe7f3));hb.position.y=.15;hatch.add(hb);const eg=M(new T.SphereGeometry(.45,18,14),MS(0xfff6d6,{roughness:.3}));eg.scale.y=1.3;eg.position.y=.85;hatch.add(eg);I.egg=eg;I.hatchG=hatch;const hl=label('🥚 孵化屋',{size:.45,bg:'rgba(60,10,40,.6)'});hl.position.y=2;hatch.add(hl);sc.add(hatch);
  I.slots=BL.map((b,i)=>{const a=i/BL.length*Math.PI*2;return {b,x:Math.cos(a)*5.9,z:Math.sin(a)*5.9,g:null}});drawB();
  I.pets=[];PETS.filter(p=>I.view?(I.view.ax.tpl||p.id===I.view.ax.p):A().pets[p.id]).forEach(p=>{const o=mkPet(p);o.scale.setScalar(1.3);const a=rnd(0,6),r=rnd(2,3.4);o.position.set(Math.cos(a)*r,.6,Math.sin(a)*r);sc.add(o);I.pets.push({o,pet:p,tx:o.position.x,tz:o.position.z,w:0})});
  if(!I.view&&!AX.M2().secret.isl&&Math.random()<.4){const mg=new T.Group();const st=M(new T.CylinderGeometry(.08,.1,.25,8),MS(0xfff3d6));st.position.y=.12;mg.add(st);const cp=M(new T.SphereGeometry(.22,14,10,0,Math.PI*2,0,Math.PI/2),MS(0xffc83d,{metalness:.8,roughness:.2,emissive:0x6a4a00}));cp.position.y=.22;mg.add(cp);const a=rnd(0,6),r=rnd(6.8,7.6);mg.position.set(Math.cos(a)*r,0,Math.sin(a)*r);sc.add(mg);I.mush=mg}
  I.clouds=[];for(let i=0;i<10;i++){const g=new T.Group();for(let k=0;k<4;k++){const c=M(new T.SphereGeometry(rnd(1.2,2),10,8),MS(0xffffff,{roughness:1}),false);c.position.set(rnd(-2,2),rnd(-.3,.4),rnd(-1,1));g.add(c)}g.position.set(rnd(-50,50),rnd(-6,10),rnd(-50,50));sc.add(g);I.clouds.push(g)}
  useScene(sc,cam,false);
  const cv=$('#axc');I.pd=e=>{if(e.target!==cv)return;I.drag=e.clientX;I.dx=0};I.pm=e=>{if(I.drag==null)return;I.yaw-=(e.clientX-I.drag)*.01;I.dx+=Math.abs(e.clientX-I.drag);I.drag=e.clientX};I.pu=e=>{const was=I.drag!=null;I.drag=null;if(was&&I.mush&&(I.dx||0)<6&&e&&e.target===cv){const r=cv.getBoundingClientRect();const v=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const rc=new T.Raycaster();rc.setFromCamera(v,I.cam);if(rc.intersectObject(I.mush,true).length){burst(I.sc,I.mush.position.clone().setY(.5),0xffd23f,80,6,1.2);I.sc.remove(I.mush);I.mush=null;AX.secret('isl')}}};cv.addEventListener('pointerdown',I.pd);addEventListener('pointermove',I.pm);addEventListener('pointerup',I.pu);
  ui(L)}
function drawD(){const dm=decoMap();I.dslots.forEach(s=>{if(s.g){I.sc.remove(s.g);disposeScene(s.g);s.g=null}const k=dm[s.i];if(k&&DBY[k]){s.g=mkDeco(k);s.g.position.set(s.x,0,s.z);s.g.rotation.y=-Math.atan2(s.z,s.x)+Math.PI/2;I.sc.add(s.g)}})}
function drawB(){I.slots.forEach((s,si)=>{if(s.g){I.sc.remove(s.g);disposeScene(s.g)}const lv=bldLv(s.b.k,si);s.g=mkB(s.b.k,lv);s.g.position.set(s.x,0,s.z);s.g.rotation.y=-Math.atan2(s.z,s.x)+Math.PI/2;I.sc.add(s.g)})}
function ui(L){if(I.view)return visitUI(L);const a=A();const st=stored(),rt=rateNow();
  L.innerHTML='<button class="x" type="button" data-q aria-label="回大廳">✕</button>'
   +'<div class="hud"><div class="glass">'+coinHTML()+'</div><div class="glass">🏭 每小時 ◆'+rt+'</div><div class="glass">🐾 寵物 '+Object.keys(a.pets).length+'/'+PETS.length+'</div></div>'
   +'<div class="glass" id="iP" style="position:absolute;left:12px;top:66px;bottom:12px;width:min(370px,calc(100% - 24px));padding:12px;overflow:auto">'
   +'<div class="tt" style="font-size:24px">🏝️ 我的浮空島</div><div style="font-size:12.5px;color:#cfe3ff;margin-bottom:8px">建築會<b>自動生產晶幣</b>（離線也會，最多存 '+CAP+' 小時）。收成時要答 3 題，答對越多收越多！</div>'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button type="button" class="btn gold" id="iC"'+(st<1?' disabled':'')+'>💰 收成 ◆'+st+'</button><button type="button" class="btn green" id="iD">📝 答題賺晶幣</button><button type="button" class="btn" id="iFP" style="background:linear-gradient(135deg,#7b5cff,#ff5ad1);border-color:#fff">👀 走進島上蓋（第一人稱）</button><button type="button" class="btn red" id="iH">🥚 孵化屋</button><button type="button" class="btn" id="iHall">🏛 展示館</button><button type="button" class="btn" id="iDeco" style="background:linear-gradient(135deg,#ff6bd6,#7b4dff)">🎨 裝飾</button><button type="button" class="btn gray" id="iVis">🏝 參觀同學</button><button type="button" class="btn gold" id="iHelp">💡 怎麼賺晶幣？</button></div>'
   +BL.map(b=>{const lv=a.bld[b.k]||0;return '<div class="axhc" style="--hc:'+(lv>=3?'#ffcc33':lv?'#00e5ff':'#5a6b85')+';cursor:default"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div><b>'+b.ic+' '+b.nm+'</b> <small style="color:#ffd86b">Lv.'+lv+'/3</small><div style="font-size:12px;color:#bcd2ee">'+b.d+'・'+(lv?'每小時 ◆'+lv*b.rate:'還沒建造')+'</div></div>'
     +(lv<3?'<button type="button" class="btn" data-b="'+b.k+'" style="padding:6px 12px;font-size:13px"'+(coins()<b.cost[lv]?' disabled':'')+'>'+(lv?'升級':'建造')+' ◆'+b.cost[lv]+'</button>':'<span style="color:#ffcc33;font-weight:900;font-size:13px">★ MAX</span>')+'</div></div>'}).join('')+'</div>';
  $('[data-q]',L).onclick=()=>AX.hub();
  $$('[data-b]',L).forEach(b=>b.onclick=()=>{const B=BL.find(x=>x.k===b.dataset.b),lv=a.bld[B.k]||0;settle();if(!spend(B.cost[lv]))return;a.bld[B.k]=lv+1;gsave();snd('l');drawB();const s=I.slots.find(s=>s.b===B);burst(I.sc,new T.Vector3(s.x,1.5,s.z),0xffd23f,90,7,1.2);ring(I.sc,new T.Vector3(s.x,.1,s.z),0x00e5ff,.5,4,.7);banner(lv?'升級完成！':'建造完成！',B.nm+' Lv.'+(lv+1),'#2bff9a');ui(L)});
  $('#iHall').onclick=()=>hallUI(L);$('#iHelp').onclick=()=>coinHelp(L,false);if(!a.islTip){a.islTip=1;gsave();setTimeout(()=>{if(I.sc&&!I.view)coinHelp(L,true)},600)}$('#iDeco').onclick=()=>decoUI(L);$('#iVis').onclick=()=>visitList(L);$('#iC').onclick=()=>harvest(L);$('#iD').onclick=()=>drill(L);$('#iH').onclick=()=>hatchUI(L);$('#iFP').onclick=()=>fpStart(L)}
async function harvest(L){const st=stored();if(st<1)return;$('#iP').style.display='none';let ok=0;for(let i=0;i<3;i++){const r=await ask({title:'💰 收成答題 '+(i+1)+'/3',time:25});if(r.abort||!I.sc)return;if(r.ok)ok++}
  AX.pass.ev('harvest');const a=A();settle();const got=Math.round(st*(.4+.2*ok));a.bank=Math.max(0,(a.bank||0)-st);addCoin(got);gsave();snd('l');for(let i=0;i<4;i++)setTimeout(()=>burst(I.sc,new T.Vector3(rnd(-4,4),2,rnd(-4,4)),0xffd23f,50,6,1.2),i*150);banner('收成 ◆'+got,'答對 '+ok+'/3（收成 '+Math.round((.4+.2*ok)*100)+'%）','#ffd23f');ui(L)}
async function drill(L){$('#iP').style.display='none';let ok=0,sum=0;for(let i=0;i<5;i++){const r=await ask({title:'📝 答題賺晶幣 '+(i+1)+'/5',time:25});if(r.abort||!I.sc)return;if(r.ok){ok++;const v=Math.round(10*r.mult*gainMul());sum+=v;toast('＋◆'+v,'#ffd23f')}}
  addCoin(sum);gsave();banner('賺到 ◆'+sum,'答對 '+ok+'/5','#2bff9a');snd('r');ui(L)}
/* 💡 晶幣怎麼賺、裝飾怎麼買（第一次進島自動跳出，之後按按鈕再看） */
function coinHelp(L,first){const p=$('#iP');p.style.display='block';p.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b class="tt" style="font-size:24px">💡 晶幣怎麼賺？</b><button type="button" class="btn gray" data-c style="padding:6px 12px">'+(first?'我知道了！':'返回')+'</button></div>'
  +(first?'<p style="font-size:15px;color:#ffd86b;font-weight:800;margin:6px 0">歡迎來到你的浮空島！先看看怎麼賺晶幣，把島蓋得又酷又漂亮 ✨</p>':'')
  +'<div style="display:grid;gap:8px;margin-top:6px">'
  +[['🎯🥚⏱️','玩競技場','撤離行動、蛋蛋淘汰賽、極速挑戰、峽谷推塔：答對越多、成績越好，晶幣越多'],['🗺','闖關拿星星','每一關第一次通關有晶幣，拿到三星再送 ◆50；首領關還有限定造型'],['💰','島上收成','建築會自動生產晶幣（離線也會），按「收成」答 3 題就能領，答對越多領越多'],['📝','答題賺晶幣','島上按「答題賺晶幣」，5 題每答對一題就有晶幣'],['🎫','賽季通行證','完成每日、每週任務升級，領晶幣和獎勵'],['🐾','寵物加成','帶寵物出門，每一局多拿 5%～25% 晶幣']].map(x=>'<div style="display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.06)"><span style="font-size:24px;flex:none">'+x[0]+'</span><span><b>'+x[1]+'</b><br><small style="color:#cfe3ff">'+x[2]+'</small></span></div>').join('')+'</div>'
  +'<div style="margin-top:10px;padding:10px;border-radius:12px;background:rgba(255,210,60,.1);border:1px solid rgba(255,210,60,.4);font-size:13.5px;line-height:1.7"><b>🛒 晶幣可以買：</b><br>🏗️ 建築（會幫你賺更多晶幣）→ 下面的建築清單<br>🎨 裝飾（旗幟、路燈、櫻花樹、噴泉、彩虹拱門、英雄金像…）→「🎨 裝飾」<br>🥚 寵物蛋 →「🥚 孵化屋」<br>🦸 英雄、武器升級 → 競技場大廳「英雄庫」<br><b>👑 稀有裝飾買不到</b>：冠軍獎盃塔、屠龍紀念碑、鑽石段位旗、彩蛋神殿，要靠成就解鎖！</div>'
  +'<p style="font-size:12.5px;color:#8fb3d9;margin:8px 0 0">島蓋得越用心，越有機會被選進「前 10 名」，浮在 Boss 島或競技場島旁邊給全班看！</p>';
  $('[data-c]',p).onclick=()=>ui(L)}
function hallUI(L){const a=AX.M2(),s=mySum(),r=rankOf(s.rk);const p=$('#iP');const card=(ic,t,v,c)=>'<div style="padding:10px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid '+(c||'rgba(140,210,255,.3)')+';text-align:center"><div style="font-size:30px">'+ic+'</div><b style="font-size:13px">'+t+'</b><div style="font-weight:900;color:#ffd86b">'+v+'</div></div>';
  const best=A().best||{};p.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b class="tt" style="font-size:24px">🏛 榮譽展示館</b><button type="button" class="btn gray" data-c style="padding:6px 12px">返回</button></div><p style="font-size:13px;color:#cfe3ff;margin:4px 0 8px">你在競技場的成就都收藏在這裡，同學來參觀你的島時也看得到！成就越多，展示館上的獎盃越多。</p>'
  +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+card('🛡️','段位',r.nm+(r.max?' '+r.st+'★':' ★'+r.st),r.col)+card('⚔️','推塔勝場',s.w+' 勝')+card('🗺','闖關星星','★ '+s.s+' / 180')
  +card('🐉','世界 BOSS 傷害',s.bd)+card('🥚','淘汰賽冠軍',s.ch+' 次')+card('⏱','極速最佳',best.run?(best.run/1000).toFixed(1)+' 秒':'—')
  +card('🎨','英雄造型',s.sk+' / '+Object.keys(SKINS).length)+card('🐾','寵物',s.pn+' / '+PETS.length)+card('❓','隱藏彩蛋',s.se+' / 6')+'</div>'
  +'<div style="margin-top:10px"><b>🏅 稱號收藏</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">'+(Object.keys(a.titles).length?Object.keys(a.titles).map(k=>'<span style="padding:3px 10px;border-radius:99px;background:rgba(255,210,60,.15);border:1px solid #ffd23f;font-weight:800;font-size:13px">'+E(AX.TITLES[k])+'</span>').join(''):'<span style="color:#8fb3d9">還沒有</span>')+'</div></div>'
  +'<div style="margin-top:10px"><b>🏆 首領關獎盃</b><div style="font-size:13px;color:#cfe3ff;margin-top:4px">'+['ext','egg','run'].map(k=>{const S=a.stg[k];return ({ext:'🎯 撤離',egg:'🥚 淘汰賽',run:'⏱ 極速'})[k]+'：'+[5,10,15,20].map(n=>S.s[n]?'👑'+n:'<span style="opacity:.3">🔒'+n+'</span>').join(' ')}).join('<br>')+'</div></div>';
  $('[data-c]',p).onclick=()=>ui(L)}
function decoUI(L){const a=A();a.deco=a.deco||{};a.dOwn=a.dOwn||{};const p=$('#iP');let sel=0;
  const draw=()=>{const dm=a.deco;p.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b class="tt" style="font-size:24px">🎨 裝飾我的島</b><span>'+coinHTML()+' <button type="button" class="btn gray" data-c style="padding:6px 12px">返回</button></span></div><p style="font-size:13px;color:#cfe3ff;margin:4px 0 8px">島上有 '+NDS+' 個裝飾位置（建築之間）。先選位置，再選要放的裝飾。部分裝飾要靠競技場成就解鎖！</p>'
    +'<div style="display:flex;gap:6px;flex-wrap:wrap">'+Array.from({length:NDS},(_,i)=>'<button type="button" class="axhc'+(i===sel?' on':'')+'" data-s="'+i+'" style="margin:0;padding:6px 10px">📍 '+(i+1)+'：'+(dm[i]&&DBY[dm[i]]?E(DBY[dm[i]].nm):'空')+'</button>').join('')+'</div>'
    +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px">'+DECO.map(d=>{const own=a.dOwn[d.k]||(d.ok&&d.ok());const lock=!own&&d.ok;return '<button type="button" class="axhc" data-d="'+d.k+'" style="margin:0;text-align:left;opacity:'+(lock?.5:1)+'"'+(lock?' disabled':'')+'><b>'+E(d.nm)+'</b><br><small style="color:'+(own?'#2bff9a':'#ffd86b')+'">'+(own?'✔ 擁有・放到位置 '+(sel+1):lock?'🔒 '+E(d.lock):'◆'+d.c+' 購買並放上'+(coins()<d.c?'<br><span style="color:#ff9aa8">還差 ◆'+(d.c-coins())+'，去玩競技場或收成就能賺到</span>':''))+'</small></button>'}).join('')+'</div>'
    +'<button type="button" class="btn gray" data-x style="margin-top:8px;padding:6px 12px">🧹 清空位置 '+(sel+1)+'</button> <button type="button" class="btn gold" data-h style="margin-top:8px;padding:6px 12px">💡 怎麼賺晶幣？</button>';
    $('[data-c]',p).onclick=()=>ui(L);$('[data-h]',p).onclick=()=>coinHelp(L,false);$$('[data-s]',p).forEach(b=>b.onclick=()=>{sel=+b.dataset.s;draw()});$('[data-x]',p).onclick=()=>{delete a.deco[sel];gsave();drawD();draw()};
    $$('[data-d]',p).forEach(b=>b.onclick=()=>{const d=DBY[b.dataset.d];const own=a.dOwn[d.k]||(d.ok&&d.ok());if(!own){if(!d.c||!spend(d.c))return;a.dOwn[d.k]=1}a.deco[sel]=d.k;gsave();snd('l');drawD();const s=I.dslots[sel];burst(I.sc,new T.Vector3(s.x,1.5,s.z),0xff6bd6,60,6,1);sel=(sel+1)%NDS;draw()})};draw()}
function visitList(L){const p=$('#iP');const S=AX.sess&&AX.sess();const peers=(window.__peers||[]).filter(x=>!x.ow&&x.look&&x.look.sw===window.WKEY&&x.look.ax&&x.look.ax.b);
  p.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b class="tt" style="font-size:24px">🏝 參觀同學的島</b><button type="button" class="btn gray" data-c style="padding:6px 12px">返回</button></div>'
   +(!S?'<p style="color:#ffd86b">要先登入雲端帳號，才能看到同學的島喔！</p>':peers.length?'<p style="font-size:13px;color:#cfe3ff">看看同學把浮空島蓋成什麼樣子、展示館裡有哪些獎盃！</p>'+peers.map((x,i)=>{const k=rankOf(x.look.ax.rk);return '<button type="button" class="axhc" data-v="'+i+'" style="width:100%;text-align:left"><b>'+E(x.n)+'</b> '+(x.same?'':'<small style="color:#8fb3d9">（其他班）</small>')+(x.look.ax.t?' <span style="color:#ffd86b">「'+E(x.look.ax.t)+'」</span>':'')+'<br><small style="color:'+k.col+'">'+k.nm+'</small><small style="color:#bcd2ee">・建築 '+String(x.look.ax.b).split('').reduce((s,v)=>s+(+v),0)+' 級・★'+(x.look.ax.s||0)+'</small></button>'}).join(''):'<p style="color:#8fb3d9">同學還沒有在競技場蓋島，或還沒存檔。過一陣子再來看看！</p>');
  $('[data-c]',p).onclick=()=>ui(L);$$('[data-v]',p).forEach(b=>b.onclick=()=>{const x=peers[+b.dataset.v];snd('c');AX.visit={name:x.n,ax:x.look.ax};setMode(AX.M.isl)})}
function visitUI(L){const v=I.view,x=v.ax,k=rankOf(x.rk);L.innerHTML='<button class="x" type="button" data-q aria-label="回我的島">✕</button><div class="glass" style="position:absolute;left:12px;top:12px;padding:12px 16px;max-width:min(360px,calc(100% - 80px))"><div style="font-size:12px;color:#8fb3d9;letter-spacing:2px">參觀中</div><div class="tt" style="font-size:24px">🏝 '+E(v.name)+' 的浮空島</div>'
  +(x.t?'<div style="color:#ffd86b;font-weight:900">「'+E(x.t)+'」</div>':'')+'<div style="font-size:14px;line-height:1.7;margin-top:4px">🛡️ <b style="color:'+k.col+'">'+k.nm+'</b>（推塔 '+(x.w||0)+' 勝）<br>🗺 闖關 ★'+(x.s||0)+'・🐉 BOSS 傷害 '+(x.bd||0)+'<br>🎨 造型 '+(x.sk||0)+' 套・🐾 寵物 '+(x.pn||0)+' 隻・❓ 彩蛋 '+(x.se||0)+'/6</div>'+(x.tpl?'<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(255,210,63,.12);border:1px solid rgba(255,210,63,.5);font-size:13px;line-height:1.65;max-height:38vh;overflow:auto"><b style="color:#ffd86b">👑 這是「全部蒐集完」的樣子，照著做你也可以！</b><br>🏭 六座建築 Lv3：收成、闖關賺 ◆ 晶幣升級<br>🎨 9 種裝飾：用 ◆ 晶幣購買<br>🏆 冠軍獎盃塔：闖關總星數 30 顆<br>🐲 屠龍紀念碑：和全班打倒世界 BOSS<br>💎 鑽石段位旗：峽谷推塔升到鑽石<br>🥚 彩蛋神殿：找到 3 個隱藏彩蛋<br>🐾 8 隻寵物：孵化屋孵蛋（傳說蛋最容易出鳳凰）<br>🎨 黃金傳說造型：峽谷推塔升到「傳說」段位</div>':'')+'<button type="button" class="btn" data-b style="margin-top:8px">🏠 回我的島</button></div>';
  const back=()=>{AX.visit=null;if(AX.lockInfo&&AX.lockInfo().locked)AX.hub();else setMode(AX.M.isl)};$('[data-q]',L).onclick=back;$('[data-b]',L).onclick=back;const fb=document.createElement('button');fb.type='button';fb.className='btn';fb.style.cssText='position:absolute;right:12px;bottom:16px;background:linear-gradient(135deg,#7b5cff,#ff5ad1);border-color:#fff';fb.textContent='👀 走進去逛逛';L.appendChild(fb);fb.onclick=()=>fpStart(L);banner('參觀 '+v.name+' 的島','',  '#2bff9a')}
function hatchUI(L){const a=A();const p=$('#iP');p.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b class="tt" style="font-size:24px">🥚 孵化屋</b><button type="button" class="btn gray" data-c style="padding:6px 12px">返回</button></div><p style="font-size:13px;color:#cfe3ff">買一顆蛋，看看會孵出什麼寵物！重複的寵物會退還 30% 晶幣。</p>'
  +EGGS.map(e=>'<div class="axhc" style="--hc:#'+e.col.toString(16).padStart(6,'0')+';cursor:default"><div style="display:flex;justify-content:space-between;align-items:center"><div><b>'+e.nm+'</b><div style="font-size:12px;color:#bcd2ee">'+['c','r','e','l'].filter(k=>e.w[k]).map(k=>'<span style="color:'+PR[k][1]+'">'+PR[k][0]+' '+e.w[k]+'%</span>').join('・')+'</div></div><button type="button" class="btn gold" data-e="'+e.k+'" style="padding:6px 12px"'+(coins()<e.cost?' disabled':'')+'>◆'+e.cost+'</button></div></div>').join('')
  +'<div style="margin-top:8px;font-size:13px;color:#8fb3d9">圖鑑：'+PETS.map(x=>a.pets[x.id]?'<span style="color:'+PR[x.r][1]+'">'+x.nm+'</span>':'？？？').join('、')+'</div>';
  $('[data-c]',p).onclick=()=>ui(L);$$('[data-e]',p).forEach(b=>b.onclick=()=>hatch(L,EGGS.find(e=>e.k===b.dataset.e)))}
/* 🥚 孵蛋：連點蛋蛋讓牠破殼！裂痕越來越多、光從縫裡透出來（稀有度的顏色），最後爆開 */
const HCSS='#htO{position:absolute;inset:0;z-index:16;pointer-events:auto;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}'
 +'#htO .tp{position:absolute;left:50%;top:clamp(60px,10vh,100px);transform:translateX(-50%);text-align:center;width:min(480px,calc(100% - 30px));pointer-events:none}'
 +'#htO .tp b{display:block;font-size:clamp(24px,4.4vw,38px);font-weight:900;font-style:italic;color:#fff;text-shadow:0 0 18px var(--hc),0 3px 0 #000}'
 +'#htO .tp small{display:block;font-size:15px;color:#fff4d6;text-shadow:0 1px 3px #000;margin-top:4px}'
 +'#htO .br{height:16px;margin:10px auto 0;width:80%;border-radius:10px;background:rgba(0,0,0,.55);border:2px solid rgba(255,255,255,.6);overflow:hidden}#htO .br i{display:block;height:100%;width:0;background:linear-gradient(90deg,#fff,var(--hc));box-shadow:0 0 14px var(--hc);transition:width .12s}'
 +'#htO .tap{position:absolute;left:50%;bottom:clamp(30px,8vh,70px);transform:translateX(-50%);padding:14px 34px;border-radius:99px;font-size:22px;font-weight:900;color:#fff;background:linear-gradient(135deg,#ffb35c,#ff4d8d);border:3px solid #fff;box-shadow:0 0 24px rgba(255,77,141,.7);animation:htP .7s infinite;pointer-events:none;white-space:nowrap}'
 +'@keyframes htP{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.08)}}'
 +'#htO .pop{position:absolute;font-size:30px;font-weight:900;color:#fff;text-shadow:0 0 10px var(--hc),0 2px 0 #000;pointer-events:none;animation:htU .7s ease-out forwards}@keyframes htU{to{transform:translateY(-70px) scale(1.4);opacity:0}}'
 +'#htF{position:absolute;inset:0;z-index:17;pointer-events:none;background:#fff;opacity:0;transition:opacity .5s}'
 +'#htC{pointer-events:auto;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.4);z-index:18;width:min(340px,calc(100% - 40px));padding:18px;border-radius:22px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--hc) 55%,transparent),rgba(8,12,30,.94) 70%);border:3px solid var(--hc);box-shadow:0 0 40px var(--hc);opacity:0;transition:all .45s cubic-bezier(.2,1.6,.4,1)}'
 +'#htC.on{transform:translate(-50%,-50%) scale(1);opacity:1}#htC .r{font-size:15px;font-weight:900;letter-spacing:4px;color:var(--hc)}#htC .n{font-size:34px;font-weight:900;margin:4px 0;text-shadow:0 0 16px var(--hc)}#htC .s{font-size:24px;letter-spacing:4px}#htC p{margin:6px 0 12px;color:#dfeaff;font-size:14px}';
function hatch(L,e){if(I.view||I.hatching||!spend(e.cost))return;I.hatching=1;const a=A();let r=Math.random()*100,k='c';for(const kk of ['c','r','e','l']){if(r<e.w[kk]){k=kk;break}r-=e.w[kk]}const pool=PETS.filter(p=>p.r===k);const pet=pick(pool);
  /* 先把寵物存起來（中途離開也不會不見） */
  const dup=!!a.pets[pet.id];a.pets[pet.id]=(a.pets[pet.id]||0)+1;if(!a.pet)a.pet=pet.id;if(dup)addCoin(Math.round(e.cost*.3));gsave();
  if(!$('#htCss')){const st=document.createElement('style');st.id='htCss';st.textContent=HCSS;document.head.appendChild(st)}
  const P=$('#iP');if(P)P.style.display='none';$$('#axL>.hud,#axL>.x').forEach(x=>x.style.visibility='hidden');
  const rc=PR[pet.r][1],need=({c:10,r:13,e:16,l:20})[pet.r];const hc=new T.Color(rc).getHex();let n=0,doneH=false;
  I.pets.forEach((q,i)=>{const an=i/Math.max(1,I.pets.length)*Math.PI*1.2+.2;q.tx=2.4+Math.cos(an)*2.2;q.tz=1.6+Math.sin(an)*2.2;q.w=999});I.hatchG.children.forEach(x=>{if(x.isSprite)x.visible=false});const eg=I.egg;eg.material.color.setHex(e.col);eg.material.emissive=eg.material.emissive||new T.Color();eg.material.emissive.setHex(0x000000);eg.scale.set(1.4,1.85,1.4);I.hc=1;
  const cracks=new T.Group();eg.add(cracks);const beams=new T.Group();beams.position.set(-2.2,1.1,-1.6);I.sc.add(beams);I.hBeams=beams;
  const o=document.createElement('div');o.id='htO';o.style.setProperty('--hc',rc);o.innerHTML='<div class="tp"><b>'+E(e.nm)+'在動了…</b><small>👆 連點畫面，幫牠破殼！</small><div class="br"><i></i></div></div><div class="tap">👆 點！點！點！</div>';L.appendChild(o);
  const fl=document.createElement('div');fl.id='htF';fl.style.pointerEvents='none';L.appendChild(fl);const bar=$('.br i',o),tt=$('.tp b',o),sm=$('.tp small',o);
  const msgs=[[.3,'喀…有裂痕了！'],[.55,'裡面有光透出來！'],[.8,'快出來了！！'],[.95,'最後一下！！！']];
  const tap=ev=>{if(doneH)return;n++;const f=n/need;bar.style.width=Math.min(100,f*100)+'%';I.shake=.35+f*.5;snd('c');
    /* 點擊的數字跳出來 */
    const pp=document.createElement('div');pp.className='pop';pp.textContent=['喀！','啪！','咚！','💥','✨'][n%5];const x=ev&&ev.clientX!=null?ev.clientX:innerWidth/2,y=ev&&ev.clientY!=null?ev.clientY:innerHeight/2;pp.style.left=(x-20)+'px';pp.style.top=(y-30)+'px';o.appendChild(pp);setTimeout(()=>pp.remove(),700);
    /* 裂痕 */
    const cr=M(new T.BoxGeometry(.018,rnd(.12,.26),.018),new T.MeshBasicMaterial({color:f>.5?hc:0x3a2a1a}),false);const th=rnd(0,Math.PI*2),ph=rnd(.6,2.4);cr.position.set(Math.sin(ph)*Math.cos(th)*.452,Math.cos(ph)*.452,Math.sin(ph)*Math.sin(th)*.452);cr.lookAt(cr.position.clone().multiplyScalar(2));cr.rotateZ(rnd(-1,1));cracks.add(cr);
    burst(I.sc,new T.Vector3(-2.2+rnd(-.3,.3),1.2,-1.6+rnd(-.3,.3)),f>.5?hc:e.col,10+Math.round(f*20),3,.6);
    /* 光從縫裡透出來；稀有度越高越亮 */
    if(f>.3){eg.material.emissive.setHex(hc);eg.material.emissiveIntensity=(f-.3)*1.6}
    if(f>.55&&beams.children.length<Math.round((f-.5)*16)){const b=new T.Mesh(new T.ConeGeometry(.12,4,8,1,true),new T.MeshBasicMaterial({color:hc,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));b.geometry.translate(0,2,0);b.rotation.set(rnd(-1.2,1.2),rnd(0,6),rnd(-1.2,1.2));b.scale.set(.3,.3,.3);beams.add(b)}
    msgs.forEach(([v,m])=>{if(f>=v&&!o['m'+v]){o['m'+v]=1;sm.textContent=m;tt.textContent=pet.r==='l'&&f>.5?'✨ 金色的光！？':pet.r==='e'&&f>.5?'紫色的光…是史詩嗎！？':tt.textContent}});
    if(n>=need)boom()};
  o.addEventListener('pointerdown',e=>{e.preventDefault();tap(e)});const kd=ev=>{if(ev.code==='Space'||ev.code==='Enter'){ev.preventDefault();tap()}};document.addEventListener('keydown',kd);
  const boom=()=>{doneH=true;document.removeEventListener('keydown',kd);o.remove();fl.style.opacity='1';snd(pet.r==='l'||pet.r==='e'?'l':'r');
    setTimeout(()=>{if(!I.sc)return;fl.style.opacity='0';const pos=new T.Vector3(-2.2,1.2,-1.6);eg.remove(cracks);eg.visible=false;eg.material.emissiveIntensity=0;
      for(let i=0;i<3;i++)setTimeout(()=>{if(I.sc){burst(I.sc,pos,i===1?0xffffff:hc,120,9,1.6);ring(I.sc,new T.Vector3(-2.2,.2+i*.6,-1.6),hc,.5,7,1)}},i*180);
      if(pet.r==='l'||pet.r==='e'){for(let i=0;i<8;i++)setTimeout(()=>{if(I.sc)burst(I.sc,new T.Vector3(-2.2+rnd(-3,3),rnd(1,4),-1.6+rnd(-3,3)),pick([0xffe066,0xff6bd6,0x7fe7ff,0x2bff9a]),60,6,1.4)},300+i*160)}
      /* 光柱 */
      const col=new T.Mesh(new T.CylinderGeometry(.9,.9,30,24,1,true),new T.MeshBasicMaterial({color:hc,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));col.position.set(-2.2,15,-1.6);I.sc.add(col);I.hCol=col;
      const po=mkPet(pet);po.position.set(-2.2,1.4,-1.6);po.scale.setScalar(.1);I.sc.add(po);I.newPet={o:po,t:0};I.pets.push({o:po,pet,tx:-2.2,tz:-1.6,w:4});
      const c=document.createElement('div');c.id='htC';c.style.setProperty('--hc',rc);c.innerHTML='<div class="r">'+PR[pet.r][0]+'</div><div class="n">'+E(pet.nm)+'</div><div class="s">'+'★'.repeat({c:1,r:2,e:3,l:4}[pet.r])+'</div><p>晶幣 +'+Math.round(PR[pet.r][2]*100)+'%'+(dup?'<br>（已經有了，退還 ◆'+Math.round(e.cost*.3)+'）':'<br>🎉 新寵物加入你的島！')+'</p><button type="button" class="btn gold" style="padding:8px 22px">太棒了！</button>';
      L.appendChild(c);requestAnimationFrame(()=>c.classList.add('on'));
      const fin=()=>{if(!c.isConnected)return;c.remove();fl.remove();I.hc=0;if(I.hCol){I.sc&&I.sc.remove(I.hCol);I.hCol=null}if(I.hBeams){I.sc&&I.sc.remove(I.hBeams);I.hBeams=null}eg.scale.set(1,1.3,1);eg.visible=true;I.hatching=0;I.pets.forEach(q=>q.w=0);I.hatchG.children.forEach(x=>{if(x.isSprite)x.visible=true});$$('#axL>.hud,#axL>.x').forEach(x=>x.style.visibility='');if(I.sc)ui(L)};
      $('button',c).onclick=fin},380)}}
function update(dt,t){if(!I.sc)return;if(I.fp)fpUpdate(dt,t);else{if(I.drag==null)I.yaw+=dt*.08;const r=17;I.cam.position.set(Math.sin(I.yaw)*r,10,Math.cos(I.yaw)*r);I.cam.lookAt(0,.5,0)}
  animHero(I.hero,t,dt,0,0);I.hero.rotation.y=Math.sin(t*.3)*.6;
  I.slots.forEach(s=>{const u=s.g&&s.g.userData;if(!u)return;if(u.spin)u.spin.rotation[s.b.k==='wind'?'z':'y']+=dt*(s.b.k==='wind'?3:1);if(u.holo)u.holo.material.opacity=.4+Math.sin(t*3)*.2;if(u.rk)u.rk.position.y=.38+Math.sin(t*2)*.05});
  if(I.hc&&!I.fp){const tp=new T.Vector3(-4.3,2,1.1);I.hcp=I.hcp||I.cam.position.clone();I.hcp.lerp(tp,Math.min(1,dt*3));I.cam.position.copy(I.hcp);I.cam.lookAt(-2.2,1,-1.6)}else I.hcp=null;
  if(I.hBeams){I.hBeams.rotation.y+=dt*.8;I.hBeams.children.forEach((b,i)=>{const s2=Math.min(1,b.scale.x+dt*1.5);b.scale.set(s2,s2,s2);b.material.opacity=.35+Math.sin(t*10+i)*.15})}if(I.hCol){I.hCol.material.opacity=Math.max(0,I.hCol.material.opacity-dt*.06);I.hCol.rotation.y+=dt}
  if(I.shake>0){I.shake-=dt;I.egg.rotation.z=Math.sin(t*30)*.25*Math.min(1,I.shake);I.egg.position.y=.85+Math.abs(Math.sin(t*12))*.15}else{I.egg.rotation.z=0;I.egg.position.y=.85+Math.sin(t*2)*.05}
  if(I.newPet){I.newPet.t+=dt;I.newPet.o.scale.setScalar(Math.min(1.8,.1+I.newPet.t*1.5));if(I.newPet.t>2.5){I.newPet.o.scale.setScalar(1.3);I.newPet=null}}
  I.pets.forEach(p=>{p.w-=dt;if(p.w<=0){const a=rnd(0,6),rr=rnd(1.6,3.4);p.tx=Math.cos(a)*rr;p.tz=Math.sin(a)*rr;p.w=rnd(2,5)}const d=new T.Vector3(p.tx-p.o.position.x,0,p.tz-p.o.position.z);const dl=d.length();if(dl>.1){p.o.position.addScaledVector(d.normalize(),dt*Math.min(3.4,1.2+dl*.8));p.o.rotation.y=Math.atan2(d.x,d.z)}if(p.jump){p.jump=Math.max(0,p.jump-dt*1.6);p.o.rotation.y+=dt*9}p.o.position.y=.6+Math.sin((p.jump||0)*Math.PI)*1.1;animPet(p.o,t)});
  I.clouds.forEach((c,i)=>{c.position.x+=dt*(.5+i%3*.2);if(c.position.x>60)c.position.x=-60});(I.dslots||[]).forEach(s=>{if(s.g&&s.g.userData.spin)s.g.userData.spin.rotation.y+=dt*1.5});
  if(!I.view&&(I.f=(I.f||0)+1)%60===0){const b=$('#iC');if(b&&!I.hatching){const st=stored();b.textContent='💰 收成 ◆'+st;b.disabled=st<1}}}
/* 👩‍🏫 島主（老師）：競技場全部全開——關卡、晶幣、英雄、武器、造型、寵物、裝飾、建築（只放在記憶體，老師模式不存檔） */
AX.teachFull=function(){const a=AX.M2();if(a.__full)return;a.__full=1;a.spent=a.spent||0;a.earn=a.spent+999999;
  HEROES.forEach(h=>{a.own[h.id]=1;a.wt[h.id]=2});PETS.forEach(x=>a.pets[x.id]=1);a.pet=a.pet||'p8';BL.forEach(b=>a.bld[b.k]=3);a.dOwn=a.dOwn||{};DECO.forEach(d=>a.dOwn[d.k]=1);
  if(!a.deco||!Object.keys(a.deco).length)a.deco={0:'st',1:'tb',2:'fn',3:'ar',4:'dg',5:'eg'};
  Object.keys(AX.SKINS).forEach(k=>a.skins[k]=1);Object.keys(AX.TITLES).forEach(k=>a.titles[k]=1);Object.keys(AX.FRAMES).forEach(k=>a.frames[k]=1);a.frame='gold';a.title=a.title||'r6';a.tn=a.tn||'傳說英雄';
  ['ext','egg','run'].forEach(k=>{const S=a.stg[k];S.max=20;for(let i=1;i<=20;i++)S.s[i]=3});a.rk=Math.max(a.rk||0,35);['hub','ext','egg','run','isl','boss'].forEach(k=>a.secret[k]=1)};
/* ================= 👀 第一人稱：走在自己的浮空島上，看著哪裡就在哪裡蓋 ================= */
const FCSS='#fpO{position:absolute;inset:0;z-index:15;pointer-events:none}#fpO .pk{pointer-events:auto}#fpO>*{pointer-events:auto}'
 +'#fpO .ch{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:2px solid rgba(255,255,255,.85);box-shadow:0 0 8px rgba(0,0,0,.5);pointer-events:none;transition:all .15s}'
 +'#fpO .ch.on{width:40px;height:40px;margin:-20px 0 0 -20px;border-color:#ffe066;box-shadow:0 0 14px #ffcc33}'
 +'#fpO .jy{position:absolute;left:22px;bottom:22px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.1),rgba(255,255,255,.2));border:2px solid rgba(255,255,255,.5);touch-action:none}'
 +'#fpO .jy i{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#2bff9a);box-shadow:0 0 16px #2bff9a}'
 +'#fpO .ab{position:absolute;right:22px;bottom:26px;min-width:120px;max-width:min(260px,45vw);min-height:64px;padding:10px 16px;border-radius:22px;font-size:16px;font-weight:900;color:#fff;background:linear-gradient(135deg,#ffb35c,#ff5a8a);border:3px solid #fff;box-shadow:0 6px 20px rgba(255,90,138,.5);touch-action:none;line-height:1.25}'
 +'#fpO .ab[disabled]{background:rgba(30,40,70,.7);box-shadow:none;border-color:rgba(255,255,255,.35);color:#cfe3ff}'
 +'#fpO .tp{position:absolute;left:50%;top:12px;transform:translateX(-50%);padding:8px 16px;border-radius:14px;background:rgba(8,14,34,.72);border:1px solid rgba(255,255,255,.25);color:#fff;font-weight:800;font-size:14px;white-space:nowrap}'
 +'#fpO .tp .coin{margin-left:6px}#fpO .bk{position:absolute;right:12px;top:12px;padding:8px 14px;border-radius:12px;font-weight:900;font-size:14px;color:#fff;background:rgba(10,16,36,.78);border:1px solid rgba(255,255,255,.35)}'
 +'#fpO .tg{position:absolute;left:50%;top:calc(50% + 34px);transform:translateX(-50%);padding:5px 12px;border-radius:10px;background:rgba(8,14,34,.75);color:#ffe9a8;font-weight:800;font-size:14px;white-space:nowrap;pointer-events:none}#fpO .tg:empty{display:none}'
 +'#fpO .kb{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);font-size:12px;color:#e6f1ff;text-shadow:0 1px 2px #000;pointer-events:none;white-space:nowrap}'
 +'#fpO .pk{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,calc(100% - 24px));max-height:78%;overflow:auto;padding:12px;border-radius:18px;background:rgba(8,14,34,.92);border:1px solid rgba(255,255,255,.25)}'
 +'#fpO .pk .g{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}#fpO .pk button.it{text-align:left;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(140,210,255,.3);color:#fff;font-size:14px}#fpO .pk button.it[disabled]{opacity:.45}'
 +'@media (max-width:700px){#fpO .jy{width:116px;height:116px}#fpO .ab{min-height:56px;font-size:14px}#fpO .kb{display:none}}';
function fpStart(L){if(I.fp)return;if(!$('#fpCss')){const st=document.createElement('style');st.id='fpCss';st.textContent=FCSS;document.head.appendChild(st)}
  const P=$('#iP');if(P)P.style.display='none';$$('#axL>.hud,#axL>.x',document).forEach(x=>x.style.visibility='hidden');
  const o=document.createElement('div');o.id='fpO';o.innerHTML='<div class="tp">👀 第一人稱'+(I.view?'・參觀中':'・走到空地或建築前面，看著它按按鈕')+(I.view?'':' '+coinHTML())+'</div><button type="button" class="bk">🧭 回到鳥瞰</button><div class="ch"></div><div class="tg"></div><div class="jy"><i></i></div><button type="button" class="ab" disabled>四處走走</button><div class="kb">WASD／方向鍵走路・拖曳畫面轉頭・E 或空白鍵互動</div>';
  L.appendChild(o);I.fp={x:0,z:4.6,yaw:0,pitch:-.12,jx:0,jy:0,K:{},bob:0,tgt:null,o};I.hero.visible=false;I.cam.fov=68;I.cam.updateProjectionMatrix();
  const F=I.fp;
  /* 搖桿 */
  const jy=$('.jy',o),kn=$('i',jy);let jid=null;const jm=e=>{const r=jy.getBoundingClientRect(),R=r.width/2;let dx=e.clientX-r.left-R,dy=e.clientY-r.top-R;const l=Math.hypot(dx,dy);if(l>R){dx*=R/l;dy*=R/l}kn.style.transform='translate('+dx+'px,'+dy+'px)';F.jx=dx/R;F.jy=-dy/R};
  jy.addEventListener('pointerdown',e=>{jid=e.pointerId;try{jy.setPointerCapture(jid)}catch(_){}jm(e);e.preventDefault()});jy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
  const ju=e=>{if(e.pointerId!==jid)return;jid=null;F.jx=F.jy=0;kn.style.transform=''};jy.addEventListener('pointerup',ju);jy.addEventListener('pointercancel',ju);
  /* 拖曳轉頭（畫布上任何地方） */
  const cv=$('#axc');let lid=null,lx=0,ly=0;F.ld=e=>{if(e.target!==cv||lid!=null)return;lid=e.pointerId;lx=e.clientX;ly=e.clientY};
  F.lm=e=>{if(e.pointerId!==lid)return;F.yaw-=(e.clientX-lx)*.0055;F.pitch=clamp(F.pitch-(e.clientY-ly)*.004,-1,.6);lx=e.clientX;ly=e.clientY};F.lu=e=>{if(e.pointerId===lid)lid=null};
  cv.addEventListener('pointerdown',F.ld);addEventListener('pointermove',F.lm);addEventListener('pointerup',F.lu);addEventListener('pointercancel',F.lu);
  /* 鍵盤 */
  const map=c=>({KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',KeyD:'r',ArrowLeft:'tl',ArrowRight:'tr'})[c];
  F.kd=e=>{if(!I.fp||e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const m=map(e.code);if(m){F.K[m]=1;e.preventDefault();e.stopPropagation()}else if(e.code==='KeyE'||e.code==='Space'||e.code==='Enter'){e.preventDefault();e.stopPropagation();if(!e.repeat)fpAct()}};
  F.ku=e=>{const m=map(e.code);if(m)F.K[m]=0};document.addEventListener('keydown',F.kd,true);document.addEventListener('keyup',F.ku,true);
  $('.ab',o).onclick=()=>fpAct();$('.bk',o).onclick=()=>fpEnd(true);
  /* 標示目前看著的東西 */
  const hl=new T.Mesh(new T.RingGeometry(.9,1,40),new T.MeshBasicMaterial({color:0xffe066,transparent:true,opacity:.85,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));hl.rotation.x=-Math.PI/2;hl.visible=false;I.sc.add(hl);F.hl=hl;
  banner('👀 第一人稱模式',I.view?'走進同學的島逛逛':'看著空地按按鈕就能蓋','#2bff9a');snd('up')}
function fpEnd(rebuild){const F=I.fp;if(!F)return;I.fp=null;const cv=$('#axc');if(cv)cv.removeEventListener('pointerdown',F.ld);removeEventListener('pointermove',F.lm);removeEventListener('pointerup',F.lu);removeEventListener('pointercancel',F.lu);
  document.removeEventListener('keydown',F.kd,true);document.removeEventListener('keyup',F.ku,true);if(F.o&&F.o.isConnected)F.o.remove();if(F.hl&&I.sc){I.sc.remove(F.hl)}
  if(I.hero)I.hero.visible=true;if(I.cam){I.cam.fov=45;I.cam.updateProjectionMatrix()}$$('#axL>.hud,#axL>.x',document).forEach(x=>x.style.visibility='');const P=$('#iP');if(P)P.style.display='';if(rebuild&&I.sc)ui(AX.layer())}
/* 看著哪一個東西：建築位置、裝飾位置、孵化屋、寵物 */
function fpTarget(){const F=I.fp;const fx=-Math.sin(F.yaw),fz=-Math.cos(F.yaw);let best=null,bs=-1;
  const cand=[];I.slots.forEach((s,i)=>cand.push({t:'b',s,i,x:s.x,z:s.z,r:1.5}));if(!I.view){I.dslots.forEach((s,i)=>cand.push({t:'d',s,i,x:s.x,z:s.z,r:1}));cand.push({t:'h',x:-2.2,z:-1.6,r:1.1})}
  I.pets.forEach(p=>cand.push({t:'p',p,x:p.o.position.x,z:p.o.position.z,r:.7}));
  cand.forEach(c=>{const dx=c.x-F.x,dz=c.z-F.z,d=Math.hypot(dx,dz);if(d>5.2||d<.05)return;const dot=(dx*fx+dz*fz)/d;const need=Math.cos(Math.min(.75,Math.atan2(c.r,d)+.12));if(dot<need)return;const sc=dot*2-d*.12+(c.t==='p'?.3:0);if(sc>bs){bs=sc;best=c}});return best}
function fpLabel(c){if(!c)return ['',I.view?'四處走走':'四處走走',true];const a=A();
  if(c.t==='b'){const B=c.s.b,lv=bldLv(B.k,c.i);if(I.view)return [B.ic+' '+B.nm+' Lv.'+lv,'👏 按讚',false];if(lv>=3)return [B.ic+' '+B.nm+' 已滿級','⭐ 已滿級',true];return [B.ic+' '+B.nm+(lv?' Lv.'+lv:'（空地）'),(lv?'⬆️ 升級':'🏗️ 建造')+' ◆'+B.cost[lv],coins()<B.cost[lv]]}
  if(c.t==='d'){const k=(a.deco||{})[c.i];return ['📍 裝飾位置 '+(c.i+1)+(k&&DBY[k]?'：'+DBY[k].nm:'（空）'),k?'🔄 換裝飾':'🎨 放裝飾',false]}
  if(c.t==='h')return ['🥚 孵化屋','🥚 孵蛋',false];
  if(c.t==='p'){const nm=(c.p.pet&&c.p.pet.nm)||'寵物';return ['🐾 '+nm,'💕 摸摸 '+nm,false]}return ['','四處走走',true]}
function fpAct(){const F=I.fp;if(!F)return;const c=F.tgt;if(!c)return;const a=A();
  if(c.t==='b'){const B=c.s.b;if(I.view){burst(I.sc,new T.Vector3(c.x,2.5,c.z),0xff6bd6,50,5,1);snd('c');toast('👏 幫 '+B.nm+' 按讚！','#ff6bd6');return}const lv=a.bld[B.k]||0;if(lv>=3)return;settle();if(!spend(B.cost[lv])){toast('晶幣不夠喔！收成或去玩競技場賺晶幣','#ffd23f');return}
    a.bld[B.k]=lv+1;gsave();snd('l');drawB();burst(I.sc,new T.Vector3(c.x,1.5,c.z),0xffd23f,90,7,1.2);ring(I.sc,new T.Vector3(c.x,.1,c.z),0x00e5ff,.5,4,.7);banner(lv?'升級完成！':'建造完成！',B.nm+' Lv.'+(lv+1),'#2bff9a');fpCoins();return}
  if(c.t==='d')return fpPick(c.i);
  if(c.t==='h'){fpEnd(false);ui(AX.layer());hatchUI(AX.layer());return}
  if(c.t==='p'){const o=c.p.o;c.p.jump=1;burst(I.sc,o.position.clone().setY(o.position.y+.6),0xff7ab8,36,3,1);snd('c');heart(o.position)}}
function heart(pos){const g=label('💕',{size:.6,bg:'rgba(0,0,0,0)'});g.position.copy(pos).setY(pos.y+.8);I.sc.add(g);let t=0;const f=()=>{if(!I.sc){return}t+=.016;g.position.y+=.012;if(g.material)g.material.opacity=Math.max(0,1-t);if(t<1)requestAnimationFrame(f);else{I.sc.remove(g)}};requestAnimationFrame(f)}
function fpCoins(){const F=I.fp;if(F&&F.o){$$('[data-coin]',F.o).forEach(x=>x.textContent=coins().toLocaleString())}}
function fpPick(si){const F=I.fp,a=A();a.deco=a.deco||{};a.dOwn=a.dOwn||{};const old=$('.pk',F.o);if(old)old.remove();const d=document.createElement('div');d.className='pk';
  const draw=()=>{d.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">🎨 位置 '+(si+1)+' 放什麼？</b><span>'+coinHTML()+' <button type="button" class="btn gray" data-c style="padding:4px 10px">✕</button></span></div><div class="g">'
   +DECO.map(x=>{const own=a.dOwn[x.k]||(x.ok&&x.ok());const lock=!own&&x.ok;return '<button type="button" class="it" data-d="'+x.k+'"'+(lock||(!own&&coins()<(x.c||0))?' disabled':'')+'><b>'+E(x.nm)+'</b><br><small>'+(own?'✅ 已擁有':lock?'🔒 '+E(x.lock):'◆'+x.c)+'</small></button>'}).join('')
   +'</div>'+(a.deco[si]?'<button type="button" class="btn gray" data-x style="margin-top:8px;padding:6px 12px">🧹 清空這個位置</button>':'');
   $('[data-c]',d).onclick=()=>d.remove();const cx=$('[data-x]',d);if(cx)cx.onclick=()=>{delete a.deco[si];gsave();drawD();d.remove()};
   $$('[data-d]',d).forEach(b=>b.onclick=()=>{const x=DBY[b.dataset.d];const own=a.dOwn[x.k]||(x.ok&&x.ok());if(!own){if(!x.c||!spend(x.c))return;a.dOwn[x.k]=1}a.deco[si]=x.k;gsave();snd('l');drawD();const s=I.dslots[si];burst(I.sc,new T.Vector3(s.x,1.5,s.z),0xff6bd6,60,6,1);banner('擺好了！',x.nm,'#ff6bd6');fpCoins();d.remove()})};
  draw();F.o.appendChild(d)}
function fpUpdate(dt,t){const F=I.fp;if(!F.o.isConnected){fpEnd(false);return}const K=F.K;
  if(K.tl)F.yaw+=dt*1.8;if(K.tr)F.yaw-=dt*1.8;const mf=clamp(F.jy+(K.f?1:0)-(K.b?1:0),-1,1),ms=clamp(F.jx+(K.r?1:0)-(K.l?1:0),-1,1);
  const fx=-Math.sin(F.yaw),fz=-Math.cos(F.yaw),rx=Math.cos(F.yaw),rz=-Math.sin(F.yaw);const sp=3.2*dt;let nx=F.x+(fx*mf+rx*ms)*sp,nz=F.z+(fz*mf+rz*ms)*sp;
  /* 不能走出島外、不能穿過建築 */
  const obs=[[2.2,-1.6,1.4],[-2.2,-1.6,1.1],[0,.6,.5]].concat(I.slots.filter((s,i)=>bldLv(s.b.k,i)>0).map(s=>[s.x,s.z,1.25])).concat(I.dslots.filter(s=>s.g).map(s=>[s.x,s.z,.6]));
  obs.forEach(([ox,oz,r])=>{const dx=nx-ox,dz=nz-oz,d=Math.hypot(dx,dz);if(d<r&&d>1e-4){nx=ox+dx/d*r;nz=oz+dz/d*r}});const rr=Math.hypot(nx,nz);if(rr>8){nx*=8/rr;nz*=8/rr}
  const mv=Math.hypot(nx-F.x,nz-F.z);F.x=nx;F.z=nz;F.bob+=mv*5.5;
  const ey=1.55+Math.sin(F.bob)*.05;I.cam.position.set(F.x,ey,F.z);I.cam.lookAt(F.x+fx*Math.cos(F.pitch),ey+Math.sin(F.pitch),F.z+fz*Math.cos(F.pitch));
  /* 我的寵物跟在旁邊 */
  const me=I.pets.find(p=>p.pet&&p.pet.id===A().pet)||I.pets[0];if(me&&!I.view){const tx=F.x+fx*1.6+rx*.9,tz=F.z+fz*1.6+rz*.9;me.tx=tx;me.tz=tz;me.w=1}
  const c=fpTarget();F.tgt=c;const [tg,lb,dis]=fpLabel(c);const ab=$('.ab',F.o),ch=$('.ch',F.o),te=$('.tg',F.o);if(ab.__l!==lb+dis){ab.__l=lb+dis;ab.innerHTML=lb;ab.disabled=!!dis}if(te.textContent!==tg)te.textContent=tg;ch.classList.toggle('on',!!c);
  if(c){F.hl.visible=true;F.hl.position.set(c.x,.06,c.z);const r=c.r*.95;F.hl.scale.set(r,r,r);F.hl.material.opacity=.55+Math.sin(t*6)*.3}else F.hl.visible=false}
AX.M.isl={enter,update,exit:()=>{try{fpEnd(false)}catch(e){}const cv=$('#axc');cv.removeEventListener('pointerdown',I.pd);removeEventListener('pointermove',I.pm);removeEventListener('pointerup',I.pu);I.sc=null}};
})();

/* ================= 🐉 全班世界 BOSS（全班共用血量，每週換一隻）================= */
(function(){
const B={};AX._B=B;
const BOSSES=[{nm:'熔岩巨像',c1:0x3a2a24,c2:0xff5a1a,sky:0x1a0806,k:'golem'},{nm:'冰霜巨龍',c1:0x2a4a6a,c2:0x7fe7ff,sky:0x06101e,k:'dragon'},{nm:'機械泰坦',c1:0x3a424e,c2:0x39ff88,sky:0x061410,k:'titan'},{nm:'暗影魔王',c1:0x1c0f2a,c2:0xd14dff,sky:0x0a0414,k:'demon'}];
const wkNo=()=>{const d=new Date();const j=new Date(d.getFullYear(),0,1);return Math.ceil(((d-j)/864e5+j.getDay()+1)/7)};
AX.bossOf=()=>BOSSES[wkNo()%BOSSES.length];
function mkBoss(b){const g=new T.Group(),P={};const body=MS(b.c1,{roughness:.6,metalness:.4,flatShading:true}),glow=GL(b.c2,2.2),dark=MS(0x0c0c10,{roughness:.8});
  const tor=new T.Group();tor.position.y=5.5;g.add(tor);P.tor=tor;
  const ch=M(new T.DodecahedronGeometry(2.6,0),body,false);ch.scale.set(1.2,1,0.9);tor.add(ch);const core=M(new T.OctahedronGeometry(.8),glow,false);core.position.set(0,.2,2.1);tor.add(core);P.core=core;
  for(let i=0;i<7;i++){const cr=M(new T.BoxGeometry(.12,rnd(.8,1.8),.05),glow,false);cr.position.set(rnd(-2,2),rnd(-1.5,1.5),2.1+rnd(-.3,.2));cr.rotation.z=rnd(-1,1);tor.add(cr)}
  const hd=new T.Group();hd.position.set(0,3,.4);tor.add(hd);P.head=hd;const hm=M(new T.DodecahedronGeometry(1.15,0),body,false);hm.scale.set(1.1,.9,1);hd.add(hm);P.headMesh=hm;
  [-1,1].forEach(s=>{const e=M(new T.SphereGeometry(.2,10,8),GL(0xffffff,3),false);e.position.set(s*.45,.15,.95);hd.add(e);const e2=M(new T.SphereGeometry(.26,10,8),glow,false);e2.position.set(s*.45,.15,.9);hd.add(e2);
    const hn=M(new T.ConeGeometry(.3,b.k==='demon'?2.2:1.5,6),b.k==='titan'?MS(0x22262e,{metalness:.8}):dark,false);hn.position.set(s*.85,.9,0);hn.rotation.z=-s*.6;hd.add(hn)});
  if(b.k==='titan'){const v=M(new T.BoxGeometry(1.6,.25,.2),glow,false);v.position.set(0,.15,1);hd.add(v)}
  const arm=s=>{const A=new T.Group();A.position.set(s*3.2,1,0);tor.add(A);const sh=M(new T.DodecahedronGeometry(1.2,0),body,false);A.add(sh);const u=M(new T.CylinderGeometry(.6,.5,2.4,8),body,false);u.position.y=-1.8;A.add(u);
    const fa=new T.Group();fa.position.y=-3;A.add(fa);const f=M(new T.DodecahedronGeometry(1.1,0),body,false);f.position.y=-1;f.scale.set(1,1.2,1);fa.add(f);for(let i=0;i<3;i++){const k=M(new T.ConeGeometry(.2,.7,6),glow,false);k.position.set((i-1)*.45,-1.9,.3);k.rotation.x=Math.PI;fa.add(k)}
    const ring=M(new T.TorusGeometry(.75,.08,8,24),glow,false);ring.rotation.x=Math.PI/2;ring.position.y=-1.2;A.add(ring);return A};P.aL=arm(-1);P.aR=arm(1);
  [-1,1].forEach(s=>{const l=M(new T.CylinderGeometry(.9,1.1,3.4,8),body,false);l.position.set(s*1.4,1.7,0);g.add(l);const ft=M(new T.BoxGeometry(1.6,.6,2.2),dark,false);ft.position.set(s*1.4,.3,.3);g.add(ft)});
  if(b.k==='dragon'||b.k==='demon'){P.wings=[-1,1].map(s=>{const w=new T.Group();w.position.set(s*1.8,1.6,-1.4);tor.add(w);for(let i=0;i<4;i++){const f=M(new T.ConeGeometry(.5,5-i*.6,3),MS(b.c1,{side:T.DoubleSide,transparent:true,opacity:.85}),false);f.position.set(s*(1+i*1.1),1+i*.4,0);f.rotation.z=-s*(1+i*.25);f.scale.z=.15;w.add(f)}return w})}
  const rg=[];for(let i=0;i<3;i++){const r=M(new T.TorusGeometry(4.2+i*.9,.05,6,64),new T.MeshBasicMaterial({color:b.c2,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}),false);r.position.y=5;r.rotation.x=Math.PI/2+rnd(-.3,.3);g.add(r);rg.push(r)}P.rings=rg;
  g.userData.P=P;return g}
function enter(L){const b=AX.bossOf();B.b=b;B.dmg=0;B.n=0;B.max=8;B.state='load';B.shake=0;B.atk=0;B.hit=0;
  const sc=new T.Scene();B.sc=sc;sc.background=new T.Color(b.sky);sc.fog=new T.Fog(b.sky,40,120);const cam=new T.PerspectiveCamera(50,innerWidth/innerHeight,.1,200);B.cam=cam;
  sc.add(new T.HemisphereLight(0x9fb8ff,0x200a08,.8));const dl=new T.DirectionalLight(0xffffff,.9);dl.position.set(6,14,10);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);sc.add(dl);const bl=new T.PointLight(b.c2,3,30);bl.position.set(0,6,4);sc.add(bl);
  const ft=gridTex('#0a0a12','#'+b.c2.toString(16).padStart(6,'0'),12,true);ft.repeat.set(5,5);const fl=M(new T.CircleGeometry(30,48),MS(0xffffff,{map:ft,metalness:.6,roughness:.4}));fl.rotation.x=-Math.PI/2;sc.add(fl);
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const p=M(new T.CylinderGeometry(.5,.8,rnd(4,9),6),MS(0x1a1a24,{flatShading:true}),false);p.position.set(Math.cos(a)*18,2,Math.sin(a)*18-4);sc.add(p);const c=M(new T.OctahedronGeometry(.4),GL(b.c2,2),false);c.position.set(Math.cos(a)*18,p.geometry.parameters.height/2+2.6,Math.sin(a)*18-4);sc.add(c)}
  const bs=mkBoss(b);bs.position.set(0,0,-6);sc.add(bs);B.boss=bs;const hr=mkHero(hero());hr.position.set(0,0,6);hr.rotation.y=Math.PI;sc.add(hr);B.hero=hr;
  sc.add(sparks(240,20,b.c2,.1));useScene(sc,cam,[0.8,0.5,0.8]);
  L.innerHTML='<button class="x" type="button" data-q aria-label="離開">✕</button>'
   +'<div style="position:absolute;left:50%;top:12px;transform:translateX(-50%);width:min(620px,calc(100% - 90px));text-align:center;z-index:15"><div class="tt" style="font-size:clamp(22px,4vw,32px)">🐉 本週世界 BOSS・'+E(b.nm)+'</div><div id="bHpT" style="font-weight:900;font-size:14px;margin:2px 0">讀取全班進度中…</div><div style="height:18px;border-radius:10px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.3);overflow:hidden"><div id="bHp" style="height:100%;width:100%;background:linear-gradient(90deg,#ff2d4a,#ffb13d);box-shadow:0 0 14px #ff3d5a;transition:width .6s"></div></div></div>'
   +'<div class="hud" style="top:auto;bottom:12px;left:12px"><div class="glass" id="bMe">⚔ 這場傷害 0</div><div class="glass" id="bN">題目 0/'+B.max+'</div></div>'
   +'<div class="glass" id="bTop" style="position:absolute;right:12px;top:90px;padding:10px 12px;font-size:13px;min-width:190px;max-width:240px"></div>';
  $('[data-q]',L).onclick=()=>{B.state='end';AX.hub()};
  const cv=$('#axc');B.down=e=>{if(e.target!==cv)return;const r=cv.getBoundingClientRect();const v=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const rc=new T.Raycaster();rc.setFromCamera(v,B.cam);if(rc.intersectObject(B.boss.userData.P.headMesh,true).length){B.tap=(B.tap||0)+1;B.hit=.3;if(B.tap>=6)AX.secret('boss')}};cv.addEventListener('pointerdown',B.down);
  banner(b.nm,'全班一起打倒它！','#'+b.c2.toString(16).padStart(6,'0'));
  AX.api({a:'axboss',dmg:0}).then(r=>{B.st=r;showHp(r);if(r)claim(r);setTimeout(()=>{if(B.state==='load'){B.state='play';loop()}},1200)})}
function showHp(r){const t=$('#bHpT'),h=$('#bHp'),tp=$('#bTop');if(!t)return;
  if(!r){t.innerHTML='⚠ 沒有登入雲端帳號（或網路不通）：這是<b>練習模式</b>，傷害不會算進全班';h.style.width='100%';if(tp)tp.innerHTML='<b>🏆 全班傷害排行</b><div style="color:#8fb3d9;margin-top:4px">登入雲端帳號後就能和全班一起打 BOSS！</div>';return}
  const pc=r.hp/r.max*100;h.style.width=pc+'%';t.innerHTML=r.hp>0?'全班血量 '+r.hp.toLocaleString()+' / '+r.max.toLocaleString()+'（已有 '+r.n+' 位同學出手）':'💀 已被全班打倒！（'+r.n+' 位同學出手）';
  if(tp)tp.innerHTML='<b>🏆 全班傷害排行</b>'+(r.top.length?r.top.map((x,i)=>'<div style="display:flex;justify-content:space-between;gap:8px;margin-top:3px"><span>'+(['🥇','🥈','🥉'][i]||(i+1)+'.')+' '+E(x[0])+'</span><b style="color:#ffd86b">'+x[1]+'</b></div>').join(''):'<div style="color:#8fb3d9">還沒有人出手，搶頭香！</div>')+'<div style="margin-top:6px;color:#9fd8ff">我的總傷害 <b>'+r.me+'</b>・今天 '+r.today+'/300</div>'}
function claim(r){const a=AX.M2();if(r&&r.wk){a.bdw=a.bdw||{};if(r.me>(a.bdw[r.wk]||0)){a.bdw[r.wk]=r.me;a.bd=Object.values(a.bdw).reduce((x,y)=>x+y,0);gsave()}}if(r&&r.k&&r.me>0&&!a.bossC[r.wk]){a.bossC[r.wk]=1;addCoin(300);AX.giveSkin('boss','打倒世界 BOSS');AX.giveTitle('boss');AX.giveFrame('boss');AX.mainGear('e','🐉 全班打倒世界 BOSS！');gsave();setTimeout(()=>banner('全班勝利！','世界 BOSS 被打倒了・◆300＋獎勵','#ffd23f'),1600)}}
async function loop(){while(B.state==='play'&&B.n<B.max){const r=await ask({title:'⚔ 攻擊 '+B.b.nm+'（'+(B.n+1)+'/'+B.max+'）',time:20,fast:true});if(B.state!=='play'||r.abort)return;B.n++;
    if(r.ok){const d=Math.round(10*r.mult*WMUL[wtier()]*(1+Math.min(5,G.combo-1)*.1));B.dmg+=d;B.atk=1;setTimeout(()=>{if(!B.sc)return;B.hit=1;const p=new T.Vector3(rnd(-1,1),rnd(5,8),-3.5);burst(B.sc,p,hero().c2,70,8,1);ring(B.sc,new T.Vector3(0,.2,-6),hero().c2,1,7,.6);dmgText(d)},280);snd('r')}
    else{B.roar=1;B.shake=.6;snd('x');toast('💢 '+B.b.nm+' 反擊！','#ff3d5a')}
    const me=$('#bMe');if(me)me.textContent='⚔ 這場傷害 '+B.dmg;const bn=$('#bN');if(bn)bn.textContent='題目 '+B.n+'/'+B.max;await new Promise(z=>setTimeout(z,350));
    if(r.ok&&B.state==='play'){await new Promise(z=>setTimeout(z,450));await bossAct()}}
  if(B.state==='play')finish()}
/* ⚔ 答對後 15 秒突擊時間：閃火球、撿能量晶、靠近斬擊 */
let BG=null;function bg(){if(BG)return BG;BG={ring:new T.RingGeometry(.9,1.25,28),ball:new T.SphereGeometry(.42,12,10),cr:new T.OctahedronGeometry(.42),wk:new T.RingGeometry(1.1,1.5,32),mR:new T.MeshBasicMaterial({color:0xff2d4a,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}),mB:GL(0xff6a1a,3),mC:GL(0x7fe7ff,2.4),mW:new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending})};return BG}
function bossAct(){const G0=bg();if(B.state!=='play'||!B.sc)return Promise.resolve();B.act=1;B.hx=0;B.hz=6;B.face=Math.PI;B.fb=[];B.cr=[];B.fbT=1.2;B.crT=.2;B.gain=0;B.cd=0;B.stun=0;B.mv=0;B.wk=null;B.wkT=2;
  const cs='#'+B.b.c2.toString(16).padStart(6,'0');
  return act({sec:15,title:'⚔ 突擊時間！',col:cs,btn:'⚔<br>斬擊',hint:'閃開 <b style="color:#ff6b81">紅圈火球</b>・撿 <b style="color:#7fe7ff">能量晶</b> +3・衝到 BOSS 腳邊「斬擊」+2・站進 <b style="color:#ffd23f">金色弱點圈</b> 斬擊 <b>暴擊 +6</b>！',
    alive:()=>B.state==='play'&&!!B.sc,score:()=>'⚔ 額外傷害 <b>+'+B.gain+'</b>',
    tick:(dt,inp)=>{const sc=B.sc;B.mv=0;if(B.stun>0)B.stun-=dt;else{B.hx=clamp(B.hx+inp.x*8.5*dt,-9,9);B.hz=clamp(B.hz-inp.y*8.5*dt,-.5,10);if(Math.abs(inp.x)+Math.abs(inp.y)>.12){B.face=Math.atan2(inp.x,-inp.y);B.mv=1}}
      B.cd-=dt;if(inp.act&&B.cd<=0&&B.stun<=0){B.cd=.42;B.atk=1;const inW=B.wk&&Math.hypot(B.hx-B.wk.position.x,B.hz-B.wk.position.z)<1.5;if(inW){B.gain+=6;B.hit=1.6;B.shake=.35;dmgText(6);banner('暴擊！','弱點命中 +6','#ffd23f',700);ring(sc,B.wk.position.clone(),0xffd23f,.4,5,.5);burst(sc,new T.Vector3(B.hx*.4,4,-3),0xffd23f,90,10,1);snd('l');sc.remove(B.wk);B.wk=null;B.wkT=rnd(2,3.2)}else if(B.hz<2.8&&Math.abs(B.hx)<4.8){B.gain+=2;B.hit=1;dmgText(2);burst(sc,new T.Vector3(B.hx*.4,rnd(2,5),-3),hero().c2,40,7,.7);snd('r')}else if(!B.far){B.far=1;toast('再靠近 BOSS 一點才砍得到！','#ffd23f');setTimeout(()=>B.far=0,1500)}}
      /* 火球 */
      B.fbT-=dt;if(B.fbT<=0){B.fbT=rnd(.5,.85);const to=new T.Vector3(clamp(B.hx+rnd(-1.6,1.6),-9,9),.05,clamp(B.hz+rnd(-1.6,1.6),-.5,10));const w=new T.Mesh(G0.ring,G0.mR);w.rotation.x=-Math.PI/2;w.position.copy(to);sc.add(w);
        const m=new T.Mesh(G0.ball,G0.mB);const fr=new T.Vector3(rnd(-2,2),6.5,-4);m.position.copy(fr);sc.add(m);B.fb.push({m,w,t:0,fr,to});B.roar=Math.max(B.roar||0,.4)}
      for(let i=B.fb.length-1;i>=0;i--){const f=B.fb[i];f.t+=dt/1.15;const k=Math.min(1,f.t);f.m.position.lerpVectors(f.fr,f.to,k);f.m.position.y+=Math.sin(k*Math.PI)*3;f.w.scale.setScalar(1.25-k*.35);
        if(f.t>=1){burst(sc,f.to.clone().setY(.4),0xff6a1a,40,6,.7);ring(sc,f.to,0xff3d1a,.3,2,.4);sc.remove(f.m);sc.remove(f.w);B.fb.splice(i,1);
          if(B.stun<=0&&Math.hypot(B.hx-f.to.x,B.hz-f.to.z)<1.35){B.stun=.8;B.gain=Math.max(0,B.gain-3);B.shake=.4;snd('x');toast('🔥 被火球打中！額外傷害 −3','#ff3d5a')}}}
      /* ✨ 金色弱點圈：出現 2.5 秒，站進去斬擊 = 暴擊 */
      B.wkT-=dt;if(!B.wk&&B.wkT<=0){const w=new T.Mesh(G0.wk,G0.mW);w.rotation.x=-Math.PI/2;w.position.set(rnd(-3.5,3.5),.06,rnd(.6,2.4));w.userData.t=2.6;sc.add(w);B.wk=w;snd('up')}
      if(B.wk){const w=B.wk;w.userData.t-=dt;w.scale.setScalar(1+Math.sin(performance.now()/90)*.08);w.rotation.z+=dt*2;if(w.userData.t<=0){sc.remove(w);B.wk=null;B.wkT=rnd(1.6,2.8)}}
      /* 能量晶 */
      B.crT-=dt;if(B.crT<=0&&B.cr.length<4){B.crT=rnd(.9,1.6);const c=new T.Mesh(G0.cr,G0.mC);c.position.set(rnd(-8,8),.8,rnd(0,9));sc.add(c);B.cr.push(c)}
      for(let i=B.cr.length-1;i>=0;i--){const c=B.cr[i];c.rotation.y+=dt*3;c.position.y=.8+Math.sin(performance.now()/300+i)*.15;if(Math.hypot(c.position.x-B.hx,c.position.z-B.hz)<1.15){B.gain+=3;burst(sc,c.position.clone(),0x7fe7ff,30,5,.6);snd('c');toast('💎 +3 傷害','#7fe7ff');sc.remove(c);B.cr.splice(i,1)}}},
    end:()=>{const sc=B.sc;if(sc){B.fb.forEach(f=>{sc.remove(f.m);sc.remove(f.w)});B.cr.forEach(c=>sc.remove(c));if(B.wk)sc.remove(B.wk)}B.wk=null;B.fb=[];B.cr=[];B.act=0;B.hx=0;B.hz=6;B.face=Math.PI;
      if(B.gain>0){B.dmg+=B.gain;const me=$('#bMe');if(me)me.textContent='⚔ 這場傷害 '+B.dmg;toast('⚔ 突擊時間造成額外 '+B.gain+' 傷害！','#2bff9a')}}})}
function dmgText(d){const l=label('-'+d,{color:'#ffe27a',glow:'#ff7a18',size:1.4,depth:false,fs:90});l.position.set(rnd(-2,2),8,-3);B.sc.add(l);const t0=performance.now();const f=()=>{const k=(performance.now()-t0)/1000;if(!B.sc||k>1.2){B.sc&&B.sc.remove(l);return}l.position.y+=.03;l.material.opacity=1-k/1.2;requestAnimationFrame(f)};f()}
async function finish(){B.state='end';const before=B.st;let r=null;if(B.dmg>0)r=await AX.api({a:'axboss',dmg:B.dmg});else r=before;if(r){showHp(r);claim(r)}
  const got=r?r.got:0;const c=Math.round((20+G.ok*6)*gainMul());addCoin(c);AX.pass.ev('bossDmg',r?got:0);gsave();
  AX.result({en:'RAID RESULT',title:'造成 '+B.dmg+' 傷害！',col:'#ff7a18',win:B.dmg>0,sub:r?(got<B.dmg?'今天的傷害上限是 300，這次計入 <b>'+got+'</b>':'已經算進全班血量 ✔')+'<br>全班剩餘血量 <b>'+(r.hp||0).toLocaleString()+'</b> / '+r.max.toLocaleString():'練習模式（沒有連上雲端）',
    rows:['🎯 答對 '+G.ok+'/'+G.n,'🔥 最高連擊 '+G.maxc,r?'🏆 我的總傷害 '+r.me:''].filter(Boolean),coin:c,again:'boss'})}
function update(dt,t){if(!B.sc)return;const P=B.boss.userData.P;P.tor.position.y=5.5+Math.sin(t*1.2)*.15;P.head.rotation.y=Math.sin(t*.6)*.3;P.core.rotation.y=t*2;P.core.scale.setScalar(1+Math.sin(t*4)*.1);
  P.aL.rotation.x=Math.sin(t*1.1)*.15;P.aR.rotation.x=-Math.sin(t*1.1)*.15;P.rings.forEach((r,i)=>r.rotation.z+=dt*(.3+i*.15));if(P.wings)P.wings.forEach((w,i)=>w.rotation.y=(i?-1:1)*(.3+Math.sin(t*2)*.25));
  if(B.roar>0){B.roar-=dt*1.5;P.aR.rotation.x=-1.8*Math.sin(Math.max(0,B.roar)*Math.PI);P.head.rotation.x=-.4*Math.max(0,B.roar)}
  if(B.hit>0){B.hit-=dt*3;B.boss.position.x=Math.sin(t*60)*.15*B.hit;P.core.material.emissiveIntensity=2.2+B.hit*4}else B.boss.position.x=0;
  B.atk=Math.max(0,B.atk-dt*2);if(B.act){animHero(B.hero,t,dt,B.mv?1:0,B.atk);B.hero.position.set(B.hx,0,B.hz);B.hero.rotation.y=B.face;B.hero.rotation.z=B.stun>0?Math.sin(t*30)*.2:0}else{animHero(B.hero,t,dt,0,B.atk);B.hero.position.set(0,0,6-Math.sin(B.atk*Math.PI)*1.5);B.hero.rotation.y=Math.PI;B.hero.rotation.z=0}
  B.shake=Math.max(0,B.shake-dt);const sh=B.shake*.4;B.cam.position.set(Math.sin(t*.25)*3+rnd(-sh,sh),4.5+rnd(-sh,sh),14);B.cam.lookAt(0,5,-4)}
AX.M.boss={enter,update,exit:()=>{B.state='end';if(AX.ACT.stop)AX.ACT.stop(true);const cv=$('#axc');if(B.down)cv.removeEventListener('pointerdown',B.down);B.sc=null}};
})();

/* ================= 模式五：極速挑戰 ================= */
(function(){
const W={};AX._W=W;let N=10;const GAP=16,PEN=5;
const PAR={mc:9,read:24,match:20,drag:22};
const MEDN=[['鑽石','#7ff0ff',100],['金牌','#ffcc33',70],['銀牌','#dfe6ef',45],['銅牌','#e08a4a',25]];
function enter(L){W.daily=!!AX.daily;W.sg=W.daily?0:(AX.stage||1);W.bossSt=!W.daily&&W.sg%5===0;N=W.daily?10:Math.min(18,9+Math.floor(W.sg/2));W.par=0;W.allOk=true;W.bon=0;W.act=0;W.hx=0;W.hy=0;W.obs=[];
  if(W.daily){let h=0;String(window.WKEY||'nature').split('').forEach(c=>h=(h*31+c.charCodeAt(0))>>>0);AX.seed((DAY()*7919+h)>>>0)}else AX.seed(null);
  const sc=new T.Scene();W.sc=sc;W.state='intro';W.i=0;W.el=0;W.pen=0;W.z=0;W.tz=0;W.spd=0;W.miss=0;
  sc.background=new T.Color(0x030412);sc.fog=new T.Fog(0x030412,40,140);const cam=new T.PerspectiveCamera(62,innerWidth/innerHeight,.1,400);W.cam=cam;
  sc.add(new T.HemisphereLight(0x7f9cff,0x100818,.6));const dl=new T.DirectionalLight(0xffffff,.8);dl.position.set(4,10,6);sc.add(dl);
  /* 星空 */
  const sg=new T.BufferGeometry(),sp=new Float32Array(3000);for(let i=0;i<1000;i++){const r=rnd(80,160),a=rnd(0,6.28),b=rnd(-1,1);sp[i*3]=Math.cos(a)*r*Math.sqrt(1-b*b);sp[i*3+1]=b*r*.6+20;sp[i*3+2]=Math.sin(a)*r*Math.sqrt(1-b*b)-GAP*N/2}sg.setAttribute('position',new T.BufferAttribute(sp,3));sc.add(new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.5,transparent:true,opacity:.8})));
  /* 霓虹跑道 */
  const len=GAP*(N+2);const gt=gridTex('#050a1a','#00c8ff',8,true);gt.repeat.set(2,len/4);const tr=M(new T.PlaneGeometry(8,len),new T.MeshStandardMaterial({map:gt,emissive:0x0a2a5a,emissiveIntensity:.6,roughness:.4,metalness:.6}),false);tr.rotation.x=-Math.PI/2;tr.position.z=-len/2+GAP;sc.add(tr);W.tr=gt;
  [-1,1].forEach(s=>{const e=M(new T.BoxGeometry(.18,.25,len),GL(s<0?0x00e5ff:0xff3df0,2.2),false);e.position.set(s*4.1,.1,-len/2+GAP);sc.add(e)});
  for(let i=0;i<40;i++){const s=i%2?1:-1;const p=M(new T.BoxGeometry(rnd(1,3),rnd(4,18),rnd(1,3)),MS(0x0c1430,{emissive:pick([0x00e5ff,0xff3df0,0x7b4dff]),emissiveIntensity:.25,metalness:.7}),false);p.position.set(s*rnd(9,24),rnd(-6,4),-rnd(0,len));sc.add(p)}
  /* 關卡門 */
  W.gates=[];for(let i=0;i<N;i++){const z=-(i+1)*GAP;const g=new T.Group();g.position.z=z;const c=i===N-1?0xffd23f:pick([0x00e5ff,0xff3df0,0x7b4dff,0x2bff9a]);
    const arch=M(new T.TorusGeometry(4.2,.22,10,40,Math.PI),GL(c,2),false);g.add(arch);[-1,1].forEach(s=>{const pl=M(new T.BoxGeometry(.4,.4,.4),GL(c,2),false);pl.position.set(s*4.2,0,0);g.add(pl)});
    const bar=M(new T.PlaneGeometry(8.2,4.2),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.28,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}),false);bar.position.y=2.1;g.add(bar);
    const nm=label(i===N-1?'FINAL':String(i+1),{color:'#fff',glow:'#'+c.toString(16).padStart(6,'0'),size:1.1,fs:80});nm.position.y=5.2;g.add(nm);sc.add(g);W.gates.push({g,bar,c,arch})}
  const fin=label('🏁 終點',{color:'#ffd23f',glow:'#ffd23f',size:1.6});fin.position.set(0,3,-(N+1)*GAP);sc.add(fin);
  /* 速度線 */
  const lg=new T.BufferGeometry(),lp=new Float32Array(300*6);for(let i=0;i<300;i++){const x=rnd(-12,12),y=rnd(-2,10),z=rnd(-40,5);lp.set([x,y,z,x,y,z-3],i*6)}lg.setAttribute('position',new T.BufferAttribute(lp,3));W.lines=new T.LineSegments(lg,new T.LineBasicMaterial({color:0x9feaff,transparent:true,opacity:0,blending:T.AdditiveBlending}));sc.add(W.lines);
  const hr=mkHero(hero());hr.rotation.y=Math.PI;sc.add(hr);W.hero=hr;const p=PBY[A().pet];if(p&&A().pets[p.id]){W.pet=mkPet(p);W.pet.scale.setScalar(.7);sc.add(W.pet)}
  useScene(sc,cam,[1,0.55,0.7]);
  const best=W.daily?(A().best.daily&&A().best.daily.d===DAY()?A().best.daily.t:0):A().best['run'+W.sg];
  L.innerHTML='<button class="x" type="button" data-q aria-label="離開">✕</button><div class="hud"><div class="glass" id="wG">🚪 0/'+N+'</div><div class="glass">🏅 最佳 '+(best?(best/1000).toFixed(1)+' 秒':'—')+'</div></div>'
   +'<div id="wT" style="position:absolute;left:50%;top:14px;transform:translateX(-50%);font-size:clamp(34px,6vw,56px);font-weight:900;font-style:italic;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 0 18px #00e5ff,0 3px 0 #000;pointer-events:none">0.00</div>'
   +'<div id="wP" style="position:absolute;left:50%;top:78px;transform:translateX(-50%);color:#ff6b81;font-weight:900;font-size:18px;pointer-events:none"></div>'
   +'<div class="glass" style="position:absolute;right:12px;top:66px;padding:10px 14px;font-size:13px;line-height:1.7;max-width:270px">'+(W.daily?'🏆 <b>今日極速挑戰</b>：全班今天都是<b>同一份題目</b>，比誰最快！<br>':'🗺 <b>第 '+W.sg+' 關</b>'+(W.bossSt?' 👑 最後一道是<b>首領門</b>（要連對 2 題）':'')+'<br>')+'⏱ <b>'+N+' 道關卡門</b>，答對就衝過去！<br>⚡ 每次答對有 <b>15 秒跑酷</b>（計時暫停），吃能量晶還能<b>扣秒數</b>！<br>❌ 答錯 <b>+5 秒</b><br>🏅 獎牌看「標準時間」：每種題型有自己的標準時間，越快越好！</div>';
  $('[data-q]',L).onclick=()=>{W.state='end';AX.hub()};
  banner('3','準備…','#00e5ff');setTimeout(()=>W.state!=='end'&&banner('2','','#00e5ff'),800);setTimeout(()=>W.state!=='end'&&banner('1','','#00e5ff'),1600);setTimeout(()=>{if(W.state==='end')return;banner('GO!','','#2bff9a');snd('up');W.state='run';W.t0=performance.now();gate()},2400);
  if(Math.random()<.5){setTimeout(()=>{if(W.state!=='run')return;const s=document.createElement('button');s.type='button';s.textContent='🌠';s.style.cssText='position:absolute;top:'+rnd(70,160)+'px;left:-60px;font-size:34px;background:none;z-index:12;transition:left 3.2s linear,top 3.2s linear;filter:drop-shadow(0 0 12px #fff)';L.appendChild(s);requestAnimationFrame(()=>requestAnimationFrame(()=>{s.style.left='calc(100% + 60px)';s.style.top=rnd(40,120)+'px'}));s.onclick=()=>{s.remove();AX.secret('run')};setTimeout(()=>s.remove(),3400)},rnd(8000,30000))}}
function fmt(ms){return (ms/1000).toFixed(2)}
async function gate(){if(W.state!=='run')return;if(W.i>=N)return finish();W.tz=-(W.i+1)*GAP+5;
  const bossG=W.bossSt&&W.i===N-1;const r=await ask({title:bossG?'👑 首領門：要連續答對 2 題（'+(W.bc||0)+'/2）':'🚪 第 '+(W.i+1)+' 道門'+(W.i===N-1?'（最後一題！）':''),time:30,fast:true,exMs:3500});if(W.state!=='run'||r.abort)return;W.par+=PAR[r.type]||9;if(!r.ok)W.allOk=false;
  if(bossG){if(r.ok)W.bc=(W.bc||0)+1;else{W.bc=0;W.pen+=PEN;W.miss++;snd('x')}if(W.bc<2){setTimeout(gate,400);return}}
  const g=W.gates[W.i];if(!r.ok){if(!r.shield){W.pen+=PEN;W.miss++;const p=$('#wP');if(p){p.textContent='+'+PEN+' 秒懲罰！（共 +'+W.pen+' 秒）';p.animate([{transform:'translateX(-50%) scale(1.5)'},{transform:'translateX(-50%) scale(1)'}],300)}snd('x')}}
  burst(W.sc,new T.Vector3(0,2,g.g.position.z),g.c,90,9,1);g.bar.visible=false;W.boost=1.2;W.i++;$('#wG').textContent='🚪 '+W.i+'/'+N;
  W.tz=-(W.i)*GAP-4;if(W.i>=N)W.tz=-(N+1)*GAP+2;
  /* 答對 → 15 秒衝刺跑酷（計時暫停），跑完再到下一道門 */
  if(r.ok&&W.i<N)setTimeout(()=>runAct().then(()=>setTimeout(gate,250)),700);else setTimeout(gate,650)}
/* 跑酷用的模型只建一次（重複使用，不會越玩越卡） */
let RG=null;function rg(){if(RG)return RG;RG={orb:new T.OctahedronGeometry(.36),gold:new T.OctahedronGeometry(.55),wall:new T.BoxGeometry(2.3,.75,.25),post:new T.BoxGeometry(.14,1.1,.14),pad:new T.PlaneGeometry(2,2.6),
  mO:GL(0x7fe7ff,2.4),mG:GL(0xffd23f,2.8),mW:GL(0xff3d5a,1.8),mS:GL(0xff9a1a,2),mP:MS(0x22283a,{metalness:.8}),mB:new T.MeshBasicMaterial({color:0x2bff9a,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending})};return RG}
function runAct(){if(W.state!=='run'||!W.sc)return Promise.resolve();const R=rg();W.act=1;W.aT0=performance.now();W.obs=[];W.hx=0;W.hy=0;W.vy=0;W.sp=.4;W.sb=0;W.got=0;W.hitN=0;W.cmb=0;W.fl=0;W.spd=24;W.bst=0;W.shk=0;
  const mk=(ty,lane)=>{let m;if(ty==='orb'){m=new T.Mesh(R.orb,R.mO);m.position.y=1}else if(ty==='gold'){m=new T.Mesh(R.gold,R.mG);m.position.y=2.5}else if(ty==='pad'){m=new T.Mesh(R.pad,R.mB);m.rotation.x=-Math.PI/2;m.position.y=.04}
    else{m=new T.Group();const w=new T.Mesh(R.wall,ty==='slide'?R.mS:R.mW);w.position.y=.38;m.add(w);[-1,1].forEach(k=>{const q=new T.Mesh(R.post,R.mP);q.position.set(k*1.2,.55,0);m.add(q)})}
    m.position.x=lane;m.position.z=W.z-50;W.sc.add(m);const o={m,ty,x:lane,x0:lane,z:W.z-50,ph:rnd(0,6)};W.obs.push(o);return o};
  return act({sec:15,title:'⚡ 衝刺跑酷！',col:'#00e5ff',btn:'⬆<br>跳',
    hint:'⏸ 計時暫停・吃 <b style="color:#7fe7ff">能量晶</b> −0.3 秒・跳起來吃 <b style="color:#ffd23f">黃金晶</b> −1 秒・踩 <b style="color:#2bff9a">加速板</b>・跳過 <b style="color:#ff6b81">雷射牆</b>（橘色會移動）・連吃 5 顆再 −0.5 秒',
    alive:()=>W.state==='run'&&!!W.sc,
    score:()=>'💎 <b>'+W.got+'</b>　🔥 連擊 <b>'+W.cmb+'</b>　'+(W.hitN?'💥 <b>'+W.hitN+'</b>　':'')+'⏱ <b style="color:#2bff9a">'+(W.sb>=0?'−':'+')+Math.abs(W.sb).toFixed(1)+'</b> 秒',
    tick:(dt,inp)=>{W.hx=clamp(W.hx+inp.x*10.5*dt,-3.1,3.1);if(inp.act&&W.hy<=0){W.vy=9;snd('c')}W.vy-=25*dt;W.hy+=W.vy*dt;if(W.hy<0){W.hy=0;W.vy=0}
      W.bst=Math.max(0,W.bst-dt);const sp=W.bst>0?36:24+Math.min(8,(performance.now()-W.aT0)/1000*.6);W.spd=sp;
      W.sp-=dt*(sp/24);if(W.sp<=0){const hd=Math.min(1,(W.sg||1)/20);W.sp=rnd(.3,.5)*(1-hd*.3);const r=Math.random(),lane=pick([-2.6,0,2.6]);
        if(r<.5-hd*.2){/* 一排能量晶 */for(let k=0;k<3;k++){const o=mk('orb',lane);o.z-=k*2.2;o.m.position.z=o.z}}
        else if(r<.68){mk('wall',lane);if(Math.random()<hd*.6){const l2=pick([-2.6,0,2.6].filter(x=>x!==lane));mk('wall',l2)}}else if(r<.8)mk('slide',0);else if(r<.9)mk('gold',lane);else mk('pad',lane)}
      for(let i=W.obs.length-1;i>=0;i--){const o=W.obs[i];o.z+=sp*dt;o.m.position.z=o.z;if(o.ty==='orb'||o.ty==='gold')o.m.rotation.y+=dt*4;if(o.ty==='slide'){o.x=Math.sin(performance.now()/420+o.ph)*2.6;o.m.position.x=o.x}
        if(!o.done&&Math.abs(o.z-W.z)<.9&&Math.abs(o.x-W.hx)<(o.ty==='pad'?1.1:1.25)){
          if(o.ty==='orb'||(o.ty==='gold'&&W.hy>1.1)){o.done=1;const g=o.ty==='gold';W.got++;W.cmb++;W.sb+=g?1:.3;burst(W.sc,o.m.position.clone(),g?0xffd23f:0x7fe7ff,g?60:24,g?8:5,.6);snd(g?'up':'c');if(g)toast('✨ 黃金晶 −1 秒！','#ffd23f');
            if(W.cmb%5===0){W.sb+=.5;toast('🔥 連擊 ×'+W.cmb+'！再 −0.5 秒','#ff9a1a')}W.sc.remove(o.m);W.obs.splice(i,1);continue}
          if(o.ty==='pad'){o.done=1;W.bst=1.6;snd('up');ring(W.sc,new T.Vector3(W.hx,.1,W.z),0x2bff9a,.3,3,.4);toast('🚀 加速！','#2bff9a')}
          else if((o.ty==='wall'||o.ty==='slide')&&W.hy<.8){o.done=1;W.hitN++;W.cmb=0;W.sb-=1;W.fl=.5;W.shk=.35;snd('x');burst(W.sc,new T.Vector3(W.hx,1,W.z),0xff3d5a,40,6,.7);toast('💥 撞到雷射牆 +1 秒','#ff3d5a')}}
        if(o.z>W.z+8){W.sc.remove(o.m);W.obs.splice(i,1)}}
      W.fl=Math.max(0,W.fl-dt);W.shk=Math.max(0,W.shk-dt);W.tr.offset.y+=dt*sp/4},
    end:()=>{W.t0+=performance.now()-W.aT0;W.act=0;W.bst=0;W.bon+=W.sb;(W.obs||[]).forEach(o=>W.sc&&W.sc.remove(o.m));W.obs=[];W.hx=0;W.hy=0;
      const p=$('#wP');if(p)p.innerHTML=(W.pen?'答錯懲罰 +'+W.pen+' 秒　':'')+'<span style="color:#2bff9a">跑酷獎勵 '+(W.bon>=0?'−':'+')+Math.abs(W.bon).toFixed(1)+' 秒</span>'}})}
async function finish(){W.state='done';const el=performance.now()-W.t0;const tot=Math.max(1000,el+W.pen*1000-W.bon*1000);const a=A();const bk=W.daily?'daily':'run'+W.sg;let prev=W.daily?(a.best.daily&&a.best.daily.d===DAY()?a.best.daily.t:0):a.best[bk];const rec=!prev||tot<prev;
  if(rec){if(W.daily)a.best.daily={d:DAY(),t:Math.round(tot)};else a.best[bk]=Math.round(tot)}a.best.run=Math.min(a.best.run||1e12,Math.round(tot));
  const k=1-W.sg*.006,th=[W.par*.8*k,W.par*1.05*k,W.par*1.4*k,1e12],mi=th.findIndex(v=>tot/1000<=v);const m=[th[mi],MEDN[mi][0],MEDN[mi][1],MEDN[mi][2]];
  let coin=Math.round((m[3]+(rec&&prev?30:0))*gainMul());addCoin(coin);stat('run');const stars=W.daily?null:(mi===0?3:mi<=1?2:1);const rew=W.daily?'':AX.stageClear('run',W.sg,stars);if(mi<=1)AX.pass.ev('runGold');const wb=AX.winBonus('run');gsave();AX.seed(null);
  let lbH='';if(W.daily){const r=await AX.api({a:'axlb',t:Math.round(tot),all:W.allOk?1:0});lbH=r?'<div style="margin-top:8px;text-align:left;max-height:190px;overflow:auto"><b>🏆 今日全班排行（'+r.n+' 人）</b>'+r.top.map((x,i)=>'<div style="display:flex;justify-content:space-between;padding:2px 6px;border-radius:6px;'+(i+1===r.rank?'background:rgba(0,229,255,.2)':'')+'"><span>'+(['🥇','🥈','🥉'][i]||(i+1)+'.')+' '+E(x[0])+(x[2]?' ✔':'')+'</span><b>'+fmt(x[1])+' 秒</b></div>').join('')+'<div style="color:#9fd8ff;margin-top:4px">我的名次：第 '+r.rank+' 名（✔＝全部答對）</div></div>':'<div style="color:#ffd86b;margin-top:6px">登入雲端帳號，就能和全班比今日排行！</div>'}
  for(let i=0;i<6;i++)setTimeout(()=>burst(W.sc,W.hero.position.clone().add(new T.Vector3(rnd(-4,4),rnd(2,6),-3)),pick([0xffd23f,0x00e5ff,0xff3df0]),80,9,1.4),i*180);
  setTimeout(()=>AX.result({en:W.daily?'DAILY CHALLENGE':'FINISH',title:m[1]+'！',col:m[2],win:true,stars,stage:W.sg||0,next:!W.daily&&W.sg<20?W.sg+1:0,rew:[rew,wb].filter(Boolean).join('・'),extra:lbH+'<div style="font-size:12.5px;color:#8fb3d9;margin-top:6px">標準時間 '+Math.round(W.par)+' 秒：💎≤'+Math.round(th[0])+'・🥇≤'+Math.round(th[1])+'・🥈≤'+Math.round(th[2])+' 秒</div>',sub:'總時間 <b style="font-size:28px;color:'+m[2]+'">'+fmt(tot)+'</b> 秒'+(W.pen?'（含懲罰 +'+W.pen+' 秒）':'')+(W.bon?'<div style="color:#7fe7ff;font-size:14px">⚡ 跑酷獎勵 '+(W.bon>=0?'−':'+')+Math.abs(W.bon).toFixed(1)+' 秒</div>':'')+(rec?'<div style="color:#2bff9a;font-weight:900;margin-top:4px">🎉 新紀錄！</div>':'<div style="color:#9fb8d8">最佳紀錄 '+fmt(prev)+' 秒</div>'),
    rows:[W.daily?'🏆 今日挑戰':'🗺 第 '+W.sg+' 關'+(W.bossSt?' 👑':''),'🎯 答對 '+G.ok+'/'+G.n,'❌ 答錯 '+W.miss,'🔥 最高連擊 '+G.maxc],coin,again:'run'}),1200)}
function update(dt,t){if(!W.sc)return;
  if(W.state==='run'||W.state==='done'){const el=W.state==='run'?(W.act?W.aT0:performance.now())-W.t0:0;if(W.state==='run'){const w=$('#wT');if(w){w.textContent=fmt(Math.max(0,el+W.pen*1000-W.bon*1000));w.style.opacity=W.act?.55:1}}}
  const d=W.tz-W.z;W.boost=Math.max(0,(W.boost||0)-dt);const v=clamp(d*2.6,-40,0)*(W.boost>0?1.4:1);W.z+=v*dt;const spd=Math.min(1.6,Math.abs(v)/8);
  W.hero.position.set(W.hx||0,W.hy||0,W.z);animHero(W.hero,t,dt,W.act?1.3:spd,0);if(W.hero.visible!==undefined)W.hero.visible=!(W.fl>0&&Math.sin(t*40)>0);W.hero.rotation.y=Math.PI;W.hero.rotation.x=-spd*.08;
  if(W.pet){W.pet.position.lerp(new T.Vector3((W.hx||0)+1.4,1.4+(W.hy||0)*.5,W.z+.5),Math.min(1,dt*5));animPet(W.pet,t)}
  W.lines.position.z=W.z;W.lines.material.opacity=W.act?.6:clamp(spd-.4,0,.8);
  const tc=new T.Vector3(Math.sin(t*.7)*.4+(W.act?(W.hx||0)*.45:0)+(W.shk>0?rnd(-.25,.25):0),3.2+(W.act?(W.hy||0)*.3:0),W.z+7.5);W.cam.position.lerp(tc,Math.min(1,dt*6));W.cam.lookAt(0,1.6,W.z-8);const fv=W.act?(W.bst>0?84:72):62+spd*14;if(Math.abs(W.cam.fov-fv)>.2){W.cam.fov+=(fv-W.cam.fov)*Math.min(1,dt*4);W.cam.updateProjectionMatrix()}
  if(!W.act)W.tr.offset.y=0;W.gates.forEach((g,i)=>{g.arch.rotation.z=Math.sin(t*2+i)*.05;g.bar.material.opacity=.22+Math.sin(t*5+i)*.08})}
AX.M.run={enter,update,exit:()=>{W.state='end';if(AX.ACT.stop)AX.ACT.stop(true);W.sc=null}};
})();
AX.ready=2;
})();
