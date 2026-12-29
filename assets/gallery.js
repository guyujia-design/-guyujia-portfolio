(() => {
'use strict';
const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
const data=window.PORTFOLIO,works=data.works,N=works.length;
const hall=$('#hall'),rail=$('#rail'),panel=$('#panel'),inside=$('#inside'),zoom=$('#zoom');
const pad=n=>String(n).padStart(2,'0'),clamp=x=>Math.max(0,Math.min(x,N-1));
const phone=matchMedia('(max-aspect-ratio:1/1), (max-width:760px) and (min-height:521px)');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
function url(src){return src.replace(/^assets\/([^/]+)\//,'assets/$1-')}
function el(p,tag,cls,txt){
 const n=document.createElement(tag);
 if(cls)n.className=cls;
 if(txt!==undefined&&txt!==null)n.textContent=txt;
 if(p)p.append(n);
 return n;
}
const div=(p,c,t)=>el(p,'div',c,t),para=(p,t,c)=>el(p,'p',c,t);
function btn(p,cls,label,fn,aria){
 const b=el(p,'button',cls,label);b.onclick=fn;if(aria)b.setAttribute('aria-label',aria);return b;
}
function icon(p,id){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const u=document.createElementNS(s.namespaceURI,'use');
 u.setAttribute('href','#'+id);s.append(u);s.setAttribute('aria-hidden','true');p.append(s);
}
// Reserve image space before decoding, including when a project opens at a deep link.
const imageSizes={"assets/bamboo/axon.webp":[817,1110],
 "assets/bamboo/gallery.webp":[1536,736],
 "assets/bamboo/huayun-1.webp":[2700,3818],
 "assets/bamboo/huayun-2.webp":[2631,3721],
 "assets/bamboo/interactive.webp":[1536,736],
 "assets/bamboo/modules.webp":[1449,309],
 "assets/bamboo/outline.webp":[1821,981],
 "assets/bamboo/plan.webp":[1754,392],
 "assets/bamboo/sandtable.webp":[1536,736],
 "assets/bamboo/sichuan.webp":[2551,5560],
 "assets/bamboo/site.webp":[1255,945],
 "assets/bamboo/typography.webp":[2150,1280],
 "assets/bamboo/visitors.webp":[1224,880],
 "assets/bamboo/window.webp":[2300,1106],
 "assets/bamboo/workshop.webp":[1536,960],
 "assets/dragon/clay-faces.webp":[1536,1024],
 "assets/dragon/clay-views.webp":[1774,887],
 "assets/dragon/expression-1.webp":[601,715],
 "assets/dragon/expression-2.webp":[569,715],
 "assets/dragon/expression-3.webp":[555,715],
 "assets/dragon/expression-4.webp":[555,715],
 "assets/dragon/expression-5.webp":[759,715],
 "assets/dragon/expression-6.webp":[580,715],
 "assets/dragon/expressions.webp":[2200,574],
 "assets/dragon/festival-a.webp":[904,1280],
 "assets/dragon/festival-b.webp":[904,1280],
 "assets/dragon/poster-1.webp":[1079,1438],
 "assets/dragon/poster-2.webp":[1079,1438],
 "assets/dragon/poster-3.webp":[961,1280],
 "assets/dragon/poster-4.webp":[1280,1704],
 "assets/dragon/poster-5.webp":[1280,1704],
 "assets/dragon/poster-6.webp":[961,1280],
 "assets/dragon/product-01.webp":[1280,853],
 "assets/dragon/product-02.webp":[1280,853],
 "assets/dragon/product-03.webp":[1920,1280],
 "assets/dragon/product-04.webp":[1707,1280],
 "assets/dragon/product-05.webp":[1246,960],
 "assets/dragon/product-06.webp":[1683,1280],
 "assets/dragon/product-07.webp":[1280,1118],
 "assets/dragon/product-08.webp":[1829,1280],
 "assets/dragon/product-09.webp":[1168,906],
 "assets/dragon/product-10.webp":[1035,907],
 "assets/dragon/product-11.webp":[974,718],
 "assets/dragon/product-12.webp":[1001,695],
 "assets/dragon/qiqi.webp":[1080,1440],
 "assets/dragon/qiqi-doll.webp":[1610,1000],
 "assets/dragon/views.webp":[1968,1201],
 "assets/glass/a-box.webp":[1344,1792],
 "assets/glass/a-cup.webp":[1280,1280],
 "assets/glass/a-kit.webp":[1707,1280],
 "assets/glass/a-line.webp":[852,535],
 "assets/glass/a-scene.webp":[1280,1634],
 "assets/glass/a-water.webp":[718,679],
 "assets/glass/b-box.webp":[1136,1526],
 "assets/glass/b-cup.webp":[1280,1280],
 "assets/glass/b-kit.webp":[2073,1600],
 "assets/glass/b-line.webp":[845,551],
 "assets/glass/b-scene.webp":[1280,1638],
 "assets/glass/b-water.webp":[576,548],
 "assets/glass/c-box.webp":[1204,1706],
 "assets/glass/c-cup.webp":[960,938],
 "assets/glass/c-kit.webp":[2200,1650],
 "assets/glass/c-line.webp":[863,568],
 "assets/glass/c-scene.webp":[1280,1672],
 "assets/glass/c-water.webp":[612,573],
 "assets/glass/card-detail.webp":[1172,533],
 "assets/glass/cards.webp":[2200,1443],
 "assets/glass/craft.webp":[1012,712],
 "assets/glass/d-box.webp":[1280,1707],
 "assets/glass/d-cup.webp":[1280,1538],
 "assets/glass/d-kit.webp":[2200,1650],
 "assets/glass/d-line.webp":[869,571],
 "assets/glass/d-scene.webp":[1280,1887],
 "assets/glass/d-water.webp":[685,627],
 "assets/glass/hero.webp":[2200,1279],
 "assets/glass/map.webp":[1981,990],
 "assets/glass/mood-day.webp":[754,403],
 "assets/glass/mood-room.webp":[758,373],
 "assets/glass/pack-case.webp":[1707,1176],
 "assets/glass/pack-open.webp":[1280,1623],
 "assets/glass/pack.webp":[2200,1237],
 "assets/glass/river.webp":[1206,1802],
 "assets/glass/shore.webp":[1206,1652],
 "assets/plaster.jpg":[768,768],
 "assets/portrait.jpg":[1280,1707],
 "assets/room/bath.jpg":[1536,1024],
 "assets/room/ceiling.jpg":[1362,1177],
 "assets/room/daughter.jpg":[1536,1024],
 "assets/room/dining.jpg":[1536,1024],
 "assets/room/elev-bath.jpg":[914,894],
 "assets/room/elev-daughter.jpg":[1221,854],
 "assets/room/elev-dining.jpg":[1407,737],
 "assets/room/elev-guest.jpg":[908,857],
 "assets/room/elev-kitchen.jpg":[1234,834],
 "assets/room/elev-living.jpg":[1159,745],
 "assets/room/elev-master.jpg":[929,689],
 "assets/room/elev-senior.jpg":[1093,816],
 "assets/room/elev-study.jpg":[1275,805],
 "assets/room/floor.jpg":[1193,1168],
 "assets/room/furniture.jpg":[1513,628],
 "assets/room/guest.jpg":[1536,1024],
 "assets/room/kitchen.jpg":[1536,1024],
 "assets/room/living-side.jpg":[1302,1024],
 "assets/room/living-tv.jpg":[909,1270],
 "assets/room/living.jpg":[1536,1024],
 "assets/room/master.jpg":[1536,1024],
 "assets/room/material-1.jpg":[776,1382],
 "assets/room/material-2.jpg":[684,1276],
 "assets/room/material-3.jpg":[1097,1894],
 "assets/room/material-4.jpg":[665,1128],
 "assets/room/material-5.jpg":[738,1255],
 "assets/room/mood-art.jpg":[743,1536],
 "assets/room/mood-bedroom.jpg":[1536,1024],
 "assets/room/mood-curtain.jpg":[718,1536],
 "assets/room/mood-dining.jpg":[1024,1536],
 "assets/room/palette-1.jpg":[1195,1161],
 "assets/room/palette-2.jpg":[1189,1174],
 "assets/room/palette-3.jpg":[1185,1165],
 "assets/room/palette-4.jpg":[1269,1161],
 "assets/room/palette-5.jpg":[1229,1256],
 "assets/room/plan.jpg":[1147,1155],
 "assets/room/senior.jpg":[1536,1024],
 "assets/room/site.jpg":[1280,1661],
 "assets/room/station.jpg":[1280,1684],
 "assets/room/structure.jpg":[1264,1170],
 "assets/room/study.jpg":[1536,1024],
 "assets/wine/local-day.webp":[1840,1420],
 "assets/wine/local-night.webp":[1439,1110],
 "assets/wine/local-plan.webp":[3500,2554],
 "assets/wine/scenic-day.webp":[1866,1257],
 "assets/wine/scenic-night.webp":[1866,1257],
 "assets/wine/scenic-plan.webp":[3500,2554],
 "assets/yuntai/aerial.webp":[2570,1264],
 "assets/yuntai/analysis.webp":[1655,1031],
 "assets/yuntai/board-1.webp":[1280,1813],
 "assets/yuntai/board-2.webp":[2780,3936],
 "assets/yuntai/board-3.webp":[2780,3931],
 "assets/yuntai/bridge.webp":[2005,1280],
 "assets/yuntai/farming.webp":[2252,543],
 "assets/yuntai/park.webp":[2005,1280],
 "assets/yuntai/plan.webp":[1034,1280],
 "assets/yuntai/plaza.webp":[2005,1280],
 "assets/yuntai/shade.webp":[2328,1280],
 "assets/yuntai/site.webp":[750,449],
 "assets/yuntai/strategy.webp":[2000,1449],
 "assets/yuntai/village.webp":[2005,1280],
 "assets/yuntai/visitor-real.webp":[1672,941],
 "assets/yuntai/village-real.webp":[1586,992],
 "assets/yuntai/bridge-real.webp":[1586,992],
 "assets/yuntai/park-real.webp":[1586,992],
 "assets/yuntai/plaza-real.webp":[1585,992],
 "assets/yuntai/shade-real.webp":[1691,930],
 "assets/yuntai/golden-trail.webp":[1672,941],
 "assets/yuntai/visitor.webp":[2233,1280]};
const detailFile={"assets/bamboo/gallery.webp":"assets/bamboo/details.js","assets/bamboo/interactive.webp":"assets/bamboo/details.js","assets/bamboo/modules.webp":"assets/bamboo/details.js","assets/bamboo/plan.webp":"assets/bamboo/details.js","assets/bamboo/typography.webp":"assets/bamboo/details.js","assets/bamboo/visitors.webp":"assets/bamboo/details.js","assets/bamboo/workshop.webp":"assets/bamboo/details.js","assets/dragon/expression-1.webp":"assets/dragon/details.js","assets/dragon/expression-3.webp":"assets/dragon/details.js","assets/dragon/expression-4.webp":"assets/dragon/details.js","assets/dragon/expression-5.webp":"assets/dragon/details.js","assets/dragon/expression-6.webp":"assets/dragon/details.js","assets/dragon/expressions.webp":"assets/dragon/details.js","assets/dragon/poster-3.webp":"assets/dragon/details.js","assets/dragon/poster-6.webp":"assets/dragon/details.js","assets/dragon/product-01.webp":"assets/dragon/details.js","assets/dragon/product-02.webp":"assets/dragon/details.js","assets/dragon/product-05.webp":"assets/dragon/details.js","assets/dragon/product-06.webp":"assets/dragon/details.js","assets/dragon/product-07.webp":"assets/dragon/details.js","assets/dragon/product-08.webp":"assets/dragon/details.js","assets/dragon/product-09.webp":"assets/dragon/details.js","assets/dragon/product-10.webp":"assets/dragon/details.js","assets/dragon/product-11.webp":"assets/dragon/details.js","assets/dragon/product-12.webp":"assets/dragon/details.js","assets/dragon/views.webp":"assets/dragon/details.js","assets/glass/a-box.webp":"assets/glass/details.js","assets/glass/a-cup.webp":"assets/glass/details.js","assets/glass/a-kit.webp":"assets/glass/details.js","assets/glass/a-line.webp":"assets/glass/details.js","assets/glass/a-scene.webp":"assets/glass/details.js","assets/glass/a-water.webp":"assets/glass/details.js","assets/glass/b-box.webp":"assets/glass/details.js","assets/glass/b-cup.webp":"assets/glass/details.js","assets/glass/b-kit.webp":"assets/glass/details.js","assets/glass/b-line.webp":"assets/glass/details.js","assets/glass/b-scene.webp":"assets/glass/details.js","assets/glass/b-water.webp":"assets/glass/details.js","assets/glass/c-box.webp":"assets/glass/details.js","assets/glass/c-cup.webp":"assets/glass/details.js","assets/glass/c-scene.webp":"assets/glass/details.js","assets/glass/card-detail.webp":"assets/glass/details.js","assets/glass/cards.webp":"assets/glass/details.js","assets/glass/craft.webp":"assets/glass/details.js","assets/glass/d-box.webp":"assets/glass/details.js","assets/glass/d-cup.webp":"assets/glass/details.js","assets/glass/d-line.webp":"assets/glass/details.js","assets/glass/d-scene.webp":"assets/glass/details.js","assets/glass/d-water.webp":"assets/glass/details.js","assets/glass/map.webp":"assets/glass/details.js","assets/glass/mood-day.webp":"assets/glass/details.js","assets/glass/mood-room.webp":"assets/glass/details.js","assets/glass/pack-case.webp":"assets/glass/details.js","assets/glass/river.webp":"assets/glass/details.js","assets/room/ceiling.jpg":"assets/room/details.js","assets/room/daughter.jpg":"assets/room/details.js","assets/room/dining.jpg":"assets/room/details.js","assets/room/elev-bath.jpg":"assets/room/details.js","assets/room/elev-daughter.jpg":"assets/room/details.js","assets/room/elev-dining.jpg":"assets/room/details.js","assets/room/elev-guest.jpg":"assets/room/details.js","assets/room/elev-kitchen.jpg":"assets/room/details.js","assets/room/elev-master.jpg":"assets/room/details.js","assets/room/elev-senior.jpg":"assets/room/details.js","assets/room/elev-study.jpg":"assets/room/details.js","assets/room/floor.jpg":"assets/room/details.js","assets/room/furniture.jpg":"assets/room/details.js","assets/room/guest.jpg":"assets/room/details.js","assets/room/kitchen.jpg":"assets/room/details.js","assets/room/living-side.jpg":"assets/room/details.js","assets/room/living-tv.jpg":"assets/room/details.js","assets/room/master.jpg":"assets/room/details.js","assets/room/material-1.jpg":"assets/room/details.js","assets/room/material-2.jpg":"assets/room/details.js","assets/room/material-4.jpg":"assets/room/details.js","assets/room/material-5.jpg":"assets/room/details.js","assets/room/mood-art.jpg":"assets/room/details.js","assets/room/mood-curtain.jpg":"assets/room/details.js","assets/room/mood-dining.jpg":"assets/room/details.js","assets/room/palette-1.jpg":"assets/room/details.js","assets/room/palette-2.jpg":"assets/room/details.js","assets/room/palette-3.jpg":"assets/room/details.js","assets/room/palette-4.jpg":"assets/room/details.js","assets/room/palette-5.jpg":"assets/room/details.js","assets/room/plan.jpg":"assets/room/details.js","assets/room/senior.jpg":"assets/room/details.js","assets/room/structure.jpg":"assets/room/details.js","assets/room/study.jpg":"assets/room/details.js"}, pending=new Map(), details=window.galleryDetails=Object.create(null);
function setImage(im,src){
 im.dataset.file=src;
 if(!detailFile[src]||details[src]){
   im.src=details[src]||url(src);return;
 }
 const file=detailFile[src];
 if(!pending.has(file)){
  const task=new Promise((ok,fail)=>{
   const script=document.createElement('script');
   script.src=url(file);script.async=true;script.onload=ok;script.onerror=fail;
   document.head.append(script);
  });
  pending.set(file,task);
 }
 pending.get(file).then(()=>{
  if(im.dataset.file===src)im.src=details[src];
 }).catch(()=>{pending.delete(file);im.title='图片暂未加载，请刷新后重试';});
}
function pdfMenu(p){
 const list=div(p,'folioPDF');
 for(const [title,file] of [['精选版 · 16 页','portfolio.pdf'],['完整版 · 32 页','portfolio-full.pdf']]){
  const a=el(list,'a','',title+' ↗');
  a.href=file;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','查看作品集 PDF '+title)
 }
}

function img(p,src,alt='',lazy=true){
 const im=el(p,'img');
 im.alt=src==='assets/yuntai/golden-trail.webp'?alt+'封面，金色凌云步道沿溪流穿过青绿梯田，通向双圆顶游客中心':alt;
 im.draggable=false;if(lazy)im.loading='lazy';
 if((p.classList.contains('photo')||p.classList.contains('marked'))&&imageSizes[src]){
  [im.width,im.height]=imageSizes[src];
 }
 setImage(im,src);return im;
}
const glass=n=>'assets/glass/'+n+'.webp',dragon=n=>'assets/dragon/'+n+'.webp',room=n=>'assets/room/'+n+'.jpg';
const yuntai=n=>'assets/yuntai/'+n+'.webp',bamboo=n=>'assets/bamboo/'+n+'.webp',wine=n=>'assets/wine/'+n+'.webp';
const assets={
 lanxu:[glass('c-water'),glass('c-line')],qiqi:[dragon('qiqi'),dragon('expression-2')],home:[room('mood-bedroom'),room('elev-living')],
 yuntai:[yuntai('bridge'),yuntai('plan')],bamboo:[bamboo('sandtable'),bamboo('axon')],wine:[wine('scenic-day'),wine('local-plan')]
};
const labels={lanxu:['江面','水纹与杯','材质','包装'],qiqi:['原型','三视图','表情','海报','文创','参赛作品'],home:['居住需求','空间构思','材料','房间漫游','施工图'],
 yuntai:['场地','农旅规划','景观漫游','竞赛展板'],bamboo:['调研','空间推演','展厅漫游','竞赛展板'],wine:['两种店招','昼夜对比','施工工艺']};
const colors={lanxu:'#215770',qiqi:'#a0362a',home:'#755340',yuntai:'#865317',bamboo:'#485b43',wine:'#80502f'};
const accent=w=>colors[w.id]||'#254d57';
const key=i=>works[i].id||'work-'+(i+1);
const baseTitle=data.name+' · 设计作品集';
document.title=baseTitle;
$('.brand b').textContent=data.name;
$('.brand small').textContent=data.latin||'PORTFOLIO';
$('#contact').hidden=!data.email&&!data.phone;
function showPrizes(parent,work,style){
 if(!work.prizes?.length)return;
 const list=div(parent,'prizeLines '+style);
 for(const entry of work.prizes){
  const line=el(list,'span'),at=entry.lastIndexOf(' · ');
  if(at<0){line.textContent=entry;continue}
  line.append(entry.slice(0,at));
  el(line,'strong','',' · '+entry.slice(at+3));
 }
}
// The wall and the project share one 3D scene. The original picture button
// remains usable while the model loads, and on browsers without WebGL.
const dollCover='assets/dragon/qiqi-doll.webp';
const isDoll=w=>w.id==='qiqi'&&w.image===dollCover;
const dollCanvas=el(null,'canvas');
dollCanvas.setAttribute('aria-hidden','true');
let doll=null,dollHost=null,dollLoading=false,dollFailed=false,dollPaused=reduced.matches;
function updateDollPlay(){
 if(!dollHost)return;
 const toggle=$('.dollPause',dollHost);
 toggle.dataset.paused=String(dollPaused);
 toggle.title=dollPaused?'播放表情':'暂停表情';
 toggle.setAttribute('aria-label',toggle.title);
 doll.setPaused(dollPaused);
}
function stopDoll(){
 if(!dollHost)return;
 const cover=$('.dollTap',dollHost);
 cover.setAttribute('aria-label',$('.dollOpen',dollHost).getAttribute('aria-label'));
 dollHost.classList.remove('dollReady');
 dollHost=null;
 doll?.setVisible(false);
}
function failDoll(){
 dollFailed=true;stopDoll();dollCanvas.remove();
 syncDoll();
}
dollCanvas.addEventListener('webglcontextlost',failDoll);
const dollVisible=new WeakSet();
function syncDoll(){
 const host=panel.open?$('.leadPic.dollFrame',inside):$('.bay[aria-hidden="false"] .dollFrame',hall);
 const current=host&&dollVisible.has(host)&&!zoom.open&&!document.hidden?host:null;
 if(dollFailed){
  for(const wrap of $$('.dollFrame')){
   const image=$('.dollViewport img',wrap);
   const motion=wrap===current&&!reduced.matches;
   if(image&&image.dataset.loop!==String(motion)){
    image.dataset.loop=String(motion);
    image.src=url(motion?'assets/dragon/qiqi-loop.webp':dollCover);
   }
  }
  return;
 }
 if(current===dollHost)return;
 stopDoll();
 if(!current)return;
 if(!window.makeQiqi){
  if(dollLoading)return;
  dollLoading=true;
  const script=el(null,'script');
  script.src=url('assets/dragon/qiqi-doll.js');
  script.onload=()=>window.makeQiqi?syncDoll():failDoll();script.onerror=failDoll;
  document.head.append(script);
  return;
 }
 try{
  $('.dollViewport',current).append(dollCanvas);
  dollHost=current;
  if(!doll)doll=window.makeQiqi(dollCanvas);
  doll.look(0,0);doll.setVisible(true);updateDollPlay();
  $('.dollTap',current).setAttribute('aria-label','给柒柒换个表情');
  current.classList.add('dollReady');
 }catch{failDoll()}
}
const dollObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.intersectionRatio>.04)dollVisible.add(entry.target);
  else dollVisible.delete(entry.target);
  if(!entry.target.isConnected)dollObserver.unobserve(entry.target);
 }
 syncDoll();
},{threshold:[.04]});
const dollDialogs=new MutationObserver(syncDoll);
for(const dialog of [panel,zoom])dollDialogs.observe(dialog,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',syncDoll);
reduced.addEventListener('change',()=>{dollPaused=reduced.matches;updateDollPlay();syncDoll()});
function addDoll(button,detail=false){
 const host=button.parentElement,open=button.onclick,picture=$('img',button);
 host.classList.add('dollFrame');
 button.classList.add('dollTap');
 const view=el(button,'span','dollViewport');
 view.append(picture);
 el(view,'span','dollPrompt','点我换表情').setAttribute('aria-hidden','true');
 button.onclick=()=>{
  if(host!==dollHost){open();return}
  host.classList.add('dollTried');doll.next();
 };
 button.onpointermove=e=>{
  if(host!==dollHost||e.pointerType==='touch'||dollPaused)return;
  const r=view.getBoundingClientRect();
  const axis=n=>Math.min(1,Math.max(-1,n*2-1));
  doll.look(axis((e.clientX-r.left)/r.width),axis((e.clientY-r.top)/r.height));
 };
 button.onpointerleave=()=>{if(host===dollHost)doll.look(0,0)};
 btn(host,'dollControl dollPause',null,()=>{dollPaused=!dollPaused;updateDollPlay()});
 const more=btn(host,'dollControl dollOpen',null,open,button.getAttribute('aria-label'));
 more.title=more.getAttribute('aria-label');icon(more,detail?'expand':'plus');
 dollObserver.observe(host);
}
$('#total').textContent=pad(N);
const bays=[],tabs=[];
works.forEach((w,i)=>{
 const bay=el(rail,'section','bay');bay.dataset.piece=key(i);bay.setAttribute('aria-label',w.title);bay.style.setProperty('--accent',accent(w));
 div(bay,'light');el(div(bay,'lamp'),'i');
 if(assets[w.id]){
   const stack=div(bay,'notes');assets[w.id].forEach((s,k)=>{
    const step={lanxu:[1,2],qiqi:[1,3],home:[2,4],yuntai:[3,2],bamboo:[3,2],wine:[2,3]}[w.id][k];
    const card=btn(stack,'note',null,()=>goCase(i,step),w.title+' · '+labels[w.id][step-1]);
    img(card,s,'',i>0);
   });
 }
 const m=btn(div(bay,'exhibit'),'mounted',null,()=>goCase(i),'查看'+w.title+'创作过程');
 const im=img(m,w.image,w.title,i>0);if(!i)im.fetchPriority='high';
 icon(el(m,'span','mountMark'),'plus');
 if(isDoll(w))addDoll(m);
 const plaque=div(bay,'plaque');
 div(plaque,'english',w.en||w.category);
 el(plaque,'h1',w.title.length>3?'long':'',w.title);
 showPrizes(plaque,w,'wallPrizes');
 if(w.label)para(plaque,w.label);
 el(plaque,'small','',[w.category,w.year].filter(Boolean).join(' · '));
 const cta=btn(plaque,'solid',assets[w.id]?'查看创作过程':'查看作品',()=>goCase(i));icon(cta,'plus');
 bays.push(bay);
 const t=btn($('#tabs'),'',null,()=>go(i),w.title);el(t,'small','',pad(i+1));el(t,'span','',w.title);tabs.push(t);
});
if(N>3)$('#tabs').classList.add('many');
let now=0,goal=0,shown=-1,w=innerWidth,h=innerHeight,raf=0,px=0,py=0,tx=0,ty=0,drag=null;
const joints=$('#joints'),corner=$('.corner');
function updateUI(i){
 if(i===shown)return;shown=i;$('#current').textContent=pad(i+1);
 $('#back').disabled=i===0;$('#forward').disabled=i===N-1;
 tabs.forEach((t,n)=>{t.setAttribute('aria-current',String(n===i));bays[n].inert=n!==i;bays[n].setAttribute('aria-hidden',String(n!==i))});
 if(N>3)tabs[i].scrollIntoView({inline:'center',block:'nearest'});
 document.documentElement.style.setProperty('--accent',accent(works[i]));
 syncDoll();
}
function draw(){
 const step=now*w,sway=reduced.matches?0:Math.sin(now*Math.PI)**2;
 const zoomBack=-Math.min(w*.046,h*.063)*sway;
 const shiftX=px*(phone.matches?0:8),shiftY=py*(phone.matches?0:4);
 rail.style.transform='translate3d('+shiftX+'px,'+shiftY+'px,'+zoomBack+'px) rotateY('+(-px*.68)+'deg)';
 bays.forEach((b,i)=>{
  const diff=i-now,hide=Math.abs(diff)>1.28;
  if(b.hidden!==hide)b.hidden=hide;
  if(!hide)b.style.transform='translate3d('+(diff*w)+'px,0,0)';
 });
 joints.style.backgroundPositionX='calc(6vw - '+(step%(w*.62))+'px)';
 corner.style.transform='translateX('+(-Math.min(step,w*.1))+'px)';
 updateUI(goal);
}
let t0=0,speed=0;
function animate(time){
 const dt=time-t0>65?16:Math.min(54,time-t0||16);t0=time;raf=0;
 if(!drag){
  const omega=12.5,sec=dt/1000,decay=Math.exp(-omega*sec);
  const dx=now-goal,impulse=(speed+omega*dx)*sec;
  now=clamp(goal+(dx+impulse)*decay);
  speed=(speed-omega*impulse)*decay;
  if(reduced.matches||(Math.abs(goal-now)<.0008&&Math.abs(speed)<.016)){now=goal;speed=0}
 }
 px+=(tx-px)*.11;py+=(ty-py)*.11;
 if(Math.abs(tx-px)<.002)px=tx;if(Math.abs(ty-py)<.002)py=ty;
 draw();if((now!==goal&&!drag)||px!==tx||py!==ty)run();
}
function run(){if(!raf)raf=requestAnimationFrame(animate)}
function go(i,immediate=false){
 goal=clamp(Math.round(i));
 if(immediate||reduced.matches){now=goal;speed=0;draw()}else run();
}
function resize(){
 w=hall.clientWidth;h=hall.clientHeight;
 document.documentElement.style.setProperty('--d',Math.round(Math.max(620,h*1.26,w*.86))+'px');
 draw()
}
resize();addEventListener('resize',resize);
$('#back').onclick=()=>go(goal-1);$('#forward').onclick=()=>go(goal+1);
$('.brand').onclick=()=>go(0);

let lastWheel=-1000,acc=0,locked=false,direction=0,lastStep=-1000;
addEventListener('wheel',e=>{
 if(panel.open||zoom.open||e.ctrlKey||drag)return;
 e.preventDefault();
 const d=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?20:e.deltaMode===2?500:1);
 if(!d)return;
 const time=performance.now(),dir=Math.sign(d);
 if(time-lastWheel>145||direction!==dir){acc=0;locked=false}
 direction=dir;lastWheel=time;acc+=d;
 if(locked&&time-lastStep>470&&Math.abs(d)>28)locked=false;
 if(!locked&&Math.abs(acc)>=24){go(goal+dir);locked=true;acc=0;lastStep=time}
},{passive:false});
let blockClick=false;
hall.addEventListener('click',e=>{if(blockClick){e.stopPropagation();e.preventDefault()}},true);
hall.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 blockClick=false;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:now,goal,moving:false,time:performance.now()};
});
hall.addEventListener('pointermove',e=>{
 if(!drag){
   if(e.pointerType==='mouse'&&!reduced.matches&&!phone.matches){tx=(.5-e.clientX/w)*2;ty=(.5-e.clientY/h)*2;run()}
   return;
 }
 if(drag.id!==e.pointerId)return;
 const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
 if(!drag.moving&&Math.max(Math.abs(dx),Math.abs(dy))>7){
   speed=0;drag.moving=true;drag.vertical=Math.abs(dy)>Math.abs(dx);
   blockClick=true;hall.setPointerCapture(e.pointerId);hall.classList.add('dragging');
 }
 if(!drag.moving)return;
 drag.dist=drag.vertical?dy:dx;
 const d=drag.dist/(drag.vertical?h*.75:w*.88);
 if(!reduced.matches){now=clamp(drag.start+d);run()}
});
hall.addEventListener('pointerleave',()=>{tx=0;ty=0;run()});
function release(e){
 if(!drag||e.pointerId!==drag.id)return;
 const p=drag;drag=null;
 hall.classList.remove('dragging');
 if(p.moving){
   const quick=performance.now()-p.time<380;
   const hop=(Math.abs(p.dist)>(quick?25:Math.min(96,w*.19)))?Math.sign(p.dist):0;
   go(Math.round(p.start)+hop);
   setTimeout(()=>blockClick=false,30);
 }else run();
}
addEventListener('pointerup',release);addEventListener('pointercancel',release);
addEventListener('keydown',e=>{
 if(panel.open||zoom.open||e.altKey||e.ctrlKey||e.metaKey)return;
 switch(e.key){
  case 'Home':go(0);break;
  case 'End':go(N-1);break;
  case 'ArrowRight':case 'ArrowDown':case 'PageDown':go(goal+1);break;
  case 'ArrowLeft':case 'ArrowUp':case 'PageUp':go(goal-1);break;
  case 'Enter':case ' ':if(e.target.closest('button,a'))return;goCase(goal);break;
  default:return;
 }
 e.preventDefault();
});



