/*!
 * Text to Tile — editor de tiles y tilesets a partir de mapas de texto.
 * Hecho por Cleridor · https://cleridor.cl
 * © 2026 Cleridor. Licencia de código disponible: ver el archivo LICENSE.
 */
'use strict';
const T=window.T||(s=>s);
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chars=s=>Array.from(s);
const MAXD=256, LSKEY='text-to-tile-studio-v1';

const FOREST=[
 {s:'L',hex:'#A3C95B',name:T('Luz musgo')},{s:'M',hex:'#5B8C3E',name:T('Musgo base')},{s:'S',hex:'#2E4F27',name:T('Sombra musgo')},
 {s:'P',hex:'#7A746E',name:T('Losa/Piedra')},{s:'T',hex:'#3A2E28',name:T('Tierra base')},{s:'O',hex:'#1E1816',name:T('Oscuro/Sombra')},{s:'R',hex:'#5A4636',name:T('Raíz')}];
const SAMPLE=`// Cada letra es un color de la paleta y «.» es transparente.
// Cambia letras y pulsa «Pintar en el lienzo» (o Ctrl+Enter).
Fila  0: . . L . . . . L L . . . . L . .
Fila  1: . L M L . . L M M L . . L M L .
Fila  2: L M M M L L M M S M L L M M M L
Fila  3: M M S M M M M S S M M M M S M M
Fila  4: S M S S M S S S T S S M S S S S
Fila  5: T S T S S T S T T T S S T S T T
Fila  6: T T T R T T T T T T T R T T T T
Fila  7: T T T R T P P T T T T R T T O T
Fila  8: T O T T P P P P T T T T T T T T
Fila  9: T T T T T P P T T O T T T P T T
Fila 10: T T R T T T T T T T T T P P P T
Fila 11: T T R T O T T T R T T T T P T T
Fila 12: T T T T T T T T R T O T T T T T
Fila 13: O T T T T O T T T T T T T O T O
Fila 14: O O T O T T O T O T O T O T O O
Fila 15: O O O O O O O O O O O O O O O O`;
const PIECES=[{name:"suelo izquierda",rows:["..L....LL....L..", "..ML..LMML..LML.", ".LMMLLMMSMLLMMML", "OMSMMMMSSMMMMSMM", "OSSSMSSSTSSMSSSS", "OSTSSTSTTTSSTSTT", "OTTRTTTTTTTRTTTT", "OTTRTPPTTTTRTTOT", "OTTTPPPPTTTTTTTT", "OTTTTPPTTOTTTPTT", "OTRTTTTTTTTTPPPT", "OTRTOTTTRTTTTPTT", "OTTTTTTTRTOTTTTT", "OTTTTOTTTTTTTOTO", ".OTOTTOTOTOTOTOO", "..OOOOOOOOOOOOOO"]},{name:"suelo centro",rows:["..L....LL....L..", ".LML..LMML..LML.", "LMMMLLMMSMLLMMML", "MMSMMMMSSMMMMSMM", "SMSSMSSSTSSMSSSS", "TSTSSTSTTTSSTSTT", "TTTRTTTTTTTRTTTT", "TTTRTPPTTTTRTTOT", "TOTTPPPPTTTTTTTT", "TTTTTPPTTOTTTPTT", "TTRTTTTTTTTTPPPT", "TTRTOTTTRTTTTPTT", "TTTTTTTTRTOTTTTT", "OTTTTOTTTTTTTOTO", "OOTOTTOTOTOTOTOO", "OOOOOOOOOOOOOOOO"]},{name:"suelo derecha",rows:["..L....LL....L..", ".LML..LMML..LM..", "LMMMLLMMSMLLMML.", "MMSMMMMSSMMMMSMO", "SMSSMSSSTSSMSSSO", "TSTSSTSTTTSSTSTO", "TTTRTTTTTTTRTTTO", "TTTRTPPTTTTRTTTO", "TOTTPPPPTTTTTTTO", "TTTTTPPTTOTTTPTO", "TTRTTTTTTTTTPPPO", "TTRTOTTTRTTTTPTO", "TTTTTTTTRTOTTTTO", "OTTTTOTTTTTTTOTO", "OOTOTTOTOTOTOTO.", "OOOOOOOOOOOOOO.."]},{name:"pared arriba",rows:["...L..LL...L....", "..LMLLMML.LMLL..", ".LMMMMMSMLMMMML.", "OMSMMSSSMMMSMSMO", "OSSSSSTSSSSSSSSO", "OSTSTTTTSTSTTSTO", "OTTTTTTTTTTTTTRO", "OTTTTTTPPPTTTTRO", "OTRTTTTTPTTTOTTO", "OTRTTOTTTTTTTTTO", "OTTTTTTTTTTPTTTO", "OTTTPTTTTOTPPTTO", "OTTPPPTTTTTTTTTO", "OTTTPTTRTTTTTOTO", "OTOTTTTRTTTTTTTO", "OTTTTTTTTTOTTTTO"]},{name:"pared medio",rows:["OTTTRTTTTTTPTTTO", "OTTTRTTOTTPPPTTO", "OTPTTTTTTTTPTTTO", "OPPPTTTTTRTTTTTO", "OTPTTTOTTRTTOTTO", "OTTTTTTTTTTTTTTO", "OTTOTTTTPTTTTTRO", "OTTTTTTPPPTTTTRO", "OTRTTTTTPTTTOTTO", "OTRTTOTTTTTTTTTO", "OTTTTTTTTTTPTTTO", "OTTTPTTTTOTPPTTO", "OTTPPPTTTTTTTTTO", "OTTTPTTRTTTTTOTO", "OTOTTTTRTTTTTTTO", "OTTTTTTTTTOTTTTO"]},{name:"pared abajo",rows:["OTTTRTTTTTTPTTTO", "OTTTRTTOTTPPPTTO", "OTPTTTTTTTTPTTTO", "OPPPTTTTTRTTTTTO", "OTPTTTOTTRTTOTTO", "OTTTTTTTTTTTTTTO", "OTTOTTTTPTTTTTRO", "OTTTTTTPPPTTTTRO", "OTRTTTTTPTTTOTTO", "OTRTTOTTTTTTTTTO", "OTTTTTTTTTTPTTTO", "OTTTPTTTTOTTTTTO", ".OTPPPTTTTTTTTO.", ".OTTPTTRTTTTTO..", "..OOTTOROTTOO...", "....OO.R.OO....."]}];

const SNOW=[['L','#F4F8FF','Nieve luz'],['M','#CFE0F0','Nieve base'],['S','#8FA9C4','Nieve sombra'],['P','#8A8F99','Piedra fría'],['T','#4B4F5C','Tierra helada'],['O','#22252E','Oscuro'],['R','#6B6F7C','Raíz helada']].map(([s,hex,name])=>({s,hex,name:T(name)}));
const CAVE=[['L','#8FF0E4','Cristal luz'],['M','#3FB5B0','Cristal base'],['S','#1F5D66','Cristal sombra'],['P','#5D5670','Roca violeta'],['T','#2F2840','Tierra de cueva'],['O','#15111F','Abismo'],['R','#433A58','Raíz de cueva']].map(([s,hex,name])=>({s,hex,name:T(name)}));
const S={sync:true,w:16,h:16,frames:[[]],fi:0,fps:6,play:false,onion:false,anims:[],terrains:[],sets:[{name:'Bosque Oscuro',pal:[]}],si:0,active:'M',tool:'pen',zoom:24,showGrid:true,showSym:true,pm:'3x3',seam:false,tiles:[],cols:4,sel:-1,text:'',name:'bosque',scene:{w:12,h:6,cells:[]},nextId:1,sceneGrid:true,mirror:{h:false,v:false},rectFill:false,known:'pico8',mats:null,view:'color',wrap:false};
// Con capas, mientras se pinta S.grid apunta a la capa activa (S._tgt); el cuadro guarda siempre la mezcla.
Object.defineProperty(S,'grid',{get(){return S._tgt||S.frames[S.fi]},set(v){if(S._tgt&&S.lay){S.lay.list[S.lay.ai].cells=v;S._tgt=v}else S.frames[S.fi]=v}});
Object.defineProperty(S,'pal',{get(){return S.sets[S.si].pal},set(v){S.sets[S.si].pal=v}});
let undo=[],redo=[],hover=null;
let sel=null,selDrag=null,clip=null,txtCur=null; // selección del lienzo, portapapeles interno y cursor del texto

/* ---------- utilidades ---------- */
const palMap=(pal=S.pal)=>{const m=new Map();pal.forEach(p=>m.set(p.s,p));return m};
const rgb=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const lum=h=>{const[r,g,b]=rgb(h);return(r*299+g*587+b*114)/1000};
const toRows=(g,w,h)=>{const r=[];for(let y=0;y<h;y++)r.push(g.slice(y*w,y*w+w).join(''));return r};
const rowCells=(row,w)=>{let c=chars(String(row||''));if(c.length>w&&c.includes(' '))c=c.filter(ch=>!/\s/.test(ch));return c};// acepta filas con espacios («A B C»), como las escriben las IA
const fromRows=(rows,w,h)=>{const g=[];for(let y=0;y<h;y++){const c=rowCells(rows[y],w);for(let x=0;x<w;x++)g.push(c[x]??'.')}return g};
function normHex(v){v=String(v).trim().replace(/^#/,'');if(/^[0-9a-f]{3}$/i.test(v))v=v.split('').map(c=>c+c).join('');return /^[0-9a-f]{6}$/i.test(v)?'#'+v.toUpperCase():null}
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('v');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('v'),2600)}

/* ---------- deshacer ---------- */
const snap=()=>JSON.stringify({lay:S.lay?{...S.lay,last:null}:null,cols:S.cols,terrains:S.terrains,text:$('txt').value,w:S.w,h:S.h,frames:S.frames,fi:S.fi,anims:S.anims,sets:S.sets,si:S.si,tiles:S.tiles,scene:S.scene});
// Cada tile necesita un número de identificación único: la escena, las animaciones, los
// terrenos y los sellos lo usan. Si hay repetidos (por ejemplo, tras deshacer), se reparan.
function syncIds(){const seen=new Set();let mx=0;S.tiles.forEach(t=>{if(t.id>mx)mx=t.id});S.tiles.forEach(t=>{if(!t.id||seen.has(t.id))t.id=++mx;seen.add(t.id)});S.nextId=Math.max(S.nextId|0,mx+1)}
function restore(j){const o=JSON.parse(j);S._tgt=null;S.lay=o.lay||null;if(S.lay)S.lay.last=null;if(typeof o.text==='string')$('txt').value=S.text=o.text;S.terrains=o.terrains||[];if(o.cols)S.cols=o.cols;S.w=o.w;S.h=o.h;S.frames=o.frames;S.fi=Math.min(o.fi,o.frames.length-1);S.anims=o.anims;S.sets=o.sets;S.si=Math.min(S.si,o.sets.length-1);S.tiles=o.tiles;syncIds();S.scene=o.scene;if(S.sel>=S.tiles.length)S.sel=S.tiles.length-1;if(S.play&&S.frames.length<2)S.play=false;restartTimer();all()}
function push(pre){undo.push(pre??snap());if(undo.length>200)undo.shift();redo=[]}
function doUndo(){if(!undo.length)return toast('Nada que deshacer');redo.push(snap());restore(undo.pop())}
function doRedo(){if(!redo.length)return toast('Nada que rehacer');undo.push(snap());restore(redo.pop())}

/* ---------- render del tile ---------- */
function tileCanvas(g,w,h,pal){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d'),id=x.createImageData(w,h),m=palMap(pal);
  for(let i=0;i<w*h;i++){const p=m.get(g[i]);if(!p)continue;const[r,gg,b]=rgb(p.hex);id.data.set([r,gg,b,255],i*4)}
  x.putImageData(id,0,0);return c;
}

/* ---------- lienzo ---------- */
const cv=$('cv'),cx=cv.getContext('2d');
const PAD=30;
function maxZoom(){const dpr=window.devicePixelRatio||1;return Math.max(4,Math.min(48,Math.floor((8000/dpr-PAD)/Math.max(S.w,S.h))))}
function draw(){
  const z=S.zoom=Math.min(S.zoom,maxZoom()),dpr=window.devicePixelRatio||1;
  const W=PAD+S.w*z+2,H=PAD+S.h*z+2;
  if(cv.width!==W*dpr||cv.height!==H*dpr){cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px'}
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  const m=palMap(),hz=z/2,G=S.lay?layView():S.frames[S.fi];
  // damero
  cx.fillStyle='#2a2c33';cx.fillRect(PAD,PAD,S.w*z,S.h*z);cx.fillStyle='#363944';
  for(let y=0;y<S.h*2;y++)for(let x=(y%2);x<S.w*2;x+=2)cx.fillRect(PAD+x*hz,PAD+y*hz,hz,hz);
  if(refImg&&S.ref?.show&&!S.ref.top&&refImg.complete){cx.save();cx.globalAlpha=S.ref.op??.4;cx.imageSmoothingEnabled=!S.ref.px;cx.drawImage(refImg,PAD,PAD,S.w*z,S.h*z);cx.restore()}
  // papel cebolla: cuadro anterior en tenue donde el actual está vacío
  if(S.onion&&S.frames.length>1){const pg=S.frames[(S.fi-1+S.frames.length)%S.frames.length];cx.globalAlpha=.35;for(let i=0;i<S.w*S.h;i++){if(G[i]!=='.')continue;const p=m.get(pg[i]);if(!p)continue;cx.fillStyle=S.view==='luz'?grayOf(p.hex):p.hex;cx.fillRect(PAD+(i%S.w)*z,PAD+Math.floor(i/S.w)*z,z,z)}cx.globalAlpha=1}
  // píxeles
  const fs=Math.floor(z*.55);cx.textAlign='center';cx.textBaseline='middle';cx.font=`700 ${fs}px JetBrains Mono, monospace`;
  for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++){
    const s=G[y*S.w+x];if(s==='.')continue;const p=m.get(s),px=PAD+x*z,py=PAD+y*z;
    if(p){cx.fillStyle=S.view==='luz'?grayOf(p.hex):p.hex;cx.fillRect(px,py,z,z);if(S.showSym&&z>=14){cx.fillStyle=lum(p.hex)>140?'#0009':'#fff9';cx.fillText(s,px+z/2,py+z/2+1)}}
    else{cx.fillStyle='#4a0f1f';cx.fillRect(px,py,z,z);cx.strokeStyle='#ff5c7a';cx.lineWidth=1;cx.strokeRect(px+1.5,py+1.5,z-3,z-3);if(z>=10){cx.fillStyle='#ff9fb2';cx.fillText(s,px+z/2,py+z/2+1)}}
  }
  if(refImg&&S.ref?.show&&S.ref.top&&refImg.complete){cx.save();cx.globalAlpha=S.ref.op??.4;cx.imageSmoothingEnabled=!S.ref.px;cx.drawImage(refImg,PAD,PAD,S.w*z,S.h*z);cx.restore()}
  // cuadrícula
  if(S.showGrid&&z>=6){
    cx.lineWidth=1;
    for(let x=0;x<=S.w;x++){cx.strokeStyle=x%8===0?'#ffffff3a':'#ffffff14';cx.beginPath();cx.moveTo(PAD+x*z+.5,PAD);cx.lineTo(PAD+x*z+.5,PAD+S.h*z);cx.stroke()}
    for(let y=0;y<=S.h;y++){cx.strokeStyle=y%8===0?'#ffffff3a':'#ffffff14';cx.beginPath();cx.moveTo(PAD,PAD+y*z+.5);cx.lineTo(PAD+S.w*z,PAD+y*z+.5);cx.stroke()}
  }
  cx.strokeStyle=S.wrap?'#ffd166':'#4cc2ff66';if(S.wrap)cx.setLineDash([6,3]);cx.strokeRect(PAD-.5,PAD-.5,S.w*z+1,S.h*z+1);cx.setLineDash([]);
  // hover
  if(S.mirror.h||S.mirror.v){cx.save();cx.strokeStyle='#ff9f43';cx.lineWidth=2;cx.setLineDash([6,4]);if(S.mirror.h){cx.beginPath();cx.moveTo(PAD+S.w*z/2,PAD-4);cx.lineTo(PAD+S.w*z/2,PAD+S.h*z+4);cx.stroke()}if(S.mirror.v){cx.beginPath();cx.moveTo(PAD-4,PAD+S.h*z/2);cx.lineTo(PAD+S.w*z+4,PAD+S.h*z/2);cx.stroke()}cx.restore()}
  if(S.tool==='paste'&&clip&&hover){const pm=palMap();cx.globalAlpha=.7;for(let y=0;y<clip.h;y++)for(let x=0;x<clip.w;x++){const s=clip.cells[y*clip.w+x],X=hover.x+x,Y=hover.y+y;if(s==='.'||X>=S.w||Y>=S.h)continue;const p=pm.get(s);cx.fillStyle=p?p.hex:'#ff5c7a';cx.fillRect(PAD+X*z,PAD+Y*z,z,z)}cx.globalAlpha=1;cx.save();cx.setLineDash([4,3]);cx.strokeStyle='#4cc2ff';cx.lineWidth=2;cx.strokeRect(PAD+hover.x*z+1,PAD+hover.y*z+1,Math.min(clip.w,S.w-hover.x)*z-2,Math.min(clip.h,S.h-hover.y)*z-2);cx.restore()}
  if(sel){cx.save();cx.setLineDash([5,4]);cx.lineDashOffset=-(performance.now()/80|0)%9;cx.strokeStyle='#fff';cx.lineWidth=2;cx.strokeRect(PAD+sel.x0*z+1,PAD+sel.y0*z+1,(sel.x1-sel.x0+1)*z-2,(sel.y1-sel.y0+1)*z-2);cx.strokeStyle='#000';cx.lineDashOffset+=4.5;cx.strokeRect(PAD+sel.x0*z+1,PAD+sel.y0*z+1,(sel.x1-sel.x0+1)*z-2,(sel.y1-sel.y0+1)*z-2);cx.restore()}
  if(txtCur&&!hover){cx.save();cx.strokeStyle='#ffd166';cx.lineWidth=2;cx.setLineDash([3,2]);cx.strokeRect(PAD+txtCur.x*z+1,PAD+txtCur.y*z+1,z-2,z-2);cx.restore()}
  if(hover){cx.strokeStyle='#fff';cx.lineWidth=2;cx.strokeRect(PAD+hover.x*z+1,PAD+hover.y*z+1,z-2,z-2);cx.lineWidth=1}
  // números
  const step=z>=14?1:z>=8?2:z>=5?4:8;cx.font=`500 ${Math.min(11,Math.max(9,z*.6))}px JetBrains Mono, monospace`;
  cx.textBaseline='middle';
  for(let x=0;x<S.w;x++){if(x%step&&!(hover&&hover.x===x))continue;cx.fillStyle=hover&&hover.x===x?'#4cc2ff':'#8d92a3';cx.textAlign='center';cx.fillText(x,PAD+x*z+z/2,PAD/2)}
  for(let y=0;y<S.h;y++){if(y%step&&!(hover&&hover.y===y))continue;cx.fillStyle=hover&&hover.y===y?'#4cc2ff':'#8d92a3';cx.textAlign='right';cx.fillText(y,PAD-5,PAD+y*z+z/2)}
  $('dimLbl').textContent=`${S.w} × ${S.h}`;$('zoom').value=S.zoom;$('zoom').max=maxZoom();
}
function cellAt(e){const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left-PAD)/S.zoom),y=Math.floor((e.clientY-r.top-PAD)/S.zoom);return x>=0&&y>=0&&x<S.w&&y<S.h?{x,y}:null}
function status(){
  hlText();
  if(!hover){$('status').textContent='Pasa el ratón sobre el lienzo para ver la posición.';return}
  const s=S.frames[S.fi][hover.y*S.w+hover.x],p=palMap().get(s);
  $('status').textContent=`Columna ${hover.x}, Fila ${hover.y} · «${s}» ${s==='.'?'Transparente':p?(p.name||p.hex):'(no está en la paleta)'}`;
}

/* ---------- pintar ---------- */
let painting=null;
function rawPx(x,y,s){if(S.wrap){x=((x%S.w)+S.w)%S.w;y=((y%S.h)+S.h)%S.h}if(x<0||y<0||x>=S.w||y>=S.h)return;S.grid[y*S.w+x]=s}
// pinta un píxel y sus reflejos si el espejo está activo
function setPx(x,y,s){rawPx(x,y,s);const mx=S.w-1-x,my=S.h-1-y;if(S.mirror.h)rawPx(mx,y,s);if(S.mirror.v)rawPx(x,my,s);if(S.mirror.h&&S.mirror.v)rawPx(mx,my,s)}
// tramado: solo los píxeles de un tablero de ajedrez, para mezclar dos colores
function ditherAt(x,y){if(((x%2)+(y%2)+4)%2===((S.ditherPh|0)%2))setPx(x,y,painting?.sym||S.active)}
function linePts(a,b,fn){let x0=a.x,y0=a.y;const dx=Math.abs(b.x-x0),dy=-Math.abs(b.y-y0),sx=x0<b.x?1:-1,sy=y0<b.y?1:-1;let er=dx+dy;for(;;){fn(x0,y0);if(x0===b.x&&y0===b.y)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}}
function line(a,b,s){linePts(a,b,(x,y)=>setPx(x,y,s))}
// elipse dentro del rectángulo de a a b: los píxeles cuyo centro cae dentro; el borde son los que tocan el exterior
function ellipse(a,b,s,fill){
  const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y),rx=(x1-x0+1)/2,ry=(y1-y0+1)/2,cxe=x0+rx,cye=y0+ry;
  const inE=(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&((x+.5-cxe)/rx)**2+((y+.5-cye)/ry)**2<=1.0001;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!inE(x,y))continue;if(fill||!inE(x+1,y)||!inE(x-1,y)||!inE(x,y+1)||!inE(x,y-1))setPx(x,y,s)}
}
function rect(a,b,s,fill){const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(fill||x===x0||x===x1||y===y0||y===y1)setPx(x,y,s)}
function flood1(x,y,s){const t=S.grid[y*S.w+x];if(t===s)return;const st=[[x,y]];while(st.length){let[a,b]=st.pop();if(S.wrap){a=(a+S.w)%S.w;b=(b+S.h)%S.h}if(a<0||b<0||a>=S.w||b>=S.h)continue;const i=b*S.w+a;if(S.grid[i]!==t)continue;S.grid[i]=s;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}}
function flood(x,y,s){const mx=S.w-1-x,my=S.h-1-y;flood1(x,y,s);if(S.mirror.h)flood1(mx,y,s);if(S.mirror.v)flood1(x,my,s);if(S.mirror.h&&S.mirror.v)flood1(mx,my,s)}
function cellRaw(e){const r=cv.getBoundingClientRect();return{x:Math.floor((e.clientX-r.left-PAD)/S.zoom),y:Math.floor((e.clientY-r.top-PAD)/S.zoom)}}
function cellClamp(e){if(S.wrap)return cellRaw(e);const r=cv.getBoundingClientRect();return{x:Math.max(0,Math.min(S.w-1,Math.floor((e.clientX-r.left-PAD)/S.zoom))),y:Math.max(0,Math.min(S.h-1,Math.floor((e.clientY-r.top-PAD)/S.zoom)))}}
cv.addEventListener('contextmenu',e=>e.preventDefault());
// --- selección, copiar y pegar dentro del lienzo
const normSel=(a,b)=>({x0:Math.min(a.x,b.x),y0:Math.min(a.y,b.y),x1:Math.max(a.x,b.x),y1:Math.max(a.y,b.y)});
function selBar(){const b=$('selBar');if(!b)return;if($('bBrushSel'))$('bBrushSel').disabled=!sel;b.hidden=!(S.tool==='sel'||S.tool==='paste');$('bSelCopy').disabled=$('bSelCut').disabled=$('bSelDel').disabled=!sel;$('bSelPaste').disabled=!clip;$('bSelPaste').classList.toggle('on',S.tool==='paste');
  $('selInfo').textContent=S.tool==='paste'?T('Haz clic donde va la esquina de arriba a la izquierda · Esc para terminar'):sel?T('Selección de ⟨⟩×⟨⟩').replace('⟨⟩',sel.x1-sel.x0+1).replace('⟨⟩',sel.y1-sel.y0+1):T('Arrastra sobre el lienzo para seleccionar')}
function selCopy(cut){
  if(!sel)return;const w=sel.x1-sel.x0+1,h=sel.y1-sel.y0+1,cells=[],src=S.lay?S.lay.list[S.lay.ai].cells:S.grid;for(let y=sel.y0;y<=sel.y1;y++)for(let x=sel.x0;x<=sel.x1;x++)cells.push(src[y*S.w+x]);
  clip={w,h,cells};try{navigator.clipboard?.writeText?.(toRows(cells,w,h).map(r=>chars(r).join(' ')).join('\n')).catch(()=>{})}catch(e){}
  if(cut){push();layerBegin();for(let y=sel.y0;y<=sel.y1;y++)for(let x=sel.x0;x<=sel.x1;x++)S.grid[y*S.w+x]='.';changed();layerEnd()}
  toast((cut?T('Recortado: ⟨⟩×⟨⟩'):T('Copiado: ⟨⟩×⟨⟩')).replace('⟨⟩',w).replace('⟨⟩',h)+' · '+T('Ctrl+V para pegar'));selBar();
}
function selDelete(){if(!sel)return;push();layerBegin();for(let y=sel.y0;y<=sel.y1;y++)for(let x=sel.x0;x<=sel.x1;x++)S.grid[y*S.w+x]='.';changed();layerEnd()}
function startPaste(){if(!clip)return toast(T('Primero copia una zona con la herramienta Seleccionar'));setTool('paste');sel=null;selBar();draw()}
function pasteAt(c){push();for(let y=0;y<clip.h;y++)for(let x=0;x<clip.w;x++){const s=clip.cells[y*clip.w+x];if(s!=='.')rawPx(c.x+x,c.y+y,s)}changed();sel=normSel(c,{x:Math.min(S.w-1,c.x+clip.w-1),y:Math.min(S.h-1,c.y+clip.h-1)});}
// --- tablet: con dos dedos se hace zoom (pellizco) y se desplaza; el trazo del primer dedo se cancela
const touches=new Map();let pinch=null;
cv.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'){touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(touches.size===2){if(painting){S.grid=painting.before||S.grid;painting=null;undo.pop();changed(true);layerEnd()}selDrag=null;const[a,b]=[...touches.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:S.zoom,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};e.preventDefault();return}
    if(touches.size>2)return}
  const c=cellAt(e);if(!c)return;e.preventDefault();
  if(S.tool==='sel'&&e.button!==2){selDrag=c;sel=normSel(c,c);cv.setPointerCapture(e.pointerId);selBar();draw();return}
  if(S.tool==='paste'&&e.button!==2){layerBegin();pasteAt(c);layerEnd();return}
  const erase=e.button===2||S.tool==='eraser',sym=erase?'.':S.active;
  if(S.tool==='pick'&&e.button!==2){setActive(S.grid[c.y*S.w+c.x]);setTool(S.active==='.'?'eraser':'pen');return}
  if(S.tool==='fill'&&e.button!==2){push();layerBegin();flood(c.x,c.y,S.active);changed();layerEnd();return}
  push();cv.setPointerCapture(e.pointerId);layerBegin();
  if(S.tool==='line'||S.tool==='rect'||S.tool==='ellipse'){painting={shape:S.tool,start:c,base:[...S.grid],sym};setPx(c.x,c.y,sym);changed(true);return}
  if(S.tool==='stamp'&&e.button!==2){stampAt(c);changed();layerEnd();return}
  if(S.tool==='dither'&&e.button!==2){painting={dither:true,last:c,sym:S.active,before:[...S.grid]};ditherAt(c.x,c.y);changed(true);return}
  if((S.tool==='lighten'||S.tool==='darken')&&e.button!==2){painting={shade:S.tool==='lighten'?-1:1,done:new Set(),last:c,before:[...S.grid]};shadeAt(c.x,c.y);changed(true);return}
  painting={last:c,sym,before:[...S.grid]};setPx(c.x,c.y,sym);changed(true);
});
cv.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'&&touches.has(e.pointerId)){touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&touches.size===2){const[a,b]=[...touches.values()],d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,w=$('wrap');setZoom(Math.round(pinch.z*d/Math.max(1,pinch.d)));w.scrollLeft-=mx-pinch.mx;w.scrollTop-=my-pinch.my;pinch.mx=mx;pinch.my=my;return}}
  const c=cellAt(e);
  if(selDrag){const p=cellClamp(e);sel=normSel(selDrag,p);selBar();draw();return}
  if(painting?.shape){const p=cellClamp(e);S.grid=[...painting.base];if(painting.shape==='line')line(painting.start,p,painting.sym);else if(painting.shape==='ellipse')ellipse(painting.start,p,painting.sym,S.rectFill);else rect(painting.start,p,painting.sym,S.rectFill);painting.end=p;changed(true)}
  else if(painting){const q=S.wrap?cellRaw(e):c;if(q){if(painting.shade)linePts(painting.last,q,shadeAt);else if(painting.dither)linePts(painting.last,q,ditherAt);else line(painting.last,q,painting.sym);painting.last=q;changed(true)}}
  if((c?.x)!==(hover?.x)||(c?.y)!==(hover?.y)){hover=c;draw();status()}
});
const endPaint=e=>{if(e&&e.pointerType==='touch'){touches.delete(e.pointerId);if(touches.size<2)pinch=null}if(selDrag){selDrag=null;selBar();return}if(painting){painting=null;changed();layerEnd()}};
cv.addEventListener('pointerup',endPaint);cv.addEventListener('pointercancel',endPaint);
cv.addEventListener('pointerleave',()=>{if(!painting){hover=null;draw();status()}});
cv.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();setZoom(S.zoom+(e.deltaY<0?2:-2))},{passive:false});

/* ---------- cambios y guardado ---------- */
let saveT,liveT;
function changed(light){
  layerSync();const tg=S._tgt;S._tgt=null;
  draw();status();
  syncText();
  clearTimeout(liveT);liveT=setTimeout(()=>{const t2=S._tgt;S._tgt=null;preview();unknown();renderPalCounts();colorCount();if(!light){renderScene();renderFrames()}S._tgt=t2},light?60:0);
  persist();S._tgt=tg;
}
function persist(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(LSKEY,JSON.stringify(serialize()))}catch(e){}},400);if(typeof pjDirty==='function')pjDirty()}

