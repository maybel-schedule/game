/* 密室共用：畫圖小工具、指北針、牆、背景圖、答錯搖一下 */
(function(){'use strict';const E=ESC;
/* ================= 畫圖小工具 ================= */
const lg=(id,a,b,h)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(h?1:0)+'" y2="'+(h?0:1)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
const rg=(id,a,b,o)=>'<radialGradient id="'+id+'"><stop offset="0" stop-color="'+a+'"'+(o!=null?' stop-opacity="'+o+'"':'')+'/><stop offset="1" stop-color="'+b+'"'+(o!=null?' stop-opacity="0"':'')+'/></radialGradient>';
const DEF='<defs>'+lg('wood','#9a6233','#5f3718')+lg('wood2','#b97a41','#7c4b22')+lg('woodh','#7a4a22','#a56b38',1)+lg('brass','#ffe9a8','#a9711c')+lg('brassh','#8f5d17','#ffe39a',1)+lg('iron','#7f93a8','#3c4a5c')+lg('ironh','#33414f','#8aa0b5',1)+lg('steel','#dfe8ef','#8c9cab')+lg('red','#ff7a66','#b92c22')+lg('blue','#6fb0ff','#1f55a8')+lg('cop','#ffb070','#a4501c')+lg('bat','#ffd45c','#d98a16')+lg('paper','#fffbe9','#ecd9aa')+rg('glow','#ffdf94','#ffdf94',.85)+rg('glowb','#9fd4ff','#9fd4ff',.5)+rg('sh','#000','#000',.45)+'</defs>';
const r=(x,y,w,h,f,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(o?' '+o:'')+'/>';
const c=(x,y,R,f,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="'+f+'"'+(o?' '+o:'')+'/>';
const el=(x,y,a,b,f,o)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(o?' '+o:'')+'/>';
const p=(d,f,o)=>'<path d="'+d+'" fill="'+(f||'none')+'"'+(o?' '+o:'')+'/>';
const st=(s,w,o)=>'stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(o?' '+o:'');
const t=(x,y,s,z,f,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+(f||'#3a2a14')+'" text-anchor="middle" font-weight="700"'+(o?' '+o:'')+'>'+s+'</text>';
const G=(x,y,s,k,ro)=>'<g transform="translate('+x+' '+y+')'+(ro?' rotate('+ro+')':'')+(k?' scale('+k+')':'')+'">'+s+'</g>';
const rv=(L,f)=>L.map(([x,y])=>c(x,y,4.5,f||'#c9d4de','opacity=".75"')+c(x-1,y-1.4,1.6,'#fff','opacity=".7"')).join('');
const W=['北','東北','東','東南','南','西南','西','西北'];
const needSvg=DEF+p('M105 26L120 105H90Z','#e0402f',st('#7a1a12',2))+p('M105 184L120 105H90Z','#f4f7fa',st('#66727e',2))+c(105,105,11,'url(#brass)',st('#5a390c',2));
const cbody=DEF+c(107,110,102,'#000','opacity=".22"')+c(105,105,102,'url(#brass)',st('#5a390c',3))+c(105,105,92,'none',st('#7a4e13',2));
const cring=DEF+c(105,105,88,'#fffaf0',st('#8f5d17',2))+[...Array(24)].map((_,i)=>'<path d="M105 20v'+(i%3?5:10)+'" stroke="#6d4410" stroke-width="'+(i%3?1.6:3)+'" transform="rotate('+i*15+' 105 105)"/>').join('')+W.map((w,i)=>'<g transform="rotate('+i*45+' 105 105)">'+t(105,i%2?48:52,w,i%2?17:26,i===0?'#c92f22':'#4a3414')+'</g>').join('');
function compass(c0,x,y,ring){const d=E.el(c0,'ab','left:0;top:0;width:210px;height:210px;z-index:6');const b=new Image(),r1=new Image(),n=new Image();[[b,cbody],[r1,cring],[n,needSvg]].forEach(([i,s])=>{i.src=E.svg(s,210,210);i.alt='';i.style.cssText='position:absolute;left:0;top:0;width:210px;height:210px;pointer-events:none';d.appendChild(i)});const o={d,x,y,ang:0,v:0,ring:ring||0,put(){d.style.transform='translate('+(o.x-105)+'px,'+(o.y-105)+'px)'},spin(){r1.style.transition='transform .25s';r1.style.transform='rotate('+o.ring+'deg)'},
  /* 指針像真的一樣晃幾下才停 */
  step(tg,dt){let q=((tg-o.ang)%360+540)%360-180;o.v+=q*.0045*dt/16*8;o.v*=Math.pow(.86,dt/16);o.ang+=o.v*dt/16;if(Math.abs(q)<.15&&Math.abs(o.v)<.05){o.ang=tg;o.v=0}n.style.transform='rotate('+o.ang+'deg)';return o.v!==0||o.ang!==tg}};o.put();o.spin();return o}
const bricks=(x0,y0,x1,y1,a)=>{let s='';for(let y=y0,i=0;y<y1;y+=44,i++)for(let x=x0-(i%2?52:0);x<x1;x+=104)s+=r(x+2,y+2,100,40,((x*7+y*13)%5<1)?'#fff':((x*3+y*5)%7<2)?'#000':'none','opacity="'+a+'" rx="5"');return s+'<g stroke="#0c1b30" stroke-opacity=".32" stroke-width="3">'+Array.from({length:Math.ceil((y1-y0)/44)},(_,i)=>'<path d="M'+x0+' '+(y0+i*44)+'H'+x1+'"/>').join('')+'</g>'};
const bg=(box,s)=>{const i=new Image();i.className='lay';i.alt='';i.src=E.svg(s);box.appendChild(i);return i};
const wrong=box=>{E.sfx('bad');box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake')};
/* 找到東西的小卡 */
const got=items=>(k,h,m)=>{E.give(k);E.shut();E.modal('<h2>'+h+'</h2><img class="pic" alt="" src="'+E.svg(items[k].svg,120,120)+'" style="width:110px"><p>'+m+'</p><div class="row"><button class="bt" data-b="x">好</button></div>')};
/* 溫度計：x,y 是球的中心，T 是溫度，h 是管長 */
const thermo=(x,y,T,h,k)=>r(x-7,y-h,14,h,'#fff','rx="7" stroke="#5a6b7b" stroke-width="3"')+r(x-3,y-h*Math.max(.06,Math.min(1,T/100)),6,h*Math.max(.06,Math.min(1,T/100)),'#e2503f')+c(x,y,13,'#e2503f',st('#5a6b7b',3));
E.art={lg,rg,DEF,r,c,el,p,st,t,G,rv,W,compass,bricks,bg,wrong,got,thermo};
})();