// Read the work as a sequence of decisions, with an address for each chapter.
const chapters=$('#chapters'),toolbar=$('.toolbar');
let sections=[],activeSection=-1,scrollFrame=0,scene='',currentProject=-1;
function stopFilm(){
 const movie=$('video',inside);
 if(movie){movie.dataset.cue='';movie.pause()}
}
function navigate(route){
 if(location.hash==='#'+route)routePage();
 else location.hash=route;
}
function goCase(i,step=''){navigate(key(i)+(step?'/'+step:''))}
const residence=$('#residence'),loadingText=$('.residenceWait span',residence);
let houseFrame=null,houseOrigin='',houseTimer;
function enterResidence(){
 houseOrigin=location.hash;
 navigate('home/3d');
}
function removeResidence(){
 clearTimeout(houseTimer);
 residence.close();houseFrame?.remove();houseFrame=null;
 residence.classList.remove('mountedHouse');houseOrigin='';
}
function leaveResidence(){
 if(!residence.open)return;
 if(houseOrigin){history.back();return}
 removeResidence();
 if(location.protocol!=='about:')history.replaceState(null,'','#home');
 else location.hash='home';
 $('.lead .tourLaunch',inside)?.focus({preventScroll:true});
}
$('#cancelResidence').onclick=leaveResidence;
residence.oncancel=e=>{e.preventDefault();leaveResidence()};
function mountResidence(){
 if(residence.open)return;
 loadingText.textContent='正在载入栖光全屋模型…';
 const frame=houseFrame=document.createElement('iframe');
 frame.title='栖光 · 九个房间的 3D 漫游';
 // The bundled app is served from this site. Keep file and srcdoc previews isolated.
 if(!/^https?:$/.test(location.protocol))frame.setAttribute('sandbox','allow-scripts');
 frame.allowFullscreen=true;
 frame.onload=()=>{
  if(houseFrame!==frame||residence.classList.contains('mountedHouse'))return;
  houseTimer=setTimeout(()=>{
   loadingText.textContent='模型载入失败。返回作品后，可用平面图浏览九个房间。';
  },1500);
 };
 const address=url('assets/room/qiguang.html');
 if(address.startsWith('data:')){
  // A large data: document cannot be navigated to in several browsers.
  const raw=atob(address.slice(address.indexOf(',')+1)),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  frame.srcdoc=new TextDecoder().decode(bytes);
 }else frame.src=address;
 residence.showModal();residence.append(frame);
}
addEventListener('message',e=>{
 if(!houseFrame||e.source!==houseFrame.contentWindow)return;
 if(e.data==='qiguang:ready'){
  clearTimeout(houseTimer);
  residence.classList.add('mountedHouse');houseFrame.focus({preventScroll:true});
 }
 if(e.data==='qiguang:return')leaveResidence();
});
function closePanel(){
 if(residence.open)removeResidence();
 stopFilm();
 history.replaceState(null,'',location.href.split('#')[0]);
 if(zoom.open)zoom.close();
 panel.close();scene='';currentProject=-1;document.title=baseTitle;
}
$('#archive').onclick=()=>navigate('works');
$('#contact').onclick=()=>navigate('contact');
$('#about').onclick=()=>navigate('about');
$('#close').onclick=closePanel;
$('#return').onclick=closePanel;
panel.oncancel=e=>{e.preventDefault();closePanel()};
function sectionLink(i){
 const s=sections[i];if(!s)return;
 panel.scrollTo({top:s.offsetTop-toolbar.offsetHeight+1,behavior:reduced.matches?'instant':'smooth'});
}
function onScroll(){
 const range=panel.scrollHeight-panel.clientHeight;
 $('#reading').style.width=(range>10?100*panel.scrollTop/range:0)+'%';
 if(!sections.length)return;
 let i=sections.findLastIndex(s=>s.offsetTop<=panel.scrollTop+toolbar.offsetHeight+innerHeight*.18);
 if(range>10&&panel.scrollTop>range-10)i=sections.length-1;
 if(i===activeSection)return;
 activeSection=i;$$('button',chapters).forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
 const tab=chapters.children[i];if(tab)chapters.scrollLeft=tab.offsetLeft-chapters.clientWidth/2+tab.offsetWidth/2;
}
panel.onscroll=()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;onScroll()})};
function heading(parent,t){const head=el(parent,'h2','',t);head.id='panelTitle';return head}
function routePage(){
 const [page,sub,variant,mode]=location.hash.slice(1).split('/');
 // Keep previously shared QR codes working after merging the collections.
 const route=page==='awards'?'works':page;
 const enteringHouse=route==='home'&&sub==='3d';
 if(residence.open&&!enteringHouse){
  const restore=houseOrigin===location.hash;
  removeResidence();
  if(restore)return;
 }
 if(page==='awards'&&location.protocol!=='about:')history.replaceState(null,'','#works');
 const i=works.findIndex((w,j)=>key(j)===route);
 if(!route||(i<0&&!['works','about','contact'].includes(route))){closePanel();return}
 if(zoom.open)zoom.close();
 if(scene!==route||!panel.open){
  stopFilm();
  const previousMovie=$('video',inside);
  if(previousMovie?.src.startsWith('blob:'))URL.revokeObjectURL(previousMovie.src);
  sections=[];activeSection=-1;chapters.replaceChildren();inside.replaceChildren();scene=route;
  currentProject=i;
  panel.dataset.view=i>=0?'project':route;
  panel.style.setProperty('--accent',i<0?'#215770':accent(works[i]));
  $('#return span').textContent='返回展厅';
  if(i>=0){go(i,true);project(i)}
  else if(route==='works')archive();
  else about(route==='contact');
  toolbar.classList.toggle('withSteps',!!sections.length);
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  if(sub||route==='works')panel.focus({preventScroll:true});
  else $('#return').focus({preventScroll:true});
  document.title=$('#panelTitle').textContent+' · '+data.name;
 }
 if(enteringHouse){mountResidence();return}
 if(route==='yuntai'&&sub==='3')$('.villageTour',inside)?.restoreView(variant,mode);
 if(route==='qiqi'&&sub==='2'){
  const pick=variant==='faces'?1:variant==='flat'?2:0;
  const option=$$('.clay-tabs button',inside)[pick];
  if(option&&option.getAttribute('aria-pressed')!=='true')option.click();
 }
 requestAnimationFrame(()=>{
  if(sub&&sections[Number(sub)-1])panel.scrollTop=sections[Number(sub)-1].offsetTop-toolbar.offsetHeight+1;
  else panel.scrollTop=0;
  onScroll();
 })
}
function chapter(name,title,desc,variant=''){
 const n=sections.length,s=el(inside,'section','chapter '+variant);
 btn(chapters,'',name,()=>sectionLink(n));
 sections.push(s);
 const intro=div(s,'sectionHead'),titleBlock=div(intro);
 div(titleBlock,'step',pad(n+1)+'  /  '+name);el(titleBlock,'h3','',title);
 if(desc)para(intro,desc);
 return s;
}
function figure(p,path,cap,cls='',label='',lazy=true){
 const box=el(p,'figure','shot '+cls);
 const b=btn(box,'photo',null,()=>openZoom(b),'放大查看'+(label||cap));
 img(b,path,label||cap,lazy);
 const m=el(b,'span','icon');icon(m,'expand');
 if(cap)el(box,'figcaption','',cap);
 return box;
}
function gallery(p,arr,cls=''){
 const g=div(p,'collection '+cls);
 arr.forEach(([src,cap,extra])=>figure(g,src,cap,extra||''));
 return g;
}
function choices(p,names,render,init=0,cls=''){
 const bar=div(p,'options '+cls),wrap=div(p,'switchView');
 const list=names.map((name,k)=>btn(bar,'',name,()=>choose(k)));
 function choose(k){
  list.forEach((b,i)=>b.setAttribute('aria-pressed',String(k===i)));
  wrap.replaceChildren();render(wrap,k); 
 }
 choose(init);return choose;
}
function project(i){
 const w=works[i],id=w.id;
 const top=el(inside,'section','lead');
 const words=div(top,'introText');
 div(words,'english',w.en||w.category);heading(words,w.title);
 showPrizes(words,w,'projectPrizes');
 const meta=[w.label,w.category,w.year].filter(Boolean).join('  /  ');div(words,'meta',meta);
 if(w.role)div(words,'projectRole',w.role);
 para(words,w.description);
 if(labels[id]){const first=btn(words,'goStart',{lanxu:'从江面观察开始',qiqi:'从火龙原型开始',home:'从居住需求开始',yuntai:'从云台村出发',bamboo:'走进竹编展厅',wine:'看两种店招'}[id],()=>sectionLink(0));icon(first,'next')}
 if(id==='home'){
  const first=$('.goStart',words),actions=div(words,'houseActions');
  const launch=btn(actions,'solid tourLaunch','进入 3D 漫游',enterResidence);
  icon(launch,'cube');actions.append(first);
 }
 const lead=figure(top,w.image,'','leadPic',w.title,false);
 if(isDoll(w))addDoll($('.photo',lead),true);
 if(id==='lanxu')waterStory();
 if(id==='qiqi')dragonStory();
 if(id==='home')houseStory();
 if(id==='yuntai')villageStory();
 if(id==='bamboo')weaveStory();
 if(id==='wine')signStory();
 if(w.images?.length)gallery(inside,w.images.map((s,j)=>[s,w.title+' · '+pad(j+1)]),'extras');
 const foot=div(inside,'projectFoot');
 btn(foot,'capsule','全部作品',()=>navigate('works'));
 if(N>1){
   const next=(i+1)%N;
   const b=btn(foot,'seeNext','',()=>goCase(next));
   el(b,'small','','下一件作品');el(b,'strong','',works[next].title);icon(b,'next');
 }
}
function waterStory(){
 const origin=chapter('江面','从宜宾的江面开始','金沙江和岷江在宜宾汇流。把视线从城市天际线移到岸边，能看到风、水滴和水流留下不同的轨迹。');
 const study=div(origin,'waterStudy');
 figure(study,glass('river'),'宜宾 · 三江沿岸');
 figure(study,glass('shore'),'岸边水纹');
 const note=div(study,'editorialNote');
 el(note,'h4','','谁会用这些杯子？');
 para(note,'我想做一件年轻游客愿意带走、本地人也会天天用的器物。面向 22 至 35 岁的上班族、学生与旅客，先把场景放回家里，想象一个人喝茶、三两好友围坐小聚的情景。');
 figure(note,glass('map'),'灵感图谱 · 从平静到回旋','diagram');
 const forms=chapter('水纹与杯','四种水态，四只杯子','选择一种水态，对照江面照片、提取的线条和最终杯型。看同一条线，怎样从纸面转到玻璃上。','tint');
 const cups=[
 ['a','静波','平漪杯','杯身保留舒展的凹凸起伏，在杯口留下一道不规则的柔和曲线，像无风时的水边。',100,80,'95 × 115 × 95'],
 ['b','微波','风涟杯','把微风掠过水面的细波收拢到直身杯上。连续的波浪绕过杯壁，透过玻璃的光也随之起伏。',85,79,'95 × 100 × 95'],
 ['c','涟漪','叠波杯','一滴水触到江面，圆环一层层向外散开。保留一圈主涟漪，把余波压成横纹，再将杯口向外舒展。',86,112,'127 × 101 × 127'],
 ['d','漩涡','旋浪杯','水流向中心收紧，我让纹路沿着杯身斜向盘旋。由上往下看，线条向内汇聚，最后收进细长的杯脚。',177,105,'120 × 192 × 120']
 ];
 let kitSwitch;
 choices(forms,cups.map(c=>c[1]+' · '+c[2]),(area,k)=>{
  const [code,surface,name,explain,height,diam]=cups[k];
  gallery(area,[[glass(code+'-water'),surface+' · 水面观察'],[glass(code+'-line'),'提取轮廓','diagram'],[glass(code+'-cup'),name+(k===3?' · 俯视':' · 造型')]],'triptych');
  const row=div(area,'cupNote');
  el(row,'h4','',name);para(row,explain);div(row,'spec','杯高 '+height+' mm\n口径 '+diam+' mm');
  if(kitSwitch)kitSwitch(k);
 },2);
 const material=chapter('材质','让光走过杯壁','选择高硼硅玻璃，考虑的是耐热性与通透感。把杯子放到窗边、餐桌和书页旁，杯身的起伏能在透光与阴影中被看见。');
 const scenes=div(material,'sceneLine');
 cups.forEach(c=>figure(scenes,glass(c[0]+'-scene'),c[2]+' · '+c[1]));
 const craft=div(material,'craft');
 figure(craft,glass('craft'),'玻璃热加工 · 工艺参考');
 const words=div(craft,'editorialNote');el(words,'h4','','握在手里的水纹');para(words,'平漪和风涟让手直接接触杯壁。叠波和旋浪抬高杯身，让光可以穿过底部，杯脚也成为水纹收束的地方。');
 const pack=chapter('包装','水纹延伸到盒面','沿用四只杯子的轮廓线，把纹样印到外盒。即使还没拆开，也能从盒面分辨里面装的是哪一只。','tint');
 kitSwitch=choices(pack,cups.map(c=>c[2]),(area,k)=>{
   const [code,surface,name,,,,size]=cups[k];
   gallery(area,[[glass(code+'-kit'),name+' · 单杯包装'],[glass(code+'-box'),surface+'纹样  /  '+size+' mm']],'packPair');
 },2);
 gallery(pack,[[glass('pack'),'四杯套盒 · 330 × 213 × 130 mm'],[glass('pack-open'),'开盒与内衬'],[glass('cards'),'产品介绍卡 · 65 × 90 mm'],[glass('card-detail'),'介绍卡版式','diagram']],'packGrid');
}
function dragonStory(){
 const root=chapter('原型','火龙有了一张笑脸','从郪江古建的青绿色、节庆的火焰和当地民俗纹样中取色取形。点选图上的标记，看看这些线索留在柒柒身上的位置。');
 const anatomy=div(root,'anatomy'),map=div(anatomy,'marked');
 img(map,dragon('qiqi'),'柒柒 · 火龙正面');
 const text=div(anatomy,'parts');
 const detail=[
 ['火焰形的鬃毛','把火焰沿脸颊围成一圈，朱红色的外轮廓保留火龙节的热烈，额头正中的金色火纹寄托祈福的心意。',50,18],
 ['青绿的龙角','从郪江古建筑中提取青绿色，让弯曲的龙角和眉间纹饰在暖红色里醒目起来。',66,26],
 ['圆润的脸','缩短身体比例，放大眼睛和脸颊。用圆润的线条和露出的小牙齿，保留小火龙的顽皮。',58,51],
 ['尾巴上的火纹','尾部再画一簇金色火焰，用青绿色收尾。即使从背后看，仍然能认出这条火龙。',18,78]
 ];
 const pins=[],items=[];
 function select(i){pins.forEach((b,n)=>{b.setAttribute('aria-pressed',String(i===n));items[n].setAttribute('aria-expanded',String(i===n));items[n].nextElementSibling.hidden=n!==i})}
 detail.forEach(([name,copy,x,y],j)=>{
  const m=btn(map,'pin',j+1,()=>select(j),name);m.style.left=x+'%';m.style.top=y+'%';pins.push(m);
  const b=btn(text,'part',null,()=>select(b.getAttribute('aria-expanded')==='true'?-1:j));el(b,'small','',pad(j+1));el(b,'strong','',name);icon(b,'plus');items.push(b);para(text,copy);
 });select(0);
 const views=chapter('三视图','柒柒的黏土手办','金色火纹从鬃毛上微微凸起，青绿的龙角和尾尖都卷成了云纹。转到背面，还能认出柒柒。','tint clay');
 const studies=[
  ['手办三视图','clay-views','柒柒 · 正面、侧面与背面',''],
  ['夸张表情','clay-faces','大笑、惊呆、生气、大哭、调皮、心动','/faces'],
  ['平面原稿','views','柒柒 · 三视图原稿','/flat']
 ];
 const stage=div(views,'clay-stage');
 const bar=div(stage,'options compact clay-tabs');
 bar.setAttribute('role','group');bar.setAttribute('aria-label','切换柒柒的设计图');
 const sheet=div(stage,'clay-sheet');
 sheet.setAttribute('aria-live','polite');
 const controls=studies.map(([name],i)=>btn(bar,'',name,()=>showStudy(i,true)));
 function showStudy(i,fromControl=false){
  const [name,file,caption,suffix]=studies[i];
  controls.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
  sheet.replaceChildren();
  const shot=figure(sheet,dragon(file),caption,'study-'+file,'柒柒 · '+name,!fromControl);
  if(i!==2)el($('figcaption',shot),'span','credit','AI 辅助效果图');
  if(fromControl&&location.hash!=='#qiqi/2'+suffix&&location.protocol!=='about:'){
   history.replaceState(null,'','#qiqi/2'+suffix);
  }
 }
 showStudy(0);
 const moods=chapter('表情','六种小情绪','圆脸和鬃毛保持不变，让眼睛、嘴巴、前爪和身体的重心一起说话。点开任一张查看细节。');
 gallery(moods,['大哭','爱你','傲娇','大惊失色','困困','欣喜'].map((name,i)=>[dragon('expression-'+(i+1)),name,'diagram']),'emotes');
 const original=btn(moods,'photo goStart original','查看整组表情原图',()=>openZoom(original));
 const full=img(original,dragon('expressions'),'柒柒 · 表情原图');full.hidden=true;icon(original,'expand');
 const posters=chapter('海报','今天，柒柒是谁？','用格纹和弧形分割统一六张海报。换一套配色、加一件道具，同一条小火龙就有了新的身份。','tint');
 gallery(posters,['厨师','魔术师','海盗','画家','篮球运动员','梦想家'].map((n,i)=>[dragon('poster-'+(i+1)),n]),'posterGrid');
 const goods=chapter('文创','把火龙带回日常','平面的角色可以贴在手账里，也可以绕着杯身展开。根据载体的大小和形状，重新调整图案的密度与角色的位置。');
 const names=['折页与卡片','盒装卡片','票券式明信片','圆形贴纸','线圈本','手提袋','表情贴纸','纸胶带','梦想家抱枕','画家抱枕','篮球运动员马克杯','魔术师马克杯'];
 choices(goods,['全部','纸品','贴纸与胶带','织物','杯具'],(p,i)=>{
  const picks=[null,[1,2,3,5],[4,7,8],[6,9,10],[11,12]][i];
  gallery(p,names.map((n,j)=>[dragon('product-'+pad(j+1)),n]).filter((_,j)=>!picks||picks.includes(j+1)),'goods');
 });
 festivalEntry();
}