/* ---------- paleta ---------- */
function renderPal(){
  const counts=countSyms();
  $('pal').innerHTML=`<div class="pi tr ${S.active==='.'?'on':''}" data-s="."><span class="sw checker"></span><b>.</b><span class="t">Transparente / Vacío</span><span class="n2 muted">Reservado · ${counts.get('.')||0} px</span></div>`+
  S.pal.map((p,i)=>`<div class="pi ${p.s===S.active?'on':''}" data-i="${i}">
   <input type="color" value="${p.hex.toLowerCase()}" data-k="c" aria-label="Color de ${esc(p.s)}">
   <input type="text" class="sy" value="${esc(p.s)}" maxlength="2" data-k="s" aria-label="Símbolo">
   <input type="text" class="hx" value="${p.hex}" data-k="h" aria-label="Código hex">
   <button class="dl" data-k="d" title="Eliminar color" aria-label="Eliminar ${esc(p.s)}">×</button>
   <div style="grid-area:n;display:flex;gap:6px;align-items:center"><input type="text" class="nm" style="flex:1" value="${esc(p.name||'')}" placeholder="Nombre (opcional)" data-k="n" aria-label="Nombre"><span class="ct" data-ct="${esc(p.s)}">${counts.get(p.s)||0} px</span></div>
  </div>`).join('');
  renderMats();
}
function countSyms(){const m=new Map();for(const s of S.grid)m.set(s,(m.get(s)||0)+1);return m}
function renderPalCounts(){const c=countSyms();document.querySelectorAll('#pal [data-ct]').forEach(e=>e.textContent=(c.get(e.dataset.ct)||0)+' px');const t=document.querySelector('#pal .n2');if(t)t.textContent=`Reservado · ${c.get('.')||0} px`}
function setActive(s){S.active=s;if(typeof renderMats==='function')renderMats();const ks=$('knownSym');if(ks)ks.textContent=s;document.querySelectorAll('#pal .pi').forEach(e=>e.classList.toggle('on',(e.dataset.s??S.pal[e.dataset.i]?.s)===s));persist()}
function setTool(t){if(S.tool==='sel'&&t!=='sel'&&t!=='paste'&&t!=='stamp')sel=null;S.tool=t;const bb=$('brushBar');if(bb){bb.hidden=t!=='stamp';if(t==='stamp'&&typeof renderBrushes==='function')renderBrushes()}document.querySelectorAll('#tools button[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t||(t==='paste'&&b.dataset.t==='sel')));if(typeof selBar==='function'){selBar();if(typeof draw==='function'&&S.frames[0])draw()}}
// Cambia el texto de un botón con ícono (data-ic) sin perder el ícono.
function setLabel(el,txt,ic){if(ic)el.dataset.ic=ic;el.textContent=txt;if(window.paintIcons)paintIcons(el.parentElement)}
function syncToggles(){$('bWrap').classList.toggle('on',!!S.wrap);$('vColor').classList.toggle('on',S.view!=='luz');$('vLuz').classList.toggle('on',S.view==='luz');$('lvBox').hidden=S.view!=='luz';$('bMirH').classList.toggle('on',S.mirror.h);$('bMirV').classList.toggle('on',S.mirror.v);$('bRectFill').classList.toggle('on',S.rectFill);setLabel($('bRectFill'),'Relleno: '+(S.rectFill?'sí':'no'))}
$('bMirH').onclick=()=>{S.mirror.h=!S.mirror.h;syncToggles();draw();persist()};
$('bMirV').onclick=()=>{S.mirror.v=!S.mirror.v;syncToggles();draw();persist()};
$('bRectFill').onclick=()=>{S.rectFill=!S.rectFill;if(S.tool!=='ellipse')setTool('rect');syncToggles();persist()};
$('bWrap').onclick=()=>{S.wrap=!S.wrap;syncToggles();draw();persist();toast(S.wrap?T('Continuo en los bordes: lo que sale por un lado entra por el otro'):T('Continuo en los bordes: apagado'))};
function setView(v){S.view=v;syncToggles();renderMats();draw();persist()}
$('vColor').onclick=()=>setView('color');$('vLuz').onclick=()=>setView('luz');
let palPre=null;
$('pal').addEventListener('pointerdown',e=>{const r=e.target.closest('.pi');if(!r||e.target.closest('[data-k=d]'))return;const s=r.dataset.s??S.pal[r.dataset.i].s;setActive(s);if(S.tool==='eraser'&&s!=='.')setTool('pen');if(s==='.')setTool('eraser')});
$('pal').addEventListener('focusin',e=>{if(e.target.dataset.k)palPre=snap()});
$('pal').addEventListener('input',e=>{
  const k=e.target.dataset.k,r=e.target.closest('.pi');if(!k||!r)return;const p=S.pal[r.dataset.i];
  if(k==='c'){p.hex=e.target.value.toUpperCase();r.querySelector('.hx').value=p.hex;changed(true)}
  if(k==='n'){p.name=e.target.value;persist()}
  if(k==='h'){const h=normHex(e.target.value);if(h){p.hex=h;r.querySelector('[data-k=c]').value=h.toLowerCase();changed(true)}}
});
$('pal').addEventListener('change',e=>{
  const k=e.target.dataset.k,r=e.target.closest('.pi');if(!k||!r)return;const i=+r.dataset.i,p=S.pal[i];
  if(k==='h'){const h=normHex(e.target.value);if(!h){toast('Código hex no válido: usa #RRGGBB');e.target.value=p.hex;return}e.target.value=h}
  if(k==='s'){
    const v=chars(e.target.value.trim()),ns=v.length===1?v[0]:null;
    if(!ns){toast('El símbolo debe ser un solo carácter');e.target.value=p.s;return}
    if(ns==='.'){toast('«.» está reservado para transparente');e.target.value=p.s;return}
    if(S.pal.some((q,j)=>j!==i&&q.s===ns)){toast(`«${ns}» ya está en uso`);e.target.value=p.s;return}
    if(ns===p.s)return;
    if(S.sets.some(st=>st!==S.sets[S.si]&&st.pal.some(q=>q.s===ns))){toast(`«${ns}» ya existe en otra paleta`);e.target.value=p.s;return}
    const old=p.s;S.grid=S.grid.map(s=>s===old?ns:s);S.tiles.forEach(t=>t.grid=t.grid.map(s=>s===old?ns:s));S.sets.forEach(st=>st.pal.forEach(q=>{if(q.s===old)q.s=ns}));if(S.active===old)S.active=ns;
    toast(`Símbolo «${old}» → «${ns}» (también en el lienzo y la bandeja)`);renderPal();
  }
  if(palPre&&palPre!==snap())push(palPre);palPre=snap();all(false);
});
$('pal').addEventListener('click',e=>{
  if(e.target.dataset.k!=='d')return;const i=+e.target.closest('.pi').dataset.i,p=S.pal[i];
  push();const n=S.grid.filter(s=>s===p.s).length;
  S.grid=S.grid.map(s=>s===p.s?'.':s);S.sets.forEach(st=>st.pal=st.pal.filter(q=>q.s!==p.s));if(S.active===p.s)S.active=S.pal[0]?.s??'.';
  toast(n?`«${p.s}» eliminado de todas las paletas; ${n} píxeles quedaron transparentes. Ctrl+Z para deshacer.`:`«${p.s}» eliminado de todas las paletas.`);all();
});
/* conjuntos de paletas */
function renderSets(){
  $('selSet').innerHTML=S.sets.map((st,i)=>`<option value="${i}" ${i===S.si?'selected':''}>${esc(st.name||'Paleta '+(i+1))}</option>`).join('');
  $('inSetName').value=S.sets[S.si].name;$('bSetDel').disabled=S.sets.length<2;
  $('bSetPrev').disabled=$('bSetNext').disabled=S.sets.length<2;
}
function useSet(i){S.si=(i+S.sets.length)%S.sets.length;if(!S.pal.some(p=>p.s===S.active)&&S.active!=='.')S.active=S.pal[0]?.s??'.';all();toast('Paleta: '+S.sets[S.si].name)}
$('selSet').onchange=e=>useSet(+e.target.value);
$('bSetPrev').onclick=()=>useSet(S.si-1);$('bSetNext').onclick=()=>useSet(S.si+1);
$('inSetName').onchange=e=>{push();S.sets[S.si].name=e.target.value.trim()||'Paleta '+(S.si+1);renderSets();persist()};
$('bSetDup').onclick=()=>{push();const src=S.sets[S.si];S.sets.splice(S.si+1,0,{name:src.name+' '+T('(copia)'),pal:src.pal.map(p=>({...p}))});S.si++;all();$('inSetName').focus();$('inSetName').select();toast('Paleta duplicada: cambia sus colores sin tocar el dibujo')};
$('bSetDel').onclick=()=>{if(S.sets.length<2)return;push();const n=S.sets[S.si].name;S.sets.splice(S.si,1);S.si=Math.min(S.si,S.sets.length-1);all();toast(`Paleta «${n}» eliminada. Ctrl+Z para deshacer.`)};
$('bVariants').onclick=()=>{push();let added=0;[[T('Nieve'),SNOW],[T('Cueva de cristal'),CAVE]].forEach(([name,cols])=>{if(S.sets.some(st=>st.name===name))return;const pal=S.pal.map(p=>({...(cols.find(c=>c.s===p.s)||p)}));cols.forEach(c=>{if(!pal.some(p=>p.s===c.s))pal.push({...c})});S.sets.push({name,pal});added++});syncSyms();all();toast(added?'Añadidas: Nieve y Cueva de cristal (pensadas para las letras de Bosque Oscuro)':'Esas paletas ya estaban')};
/* cada símbolo existe en todas las paletas */
function syncSyms(){const all=new Map();S.sets.forEach(st=>st.pal.forEach(p=>{if(!all.has(p.s))all.set(p.s,p)}));S.sets.forEach(st=>all.forEach((p,s)=>{if(!st.pal.some(q=>q.s===s))st.pal.push({...p})}))}
const POOL='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@*+=%&$';
function freeSym(){for(const c of POOL)if(!S.sets.some(st=>st.pal.some(p=>p.s===c)))return c;return null}
function hueHex(n){const h=(n*137.5)%360,s=.55,l=.55,k=x=>(x+h/30)%12,a=s*Math.min(l,1-l),f=x=>Math.round(255*(l-a*Math.max(-1,Math.min(k(x)-3,9-k(x),1))));return'#'+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()}
function addColor(sym,hex,name=''){push();S.pal.push({s:sym,hex:hex||hueHex(S.pal.length+3),name});syncSyms();S.active=sym;if(S.tool==='eraser')setTool('pen');all()}
$('bAdd').onclick=()=>{const s=freeSym();if(!s)return toast('No quedan símbolos libres');addColor(s);const last=document.querySelector('#pal .pi:last-child .nm');last?.focus();$('pal').scrollTop=1e6};
$('bForest').onclick=()=>{push();FOREST.forEach(f=>{const q=S.pal.find(p=>p.s===f.s);if(q)Object.assign(q,f);else S.pal.push({...f})});syncSyms();S.active='M';all();toast('Paleta «Bosque Oscuro» cargada')};

/* ---------- paletas conocidas (colores de lospec.com) ---------- */
const KNOWN={
 pico8:{name:'PICO-8',c:'000000 1D2B53 7E2553 008751 AB5236 5F574F C2C3C7 FFF1E8 FF004D FFA300 FFEC27 00E436 29ADFF 83769C FF77A8 FFCCAA'},
 sweetie16:{name:'Sweetie 16',c:'1a1c2c 5d275d b13e53 ef7d57 ffcd75 a7f070 38b764 257179 29366f 3b5dc9 41a6f6 73eff7 f4f4f4 94b0c2 566c86 333c57'},
 endesga32:{name:'Endesga 32',c:'be4a2f d77643 ead4aa e4a672 b86f50 733e39 3e2731 a22633 e43b44 f77622 feae34 fee761 63c74d 3e8948 265c42 193c3e 124e89 0099db 2ce8f5 ffffff c0cbdc 8b9bb4 5a6988 3a4466 262b44 181425 ff0044 68386c b55088 f6757a e8b796 c28569'}};
const knownCols=()=>KNOWN[S.known].c.split(' ').map(h=>'#'+h.toUpperCase());
function renderKnown(){
  $('selKnown').innerHTML=Object.entries(KNOWN).map(([k,v])=>`<option value="${k}" ${k===S.known?'selected':''}>${v.name} · ${v.c.split(' ').length} colores</option>`).join('');
  $('known').innerHTML=knownCols().map(h=>`<button data-h="${h}" style="background:${h}" title="${h}" aria-label="${h}"></button>`).join('');
  $('knownSym').textContent=S.active;
}
$('selKnown').onchange=e=>{S.known=e.target.value;renderKnown();persist()};
$('known').onclick=e=>{const h=e.target.dataset.h;if(!h)return;
  if(e.shiftKey){const s=freeSym();if(!s)return toast('No quedan símbolos libres');addColor(s,h);return}
  const p=S.pal.find(q=>q.s===S.active);if(!p)return toast('Elige primero un color (no el transparente) en la paleta');
  push();p.hex=h;all();toast(`«${p.s}» ahora es ${h}`)};
const dist=(a,b)=>{const[r1,g1,b1]=rgb(a),[r2,g2,b2]=rgb(b),rm=(r1+r2)/2;return(2+rm/256)*(r1-r2)**2+4*(g1-g2)**2+(2+(255-rm)/256)*(b1-b2)**2};
$('bKnownFit').onclick=()=>{const cols=knownCols(),src=S.sets[S.si];push();
  S.sets.splice(S.si+1,0,{name:`${src.name} (${KNOWN[S.known].name})`,pal:src.pal.map(p=>({...p,hex:cols.reduce((b,c)=>dist(p.hex,c)<dist(p.hex,b)?c:b,cols[0])}))});
  S.si++;all();toast('Paleta adaptada creada. Cambia entre ambas con [ y ] para compararlas.')};
$('bKnownAdd').onclick=()=>{const cols=knownCols().filter(h=>!S.pal.some(p=>p.hex===h));if(!cols.length)return toast('Ya tienes todos esos colores');push();let n=0;for(const h of cols){const s=freeSym();if(!s)break;S.pal.push({s,hex:h,name:KNOWN[S.known].name});syncSyms();n++}all();toast(`${n} colores añadidos como símbolos nuevos`)};

/* ---------- símbolos desconocidos ---------- */
function unknown(){
  const m=palMap(),u=new Map();for(const s of S.grid)if(s!=='.'&&!m.has(s))u.set(s,(u.get(s)||0)+1);
  const box=$('unk');if(!u.size){box.style.display='none';return}
  box.style.display='block';
  $('unkP').textContent=`Hay ${u.size===1?'un símbolo':u.size+' símbolos'} que no está${u.size===1?'':'n'} en la paleta (marcados en rojo; se exportan como transparentes):`;
  $('unkB').innerHTML=[...u].map(([s,n])=>`<button data-add="${esc(s)}">+ Añadir «${esc(s)}» (${n} px)</button><button data-clr="${esc(s)}" class="muted">«${esc(s)}» → transparente</button>`).join('')+(u.size>1?'<button data-alla="1" class="pri">Añadir todos</button>':'');
}
$('unkB').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.add!=null)addColor(b.dataset.add);
  else if(b.dataset.clr!=null){push();S.grid=S.grid.map(s=>s===b.dataset.clr?'.':s);all()}
  else if(b.dataset.alla){push();const m=palMap();new Set(S.grid).forEach(s=>{if(s!=='.'&&!m.has(s))S.pal.push({s,hex:hueHex(S.pal.length+3),name:''})});syncSyms();all()}
});

/* ---------- texto ---------- */
function parseText(txt){
  const rows=[];let skipped=0;
  for(let line of txt.split(/\r?\n/)){
    if(!line.trim()||/^\s*(\/\/|```)/.test(line)){continue}
    const tk=line.trim().split(/\s+/);
    if(tk.length>2&&tk.every((t,i)=>t===String(i))){skipped++;continue} // cabecera de columnas
    let s=line.replace(/^\s*(?:(?:fila|filas|row|línea|linea|line|f|r)\s*)?#?\s*\d+\s*[:|]\s*/i,'');
    const q=s.match(/^\s*["'`](.*?)["'`]\s*,?\s*$/);if(q)s=q[1];
    s=s.replace(/\s+/g,'');
    if(!s){skipped++;continue}
    rows.push(chars(s));
  }
  const w=Math.max(0,...rows.map(r=>r.length));
  return{rows,w,h:rows.length,uneven:rows.some(r=>r.length!==w),skipped};
}
function applyText(live){
  const r=parseText($('txt').value),msg=$('parseMsg');
  if(live&&r.h&&r.w===S.w&&r.h===S.h&&!r.uneven&&r.rows.every((row,y)=>row.every((c,x)=>S.grid[y*S.w+x]===c)))return;
  if(!r.h){msg.innerHTML='<span class="w">No encontré filas con símbolos. Pega un mapa como «Fila 0: . . L L».</span>';return}
  if(r.w>MAXD||r.h>MAXD){msg.innerHTML=`<span class="w">El mapa mide ${r.w}×${r.h}; el máximo es ${MAXD}×${MAXD}.</span>`;return}
  if(!live)push();else{if(!burst){push();burst=true}clearTimeout(burstT);burstT=setTimeout(()=>burst=false,1500)}
  const fit=$('ckFit').checked;let note='';
  if(fit)setSize(r.w,r.h)
  else if(r.w!==S.w||r.h!==S.h)note=` El texto mide ${r.w}×${r.h} y el tile ${S.w}×${S.h}: se recortó o completó con «.».`;
  S.grid=[];for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++)S.grid.push(r.rows[y]?.[x]??'.');
  const m=palMap(),unk=new Set(S.grid.filter(s=>s!=='.'&&!m.has(s)));
  msg.innerHTML=`<span class="g">Pintado: ${r.w} columnas × ${r.h} filas.</span>`+(r.uneven?' <span class="w">Algunas filas eran más cortas y se completaron con «.».</span>':'')+(note?` <span class="w">${esc(note)}</span>`:'')+(unk.size?` <span class="w">Símbolos sin color: ${esc([...unk].join(' '))} (revisa el aviso bajo el lienzo).</span>`:'');
  all();
}
function sampleText(){return SAMPLE.split('\n').map(l=>l.startsWith('//')?T(l):l.replace(/^Fila/,T('Fila'))).join('\n')}
function genText(){
  const pre=$('ckPre').checked,sp=$('ckSp').checked,n=String(S.h-1).length;
  return toRows(S.grid,S.w,S.h).map((row,i)=>(pre?`${T('Fila')} ${String(i).padStart(n,' ')}: `:'')+chars(row).join(sp?' ':'')).join('\n');
}
$('bParse').onclick=applyText;
$('bSelCopy').onclick=()=>selCopy(false);$('bSelCut').onclick=()=>selCopy(true);$('bSelPaste').onclick=()=>S.tool==='paste'?setTool('sel'):startPaste();$('bSelDel').onclick=selDelete;
$('txt').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();applyText()}});
$('txt').addEventListener('input',()=>{S.text=$('txt').value;persist();lastTyped=Date.now();if(!S.sync)return;clearTimeout(typeT);typeT=setTimeout(()=>applyText(true),450)});
// --- texto y lienzo enlazados: la letra bajo el ratón se resalta en el texto, y el cursor del texto marca su píxel
// Para cada fila del mapa: en qué línea del texto está y en qué posición va cada letra.
function textRows(v){
  const rows=[];v.split('\n').forEach((line,li)=>{
    if(!line.trim()||/^\s*(\/\/|```)/.test(line))return;
    const tk=line.trim().split(/\s+/);if(tk.length>2&&tk.every((x,i)=>x===String(i)))return;
    const m=line.match(/^\s*(?:(?:fila|filas|row|línea|linea|line|f|r)\s*)?#?\s*\d+\s*[:|]\s*/i);let i=m?m[0].length:0;const pos=[];
    for(const ch of line.slice(i)){if(!/[\s"'`,]/.test(ch))pos.push(i);i+=ch.length}
    if(pos.length)rows.push({li,pos});
  });return rows;
}
const escH=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function hlText(){
  const ta=$('txt'),hl=$('txtHl');if(!ta||!hl)return;
  const r=hover&&textRows(ta.value)[hover.y],p=r&&r.pos[hover.x];
  if(p==null){if(hl.innerHTML)hl.innerHTML='';return}
  const lines=ta.value.split('\n'),L=lines[r.li],ch=String.fromCodePoint(L.codePointAt(p)),end=p+ch.length;
  hl.innerHTML=escH(lines.slice(0,r.li).join('\n'))+(r.li?'\n':'')+'<span class="row">'+escH(L.slice(0,p))+'<mark>'+escH(ch)+'</mark>'+escH(L.slice(end))+'</span>';
  hl.style.width=ta.offsetWidth+'px';hl.style.height=ta.offsetHeight+'px';hl.scrollTop=ta.scrollTop;hl.scrollLeft=ta.scrollLeft;
}
function caretCell(){
  const ta=$('txt'),off=ta.selectionStart,before=ta.value.slice(0,off),li=before.split('\n').length-1,col=off-before.lastIndexOf('\n')-1;
  const rows=textRows(ta.value),y=rows.findIndex(r=>r.li===li);if(y<0||y>=S.h)return null;
  const pos=rows[y].pos;let x=-1;for(let i=0;i<pos.length;i++){if(pos[i]<=col)x=i;else break}if(x<0)x=0;
  if(col>0&&!pos.includes(col)&&pos.includes(col-1))x=pos.indexOf(col-1); // justo después de la letra
  return x<S.w?{x,y}:null;
}
['click','keyup','select','focus'].forEach(ev=>$('txt').addEventListener(ev,()=>{const c=caretCell();if((c?.x)!==(txtCur?.x)||(c?.y)!==(txtCur?.y)){txtCur=c;draw()}}));
$('txt').addEventListener('blur',()=>{if(txtCur){txtCur=null;draw()}});
$('txt').addEventListener('scroll',()=>{const hl=$('txtHl');hl.scrollTop=$('txt').scrollTop;hl.scrollLeft=$('txt').scrollLeft});
// sincronización lienzo -> texto (conserva los comentarios // de arriba)
let lastTyped=0,typeT,burst=false,burstT,syncT;
function syncText(){
  if(!S.sync)return;clearTimeout(syncT);
  syncT=setTimeout(()=>{
    const ta=$('txt');if(document.activeElement===ta&&Date.now()-lastTyped<1500)return;
    const head=[];for(const l of ta.value.split('\n')){if(/^\s*\/\//.test(l))head.push(l);else break}
    const nt=[...head,genText()].join('\n');
    if(ta.value!==nt){const st=ta.scrollTop;ta.value=S.text=nt;ta.scrollTop=st;persist()}
  },120);
}
$('ckSync').onchange=e=>{S.sync=e.target.checked;persist();if(S.sync){toast('En vivo: el texto y el lienzo se actualizan solos');syncText()}};
['ckPre','ckSp'].forEach(id=>$(id).addEventListener('change',()=>{if(S.sync){lastTyped=0;syncText()}}));
$('bGen').onclick=()=>{$('txt').value=S.text=genText();$('parseMsg').innerHTML='<span class="g">Texto actualizado desde el lienzo.</span>';persist()};
$('bSample').onclick=()=>{$('txt').value=S.text=sampleText();const m=palMap();if(!FOREST.every(f=>m.has(f.s)))$('bForest').click();applyText()};
async function copy(t,what){try{await navigator.clipboard.writeText(t);toast(what+' copiado al portapapeles')}catch(e){toast('No se pudo copiar; selecciónalo y copia con Ctrl+C')}}
$('bCopyTxt').onclick=()=>copy($('txt').value||genText(),'Texto');

/* ---------- buscar y reemplazar símbolos ---------- */
const one=v=>{const c=chars(v.trim());return c.length===1?c[0]:null};
const PREFIX=/^(\s*(?:(?:fila|filas|row|línea|linea|line|f|r)\s*)?#?\s*\d+\s*[:|]\s*)/i;
function repMap(a,b,x){return s=>s===a?b:(x&&s===b?a:s)}
function repInfo(){
  const a=one($('repFrom').value),b=one($('repTo').value),i=$('repInfo');
  if(!a){i.textContent='Escribe el símbolo a buscar («.» es transparente).';return}
  const sc=$('repScope').value,gs=sc==='frame'?[S.grid]:sc==='frames'?S.frames:[...S.frames,...S.tiles.map(t=>t.grid)];
  const n=gs.reduce((s,g)=>s+g.filter(v=>v===a).length,0),p=palMap().get(b);
  i.textContent=`${n} «${a}» encontrados`+(b&&b!=='.'&&!p?` · «${b}» no está en la paleta (quedará en rojo)`:b?` → «${b}»${b==='.'?' (transparente)':p?.name?' ('+p.name+')':''}`:'');
}
['repFrom','repTo','repScope','repX'].forEach(id=>$(id).addEventListener('input',repInfo));
$('repSwapBtn').onclick=()=>{const a=$('repFrom').value;$('repFrom').value=$('repTo').value;$('repTo').value=a;repInfo()};
$('bRep').onclick=()=>{
  const a=one($('repFrom').value),b=one($('repTo').value),x=$('repX').checked;
  if(!a||!b)return toast('Escribe un solo símbolo en cada casilla (puede ser «.» para transparente)');
  if(a===b)return toast('Los dos símbolos son iguales');
  const sc=$('repScope').value,f=repMap(a,b,x);let n=0;const cnt=g=>g.forEach(v=>{if(v===a||(x&&v===b))n++});
  push();
  if(sc==='frame'){cnt(S.grid);S.grid=S.grid.map(f)}else{S.frames.forEach(cnt);S.frames=S.frames.map(g=>g.map(f))}
  if(sc==='all')S.tiles.forEach(t=>{cnt(t.grid);t.grid=t.grid.map(f)});
  // también en el texto, sin tocar los prefijos «Fila N:»
  $('txt').value=S.text=$('txt').value.split('\n').map(l=>{const m=l.match(PREFIX),pre=m?m[1]:'';return pre+chars(l.slice(pre.length)).map(c=>/\s/.test(c)?c:f(c)).join('')}).join('\n');
  all();repInfo();
  toast(n?`${n} píxel${n>1?'es':''} cambiado${n>1?'s':''}: «${a}» ${x?'⇄':'→'} «${b}». Ctrl+Z para deshacer.`:`No había ningún «${a}»${x?' ni «'+b+'»':''} ahí.`);
};
$('pal').addEventListener('dblclick',e=>{const r=e.target.closest('.pi');if(!r||e.target.tagName==='INPUT'||e.target.tagName==='BUTTON')return;$('repFrom').value=r.dataset.s??S.pal[r.dataset.i].s;repInfo();$('repTo').focus()});

/* ---------- tamaño, zoom, transformaciones ---------- */
function setSize(w,h){S.frames=S.frames.map(g=>{const n=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)n.push(x<S.w&&y<S.h?g[y*S.w+x]:'.');return n});S.w=w;S.h=h}
function resize(w,h){
  w=Math.max(1,Math.min(MAXD,w|0));h=Math.max(1,Math.min(MAXD,h|0));if(w===S.w&&h===S.h)return;
  push();setSize(w,h);fitZoom();all();
}
$('presets').innerHTML=[8,16,24,32,48,64].map(n=>`<button data-n="${n}">${n}×${n}</button>`).join('');
$('presets').onclick=e=>{const n=+e.target.dataset.n;if(n){$('inW').value=$('inH').value=n;resize(n,n)}};
$('bSize').onclick=()=>resize(+$('inW').value,+$('inH').value);
// zoom manual: desactiva el ajuste automático hasta pulsar «Ajustar»
function setZoom(z){S.autoZoom=false;S.zoom=Math.max(4,Math.min(maxZoom(),Math.round(z)));draw();persist()}
// alto disponible: el de las columnas (modo escritorio) menos pestañas, controles y estado
function availH(extra){const m=document.querySelector('main'),fixed=getComputedStyle(document.body).overflow==='hidden';return Math.max(200,(fixed?m.clientHeight:window.innerHeight*.8)-extra)}
function fitZoom(){const w=$('wrap').clientWidth-24,h=availH(150);S.zoom=Math.max(4,Math.min(maxZoom(),Math.floor(Math.min((w-PAD)/S.w,(h-PAD)/S.h))))}
$('zoom').oninput=e=>setZoom(+e.target.value);
$('bZi').onclick=()=>setZoom(S.zoom+2);$('bZo').onclick=()=>setZoom(S.zoom-2);
$('bFit').onclick=()=>{S.autoZoom=true;fitZoom();draw();persist()};
// con el zoom automático, el lienzo se reajusta cuando cambia el tamaño de la ventana
let fzT;new ResizeObserver(()=>{if(S.autoZoom===false)return;clearTimeout(fzT);fzT=setTimeout(()=>{const z=S.zoom;fitZoom();if(S.zoom!==z){draw();persist()}},60)}).observe($('wrap'));
$('ckGrid').onchange=e=>{S.showGrid=e.target.checked;draw();persist()};
$('ckSym').onchange=e=>{S.showSym=e.target.checked;draw();persist()};
function shift(dx,dy){push();const g=new Array(S.w*S.h);for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++)g[((y+dy+S.h)%S.h)*S.w+((x+dx+S.w)%S.w)]=S.grid[y*S.w+x];S.grid=g;changed()}
$('bShL').onclick=()=>shift(-1,0);$('bShR').onclick=()=>shift(1,0);$('bShU').onclick=()=>shift(0,-1);$('bShD').onclick=()=>shift(0,1);
$('bHalf').onclick=()=>shift(Math.floor(S.w/2),Math.floor(S.h/2));
$('bFlipH').onclick=()=>{push();const g=[];for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++)g.push(S.grid[y*S.w+(S.w-1-x)]);S.grid=g;changed()};
$('bFlipV').onclick=()=>{push();const g=[];for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++)g.push(S.grid[(S.h-1-y)*S.w+x]);S.grid=g;changed()};
$('bClear').onclick=()=>{push();S.grid=S.grid.map(()=>'.');changed();toast('Lienzo limpio. Ctrl+Z para deshacer.')};
$('tools').onclick=e=>{const t=e.target.closest('button')?.dataset.t;if(t)setTool(t)};
$('bUndo').onclick=doUndo;$('bRedo').onclick=doRedo;

/* ---------- vista previa ---------- */
function preview(g=S.grid){
  $('gameCtl').hidden=S.pm!=='game';$('pv').classList.toggle('checker',S.pm!=='game');
  if(S.pm==='game'){gameView();document.querySelectorAll('.pm').forEach(b=>b.classList.toggle('on',b.dataset.pm===S.pm));return}
  $('pv').style.width='';
  const pv=$('pv'),[c,r]=S.pm==='1x3'?[3,1]:[3,3],t=tileCanvas(g,S.w,S.h);
  const avail=Math.max(120,pv.parentElement.clientWidth-26),sc=Math.max(1,Math.floor(avail/(S.w*c)));
  pv.width=S.w*c*sc;pv.height=S.h*r*sc;const x=pv.getContext('2d');x.imageSmoothingEnabled=false;
  for(let j=0;j<r;j++)for(let i=0;i<c;i++)x.drawImage(t,i*S.w*sc,j*S.h*sc,S.w*sc,S.h*sc);
  if(S.seam){x.strokeStyle='#4cc2ffaa';x.setLineDash([4,4]);x.lineWidth=1;for(let i=1;i<c;i++){x.beginPath();x.moveTo(i*S.w*sc+.5,0);x.lineTo(i*S.w*sc+.5,pv.height);x.stroke()}for(let j=1;j<r;j++){x.beginPath();x.moveTo(0,j*S.h*sc+.5);x.lineTo(pv.width,j*S.h*sc+.5);x.stroke()}}
  document.querySelectorAll('.pm').forEach(b=>b.classList.toggle('on',b.dataset.pm===S.pm));
}
document.querySelectorAll('.pm').forEach(b=>b.onclick=()=>{S.pm=b.dataset.pm;preview();persist()});
$('ckSeam').onchange=e=>{S.seam=e.target.checked;preview();persist()};

/* ---------- bandeja ---------- */
// Tamaño de las miniaturas de la bandeja (S, M, L); «Columnas» solo cambia la hoja exportada.
const TRAY_SZ={s:44,m:64,l:96};
function trayFill(tr,size){
  tr.style.gridTemplateColumns=`repeat(auto-fill,minmax(${size}px,1fr))`;
  tr.innerHTML='';
  S.tiles.forEach((t,i)=>{const b=document.createElement('button');b.className='tc'+(i===S.sel?' on':'');b.dataset.i=i;b.title=`Tile ${i}${t.name?' · '+t.name:''} (doble clic para editar)`;b.style.setProperty('--ar',t.w/t.h);b.append(tileCanvas(t.grid,t.w,t.h));if(t.vg){const g=document.createElement('u');g.className='vg';g.textContent=t.vg.slice(0,3);g.title=T('Grupo de variantes: ⟨⟩').replace('⟨⟩',t.vg);b.append(g)}const n=document.createElement('i'),an=S.anims.find(a=>a.ids.includes(t.id));n.textContent=i+(an?(an.ids[0]===t.id?' · '+an.ids.length:' ·'):'');if(an&&an.ids[0]===t.id&&window.ICON){const pi=ICON('play');pi.style.cssText='width:9px;height:9px;margin-left:2px;vertical-align:-1px';n.append(pi)}if(an)b.title+=' · animación';b.append(n);const lk=document.createElement('span');lk.className='lk';lk.setAttribute('role','button');lk.title=T(t.lock?'Quitar el candado':'Poner candado: este tile se conserva al borrar los demás');if(window.ICON)lk.append(ICON(t.lock?'lock':'lock-open'));b.append(lk);b.classList.toggle('locked',!!t.lock);b.classList.add('checker');tr.append(b)});
  // el candado de la miniatura solo se puede pulsar si el tile es grande; si no, tapa el tile
  requestAnimationFrame(()=>tr.querySelectorAll('.tc').forEach(b=>b.classList.toggle('big',b.clientWidth>=48)));
}
function trayState(){
  $('trayEmpty').style.display=S.tiles.length?'none':'block';
  const has=S.sel>=0&&S.sel<S.tiles.length;['bTLoad','bTRep','bTL','bTR','bTDel'].forEach(id=>$(id).disabled=!has);
  const nl=S.tiles.filter(t=>t.lock).length,nu=S.tiles.length-nl;$('bTPrune').hidden=!nl;$('bTPrune').disabled=!nu;setLabel($('bTPrune'),T('Borrar sin candado (⟨⟩)').replace('⟨⟩',nu));$('lockInfo').textContent=nl?T('⟨⟩ con candado').replace('⟨⟩',nl):'';
  const st=S.tiles[S.sel];$('bTLock').disabled=!st;$('inVG').disabled=!st;if(document.activeElement!==$('inVG'))$('inVG').value=st?.vg||'';$('vgInfo').textContent=st?.vg?T('⟨⟩ tiles en este grupo').replace('⟨⟩',S.tiles.filter(t=>t.vg===st.vg).length):'';setLabel($('bTLock'),T(st?.lock?'Quitar candado':'Candado'),st?.lock?'lock-open':'lock');
  // los botones de la ventana grande copian el estado de los de la bandeja
  document.querySelectorAll('#trayBig [data-proxy]').forEach(b=>{const o=$(b.dataset.proxy);b.disabled=o.disabled;b.hidden=o.hidden;if(o.dataset.ic&&b.dataset.ic!==o.dataset.ic)b.dataset.ic=o.dataset.ic;if(b.dataset.label!=='no')setLabel(b,o.textContent)});
}
function renderTray(){
  const tr=$('tray');S.cols=Math.max(1,Math.min(64,S.cols|0));$('inCols').value=S.cols;
  trayFill(tr,TRAY_SZ[S.traySize]||TRAY_SZ.m);
  document.querySelectorAll('#traySz [data-ts]').forEach(b=>b.classList.toggle('on',b.dataset.ts===(S.traySize||'m')));
  // dibujito de la hoja que se exporta (con sus columnas)
  const mini=$('sheetMini');mini.hidden=!S.tiles.length;if(S.tiles.length){const sh=sheet();mini.width=sh.width;mini.height=sh.height;mini.getContext('2d').drawImage(sh,0,0)}
  if($('trayBig').classList.contains('v')){trayFill($('trayBigGrid'),S.trayBig||96);$('trayBigT').textContent=T('Bandeja')+' ('+S.tiles.length+')'}
  trayState();
  if(S.tiles.length){const rows=Math.ceil(S.tiles.length/S.cols),tw=S.tiles[0].w,th=S.tiles[0].h;$('trayInfo').textContent=`${S.tiles.length} tile${S.tiles.length>1?'s':''} de ${tw}×${th} · hoja ${S.cols} col × ${rows} fila${rows>1?'s':''} = ${S.cols*tw}×${rows*th} px`}else $('trayInfo').textContent='';
  $('trayCount').textContent=S.tiles.length?'('+S.tiles.length+')':'';expInfo();atSources();renderScene();
}
function sizeOk(){if(!S.tiles.length)return true;const t=S.tiles.find((x,i)=>i!==S.sel)||S.tiles[0];if(S.tiles.length===1&&S.sel===0)return true;if(t.w!==S.w||t.h!==S.h){toast(`Todos los tiles de la bandeja deben medir ${t.w}×${t.h}; el actual mide ${S.w}×${S.h}.`);return false}return true}
$('bTAdd').onclick=()=>{if(S.tiles.length&&(S.tiles[0].w!==S.w||S.tiles[0].h!==S.h))return toast(`La bandeja usa tiles de ${S.tiles[0].w}×${S.tiles[0].h}; el actual mide ${S.w}×${S.h}.`);push();S.tiles.push({id:S.nextId++,w:S.w,h:S.h,grid:[...S.grid],name:''});S.sel=S.tiles.length-1;renderTray();persist();toast(`Guardado como tile ${S.sel}`)};
function trayClick(e){const lk=e.target.closest('.lk');if(lk){e.stopPropagation();const t=S.tiles[+lk.closest('.tc').dataset.i];if(t){push();t.lock=!t.lock;renderTray();persist()}return}const b=e.target.closest('.tc');if(!b)return;S.sel=+b.dataset.i;$('scMode').value='tile';
  // solo se marca el elegido (sin redibujar las miniaturas, para que el doble clic funcione)
  document.querySelectorAll('#tray .tc,#trayBigGrid .tc').forEach(x=>x.classList.toggle('on',+x.dataset.i===S.sel));trayState();renderScene()}
