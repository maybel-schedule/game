/* 琬婷老師設計 © 版權所有，請勿轉載 */
/* ===== ✉️ 島主信箱：學生可以私下留言給島主（琬婷老師），老師回覆後學生看得到；有未讀會顯示紅點 ===== */
(function(){
  const tkey=()=>{try{return sessionStorage.getItem('nature-tkey')||''}catch(e){return ''}};
  const sess=()=>{try{return window.cSess&&cSess()}catch(e){return null}};
  const ok=()=>typeof CLOUD_URL!=='undefined'&&CLOUD_URL&&window.cPost&&(tkey()||sess());
  const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tm=t=>{const d=new Date(t),n=new Date();return (d.toDateString()===n.toDateString()?'':(d.getMonth()+1)+'/'+d.getDate()+' ')+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
  let unread=0,openK=null,iv=null;
  const st=document.createElement('style');st.textContent=`
#btnDM{position:relative}.dmdot{position:absolute;top:-9px;right:-8px;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#ff7a5c,#e02a1c 55%,#a80f10);color:#ffe27a;font:900 17px/20px system-ui,sans-serif;font-style:normal;text-align:center;text-shadow:0 1px 1px #6a0800;border:2px solid #ffd76a;box-sizing:border-box;box-shadow:0 0 0 1.5px #5a1204,0 0 9px #ff6a4a;animation:dmp 1s ease-in-out infinite;pointer-events:none;z-index:3}@keyframes dmp{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-4px) scale(1.12)}}
#dmBox{position:fixed;inset:0;z-index:150;display:flex;align-items:center;justify-content:center;background:rgba(10,15,40,.45)}#dmBox[hidden]{display:none}
#dmBox .dmw{width:min(460px,94vw);height:min(620px,86vh);background:#fffaf2;border-radius:20px;box-shadow:0 16px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden}
#dmBox .dmh{display:flex;align-items:center;gap:8px;padding:12px 14px;background:linear-gradient(90deg,#7a5bd0,#d94a8c);color:#fff;font-weight:900}#dmBox .dmh b{flex:1;font-size:17px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#dmBox .dmh button{border:0;background:rgba(255,255,255,.22);color:#fff;border-radius:10px;min-width:36px;min-height:36px;font-size:16px;cursor:pointer}
#dmBox .dml{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
#dmBox .dmm{max-width:80%;padding:8px 12px;border-radius:16px;font-size:15px;line-height:1.5;word-break:break-word}#dmBox .dmm small{display:block;font-size:11px;opacity:.65;margin-top:2px}
#dmBox .dmm.me{align-self:flex-end;background:#d94a8c;color:#fff;border-bottom-right-radius:4px}#dmBox .dmm.op{align-self:flex-start;background:#fff;border:2px solid #eadcf6;border-bottom-left-radius:4px}
#dmBox .dmi{display:flex;gap:8px;padding:10px;border-top:1px solid #eee;background:#fff}#dmBox .dmi textarea{flex:1;resize:none;height:46px;border:2px solid #e3d6f2;border-radius:12px;padding:8px;font:inherit;font-size:15px}#dmBox .dmi button{border:0;border-radius:12px;background:#7a5bd0;color:#fff;font-weight:900;padding:0 16px;font-size:15px;cursor:pointer}
#dmBox .dmtip{text-align:center;color:#8a7a9a;font-size:13px;padding:6px}
#dmBox .dmrow{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:2px solid #eadcf6;background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;font:inherit}#dmBox .dmrow b{font-size:15px}#dmBox .dmrow span{flex:1;min-width:0;color:#6a5a7a;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#dmBox .dmrow i{font-style:normal;background:#e5484d;color:#fff;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:900}`;
  document.head.appendChild(st);
  function btn(){let b=document.getElementById('btnDM');if(!ok()){if(b)b.hidden=true;return null}
    if(!b){b=document.createElement('button');b.type='button';b.className='tool';b.id='btnDM';b.title=tkey()?'學生私訊':'島主信箱：私下留言給琬婷老師';b.innerHTML='✉️ <span class="lbl">'+(tkey()?'學生私訊':'島主信箱')+'</span>';b.onclick=()=>tkey()?inbox():thread(null);const m=document.getElementById('btnMenu');if(m&&m.parentNode)m.parentNode.insertBefore(b,m);else{b.style.cssText='position:fixed;right:14px;top:90px;z-index:40';document.body.appendChild(b)}}
    b.hidden=false;let d=b.querySelector('.dmdot');if(unread>0){if(!d){d=document.createElement('i');d.className='dmdot';b.appendChild(d)}d.textContent='!';d.title='有 '+unread+' 則新私訊'}else if(d)d.remove();more();return b}
  /* 老師：入口都掛上驚嘆號（老師後台、後台裡的學生私訊、選單），看過就拿掉 */
  function more(){if(window.dmMark){try{dmMark(unread)}catch(e){}return}const L=[document.querySelector('#testBar [data-tb=dash]'),document.getElementById('tDMb')];if(!tkey())L.push(null);const m=document.getElementById('btnMenu'),v=document.getElementById('btnDM');if(m&&v&&!v.offsetWidth)L.push(m);L.forEach(b=>{if(!b)return;let d=b.querySelector('.dmdot');if(unread>0){if(!d){d=document.createElement('i');d.className='dmdot';d.textContent='!';if(getComputedStyle(b).position==='static')b.style.position='relative';b.appendChild(d)}}else if(d)d.remove()})}
  function box(title,back){let o=document.getElementById('dmBox');if(!o){o=document.createElement('div');o.id='dmBox';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o)close()})}
    o.innerHTML='<div class="dmw"><div class="dmh">'+(back?'<button type="button" id="dmBack">‹</button>':'')+'<b>'+title+'</b><button type="button" id="dmX">✕</button></div><div class="dml" id="dmL"><div class="dmtip">讀取中…</div></div><div id="dmIn"></div></div>';o.hidden=false;
    o.querySelector('#dmX').onclick=close;const bk=o.querySelector('#dmBack');if(bk)bk.onclick=inbox;return o}
  function close(){const o=document.getElementById('dmBox');if(o)o.hidden=true;openK=null;clearInterval(iv);iv=null;poll()}
  function draw(list,who){const L=document.getElementById('dmL');if(!L)return;
    L.innerHTML='<div class="dmtip" style="font-size:12px">💬 對話保存 5 天</div>'+(list.length?'':'<div class="dmtip">'+(who==='t'?'還沒有對話，傳第一則訊息給他吧！':'有什麼想對琬婷老師說的嗎？<br>問題、心得、建議都可以，只有老師看得到 💌')+'</div>')+list.map(m=>{const me=(m.w===who);return '<div class="dmm '+(me?'me':'op')+'">'+E(m.x)+'<small>'+(m.w==='t'?'👩‍🏫 琬婷老師':'🧒 '+(who==='t'?'學生':'我'))+' · '+tm(m.t)+(me&&m.w==='t'?(m.r?' · 已讀':' · 未讀'):'')+'</small></div>'}).join('');L.scrollTop=L.scrollHeight}
  function input(send){const I=document.getElementById('dmIn');I.innerHTML='<div class="dmi"><textarea maxlength="200" placeholder="輸入訊息（最多 200 字）"></textarea><button type="button">送出</button></div>';const ta=I.querySelector('textarea'),b=I.querySelector('button');
    const go=async()=>{const t=ta.value.trim();if(!t)return;b.disabled=true;b.textContent='…';try{await send(t);ta.value=''}catch(e){if(window.toast)toast('送出失敗，請再試一次')}b.disabled=false;b.textContent='送出'};b.onclick=go;ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();go()}}}
  /* 學生：和島主的對話 */
  async function thread(){const S=sess();if(!S)return;box('✉️ 島主信箱・琬婷老師');openK='me';
    const load=async(extra)=>{const r=await cPost(Object.assign({a:'dmget',cls:S.cls,seat:S.seat,pin:S.pin},extra||{}));if(r&&r.ok){unread=0;btn();if(openK==='me')draw(r.list||[],'s')}else if(r&&r.err==='max'){if(window.toast)toast('今天已經留言 20 則了，明天再寫給老師喔！')}else if(extra&&window.toast)toast('送出失敗，請再試一次');return r};
    input(async t=>{await load({a:'dmsend',text:t})});await load();clearInterval(iv);iv=setInterval(()=>{if(openK==='me'&&!document.hidden)load()},8000)}
  /* 老師：所有學生的私訊 */
  async function inbox(){const K=tkey();if(!K)return;box('✉️ 學生私訊');openK='list';clearInterval(iv);document.getElementById('dmIn').innerHTML='';
    const r=await cPost({a:'dmlist',key:K});const L=document.getElementById('dmL');if(!L||openK!=='list')return;if(!r||!r.ok){L.innerHTML='<div class="dmtip">讀取失敗（請確認已更新 Apps Script）</div>';return}
    unread=(r.list||[]).reduce((a,x)=>a+x.un,0);btn();
    L.innerHTML='<button type="button" class="dmrow" id="dmNew" style="background:#f3ecff;border-color:#c9b3f0"><b>✏️ 選一位學生傳訊息</b><span>可以先傳給任何學生，他回覆後就能對話</span></button><div class="dmtip">💬 對話只保存 5 天，5 天前的訊息會自動清掉</div>'+((r.list||[]).length?r.list.map((x,i)=>'<button type="button" class="dmrow" data-i="'+i+'"><b>'+E(x.cls)+' 班 '+E(x.seat)+' 號 '+E(x.name)+'</b><span>'+(x.lw==='t'?'你：':'')+E(x.last)+'</span>'+(x.un?'<i>'+x.un+'</i>':'<small style="color:#aaa">'+tm(x.t)+'</small>')+'</button>').join(''):'<div class="dmtip">這 5 天還沒有對話。</div>');
    L.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>tthread(r.list[+b.dataset.i]));const nb=document.getElementById('dmNew');if(nb)nb.onclick=pick}
  /* 老師：選學生 */
  async function pick(){const K=tkey();box('✏️ 選一位學生',true);openK='pick';clearInterval(iv);document.getElementById('dmIn').innerHTML='';const L=document.getElementById('dmL');
    let r=null;try{r=await cPost({a:'roster',key:K})}catch(e){}if(openK!=='pick')return;if(!r||!r.ok){L.innerHTML='<div class="dmtip">讀取學生名單失敗，請再試一次</div>';return}
    const S=(r.list||[]).filter(x=>x.cls!==''&&x.seat!==''&&x.name&&!(String(x.cls)==='666'&&String(+x.seat)==='99')).sort((a,b)=>String(a.cls).localeCompare(String(b.cls))||(+a.seat)-(+b.seat));const cl=[...new Set(S.map(x=>String(x.cls)))];let sel=cl[0]||'';
    const draw2=()=>{L.innerHTML='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">'+cl.map(c=>'<button type="button" class="dmcl" data-c="'+E(c)+'" style="border:2px solid '+(c===sel?'#7a5bd0':'#e3d6f2')+';background:'+(c===sel?'#7a5bd0':'#fff')+';color:'+(c===sel?'#fff':'#5a4a7a')+';border-radius:999px;padding:4px 12px;font-weight:800;cursor:pointer">'+E(c)+' 班</button>').join('')+'</div><input id="dmQ" placeholder="🔍 搜尋姓名或座號" style="width:100%;box-sizing:border-box;border:2px solid #e3d6f2;border-radius:12px;padding:8px;margin-bottom:6px;font:inherit">'+'<div id="dmPL" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px"></div>';
      const list=()=>{const q=(document.getElementById('dmQ').value||'').trim();const P=S.filter(x=>q?(String(x.name).includes(q)||String(x.seat)===q||String(x.cls).includes(q)):String(x.cls)===sel);document.getElementById('dmPL').innerHTML=P.map((x,i)=>'<button type="button" class="dmrow" data-p="'+S.indexOf(x)+'" style="padding:8px"><b style="font-size:14px">'+E(x.seat)+' 號 '+E(x.name)+'</b></button>').join('')||'<div class="dmtip">找不到</div>';document.querySelectorAll('#dmPL [data-p]').forEach(b=>b.onclick=()=>{const x=S[+b.dataset.p];tthread({cls:String(x.cls),seat:String(parseInt(x.seat,10)),name:String(x.name)})})};
      L.querySelectorAll('.dmcl').forEach(b=>b.onclick=()=>{sel=b.dataset.c;draw2()});document.getElementById('dmQ').oninput=list;list()};draw2()}
  async function tthread(x){const K=tkey();box('✉️ '+x.cls+' 班 '+x.seat+' 號 '+x.name,true);openK=x.cls+'-'+x.seat;
    const load=async(extra)=>{const r=await cPost(Object.assign({a:'dmthread',key:K,cls:x.cls,seat:x.seat},extra||{}));if(r&&r.ok&&openK===x.cls+'-'+x.seat)draw(r.list||[],'t');return r};
    input(async t=>{await load({a:'dmtsend',text:t})});await load();clearInterval(iv);iv=setInterval(()=>{if(openK===x.cls+'-'+x.seat&&!document.hidden)load()},8000)}
  /* 每 45 秒看一次有沒有新訊息（只查數量，不會變成已讀） */
  async function poll(){if(!ok()||document.hidden){btn();return}try{const K=tkey();if(K){const r=await cPost({a:'dmlist',key:K});if(r&&r.ok){const n=(r.list||[]).reduce((a,x)=>a+x.un,0);if(n>unread&&window.toast)toast('✉️ 有學生私訊你！');unread=n}}
      else{const S=sess();const r=await cPost({a:'dmget',peek:1,cls:S.cls,seat:S.seat,pin:S.pin});if(r&&r.ok){if(r.unread>unread&&window.toast)toast('✉️ 琬婷老師回覆你了！點上面的「私訊島主」看看');unread=r.unread||0}}}catch(e){}btn()}
  /* 老師的全班紀錄頁也放一個入口 */
  setInterval(()=>{if(!tkey())return;const T=document.getElementById('tSrc');if(!T||document.getElementById('tDMb'))return;const b=document.createElement('button');b.type='button';b.id='tDMb';b.className='primary';b.style.margin='6px 0';b.textContent='✉️ 學生私訊（島主信箱）';b.onclick=inbox;T.parentNode.insertBefore(b,T);more()},3000);
  setTimeout(btn,1200);setTimeout(btn,4000);setTimeout(poll,4000);setInterval(poll,45000);window.dmOpen=()=>tkey()?inbox():thread();
})();