// Original submissions and project walkthroughs
function festivalEntry(){
 const final=chapter('参赛作品','龙焰三台','两张参赛展板记录了柒柒从角色设定到职业海报、文创周边的过程。前面的黏土手办是后来延伸的形象探索。','tint');
 const film=url('assets/dragon/film.mp4');
 if(film){
  const box=div(final,'filmBlock'),clip=el(box,'video','festivalFilm');
  clip.controls=true;clip.playsInline=true;clip.preload='metadata';
  clip.setAttribute('aria-label','火龙柒柒 · 火龙节 IP 形象设计参赛视频');
  clip.src=film;
  const times=div(box,'filmIndex');
  el(times,'h4','','火龙柒柒');
  el(times,'span','meta','参赛视频  /  01:33');
  const buttons=[];
  const cues=[[0,'设计理念'],[11,'角色介绍'],[22,'设计亮点'],[46,'海报延展'],[69,'文创周边']];
  // On static hosts without byte ranges, a buffered MP4 can still be unseekable.
  // Only make a local, seekable copy when someone uses the chapter controls.
  let loading=null;
  function bufferedMovie(){
   if(!loading)loading=fetch(film,{cache:'no-store'}).then(response=>{
    if(!response.ok)throw Error('Video unavailable');
    return response.blob();
   }).then(blob=>{
    if(!clip.isConnected)return;
    clip.src=URL.createObjectURL(blob);
    return new Promise((resolve,reject)=>{
     clip.addEventListener('loadedmetadata',resolve,{once:true});
     clip.addEventListener('error',reject,{once:true});
    });
   });
   return loading;
  }
  async function playFrom(second){
   clip.dataset.cue=String(second);
   try{
    const canSeek=clip.seekable.length&&clip.seekable.end(clip.seekable.length-1)>=second;
    if(loading||(second&&!canSeek&&/^https?:/.test(clip.src)))await bufferedMovie();
   }catch{loading=null;clip.focus({preventScroll:true});return}
   if(!panel.open||!clip.isConnected||clip.dataset.cue!==String(second))return;
   clip.currentTime=second;
   clip.play().catch(()=>clip.focus({preventScroll:true}));
  }
  cues.forEach(([second,label])=>{
   const jump=btn(times,'cue',null,()=>playFrom(second));
   el(jump,'small','',pad(Math.floor(second/60))+':'+pad(second%60));el(jump,'span','',label);
   buttons.push(jump);
  });
  clip.ontimeupdate=()=>{
   const active=cues.findLastIndex(([at])=>clip.currentTime>=at);
   buttons.forEach((button,i)=>button.setAttribute('aria-current',String(i===active)));
  };
  clip.onerror=()=>{box.hidden=true};
 }
 gallery(final,[[dragon('festival-a'),'角色设定、配色与表情'],[dragon('festival-b'),'职业形象与文创应用']],'awardBoards twoBoards');
}
function exhibitionTour(section,make,entries,type){
 const landscape=type==='villageTour';
 const modes=[['render','写实效果图'],['drawing','设计原稿'],['compare','滑动对比']];
 const controls=landscape?div(section,'sceneTools'):null;
 const tour=div(section,'exhibitionTour '+type),viewer=div(tour,'tourViewer'),nav=div(tour,'tourNav');
 nav.setAttribute('role','group');nav.setAttribute('aria-label',landscape?'选择景观节点':'选择展厅视角');
 const stage=div(viewer,'tourImage'),words=div(viewer,'tourCaption');
 words.setAttribute('aria-live','polite');
 let current=0,mode=landscape?'render':'drawing',split=50,tabs=[];
 const src=file=>make(mode==='drawing'?file:file+'-real');
 if(landscape){
  const options=div(controls,'options compact sceneModes');
  options.setAttribute('role','group');options.setAttribute('aria-label','景观呈现方式');
  tabs=modes.map(([key,label])=>btn(options,'',label,()=>show(current,key,true)));
  el(controls,'small','sceneCredit','写实效果图由 AI 辅助生成');
  tour.restoreView=(file,key)=>{
   const j=Math.max(0,entries.findIndex(entry=>entry[0]===file));
   const choice=modes.some(m=>m[0]===key)?key:'render';
   if(j!==current||mode!==choice)show(j,choice);
  };
 }
 const list=entries.map(([file,label],i)=>{
  const b=btn(nav,'tourStop',null,()=>show(i,mode,true),label);
  img(b,src(file),label);el(b,'span','',label);return b;
 });
 function show(i,next=mode,save=false){
  const [file,title,body]=entries[i];
  current=i;mode=next;
  if(landscape){
   tour.dataset.mode=mode;
   tour.style.setProperty('--shape',file==='visitor'||file==='shade'?'1.76':'1.6');
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(modes[j][0]===mode)));
   list.forEach((b,j)=>{
    const im=$('img',b),key=src(entries[j][0]);
    if(im.dataset.path!==key){
     if(im.dataset.path)setImage(im,key);
     im.dataset.path=key;
     im.alt=entries[j][1]+(mode==='drawing'?' · 设计原稿':' · 写实效果图');
    }
   });
   if(save&&location.protocol!=='about:'){
    const hash='#yuntai/3/'+file+(mode==='render'?'':'/'+mode);
    if(location.hash!==hash)history.replaceState(null,'',hash);
   }
  }
  list.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  stage.replaceChildren();words.replaceChildren();
  if(mode==='compare'){
   const wrap=div(stage,'compareScene renderCompare');
   img(wrap,make(file),title+' · 设计原稿',false);
   img(wrap,src(file),title+' · 写实效果图',false).className='byNight';
   const rule=div(wrap,'splitLine'),knob=div(rule,'splitHandle');
   icon(knob,'prev');icon(knob,'next');
   el(wrap,'span','viewTag leftTag','原稿');el(wrap,'span','viewTag rightTag','写实');
   const range=el(wrap,'input','splitControl');
   range.type='range';range.min=0;range.max=100;range.value=split;
   range.setAttribute('aria-label',title+' · 拖动比较设计原稿与写实效果图');
   range.oninput=()=>{
    split=Number(range.value);wrap.style.setProperty('--split',split+'%');
    range.setAttribute('aria-valuetext','原稿 '+split+'%，写实 '+(100-split)+'%');
   };
   range.oninput();
  }else figure(stage,src(file),'','',landscape?$('img',list[i]).alt:title);
  el(words,'h4','',title);para(words,body);
  if(landscape&&save&&innerWidth<=800&&stage.getBoundingClientRect().top<toolbar.offsetHeight+8){
   panel.scrollBy({top:controls.getBoundingClientRect().top-toolbar.offsetHeight-12,behavior:'instant'});
  }
 }
 show(0);
}
function villageStory(){
 const origin=chapter('场地','云台村的山、水与田','四川绵阳三台县的云台村，田地沿着水系铺开，文化景点散落在村庄周围。从村庄的区位与周边资源出发，我沿水系寻找村民和游客都能停下来的地方。');
 figure(origin,yuntai('aerial'),'云台村 · 景观鸟瞰','fullBleed');
 const strategy=chapter('农旅规划','让游线穿过农田','保留田块与水系的走向，在岸边安排亲水平台，在田边安排认养和农事体验。太极图中的两条弧线，则变成了屋面、步道和广场的轮廓。','tint');
 const sheets=div(strategy,'villagePlans');
 figure(sheets,yuntai('plan'),'总平面线图','diagram');
 const study=div(sheets,'studyColumn');
 choices(study,['区位与文脉','农业体验','规划分析'],(p,i)=>{
  const [f,t]=[['site','村庄区位与周边文化资源'],['strategy','创意农业、生态农业与农旅融合'],['analysis','规划结构、道路、功能与活动节点']][i];
  figure(p,yuntai(f),t,'diagram');
 },2,'compact');
 figure(strategy,yuntai('farming'),'农田认养与亲水平台的设计推演','wideDrawing');
 const tour=chapter('景观漫游','走到水边，再回到村里','弧线从游客中心的屋面，延伸到水上的步道和树下的顶棚。','landscapeChapter');
 exhibitionTour(tour,yuntai,[
  ['visitor','游客中心','两组圆形体量共用一道弧形屋面。走近时，屋檐之间的开口指向入口。'],
  ['village','田园栖所','白墙与黄色屋面沿街错开，在村庄、驿站与民宿之间留出步行的尺度。'],
  ['bridge','凌云步道','弯曲的步道跨过水面，连接驿站和游乐区。转弯时，视线也从脚下的路移向远处的田野。'],
  ['park','拾光乐园','圆形场地把滑梯、攀爬和休息的位置靠在一起。孩子玩耍时，长辈可以坐在一旁。'],
  ['plaza','太极广场','太极图案铺在脚下，坐凳顺着圆弧展开，围住中间的活动场地。'],
  ['shade','林下休憩','把顶棚的中央留给树冠，沿树荫安排坐凳。阳光从圆形的开口落在步道上。']
 ],'villageTour');
 const boards=chapter('竞赛展板','从总图读到一处细节','三张展板依次呈现场地调研、设计策略和景观节点。点击展板可放大查看。','tint');
 gallery(boards,[[yuntai('board-1'),'场地调研与总平面'],[yuntai('board-2'),'设计策略与效果图'],[yuntai('board-3'),'鸟瞰与专项分析']],'awardBoards');
}
function weaveStory(){
 const survey=chapter('调研','谁会来竹编展厅？','游客想了解竹器的来历，学生需要动手尝试，附近的居民也会反复到访。我们从活动时间和停留方式入手，给不同的人安排看展、交流与学习的位置。');
 gallery(survey,[[bamboo('site'),'区位调研 · 宜宾与蜀南竹海'],[bamboo('visitors'),'访客构成与活动时段']],'studyPair');
 const plan=chapter('空间推演','把经纬交织变成参观路线','从序厅出发，经过「竹脉千年」「竹艺匠心」「竹脉相传」「竹势新生」四个单元，再回到尾厅。通道穿过展室，参观者能在不同位置看见下一段展览。','tint');
 const grid=div(plan,'weavePlan'),column=div(grid,'studyColumn');
 figure(column,bamboo('modules'),'体块切分与通道生成');
 figure(column,bamboo('plan'),'展览分区、参观流线与多媒体点位');
 figure(grid,bamboo('axon'),'空间拆解 · 从吊顶到铺装');
 const tour=chapter('展厅漫游','光落在竹器上','在蜀南竹海的沙盘上方，圆形天窗回应下方的地形。到了展柜前，光线收窄，竹器边缘和编织的缝隙慢慢显出来。');
 exhibitionTour(tour,bamboo,[
  ['sandtable','竹海沙盘','观众围着沙盘走一圈，从山水和竹林认识竹编材料的来处。'],
  ['interactive','互动展柜','触控屏嵌进斜面展柜，抬起头就能和中央展台的实物对照。'],
  ['workshop','体验长桌','器物沿展厅中轴陈列，旁边留出桌椅。看完编法，可以坐下来试一试。'],
  ['gallery','长卷展廊','头顶的长卷沿走廊延伸，低处的玻璃展柜让人靠近看清细节。'],
  ['window','竹影与器物','竹影透过浅色屏风，器物的剪影落在亮处，人的脚步也随之放慢。']
 ],'bambooTour');
 const entry=chapter('竞赛展板','同一座展厅，两套呈现','华韵奖的两张展板分别介绍展览内容和空间设计。四川省大学生环境设计大赛的长幅展板，把调研、推演和效果图连在一起。','tint');
 choices(entry,['参赛展板','展览大纲与版式'],(p,k)=>{
  if(!k)gallery(p,[[bamboo('huayun-1'),'华韵奖 · 调研与展览大纲'],[bamboo('huayun-2'),'华韵奖 · 空间与展陈'],[bamboo('sichuan'),'四川省大学生环境设计大赛 · 本科组']],'awardBoards');
  else gallery(p,[[bamboo('outline'),'从序厅到尾厅的展览大纲'],[bamboo('typography'),'四个展览单元的版式设计']],'studyPair');
 },0,'compact');
}
function signStory(){
 const compare=chapter('两种店招','熟悉的街角，陌生的景区','社区店用平缓的屋檐和一整面玻璃，路过就能看见里面的桌椅。景区店则把檐线抬高，让山形和发光字一起标出入口。');
 gallery(compare,[[wine('local-day'),'社区店 · 平直的屋檐与通透的街面'],[wine('scenic-day'),'景区店 · 抬高的檐口与转角标识']],'studyPair signPair');
 const light=chapter('昼夜对比','天黑以后，哪里先亮？','沿着分界线左右拖动，对照同一座门店的白天和夜晚。社区店把暖光留在檐下，景区店则点亮入口两侧的酒坛标识。','tint');
 choices(light,['社区店','景区店'],(p,i)=>{
  const [root,title]=i?['scenic','景区店']:['local','社区店'];
  const wrap=div(p,'compareScene '+root);
  const day=img(wrap,wine(root+'-day'),title+'白天效果图'),night=img(wrap,wine(root+'-night'),title+'夜晚效果图');
  day.className='byDay';night.className='byNight';
  const rule=div(wrap,'splitLine');
  const knob=div(rule,'splitHandle');icon(knob,'prev');icon(knob,'next');
  const control=el(wrap,'input','splitControl');control.type='range';control.min=0;control.max=100;control.value=50;
  control.setAttribute('aria-label',title+'白天效果图显示比例');
  function move(v){control.value=v;wrap.style.setProperty('--split',v+'%');control.setAttribute('aria-valuetext','白天 '+v+'%，夜晚 '+(100-v)+'%')}
  control.oninput=()=>move(Number(control.value));move(50);
  const foot=div(p,'compareControls');
  btn(foot,'','白天',()=>move(100));btn(foot,'','左右对照',()=>move(50));btn(foot,'','夜晚',()=>move(0));
 },0,'compact storeTabs');
 const plans=chapter('施工工艺','从立面到做法','把横向的山水轮廓、竖向的格栅和发光字逐一落到立面上。点开工艺图，可以放大查看材质标注、安装位置与构件尺寸。');
 gallery(plans,[[wine('local-plan'),'社区店 · 店招立面与工艺标注','diagram'],[wine('scenic-plan'),'景区店 · 店招立面与工艺标注','diagram']],'studyPair signPlans');
 gallery(plans,[[wine('local-night'),'社区店 · 夜景'],[wine('scenic-night'),'景区店 · 夜景']],'studyPair signPair');
}