$('tray').addEventListener('click',trayClick);$('trayBigGrid').addEventListener('click',trayClick);
$('tray').addEventListener('dblclick',e=>{if(e.target.closest('.lk'))return;const b=e.target.closest('.tc');if(b){S.sel=+b.dataset.i;loadSel()}});
$('trayBigGrid').addEventListener('dblclick',e=>{if(e.target.closest('.lk'))return;const b=e.target.closest('.tc');if(b){S.sel=+b.dataset.i;closeTrayBig();setTab('tile');loadSel()}});
// tamaño de las miniaturas y ventana grande
document.querySelectorAll('#traySz [data-ts]').forEach(b=>b.onclick=()=>{S.traySize=b.dataset.ts;renderTray();persist()});
function openTrayBig(){$('trayBig').classList.add('v');$('trayBigSz').value=S.trayBig||96;renderTray()}
function closeTrayBig(){$('trayBig').classList.remove('v')}
$('bTrayBig').onclick=openTrayBig;$('bTrayBigX').onclick=closeTrayBig;
$('trayBig').addEventListener('click',e=>{if(e.target.id==='trayBig')closeTrayBig()});
$('trayBigSz').addEventListener('input',e=>{S.trayBig=+e.target.value;trayFill($('trayBigGrid'),S.trayBig);persist()});
document.querySelectorAll('#trayBig [data-proxy]').forEach(b=>b.onclick=()=>{const o=$(b.dataset.proxy);if(!o.disabled)o.click();if(b.dataset.proxy==='bTLoad')closeTrayBig()});
// teclado en la ventana grande: flechas eligen, Supr elimina
document.addEventListener('keydown',e=>{if(!$('trayBig').classList.contains('v')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(!S.tiles.length)return;S.sel=Math.max(0,Math.min(S.tiles.length-1,(S.sel<0?0:S.sel)+(e.key==='ArrowRight'?1:-1)));document.querySelectorAll('#tray .tc,#trayBigGrid .tc').forEach(x=>x.classList.toggle('on',+x.dataset.i===S.sel));document.querySelector('#trayBigGrid .tc.on')?.scrollIntoView({block:'nearest'});trayState();renderScene()}
  else if(e.key==='Delete'){e.preventDefault();$('bTDel').click()}else if(e.key==='Enter'&&S.sel>=0){e.preventDefault();closeTrayBig();setTab('tile');loadSel()}});
function loadSel(){const t=S.tiles[S.sel];if(!t)return;push();setSize(t.w,t.h);S.grid=[...t.grid];$('txt').value=S.text=genText();all();toast(`Editando tile ${S.sel}. Usa «Reemplazar» para guardar los cambios en la bandeja.`)}
$('bTLoad').onclick=loadSel;
$('bTRep').onclick=()=>{if(!sizeOk())return;push();S.tiles[S.sel]={...S.tiles[S.sel],w:S.w,h:S.h,grid:[...S.grid]};renderTray();persist();toast(`Tile ${S.sel} reemplazado`)};
function mv(d){const j=S.sel+d;if(j<0||j>=S.tiles.length)return;push();[S.tiles[S.sel],S.tiles[j]]=[S.tiles[j],S.tiles[S.sel]];S.sel=j;renderTray();persist()}
$('bTL').onclick=()=>mv(-1);$('bTR').onclick=()=>mv(1);
// Quita tiles de la bandeja y de todo lo que los usa (escena, sellos, animaciones y terrenos).
function removeTiles(ids){
  sceneFix();const s=S.scene,z=v=>ids.has(v)?0:v;
  s.cells=s.cells.map(z);s.deco=s.deco.map(z);s.stamps.forEach(st=>{st.cells=st.cells.map(z);st.deco=st.deco.map(z)});
  s.stamps=s.stamps.filter(st=>st.cells.some(Boolean)||st.deco.some(Boolean));
  S.anims=S.anims.map(a=>({...a,ids:a.ids.filter(id=>!ids.has(id))})).filter(a=>a.ids.length>1);
  S.terrains.forEach(tr=>{for(const k in tr.map)if(ids.has(tr.map[k]))delete tr.map[k]});
  const cur=S.tiles[S.sel]?.id;S.tiles=S.tiles.filter(t=>!ids.has(t.id));S.sel=Math.max(-1,cur!=null&&!ids.has(cur)?S.tiles.findIndex(t=>t.id===cur):Math.min(S.sel,S.tiles.length-1));
  applyTerrains();renderTray();renderScene();persist();
}
$('bTDel').onclick=()=>{const t=S.tiles[S.sel];if(!t)return;if(t.lock)return toast(T('Este tile tiene candado: quítaselo para eliminarlo.'));push();removeTiles(new Set([t.id]));toast(T('Tile eliminado. Ctrl+Z para deshacer.'))};
$('bTLock').onclick=()=>{const t=S.tiles[S.sel];if(!t)return;push();t.lock=!t.lock;renderTray();persist();toast(T(t.lock?'Candado puesto: este tile se conserva':'Candado quitado'))};
$('bTPrune').onclick=()=>{
  const keep=S.tiles.filter(t=>t.lock).length,gone=S.tiles.filter(t=>!t.lock);
  if(!keep)return toast(T('Primero ponle el candado a los tiles que quieres conservar.'));
  if(!gone.length)return toast(T('Todos los tiles tienen candado: no hay nada que borrar.'));
  if(!confirm(T('¿Borrar ⟨⟩ tiles sin candado? Se conservan ⟨⟩. Puedes deshacerlo con Ctrl+Z.').replace('⟨⟩',gone.length).replace('⟨⟩',keep)))return;
  push();removeTiles(new Set(gone.map(t=>t.id)));toast(T('⟨⟩ tiles borrados · Ctrl+Z para deshacer').replace('⟨⟩',gone.length));
};
$('inCols').onchange=e=>{S.cols=+e.target.value||1;renderTray();persist()};

/* ---------- exportación ---------- */
let dl=null;try{window.claude?.use?.('downloads')?.then(d=>dl=d,()=>{})}catch(e){}
const fname=()=>(($('inName').value||'tile').trim().replace(/[^\w\- ]+/g,'').replace(/\s+/g,'_')||'tile');
const sc=()=>+$('selScale').value;
function expInfo(){const s=sc(),rows=Math.ceil(S.tiles.length/S.cols)||0,tw=S.tiles[0]?.w||0,th=S.tiles[0]?.h||0;$('expInfo').textContent=`Tile: ${S.w}×${S.h} px · escalado: ${S.w*s}×${S.h*s} px`+(S.tiles.length?` · Tileset: ${S.cols*tw}×${rows*th} px (escalado ${S.cols*tw*s}×${rows*th*s})`:'')}
$('selScale').onchange=expInfo;
function scaled(src,s){const c=document.createElement('canvas');c.width=src.width*s;c.height=src.height*s;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(src,0,0,c.width,c.height);return c}
function sheet(pal){const tw=S.tiles[0].w,th=S.tiles[0].h,rows=Math.ceil(S.tiles.length/S.cols),c=document.createElement('canvas');c.width=S.cols*tw;c.height=rows*th;const x=c.getContext('2d');S.tiles.forEach((t,i)=>x.drawImage(tileCanvas(t.grid,t.w,t.h,pal),(i%S.cols)*tw,Math.floor(i/S.cols)*th));return c}
const blobOf=c=>new Promise(r=>c.toBlob(r,'image/png'));
// En la app de escritorio (Tauri) se usan los diálogos nativos del sistema
const TAURI=window.__TAURI__||null;
async function save(name,blob){
  if(TAURI){
    try{
      const ext=name.split('.').pop();
      const path=await TAURI.dialog.save({defaultPath:name,filters:[{name:ext.toUpperCase(),extensions:[ext]}]});
      if(!path)return toast('Guardado cancelado');
      const bytes=new Uint8Array(await blob.arrayBuffer());
      await TAURI.core.invoke('write_file',{path,data:Array.from(bytes)});
      toast('Guardado en '+path);
    }catch(e){toast('No se pudo guardar: '+e)}
    return;
  }
  if(dl){try{await dl.save({filename:name,data:blob});toast('Guardado: '+name)}catch(e){toast(e?.code==='declined'?'Descarga cancelada':'No se pudo guardar ('+(e?.code||'error')+')')}return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Descargando '+name)}catch(e){toast('Este visor no permite descargas')}
}
$('eTile').onclick=async()=>save(`${fname()}_${S.w}x${S.h}.png`,await blobOf(tileCanvas(S.grid,S.w,S.h)));
$('eTileS').onclick=async()=>{const s=sc();save(`${fname()}_${S.w*s}x${S.h*s}_x${s}.png`,await blobOf(scaled(tileCanvas(S.grid,S.w,S.h),s)))};
$('eSheet').onclick=async()=>{if(!S.tiles.length)return toast('La bandeja está vacía: guarda al menos un tile');const c=sheet();save(`${fname()}_tileset.png`,await blobOf(c))};
$('eSheetS').onclick=async()=>{if(!S.tiles.length)return toast('La bandeja está vacía: guarda al menos un tile');const s=sc();save(`${fname()}_tileset_${S.tiles[0].w*s}px_x${s}.png`,await blobOf(scaled(sheet(),s)))};
$('inName').oninput=e=>{S.name=e.target.value;persist()};

/* ---------- escena ---------- */
const scv=$('sc');let scPaint=null;
const tileSz=()=>S.tiles.length?[S.tiles[0].w,S.tiles[0].h]:[S.w,S.h];
function sceneFix(){const s=S.scene;s.w=Math.max(1,Math.min(200,s.w|0||12));s.h=Math.max(1,Math.min(200,s.h|0||6));if(s.cells.length!==s.w*s.h){s.cells=Array.from({length:s.w*s.h},(_,i)=>s.cells[i]||0)}if(!s.terr||s.terr.length!==s.w*s.h)s.terr=Array.from({length:s.w*s.h},(_,i)=>s.terr?.[i]??-1);if(!s.deco||s.deco.length!==s.w*s.h)s.deco=Array.from({length:s.w*s.h},(_,i)=>s.deco?.[i]||0);if(!Array.isArray(s.stamps))s.stamps=[]}
function sceneCanvas(k,grid){
  sceneFix();const s=S.scene,[tw,th]=tileSz(),c=document.createElement('canvas');c.width=s.w*tw*k;c.height=s.h*th*k;
  const x=c.getContext('2d');x.imageSmoothingEnabled=false;const cache=new Map();S.tiles.forEach(t=>cache.set(t.id,tileCanvas(t.grid,t.w,t.h)));
  const now=performance.now(),am=new Map();S.anims.forEach(a=>{const f=Math.floor(now/a.ms);a.ids.forEach((id,j)=>am.set(id,a.ids[(j+f)%a.ids.length]))});
  [s.cells,s.deco].forEach(L=>L.forEach((id,i)=>{const t=cache.get(am.get(id)??id);if(t)x.drawImage(t,(i%s.w)*tw*k,Math.floor(i/s.w)*th*k,tw*k,th*k)}));
  if(grid){x.strokeStyle='#ffffff22';x.lineWidth=1;for(let i=1;i<s.w;i++){x.beginPath();x.moveTo(i*tw*k+.5,0);x.lineTo(i*tw*k+.5,c.height);x.stroke()}for(let j=1;j<s.h;j++){x.beginPath();x.moveTo(0,j*th*k+.5);x.lineTo(c.width,j*th*k+.5);x.stroke()}}
  return c;
}
function renderScene(){
  sceneFix();const s=S.scene,[tw,th]=tileSz(),avail=Math.max(200,$('scWrap').clientWidth-20),k=Math.max(1,Math.min(6,Math.floor(avail/(s.w*tw)),Math.floor(availH(220)/(s.h*th))));
  const src=sceneCanvas(k,S.sceneGrid);scv.width=src.width;scv.height=src.height;const cx=scv.getContext('2d');cx.drawImage(src,0,0);
  if(scSel){const x0=Math.min(scSel.a%s.w,scSel.b%s.w),y0=Math.min(Math.floor(scSel.a/s.w),Math.floor(scSel.b/s.w)),x1=Math.max(scSel.a%s.w,scSel.b%s.w),y1=Math.max(Math.floor(scSel.a/s.w),Math.floor(scSel.b/s.w));cx.fillStyle='#4fc3f733';cx.strokeStyle='#4fc3f7';cx.lineWidth=2;cx.fillRect(x0*tw*k,y0*th*k,(x1-x0+1)*tw*k,(y1-y0+1)*th*k);cx.strokeRect(x0*tw*k+1,y0*th*k+1,(x1-x0+1)*tw*k-2,(y1-y0+1)*th*k-2)}
  // número de cada tile (su posición en la bandeja), arriba a la izquierda; el de la capa de frente, arriba a la derecha
  const cw=tw*k,ch=th*k;
  if(S.scSeams){cx.save();cx.lineWidth=Math.max(2,k);sceneSeams().forEach(q=>{cx.strokeStyle=q.y?'#ffa53d':'#ff4d6d';cx.beginPath();if(q.h){cx.moveTo((q.x+1)*cw,q.y*ch+1);cx.lineTo((q.x+1)*cw,(q.y+1)*ch-1)}else{cx.moveTo(q.x*cw+1,(q.y+1)*ch);cx.lineTo((q.x+1)*cw-1,(q.y+1)*ch)}cx.stroke()});cx.restore()}
  $('ckScMix').checked=!!S.scMix;$('ckScSeam').checked=!!S.scSeams;$('bScRemix').hidden=!S.scMix;
  if(S.sceneNums!==false&&cw>=14){
    const ix=new Map(S.tiles.map((t,j)=>[t.id,j])),fs=Math.max(9,Math.min(13,Math.round(cw*.34)));cx.font=`700 ${fs}px "JetBrains Mono", monospace`;cx.textBaseline='top';
    const tag=(n,x,y,right,col)=>{const s=String(n),w=cx.measureText(s).width+6,X=right?x+cw-w-1:x+1;cx.fillStyle='#000000b3';cx.fillRect(X,y+1,w,fs+3);cx.fillStyle=col;cx.fillText(s,X+3,y+2.5)};
    for(let i=0;i<s.w*s.h;i++){const x=(i%s.w)*cw,y=Math.floor(i/s.w)*ch,a=ix.get(s.cells[i]),b=ix.get(s.deco[i]);if(a!=null)tag(a,x,y,false,'#ffffff');if(b!=null)tag(b,x,y,true,'#ffd166')}
  }
  $('ckScNum').checked=S.sceneNums!==false;
  $('scLayer').value=S.scLayer||'base';$('bScSel').classList.toggle('on',S.scTool==='sel');
  $('inScW').value=s.w;$('inScH').value=s.h;$('ckScGrid').checked=S.sceneGrid;
  const md=$('scMode'),cur=md.value;md.hidden=!S.terrains.length&&!s.stamps.length;md.innerHTML='<option value="tile">Pincel: tile elegido de la bandeja</option>'+S.terrains.map((tr,i)=>`<option value="t${i}">${esc(tr.kind==='set'?'Pincel de terreno: '+tr.name:'Pincel: '+tr.name+' (autotile '+tr.kind+')')}</option>`).join('')+s.stamps.map((st,i)=>`<option value="s${i}">${esc('Sello: '+st.name+' ('+st.w+'×'+st.h+')')}</option>`).join('');md.value=[...md.options].some(o=>o.value===cur)?cur:'tile';
  const t=S.tiles[S.sel],b=$('scBrush');b.innerHTML='';$('bScDelStamp').hidden=!/^s\d+$/.test(md.value);
  if(S.scTool==='sel'){b.textContent=T('Arrastra sobre la escena para elegir la zona del sello');return}
  if(/^s\d+$/.test(md.value)){b.textContent=T('Sello: haz clic donde va la esquina de arriba a la izquierda');return}
  if(md.value!=='tile'){b.textContent='Pintando terreno: los bordes se ajustan solos';return}
  if(t){b.append('Colocando: tile '+S.sel+(t.name?' ('+t.name+')':'')+' ');b.append(tileCanvas(t.grid,t.w,t.h))}else b.textContent='Guarda un tile en la bandeja para colocarlo aquí';
}
function scCell(e){const r=scv.getBoundingClientRect(),s=S.scene,x=Math.floor((e.clientX-r.left)/r.width*s.w),y=Math.floor((e.clientY-r.top)/r.height*s.h);return x>=0&&y>=0&&x<s.w&&y<s.h?y*s.w+x:-1}
scv.addEventListener('contextmenu',e=>e.preventDefault());
function scPut(i,v){const s=S.scene;if(v&&v.terr!=null){s.terr[i]=v.terr;applyTerrains()}else if(S.scLayer==='deco'){s.deco[i]=mixPick(v,i)}else{s.terr[i]=-1;s.cells[i]=mixPick(v,i);if(s.terr.some(x=>x>=0))applyTerrains()}}
// Pega un sello con su esquina de arriba a la izquierda en la celda i (solo las celdas con algo).
function scStamp(i,st){const s=S.scene,x0=i%s.w,y0=Math.floor(i/s.w);let n=0;for(let y=0;y<st.h;y++)for(let x=0;x<st.w;x++){const X=x0+x,Y=y0+y;if(X>=s.w||Y>=s.h)continue;const j=Y*s.w+X,c=st.cells[y*st.w+x],d=st.deco[y*st.w+x];if(c){s.terr[j]=-1;s.cells[j]=c;n++}if(d){s.deco[j]=d;n++}}if(s.terr.some(x=>x>=0))applyTerrains();return n}
let scSel=null;
const scBrushVal=right=>{const m=AUTOTILE?$('scMode').value:'tile';if(right)return 0;if(/^t\d+$/.test(m))return{terr:+m.slice(1)};if(/^s\d+$/.test(m))return{stamp:+m.slice(1)};return S.tiles[S.sel]?.id};
let scLast=-1;
scv.addEventListener('pointerdown',e=>{const i=scCell(e);if(i<0)return;e.preventDefault();
  if(S.scTool==='sel'&&e.button!==2){scSel={a:i,b:i};scv.setPointerCapture(e.pointerId);renderScene();return}
  const v=scBrushVal(e.button===2);
  if(v&&v.stamp!=null){const st=S.scene.stamps[v.stamp];if(!st)return;push();scStamp(i,st);renderScene();persist();return}if(v==null)return toast('Primero elige un tile en la bandeja');push();scPaint=v;scLast=i;scPut(i,v);scv.setPointerCapture(e.pointerId);renderScene()});
// al arrastrar rápido se rellenan también las celdas intermedias
scv.addEventListener('pointermove',e=>{
  if(scSel&&S.scTool==='sel'){const i=scCell(e);if(i>=0&&i!==scSel.b){scSel.b=i;renderScene()}return}
  if(scPaint==null)return;const i=scCell(e);if(i<0||i===scLast)return;const s=S.scene;
  let x0=scLast%s.w,y0=Math.floor(scLast/s.w);const x1=i%s.w,y1=Math.floor(i/s.w),dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let er=dx+dy,ch=false;
  for(;;){const j=y0*s.w+x0,same=scPaint.terr!=null?s.terr[j]===scPaint.terr:S.scLayer==='deco'?s.deco[j]===scPaint:(s.terr[j]<0&&s.cells[j]===scPaint);if(!same){scPut(j,scPaint);ch=true}if(x0===x1&&y0===y1)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}
  scLast=i;if(ch)renderScene();
});
const scEnd=()=>{
  if(scSel&&S.scTool==='sel'){const s=S.scene,x0=Math.min(scSel.a%s.w,scSel.b%s.w),y0=Math.min(Math.floor(scSel.a/s.w),Math.floor(scSel.b/s.w)),x1=Math.max(scSel.a%s.w,scSel.b%s.w),y1=Math.max(Math.floor(scSel.a/s.w),Math.floor(scSel.b/s.w)),w=x1-x0+1,h=y1-y0+1;
    const cells=[],deco=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){cells.push(s.cells[y*s.w+x]||0);deco.push(s.deco[y*s.w+x]||0)}
    scSel=null;S.scTool='paint';
    if(!cells.some(Boolean)&&!deco.some(Boolean)){renderScene();return toast(T('Esa zona está vacía: elige una zona con tiles.'))}
    push();const name=T('Sello')+' '+(s.stamps.length+1);s.stamps.push({name,w,h,cells,deco});renderScene();$('scMode').value='s'+(s.stamps.length-1);renderScene();persist();
    return toast(T('«⟨⟩» guardado (⟨⟩×⟨⟩): haz clic en la escena para pegarlo').replace('⟨⟩',name).replace('⟨⟩',w).replace('⟨⟩',h))}
  if(scPaint!=null){scPaint=null;persist()}};scv.addEventListener('pointerup',scEnd);scv.addEventListener('pointercancel',scEnd);
$('bScSize').onclick=()=>{const w=Math.max(1,Math.min(200,+$('inScW').value|0)),h=Math.max(1,Math.min(200,+$('inScH').value|0)),s=S.scene;if(w===s.w&&h===s.h)return;push();
  // se mantiene pegado abajo a la izquierda, para que el suelo no se pierda
  sceneFix();const c=[],r=[],d=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const oy=y-(h-s.h),ok=x<s.w&&oy>=0&&oy<s.h;c.push(ok?s.cells[oy*s.w+x]:0);r.push(ok?s.terr[oy*s.w+x]:-1);d.push(ok?s.deco[oy*s.w+x]:0)}s.w=w;s.h=h;s.cells=c;s.terr=r;s.deco=d;applyTerrains();renderScene();persist()};
$('bScFloor').onclick=()=>{const v=scBrushVal(false);if(v==null)return toast('Primero elige un tile en la bandeja');push();sceneFix();const s=S.scene;for(let x=0;x<s.w;x++)scPut((s.h-1)*s.w+x,v);renderScene();persist()};
$('bScClear').onclick=()=>{push();S.scene.cells=S.scene.cells.map(()=>0);S.scene.terr=S.scene.cells.map(()=>-1);S.scene.deco=S.scene.cells.map(()=>0);renderScene();persist();toast('Escena vacía. Ctrl+Z para deshacer.')};
$('ckScGrid').onchange=e=>{S.sceneGrid=e.target.checked;renderScene();persist()};
$('ckScNum').onchange=e=>{S.sceneNums=e.target.checked;renderScene();persist()};
$('scLayer').onchange=e=>{S.scLayer=e.target.value;renderScene()};
$('bScSel').onclick=()=>{S.scTool=S.scTool==='sel'?'paint':'sel';scSel=null;renderScene()};
$('bScDelStamp').onclick=()=>{const m=$('scMode').value;if(!/^s\d+$/.test(m))return;push();S.scene.stamps.splice(+m.slice(1),1);$('scMode').value='tile';renderScene();persist();toast(T('Sello borrado'))};
// Nivel de plataformas al azar: suelo con lomas y hoyos, y plataformas flotantes.
$('bScGen').onclick=()=>{
  sceneFix();const s=S.scene,W=s.w,H=s.h,ti=S.terrains.findIndex(tr=>tr.kind==='set');
  if(ti<0&&!S.tiles.length)return toast(T('Primero crea un set en la pestaña Terreno o guarda tiles en la bandeja.'));
  push();const R=rng((Date.now()^(Math.random()*1e9))>>>0),solid=new Uint8Array(W*H),top=new Int16Array(W).fill(H);
  let h=Math.max(1,Math.round(H*.3)),gap=0;const hmax=Math.max(1,Math.floor(H*.55));
  for(let x=0;x<W;x++){
    if(gap>0){gap--;continue}
    if(x>2&&x<W-3&&R()<.1){gap=R()<.5?1:2;continue}
    if(x>0&&R()<.3)h=Math.max(1,Math.min(hmax,h+(R()<.5?-1:1)));
    for(let y=H-h;y<H;y++)solid[y*W+x]=1;top[x]=H-h;
  }
  for(let p=0;p<Math.max(1,Math.floor(W/7));p++){
    const len=2+Math.floor(R()*3),x0=Math.floor(R()*Math.max(1,W-len)),y=Math.min(...Array.from({length:len},(_,k)=>top[x0+k]??H))-3-Math.floor(R()*2);
    if(y<1)continue;for(let k=0;k<len&&x0+k<W;k++)solid[y*W+x0+k]=1;
  }
  s.deco=s.deco.map(()=>0);
  if(ti>=0){s.cells=s.cells.map(()=>0);s.terr=Array.from(solid,v=>v?ti:-1);applyTerrains()}
  else{const tp=S.tiles[S.sel>=0?S.sel:0],fl=S.tiles.find(t=>t!==tp)||tp;s.terr=s.terr.map(()=>-1);s.cells=Array.from(solid,(v,i)=>!v?0:(i<W||!solid[i-W])?tp.id:fl.id)}
  renderScene();persist();
  toast(ti>=0?T('Nivel generado con el terreno «⟨⟩» · «Generar nivel» otra vez para otro').replace('⟨⟩',S.terrains[ti].name):T('Nivel generado con los tiles de la bandeja · crea un set en Terreno para que encajen los bordes'));
};
$('eScene').onclick=async()=>{if(!S.tiles.length)return toast('La bandeja está vacía');const k=sc();save(`${fname()}_escena_x${k}.png`,await blobOf(sceneCanvas(k,false)))};
new ResizeObserver(()=>renderScene()).observe($('scWrap'));

/* ---------- set de terreno ---------- */
// bits de vecinos del autotile antiguo (16/47), se conservan para abrir proyectos viejos
function atKey(m,kind){if(kind==='16')return m&15;let k=m&15;if((m&16)&&(m&1)&&(m&2))k|=16;if((m&32)&&(m&4)&&(m&2))k|=32;if((m&64)&&(m&4)&&(m&8))k|=64;if((m&128)&&(m&1)&&(m&8))k|=128;return k}
function srcGrid(v){if(v==='canvas')return{g:[...S.grid],w:S.w,h:S.h};const t=S.tiles[+v];return t?{g:[...t.grid],w:t.w,h:t.h}:null}
// las 16 piezas del set y en qué lados tienen borde (arriba, abajo, izquierda, derecha)
const SET_PIECES=[
  ['TL','arriba izq',1,0,1,0],['T','arriba',1,0,0,0],['TR','arriba der',1,0,0,1],
  ['L','izq',0,0,1,0],['C','centro',0,0,0,0],['R','der',0,0,0,1],
  ['BL','abajo izq',0,1,1,0],['B','abajo',0,1,0,0],['BR','abajo der',0,1,0,1],
  ['PT','pilar arriba',1,0,1,1],['PM','pilar medio',0,0,1,1],['PB','pilar abajo',0,1,1,1],
  ['FL','plataforma izq',1,1,1,0],['FC','plataforma centro',1,1,0,0],['FR','plataforma der',1,1,0,1],['U','bloque suelto',1,1,1,1]];
const rowOf=(g,w,y)=>g.slice(y*w,y*w+w);
const mostCommon=a=>{const m=new Map();a.forEach(c=>{if(c!=='.')m.set(c,(m.get(c)||0)+1)});let b=null,n=-1;m.forEach((v,k)=>{if(v>n){n=v;b=k}});return b};
// filas de pasto: las de arriba hasta que el color principal de la tierra ocupa 3/4 de la fila
function capAuto(g,w,h){const body=mostCommon(g.slice(Math.floor(h/2)*w));for(let y=0;y<h;y++){const r=rowOf(g,w,y);if(!r.includes('.')&&r.filter(c=>c===body).length>=w*.75)return y}return 0}
// filas de borde abajo: las que son casi todas del color de contorno
function bottomBorder(g,w,h,out){let k=0;for(let y=h-1;y>=0;y--){if(rowOf(g,w,y).filter(c=>c===out).length>=w/2)k++;else break}return k}
// interior que se repite hacia abajo sin cortes, hecho con la tierra del propio tile
function autoInterior(g,w,h,cap,out){
  const bb=bottomBorder(g,w,h,out),body=[];for(let y=cap;y<h-bb;y++)body.push(rowOf(g,w,y));
  if(!body.length)return g.slice();
  let unit=body;const same=(a,b)=>a.join()===b.join();
  for(let p=2;p<=body.length-1;p++){let ok=0,bad=0;for(let y=0;y+p<body.length;y++)same(body[y],body[y+p])?ok++:bad++;if(!bad&&ok>=2){unit=body.slice(0,p);break}}
  const out2=[];for(let y=0;y<h;y++)out2.push(...unit[(((y-cap)%unit.length)+unit.length)%unit.length]);return out2;
}
function setOpts(){return{src:$('atSrc').value,cap:Math.max(0,+$('atCap').value|0),inner:$('atInner').value,out:one($('atOut').value)||'O',th:Math.max(0,Math.min(3,+$('atThick').value|0)),r:Math.max(0,Math.min(6,+$('atRound').value|0)),name:$('atName').value.trim()||T('Terreno')}}
function genSet(o){
  const Sg=srcGrid(o.src);if(!Sg)return null;const{w,h}=Sg,src=Sg.g,cap=Math.min(o.cap,h-2);
  let inner;if(o.inner==='auto')inner=autoInterior(src,w,h,cap,o.out);else{const I=srcGrid(o.inner);if(!I||I.w!==w||I.h!==h)return null;inner=I.g}
  const bb=bottomBorder(src,w,h,o.out);
  return SET_PIECES.map(([key,name,top,bot,lf,rt])=>{
    const g=inner.slice();
    if(top)for(let y=0;y<cap;y++)for(let x=0;x<w;x++)g[y*w+x]=src[y*w+x];
    if(bot){if(bb>=2)for(let y=h-bb;y<h;y++)for(let x=0;x<w;x++)g[y*w+x]=src[y*w+x];
      else for(let x=0;x<w;x++){g[(h-1)*w+x]=o.out;if(x%3!==1)g[(h-2)*w+x]=o.out}}
    const t=o.th,r=o.r,corners=[[top&&lf,0,0],[top&&rt,1,0],[bot&&lf,0,1],[bot&&rt,1,1]];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x;let cut=false,edge=false;
      for(const[on,cx,cy]of corners){if(!on||!r)continue;const s=(cx?w-1-x:x)+(cy?h-1-y:y);if(s<r)cut=true;else if(s<r+t)edge=true}
      if(cut){g[i]='.';continue}
      if(g[i]==='.')continue;
      if((lf&&x<t)||(rt&&w-1-x<t)||edge)g[i]=o.out;
    }
    return{key,name,grid:g,w,h};
  });
}
// elige la pieza según qué vecinos son del mismo terreno (fuera de la escena cuenta como terreno)
// Si el set no tiene una pieza (la persona no la eligió o la borró), se usa la más parecida.
const PIECE_ALT={TL:['T','FL','PT','U','C'],T:['FC','TL','TR','PT','U','C'],TR:['T','FR','PT','U','C'],L:['C','PM','TL','BL'],C:['L','R','PM','B','T'],R:['C','PM','TR','BR'],
  BL:['B','L','C'],B:['C','BL','BR','PB'],BR:['B','R','C'],PT:['U','T','TL','TR','FC'],PM:['C','L','R','PT'],PB:['B','PM','C'],
  FL:['TL','FC','T','U'],FC:['T','FL','FR','U'],FR:['TR','FC','T','U'],U:['PT','FC','T','C']};