function houseStory(){
 const intro=chapter('居住需求','三代人，怎样住在一起？','项目位于四川宜宾叙州区，靠近学校、公交站和宜宾西站。把一家五口的日常活动放回户型，收纳、共享与安静各有自己的位置。');
 const loc=div(intro,'locality');
 figure(loc,room('site'),'宜宾 · 叙州区');figure(loc,room('station'),'周边交通 · 宜宾西站');
 const table=div(loc,'needTable');
 for(const [name,need] of [
  ['一起生活','把客厅与餐厅连起来，从厨房上菜、餐后聊天，都能沿一条通畅的路线进行。'],
  ['各有爱好','唱片、钢笔、摄影器材和书籍需要各自的位置。用定制柜、展示柜和书桌把收藏与使用放在一起。'],
  ['照顾长辈','老人房用暖咖色和圆角家具。全屋选材同时考虑环保、触感与耐用性。']
 ]){const item=div(table);el(item,'h4','',name);para(item,need)}
 const intent=chapter('空间构思','打开客餐厅，给书房一层帘','客厅与餐厅连通，窗边的自然光可以向室内延伸。需要独处时拉上书房的帘子，打开后又能与客厅交流。','tint');
 gallery(intent,[[room('mood-dining'),'客餐厅 · 局部照明'],[room('mood-art'),'墙面 · 留白'],[room('mood-bedroom'),'卧室 · 采光'],[room('mood-curtain'),'窗边 · 织物']],'intent');
 const mat=chapter('材料','用温度区分材质','先确定米灰和浅咖的底色，再用黑色金属和深棕皮革勾勒轮廓。木地板的暖色和大理石的冷色在同一间屋里相遇。');
 const colors=div(mat,'palette');['#f5f1ee','#ae947d','#a89f9a','#a6a8a7','#93877b','#6d5f56','#5a5a58'].forEach(c=>{const sw=div(colors);sw.style.background=c;sw.title=c});
 gallery(mat,['白色乳胶漆','棉麻布艺','木地板','大花白大理石','皮革'].map((c,i)=>[room('material-'+(i+1)),c]),'materials');
 const furniture=div(mat,'furnish');figure(furniture,room('furniture'),'家具、灯具与配饰选型','diagram');
 const palette=div(furniture,'editorialNote');el(palette,'h4','','从色卡到家具');para(palette,'深色主沙发和浅色休闲椅形成对比，圆形茶几让开转角处的通道。卧室选用软包床和悬浮床头柜，减轻大件家具的体量感。');
 gallery(palette,Array.from({length:5},(_,j)=>[room('palette-'+(j+1)),'配色意向 '+(j+1)]),'toneRefs');
 const tour=chapter('房间漫游','栖光 · 3D 全屋漫游','拖动模型，看看三代人的房间怎样围绕客厅展开。切换到夜景，点亮沙发旁的落地灯。','tint');
 const entrance=btn(tour,'houseModel',null,enterResidence,'进入栖光 3D 全屋漫游');
 img(entrance,'assets/room/qiguang-preview.webp','三代人居住的住宅全屋模型');
 const cue=el(entrance,'span','solid tourLaunch','进入 3D 漫游');icon(cue,'cube');
 const planIntro=div(tour,'housePlanIntro');
 el(planIntro,'h4','','平面导览');
 para(planIntro,'点平面图上的编号或房间名，在九个空间的效果图与立面图之间切换。');
 const rooms=[
  ['living','客厅',36,65,'客餐厅共享一条视线，线性灯和弧形落地灯划出沙发区。'],
  ['dining','餐厅',38,83,'餐桌靠近厨房，三盏小吊灯把光集中在家人围坐的位置。'],
  ['kitchen','厨房',62,57,'沿一侧布置连续的操作台，把电器嵌进柜体，留出到阳台的通道。'],
  ['study','书房',36,47,'窗下是一整段书桌，旁边的收纳柜可以放下书和收藏。'],
  ['master','主卧',33,28,'床头硬包和定制柜延续浅灰木色，步入式衣帽区分担日常收纳。'],
  ['daughter','女儿房',66,33,'在浅色卧室里留出书桌和展示柜，满足日常学习与收藏。'],
  ['senior','老人房',59,17,'暖咖色把空间拉近，床侧留出通行位置，圆角减轻磕碰风险。'],
  ['bath','主卫',34,15,'浴缸放在窗边，长台面与镜面把光线引入洗漱区。'],
  ['guest','次卫',61,46,'用玻璃隔开淋浴区，壁龛集中收纳常用物品。']
 ];
 const walker=div(tour,'walker'),left=div(walker,'walkPlan'),map=div(left,'marked');
 img(map,room('plan'),'住宅平面布置图');
 const panelView=div(walker,'walkView');
 const pins=[],roomsBar=div(tour,'options roomList'),links=[];
 rooms.forEach(([id,n,x,y],i)=>{
  const pin=btn(map,'pin',i+1,()=>select(i,true),n+'位置');pin.style.left=x+'%';pin.style.top=y+'%';pin.title=n;pins.push(pin);
  links.push(btn(roomsBar,'',n,()=>select(i)));
 });
 function select(j,fromMap=false){
  [pins,links].forEach(group=>group.forEach((p,i)=>p.setAttribute('aria-pressed',String(i===j))));
  const [id,n,,,caption]=rooms[j];panelView.replaceChildren();
  const options=id==='living'?[['效果图',id],['侧面','living-side'],['电视墙','living-tv'],['立面图','elev-'+id]]:[['效果图',id],['立面图','elev-'+id]];
  const title=div(panelView,'roomName');el(title,'h4','',n);para(title,caption);
  choices(panelView,options.map(a=>a[0]),(p,k)=>{
   const [label,s]=options[k];figure(p,room(s),'',s.startsWith('elev-')?'diagram elevation':'',n+' · '+label,false);
  },0,'compact');
  if(fromMap&&panelView.getBoundingClientRect().top>map.getBoundingClientRect().bottom-4){
   panel.scrollBy({top:panelView.getBoundingClientRect().top-toolbar.offsetHeight-20,behavior:reduced.matches?'instant':'smooth'});
  }
 }
 select(0);
 const blueprint=chapter('施工图','把想法落到图纸上','从原有墙体到家具布置，再分别校对地面铺装和天花布局。各房间的立面图收在上面的漫游里，点开图纸可放大查看尺寸。');
 const drawings=[['structure','墙体结构'],['plan','平面布置'],['floor','地面铺装'],['ceiling','天花布置']];
 gallery(blueprint,drawings.map(([file,n])=>[room(file),n+'图','diagram']),'drawingGrid');
}
function archive(){
 const row=div(inside,'sideHead');
 heading(row,'全部作品');pdfMenu(row);
 const grid=div(inside,'indexGrid');
 works.forEach((w,i)=>{
  const b=btn(grid,'tile',null,()=>goCase(i));const p=div(b,'tilePic');img(p,w.image,w.title,false);
  b.dataset.work=key(i);
  const bottom=div(b,'inline');el(bottom,'h3','',w.title);icon(bottom,'plus');
  showPrizes(b,w,'tilePrizes');
  para(b,w.category);
  if(!w.prizes?.length&&w.note)para(b,w.note,'tileNote');
 })
}
function contactRows(p){
 for(const [type,label,value] of [['mailto','邮箱',data.email],['tel','电话',data.phone]]){
  if(!value)continue;
  const line=div(p,'contactLine');el(line,'span','',label);
  const l=el(line,'a','',value);l.href=type+':'+value;
  const b=btn(line,'copyButton','复制',async()=>{
   try {await navigator.clipboard.writeText(value);b.textContent='已复制'}
   catch {let range=document.createRange();range.selectNodeContents(l);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);let ok=false;try{ok=document.execCommand('copy')}catch{}b.textContent=ok?'已复制':'请手动复制'}
   setTimeout(()=>b.textContent='复制',1800)
  },'复制'+label)
 }
}
function about(contact){
 const a=div(inside,'biography');
 if(data.cover)img(a,data.cover,data.name,false);else a.classList.add('noPortrait');
 const body=div(a,'bioText');div(body,'english',data.latin||'DESIGN PORTFOLIO');
 heading(body,contact?'联系我':data.name);
 para(body,[contact?data.name:data.period,data.role,data.location].filter(Boolean).join('   /   '),'meta');
 if(contact){
  contactRows(body);btn(body,'solid','浏览作品',()=>navigate('works'));return;
 }
 para(body,data.bio,'personal');
 if(data.skills){el(body,'h3','','创作方向');para(body,data.skills)}
 if(data.awards?.length){el(body,'h3','','获奖经历');data.awards.forEach(t=>para(body,t,'award'))}
 el(body,'h3','','作品集 PDF');pdfMenu(body);
 const aRow=div(body,'actions');btn(aRow,'solid','浏览作品',()=>navigate('works'));if(data.email||data.phone)btn(aRow,'capsule','联系我',()=>navigate('contact'));
}