function pieceOf(has,key){if(has(key))return key;for(const k of PIECE_ALT[key]||[])if(has(k))return k;return null}
function pickPiece(up,dn,lf,rt){
  if(lf&&rt)return up&&dn?'U':up?'PT':dn?'PB':'PM';
  if(up&&dn)return lf?'FL':rt?'FR':'FC';
  const v=up?'T':dn?'B':'',hz=lf?'L':rt?'R':'';return(v+hz)||'C';
}
const DEMO=['..............','...#.###......','...#.....#####','...#.....#####','##############','##############'];
function demoCanvas(set){
  const map=new Map(set.filter(s=>!atLast||!atLast.off?.has(s.key)).map(s=>[s.key,s])),H=DEMO.length,W=DEMO[0].length,{w,h}=set[0],k=Math.max(1,Math.min(4,Math.floor(620/(W*w))));
  const c=document.createElement('canvas');c.width=W*w*k;c.height=H*h*k;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const on=(a,b)=>a<0||a>=W||b>=H?true:b<0?false:DEMO[b][a]==='#';
  for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){if(DEMO[y][xx]!=='#')continue;const s=map.get(pieceOf(k=>map.has(k),pickPiece(!on(xx,y-1),!on(xx,y+1),!on(xx-1,y),!on(xx+1,y))));if(s)x.drawImage(tileCanvas(s.grid,w,h),xx*w*k,y*h*k,w*k,h*k)}
  return c;
}
let atLast=null;
$('atAll').onclick=()=>{if(atLast){atLast.off.clear();atRender()}};$('atNone').onclick=()=>{if(atLast){atLast.set.forEach(s=>atLast.off.add(s.key));atRender()}};
// Dibuja la prueba y las piezas; clic en una pieza la quita o la vuelve a elegir.
function atRender(){
  if(!atLast)return;const{set,off}=atLast,d=$('atDemo'),dc=demoCanvas(set);d.hidden=false;d.width=dc.width;d.height=dc.height;d.getContext('2d').drawImage(dc,0,0);
  const box=$('atSet');box.innerHTML='';
  set.forEach(s=>{const f=document.createElement('figure'),c=tileCanvas(s.grid,s.w,s.h),on=!off.has(s.key);c.classList.add('checker');f.className=on?'on':'off';f.tabIndex=0;f.title=T(on?'Clic para no añadir esta pieza':'Clic para añadir esta pieza');
    const m=document.createElement('i');if(window.ICON)m.append(ICON(on?'check':'square'));f.append(c,m,T(s.name));
    const tog=()=>{on?off.add(s.key):off.delete(s.key);atRender()};f.onclick=tog;f.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();tog()}};box.append(f)});
  const n=set.length-off.size;$('atPick').hidden=false;$('atCount').textContent=T('⟨⟩ de ⟨⟩ piezas elegidas').replace('⟨⟩',n).replace('⟨⟩',set.length);$('atAdd').disabled=!n;
}
function atSources(){
  const opts=[`<option value="canvas">${esc(T('Lienzo actual'))}</option>`].concat(S.tiles.map((t,i)=>`<option value="${i}">${esc(T('Tile')+' '+i+(t.name?' · '+t.name:''))}</option>`));
  const f=$('atSrc').value,ii=$('atInner').value;
  $('atSrc').innerHTML=opts.join('');$('atInner').innerHTML=`<option value="auto">${esc(T('Automático (tierra del mismo tile)'))}</option>`+opts.slice(1).join('');
  $('atSrc').value=[...$('atSrc').options].some(o=>o.value===f)?f:'canvas';$('atInner').value=[...$('atInner').options].some(o=>o.value===ii)?ii:'auto';
}
function detectCap(){const F=srcGrid($('atSrc').value);if(!F)return 0;const n=capAuto(F.g,F.w,F.h);$('atCap').value=n;return n}
$('atCapAuto').onclick=()=>{const n=detectCap();toast(n?`Detecté ${n} filas de pasto arriba`:'No encontré una tapa clara; ajústala a mano')};
$('atSrc').onchange=()=>detectCap();
$('atGen').onclick=()=>{
  if(!(+$('atCap').value))detectCap();
  const o=setOpts(),set=genSet(o);if(!set)return toast('La superficie y el relleno deben medir lo mismo');
  atLast={o,set,off:atLast?.off||new Set()};atRender();
  $('atInfo').textContent=`${set.length} piezas de ${set[0].w}×${set[0].h}`;$('atAdd').disabled=false;
};
$('atAdd').onclick=()=>{
  if(!atLast)return;const{o,set}=atLast,{w,h}=set[0];
  if(S.tiles.length&&(S.tiles[0].w!==w||S.tiles[0].h!==h))return toast(`La bandeja usa tiles de ${S.tiles[0].w}×${S.tiles[0].h}.`);
  const pick=set.filter(s=>!atLast.off.has(s.key));if(!pick.length)return toast(T('Elige al menos una pieza.'));
  push();const map={};pick.forEach(s=>{const id=S.nextId++;S.tiles.push({id,w,h,grid:[...s.grid],name:o.name+' · '+T(s.name)});map[s.key]=id});
  S.terrains.push({name:o.name,kind:'set',map,color:palMap().get(o.out)?.hex||'#5B8C3E'});
  if(S.cols<8)S.cols=8;
  renderTray();setTab('scene');$('scMode').value='t'+(S.terrains.length-1);renderScene();persist();
  toast(`${set.length} piezas en la bandeja. En la Vista de escena ya puedes pintar con «${o.name}».`);
};
function applyTerrains(){
  sceneFix();const s=S.scene,on=(x,y,ti)=>x<0||x>=s.w||y>=s.h?true:y<0?false:s.terr[y*s.w+x]===ti;
  for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const i=y*s.w+x,ti=s.terr[i];if(ti<0)continue;const tr=S.terrains[ti];if(!tr){s.terr[i]=-1;continue}
    if(tr.kind==='set'){const has=k=>tr.map[k]!=null&&S.tiles.some(t=>t.id===tr.map[k]);const key=pieceOf(has,pickPiece(!on(x,y-1,ti),!on(x,y+1,ti),!on(x-1,y,ti),!on(x+1,y,ti)));s.cells[i]=key?mixPick(tr.map[key],i):0;continue}
    const m=(on(x,y-1,ti)?1:0)|(on(x+1,y,ti)?2:0)|(on(x,y+1,ti)?4:0)|(on(x-1,y,ti)?8:0)|(on(x+1,y-1,ti)?16:0)|(on(x+1,y+1,ti)?32:0)|(on(x-1,y+1,ti)?64:0)|(on(x-1,y-1,ti)?128:0);
    s.cells[i]=mixPick(tr.map[atKey(m,tr.kind)]||0,i)}
}
function wangTags(ind){
  const ix=new Map(S.tiles.map((t,j)=>[t.id,j])),old=S.terrains.filter(tr=>tr.kind!=='set');if(!old.length)return'';
  return`\n${ind}<wangsets>`+old.map(tr=>`\n${ind} <wangset name="${xesc(tr.name)}" type="${tr.kind==='16'?'edge':'mixed'}" tile="-1">\n${ind}  <wangcolor name="${xesc(tr.name)}" color="${tr.color.toLowerCase()}" tile="-1" probability="1"/>`+Object.entries(tr.map).filter(([,id])=>ix.has(id)).map(([k,id])=>{k=+k;const b=v=>k&v?1:0;return`\n${ind}  <wangtile tileid="${ix.get(id)}" wangid="${[b(1),b(16),b(2),b(32),b(4),b(64),b(8),b(128)].join(',')}"/>`}).join('')+`\n${ind} </wangset>`).join('')+`\n${ind}</wangsets>`;
}

/* ---------- Flame / Tiled ---------- */
const xesc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const slug=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'paleta';
function tsInfo(){const[tw,th]=tileSz(),n=S.tiles.length,rows=Math.ceil(n/S.cols);return{tw,th,n,cols:S.cols,rows,img:`${fname()}_tileset.png`}}
function tilesetTag(i,extra=''){return`<tileset ${extra}name="${xesc(fname())}" tilewidth="${i.tw}" tileheight="${i.th}" tilecount="${i.n}" columns="${i.cols}">
  <image source="${xesc(i.img)}" width="${i.cols*i.tw}" height="${i.rows*i.th}"/>${animTags('  ')}${wangTags('  ')}
 </tileset>`}
function animTags(ind){const ix=new Map(S.tiles.map((t,j)=>[t.id,j]));return S.anims.map(a=>`\n${ind}<tile id="${ix.get(a.ids[0])}">\n${ind} <animation>\n${a.ids.map(id=>`${ind}  <frame tileid="${ix.get(id)}" duration="${a.ms}"/>`).join('\n')}\n${ind} </animation>\n${ind}</tile>`).join('')}
function tsxXml(){const i=tsInfo();return`<?xml version="1.0" encoding="UTF-8"?>
<tileset version="1.10" tiledversion="1.10.2" name="${xesc(fname())}" tilewidth="${i.tw}" tileheight="${i.th}" tilecount="${i.n}" columns="${i.cols}">
 <image source="${xesc(i.img)}" width="${i.cols*i.tw}" height="${i.rows*i.th}"/>${animTags(' ')}${wangTags(' ')}
</tileset>
`}
function tmxXml(){
  sceneFix();const i=tsInfo(),s=S.scene,idx=new Map(S.tiles.map((t,j)=>[t.id,j+1]));
  const csv=L=>{const r=[];for(let y=0;y<s.h;y++)r.push(L.slice(y*s.w,y*s.w+s.w).map(id=>idx.get(id)||0).join(','));return r.join(',\n')},rows=[csv(s.cells)],hasDeco=s.deco.some(id=>idx.has(id));
  return`<?xml version="1.0" encoding="UTF-8"?>
<map version="1.10" tiledversion="1.10.2" orientation="orthogonal" renderorder="right-down" width="${s.w}" height="${s.h}" tilewidth="${i.tw}" tileheight="${i.th}" infinite="0" nextlayerid="${hasDeco?3:2}" nextobjectid="1">
 ${tilesetTag(i,'firstgid="1" ')}
 <layer id="1" name="Suelo" width="${s.w}" height="${s.h}">
  <data encoding="csv">
${rows.join(',\n')}
</data>
 </layer>${hasDeco?`
 <layer id="2" name="Frente" width="${s.w}" height="${s.h}">
  <data encoding="csv">
${csv(s.deco)}
</data>
 </layer>`:''}
</map>
`}
function dartCode(){const i=tsInfo(),n=fname();return`// pubspec.yaml (sección flutter):
//   assets:
//     - assets/images/
//     - assets/tiles/

import 'package:flame/components.dart';
import 'package:flame/game.dart';
import 'package:flame_tiled/flame_tiled.dart';

class MiJuego extends FlameGame {
  @override
  Future<void> onLoad() async {
    // Busca el mapa en assets/tiles/ y el tileset PNG en assets/images/
    final mapa = await TiledComponent.load('${n}.tmx', Vector2(${i.tw}, ${i.th}));
    world.add(mapa);
  }
}
`}
function leeme(){const i=tsInfo(),n=fname(),alt=$('ckAllPal').checked&&S.sets.length>1;return[
`Paquete de Text to Tile: ${n}`,``,
`Tiles de ${i.tw}x${i.th} px, ${i.n} tiles en ${i.cols} columnas. Paleta principal: ${S.sets[S.si].name}.`,``,
`Dónde va cada archivo en tu proyecto Flutter con Flame:`,
`  ${i.img}  ->  assets/images/`,
`  ${n}.tmx   ->  assets/tiles/   (el mapa de la Vista de escena; capa "Suelo")`,
`  ${n}.tsx   ->  assets/tiles/   (el tileset suelto, para reutilizarlo en el editor Tiled)`,
`  ejemplo_flame.dart  ->  código de ejemplo para cargar el mapa`,``,
`Agrega flame_tiled con:  flutter pub add flame_tiled`,
`(pub elige una versión compatible con tu Flame y tu Flutter; si pub get falla, revisa que flame y flame_tiled sean de la misma generación).`,``,
`Para abrir el .tmx en el editor Tiled, deja una copia de ${i.img} en la misma carpeta que el .tmx.`,
`Los números del mapa son el índice del tile en la bandeja + 1 (0 = vacío).`,
S.anims.length?`Incluye ${S.anims.length} tile${S.anims.length>1?'s':''} animado${S.anims.length>1?'s':''} (etiqueta <animation> de Tiled). flame_tiled los reproduce solo, sin código extra.`:'',
alt?`\nLa carpeta "paletas" trae el mismo tileset en cada paleta. Para cambiar de bioma, reemplaza ${i.img} por una de ellas (con el mismo nombre) o carga otra imagen en tu código.`:''].map(l=>T(l)).join('\r\n')}
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=~0;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(~c)>>>0};
function zip(files){
  const enc=new TextEncoder(),parts=[],cd=[];let off=0;const d=new Date(),tm=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  for(const f of files){
    const nm=enc.encode(f.name),data=typeof f.data==='string'?enc.encode(f.data):f.data,crc=crc32(data),h=new DataView(new ArrayBuffer(30)),c=new DataView(new ArrayBuffer(46));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(10,tm,true);h.setUint16(12,dt,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(12,tm,true);c.setUint16(14,dt,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    parts.push(h,nm,data);cd.push(c,nm);off+=30+nm.length+data.length;
  }
  const size=cd.reduce((a,x)=>a+x.byteLength,0),e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cd,e],{type:'application/zip'});
}
const pngBytes=async c=>new Uint8Array(await (await blobOf(c)).arrayBuffer());
$('eFlame').onclick=async()=>{
  if(!S.tiles.length)return toast('La bandeja está vacía: guarda al menos un tile');
  const i=tsInfo(),n=fname(),files=[{name:i.img,data:await pngBytes(sheet())},{name:n+'.tmx',data:tmxXml()},{name:n+'.tsx',data:tsxXml()},{name:'ejemplo_flame.dart',data:dartCode().split('\n').map(l=>T(l)).join('\n')},{name:T('LEEME.txt'),data:leeme()}];
  if($('ckAllPal').checked&&S.sets.length>1)for(const st of S.sets)files.push({name:`${T('paletas')}/${n}_tileset_${slug(st.name)}.png`,data:await pngBytes(sheet(st.pal))});
  save(`${n}_flame_tiled.zip`,zip(files));
};
/* ---------- Godot 4 y LDtk ---------- */
// TileSet de Godot 4 (.tres de texto) con una fuente de atlas: cada tile de la bandeja es una celda.
function godotTres(){
  const i=tsInfo(),png=i.img,L=[`[gd_resource type="TileSet" load_steps=3 format=3]`,'',`[ext_resource type="Texture2D" path="res://tiles/${png}" id="1_tileset"]`,'',
    `[sub_resource type="TileSetAtlasSource" id="TileSetAtlasSource_tt"]`,`texture = ExtResource("1_tileset")`,`texture_region_size = Vector2i(${i.tw}, ${i.th})`];
  for(let k=0;k<i.n;k++)L.push(`${k%i.cols}:${Math.floor(k/i.cols)}/0 = 0`);
  L.push('','[resource]',`tile_size = Vector2i(${i.tw}, ${i.th})`,`sources/0 = SubResource("TileSetAtlasSource_tt")`,'');
  return L.join('\n');
}
function leemeGodot(){const i=tsInfo(),n=fname();return(window.I18N?.lang==='en'?[
  `Text to Tile · ${n} for Godot 4 and LDtk`,'',
  'GODOT 4','1. Copy the "tiles" folder into the root of your Godot project (res://tiles/).',
  `2. Add a TileMapLayer node and, in its Tile Set property, load res://tiles/${n}_tileset.tres.`,
  `3. Paint in the TileMap panel. Each tile measures ${i.tw}×${i.th} px; there are ${i.n} tiles in ${i.cols} columns.`,'',
  'LDTK','1. In Project settings → Tilesets, press + and choose tiles/'+i.img+'.',
  `2. Set the tile size to ${i.tw} and spacing and padding to 0.`,'3. Create a "Tiles" layer that uses that tileset and paint.','',
  'Made with Text to Tile · Cleridor · cleridor.cl']:[
  `Text to Tile · ${n} para Godot 4 y LDtk`,'',
  'GODOT 4','1. Copia la carpeta «tiles» en la raíz de tu proyecto de Godot (res://tiles/).',
  `2. Agrega un nodo TileMapLayer y, en su propiedad Tile Set, carga res://tiles/${n}_tileset.tres.`,
  `3. Pinta en el panel TileMap. Cada tile mide ${i.tw}×${i.th} px; son ${i.n} tiles en ${i.cols} columnas.`,'',
  'LDTK','1. En Project settings → Tilesets, pulsa + y elige tiles/'+i.img+'.',
  `2. Pon el tamaño de tile en ${i.tw} y spacing y padding en 0.`,'3. Crea una capa de tipo «Tiles» que use ese tileset y pinta.','',
  'Hecho con Text to Tile · Cleridor · cleridor.cl']).join('\r\n')}
$('eGodot').onclick=async()=>{
  if(!S.tiles.length)return toast('La bandeja está vacía: guarda al menos un tile');
  const i=tsInfo(),n=fname();
  save(`${n}_godot_ldtk.zip`,zip([{name:'tiles/'+i.img,data:await pngBytes(sheet())},{name:`tiles/${n}_tileset.tres`,data:godotTres()},{name:T('LEEME.txt'),data:leemeGodot()}]));
};

/* ---------- importar una imagen PNG ---------- */
let impImg=null;
function openImport(file){
  if(!file)return;const url=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{impImg={im,name:file.name.replace(/\.[^.]+$/,'')};URL.revokeObjectURL(url);$('impW').value=S.w;$('impH').value=S.h;$('impDlg').classList.add('v');impPreview()};
  im.onerror=()=>toast(T('No pude leer esa imagen.'));im.src=url;
}
function impPixels(){const c=document.createElement('canvas');c.width=impImg.im.naturalWidth;c.height=impImg.im.naturalHeight;const x=c.getContext('2d');x.drawImage(impImg.im,0,0);return{w:c.width,h:c.height,d:x.getImageData(0,0,c.width,c.height).data}}
const hex2=(r,g,b)=>'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
// Reduce los colores con corte por la mediana hasta "max" colores.
function medianCut(cols,max){
  let boxes=[cols];
  while(boxes.length<max){
    let bi=-1,best=0,ax=0;boxes.forEach((b,i)=>{if(b.length<2)return;for(let a=0;a<3;a++){let mn=255,mx=0;b.forEach(c=>{mn=Math.min(mn,c.rgb[a]);mx=Math.max(mx,c.rgb[a])});if(mx-mn>best){best=mx-mn;bi=i;ax=a}}});
    if(bi<0)break;const b=boxes[bi].slice().sort((p,q)=>p.rgb[ax]-q.rgb[ax]);let tot=b.reduce((s,c)=>s+c.n,0),acc=0,cut=1;for(let k=0;k<b.length;k++){acc+=b[k].n;if(acc>=tot/2){cut=Math.max(1,Math.min(b.length-1,k+1));break}}
    boxes.splice(bi,1,b.slice(0,cut),b.slice(cut));
  }
  return boxes.map(b=>{const tot=b.reduce((s,c)=>s+c.n,0);return hex2(...[0,1,2].map(a=>Math.round(b.reduce((s,c)=>s+c.rgb[a]*c.n,0)/tot)))});
}
// Convierte la imagen en letras: con tu paleta (color más cercano) o con sus propios colores.
function impConvert(){
  const P=impPixels(),own=$('impPal').value==='own',max=Math.max(2,Math.min(32,$('impMax').value|0||16)),out=new Array(P.w*P.h).fill('.');
  const cnt=new Map();for(let k=0;k<P.w*P.h;k++){if(P.d[k*4+3]<128)continue;const h=hex2(P.d[k*4],P.d[k*4+1],P.d[k*4+2]);cnt.set(h,(cnt.get(h)||0)+1)}
  let targets;
  if(own){const cols=[...cnt].map(([h,n])=>({h,n,rgb:rgb(h)}));targets=(cols.length<=max?cols.map(c=>c.h):medianCut(cols,max)).map(h=>({h,s:null}))}
  else targets=S.pal.map(p=>({h:normHex(p.hex),s:p.s}));
  if(!targets.length)return null;
  const memo=new Map(),near=h=>{if(memo.has(h))return memo.get(h);let b=targets[0],bd=1e18;for(const tg of targets){const d=dist(h,tg.h);if(d<bd){bd=d;b=tg}}memo.set(h,b);return b};
  for(let k=0;k<P.w*P.h;k++){if(P.d[k*4+3]<128)continue;out[k]=near(hex2(P.d[k*4],P.d[k*4+1],P.d[k*4+2]))}
  return{w:P.w,h:P.h,px:out,n:own?targets.length:new Set(out.filter(v=>v!=='.').map(v=>v.h)).size};
}
function impPreview(){
  if(!impImg)return;const w=impImg.im.naturalWidth,h=impImg.im.naturalHeight,mode=$('impMode').value,tw=Math.max(1,$('impW').value|0),th=Math.max(1,$('impH').value|0);
  $('impSlice').hidden=mode!=='tray';$('impMaxL').hidden=$('impPal').value!=='own';
  let msg=T('Imagen de ⟨⟩×⟨⟩ px').replace('⟨⟩',w).replace('⟨⟩',h)+' · ';
  if(mode==='tile')msg+=(w>MAXD||h>MAXD)?T('demasiado grande para un tile (máximo ⟨⟩×⟨⟩): usa «Cortar en tiles»').replace('⟨⟩',MAXD).replace('⟨⟩',MAXD):T('quedará como un tile de ⟨⟩×⟨⟩').replace('⟨⟩',w).replace('⟨⟩',h);
  else msg+=T('⟨⟩ × ⟨⟩ tiles de ⟨⟩×⟨⟩').replace('⟨⟩',Math.floor(w/tw)).replace('⟨⟩',Math.floor(h/th)).replace('⟨⟩',tw).replace('⟨⟩',th)+(w%tw||h%th?' · '+T('los bordes que sobran se ignoran'):'');
  $('impInfo').textContent=msg;
  const c=$('impCv'),k=Math.max(1,Math.min(8,Math.floor(320/Math.max(w,h))));c.width=w*k;c.height=h*k;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,c.width,c.height);x.drawImage(impImg.im,0,0,w*k,h*k);
  if(mode==='tray'){x.strokeStyle='#4fc3f7aa';x.lineWidth=1;for(let X=tw;X<w;X+=tw){x.beginPath();x.moveTo(X*k+.5,0);x.lineTo(X*k+.5,h*k);x.stroke()}for(let Y=th;Y<h;Y+=th){x.beginPath();x.moveTo(0,Y*k+.5);x.lineTo(w*k,Y*k+.5);x.stroke()}}
}
['impMode','impPal','impMax','impW','impH','impSkip'].forEach(id=>$(id).addEventListener('input',impPreview));
const closeImp=()=>{$('impDlg').classList.remove('v');impImg=null};
$('bImpX').onclick=closeImp;$('impDlg').addEventListener('click',e=>{if(e.target.id==='impDlg')closeImp()});
$('bImport').onclick=()=>$('imgIn').click();
$('imgIn').onchange=e=>{const f=e.target.files[0];e.target.value='';openImport(f)};
$('bImpGo').onclick=()=>{
  if(!impImg)return;const mode=$('impMode').value,P0=impImg.im;
  if(mode==='tile'&&(P0.naturalWidth>MAXD||P0.naturalHeight>MAXD))return toast(T('Imagen demasiado grande para un tile: usa «Cortar en tiles»'));
  const r=impConvert();if(!r)return toast(T('Tu paleta está vacía: elige «Usar los colores de la imagen».'));
  push();const sym=new Map();
  // colores de la imagen: exactos (se reusa una letra solo si el color es idéntico)
  const exact=h=>{const same=S.pal.find(p=>normHex(p.hex)===h);if(same)return same.s;const s=freeSym();if(!s)return ensureColor(h,'');S.pal.push({s,hex:h,name:''});syncSyms();return s};
  const symOf=tg=>{if(tg.s)return tg.s;if(!sym.has(tg.h))sym.set(tg.h,exact(tg.h));return sym.get(tg.h)};
  const grid=r.px.map(v=>v==='.'?'.':symOf(v));
  if(mode==='tile'){S.w=r.w;S.h=r.h;S.frames=[grid];S.fi=0;setTab('tile');all();closeImp();return toast(T('Imagen importada como tile de ⟨⟩×⟨⟩ con ⟨⟩ colores').replace('⟨⟩',r.w).replace('⟨⟩',r.h).replace('⟨⟩',r.n))}
  const tw=Math.max(1,$('impW').value|0),th=Math.max(1,$('impH').value|0),cols=Math.floor(r.w/tw),rows=Math.floor(r.h/th);
  if(!cols||!rows){undo.pop();return toast(T('La imagen es más chica que un tile.'))}
  if(S.tiles.length&&(S.tiles[0].w!==tw||S.tiles[0].h!==th)){undo.pop();return toast(T('La bandeja usa tiles de ⟨⟩×⟨⟩ y lo pegado mide ⟨⟩×⟨⟩.').replace('⟨⟩',S.tiles[0].w).replace('⟨⟩',S.tiles[0].h).replace('⟨⟩',tw).replace('⟨⟩',th))}
  const seen=new Set(S.tiles.map(t=>t.grid.join(''))),skip=$('impSkip').checked;let n=0,empty=0,dup=0;
  for(let ry=0;ry<rows;ry++)for(let cx=0;cx<cols;cx++){const g=[];for(let y=0;y<th;y++)for(let x=0;x<tw;x++)g.push(grid[(ry*th+y)*r.w+cx*tw+x]);
    if(g.every(c=>c==='.')){empty++;continue}const key=g.join('');if(skip&&seen.has(key)){dup++;continue}seen.add(key);
    S.tiles.push({id:S.nextId++,w:tw,h:th,grid:g,name:impImg.name+' '+(ry*cols+cx)});n++}
  if(S.w!==tw||S.h!==th){S.w=tw;S.h=th;S.frames=[S.tiles[S.tiles.length-1]?.grid.slice()||Array(tw*th).fill('.')];S.fi=0}
  S.sel=S.tiles.length-1;setRTab('tray');all();closeImp();
  toast(T('⟨⟩ tiles importados a la bandeja').replace('⟨⟩',n)+(empty?' · '+T('⟨⟩ vacíos').replace('⟨⟩',empty):'')+(dup?' · '+T('⟨⟩ repetidos').replace('⟨⟩',dup):''));
};
$('eCopyTmx').onclick=()=>S.tiles.length?copy(tmxXml(),'Mapa .tmx'):toast('La bandeja está vacía');
$('eCopyDart').onclick=()=>copy(dartCode(),'Código Dart');

/* ---------- animación ---------- */
function renderFrames(){
  const f=$('frames');f.innerHTML='';
  S.frames.forEach((g,i)=>{const b=document.createElement('button');b.className='checker'+(i===S.fi?' on':'');b.dataset.i=i;b.title='Cuadro '+(i+1);b.append(tileCanvas(g,S.w,S.h));const n=document.createElement('i');n.textContent=i+1;b.append(n);f.append(b)});
  $('frInfo').textContent=`${S.frames.length} cuadro${S.frames.length>1?'s':''} · editando el ${S.fi+1}`;
  $('bFrDel').disabled=$('bFrL').disabled=$('bFrR').disabled=S.frames.length<2;
  setLabel($('bPlay'),S.play?'Detener':'Reproducir',S.play?'square':'play');$('inFps').value=S.fps;$('ckOnion').checked=S.onion;
  drawAnv(S.grid);
}
function drawAnv(g){const c=$('anv');c.width=S.w;c.height=S.h;c.getContext('2d').drawImage(tileCanvas(g,S.w,S.h),0,0)}
function useFrame(i){S.fi=(i+S.frames.length)%S.frames.length;$('txt').value=S.text=genText();all()}
$('frames').onclick=e=>{const b=e.target.closest('button');if(b)useFrame(+b.dataset.i)};
$('bFrAdd').onclick=()=>{push();S.frames.splice(S.fi+1,0,[...S.grid]);useFrame(S.fi+1)};
$('bFrBlank').onclick=()=>{push();S.frames.splice(S.fi+1,0,S.grid.map(()=>'.'));useFrame(S.fi+1)};
$('bFrDel').onclick=()=>{if(S.frames.length<2)return;push();S.frames.splice(S.fi,1);useFrame(Math.min(S.fi,S.frames.length-1));toast('Cuadro eliminado. Ctrl+Z para deshacer.')};
function mvFrame(d){const j=S.fi+d;if(j<0||j>=S.frames.length)return;push();[S.frames[S.fi],S.frames[j]]=[S.frames[j],S.frames[S.fi]];useFrame(j)}
$('bFrL').onclick=()=>mvFrame(-1);$('bFrR').onclick=()=>mvFrame(1);
$('ckOnion').onchange=e=>{S.onion=e.target.checked;draw();persist()};
$('inFps').onchange=e=>{S.fps=Math.max(1,Math.min(30,+e.target.value|0||6));e.target.value=S.fps;restartTimer();persist()};
$('bPlay').onclick=()=>{if(S.frames.length<2&&!S.play)return toast('Agrega al menos un segundo cuadro con «+ Cuadro»');S.play=!S.play;restartTimer();renderFrames();if(!S.play){preview();document.querySelectorAll('#frames button').forEach(b=>b.classList.remove('pl'))}};
let tick=0,timer=null;
function restartTimer(){clearInterval(timer);timer=null;if(S.play||S.anims.length)timer=setInterval(onTick,S.play?1000/S.fps:100)}
function onTick(){
  tick++;
  if(S.play&&S.frames.length>1){const k=tick%S.frames.length,g=S.frames[k];preview(g);drawAnv(g);document.querySelectorAll('#frames button').forEach((b,i)=>b.classList.toggle('pl',i===k))}
  if(S.anims.length)renderScene();
}
$('bFrTray').onclick=()=>{
  if(S.tiles.length&&(S.tiles[0].w!==S.w||S.tiles[0].h!==S.h))return toast(`La bandeja usa tiles de ${S.tiles[0].w}×${S.tiles[0].h}; el actual mide ${S.w}×${S.h}.`);
  push();const ids=S.frames.map(g=>{const id=S.nextId++;S.tiles.push({id,w:S.w,h:S.h,grid:[...g],name:''});return id});
  if(ids.length>1)S.anims.push({ids,ms:Math.round(1000/S.fps)});
  S.sel=S.tiles.findIndex(t=>t.id===ids[0]);restartTimer();renderTray();persist();
  toast(ids.length>1?`Animación de ${ids.length} cuadros guardada desde el tile ${S.sel}. Colócala en la escena para verla moverse.`:'Solo hay un cuadro: se guardó como tile normal');
};
function strip(){const c=document.createElement('canvas');c.width=S.w*S.frames.length;c.height=S.h;const x=c.getContext('2d');S.frames.forEach((g,i)=>x.drawImage(tileCanvas(g,S.w,S.h),i*S.w,0));return c}
$('bFrStrip').onclick=async()=>save(`${fname()}_anim_${S.frames.length}f_${S.w}x${S.h}.png`,await blobOf(strip()));
$('bFrStripS').onclick=async()=>{const k=sc();save(`${fname()}_anim_${S.frames.length}f_x${k}.png`,await blobOf(scaled(strip(),k)))};

/* ---------- variantes ---------- */
let vars=[];
function makeVariant(src){
  const g=[...src],w=S.w,h=S.h,edge=$('ckVarEdge').checked&&w>2&&h>2,tr=$('ckVarTr').checked,n=Math.max(1,Math.round(w*h*(+$('inVarI').value)/100)),D=[[1,0],[-1,0],[0,1],[0,-1]];
  for(let k=0,tries=0;k<n&&tries<n*20;tries++){
    const x=edge?1+Math.floor(Math.random()*(w-2)):Math.floor(Math.random()*w),y=edge?1+Math.floor(Math.random()*(h-2)):Math.floor(Math.random()*h);
    const[dx,dy]=D[Math.floor(Math.random()*4)],nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;
    const a=y*w+x,b=ny*w+nx;if(g[a]===g[b])continue;if(tr&&(g[a]==='.'||g[b]==='.'))continue;
    g[a]=g[b];k++;
  }
  return g;
}
function renderVars(){
  const v=$('vars');v.innerHTML='';
  vars.forEach((it,i)=>{const b=document.createElement('button');b.className='checker'+(it.on?' on':'');b.dataset.i=i;b.title='Clic: marcar · doble clic: abrir en el lienzo';b.append(tileCanvas(it.grid,S.w,S.h));const m=document.createElement('i');if(it.on&&window.ICON){const ck=ICON('check');ck.style.cssText='width:12px;height:12px';m.append(ck)}b.append(m);v.append(b)});
  const any=vars.some(x=>x.on);$('bVarAdd').disabled=$('bVarFr').disabled=!any;
}
$('bVarGen').onclick=()=>{const n=Math.max(1,Math.min(12,+$('inVarN').value|0||4));vars=Array.from({length:n},()=>({grid:makeVariant(S.grid),on:true,w:S.w,h:S.h}));renderVars()};
$('vars').onclick=e=>{const b=e.target.closest('button');if(!b)return;vars[+b.dataset.i].on=!vars[+b.dataset.i].on;renderVars()};
$('vars').ondblclick=e=>{const b=e.target.closest('button');if(!b)return;const it=vars[+b.dataset.i];if(it.w!==S.w||it.h!==S.h)return toast('El lienzo cambió de tamaño; genera de nuevo');push();S.grid=[...it.grid];$('txt').value=S.text=genText();all()};
const varsOk=()=>{const ok=vars.filter(x=>x.on&&x.w===S.w&&x.h===S.h);if(!ok.length)toast('Marca al menos una variante del tamaño actual');return ok};
$('bVarAdd').onclick=()=>{const ok=varsOk();if(!ok.length)return;const src=S.tiles[S.sel],same=src&&src.w===S.w&&src.h===S.h&&src.grid.every((c,i)=>c===S.grid[i]);if(same&&!src.vg)src.vg=(src.name||T('grupo')+' '+S.sel).slice(0,24);const vgAuto=same?src.vg:'';if(S.tiles.length&&(S.tiles[0].w!==S.w||S.tiles[0].h!==S.h))return toast(`La bandeja usa tiles de ${S.tiles[0].w}×${S.tiles[0].h}.`);push();ok.forEach(x=>S.tiles.push({id:S.nextId++,vg:vgAuto,w:S.w,h:S.h,grid:[...x.grid],name:T('variante')}));S.sel=S.tiles.length-1;renderTray();persist();toast(`${ok.length} variante${ok.length>1?'s':''} en la bandeja`)};
$('bVarFr').onclick=()=>{const ok=varsOk();if(!ok.length)return;push();S.frames.splice(S.fi+1,0,...ok.map(x=>[...x.grid]));all();toast(`${ok.length} cuadro${ok.length>1?'s':''} añadido${ok.length>1?'s':''}: pulsa «▶ Reproducir» para verlos`)};

/* ---------- proyecto ---------- */
const palOut=pal=>pal.map(p=>({symbol:p.s,hex:p.hex,name:p.name||''}));
function serialize(){sceneFix();const idx=new Map(S.tiles.map((t,j)=>[t.id,j+1]));return{app:'text-to-tile',version:2,tileW:S.w,tileH:S.h,palette:palOut(S.pal),palettes:S.sets.map(st=>({name:st.name,colors:palOut(st.pal)})),activePalette:S.si,transparent:'.',map:toRows(S.grid,S.w,S.h),frames:S.frames.map(g=>toRows(g,S.w,S.h)),fps:S.fps,animations:S.anims.map(a=>({tiles:a.ids.map(id=>S.tiles.findIndex(t=>t.id===id)).filter(i=>i>=0),ms:a.ms})),text:$('txt').value,tileset:{columns:S.cols,tiles:S.tiles.map(t=>({name:t.name||'',w:t.w,h:t.h,map:toRows(t.grid,t.w,t.h),...(t.lock?{lock:true}:{}),...(t.vg?{group:t.vg}:{})}))},scene:{w:S.scene.w,h:S.scene.h,cells:S.scene.cells.map(id=>idx.get(id)||0),terrain:S.scene.terr,deco:S.scene.deco.map(id=>idx.get(id)||0),stamps:S.scene.stamps.map(st=>({name:st.name,w:st.w,h:st.h,cells:st.cells.map(id=>idx.get(id)||0),deco:st.deco.map(id=>idx.get(id)||0)}))},terrains:S.terrains.map(tr=>({name:tr.name,kind:tr.kind,color:tr.color,tiles:Object.fromEntries(Object.entries(tr.map).map(([k,id])=>[k,(idx.get(id)||0)-1]).filter(([,v])=>v>=0))})),ui:{active:S.active,tool:S.tool,zoom:S.zoom,showGrid:S.showGrid,showSym:S.showSym,preview:S.pm,seam:S.seam,name:S.name,sceneGrid:S.sceneGrid,scMix:!!S.scMix,scSeed:S.scSeed|0,scSeams:!!S.scSeams,sceneNums:S.sceneNums!==false,traySize:S.traySize||'m',trayBig:S.trayBig||96,mirror:S.mirror,rectFill:S.rectFill,known:S.known,onion:S.onion,sync:S.sync,tab:S.tab,rtab:S.rtab,autoZoom:S.autoZoom!==false,view:S.view==='luz'?'luz':'color',wrap:!!S.wrap,brushes:S.brushes||[],brush:S.brush||'hoja',brushFlip:!!S.brushFlip,gameZ:S.gameZ||2,gameBg:S.gameBg||'#1b2236',ref:S.ref&&S.ref.src.length<=2e6?S.ref:null,layers:S.lay&&S.lay.fi===S.fi?{ai:S.lay.ai,list:S.lay.list.map(L=>({name:L.name,vis:L.vis,map:toRows(L.cells,S.w,S.h)}))}:null},materials:(S.mats||[]).map(m=>({name:m.name,symbols:[...m.syms]}))}}
function palIn(arr){const seen=new Set();return(arr||[]).map(p=>({s:chars(String(p.symbol??p.s??''))[0],hex:normHex(p.hex)||'#FF00FF',name:p.name||''})).filter(p=>p.s&&p.s!=='.'&&!seen.has(p.s)&&seen.add(p.s))}
function load(o){
  if(!o||!Array.isArray(o.map))throw new Error('formato');
  S.sets=Array.isArray(o.palettes)&&o.palettes.length?o.palettes.map((st,i)=>({name:String(st.name||'Paleta '+(i+1)),pal:palIn(st.colors)})):[{name:'Paleta 1',pal:palIn(o.palette)}];
  S.si=Math.max(0,Math.min(S.sets.length-1,o.activePalette|0));syncSyms();
  S.w=Math.max(1,Math.min(MAXD,o.tileW|0||16));S.h=Math.max(1,Math.min(MAXD,o.tileH|0||16));S.frames=Array.isArray(o.frames)&&o.frames.length?o.frames.map(f=>fromRows(f,S.w,S.h)):[fromRows(o.map,S.w,S.h)];S.fi=0;S.fps=Math.max(1,Math.min(30,o.fps|0||6));
  S.nextId=1;S.cols=o.tileset?.columns|0||4;S.tiles=(o.tileset?.tiles||[]).map(t=>({id:S.nextId++,lock:!!t.lock,vg:t.group?String(t.group):'',name:t.name||'',w:t.w|0||S.w,h:t.h|0||S.h,grid:fromRows(t.map||[],t.w|0||S.w,t.h|0||S.h)}));S.sel=S.tiles.length?0:-1;syncIds();
  S.anims=(o.animations||[]).map(a=>({ids:(a.tiles||[]).map(v=>S.tiles[v|0]?.id).filter(Boolean),ms:Math.max(16,a.ms|0||166)})).filter(a=>a.ids.length>1);
  S.terrains=(o.terrains||[]).map(tr=>({name:String(tr.name||'Terreno'),kind:tr.kind==='set'?'set':tr.kind==='16'?'16':'47',color:normHex(tr.color)||'#5B8C3E',map:Object.fromEntries(Object.entries(tr.tiles||{}).map(([k,v])=>[k,S.tiles[v|0]?.id]).filter(([,id])=>id))}));
  const sc0=o.scene||{};const tid=v=>S.tiles[(v|0)-1]?.id||0;S.scene={w:sc0.w|0||12,h:sc0.h|0||6,cells:(sc0.cells||[]).map(tid),terr:Array.isArray(sc0.terrain)?sc0.terrain.map(v=>v|0):undefined,deco:Array.isArray(sc0.deco)?sc0.deco.map(tid):undefined,stamps:(sc0.stamps||[]).map(st=>({name:String(st.name||''),w:st.w|0||1,h:st.h|0||1,cells:(st.cells||[]).map(tid),deco:(st.deco||[]).map(tid)}))};sceneFix();S.sceneGrid=o.ui?.sceneGrid!==false;S.scMix=!!o.ui?.scMix;S.scSeed=o.ui?.scSeed|0;S.scSeams=!!o.ui?.scSeams;S.sceneNums=o.ui?.sceneNums!==false;S.traySize=TRAY_SZ[o.ui?.traySize]?o.ui.traySize:'m';S.trayBig=Math.max(48,Math.min(192,o.ui?.trayBig|0||96));
  const u=o.ui||{};S.active=u.active??S.pal[0]?.s??'.';S.tool=u.tool==='paste'?'sel':(u.tool||'pen');S.zoom=u.zoom||24;S.showGrid=u.showGrid!==false;S.showSym=u.showSym!==false;S.pm=u.preview==='1x3'?'1x3':'3x3';S.seam=!!u.seam;S.name=u.name||S.name;S.mirror={h:!!u.mirror?.h,v:!!u.mirror?.v};S.rectFill=!!u.rectFill;S.known=KNOWN[u.known]?u.known:'pico8';S.onion=!!u.onion;S.sync=u.sync!==false;S.tab=u.tab||'tile';S.rtab=u.rtab||'tray';S.autoZoom=u.autoZoom!==false;S.view=u.view==='luz'?'luz':'color';S.wrap=!!u.wrap;S.brushes=Array.isArray(u.brushes)?u.brushes.filter(b=>Array.isArray(b.rows)).map(b=>({id:String(b.id),name:String(b.name||T('Mi pincel')),rows:b.rows.map(String)})):[];S.brush=u.brush||'hoja';S.brushFlip=!!u.brushFlip;S.gameZ=[1,2,3,4].includes(u.gameZ)?u.gameZ:2;S.gameBg=normHex(u.gameBg)||'#1b2236';S.ref=u.ref?.src?{src:u.ref.src,op:+u.ref.op||.4,show:u.ref.show!==false,top:!!u.ref.top}:null;setRef(S.ref?.src);S._tgt=null;S.lay=u.layers?.list?.length?{fi:S.fi,w:S.w,h:S.h,ai:Math.min(u.layers.list.length-1,u.layers.ai|0),list:u.layers.list.map(L=>({name:String(L.name||T('Capa')),vis:L.vis!==false,cells:fromRows(L.map||[],S.w,S.h)})),last:null}:null;S.mats=Array.isArray(o.materials)?o.materials.map(m=>({name:String(m.name||T('Material')),syms:(m.symbols||[]).map(String)})):null;
  $('txt').value=S.text=typeof o.text==='string'?o.text:'';
}
$('eJson').onclick=()=>save(`${fname()}.json`,new Blob([JSON.stringify(serialize(),null,2)],{type:'application/json'}));
$('eCopyJson').onclick=()=>copy(JSON.stringify(serialize(),null,2),'Proyecto JSON');
function openProject(text,name){let o;try{o=JSON.parse(text);if(!o||!Array.isArray(o.map))throw 0}catch(err){return toast(T('No pude leer ese archivo: ¿es un proyecto de Text to Tile?'))}importProject(o,name)}
$('bOpen').onclick=async()=>{
  if(!TAURI)return $('fileIn').click();
  try{
    const path=await TAURI.dialog.open({multiple:false,directory:false,filters:[{name:T('Proyecto de Text to Tile'),extensions:['json']}]});
    if(!path)return;
    openProject(await TAURI.core.invoke('read_text',{path}),String(path).split(/[\\/]/).pop());
  }catch(e){toast('No se pudo abrir: '+e)}
};
$('fileIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;openProject(await f.text(),f.name)};
/* ---------- generar y revisar: recetas, packs de biomas, sombreado y revisor ---------- */
// Colores de cada material, de oscuro a claro. Cada bioma cambia los que necesita.
const MAT={
  grass:['#2E4F27','#5B8C3E','#7FAE4A','#A3C95B'],dirt:['#1E1816','#3A2E28','#5A4636','#7A5C44'],
  stone:['#3A3836','#5A5652','#7A746E','#A39D94'],mortar:['#1E1C1B','#2C2926','#3A3632','#4A4540'],
  brick:['#5A2418','#8A3A24','#B5553A','#D9805A'],water:['#1B3A5C','#25588A','#3C80B8','#8CC6E8'],
  sand:['#8A6E45','#B8955E','#D8B878','#F0DCA0'],wood:['#3B2516','#5E3B22','#86562F','#AE7A46'],
  snow:['#8FA9C4','#CFE0F0','#E6F0FA','#FFFFFF'],lava:['#5A1408','#B8300C','#F07018','#FFD040'],
  flower:['#E85A8C','#F4D35E','#F4D35E','#FFFFFF']
};
const BIOMES={
  recipe:{name:'Colores de la receta',m:{}},
  forest:{name:'Bosque',m:{}},
  snow:{name:'Nieve',m:{grass:['#5E7A8C','#8FA9C4','#CFE0F0','#F4F8FF'],dirt:['#22252E','#4B4F5C','#6B6F7C','#8A8F99'],stone:['#2E3440','#4C566A','#6F7C91','#A3B1C6'],water:['#2A4A6A','#4A7AA0','#8CB8D8','#DDF0FF'],wood:['#2A2420','#4A3E36','#6E5E52','#8E7E70'],brick:['#3A3F4A','#5A6070','#7E8696','#A8B0BE'],flower:['#9FD8F0','#FFFFFF','#FFFFFF','#FFFFFF']}},
  desert:{name:'Desierto',m:{grass:['#6E6A2A','#9A8F3C','#C2B15A','#E0D08A'],dirt:['#5A3420','#8A5530','#B87A44','#D9A066'],stone:['#6E4A30','#9C6B45','#C79362','#E8C08A'],water:['#1E6E78','#2E9AA0','#5CC4C0','#B0EAE0'],brick:['#7A4A2A','#A86A3E','#CF915A','#EBBA84'],flower:['#E8504A','#F4D35E','#FFFFFF','#FFFFFF']}},
  cave:{name:'Cueva de cristal',m:{grass:['#1F5D66','#3FB5B0','#6ADCD0','#8FF0E4'],dirt:['#15111F','#2F2840','#433A58','#5D5670'],stone:['#2A2438','#433A58','#5D5670','#7E7694'],water:['#102A3A','#1E4A60','#3A7A90','#7AC4D0'],brick:['#2A2438','#3E3550','#57506E','#756E8C'],wood:['#2A2030','#40324A','#5A4A64','#76647E'],flower:['#C08CFF','#8FF0E4','#FFFFFF','#FFFFFF']}},
  volcano:{name:'Volcán',m:{grass:['#2A2626','#3E3838','#5A5050','#7A6E6A'],dirt:['#140E0C','#2A1E1A','#40302A','#5A443A'],stone:['#1A1818','#2E2A2A','#464040','#625A58'],brick:['#2A1410','#4A2218','#6E3420','#94502E'],water:['#5A1408','#B8300C','#F07018','#FFD040'],flower:['#F07018','#FFD040','#FFFFFF','#FFFFFF']}},
  swamp:{name:'Pantano',m:{grass:['#2A3A1E','#3E5228','#5C6E34','#7E8A48'],dirt:['#1A1610','#2E2618','#463A24','#5E4E32'],water:['#1E2E22','#2E4632','#466048','#6E8A60'],stone:['#2A2E28','#40463C','#5A6054','#787E70'],wood:['#2A2014','#40301E','#5A442A','#76603E'],flower:['#C8D86A','#F4F0B0','#FFFFFF','#FFFFFF']}}
};
const RECIPES={grass:'Pasto',groundtop:'Suelo con pasto',dirt:'Tierra',stone:'Piedra',brick:'Ladrillo',water:'Agua',sand:'Arena',wood:'Madera',snow:'Nieve',lava:'Lava',rock:'Roca (objeto)',bush:'Arbusto (objeto)',chest:'Cofre (objeto)',crate:'Caja (objeto)'};
const ramp=(bio,k)=>(BIOMES[bio]?.m[k])||MAT[k];
function rng(seed){let s=(seed>>>0)||1;return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296}
// Ruido suave que se repite: el tile encaja consigo mismo en las 4 direcciones.
function pnoise(W,H,cell,seed){
  const gx=Math.max(1,Math.round(W/cell)),gy=Math.max(1,Math.round(H/cell)),r=rng(seed),lat=Array.from({length:gx*gy},r),out=new Float32Array(W*H);
  const sm=t=>t*t*(3-2*t);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const fx=x/W*gx,fy=y/H*gy,x0=Math.floor(fx),y0=Math.floor(fy),tx=sm(fx-x0),ty=sm(fy-y0);
    const g=(i,j)=>lat[((j%gy+gy)%gy)*gx+((i%gx+gx)%gx)];
    const a=g(x0,y0)+(g(x0+1,y0)-g(x0,y0))*tx,b=g(x0,y0+1)+(g(x0+1,y0+1)-g(x0,y0+1))*tx;out[y*W+x]=a+(b-a)*ty}
  return out;
}
function fbm(W,H,seed,base=4){const a=pnoise(W,H,Math.max(2,W/base),seed),b=pnoise(W,H,Math.max(2,W/base/2),seed+7),c=pnoise(W,H,Math.max(2,W/base/4),seed+13),o=new Float32Array(W*H);for(let i=0;i<o.length;i++)o[i]=a[i]*.55+b[i]*.3+c[i]*.15;return o}
const lv=(v,th)=>{let i=0;while(i<th.length&&v>th[i])i++;return i};
const wrapD=(a,b,n)=>{const d=Math.abs(a-b);return Math.min(d,n-d)};
// Celdas de Voronoi que se repiten (piedras, costras de lava).
function voronoi(W,H,n,seed){
  const r=rng(seed),pts=Array.from({length:n},()=>[r()*W,r()*H]),cell=new Int16Array(W*H),edge=new Float32Array(W*H),dx=new Float32Array(W*H),dy=new Float32Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let b1=1e9,b2=1e9,bi=0;pts.forEach((p,i)=>{const d=Math.hypot(wrapD(x+.5,p[0],W),wrapD(y+.5,p[1],H));if(d<b1){b2=b1;b1=d;bi=i}else if(d<b2)b2=d});
    const k=y*W+x;cell[k]=bi;edge[k]=b2-b1;let ddx=x+.5-pts[bi][0],ddy=y+.5-pts[bi][1];if(Math.abs(ddx)>W/2)ddx-=Math.sign(ddx)*W;if(Math.abs(ddy)>H/2)ddy-=Math.sign(ddy)*H;dx[k]=ddx;dy[k]=ddy}
  return{cell,edge,dx,dy};
}
// Cada receta devuelve un color hex por píxel (o null para transparente).
function recipe(kind,W,H,bio,seed){
  const R=rng(seed*7+3),out=new Array(W*H).fill(null),at=(x,y)=>((y%H+H)%H)*W+((x%W+W)%W);
  const G=ramp(bio,'grass'),D=ramp(bio,'dirt'),St=ramp(bio,'stone'),Mo=ramp(bio,'mortar'),Br=ramp(bio,'brick'),Wa=ramp(bio,'water'),Sa=ramp(bio,'sand'),Wo=ramp(bio,'wood'),Sn=ramp(bio,'snow'),La=ramp(bio,'lava'),Fl=ramp(bio,'flower');
  if(kind==='grass'){const n=fbm(W,H,seed);for(let i=0;i<W*H;i++)out[i]=G[1+lv(n[i],[.42,.6])];
    for(let x=0;x<W;x++)if(R()<.45){const y0=Math.floor(R()*H),len=2+Math.floor(R()*2);for(let k=0;k<len;k++)out[at(x,y0-k)]=G[k===len-1?3:2];out[at(x,y0+1)]=G[0]}
    if(W>=12&&bio!=='volcano'){const nf=Math.max(1,Math.round(W*H/180));for(let f=0;f<nf;f++){const x=Math.floor(R()*W),y=Math.floor(R()*H);out[at(x,y)]=Fl[1];[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>out[at(x+a,y+b)]=Fl[0])}}}
  else if(kind==='dirt'||kind==='groundtop'){const n=fbm(W,H,seed);for(let i=0;i<W*H;i++)out[i]=D[lv(n[i],[.36,.52,.68])];
    const np=Math.max(1,Math.round(W*H/70));for(let p=0;p<np;p++){const x=Math.floor(R()*W),y=Math.floor(R()*H);out[at(x,y)]=St[3];out[at(x+1,y)]=St[2];out[at(x,y+1)]=D[0];out[at(x+1,y+1)]=D[0]}
    if(kind==='groundtop'){const g=Math.max(2,Math.round(H*.28)),wv=pnoise(W,1,Math.max(2,W/4),seed+5);
      for(let x=0;x<W;x++){const gh=g+Math.round((wv[x]-.5)*Math.max(2,H*.16));
        for(let y=0;y<H;y++){if(y<gh-1)out[at(x,y)]=G[y===0?3:(y===1?2:1)];else if(y===gh-1)out[at(x,y)]=G[0];else if(y===gh)out[at(x,y)]=D[0]}
        if(R()<.55)out[at(x,0)]=null;else if(R()<.4)out[at(x,0)]=G[3]}}}
  else if(kind==='stone'||kind==='lava'){const v=voronoi(W,H,Math.max(3,Math.round(W*H/40)),seed),n=fbm(W,H,seed+2,2);
    for(let i=0;i<W*H;i++){const e=v.edge[i];
      if(kind==='stone'){if(e<1.15){out[i]=Mo[1];continue}const s=-(v.dx[i]+v.dy[i])/Math.max(2,W/5)+(n[i]-.5)*.8+(v.cell[i]%3-1)*.25;out[i]=St[Math.max(0,Math.min(3,1+lv(s,[-.5,.35,1.1])))]}
      else{if(e<1.0)out[i]=La[3];else if(e<1.8)out[i]=La[2];else out[i]=n[i]>.55?D[1]:D[0]}}}
  else if(kind==='brick'){const bh=Math.max(3,Math.round(H/4)),rows=Math.max(1,Math.round(H/bh)),bw=Math.max(4,Math.round(W/2)),cols=Math.max(1,Math.round(W/bw));
    const tone=Array.from({length:rows*cols*2},()=>R());
    for(let y=0;y<H;y++){const r=Math.floor(y*rows/H),y0=Math.floor(r*H/rows),y1=Math.floor((r+1)*H/rows)-1,off=(r%2)?Math.floor(W/cols/2):0;
      for(let x=0;x<W;x++){const xx=(x+off)%W,c=Math.floor(xx*cols/W),x0=Math.floor(c*W/cols),i=at(x,y);
        if(y===y1||xx===x0){out[i]=Mo[1];continue}
        const t=tone[r*cols+c];let k=t<.3?1:2;if(y===y0)k=Math.min(3,k+1);else if(y===y1-1)k=Math.max(0,k-1);if(R()<.06)k=Math.max(0,k-1);out[i]=Br[k]}}}
  else if(kind==='water'){const n=fbm(W,H,seed,2);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=Math.sin(2*Math.PI*(x/W*2+y/H*1))*.35+Math.sin(2*Math.PI*(y/H*3))*.25+(n[at(x,y)]-.5);out[at(x,y)]=Wa[Math.max(0,Math.min(2,1+lv(v,[-.25,.35])-1))]}
    const nh=Math.max(1,Math.round(W*H/50));for(let h=0;h<nh;h++){const x=Math.floor(R()*W),y=Math.floor(R()*H),len=2+Math.floor(R()*3);for(let k=0;k<len;k++)out[at(x+k,y)]=Wa[3];out[at(x+1,y+1)]=Wa[0]}}
  else if(kind==='sand'){const n=fbm(W,H,seed,3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const rip=Math.sin(2*Math.PI*(y/H*3+x/W));let k=1+lv(n[at(x,y)],[.42,.62]);if(rip>.85)k=Math.max(0,k-1);out[at(x,y)]=Sa[Math.min(3,k)]}
    for(let s=0;s<Math.round(W*H/60);s++)out[at(Math.floor(R()*W),Math.floor(R()*H))]=Sa[3]}
  else if(kind==='wood'){const ph=Math.max(4,Math.round(H/2)),rows=Math.max(1,Math.round(H/ph)),g=pnoise(W,H,Math.max(2,W/2),seed);
    for(let y=0;y<H;y++){const r=Math.floor(y*rows/H),y0=Math.floor(r*H/rows),y1=Math.floor((r+1)*H/rows)-1,cut=(r%2)?Math.floor(W/2):0;
      for(let x=0;x<W;x++){const i=at(x,y);if(y===y1){out[i]=Wo[0];continue}if(x===cut){out[i]=Wo[0];continue}
        const grain=Math.sin((y-y0)*1.9+g[i]*6);let k=grain>.6?1:2;if(y===y0)k=3;out[i]=Wo[k]}
      if(y===Math.floor((Math.floor(y*rows/H)*H/rows+Math.floor((Math.floor(y*rows/H)+1)*H/rows))/2)){out[at(cut+1,y)]=Mo[0];out[at(cut-2,y)]=Mo[0]}}}
  else if(kind==='snow'){const n=fbm(W,H,seed,3);for(let i=0;i<W*H;i++)out[i]=Sn[1+lv(n[i],[.38,.62])];for(let s=0;s<Math.round(W*H/40);s++)out[at(Math.floor(R()*W),Math.floor(R()*H))]=Sn[3];for(let s=0;s<Math.round(W*H/90);s++){const x=Math.floor(R()*W),y=Math.floor(R()*H);out[at(x,y)]=Sn[0];out[at(x+1,y)]=Sn[0]}}
  else if(kind==='rock'||kind==='bush'){
    // bultos redondos con luz de arriba a la izquierda y contorno con el tono más oscuro
    const ramp4=kind==='rock'?St:G,blobs=kind==='rock'?[[.5,.62,.42,.34],[.32,.72,.22,.2],[.7,.74,.2,.18]]:[[.5,.55,.3,.3],[.28,.66,.24,.24],[.72,.66,.24,.24],[.4,.42,.2,.2],[.62,.42,.2,.2]];
    const inside=(x,y)=>{let best=null;blobs.forEach(([cx,cy,rx,ry],k)=>{const dx=(x+.5)/W-cx,dy=(y+.5)/H-cy,d=(dx/rx)**2+(dy/ry)**2;if(d<=1&&(!best||d<best.d))best={d,dx:dx/rx,dy:dy/ry,k}});return best};
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const b=inside(x,y);if(!b)continue;const l=-(b.dx*.6+b.dy*.8)+(R()-.5)*.25;out[y*W+x]=ramp4[Math.max(1,Math.min(3,1+lv(l,[-.1,.45])))]}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(out[y*W+x])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const xx=x+a,yy=y+b;return xx>=0&&yy>=0&&xx<W&&yy<H&&out[yy*W+xx]&&out[yy*W+xx]!==ramp4[0]}))out[y*W+x]=ramp4[0]}
    if(kind==='bush'&&W>=10){for(let f=0;f<Math.max(2,Math.round(W*H/90));f++){const x=Math.floor(R()*W),y=Math.floor(R()*H);if(out[y*W+x]&&out[y*W+x]!==ramp4[0])out[y*W+x]=Fl[1]}}
    if(kind==='rock'){for(let c=0;c<Math.max(1,Math.round(W/8));c++){let x=Math.floor(W*(.35+R()*.3)),y=Math.floor(H*.45);for(let k=0;k<Math.max(2,H/5);k++){if(out[y*W+x]&&out[y*W+x]!==ramp4[0])out[y*W+x]=ramp4[0];y++;x+=R()<.5?0:(R()<.5?-1:1)}}}}
  else if(kind==='chest'||kind==='crate'){
    const x0=Math.round(W*.1),x1=W-1-Math.round(W*.1),y0=Math.round(H*(kind==='chest'?.28:.18)),y1=H-1-Math.round(H*.06),lid=kind==='chest'?Math.round(y0+(y1-y0)*.38):-1;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x,edge=x===x0||x===x1||y===y0||y===y1;
      if(edge){out[i]=Wo[0];continue}
      if(kind==='chest'){if(y===lid){out[i]=Wo[0];continue}const band=Math.abs(x-(x0+Math.round((x1-x0)*.25)))<1||Math.abs(x-(x1-Math.round((x1-x0)*.25)))<1;
        if(band){out[i]=y<lid?St[2]:St[1];continue}out[i]=Wo[y===y0+1?3:(y<lid?2:(y===lid+1?2:1))]}
      else{const d1=Math.abs((x-x0)/(x1-x0)-(y-y0)/(y1-y0))<.08,inner=x===x0+1||x===x1-1||y===y0+1||y===y1-1;out[i]=inner?Wo[2]:d1?Wo[1]:Wo[y===y0+2?3:2]}}
    if(kind==='chest'){const cx=Math.round((x0+x1)/2);for(let y=lid-1;y<=lid+1;y++)for(let x=cx-1;x<=cx;x++)if(y>y0&&y<y1)out[y*W+x]=Sa[3];
      for(let x=x0+1;x<x1;x++)if(y0>0)out[(y0-1)*W+x]=x===x0+1||x===x1-1?null:Wo[0];}}
  return out;
}
// Devuelve la letra de un color: reusa uno igual o muy parecido de la paleta, o lo agrega.
function ensureColor(hex,name){
  hex=normHex(hex);const same=S.pal.find(p=>normHex(p.hex)===hex);if(same)return same.s;
  const near=S.pal.filter(p=>dist(p.hex,hex)<300).sort((a,b)=>dist(a.hex,hex)-dist(b.hex,hex))[0];if(near)return near.s;
  const s=freeSym();if(!s)return S.pal.slice().sort((a,b)=>dist(a.hex,hex)-dist(b.hex,hex))[0]?.s||'.';
  S.pal.push({s,hex,name:name||''});syncSyms();return s;
}
const MATNAME={grass:'Pasto',dirt:'Tierra',stone:'Piedra',mortar:'Junta',brick:'Ladrillo',water:'Agua',sand:'Arena',wood:'Madera',snow:'Nieve',lava:'Lava',flower:'Flor'};
const TONE=['sombra','base','medio','luz'];
function hexName(hex,bio){for(const k of Object.keys(MAT)){const r=ramp(bio,k),i=r.indexOf(hex);if(i>=0)return T(MATNAME[k])+' '+T(TONE[i])}return ''}
function recipeGrid(kind,bio,seed,W=S.w,H=S.h){const px=recipe(kind,W,H,bio,seed);return px.map(h=>h?ensureColor(h,hexName(h,bio)):'.')}
let recSeed=1;
$('bRec').onclick=()=>{push();S.grid=recipeGrid($('recSel').value,$('recBio').value,recSeed);all();toast(T('Tile «⟨⟩» creado · «Otra» para otra versión').replace('⟨⟩',T(RECIPES[$('recSel').value])))};
$('bRecSeed').onclick=()=>{recSeed=(recSeed*48271)%2147483647||1;$('bRec').click()};
$('bBiome').onclick=()=>{
  const bio=$('recBio').value==='recipe'?'forest':$('recBio').value,W=S.w,H=S.h;
  if(S.tiles.length&&(S.tiles[0].w!==W||S.tiles[0].h!==H))return toast(T('La bandeja usa tiles de ⟨⟩×⟨⟩; el actual mide ⟨⟩×⟨⟩.').replace('⟨⟩',S.tiles[0].w).replace('⟨⟩',S.tiles[0].h).replace('⟨⟩',W).replace('⟨⟩',H));
  push();const kinds=['groundtop','dirt','stone','brick',bio==='volcano'?'lava':'water',bio==='desert'?'sand':bio==='snow'?'snow':'wood','grass'];
  kinds.forEach((k,j)=>S.tiles.push({id:S.nextId++,w:W,h:H,grid:recipeGrid(k,bio,recSeed+j),name:T(RECIPES[k])}));
  S.grid=S.tiles[S.tiles.length-kinds.length].grid.slice();S.sel=S.tiles.length-kinds.length;setRTab('tray');all();
  toast(T('Pack «⟨⟩»: ⟨⟩ tiles añadidos a la bandeja').replace('⟨⟩',T(BIOMES[bio].name)).replace('⟨⟩',kinds.length));
};
// --- sombreado: luz arriba a la izquierda, sombra abajo a la derecha
function hsl(hex){let[r,g,b]=rgb(hex).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hslHex(h,s,l){const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return'#'+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()}
const hueD=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};
// Tono vecino de la paleta, más claro (dir=1) o más oscuro (dir=-1); si no hay, lo crea.
function shadeOf(sym,dir){
  const p=S.pal.find(q=>q.s===sym);if(!p)return sym;const[h,s,l]=hsl(p.hex);
  const c=S.pal.filter(q=>q.s!==sym).map(q=>{const[h2,s2,l2]=hsl(q.hex);return{q,dl:(l2-l)*dir,dh:(s<.12||s2<.12)?0:hueD(h,h2)}}).filter(o=>o.dl>.04&&o.dl<.32&&o.dh<40).sort((a,b)=>(a.dh/40+Math.abs(a.dl-.12)*3)-(b.dh/40+Math.abs(b.dl-.12)*3))[0];
  if(c)return c.q.s;
  const nl=Math.max(.04,Math.min(.96,l+dir*.13));return ensureColor(hslHex(dir>0?(h+(h>60&&h<240?-6:6)+360)%360:h,Math.min(1,s*(dir>0?.95:1.08)),nl),(p.name||sym)+' '+(dir>0?T('luz'):T('sombra')));
}
$('bShade').onclick=()=>{
  const W=S.w,H=S.h,g=S.grid,op=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&g[y*W+x]!=='.';push();const out=g.slice();let n=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=g[y*W+x];if(c==='.')continue;
    const lit=!op(x,y-1)&&y>0||!op(x-1,y)&&x>0,dark=!op(x,y+1)&&y<H-1||!op(x+1,y)&&x<W-1;
    if(lit&&!dark){out[y*W+x]=shadeOf(c,1);n++}else if(dark&&!lit){out[y*W+x]=shadeOf(c,-1);n++}}
  if(!n){undo.pop();return toast(T('No hay bordes que sombrear: el sombreado actúa donde el dibujo toca lo transparente.'))}
  S.grid=out;all();toast(T('Sombreado: ⟨⟩ píxeles con luz o sombra').replace('⟨⟩',n));
};
$('bOutline').onclick=()=>{
  const W=S.w,H=S.h,g=S.grid,dark=S.pal.slice().sort((a,b)=>lum(a.hex)-lum(b.hex))[0];if(!dark)return;
  push();const out=g.slice();let n=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(g[y*W+x]!=='.')continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const xx=x+a,yy=y+b;return xx>=0&&yy>=0&&xx<W&&yy<H&&g[yy*W+xx]!=='.'&&g[yy*W+xx]!==dark.s})){out[y*W+x]=dark.s;n++}}
  if(!n){undo.pop();return toast(T('No hay espacio transparente alrededor del dibujo para el contorno.'))}
  S.grid=out;all();toast(T('Contorno con «⟨⟩»: ⟨⟩ píxeles').replace('⟨⟩',dark.s).replace('⟨⟩',n));
};
// --- revisor
function checkTile(){
  const W=S.w,H=S.h,g=S.grid,pal=new Map(S.pal.map(p=>[p.s,p])),F=[];
  const used=[...new Set(g.filter(c=>c!=='.'))];
  if(!used.length)return[{k:'warn',t:T('El tile está vacío.')}];
  const unk=used.filter(c=>!pal.has(c));if(unk.length)F.push({k:'err',t:T('Letras sin color en la paleta: ⟨⟩. Añádelas en la columna izquierda.').replace('⟨⟩',unk.join(' '))});
  const opaque=g.filter(c=>c!=='.').length;
  const diffs=(a,b)=>{let d=0;for(let i=0;i<a.length;i++){const x=pal.get(a[i]),y=pal.get(b[i]);if(a[i]===b[i])continue;if(!x||!y||dist(x.hex,y.hex)>2500)d++}return d};
  if(opaque===W*H){
    const L=[],R=[],Tp=[],B=[];for(let y=0;y<H;y++){L.push(g[y*W]);R.push(g[y*W+W-1])}for(let x=0;x<W;x++){Tp.push(g[x]);B.push(g[(H-1)*W+x])}
    const dh=diffs(L,R),dv=diffs(Tp,B);
    if(dh>H*.6)F.push({k:'warn',t:T('Los bordes izquierdo y derecho son muy distintos (⟨⟩ de ⟨⟩ píxeles): al repetirlo en horizontal se notará el corte. Prueba «½ Centro».').replace('⟨⟩',dh).replace('⟨⟩',H)});
    if(dv>W*.6)F.push({k:'warn',t:T('Los bordes de arriba y abajo son muy distintos (⟨⟩ de ⟨⟩ píxeles): al repetirlo en vertical se notará el corte.').replace('⟨⟩',dv).replace('⟨⟩',W)});
  }
  let iso=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=g[y*W+x];if(c==='.')continue;let same=0,nb=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){if(!a&&!b)continue;const xx=x+a,yy=y+b;if(xx<0||yy<0||xx>=W||yy>=H)continue;nb++;if(g[yy*W+xx]===c)same++}if(nb>=5&&!same)iso++}
  if(iso>Math.max(2,W*H/40))F.push({k:'warn',t:T('Hay ⟨⟩ píxeles sueltos (sin vecinos del mismo color): el tile puede verse con ruido.').replace('⟨⟩',iso),fix:'iso'});
  const up=used.map(c=>pal.get(c)).filter(Boolean);
  for(let i=0;i<up.length;i++)for(let j=i+1;j<up.length;j++)if(dist(up[i].hex,up[j].hex)<180)F.push({k:'info',t:T('«⟨⟩» y «⟨⟩» casi no se distinguen (⟨⟩ y ⟨⟩). Podrías usar solo uno.').replace('⟨⟩',up[i].s).replace('⟨⟩',up[j].s).replace('⟨⟩',up[i].hex).replace('⟨⟩',up[j].hex)});
  if(up.length>1){const ls=up.map(p=>lum(p.hex)),rg=Math.max(...ls)-Math.min(...ls);if(rg<45)F.push({k:'info',t:T('Poco contraste: los colores usados tienen un brillo muy parecido. Prueba «Sombrear».')})}
  if(used.length>Math.max(8,Math.round(Math.sqrt(W*H)/1.4)))F.push({k:'info',t:T('Usa ⟨⟩ colores: en pixel art suele verse mejor con menos.').replace('⟨⟩',used.length)});
  const pw=pillowCheck(g,W,H,pal);if(pw)F.push({k:'warn',t:pw});
  if(!F.length)F.push({k:'ok',t:T('Todo bien: no encontré problemas.')});
  return F;
}
function fixIsolated(){const W=S.w,H=S.h,g=S.grid,out=g.slice();let n=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=g[y*W+x];if(c==='.')continue;const cnt=new Map();let same=0,nb=0;
    for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){if(!a&&!b)continue;const xx=x+a,yy=y+b;if(xx<0||yy<0||xx>=W||yy>=H)continue;nb++;const d=g[yy*W+xx];if(d===c)same++;else if(d!=='.')cnt.set(d,(cnt.get(d)||0)+1)}
    if(nb>=5&&!same&&cnt.size){out[y*W+x]=[...cnt].sort((a,b)=>b[1]-a[1])[0][0];n++}}
  return{out,n}}