// Inspect original images, including dimensions and construction details.
const stage=$('.zoomStage'),large=$('img',stage);
let slides=[],slide=0,scale=1,pan;
function openZoom(src){
 stopFilm();
 const scenic=src.closest('.villageTour');
 if(scenic){
  slides=$$('.tourStop',scenic);
  slide=slides.findIndex(b=>b.getAttribute('aria-pressed')==='true');
 }else{
  slides=$$('button.photo',inside);slide=slides.indexOf(src);
 }
 zoom.showModal();changeImage(0);
}
function changeImage(step){
 slide=(slide+step+slides.length)%slides.length;
 const selected=$('img',slides[slide]);if(selected.src){large.dataset.file='';large.src=selected.src}
 else{large.removeAttribute('src');setImage(large,selected.dataset.file)}large.alt=selected.alt;
 $('.zoomCap').textContent=selected.alt+'     '+pad(slide+1)+' / '+pad(slides.length);
 $('#prevImage').hidden=$('#nextImage').hidden=slides.length<2;
 scaleImage(1)
}
function scaleImage(n){
 const target=$('img',slides[slide]);
 const maximum=Math.min(8,Math.max(4,Math.ceil((Number(target.getAttribute('width'))||target.naturalWidth)/stage.clientWidth),Math.ceil((Number(target.getAttribute('height'))||target.naturalHeight)/stage.clientHeight)));
 const centerX=(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth;
 const centerY=(stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight;
 scale=Math.min(maximum,Math.max(1,n));
 stage.style.setProperty('--zoom',scale);
 stage.classList.toggle('scaled',scale>1);
 stage.scrollLeft=stage.scrollWidth*centerX-stage.clientWidth/2;stage.scrollTop=stage.scrollHeight*centerY-stage.clientHeight/2;
 $('#smaller').disabled=scale<=1;$('#larger').disabled=scale>=maximum;
}
$('#larger').onclick=()=>scaleImage(scale+1);$('#smaller').onclick=()=>scaleImage(scale-1);
$('#endZoom').onclick=()=>zoom.close();$('#prevImage').onclick=()=>changeImage(-1);$('#nextImage').onclick=()=>changeImage(1);
stage.ondblclick=()=>scaleImage(scale>1?1:2);
stage.onclick=e=>{if(e.target===stage&&scale===1)zoom.close()};
stage.onpointerdown=e=>{
 if(scale===1||e.pointerType!=='mouse')return;
 pan={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop};stage.setPointerCapture(e.pointerId);
};
stage.onpointermove=e=>{if(pan){stage.scrollTo(pan.left+pan.x-e.clientX,pan.top+pan.y-e.clientY)}};
stage.onpointerup=stage.onpointercancel=()=>{pan=null};
zoom.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changeImage(e.key==='ArrowRight'?1:-1)}};
window.addEventListener('hashchange',routePage);
routePage();
})();