function showCheck(){
  const F=checkTile(),ul=$('chkList');ul.innerHTML='';const ic={err:'circle-x',warn:'triangle-alert',info:'lightbulb',ok:'circle-check'};
  F.forEach(f=>{const li=document.createElement('li');li.className=f.k;const sp=document.createElement('span');sp.textContent=f.t;li.append(window.ICON?ICON(ic[f.k]):'',sp);if(f.fix==='iso'){const b=document.createElement('button');b.textContent=T('Limpiar sueltos');b.style.marginLeft='8px';b.onclick=()=>{const r=fixIsolated();push();S.grid=r.out;all();toast(T('⟨⟩ píxeles sueltos limpiados').replace('⟨⟩',r.n));showCheck()};li.append(b)}ul.append(li)});
  $('chkDlg').classList.add('v');
}
$('bCheck').onclick=showCheck;$('bChkX').onclick=()=>$('chkDlg').classList.remove('v');
$('chkDlg').addEventListener('click',e=>{if(e.target.id==='chkDlg')$('chkDlg').classList.remove('v')});

/* ---------- pegar un proyecto JSON o un mapa de texto ---------- */
// Quita los bloques ``` que suelen agregar las IA y el texto que rodea al JSON.
function cleanPaste(s){
  s=String(s||'').replace(/^\uFEFF/,'').trim();
  const fence=s.match(/```[a-zA-Z]*\s*\n([\s\S]*?)```/);if(fence)s=fence[1].trim();
  if(!/^[{[]/.test(s)){const a=s.indexOf('{'),b=s.lastIndexOf('}');if(a>=0&&b>a&&/"map"\s*:/.test(s))s=s.slice(a,b+1)}
  return s;
}
const isProject=o=>{
  if(!o||typeof o!=='object'||Array.isArray(o))return false;
  if(!Array.isArray(o.map)&&Array.isArray(o.tileset?.tiles)&&Array.isArray(o.tileset.tiles[0]?.map))o.map=o.tileset.tiles[0].map; // la IA a veces omite "map"
  return Array.isArray(o.map);
};
// Pasa los colores pegados a la paleta actual sin cambiar los tiles que ya tienes.
// Devuelve un mapa letra pegada -> letra final.
function mergePalette(pal){
  const re=new Map();
  for(const p of pal){
    const hex=normHex(p.hex);if(!hex)continue;
    const same=S.pal.find(q=>q.s===p.s);
    if(same&&normHex(same.hex)===hex)continue;                 // misma letra y mismo color
    const twin=S.pal.find(q=>normHex(q.hex)===hex);
    if(twin){if(twin.s!==p.s)re.set(p.s,twin.s);continue}       // el color ya existe con otra letra
    const s=same?freeSym():p.s;                                // letra ocupada por otro color: una libre
    if(!s)continue;
    S.pal.push({s,hex,name:p.name||''});syncSyms();
    if(s!==p.s)re.set(p.s,s);
  }
  return re;
}
const rowsW=rows=>Math.max(0,...(rows||[]).map(r=>rowCells(r,Infinity).filter(ch=>!/\s/.test(ch)).length));
// Suma a la bandeja los tiles de un proyecto pegado (o su mapa, si no trae tileset).
function addToTray(o){
  const list=(o.tileset?.tiles?.length?o.tileset.tiles:[{name:o.ui?.name||'',map:o.map,w:o.tileW,h:o.tileH}])
    .filter(x=>Array.isArray(x.map)&&x.map.length)
    .map(x=>({name:String(x.name||''),map:x.map,w:x.w|0||(x.map===o.map?o.tileW|0:0)||rowsW(x.map),h:x.h|0||(x.map===o.map?o.tileH|0:0)||x.map.length}));
  if(!list.length)return T('No encontré tiles para añadir.');
  const ref=S.tiles[0]||list[0];
  const ok=list.filter(x=>x.w===ref.w&&x.h===ref.h),bad=list.length-ok.length;
  if(!ok.length)return T('La bandeja usa tiles de ⟨⟩×⟨⟩ y lo pegado mide ⟨⟩×⟨⟩.').replace('⟨⟩',ref.w).replace('⟨⟩',ref.h).replace('⟨⟩',list[0].w).replace('⟨⟩',list[0].h);
  push();
  const re=mergePalette(palIn(Array.isArray(o.palettes)&&o.palettes.length?o.palettes[Math.min(o.palettes.length-1,o.activePalette|0)].colors:o.palette));
  for(const x of ok){const g=fromRows(x.map,x.w,x.h).map(c=>re.get(c)||c);S.tiles.push({id:S.nextId++,w:x.w,h:x.h,grid:g,name:x.name})}
  S.sel=S.tiles.length-1;setRTab('tray');all();
  toast((ok.length===1?T('1 tile añadido a la bandeja'):T('⟨⟩ tiles añadidos a la bandeja').replace('⟨⟩',ok.length))+(bad?' · '+T('⟨⟩ de otro tamaño quedaron fuera').replace('⟨⟩',bad):''));
  return '';
}
// Lee texto pegado (por ejemplo, la respuesta de una IA): líneas de paleta «L = #A3C95B (nombre)»,
// títulos «// nombre» que separan tiles y filas «Fila 0: L L M …», «L L M …» o «LLM…».
function parsePasteText(raw){
  let s=String(raw||'').replace(/^\uFEFF/,'');
  const fences=[...s.matchAll(/```[a-zA-Z]*[^\n]*\n([\s\S]*?)```/g)].map(m=>m[1]);
  if(fences.length)s=fences.join('\n');
  const pal=[],tiles=[];let cur=null;
  const known=new Set(S.pal.map(p=>p.s).concat('.'));
  const close=()=>{if(cur&&cur.rows.length)tiles.push(cur);cur=null};
  for(const line0 of s.split(/\r?\n/)){
    const line=line0.trim();
    if(!line){if(cur&&cur.rows.length)close();continue}
    const pm=line.match(/^[-*•]?\s*(\S)\s*[=:]\s*#?([0-9a-f]{6}|[0-9a-f]{3})\b\s*(?:[(\-–—]\s*([^)]*?)\s*\)?)?\s*$/i);
    if(pm){pal.push({symbol:pm[1],hex:'#'+pm[2],name:(pm[3]||'').trim()});known.add(pm[1]);continue}
    const nm=line.match(/^(?:\/\/|#{1,6}\s|--\s|tile\s*:|pieza\s*:)\s*(.*)$/i);
    if(nm){close();cur={name:nm[1].replace(/[*_`]/g,'').trim(),rows:[]};continue}
    let r=line.replace(/^(?:(?:fila|filas|row|línea|linea|line|f|r)\s*)?#?\s*\d+\s*[:|]\s*/i,'');
    const fila=r!==line;
    const q=r.match(/^["'`](.*?)["'`]\s*,?$/);if(q)r=q[1];
    const tk=r.split(/\s+/).filter(Boolean);
    let row=null;
    if(tk.length>1&&tk.every(x=>chars(x).length===1))row=tk.join('');
    else if(tk.length===1&&chars(tk[0]).length>1&&(fila||chars(tk[0]).every(c=>known.has(c))))row=tk[0];
    else if(fila&&tk.length)row=tk.join('');
    if(row===null)continue;                       // texto suelto de la IA: se ignora
    if(!cur)cur={name:'',rows:[]};
    cur.rows.push(row);
  }
  close();
  return{pal,tiles};
}
// mode: 'add' suma a la bandeja; 'replace' abre lo pegado como proyecto nuevo.
// Devuelve '' si cargó bien, o el mensaje de error para mostrar.
function importPasted(raw,mode='add'){
  const s=cleanPaste(raw);if(!s)return T('Pega algo primero.');
  if(/^[{[]/.test(s)){
    let o;try{o=JSON.parse(s)}catch(err){return T('El JSON tiene un error:')+' '+String(err.message||err)}
    if(!isProject(o))return T('Ese JSON no es un proyecto de Text to Tile (le falta "map").');
    // si falta el tamaño, se deduce del mapa
    if(!(o.tileH|0))o.tileH=o.map.length;if(!(o.tileW|0))o.tileW=Math.max(1,rowsW(o.map));
    if(mode==='add')return addToTray(o);
    try{push();load(o);uiSync();all();toast(T('Proyecto pegado'));return ''}catch(err){return T('No pude cargar ese proyecto:')+' '+String(err.message||err)}
  }
  // no es JSON: se trata como mapa de texto
  const pt=parsePasteText(raw);
  if(!pt.tiles.length)return T('No encontré filas en ese mapa.');
  const proj={palette:pt.pal,map:pt.tiles[0].rows,tileset:{tiles:pt.tiles.map(x=>({name:x.name,map:x.rows}))}};
  if(mode==='add')return addToTray(proj);
  if(pt.tiles.length===1&&!pt.pal.length){push();$('txt').value=pt.tiles[0].rows.map(r=>chars(r).join(' ')).join('\n');setTab('tile');applyText();toast(T('Mapa de texto pegado'));return ''}
  // varios tiles o paleta propia: proyecto nuevo con la paleta actual más la pegada
  proj.palette=palOut(S.pal).concat(pt.pal.filter(p=>!S.pal.some(q=>q.s===p.symbol)));
  proj.tileW=rowsW(proj.map);proj.tileH=proj.map.length;
  try{push();load(proj);const re=mergePalette(palIn(pt.pal));if(re.size){S.tiles.forEach(tl=>tl.grid=tl.grid.map(c=>re.get(c)||c));S.frames=S.frames.map(g=>g.map(c=>re.get(c)||c))}uiSync();all();toast(T('Proyecto pegado'));return ''}catch(err){return T('No pude cargar ese proyecto:')+' '+String(err.message||err)}
}
function openPaste(){
  $('pasteErr').textContent='';$('pasteTxt').value='';$('paste').classList.add('v');$('pasteTxt').focus();
  try{navigator.clipboard?.readText?.().then(c=>{const s=cleanPaste(c);if(s&&!$('pasteTxt').value&&(/^[{[]/.test(s)||/fila|row/i.test(s))){$('pasteTxt').value=c;$('pasteTxt').select()}}).catch(()=>{})}catch(e){}
}
const closePaste=()=>$('paste').classList.remove('v');
$('bPaste').onclick=openPaste;$('bPasteX').onclick=closePaste;
const pasteGo=mode=>{const m=importPasted($('pasteTxt').value,mode);if(m)$('pasteErr').textContent=m;else closePaste()};
$('bPasteGo').onclick=()=>pasteGo('add');$('bPasteRep').onclick=()=>pasteGo('replace');
$('pasteTxt').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('bPasteGo').click()}});
$('paste').addEventListener('click',e=>{if(e.target.id==='paste')closePaste()});
$('bOpenTop').onclick=()=>$('bOpen').click();
// Ctrl+V fuera de los cuadros de texto: si lo copiado es un proyecto JSON, sus tiles se suman a la bandeja.
document.addEventListener('paste',e=>{
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;
  const s=cleanPaste(e.clipboardData?.getData('text'));if(!/^[{[]/.test(s))return;
  e.preventDefault();const m=importPasted(s,'add');if(m)toast(m);
});
/* ---------- pedir un tile a una IA ---------- */
function aiPrompt(){
  const en=(window.I18N&&window.I18N.lang)==='en',X=(es,eng)=>en?eng:es;
  const what=$('aiWhat').value.trim()||X('un tile de suelo para un juego de plataformas 2D','a ground tile for a 2D platformer');
  const kind=$('aiKind').value,n=Math.max(2,Math.min(12,$('aiN').value|0||4)),mine=$('aiPal').value==='mine'&&S.pal.length>0;
  const nc=Math.max(3,Math.min(16,$('aiNC').value|0||6)),json=$('aiFmt').value==='json',seam=$('aiSeam').checked;
  const W=S.w,H=S.h,L=[],sprite=kind==='object'||kind==='char';
  const count={tile:1,terrain:9,vars:n,anim:n,object:1,char:n}[kind];
  const syms=mine?S.pal.map(p=>p.s):[],allowed=mine?syms.concat('.').map(c=>`«${c}»`).join(' '):'';
  const ex=mine&&syms.length>1?[syms[0],syms[1]]:['A','B'];
  const exRows=[`${ex[0]} ${ex[0]} ${ex[1]}`,`${ex[0]} ${ex[1]} .`,`${ex[1]} . .`];
  const thing={tile:X('un tile','a tile'),terrain:X('un set de terreno de 9 piezas','a 9-piece terrain set'),vars:X(`${n} variantes de un mismo tile`,`${n} variants of one tile`),anim:X(`un tile animado de ${n} cuadros`,`an animated tile with ${n} frames`),object:X('un objeto o decoración (sprite)','an object or decoration sprite'),char:X(`un personaje con ${n} cuadros de animación`,`a character with ${n} animation frames`)}[kind];
  L.push(X(`Eres un artista experto en pixel art. Dibuja ${thing} para un juego 2D: ${what}.`,`You are an expert pixel artist. Draw ${thing} for a 2D game: ${what}.`),'');
  // --- reglas que no se pueden romper
  L.push(X('REGLAS OBLIGATORIAS (si rompes una, la respuesta no sirve):','MANDATORY RULES (breaking any of them makes the answer useless):'));
  let r=1;const R=t=>L.push(`${r++}. ${t}`);
  R(X(`Cada tile mide EXACTAMENTE ${W} × ${H}: ${H} filas, y cada fila tiene EXACTAMENTE ${W} símbolos.`,`Every tile is EXACTLY ${W} × ${H}: ${H} rows, and every row has EXACTLY ${W} symbols.`));
  R(X('Cada símbolo es UN solo carácter. Sepáralos con UN espacio. Nada de comas, comillas, números ni comentarios dentro de las filas.','Each symbol is ONE single character. Separate them with ONE space. No commas, quotes, numbers or comments inside the rows.'));
  if(mine)R(X(`Usa SOLO estos símbolos: ${allowed}. Las mayúsculas y minúsculas son símbolos distintos. «.» es transparente.`,`Use ONLY these symbols: ${allowed}. Uppercase and lowercase are different symbols. "." is transparent.`));
  else R(X(`Propón ${nc} colores como máximo. Cada uno con UNA letra mayúscula distinta (A–Z), su código hex de 6 dígitos (#RRGGBB) y un nombre corto. En las filas usa solo esas letras y «.» para lo transparente.`,`Propose at most ${nc} colors. Each with ONE different uppercase letter (A–Z), its 6-digit hex code (#RRGGBB) and a short name. In the rows use only those letters and "." for transparent.`));
  R(X(`Entrega EXACTAMENTE ${count} tile${count>1?'s':''}, ni más ni menos.`,`Give EXACTLY ${count} tile${count>1?'s':''}, no more and no less.`));
  R(X('Responde SOLO con un bloque de código. Nada de texto antes ni después, ni explicaciones, ni «aquí tienes».','Reply ONLY with one code block. No text before or after, no explanations, no "here you go".'));
  R(X('No dejes trabajo a medias: nada de «...», «etc.» ni filas resumidas. Escribe todas las filas completas.','Do not leave work unfinished: no "...", "etc." or summarized rows. Write every row in full.'));
  L.push('');
  // --- estilo
  L.push(X('ESTILO:','STYLE:'));
  const st=[X('La luz viene de arriba a la izquierda: lo que mira hacia la luz es más claro y la sombra va abajo a la derecha.','Light comes from the top left: what faces the light is lighter and the shadow goes to the bottom right.'),
    X('Máximo 3 o 4 tonos por material, ordenados de claro a oscuro. Nada de sombreado de almohada (oscurecer todos los bordes por igual).','At most 3 or 4 shades per material, ordered from light to dark. No pillow shading (darkening every edge equally).'),
    X('Formas grandes y claras primero; pocos detalles. Evita píxeles sueltos de un color distinto y el ruido al azar.','Big clear shapes first; few details. Avoid single stray pixels of a different color and random noise.')];
  if(seam&&!sprite&&kind!=='terrain')st.push(X(`Debe repetirse sin cortes: la columna ${W-1} continúa en la columna 0, y la fila ${H-1} continúa en la fila 0. Revisa que los bordes opuestos encajen.`,`It must tile without seams: column ${W-1} continues into column 0, and row ${H-1} continues into row 0. Check that opposite edges match.`));
  if(kind==='terrain')st.push(X('Las 9 piezas van en este orden: esquina superior izquierda, borde superior, esquina superior derecha, borde izquierdo, centro, borde derecho, esquina inferior izquierda, borde inferior, esquina inferior derecha.','The 9 pieces go in this order: top left corner, top edge, top right corner, left edge, center, right edge, bottom left corner, bottom edge, bottom right corner.'),
    X('Las piezas encajan entre sí: el borde de una continúa en la siguiente. El centro se repite sin cortes en las 4 direcciones. Lo que queda fuera del terreno es «.».','The pieces fit together: one piece’s edge continues into the next. The center repeats without seams in all 4 directions. Whatever is outside the terrain is ".".'));
  if(kind==='vars')st.push(X(`Las ${n} variantes tienen el mismo estilo, colores y bordes; solo cambian detalles, para mezclarlas sin que se note.`,`The ${n} variants share the same style, colors and edges; only details change, so they can be mixed unnoticed.`));
  if(kind==='anim')st.push(X(`Los ${n} cuadros son el mismo tile; de uno al siguiente cambian pocos píxeles, y el último vuelve al primero sin saltos.`,`The ${n} frames are the same tile; only a few pixels change from one to the next, and the last leads back into the first smoothly.`));
  if(sprite)st.push(X('Fondo transparente («.»). Deja al menos 1 píxel transparente alrededor del dibujo.','Transparent background ("."). Leave at least 1 transparent pixel around the drawing.'),
    X('Contorno de 1 píxel con el tono más oscuro de cada material (no negro puro).','A 1-pixel outline using the darkest shade of each material (not pure black).'),
    X(`El dibujo se apoya en la fila ${H-1}: sus píxeles más bajos tocan esa fila.`,`The drawing rests on row ${H-1}: its lowest pixels touch that row.`));
  if(kind==='char')st.push(X(`Los ${n} cuadros son el mismo personaje (por ejemplo caminando o quieto): mismo tamaño, colores y posición de los pies; solo cambian las partes que se mueven.`,`The ${n} frames are the same character (for example walking or idle): same size, colors and foot position; only the moving parts change.`));
  st.forEach(t=>L.push('- '+t));L.push('');
  if(mine){L.push(X('PALETA (usa solo estas letras):','PALETTE (use only these letters):'));S.pal.forEach(p=>L.push(`${p.s} = ${p.hex}${p.name?' ('+p.name+')':''}`));L.push('')}
  // --- formato con ejemplo
  L.push(X('FORMATO EXACTO DE LA RESPUESTA:','EXACT ANSWER FORMAT:'));
  if(json){
    L.push(X('Un bloque ```json con JSON válido: sin comentarios, sin comas al final y con comillas dobles.','One ```json block with valid JSON: no comments, no trailing commas, double quotes only.'));
    L.push(X(`Ejemplo de la FORMA (es de 3 × 3; el tuyo es de ${W} × ${H}):`,`Example of the SHAPE (it is 3 × 3; yours is ${W} × ${H}):`),'```json','{',
      mine?`  "palette": [ {"symbol": "${ex[0]}", "hex": "${S.pal[0].hex}", "name": "${S.pal[0].name||''}"} ],`:`  "palette": [ {"symbol": "A", "hex": "#5B8C3E", "name": "${X('musgo','moss')}"}, {"symbol": "B", "hex": "#2E4F27", "name": "${X('sombra','shadow')}"} ],`,
      '  "tileset": { "tiles": [','    {"name": "'+X('nombre de la pieza','piece name')+'", "map": [',...exRows.map((row,i)=>`      "${row}"${i<2?',':''}`),'    ]}','  ] }','}','```');
    L.push(X(`En tu respuesta cada "map" tiene ${H} textos de ${W} símbolos, y "tiles" tiene ${count} elemento${count>1?'s':''}.`,`In your answer each "map" has ${H} strings of ${W} symbols, and "tiles" has ${count} item${count>1?'s':''}.`));
  }else{
    L.push(X('Un solo bloque ``` de texto. '+(mine?'':'Primero la paleta, una línea por color. ')+'Luego cada tile empieza con una línea «// nombre» y sigue con sus filas numeradas desde 0.','One single ``` text block. '+(mine?'':'First the palette, one line per color. ')+'Then each tile starts with a line "// name" followed by its rows numbered from 0.'));
    L.push(X(`Ejemplo de la FORMA (es de 3 × 3; el tuyo es de ${W} × ${H}):`,`Example of the SHAPE (it is 3 × 3; yours is ${W} × ${H}):`),'```');
    if(!mine)L.push(`A = #5B8C3E (${X('musgo','moss')})`,`B = #2E4F27 (${X('sombra','shadow')})`);
    L.push('// '+X('nombre de la pieza','piece name'),...exRows.map((row,i)=>`${X('Fila','Row')} ${i}: ${row}`),'```');
    L.push(X(`En tu respuesta cada tile va de «Fila 0:» a «Fila ${H-1}:» y cada fila tiene ${W} símbolos.`,`In your answer each tile goes from "Row 0:" to "Row ${H-1}:" and each row has ${W} symbols.`));
  }
  L.push('');
  // --- revisión antes de responder
  L.push(X('ANTES DE RESPONDER, REVISA:','BEFORE ANSWERING, CHECK:'));
  [X(`¿Hay ${count} tile${count>1?'s':''}?`,`Are there ${count} tile${count>1?'s':''}?`),
   X(`¿Cada tile tiene ${H} filas y cada fila ${W} símbolos? Cuéntalos fila por fila.`,`Does each tile have ${H} rows and each row ${W} symbols? Count them row by row.`),
   X('¿Todos los símbolos están en la paleta (o son «.»)?','Are all symbols in the palette (or ".")?'),
   X('¿La respuesta es solo el bloque de código, sin texto extra?','Is the answer only the code block, with no extra text?')].forEach(t=>L.push('- '+t));
  L.push(X('Si algo no cumple, corrígelo antes de responder.','If anything fails, fix it before answering.'));
  return L.join('\n');
}
function aiUpdate(){
  const kind=$('aiKind').value;$('aiN').closest('label').hidden=!(kind==='vars'||kind==='anim'||kind==='char');$('aiSeam').closest('label').hidden=kind==='object'||kind==='char';
  $('aiNC').closest('label').hidden=$('aiPal').value!=='new';
  $('aiInfo').textContent=T('Tamaño del tile: ⟨⟩×⟨⟩ · ⟨⟩ colores en tu paleta').replace('⟨⟩',S.w).replace('⟨⟩',S.h).replace('⟨⟩',S.pal.length)+(S.w*S.h>1024?' · '+T('en tiles grandes las IA se equivocan más: si falla, prueba con 16×16'):'');
  $('aiOut').value=aiPrompt();
}
['aiWhat','aiKind','aiN','aiPal','aiNC','aiFmt','aiSeam'].forEach(id=>$(id).addEventListener('input',aiUpdate));
$('bAI').onclick=()=>{$('aiDlg').classList.add('v');aiUpdate();$('aiWhat').focus()};
const closeAI=()=>$('aiDlg').classList.remove('v');
$('bAIX').onclick=closeAI;$('aiDlg').addEventListener('click',e=>{if(e.target.id==='aiDlg')closeAI()});
$('bAICopy').onclick=()=>copy($('aiOut').value,T('Pedido para la IA'));
$('bAIPaste').onclick=()=>{closeAI();openPaste()};
document.addEventListener('dragover',e=>e.preventDefault());
document.addEventListener('drop',async e=>{const f=e.dataTransfer?.files?.[0];if(!f)return;e.preventDefault();if(/\.json$/i.test(f.name)){try{push();load(JSON.parse(await f.text()));uiSync();all();toast('Proyecto cargado')}catch(err){toast('Ese JSON no es un proyecto válido')}}else if(/\.(txt|md)$/i.test(f.name)){$('txt').value=await f.text();applyText()}else if(/\.(png|gif|webp|bmp|jpe?g)$/i.test(f.name)){openImport(f)}});

/* ---------- menú contextual ----------
   El clic derecho no abre el menú del navegador (Recargar, Inspeccionar…), salvo en los
   cuadros de texto, donde sirve para copiar, cortar y pegar. */
document.addEventListener('contextmenu',e=>{
  const el=e.target;
  if(el.closest&&el.closest('textarea,input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),[contenteditable="true"]'))return;
  e.preventDefault();
});

/* ---------- teclado ---------- */
document.addEventListener('keydown',e=>{
  // en la pantalla de inicio o en un diálogo de proyecto, los atajos del editor no corren
  if(!$('home').hidden||document.querySelector('.pjDlg:not([hidden])')){if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='o'&&!$('home').hidden){e.preventDefault();$('bOpen').click()}return}
  if(e.key==='Escape'){closeTrayBig();$('help').classList.remove('v');$('about').classList.remove('v');closePaste();closeAI();$('chkDlg').classList.remove('v');closeImp()}
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='o'){e.preventDefault();$('bOpen').click();return}
  if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='v'){e.preventDefault();openPaste();return}
  const tg=e.target.tagName;if(/INPUT|TEXTAREA|SELECT/.test(tg))return;
  const k=e.key.toLowerCase();
  if(e.key==='Escape'&&S.tool==='paste'){setTool('sel');return}
  if(e.key==='Escape'&&sel){sel=null;selBar();draw();return}
  if(S.tool==='sel'||S.tool==='paste'){
    if((e.ctrlKey||e.metaKey)&&k==='c'&&sel){e.preventDefault();selCopy(false);return}
    if((e.ctrlKey||e.metaKey)&&k==='x'&&sel){e.preventDefault();selCopy(true);return}
    if((e.ctrlKey||e.metaKey)&&k==='v'&&!e.shiftKey&&clip){e.preventDefault();startPaste();return}
    if((e.ctrlKey||e.metaKey)&&k==='a'){e.preventDefault();sel={x0:0,y0:0,x1:S.w-1,y1:S.h-1};selBar();draw();return}
    if((e.key==='Delete'||e.key==='Backspace')&&sel){e.preventDefault();selDelete();return}
  }
  if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();e.shiftKey?doRedo():doUndo();return}
  if((e.ctrlKey||e.metaKey)&&k==='y'){e.preventDefault();doRedo();return}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(k==='s')setTool('sel');else if(k==='b')setTool('pen');else if(k==='e')setTool('eraser');else if(k==='g')setTool('fill');else if(k==='i')setTool('pick');else if(k==='l')setTool('line');else if(k==='r')setTool('rect');else if(k==='o')setTool('ellipse');else if(k==='u')setTool('lighten');else if(k==='k')setTool('stamp');else if(k==='d')setTool('dither');else if(k==='j')setTool('darken');else if(k==='w')$('bWrap').click();else if(k==='v')setView(S.view==='luz'?'color':'luz');else if(k==='m')$('bMirH').click();else if(k==='n')$('bMirV').click();
  else if(k==='+'||k==='=')setZoom(S.zoom+2);else if(k==='-')setZoom(S.zoom-2);
  else if(k==='0'){setActive('.');setTool('eraser')}
  else if(k===','&&S.frames.length>1)useFrame(S.fi-1);else if(k==='.'&&S.frames.length>1)useFrame(S.fi+1);
  else if(k==='['&&S.sets.length>1)useSet(S.si-1);else if(k===']'&&S.sets.length>1)useSet(S.si+1);
  else if(S.view==='luz'&&/^[1-5]$/.test(k)){pickLevel(+k-1)}
  else if(/^[1-9]$/.test(k)&&S.pal[+k-1]){setActive(S.pal[+k-1].s);if(S.tool==='eraser')setTool('pen')}
});
$('bHelp').onclick=()=>$('help').classList.add('v');$('bHelpX').onclick=()=>$('help').classList.remove('v');
$('help').onclick=e=>{if(e.target.id==='help')$('help').classList.remove('v')};

/* ---------- pestañas ---------- */
const AUTOTILE=true; // pestaña «Terreno»: set de 16 piezas y pincel de terreno
function setTab(tb){if(!['tile','scene'].concat(AUTOTILE?['auto']:[]).includes(tb))tb='tile';S.tab=tb;document.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==tb);document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tb));if(tb==='scene'){setRTab('tray');renderScene()}if(tb==='tile')draw();persist()}
function setRTab(tb){if(!['tray','vars','exp'].includes(tb))tb='tray';S.rtab=tb;document.querySelectorAll('[data-rpanel]').forEach(p=>p.hidden=p.dataset.rpanel!==tb);document.querySelectorAll('[data-rtab]').forEach(b=>b.classList.toggle('on',b.dataset.rtab===tb));persist()}
$('ctabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab)};
$('rtabs').onclick=e=>{const b=e.target.closest('[data-rtab]');if(b)setRTab(b.dataset.rtab)};
const TABOF={boxScene:['scene'],boxTray:[null,'tray'],boxExp:[null,'exp'],boxTxt:['tile'],wrap:['tile']};

/* ---------- guía y proyectos base ---------- */
const STEPS=[
 ['boxPal','Cada color tiene una <b>letra</b>. Cambia un color y todo el dibujo se recolorea; prueba otra paleta con las flechas de «Paletas».'],
 ['boxTxt','El tile es un <b>mapa de letras</b>. Cambia algunas letras y pulsa «Pintar en el lienzo».'],
 ['wrap','<b>Retoca a mano</b>: clic pinta con el color activo, clic derecho borra. Ctrl+Z deshace.'],
 ['prevBox','La <b>vista previa</b> repite el tile (3×3 o 1×3) para ver si encaja sin costuras.'],
 ['boxTray','Guarda tiles en la <b>bandeja</b>: forman la hoja (tileset) que usará tu juego.'],
 ['boxScene','Arma un <b>nivel de prueba</b>: elige un tile en la bandeja y haz clic en la escena para colocarlo.'],
 ['boxExp','<b>Exporta</b> PNG o el paquete para Flame/Tiled, y guarda tu proyecto en .json.']];
$('guideSteps').innerHTML=STEPS.map(([id,txt],i)=>`<li><b class="n">${i+1}</b><span>${txt}<br><button data-go="${id}">Ver dónde</button></span></li>`).join('');
$('guideSteps').onclick=e=>{const id=e.target.dataset.go;if(!id)return;const tm=TABOF[id];if(tm){if(tm[0])setTab(tm[0]);if(tm[1])setRTab(tm[1])}const el=$(id);el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')};
function showGuide(v){$('guide').hidden=!v;try{localStorage.setItem(LSKEY+'-guide',v?'1':'0')}catch(e){}}
$('bGuide').onclick=()=>{showGuide(true);$('guide').scrollIntoView({behavior:'smooth',block:'start'})};
$('bGuideX').onclick=()=>showGuide(false);
function resetState(){S.mats=null;S.lay=null;S._tgt=null;S.ref=null;setRef(null);S.wrap=false;S.frames=[[]];S.fi=0;S.anims=[];S.terrains=[];S.tiles=[];S.sel=-1;S.nextId=1;S.cols=4;S.play=false;S.onion=false;S.scene={w:12,h:6,cells:[]};S.mirror={h:false,v:false};S.tool='pen';S.active='M';vars=[];atLast=null;$('atSet').innerHTML='';$('atPick').hidden=true;$('atDemo').hidden=true;$('atAdd').disabled=true;$('atInfo').textContent=''}
// «Ejemplo» y «Nuevo»: ver el bloque de proyectos más abajo

/* ---------- acerca de, versión y enlaces ---------- */
const APP_VERSION='0.3.1';

/* ---------- actualizaciones automáticas (solo en la app instalada) ---------- */
// Busca latest.json del último release. Solo funciona si la versión instalada
// trae la clave pública del actualizador (ver README → Actualizaciones automáticas).
async function checkUpdates(manual){
  if(!TAURI?.updater){if(manual)toast(T('Las actualizaciones automáticas solo funcionan en la app instalada.'));return}
  let on=false;try{on=await TAURI.core.invoke('updates_enabled')}catch(e){}
  if(!on){if(manual)toast(T('Esta versión todavía no trae las actualizaciones automáticas activadas.'));return}
  try{try{localStorage.setItem('text-to-tile-upd',String(Date.now()))}catch(e){}
    const u=await TAURI.updater.check();
    if(!u){if(manual)toast(T('Ya tienes la última versión (⟨⟩).').replace('⟨⟩',APP_VERSION));return}
    showUpdate(u);
  }catch(e){if(manual)toast(T('No pude buscar actualizaciones:')+' '+String(e?.message||e))}
}
function showUpdate(u){
  const b=$('upd');$('updTxt').textContent=T('Hay una versión nueva: ⟨⟩ (tienes la ⟨⟩).').replace('⟨⟩',u.version).replace('⟨⟩',APP_VERSION);b.hidden=false;
  $('bUpdLater').onclick=()=>{b.hidden=true};
  $('bUpdGo').onclick=async()=>{
    $('bUpdGo').disabled=$('bUpdLater').disabled=true;let total=0,got=0;persist();
    try{await u.downloadAndInstall(ev=>{if(ev.event==='Started')total=ev.data.contentLength||0;else if(ev.event==='Progress'){got+=ev.data.chunkLength;$('updTxt').textContent=T('Descargando… ⟨⟩%').replace('⟨⟩',total?Math.round(got*100/total):'…')}else if(ev.event==='Finished')$('updTxt').textContent=T('Instalando…')});
      await TAURI.process.relaunch();
    }catch(e){$('updTxt').textContent=T('No se pudo actualizar:')+' '+String(e?.message||e);$('bUpdGo').disabled=$('bUpdLater').disabled=false}
  };
}
$('bUpd').onclick=()=>checkUpdates(true);

/* ---------- manual en PDF ---------- */
// En la app instalada el manual viene dentro del instalador; en la web se abre el de GitHub.
const MANUAL_WEB={es:'https://github.com/salvamn/text-to-tile/blob/main/docs/manual/Manual-Text-to-Tile.pdf',en:'https://github.com/salvamn/text-to-tile/blob/main/docs/manual/Text-to-Tile-Manual-en.pdf'};
async function openManual(){
  const en=(window.I18N&&window.I18N.lang)==='en',url=MANUAL_WEB[en?'en':'es'];
  if(TAURI){
    try{await TAURI.core.invoke('open_manual',{en});return}catch(e){}
    try{await TAURI.opener.openUrl(url);return}catch(e){return toast(T('No pude abrir el manual.'))}
  }
  window.open(url,'_blank','noopener');
}
document.querySelectorAll('.bManual').forEach(b=>b.onclick=openManual);
$('bUpd').hidden=!TAURI;
// una vez al día, al abrir la app
setTimeout(()=>{let last=0;try{last=+localStorage.getItem('text-to-tile-upd')||0}catch(e){}if(Date.now()-last>864e5)checkUpdates(false)},4000);
function setVer(v){$('appVer').textContent='v'+v;$('aboutVer').textContent=v;$('homeVer').textContent=v}
setVer(APP_VERSION);
$('atName').value=T($('atName').value);TAURI?.app?.getVersion?.().then(setVer).catch(()=>{});
$('bAbout').onclick=()=>$('about').classList.add('v');$('bAboutX').onclick=()=>$('about').classList.remove('v');
$('about').onclick=e=>{if(e.target.id==='about')$('about').classList.remove('v')};
// en escritorio, los enlaces web se abren en el navegador del sistema
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="http"]');if(!a||!TAURI)return;e.preventDefault();TAURI.opener.openUrl(a.href).catch(()=>toast('No se pudo abrir '+a.href))});

addEventListener('beforeunload',()=>{try{localStorage.setItem(LSKEY,JSON.stringify(serialize()))}catch(e){}});








/* ---------- variantes mezcladas y revisor de costuras ---------- */
// Los tiles con el mismo «grupo de variantes» se reemplazan entre sí al azar en la escena.
function vgOf(id){const t=S.tiles.find(x=>x.id===id);return t?.vg?S.tiles.filter(x=>x.vg===t.vg).map(x=>x.id):null}
// azar estable por celda: la misma celda elige siempre la misma variante
function cellHash(i,seed){let h=(i+1)*2654435761^((seed|0)+0x9e3779b9);h=Math.imul(h^(h>>>15),2246822519);h=Math.imul(h^(h>>>13),3266489917);return((h^(h>>>16))>>>0)/4294967296}
function mixPick(id,i){if(!S.scMix||!id)return id;const g=vgOf(id);return g&&g.length>1?g[Math.floor(cellHash(i,S.scSeed)*g.length)]:id}
$('inVG').onchange=()=>{const t=S.tiles[S.sel];if(!t)return;push();t.vg=$('inVG').value.trim().slice(0,24);renderTray();renderScene();persist()};
$('ckScMix').onchange=e=>{S.scMix=e.target.checked;push();if(S.scMix)remixScene();else applyTerrains();renderScene();persist()};
$('bScRemix').onclick=()=>{push();S.scSeed=(S.scSeed|0)+1;remixScene();renderScene();persist()};
// vuelve a elegir variantes en toda la escena (las celdas de terreno las resuelve applyTerrains)
function remixScene(){const s=S.scene;applyTerrains();for(let i=0;i<s.w*s.h;i++){if(s.terr[i]<0&&s.cells[i])s.cells[i]=mixPick(baseOf(s.cells[i]),i);if(s.deco[i])s.deco[i]=mixPick(baseOf(s.deco[i]),i)}}
function baseOf(id){const g=vgOf(id);return g?g[0]:id}
// costura entre dos tiles: cuánto cambia el color al cruzar el borde, comparado con lo que
// cambia entre columnas (o filas) vecinas dentro de cada tile
function seamScore(A,B,horiz){
  if(!A||!B||A.w!==B.w||A.h!==B.h||A.w<2||A.h<2)return 0;const pm=palMap(),W=A.w,H=A.h,d=(a,b)=>{const p=pm.get(a),q=pm.get(b);return p&&q?Math.sqrt(dist(p.hex,q.hex)):null};
  // cambio típico entre columnas (o filas) vecinas dentro de los dos tiles
  let inner=0,ni=0;for(const T of[A,B])for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=T.grid[y*W+x];const n=horiz?(x+1<W?T.grid[y*W+x+1]:null):(y+1<H?T.grid[(y+1)*W+x]:null);if(n==null)continue;const v=d(c,n);if(v!=null){inner+=v;ni++}}
  let seam=0,n=0;const N=horiz?H:W;
  for(let k=0;k<N;k++){const v=d(horiz?A.grid[k*W+W-1]:A.grid[(H-1)*W+k],horiz?B.grid[k*W]:B.grid[k]);if(v!=null){seam+=v;n++}}
  if(n<Math.max(2,N/3)||!ni)return 0;seam/=n;inner/=ni;return seam>40&&seam>inner*2.2+20?seam/(inner+20):0;
}

// Regla de Y: la línea donde termina el material de arriba (el pasto) y empieza el de abajo
// (la tierra), y la silueta de arriba, tienen que quedar a la misma altura en los dos lados de
// cada unión. Si no, al poner piezas juntas el pasto «salta» un píxel.
function matIdxFn(){
  if(S.mats&&S.mats.length)return s=>matOf(s);
  const keep=S.mats;proposeMats();const ms=S.mats;S.mats=keep;return s=>ms.findIndex(m=>m.syms.includes(s));
}
function yEdge(t,right,mi){
  const W=t.w,H=t.h,x=right?W-1:0;let top=-1;
  for(let y=0;y<H;y++)if(t.grid[y*W+x]!=='.'){top=y;break}
  if(top<0)return null;
  const m0=mi(t.grid[top*W+x]);let line=null;
  for(let y=top+1;y<H;y++){const c=t.grid[y*W+x];if(c==='.')break;if(mi(c)!==m0){line=y;break}}
  return{top,line};
}
// diferencia de altura entre el lado derecho de A y el izquierdo de B
function yGap(A,B,mi){
  if(!A||!B||A.h!==B.h)return null;const a=yEdge(A,true,mi),b=yEdge(B,false,mi);if(!a||!b)return null;
  if(a.line!=null&&b.line!=null&&a.line!==b.line)return{what:'line',a:a.line,b:b.line};
  if(a.top!==b.top&&(a.top>0||b.top>0))return{what:'top',a:a.top,b:b.top};
  return null;
}
function yMsg(g,ia,ib){const k=g.what==='line'?T('la línea del pasto'):T('el borde de arriba');
  return (ia===ib?T('Tile ⟨⟩: ⟨⟩ queda en y=⟨⟩ a la derecha y en y=⟨⟩ a la izquierda'):T('Tiles ⟨⟩ → ⟨⟩: ⟨⟩ queda en y=⟨⟩ y sigue en y=⟨⟩')).replace('⟨⟩',ia).replace('⟨⟩',ia===ib?k:ib).replace('⟨⟩',ia===ib?g.a:k).replace('⟨⟩',ia===ib?g.b:g.a).replace('⟨⟩',g.b)}
// las uniones que se tocan de lado en un set de terreno
const Y_PAIRS=[['TL','T'],['T','T'],['T','TR'],['TL','TR'],['FL','FC'],['FC','FC'],['FC','FR'],['FL','FR']];
function yRuleReport(){
  const mi=matIdxFn(),ts=S.tiles,ix=new Map(ts.map((t,i)=>[t.id,i])),out=[],seen=new Set();
  const chk=(a,b)=>{if(!a||!b)return;const key=a.id+'>'+b.id;if(seen.has(key))return;seen.add(key);const g=yGap(a,b,mi);if(g)out.push(yMsg(g,ix.get(a.id),ix.get(b.id)))};
  // contra sí mismo solo cuenta la línea del pasto: una esquina tiene la silueta distinta a cada lado a propósito
  ts.forEach(a=>{const g=yGap(a,a,mi);if(g&&g.what==='line'){seen.add(a.id+'>'+a.id);out.push(yMsg(g,ix.get(a.id),ix.get(a.id)))}});
  ts.forEach(a=>{if(a.vg)ts.forEach(b=>{if(b!==a&&b.vg===a.vg)chk(a,b)})});
  const byId=new Map(ts.map(t=>[t.id,t])),fam=id=>(vgOf(id)||[id]).map(i=>byId.get(i));
  (S.terrains||[]).forEach(tr=>{if(tr.kind!=='set')return;Y_PAIRS.forEach(([p,q])=>{const A=tr.map[p],B=tr.map[q];if(A&&B)fam(A).forEach(a=>fam(B).forEach(b=>chk(a,b)))})});
  return out;
}
// revisa la escena: cada par de celdas vecinas (también las variantes y las del terreno)
function sceneSeams(){
  const s=S.scene,byId=new Map(S.tiles.map(t=>[t.id,t])),out=[],mi=matIdxFn();
  for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const i=y*s.w+x,a=byId.get(s.cells[i]);if(!a)continue;
    if(x+1<s.w){const b=byId.get(s.cells[i+1]);const sc=seamScore(a,b,true);if(sc)out.push({x,y,h:true,sc});else if(yGap(a,b,mi))out.push({x,y,h:true,sc:1,y:true})}
    if(y+1<s.h){const b=byId.get(s.cells[i+s.w]);const sc=seamScore(a,b,false);if(sc)out.push({x,y,h:false,sc})}}
  return out;
}
$('ckScSeam').onchange=e=>{S.scSeams=e.target.checked;renderScene();if(S.scSeams){const n=sceneSeams().length;toast(n?T('⟨⟩ costuras se notan en la escena (marcadas en rojo)').replace('⟨⟩',n):T('No se notan costuras entre los tiles de la escena'))}persist()};
// revisor de la bandeja: cada tile contra sí mismo y contra sus variantes, en tira y apilado
$('bSeamCheck').onclick=()=>{
  const res=[],ts=S.tiles;
  ts.forEach((a,i)=>{if(seamScore(a,a,true))res.push(T('Tile ⟨⟩ no empalma consigo mismo hacia los lados').replace('⟨⟩',i));if(seamScore(a,a,false))res.push(T('Tile ⟨⟩ no empalma consigo mismo hacia abajo').replace('⟨⟩',i));
    if(a.vg)ts.forEach((b,j)=>{if(j<=i||b.vg!==a.vg)return;if(seamScore(a,b,true)||seamScore(b,a,true))res.push(T('Las variantes ⟨⟩ y ⟨⟩ no empalman entre sí hacia los lados').replace('⟨⟩',i).replace('⟨⟩',j));if(seamScore(a,b,false)||seamScore(b,a,false))res.push(T('Las variantes ⟨⟩ y ⟨⟩ no empalman entre sí hacia abajo').replace('⟨⟩',i).replace('⟨⟩',j))})});
  yRuleReport().forEach(m=>res.push(m));
  const sc=sceneSeams().length;if(sc)res.push(T('En la escena hay ⟨⟩ costuras que se notan: activa «Marcar costuras» para verlas').replace('⟨⟩',sc));
  $('seamOut').innerHTML=res.length?res.slice(0,30).map(r=>`<li>${esc(r)}</li>`).join('')+(res.length>30?`<li>${esc(T('… y ⟨⟩ más').replace('⟨⟩',res.length-30))}</li>`:''):`<li class="ok">${esc(T('Todo empalma: los tiles se repiten sin cortes en tira y apilados, las variantes encajan entre sí y la línea del pasto queda a la misma altura en cada unión.'))}</li>`;
};

/* ---------- cortar un dibujo grande en tiles y hoja de cuadros ---------- */
$('bCut').onclick=()=>{
  const n=+$('cutSz').value,g=S.frames[S.fi],cols=Math.ceil(S.w/n),rows=Math.ceil(S.h/n);
  if(cols*rows<2)return toast(T('El dibujo cabe en un solo tile de ⟨⟩×⟨⟩: agrándalo o elige un corte más chico').replace('⟨⟩',n).replace('⟨⟩',n));
  push();const cells=[],base=$('inName').value||S.name||T('pieza');let made=0;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const grid=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=c*n+x,Y=r*n+y;grid.push(X<S.w&&Y<S.h?g[Y*S.w+X]:'.')}
    if(grid.every(v=>v==='.')){cells.push(0);continue}const id=S.nextId++;S.tiles.push({id,w:n,h:n,grid,name:`${base} ${c+1}-${r+1}`});cells.push(id);made++}
  S.scene.stamps=S.scene.stamps||[];const name=T('Sello')+' '+base;S.scene.stamps.push({name,w:cols,h:rows,cells,deco:Array(cols*rows).fill(0)});
  S.sel=S.tiles.length-1;all();renderScene();toast(T('⟨⟩ tiles nuevos en la bandeja y el sello «⟨⟩» para la escena').replace('⟨⟩',made).replace('⟨⟩',name));
};
function framesSheet(s){const n=S.frames.length,c=document.createElement('canvas');c.width=S.w*n*s;c.height=S.h*s;const x=c.getContext('2d');x.imageSmoothingEnabled=false;S.frames.forEach((g,i)=>x.drawImage(tileCanvas(g,S.w,S.h),i*S.w*s,0,S.w*s,S.h*s));return c}
$('eFrames').onclick=async()=>{const s=sc(),n=S.frames.length;if(n<2)toast(T('Solo hay 1 cuadro: agrega cuadros en «Animación» para tener una hoja de personaje'));
  await save(`${fname()}_cuadros_${n}x${S.w}x${S.h}${s>1?'_x'+s:''}.png`,await blobOf(framesSheet(s)));
  if(n>1)await save(`${fname()}_cuadros.json`,new Blob([JSON.stringify({image:`${fname()}_cuadros_${n}x${S.w}x${S.h}${s>1?'_x'+s:''}.png`,frameWidth:S.w*s,frameHeight:S.h*s,frames:n,fps:S.fps},null,2)],{type:'application/json'}))};

/* ---------- contador de colores y aviso de sombreado de almohada ---------- */
// «Almohada»: la luz baja pareja desde el centro hacia todos los bordes de la forma,
// sin importar de dónde viene la luz. Se mide si la claridad sigue a la distancia al borde
// mucho más que a la altura (la luz de arriba).
function pillowCheck(g,W,H,pal){
  const n=W*H,op=[];for(let i=0;i<n;i++)if(g[i]!=='.'&&pal.get(g[i]))op.push(i);
  if(op.length<20||op.length>n*.92)return null;
  const d=new Array(n).fill(Infinity),q=[];for(let i=0;i<n;i++)if(g[i]==='.'){d[i]=0;q.push(i)}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if((x===0||y===0||x===W-1||y===H-1)&&g[i]!=='.'&&d[i]>1){d[i]=1;q.push(i)}}
  for(let h=0;h<q.length;h++){const i=q[h],x=i%W,y=(i/W)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+a,yy=y+b;if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(d[j]>d[i]+1){d[j]=d[i]+1;q.push(j)}}}
  const L=op.map(i=>lightOf(pal.get(g[i]).hex)),D=op.map(i=>d[i]),Y=op.map(i=>-((i/W)|0));
  const corr=(a,b)=>{const m=v=>v.reduce((s,x)=>s+x,0)/v.length,ma=m(a),mb=m(b);let sab=0,sa=0,sb=0;for(let i=0;i<a.length;i++){sab+=(a[i]-ma)*(b[i]-mb);sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2}return sa&&sb?sab/Math.sqrt(sa*sb):0};
  if(Math.max(...D)<3)return null;
  const rd=corr(L,D),ry=corr(L,Y);
  return rd>.55&&rd>Math.abs(ry)+.25?T('Parece sombreado de almohada: la luz baja pareja desde el centro hacia todos los bordes, como plastilina. Elige de dónde viene la luz (por ejemplo, desde arriba) y deja más clara esa cara y más oscura la contraria.'):null;
}
function colorCount(){
  const el=$('colCount');if(!el)return;const g=S.frames[S.fi],used=new Set(g.filter(c=>c!=='.')),n=used.size,lim=Math.max(8,Math.round(Math.sqrt(S.w*S.h)/1.4));
  el.textContent=n===1?T('1 color'):T('⟨⟩ colores').replace('⟨⟩',n);el.classList.toggle('many',n>lim);
  el.title=n>lim?T('Muchos colores para este tamaño: en pixel art suele verse mejor con menos.'):T('Colores distintos usados en este tile');
  const pw=$('pillowWarn');if(pw){const msg=pillowCheck(g,S.w,S.h,palMap());pw.hidden=!msg;pw.title=msg||''}
}

/* ---------- pinceles de forma, tramado y contorno selectivo ---------- */
// Formas: 1 = luz, 2 = medio, 3 = sombra. Se pintan con el material del color activo
// (o con el color activo si no está en un material). Los pinceles propios guardan letras.
const BRUSHES=[
  {id:'hoja',name:'Hoja',rows:['.1.','121','232','.3.']},
  {id:'brizna',name:'Brizna',rows:['1.','1.','2.','.2','.3']},
  {id:'mata',name:'Mata',rows:['..1.1..','.11211.','1221221','2232322','.33333.']},
  {id:'piedra',name:'Piedra',rows:['.111.','11222','12223','.2333','..33.']},
  {id:'flor',name:'Flor',rows:['.1.','1.1','.1.','.2.','.3.']},
  {id:'grieta',name:'Grieta',rows:['3....','.3...','.33..','...3.','....3']},
];
function brushList(){return BRUSHES.map(b=>({...b,name:T(b.name)})).concat((S.brushes||[]).map((b,i)=>({...b,own:true,i})))}
function brushTones(){const i=matOf(S.active),r=i>=0?matRamp(S.mats[i]):[];if(r.length<2)return{1:S.active,2:S.active,3:S.active};
  const k=r.indexOf(S.active);return{1:r[Math.max(0,k-1)],2:S.active,3:r[Math.min(r.length-1,k+1)]}}
function stampAt(c){
  const b=brushList().find(x=>x.id===S.brush)||BRUSHES[0],t=brushTones(),flip=!!S.brushFlip;
  const h=b.rows.length,w=Math.max(...b.rows.map(r=>chars(r).length)),ox=c.x-Math.floor(w/2),oy=c.y-Math.floor(h/2);
  b.rows.forEach((r,y)=>chars(r).forEach((ch,x)=>{if(ch==='.'||ch===' ')return;const X=flip?ox+w-1-x:ox+x,sym=b.own?ch:t[ch];if(sym&&sym!=='.')setPx(X,oy+y,sym)}));
}
function renderBrushes(){
  const bar=$('brushList');if(!bar)return;bar.innerHTML='';const pm=palMap(),t=brushTones();
  brushList().forEach(b=>{const btn=document.createElement('button');btn.className='bru'+(b.id===S.brush?' on':'');btn.title=b.name+(b.own?' · '+T('Alt+clic para borrarlo'):'');
    const h=b.rows.length,w=Math.max(...b.rows.map(r=>chars(r).length)),cv2=document.createElement('canvas');cv2.width=w;cv2.height=h;const x=cv2.getContext('2d');
    b.rows.forEach((r,y)=>chars(r).forEach((ch,i)=>{const sym=b.own?ch:t[ch],p=pm.get(sym);if(p&&ch!=='.'){x.fillStyle=p.hex;x.fillRect(i,y,1,1)}}));
    btn.append(cv2);btn.onclick=e=>{if(e.altKey&&b.own){S.brushes.splice(b.i,1);if(S.brush===b.id)S.brush='hoja';renderBrushes();persist();return}S.brush=b.id;setTool('stamp');renderBrushes();persist()};bar.append(btn)});
  $('bBrushFlip').classList.toggle('on',!!S.brushFlip);$('bBrushSel').disabled=!sel;
}
$('bBrushFlip').onclick=()=>{S.brushFlip=!S.brushFlip;renderBrushes();persist()};
$('bBrushSel').onclick=()=>{
  if(!sel)return toast(T('Primero selecciona una zona con «Selec.»'));const src=S.lay?S.lay.list[S.lay.ai].cells:S.grid,rows=[];
  for(let y=sel.y0;y<=sel.y1;y++){let r='';for(let x=sel.x0;x<=sel.x1;x++)r+=src[y*S.w+x];rows.push(r)}
  if(rows.every(r=>/^\.+$/.test(r)))return toast(T('La zona está vacía'));
  S.brushes=S.brushes||[];const id='p'+Date.now().toString(36);S.brushes.push({id,name:T('Mi pincel')+' '+(S.brushes.length+1),rows});S.brush=id;setTool('stamp');renderBrushes();persist();toast(T('Pincel guardado: haz clic en el lienzo para estamparlo'));
};
// contorno selectivo: cada borde toma el tono más oscuro del material que toca
$('bOutline2').onclick=()=>{
  const W=S.w,H=S.h,g=S.grid,pm=palMap(),darkest=sym=>{const i=matOf(sym);if(i>=0){const r=matRamp(S.mats[i]);if(r.length)return r[r.length-1]}
    const p=pm.get(sym);if(!p)return sym;const cands=S.pal.filter(q=>lightOf(q.hex)<lightOf(p.hex));if(!cands.length)return sym;
    const hp=hslOf(p.hex).h;return cands.sort((a,b)=>Math.abs(((hslOf(a.hex).h-hp+540)%360)-180)-Math.abs(((hslOf(b.hex).h-hp+540)%360)-180)||lightOf(a.hex)-lightOf(b.hex)).reverse()[0].s};
  push();const out=g.slice();let n=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(g[y*W+x]!=='.')continue;const nb=[[0,1],[0,-1],[1,0],[-1,0]].map(([a,b])=>{const xx=x+a,yy=y+b;return xx>=0&&yy>=0&&xx<W&&yy<H?g[yy*W+xx]:'.'}).filter(v=>v!=='.');
    if(!nb.length)continue;out[y*W+x]=darkest(nb[0]);n++}
  if(!n){undo.pop();return toast(T('No hay espacio transparente alrededor del dibujo para el contorno.'))}
  S.grid=out;all();toast(T('Contorno selectivo: ⟨⟩ píxeles con el tono oscuro de cada material').replace('⟨⟩',n));
};

/* ---------- capas, imagen de referencia y vista en el juego ---------- */
// Capas del tile abierto: la de abajo primero. El cuadro (lo que se exporta y va a la
// bandeja) es la mezcla de todas; ocultar una capa solo cambia lo que se ve en el lienzo.
function layMix(onlyVisible){const n=S.w*S.h,out=Array(n).fill('.');for(const L of S.lay.list){if(onlyVisible&&!L.vis)continue;for(let i=0;i<n;i++)if(L.cells[i]!=='.')out[i]=L.cells[i]}return out}
function layView(){return S.lay.list.every(L=>L.vis)?S.frames[S.fi]:layMix(true)}
function layerBegin(){if(S.lay&&S.lay.fi===S.fi&&S.lay.w===S.w&&S.lay.h===S.h)S._tgt=S.lay.list[S.lay.ai].cells}
function layerEnd(){S._tgt=null}
let layWarned=0;
function layerSync(){
  if(!S.lay)return;
  const fr=S.frames[S.fi],same=(a,b)=>a&&b&&a.length===b.length&&a.every((v,i)=>v===b[i]);
  const bad=S.lay.fi!==S.fi||S.lay.w!==S.w||S.lay.h!==S.h||S.lay.list.some(L=>L.cells.length!==S.w*S.h);
  // si algo cambió el dibujo sin pasar por la capa (texto, recetas, otro cuadro…), las capas se unen
  if(bad||(!S._tgt&&S.lay.last&&!same(fr,S.lay.last))){S.lay=null;S._tgt=null;if(Date.now()-layWarned>4000){layWarned=Date.now();toast(T('Las capas se unieron en una sola, porque el dibujo cambió fuera de ellas'))}renderLayers();return}
  const mix=layMix(false);S.frames[S.fi]=mix;S.lay.last=mix.slice();
}
function layOn(){if(S.lay)return;S.lay={fi:S.fi,w:S.w,h:S.h,ai:0,list:[{name:T('Capa')+' 1',vis:true,cells:[...S.frames[S.fi]]}],last:[...S.frames[S.fi]]}}
function renderLayers(){
  const box=$('lays');if(!box)return;box.innerHTML='';const on=!!S.lay;
  $('layOff').hidden=on;$('layTools').hidden=!on;if(!on)return;
  [...S.lay.list.keys()].reverse().forEach(i=>{const L=S.lay.list[i],r=document.createElement('div');r.className='ly'+(i===S.lay.ai?' on':'');
    const eye=document.createElement('button');eye.className='eye';eye.title=L.vis?T('Ocultar capa (solo en el lienzo)'):T('Mostrar capa');eye.textContent=L.vis?'◉':'○';eye.onclick=ev=>{ev.stopPropagation();L.vis=!L.vis;renderLayers();draw();persist()};
    const nm=document.createElement('input');nm.type='text';nm.value=L.name;nm.setAttribute('aria-label',T('Nombre de la capa'));nm.onchange=()=>{L.name=nm.value.trim()||T('Capa');persist()};nm.onfocus=()=>{if(S.lay.ai!==i){S.lay.ai=i;renderLayers();setTimeout(()=>box.querySelectorAll('input')[S.lay.list.length-1-i]?.focus())}};
    const pv=document.createElement('canvas');pv.width=S.w;pv.height=S.h;pv.className='checker';pv.getContext('2d').drawImage(tileCanvas(L.cells,S.w,S.h),0,0);
    r.onclick=()=>{S.lay.ai=i;renderLayers();persist()};r.append(eye,pv,nm);box.append(r)});
  $('layInfo').textContent=T('Pintas en «⟨⟩»').replace('⟨⟩',S.lay.list[S.lay.ai].name);
}
function layEdit(fn){push();fn();layerSync();renderLayers();all()}
$('bLayOn').onclick=()=>{push();layOn();renderLayers();all();toast(T('Capas activadas: pintas en la capa marcada'))};
$('bLayAdd').onclick=()=>layEdit(()=>{S.lay.list.splice(S.lay.ai+1,0,{name:T('Capa')+' '+(S.lay.list.length+1),vis:true,cells:Array(S.w*S.h).fill('.')});S.lay.ai++});
$('bLayUp').onclick=()=>layEdit(()=>{const i=S.lay.ai;if(i>=S.lay.list.length-1)return;[S.lay.list[i],S.lay.list[i+1]]=[S.lay.list[i+1],S.lay.list[i]];S.lay.ai++});
$('bLayDown').onclick=()=>layEdit(()=>{const i=S.lay.ai;if(i<=0)return;[S.lay.list[i],S.lay.list[i-1]]=[S.lay.list[i-1],S.lay.list[i]];S.lay.ai--});
$('bLayDel').onclick=()=>layEdit(()=>{if(S.lay.list.length<2){S.lay=null;return}S.lay.list.splice(S.lay.ai,1);S.lay.ai=Math.max(0,S.lay.ai-1)});
$('bLayDup').onclick=()=>layEdit(()=>{const L=S.lay.list[S.lay.ai];S.lay.list.splice(S.lay.ai+1,0,{name:L.name+' '+T('(copia)'),vis:true,cells:[...L.cells]});S.lay.ai++});
$('bLayFlat').onclick=()=>layEdit(()=>{S.frames[S.fi]=layMix(false);S.lay=null});
// los botones que transforman todo el dibujo actúan sobre la capa activa
['bShL','bShR','bShU','bShD','bHalf','bFlipH','bFlipV','bClear','bShade','bOutline','bOutline2'].forEach(id=>{const f=$(id).onclick;$(id).onclick=e=>{layerBegin();try{f(e)}finally{layerEnd()}}});
/* imagen de referencia */
let refImg=null;
function setRef(src){refImg=src?new Image():null;if(refImg){refImg.onload=()=>draw();refImg.src=src}}
function renderRef(){const has=!!S.ref?.src;$('refCtl').hidden=!has;$('bRefDel').hidden=!has;if(has){$('refOp').value=Math.round((S.ref.op??.4)*100);$('ckRefShow').checked=S.ref.show!==false;$('ckRefTop').checked=!!S.ref.top}}
$('bRef').onclick=()=>$('refFile').click();
$('refFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  const src=await new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsDataURL(f)});
  S.ref={src,op:.4,show:true,top:false};setRef(src);renderRef();draw();persist();
  toast(src.length>2e6?T('Referencia cargada. Es muy pesada para guardarla en el proyecto: vuelve a cargarla la próxima vez.'):T('Referencia cargada debajo del lienzo. No se exporta: solo sirve de guía.'))};
$('bRefDel').onclick=()=>{S.ref=null;setRef(null);renderRef();draw();persist()};
$('refOp').oninput=e=>{if(S.ref){S.ref.op=e.target.value/100;draw();persist()}};
$('ckRefShow').onchange=e=>{if(S.ref){S.ref.show=e.target.checked;draw();persist()}};
$('ckRefTop').onchange=e=>{if(S.ref){S.ref.top=e.target.checked;draw();persist()}};
/* vista en el juego: el tile repetido a tamaño real sobre un fondo */
function gameView(){
  const pv=$('pv'),sc=S.gameZ||2,avail=Math.max(160,pv.parentElement.clientWidth-26),W=Math.floor(avail/sc),H=Math.round(W*9/16);
  pv.width=W*sc;pv.height=H*sc;pv.style.width=W*sc/(devicePixelRatio||1)+'px';const x=pv.getContext('2d');x.imageSmoothingEnabled=false;
  x.fillStyle=S.gameBg||'#1b2236';x.fillRect(0,0,pv.width,pv.height);
  const t=tileCanvas(S.frames[S.fi],S.w,S.h),rows=Math.max(1,Math.min(3,Math.floor(H/S.h/2)));
  for(let j=0;j<rows;j++)for(let i=0;i*S.w<W;i++)x.drawImage(t,i*S.w*sc,pv.height-(j+1)*S.h*sc,S.w*sc,S.h*sc);
}
$('gameZ').onchange=e=>{S.gameZ=+e.target.value;preview();persist()};
$('gameBg').oninput=e=>{S.gameBg=e.target.value;preview();persist()};

/* ---------- materiales, vista de luz y pincel de luz y sombra ---------- */
// Un material es un grupo de letras (las mismas en todas las paletas), ordenado solo
// de la más clara a la más oscura según los colores de la paleta activa.
const grayCache=new Map();
function lightOf(hex){const[r,g,b]=rgb(hex).map(v=>v/255),li=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4,Y=.2126*li(r)+.7152*li(g)+.0722*li(b);return Y>.008856?116*Math.cbrt(Y)-16:903.3*Y}
function grayOf(hex){let v=grayCache.get(hex);if(!v){const n=Math.round(Math.max(0,Math.min(100,lightOf(hex)))*2.55).toString(16).padStart(2,'0');v='#'+n+n+n;grayCache.set(hex,v)}return v}
function hslOf(hex){const[r,g,b]=rgb(hex).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}return{h,s:d?d/(1-Math.abs(2*l-1)):0,l}}
function matRamp(m){const pm=palMap();return m.syms.filter(s=>pm.has(s)).sort((a,b)=>lightOf(pm.get(b).hex)-lightOf(pm.get(a).hex))}
function matOf(sym){return(S.mats||[]).findIndex(m=>m.syms.includes(sym))}
const GENERIC=new Set(['luz','sombra','base','oscuro','oscura','claro','clara','medio','media','brillo','muy','de','del','la','el','light','dark','shadow','mid','bright','highlight','deep','very','of','the','tono','color']);
function hueName(h,l){if(h<15||h>=345)return T('Rojos');if(h<45)return l<.45?T('Cafés'):T('Naranjos');if(h<70)return T('Amarillos');if(h<170)return T('Verdes');if(h<200)return T('Turquesas');if(h<255)return T('Azules');if(h<290)return T('Violetas');return T('Rosados')}
function groupName(cs){
  const cnt=new Map();cs.forEach(c=>new Set(String(c.name||'').toLowerCase().split(/[^a-záéíóúñü]+/i).filter(w=>w.length>2&&!GENERIC.has(w))).forEach(w=>cnt.set(w,(cnt.get(w)||0)+1)));
  let best=null;cnt.forEach((n,w)=>{if(n>=Math.max(2,Math.ceil(cs.length*.6))&&(!best||n>best[1]))best=[w,n]});
  if(best)return best[0][0].toUpperCase()+best[0].slice(1);
  const avg=cs.reduce((a,c)=>a+c.l,0)/cs.length;return cs[0].neutral?T('Grises'):hueName(cs[Math.floor(cs.length/2)].h,avg);
}
function proposeMats(){
  const cs=S.pal.map(p=>{const q=hslOf(p.hex);return{s:p.s,name:p.name,h:q.h,sat:q.s,l:q.l}}).map(c=>({...c,neutral:c.sat<.12||c.l<.06||c.l>.96}));
  const neu=cs.filter(c=>c.neutral),col=cs.filter(c=>!c.neutral).sort((a,b)=>a.h-b.h),groups=[];
  col.forEach(c=>{const g=groups[groups.length-1];if(g&&c.h-g[g.length-1].h<=28)g.push(c);else groups.push([c])});
  if(groups.length>1){const f=groups[0],l=groups[groups.length-1];if(f[0].h+360-l[l.length-1].h<=28){groups[0]=l.concat(f);groups.pop()}}
  if(neu.length)groups.push(neu);
  const used=new Set();S.mats=groups.map(g=>{let n=groupName(g),i=2;const b=n;while(used.has(n))n=b+' '+i++;used.add(n);return{name:n,syms:g.map(c=>c.s)}});
}
function renderMats(){
  if(!$('mats'))return;
  if(S.mats===null||S.mats===undefined)proposeMats();
  const pm=palMap(),ai=matOf(S.active);
  S.mats.forEach(m=>m.syms=m.syms.filter(s=>pm.has(s)));
  const box=$('mats');box.innerHTML='';
  S.mats.forEach((m,i)=>{
    const r=document.createElement('div');r.className='mt'+(i===ai?' on':'');r.dataset.i=i;
    const nm=document.createElement('input');nm.type='text';nm.value=m.name;nm.setAttribute('aria-label',T('Nombre del material'));nm.onchange=()=>{m.name=nm.value.trim()||T('Material');renderSwap();persist()};
    const rp=document.createElement('div');rp.className='rp';
    const ramp=matRamp(m);if(!ramp.length){const em=document.createElement('em');em.textContent=T('vacío: elige un color y pulsa +');rp.append(em)}
    ramp.forEach(sy=>{const sw=document.createElement('i');const p=pm.get(sy);sw.style.background=S.view==='luz'?grayOf(p.hex):p.hex;sw.title=`${sy} · ${p.name||p.hex}`;if(sy===S.active)sw.className='on';
      sw.onclick=ev=>{if(ev.altKey){m.syms=m.syms.filter(x=>x!==sy);renderMats();persist();return}setActive(sy);if(S.tool==='eraser'||S.tool==='pick')setTool('pen')};rp.append(sw)});
    const add=document.createElement('button');add.className='ad';add.textContent='+';add.title=T('Agrega el color activo a este material');add.onclick=()=>{if(S.active==='.')return toast(T('Elige primero un color de la paleta'));S.mats.forEach(o=>o.syms=o.syms.filter(x=>x!==S.active));m.syms.push(S.active);renderMats();persist()};
    const del=document.createElement('button');del.className='dl';del.textContent='×';del.title=T('Quita este material (los colores siguen en la paleta)');del.onclick=()=>{S.mats.splice(i,1);renderMats();persist()};
    r.append(nm,rp,add,del);box.append(r);
  });
  // nivel de luz
  const lb=$('lvBar'),mi=ai>=0?ai:-1,ramp=mi>=0?matRamp(S.mats[mi]):[],names=[T('Muy claro'),T('Claro'),T('Medio'),T('Oscuro'),T('Muy oscuro')];
  $('lvMat').textContent=mi>=0?S.mats[mi].name:T('el material activo');lb.innerHTML='';
  const ci=ramp.indexOf(S.active),ck=ci<0?-1:ramp.length>1?Math.round(ci*4/(ramp.length-1)):2;
  for(let k=0;k<5;k++){const b=document.createElement('button'),sy=ramp.length?ramp[Math.round(k*(ramp.length-1)/4)]:null;b.disabled=!sy;b.title=`${k+1} · ${names[k]}`;
    const i=document.createElement('i');if(sy)i.style.background=grayOf(pm.get(sy).hex);b.append(i,document.createTextNode(String(k+1)));
    if(k===ck)b.classList.add('on');b.onclick=()=>pickLevel(k);lb.append(b)}
  renderSwap();if(typeof renderBrushes==='function'&&!$('brushBar').hidden)renderBrushes();
}
function pickLevel(k){const ai=matOf(S.active);if(ai<0)return toast(T('Elige un color que esté en un material'));const r=matRamp(S.mats[ai]);if(!r.length)return;setActive(r[Math.round(k*(r.length-1)/4)]);if(S.tool==='eraser'||S.tool==='pick')setTool('pen')}
// un paso de luz dentro del material del píxel (dir −1 aclara, +1 oscurece)
function shadeSym(s,dir){const i=matOf(s);if(s==='.'||i<0)return s;const r=matRamp(S.mats[i]),k=r.indexOf(s);return k<0?s:r[Math.max(0,Math.min(r.length-1,k+dir))]}
function shadeAt(x,y){
  if(!painting?.shade)return;const pts=[[x,y]],mx=S.w-1-x,my=S.h-1-y;if(S.mirror.h)pts.push([mx,y]);if(S.mirror.v)pts.push([x,my]);if(S.mirror.h&&S.mirror.v)pts.push([mx,my]);
  for(let[a,b]of pts){if(S.wrap){a=((a%S.w)+S.w)%S.w;b=((b%S.h)+S.h)%S.h}if(a<0||b<0||a>=S.w||b>=S.h)continue;const i=b*S.w+a;if(painting.done.has(i))continue;painting.done.add(i);S.grid[i]=shadeSym(S.grid[i],painting.shade)}
}
function renderSwap(){
  const f=$('swFrom'),t=$('swTo'),vf=f.value,vt=t.value,opts=(S.mats||[]).map((m,i)=>`<option value="${i}">${esc(m.name)}</option>`).join('');
  f.innerHTML=opts;t.innerHTML=opts;if(vf&&f.querySelector(`[value="${vf}"]`))f.value=vf;if(vt&&t.querySelector(`[value="${vt}"]`))t.value=vt;else if(S.mats?.length>1)t.value='1';
}
$('bSwap').onclick=()=>{
  const a=S.mats?.[$('swFrom').value|0],b=S.mats?.[$('swTo').value|0];if(!a||!b||a===b)return toast(T('Elige dos materiales distintos'));
  const ra=matRamp(a),rb=matRamp(b);if(!ra.length||!rb.length)return toast(T('Los dos materiales necesitan colores'));
  const map=new Map(ra.map((s,k)=>[s,rb[ra.length===1?Math.floor((rb.length-1)/2):Math.round(k*(rb.length-1)/(ra.length-1))]]));
  push();let n=0;const conv=g=>{for(let i=0;i<g.length;i++){const v=map.get(g[i]);if(v!==undefined){g[i]=v;n++}}};
  S.frames.forEach(conv);if($('swScope').value==='tray')S.tiles.forEach(tl=>conv(tl.grid));
  all();toast(T('⟨⟩ píxeles cambiados de «⟨⟩» a «⟨⟩»').replace('⟨⟩',n).replace('⟨⟩',a.name).replace('⟨⟩',b.name));
};
$('bMatAuto').onclick=()=>{proposeMats();renderMats();persist();toast(T('Materiales propuestos desde la paleta: revísalos y corrígelos si hace falta'))};
$('bMatNew').onclick=()=>{S.mats=S.mats||[];S.mats.push({name:T('Material')+' '+(S.mats.length+1),syms:[]});renderMats();persist()};

/* ---------- proyectos: pantalla de inicio, guardado automático y «Solo probar» ---------- */
// Cada proyecto tiene una ficha (nombre, fecha, miniatura) y su contenido completo.
// En la app de escritorio vive en Documentos › Text to Tile › <proyecto>; en la web, en este navegador.
const PJ_IDX='text-to-tile-projects',PJ_KEY=id=>'text-to-tile-p:'+id,PJ_LAST='text-to-tile-last';
const Store={
  async list(){if(TAURI)return await TAURI.core.invoke('projects_list');try{return JSON.parse(localStorage.getItem(PJ_IDX)||'[]')}catch(e){return[]}},
  async read(id){if(TAURI)return await TAURI.core.invoke('project_read',{id});const t=localStorage.getItem(PJ_KEY(id));if(t==null)throw new Error(T('no existe'));return t},
  async write(id,data,info){
    if(TAURI)return await TAURI.core.invoke('project_write',{id,data,info:JSON.stringify(info)});
    localStorage.setItem(PJ_KEY(id),data);
    const l=(await Store.list()).filter(p=>p.id!==id);l.push({...info,id});localStorage.setItem(PJ_IDX,JSON.stringify(l));
  },
  async del(id){
    if(TAURI)return await TAURI.core.invoke('project_delete',{id});
    localStorage.removeItem(PJ_KEY(id));localStorage.setItem(PJ_IDX,JSON.stringify((await Store.list()).filter(p=>p.id!==id)));
  }
};
let CUR=null,pjT=null,pjBusy=Promise.resolve(),pjList=[],pjSavedAt=0,pjErrShown=0;
const PJ_RESCUE='text-to-tile-sin-guardar';
// nombre de carpeta seguro a partir del nombre del proyecto
const folderOf=n=>(String(n).replace(/[\/\\:*?"<>|\u0000-\u001f]/g,'-').replace(/^[.\s]+|[.\s]+$/g,'').slice(0,60))||T('Proyecto');
const sameId=(a,b)=>a.toLowerCase()===b.toLowerCase();
function uniqueName(name,skipId){
  const base=name.trim()||T('Proyecto');let n=base,i=2;
  while(pjList.some(p=>p.id!==skipId&&(sameId(p.id,folderOf(n))||String(p.name).toLowerCase()===n.toLowerCase())))n=`${base} (${i++})`;
  return n;
}
function pjThumb(){
  const W=240,H=160,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#1b2236';x.fillRect(0,0,W,H);x.imageSmoothingEnabled=false;
  const list=S.tiles.length?S.tiles.slice(0,24):[{grid:S.grid,w:S.w,h:S.h}],n=list.length;
  let cols=1;while(cols<6&&Math.ceil(n/cols)*(W/cols)>H)cols++;
  const rows=Math.ceil(n/cols),cs=Math.floor(Math.min(W/cols,H/rows)),ox=Math.floor((W-cols*cs)/2),oy=Math.floor((H-rows*cs)/2);
  list.forEach((t,i)=>{const ar=t.w/t.h,w=ar>=1?cs:Math.round(cs*ar),h=ar>=1?Math.round(cs/ar):cs;x.drawImage(tileCanvas(t.grid,t.w,t.h),ox+(i%cols)*cs+(cs-w)/2,oy+Math.floor(i/cols)*cs+(cs-h)/2,w,h)});
  return c.toDataURL('image/png');
}
function pjInfo(){return{name:CUR.name,updated:Date.now(),tiles:S.tiles.length,tw:S.w,th:S.h,thumb:pjThumb()}}
// guarda ahora el proyecto abierto (en fila: nunca dos escrituras a la vez)
function saveProject(){
  clearTimeout(pjT);pjT=null;if(!CUR)return pjBusy;
  const cur=CUR,data=JSON.stringify(serialize()),info=pjInfo();
  pjBusy=pjBusy.then(()=>Store.write(cur.id,data,info)).then(()=>{pjSavedAt=Date.now();if(CUR===cur)pjHead();try{localStorage.setItem(PJ_LAST,cur.id);localStorage.removeItem(PJ_RESCUE)}catch(e){}})
    .catch(e=>{try{localStorage.setItem(PJ_RESCUE,JSON.stringify({id:cur.id,name:cur.name}))}catch(_){}
      if(!pjErrShown||Date.now()-pjErrShown>60000){pjErrShown=Date.now();toast(T('No se pudo guardar el proyecto:')+' '+String(e?.message||e))}if(CUR===cur)pjHead(true)});
  return pjBusy;
}
function pjDirty(){if(!CUR)return;clearTimeout(pjT);pjT=setTimeout(saveProject,1200);pjHead()}
function pjHead(err){
  const sb=!CUR;$('pjName').textContent=sb?T('Solo probar'):CUR.name;$('bPjSave').hidden=!sb;
  $('pjState').textContent=sb?T('Prueba sin guardar: no aparece en tus proyectos'):err?T('No se pudo guardar'):pjT?T('Guardando…'):T('Guardado');
  document.title=(sb?T('Solo probar'):CUR.name)+' · Text to Tile';
}
function clearHistory(){undo=[];redo=[]}
function blankState(w,h,pal){
  resetState();S.sets=[{name:T('Paleta 1'),pal}];S.si=0;syncSyms();S.w=w;S.h=h;S.frames=[Array(w*h).fill('.')];S.fi=0;
  S.active=pal[0]?.s??'.';$('txt').value=S.text='';
  $('parseMsg').innerHTML='<span class="muted">'+esc(T('Lienzo en blanco. Pinta en el lienzo o escribe un mapa de letras aquí.'))+'</span>';
}
function enterEditor(){try{const r=JSON.parse(localStorage.getItem(PJ_RESCUE)||'null');if(r&&r.id!==CUR?.id)localStorage.removeItem(PJ_RESCUE)}catch(e){}uiSync();fitZoom();all();renderVars();restartTimer();terrBrush();pjHead();$('home').hidden=true}
async function leaveCurrent(){if(CUR&&pjT)await saveProject();else await pjBusy}
async function openProjectId(id){
  try{
    await leaveCurrent();
    const o=JSON.parse(await Store.read(id)),info=pjList.find(p=>p.id===id)||{name:id};
    load(o);CUR={id,name:info.name||id};clearHistory();enterEditor();try{localStorage.setItem(PJ_LAST,id)}catch(e){}
  }catch(e){toast(T('No pude abrir el proyecto:')+' '+String(e?.message||e))}
}
async function createProject(name,build){
  await leaveCurrent();pjList=await Store.list().catch(()=>pjList);
  name=uniqueName(name);build();S.name=folderOf(name).replace(/\s+/g,'_').toLowerCase();
  CUR={id:folderOf(name),name};clearHistory();enterEditor();await saveProject();toast(T('Proyecto «⟨⟩» creado').replace('⟨⟩',name));
}
function importProject(o,file){
  const name=String(o.ui?.name||file||T('Proyecto')).replace(/\.json$/i,'').replace(/[_-]+/g,' ').trim();
  createProject(name,()=>{load(o)});
}
async function enterSandbox(build){await leaveCurrent();CUR=null;build();clearHistory();enterEditor()}
/* pantalla de inicio */
const ago=t=>{if(!t)return'';const d=(Date.now()-t)/6e4;if(d<1)return T('hace un momento');if(d<60)return T('hace ⟨⟩ min').replace('⟨⟩',Math.floor(d));if(d<1440)return T('hace ⟨⟩ h').replace('⟨⟩',Math.floor(d/60));if(d<2880)return T('ayer');
  return new Date(t).toLocaleDateString(window.I18N?.lang==='en'?'en':'es-CL',{day:'numeric',month:'short',year:new Date(t).getFullYear()===new Date().getFullYear()?undefined:'numeric'})};
async function showHome(){
  await leaveCurrent();closePjMenu();
  try{pjList=await Store.list()}catch(e){pjList=[];toast(T('No pude leer tus proyectos:')+' '+String(e?.message||e))}
  pjList.sort((a,b)=>(b.updated||0)-(a.updated||0));
  $('home').hidden=false;renderHome();setTimeout(()=>$('homeGrid').querySelector('.pc')?.focus({preventScroll:true}),30);
}
function renderHome(){
  const q=$('homeQ').value.trim().toLowerCase(),list=pjList.filter(p=>!q||String(p.name||p.id).toLowerCase().includes(q)),g=$('homeGrid');
  g.innerHTML='';$('homeEmpty').hidden=pjList.length>0;
  list.forEach((p,i)=>{
    const c=document.createElement('div');c.className='pc'+(i===0&&!q?' first':'');c.tabIndex=0;c.setAttribute('role','button');c.dataset.id=p.id;
    const sz=p.tw&&p.th?(p.tw===p.th?p.tw+' px':p.tw+'×'+p.th):'';
    c.innerHTML=`<img alt="" src="${p.thumb&&String(p.thumb).startsWith('data:image/png')?p.thumb:'img/icono.png'}"><div class="i"><div><b><span class="nm"></span>${sz?`<span class="tag">${esc(sz)}</span>`:''}</b><small>${esc((p.tiles|0)===1?T('1 tile'):T('⟨⟩ tiles').replace('⟨⟩',p.tiles|0))} · ${esc(ago(p.updated))}</small></div><button class="more" title="${esc(T('Más opciones'))}" aria-label="${esc(T('Más opciones'))}">⋯</button></div>`;
    c.querySelector('.nm').textContent=p.name||p.id;
    c.onclick=e=>{if(e.target.closest('.more')){e.stopPropagation();return openPjMenu(p,e.target.closest('.more'))}openProjectId(p.id)};
    c.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();openProjectId(p.id)}};
    g.append(c);
  });
  if(!q){const n=document.createElement('button');n.className='pcNew';n.innerHTML='';n.append(ICON('file-plus'),document.createTextNode(T('Nuevo proyecto')));n.onclick=openNewDlg;g.append(n)}
}
$('homeQ').oninput=renderHome;
let menuFor=null;
function openPjMenu(p,btn){
  menuFor=p;const m=$('pjMenu'),r=btn.getBoundingClientRect();m.hidden=false;
  m.style.left=Math.min(innerWidth-m.offsetWidth-8,r.right-m.offsetWidth)+'px';m.style.top=(r.bottom+m.offsetHeight+8>innerHeight?r.top-m.offsetHeight-4:r.bottom+4)+'px';
  m.querySelector('button').focus();
}
function closePjMenu(){$('pjMenu').hidden=true;menuFor=null}
document.addEventListener('pointerdown',e=>{if(!$('pjMenu').hidden&&!e.target.closest('#pjMenu,.more'))closePjMenu()});
$('pjMenu').onclick=async e=>{
  const b=e.target.closest('button[data-a]');if(!b||!menuFor)return;const p=menuFor,a=b.dataset.a;closePjMenu();
  if(a==='open')return openProjectId(p.id);
  if(a==='ren')return openNameDlg(p);
  if(a==='del')return ask(T('¿Borrar «⟨⟩»?').replace('⟨⟩',p.name||p.id),TAURI?T('Se borra su carpeta en Documentos › Text to Tile. No se puede deshacer.'):T('Se borra de este navegador. No se puede deshacer.'),async()=>{
    try{await Store.del(p.id);if(CUR?.id===p.id)CUR=null;try{if(localStorage.getItem(PJ_LAST)===p.id)localStorage.removeItem(PJ_LAST)}catch(e){}toast(T('Proyecto borrado'));showHome()}catch(e){toast(T('No se pudo borrar:')+' '+String(e?.message||e))}});
  try{
    const data=await Store.read(p.id);
    if(a==='exp')return save(`${folderOf(p.name||p.id)}.json`,new Blob([data],{type:'application/json'}));
    if(a==='dup'){const name=uniqueName(T('⟨⟩ (copia)').replace('⟨⟩',p.name||p.id)),id=folderOf(name);await Store.write(id,data,{...p,id:undefined,name,updated:Date.now()});toast(T('Copia creada: ⟨⟩').replace('⟨⟩',name));showHome()}
  }catch(e){toast(String(e?.message||e))}
};
$('pjMenu').onkeydown=e=>{const bs=[...$('pjMenu').querySelectorAll('button')],i=bs.indexOf(document.activeElement);if(e.key==='Escape')closePjMenu();else if(e.key==='ArrowDown'){e.preventDefault();bs[(i+1)%bs.length].focus()}else if(e.key==='ArrowUp'){e.preventDefault();bs[(i-1+bs.length)%bs.length].focus()}};
/* diálogos: nuevo, renombrar y confirmar */
function dlgOpen(id,focus){$(id).hidden=false;setTimeout(()=>$(focus)?.focus(),20)}
function dlgClose(id){$(id).hidden=true}
['npDlg','nmDlg','askDlg'].forEach(id=>{$(id).onclick=e=>{if(e.target.id===id)dlgClose(id)};$(id).onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();dlgClose(id)}}});
let askFn=null;
function ask(title,text,fn){$('askT').textContent=title;$('askP').textContent=text;askFn=fn;dlgOpen('askDlg','askX')}
$('askX').onclick=()=>dlgClose('askDlg');$('askGo').onclick=()=>{dlgClose('askDlg');askFn?.()};
const PICO_PAL=()=>KNOWN.pico8.c.split(' ').map((h,i)=>({s:'ABCDEFGHIJKLMNOP'[i],hex:'#'+h,name:'PICO-8 '+i}));
let np={size:16,pal:'forest',json:null};
function swatches(el,pal){el.innerHTML='';pal.slice(0,8).forEach(p=>{const i=document.createElement('i');i.style.background=p.hex;el.append(i)})}
swatches($('npSwF'),FOREST);swatches($('npSwP'),PICO_PAL());
async function openNewDlg(){
  pjList=await Store.list().catch(()=>pjList);np={size:16,pal:'forest',json:null};
  $('npName').value='';$('npErr').hidden=true;$('npOther').hidden=true;$('npJsonInfo').textContent=T('Usa la paleta de otro proyecto o de tu biblia de arte');
  $('npSize').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.s==='16'));$('npPal').querySelectorAll('.palOp').forEach(b=>b.classList.toggle('on',b.dataset.p==='forest'));
  let where=T('Se guarda solo en este navegador.');
  let fb=false;
  if(TAURI)try{where=T('Se guarda solo en ⟨⟩').replace('⟨⟩',await TAURI.core.invoke('projects_dir'));fb=await TAURI.core.invoke('projects_using_fallback')}catch(e){}
  $('npWhere').textContent=where;$('npFb').hidden=!fb;dlgOpen('npDlg','npName');
}
$('npSize').onclick=e=>{const b=e.target.closest('button');if(!b)return;np.size=b.dataset.s;$('npSize').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('npOther').hidden=b.dataset.s!=='o'};
$('npPal').onclick=e=>{const b=e.target.closest('.palOp');if(!b)return;if(b.dataset.p==='json'&&!np.json)return $('npFile').click();np.pal=b.dataset.p;$('npPal').querySelectorAll('.palOp').forEach(x=>x.classList.toggle('on',x===b))};
$('npFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const o=JSON.parse(await f.text()),src=Array.isArray(o.palettes)&&o.palettes.length?o.palettes[Math.min(o.palettes.length-1,o.activePalette|0)].colors:o.palette,pal=palIn(src);
    if(!pal.length)throw 0;np.json=pal;np.pal='json';$('npJsonInfo').textContent=T('⟨⟩ colores de ⟨⟩').replace('⟨⟩',pal.length).replace('⟨⟩',f.name);
    $('npPal').querySelectorAll('.palOp').forEach(x=>x.classList.toggle('on',x.dataset.p==='json'));
  }catch(err){toast(T('Ese archivo no trae una paleta de Text to Tile'))}};
$('npX').onclick=()=>dlgClose('npDlg');
$('npRetry').onclick=async()=>{try{const d=await TAURI.core.invoke('projects_retry_documents'),fb=await TAURI.core.invoke('projects_using_fallback');$('npWhere').textContent=T('Se guarda solo en ⟨⟩').replace('⟨⟩',d);$('npFb').hidden=!fb;
  toast(fb?T('Windows sigue bloqueando Documentos: permite text-to-tile.exe en «Acceso controlado a carpetas» de Seguridad de Windows'):T('Listo: los proyectos nuevos se guardan en Documentos'))}catch(e){toast(String(e?.message||e))}};
$('npName').onkeydown=e=>{if(e.key==='Enter')$('npGo').click()};
$('npGo').onclick=()=>{
  const name=$('npName').value.trim();if(!name){$('npErr').textContent=T('Escribe un nombre para el proyecto');$('npErr').hidden=false;return $('npName').focus()}
  const cl=v=>Math.max(1,Math.min(MAXD,v|0||16)),w=np.size==='o'?cl($('npW').value):+np.size,h=np.size==='o'?cl($('npH').value):+np.size;
  const pal=np.pal==='pico8'?PICO_PAL():np.pal==='json'&&np.json?np.json.map(p=>({...p})):np.pal==='empty'?[]:FOREST.map(f=>({...f}));
  dlgClose('npDlg');createProject(name,()=>blankState(w,h,pal));
};
let renFor=null;
function openNameDlg(p,saveAs){renFor=p;$('nmT').textContent=saveAs?T('Guardar como proyecto'):T('Renombrar proyecto');$('nmGo').textContent=saveAs?T('Guardar'):T('Cambiar nombre');$('nmIn').value=p?.name||'';$('nmErr').hidden=true;dlgOpen('nmDlg','nmIn');setTimeout(()=>$('nmIn').select(),30)}
$('nmX').onclick=()=>dlgClose('nmDlg');$('nmIn').onkeydown=e=>{if(e.key==='Enter')$('nmGo').click()};
$('nmGo').onclick=async()=>{
  const name=$('nmIn').value.trim();if(!name){$('nmErr').textContent=T('Escribe un nombre');$('nmErr').hidden=false;return}
  pjList=await Store.list().catch(()=>pjList);
  if(!renFor){dlgClose('nmDlg');const n=uniqueName(name);CUR={id:folderOf(n),name:n};await saveProject();pjHead();return toast(T('Guardado como «⟨⟩»').replace('⟨⟩',n))}
  const p=renFor,n=uniqueName(name,p.id),nid=folderOf(n);
  try{
    if(CUR?.id===p.id)await leaveCurrent();
    const data=await Store.read(p.id);
    if(TAURI&&nid!==p.id)await TAURI.core.invoke('project_rename',{id:p.id,newId:nid});
    else if(!TAURI&&nid!==p.id)await Store.del(p.id);
    await Store.write(nid,data,{...p,id:undefined,name:n});
    if(CUR?.id===p.id){CUR={id:nid,name:n};pjHead()}
    try{if(localStorage.getItem(PJ_LAST)===p.id)localStorage.setItem(PJ_LAST,nid)}catch(e){}
    dlgClose('nmDlg');toast(T('Nombre cambiado'));if(!$('home').hidden)showHome();
  }catch(e){$('nmErr').textContent=String(e?.message||e);$('nmErr').hidden=false}
};
/* botones */
$('hNew').onclick=$('bNew').onclick=openNewDlg;
$('hTry').onclick=()=>enterSandbox(()=>blankState(16,16,FOREST.map(f=>({...f}))));
$('hOpen').onclick=()=>$('bOpen').click();
$('hManual').onclick=()=>openManual();
$('bHome').onclick=showHome;
$('bPjSave').onclick=()=>openNameDlg(null,true);
$('bExample').onclick=()=>enterSandbox(()=>{resetState();defaults()}).then(()=>{showGuide(true);toast(T('Proyecto de ejemplo abierto en «Solo probar». Tus proyectos no cambian.'))});
// guardar antes de cerrar la ventana
addEventListener('beforeunload',()=>{if(CUR&&pjT)saveProject()});
// primera vez con proyectos: lo que había en la mesa de trabajo pasa a ser un proyecto
async function migrate(){
  // Rescate: si la última vez no se pudo guardar, la mesa de trabajo tiene la copia más nueva.
  // También si con la versión 0.3.0 nunca se llegó a guardar ningún proyecto.
  try{
    const ls=localStorage.getItem(LSKEY),list=await Store.list();let r=null;
    try{r=JSON.parse(localStorage.getItem(PJ_RESCUE)||'null')}catch(e){}
    if(!r&&!list.length&&ls&&!localStorage.getItem(LSKEY+'-migrado2'))r={name:T('Mi proyecto')};
    localStorage.setItem(LSKEY+'-migrado','1');localStorage.setItem(LSKEY+'-migrado2','1');
    if(!r||!ls)return;
    load(JSON.parse(ls));pjList=list;const name=r.id&&list.some(p=>p.id===r.id)?r.name:uniqueName(r.name||T('Mi proyecto'));
    CUR={id:r.id&&list.some(p=>p.id===r.id)?r.id:folderOf(name),name};await saveProject();
    if(!localStorage.getItem(PJ_RESCUE))toast(T('Se recuperó tu trabajo en el proyecto «⟨⟩»').replace('⟨⟩',name));CUR=null;
  }catch(e){}
}

/* ---------- arranque ---------- */
function uiSync(){renderLayers();renderRef();$('gameZ').value=S.gameZ||2;$('gameBg').value=S.gameBg||'#1b2236';$('ckSync').checked=S.sync!==false;setTab(S.tab||'tile');setRTab(S.rtab||'tray');setTimeout(repInfo);syncToggles();renderKnown();$('ckGrid').checked=S.showGrid;$('ckSym').checked=S.showSym;$('ckSeam').checked=S.seam;$('inName').value=S.name;$('inW').value=S.w;$('inH').value=S.h;setTool(S.tool)}
function all(pal=true){layerSync();renderLayers();const tg=S._tgt;S._tgt=null;syncText();atSources();if(pal)renderPal();renderFrames();renderSets();$('knownSym').textContent=S.active;$('inW').value=S.w;$('inH').value=S.h;draw();status();preview();unknown();renderTray();renderPalCounts();colorCount();persist();S._tgt=tg}
function defaults(){
  S.sets=[{name:T('Bosque Oscuro'),pal:FOREST.map(f=>({...f}))},{name:T('Nieve'),pal:SNOW.map(f=>({...f}))},{name:T('Cueva de cristal'),pal:CAVE.map(f=>({...f}))}];S.si=0;
  $('txt').value=S.text=sampleText();
  const r=parseText(SAMPLE);S.w=r.w;S.h=r.h;S.grid=[];for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++)S.grid.push(r.rows[y][x]??'.');
  S.name='suelo_bosque';S.cols=6;S.active='M';S.pm='1x3';
  // bandeja: 3 piezas horizontales (suelo) y 3 verticales (pared) que encajan entre sí
  S.tiles=PIECES.map(pc=>({id:S.nextId++,name:T(pc.name),w:16,h:16,grid:fromRows(pc.rows,16,16)}));
  const id=n=>S.tiles[n].id,W=12,H=6,cells=Array(W*H).fill(0),put=(x,y,n)=>cells[y*W+x]=id(n);
  put(0,5,0);for(let x=1;x<11;x++)put(x,5,1);put(11,5,2);           // suelo largo
  put(2,2,3);put(2,3,4);put(2,4,5);                                   // pilar
  put(6,3,0);put(7,3,1);put(8,3,2);                                   // plataforma
  put(9,0,3);put(9,1,5);                                              // pilar corto colgando
  S.scene={w:W,h:H,cells,terr:Array(W*H).fill(-1)};S.sel=1;
  $('parseMsg').innerHTML='<span class="muted">Proyecto de ejemplo: la pieza «suelo centro» de 16×16. Cambia letras y pulsa «Pintar en el lienzo», o pinta encima. Las 6 piezas están en la bandeja.</span>';
}
function start(d){
  let ok=false;
  try{if(d&&d.state){load(d.state);ok=true}}catch(e){}
  if(!ok)try{const ls=localStorage.getItem(LSKEY);if(ls){load(JSON.parse(ls));ok=true}}catch(e){}
  if(!ok)defaults();
  let g=null;try{g=localStorage.getItem(LSKEY+'-guide')}catch(e){}showGuide(g!=='0');
  uiSync();if(!ok||S.autoZoom!==false)fitZoom();all();if(!ok)terrBrush();
  // la pantalla de inicio se muestra siempre; el último proyecto editado queda primero
  migrate().then(showHome);
  // app de escritorio: la interfaz ya está lista, se cierra la pantalla de carga
  if(TAURI)setTimeout(()=>TAURI.core.invoke('app_ready').catch(()=>{}),30);
}
function terrBrush(){if(!AUTOTILE)return;const m=$('scMode');if(m.querySelector('[value=t0]')){m.value='t0';renderScene()}}
window.claude?.hot?.snapshot?.(()=>({state:serialize()}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
restartTimer();
let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(preview,80)}).observe($('prevBox'));
addEventListener('pointerup',()=>{if(painting){painting=null;changed()}});
}
