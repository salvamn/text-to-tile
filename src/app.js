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
const S={sync:true,w:16,h:16,frames:[[]],fi:0,fps:6,play:false,onion:false,anims:[],terrains:[],sets:[{name:'Bosque Oscuro',pal:[]}],si:0,active:'M',tool:'pen',zoom:24,showGrid:true,showSym:true,pm:'3x3',seam:false,tiles:[],cols:4,sel:-1,text:'',name:'bosque',scene:{w:12,h:6,cells:[]},nextId:1,sceneGrid:true,mirror:{h:false,v:false},rectFill:false,known:'pico8'};
Object.defineProperty(S,'grid',{get(){return S.frames[S.fi]},set(v){S.frames[S.fi]=v}});
Object.defineProperty(S,'pal',{get(){return S.sets[S.si].pal},set(v){S.sets[S.si].pal=v}});
let undo=[],redo=[],hover=null;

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
const snap=()=>JSON.stringify({cols:S.cols,terrains:S.terrains,text:$('txt').value,w:S.w,h:S.h,frames:S.frames,fi:S.fi,anims:S.anims,sets:S.sets,si:S.si,tiles:S.tiles,scene:S.scene});
function restore(j){const o=JSON.parse(j);if(typeof o.text==='string')$('txt').value=S.text=o.text;S.terrains=o.terrains||[];if(o.cols)S.cols=o.cols;S.w=o.w;S.h=o.h;S.frames=o.frames;S.fi=Math.min(o.fi,o.frames.length-1);S.anims=o.anims;S.sets=o.sets;S.si=Math.min(S.si,o.sets.length-1);S.tiles=o.tiles;S.scene=o.scene;if(S.sel>=S.tiles.length)S.sel=S.tiles.length-1;if(S.play&&S.frames.length<2)S.play=false;restartTimer();all()}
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
  const m=palMap(),hz=z/2;
  // damero
  cx.fillStyle='#2a2c33';cx.fillRect(PAD,PAD,S.w*z,S.h*z);cx.fillStyle='#363944';
  for(let y=0;y<S.h*2;y++)for(let x=(y%2);x<S.w*2;x+=2)cx.fillRect(PAD+x*hz,PAD+y*hz,hz,hz);
  // papel cebolla: cuadro anterior en tenue donde el actual está vacío
  if(S.onion&&S.frames.length>1){const pg=S.frames[(S.fi-1+S.frames.length)%S.frames.length];cx.globalAlpha=.35;for(let i=0;i<S.w*S.h;i++){if(S.grid[i]!=='.')continue;const p=m.get(pg[i]);if(!p)continue;cx.fillStyle=p.hex;cx.fillRect(PAD+(i%S.w)*z,PAD+Math.floor(i/S.w)*z,z,z)}cx.globalAlpha=1}
  // píxeles
  const fs=Math.floor(z*.55);cx.textAlign='center';cx.textBaseline='middle';cx.font=`700 ${fs}px JetBrains Mono, monospace`;
  for(let y=0;y<S.h;y++)for(let x=0;x<S.w;x++){
    const s=S.grid[y*S.w+x];if(s==='.')continue;const p=m.get(s),px=PAD+x*z,py=PAD+y*z;
    if(p){cx.fillStyle=p.hex;cx.fillRect(px,py,z,z);if(S.showSym&&z>=14){cx.fillStyle=lum(p.hex)>140?'#0009':'#fff9';cx.fillText(s,px+z/2,py+z/2+1)}}
    else{cx.fillStyle='#4a0f1f';cx.fillRect(px,py,z,z);cx.strokeStyle='#ff5c7a';cx.lineWidth=1;cx.strokeRect(px+1.5,py+1.5,z-3,z-3);if(z>=10){cx.fillStyle='#ff9fb2';cx.fillText(s,px+z/2,py+z/2+1)}}
  }
  // cuadrícula
  if(S.showGrid&&z>=6){
    cx.lineWidth=1;
    for(let x=0;x<=S.w;x++){cx.strokeStyle=x%8===0?'#ffffff3a':'#ffffff14';cx.beginPath();cx.moveTo(PAD+x*z+.5,PAD);cx.lineTo(PAD+x*z+.5,PAD+S.h*z);cx.stroke()}
    for(let y=0;y<=S.h;y++){cx.strokeStyle=y%8===0?'#ffffff3a':'#ffffff14';cx.beginPath();cx.moveTo(PAD,PAD+y*z+.5);cx.lineTo(PAD+S.w*z,PAD+y*z+.5);cx.stroke()}
  }
  cx.strokeStyle='#4cc2ff66';cx.strokeRect(PAD-.5,PAD-.5,S.w*z+1,S.h*z+1);
  // hover
  if(S.mirror.h||S.mirror.v){cx.save();cx.strokeStyle='#ff9f43';cx.lineWidth=2;cx.setLineDash([6,4]);if(S.mirror.h){cx.beginPath();cx.moveTo(PAD+S.w*z/2,PAD-4);cx.lineTo(PAD+S.w*z/2,PAD+S.h*z+4);cx.stroke()}if(S.mirror.v){cx.beginPath();cx.moveTo(PAD-4,PAD+S.h*z/2);cx.lineTo(PAD+S.w*z+4,PAD+S.h*z/2);cx.stroke()}cx.restore()}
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
  if(!hover){$('status').textContent='Pasa el ratón sobre el lienzo para ver la posición.';return}
  const s=S.grid[hover.y*S.w+hover.x],p=palMap().get(s);
  $('status').textContent=`Columna ${hover.x}, Fila ${hover.y} · «${s}» ${s==='.'?'Transparente':p?(p.name||p.hex):'(no está en la paleta)'}`;
}

/* ---------- pintar ---------- */
let painting=null;
function rawPx(x,y,s){if(x<0||y<0||x>=S.w||y>=S.h)return;S.grid[y*S.w+x]=s}
// pinta un píxel y sus reflejos si el espejo está activo
function setPx(x,y,s){rawPx(x,y,s);const mx=S.w-1-x,my=S.h-1-y;if(S.mirror.h)rawPx(mx,y,s);if(S.mirror.v)rawPx(x,my,s);if(S.mirror.h&&S.mirror.v)rawPx(mx,my,s)}
function line(a,b,s){let x0=a.x,y0=a.y;const dx=Math.abs(b.x-x0),dy=-Math.abs(b.y-y0),sx=x0<b.x?1:-1,sy=y0<b.y?1:-1;let er=dx+dy;for(;;){setPx(x0,y0,s);if(x0===b.x&&y0===b.y)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}}
function rect(a,b,s,fill){const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(fill||x===x0||x===x1||y===y0||y===y1)setPx(x,y,s)}
function flood1(x,y,s){const t=S.grid[y*S.w+x];if(t===s)return;const st=[[x,y]];while(st.length){const[a,b]=st.pop();if(a<0||b<0||a>=S.w||b>=S.h)continue;const i=b*S.w+a;if(S.grid[i]!==t)continue;S.grid[i]=s;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}}
function flood(x,y,s){const mx=S.w-1-x,my=S.h-1-y;flood1(x,y,s);if(S.mirror.h)flood1(mx,y,s);if(S.mirror.v)flood1(x,my,s);if(S.mirror.h&&S.mirror.v)flood1(mx,my,s)}
function cellClamp(e){const r=cv.getBoundingClientRect();return{x:Math.max(0,Math.min(S.w-1,Math.floor((e.clientX-r.left-PAD)/S.zoom))),y:Math.max(0,Math.min(S.h-1,Math.floor((e.clientY-r.top-PAD)/S.zoom)))}}
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{
  const c=cellAt(e);if(!c)return;e.preventDefault();
  const erase=e.button===2||S.tool==='eraser',sym=erase?'.':S.active;
  if(S.tool==='pick'&&e.button!==2){setActive(S.grid[c.y*S.w+c.x]);setTool(S.active==='.'?'eraser':'pen');return}
  if(S.tool==='fill'&&e.button!==2){push();flood(c.x,c.y,S.active);changed();return}
  push();cv.setPointerCapture(e.pointerId);
  if(S.tool==='line'||S.tool==='rect'){painting={shape:S.tool,start:c,base:[...S.grid],sym};setPx(c.x,c.y,sym);changed(true);return}
  painting={last:c,sym};setPx(c.x,c.y,sym);changed(true);
});
cv.addEventListener('pointermove',e=>{
  const c=cellAt(e);
  if(painting?.shape){const p=cellClamp(e);S.grid=[...painting.base];if(painting.shape==='line')line(painting.start,p,painting.sym);else rect(painting.start,p,painting.sym,S.rectFill);painting.end=p;changed(true)}
  else if(painting&&c){line(painting.last,c,painting.sym);painting.last=c;changed(true)}
  if((c?.x)!==(hover?.x)||(c?.y)!==(hover?.y)){hover=c;draw();status()}
});
const endPaint=()=>{if(painting){painting=null;changed()}};
cv.addEventListener('pointerup',endPaint);cv.addEventListener('pointercancel',endPaint);
cv.addEventListener('pointerleave',()=>{if(!painting){hover=null;draw();status()}});
cv.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();setZoom(S.zoom+(e.deltaY<0?2:-2))},{passive:false});

/* ---------- cambios y guardado ---------- */
let saveT,liveT;
function changed(light){
  draw();status();
  syncText();
  clearTimeout(liveT);liveT=setTimeout(()=>{preview();unknown();renderPalCounts();if(!light){renderScene();renderFrames()}},light?60:0);
  persist();
}
function persist(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(LSKEY,JSON.stringify(serialize()))}catch(e){}},400)}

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
}
function countSyms(){const m=new Map();for(const s of S.grid)m.set(s,(m.get(s)||0)+1);return m}
function renderPalCounts(){const c=countSyms();document.querySelectorAll('#pal [data-ct]').forEach(e=>e.textContent=(c.get(e.dataset.ct)||0)+' px');const t=document.querySelector('#pal .n2');if(t)t.textContent=`Reservado · ${c.get('.')||0} px`}
function setActive(s){S.active=s;const ks=$('knownSym');if(ks)ks.textContent=s;document.querySelectorAll('#pal .pi').forEach(e=>e.classList.toggle('on',(e.dataset.s??S.pal[e.dataset.i]?.s)===s));persist()}
function setTool(t){S.tool=t;document.querySelectorAll('#tools button[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t))}
function syncToggles(){$('bMirH').classList.toggle('on',S.mirror.h);$('bMirV').classList.toggle('on',S.mirror.v);$('bRectFill').classList.toggle('on',S.rectFill);$('bRectFill').textContent='■ Relleno: '+(S.rectFill?'sí':'no')}
$('bMirH').onclick=()=>{S.mirror.h=!S.mirror.h;syncToggles();draw();persist()};
$('bMirV').onclick=()=>{S.mirror.v=!S.mirror.v;syncToggles();draw();persist()};
$('bRectFill').onclick=()=>{S.rectFill=!S.rectFill;setTool('rect');syncToggles();persist()};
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
$('txt').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();applyText()}});
$('txt').addEventListener('input',()=>{S.text=$('txt').value;persist();lastTyped=Date.now();if(!S.sync)return;clearTimeout(typeT);typeT=setTimeout(()=>applyText(true),450)});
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
function renderTray(){
  const tr=$('tray');S.cols=Math.max(1,Math.min(64,S.cols|0));$('inCols').value=S.cols;
  tr.style.gridTemplateColumns=`repeat(${S.cols},minmax(0,1fr))`;
  tr.innerHTML='';
  S.tiles.forEach((t,i)=>{const b=document.createElement('button');b.className='tc'+(i===S.sel?' on':'');b.dataset.i=i;b.title=`Tile ${i}${t.name?' · '+t.name:''} (doble clic para editar)`;b.style.setProperty('--ar',t.w/t.h);b.append(tileCanvas(t.grid,t.w,t.h));const n=document.createElement('i'),an=S.anims.find(a=>a.ids.includes(t.id));n.textContent=i+(an?(an.ids[0]===t.id?' ▶'+an.ids.length:' ·'):'');if(an)b.title+=' · animación';b.append(n);b.classList.add('checker');tr.append(b)});
  $('trayEmpty').style.display=S.tiles.length?'none':'block';
  const has=S.sel>=0&&S.sel<S.tiles.length;['bTLoad','bTRep','bTL','bTR','bTDel'].forEach(id=>$(id).disabled=!has);
  if(S.tiles.length){const rows=Math.ceil(S.tiles.length/S.cols),tw=S.tiles[0].w,th=S.tiles[0].h;$('trayInfo').textContent=`${S.tiles.length} tile${S.tiles.length>1?'s':''} de ${tw}×${th} · hoja ${S.cols} col × ${rows} fila${rows>1?'s':''} = ${S.cols*tw}×${rows*th} px`}else $('trayInfo').textContent='';
  $('trayCount').textContent=S.tiles.length?'('+S.tiles.length+')':'';expInfo();atSources();renderScene();
}
function sizeOk(){if(!S.tiles.length)return true;const t=S.tiles.find((x,i)=>i!==S.sel)||S.tiles[0];if(S.tiles.length===1&&S.sel===0)return true;if(t.w!==S.w||t.h!==S.h){toast(`Todos los tiles de la bandeja deben medir ${t.w}×${t.h}; el actual mide ${S.w}×${S.h}.`);return false}return true}
$('bTAdd').onclick=()=>{if(S.tiles.length&&(S.tiles[0].w!==S.w||S.tiles[0].h!==S.h))return toast(`La bandeja usa tiles de ${S.tiles[0].w}×${S.tiles[0].h}; el actual mide ${S.w}×${S.h}.`);push();S.tiles.push({id:S.nextId++,w:S.w,h:S.h,grid:[...S.grid],name:''});S.sel=S.tiles.length-1;renderTray();persist();toast(`Guardado como tile ${S.sel}`)};
$('tray').addEventListener('click',e=>{const b=e.target.closest('.tc');if(!b)return;S.sel=+b.dataset.i;$('scMode').value='tile';renderTray()});
$('tray').addEventListener('dblclick',e=>{const b=e.target.closest('.tc');if(b){S.sel=+b.dataset.i;loadSel()}});
function loadSel(){const t=S.tiles[S.sel];if(!t)return;push();setSize(t.w,t.h);S.grid=[...t.grid];$('txt').value=S.text=genText();all();toast(`Editando tile ${S.sel}. Usa «Reemplazar» para guardar los cambios en la bandeja.`)}
$('bTLoad').onclick=loadSel;
$('bTRep').onclick=()=>{if(!sizeOk())return;push();S.tiles[S.sel]={...S.tiles[S.sel],w:S.w,h:S.h,grid:[...S.grid]};renderTray();persist();toast(`Tile ${S.sel} reemplazado`)};
function mv(d){const j=S.sel+d;if(j<0||j>=S.tiles.length)return;push();[S.tiles[S.sel],S.tiles[j]]=[S.tiles[j],S.tiles[S.sel]];S.sel=j;renderTray();persist()}
$('bTL').onclick=()=>mv(-1);$('bTR').onclick=()=>mv(1);
$('bTDel').onclick=()=>{push();const gone=S.tiles[S.sel].id;S.scene.cells=S.scene.cells.map(v=>v===gone?0:v);S.anims=S.anims.map(a=>({...a,ids:a.ids.filter(id=>id!==gone)})).filter(a=>a.ids.length>1);S.terrains.forEach(tr=>{for(const k in tr.map)if(tr.map[k]===gone)delete tr.map[k]});S.tiles.splice(S.sel,1);S.sel=Math.min(S.sel,S.tiles.length-1);renderTray();persist();toast('Tile eliminado. Ctrl+Z para deshacer.')};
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
function sceneFix(){const s=S.scene;s.w=Math.max(1,Math.min(200,s.w|0||12));s.h=Math.max(1,Math.min(200,s.h|0||6));if(s.cells.length!==s.w*s.h){s.cells=Array.from({length:s.w*s.h},(_,i)=>s.cells[i]||0)}if(!s.terr||s.terr.length!==s.w*s.h)s.terr=Array.from({length:s.w*s.h},(_,i)=>s.terr?.[i]??-1)}
function sceneCanvas(k,grid){
  sceneFix();const s=S.scene,[tw,th]=tileSz(),c=document.createElement('canvas');c.width=s.w*tw*k;c.height=s.h*th*k;
  const x=c.getContext('2d');x.imageSmoothingEnabled=false;const cache=new Map();S.tiles.forEach(t=>cache.set(t.id,tileCanvas(t.grid,t.w,t.h)));
  const now=performance.now(),am=new Map();S.anims.forEach(a=>{const f=Math.floor(now/a.ms);a.ids.forEach((id,j)=>am.set(id,a.ids[(j+f)%a.ids.length]))});
  s.cells.forEach((id,i)=>{const t=cache.get(am.get(id)??id);if(t)x.drawImage(t,(i%s.w)*tw*k,Math.floor(i/s.w)*th*k,tw*k,th*k)});
  if(grid){x.strokeStyle='#ffffff22';x.lineWidth=1;for(let i=1;i<s.w;i++){x.beginPath();x.moveTo(i*tw*k+.5,0);x.lineTo(i*tw*k+.5,c.height);x.stroke()}for(let j=1;j<s.h;j++){x.beginPath();x.moveTo(0,j*th*k+.5);x.lineTo(c.width,j*th*k+.5);x.stroke()}}
  return c;
}
function renderScene(){
  sceneFix();const s=S.scene,[tw,th]=tileSz(),avail=Math.max(200,$('scWrap').clientWidth-20),k=Math.max(1,Math.min(6,Math.floor(avail/(s.w*tw)),Math.floor(availH(220)/(s.h*th))));
  const src=sceneCanvas(k,S.sceneGrid);scv.width=src.width;scv.height=src.height;scv.getContext('2d').drawImage(src,0,0);
  $('inScW').value=s.w;$('inScH').value=s.h;$('ckScGrid').checked=S.sceneGrid;
  const md=$('scMode'),cur=md.value;md.hidden=!S.terrains.length;md.innerHTML='<option value="tile">Pincel: tile elegido de la bandeja</option>'+S.terrains.map((tr,i)=>`<option value="t${i}">${esc(tr.kind==='set'?'Pincel de terreno: '+tr.name:'Pincel: '+tr.name+' (autotile '+tr.kind+')')}</option>`).join('');md.value=[...md.options].some(o=>o.value===cur)?cur:'tile';
  const t=S.tiles[S.sel],b=$('scBrush');b.innerHTML='';if(md.value!=='tile'){b.textContent='Pintando terreno: los bordes se ajustan solos';return}
  if(t){b.append('Colocando: tile '+S.sel+(t.name?' ('+t.name+')':'')+' ');b.append(tileCanvas(t.grid,t.w,t.h))}else b.textContent='Guarda un tile en la bandeja para colocarlo aquí';
}
function scCell(e){const r=scv.getBoundingClientRect(),s=S.scene,x=Math.floor((e.clientX-r.left)/r.width*s.w),y=Math.floor((e.clientY-r.top)/r.height*s.h);return x>=0&&y>=0&&x<s.w&&y<s.h?y*s.w+x:-1}
scv.addEventListener('contextmenu',e=>e.preventDefault());
function scPut(i,v){const s=S.scene;if(v&&v.terr!=null){s.terr[i]=v.terr;applyTerrains()}else{s.terr[i]=-1;s.cells[i]=v;if(s.terr.some(x=>x>=0))applyTerrains()}}
const scBrushVal=right=>{const m=AUTOTILE?$('scMode').value:'tile';if(right)return 0;if(/^t\d+$/.test(m))return{terr:+m.slice(1)};return S.tiles[S.sel]?.id};
let scLast=-1;
scv.addEventListener('pointerdown',e=>{const i=scCell(e);if(i<0)return;e.preventDefault();const v=scBrushVal(e.button===2);if(v==null)return toast('Primero elige un tile en la bandeja');push();scPaint=v;scLast=i;scPut(i,v);scv.setPointerCapture(e.pointerId);renderScene()});
// al arrastrar rápido se rellenan también las celdas intermedias
scv.addEventListener('pointermove',e=>{
  if(scPaint==null)return;const i=scCell(e);if(i<0||i===scLast)return;const s=S.scene;
  let x0=scLast%s.w,y0=Math.floor(scLast/s.w);const x1=i%s.w,y1=Math.floor(i/s.w),dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let er=dx+dy,ch=false;
  for(;;){const j=y0*s.w+x0,same=scPaint.terr!=null?s.terr[j]===scPaint.terr:(s.terr[j]<0&&s.cells[j]===scPaint);if(!same){scPut(j,scPaint);ch=true}if(x0===x1&&y0===y1)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}
  scLast=i;if(ch)renderScene();
});
const scEnd=()=>{if(scPaint!=null){scPaint=null;persist()}};scv.addEventListener('pointerup',scEnd);scv.addEventListener('pointercancel',scEnd);
$('bScSize').onclick=()=>{const w=Math.max(1,Math.min(200,+$('inScW').value|0)),h=Math.max(1,Math.min(200,+$('inScH').value|0)),s=S.scene;if(w===s.w&&h===s.h)return;push();
  // se mantiene pegado abajo a la izquierda, para que el suelo no se pierda
  sceneFix();const c=[],r=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const oy=y-(h-s.h),ok=x<s.w&&oy>=0&&oy<s.h;c.push(ok?s.cells[oy*s.w+x]:0);r.push(ok?s.terr[oy*s.w+x]:-1)}s.w=w;s.h=h;s.cells=c;s.terr=r;applyTerrains();renderScene();persist()};
$('bScFloor').onclick=()=>{const v=scBrushVal(false);if(v==null)return toast('Primero elige un tile en la bandeja');push();sceneFix();const s=S.scene;for(let x=0;x<s.w;x++)scPut((s.h-1)*s.w+x,v);renderScene();persist()};
$('bScClear').onclick=()=>{push();S.scene.cells=S.scene.cells.map(()=>0);S.scene.terr=S.scene.cells.map(()=>-1);renderScene();persist();toast('Escena vacía. Ctrl+Z para deshacer.')};
$('ckScGrid').onchange=e=>{S.sceneGrid=e.target.checked;renderScene();persist()};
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
function pickPiece(up,dn,lf,rt){
  if(lf&&rt)return up&&dn?'U':up?'PT':dn?'PB':'PM';
  if(up&&dn)return lf?'FL':rt?'FR':'FC';
  const v=up?'T':dn?'B':'',hz=lf?'L':rt?'R':'';return(v+hz)||'C';
}
const DEMO=['..............','...#.###......','...#.....#####','...#.....#####','##############','##############'];
function demoCanvas(set){
  const map=new Map(set.map(s=>[s.key,s])),H=DEMO.length,W=DEMO[0].length,{w,h}=set[0],k=Math.max(1,Math.min(4,Math.floor(620/(W*w))));
  const c=document.createElement('canvas');c.width=W*w*k;c.height=H*h*k;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const on=(a,b)=>a<0||a>=W||b>=H?true:b<0?false:DEMO[b][a]==='#';
  for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){if(DEMO[y][xx]!=='#')continue;const s=map.get(pickPiece(!on(xx,y-1),!on(xx,y+1),!on(xx-1,y),!on(xx+1,y)));if(s)x.drawImage(tileCanvas(s.grid,w,h),xx*w*k,y*h*k,w*k,h*k)}
  return c;
}
let atLast=null;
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
  atLast={o,set};const d=$('atDemo'),dc=demoCanvas(set);d.hidden=false;d.width=dc.width;d.height=dc.height;d.getContext('2d').drawImage(dc,0,0);
  $('atSet').innerHTML='';set.forEach(s=>{const f=document.createElement('figure'),c=tileCanvas(s.grid,s.w,s.h);c.classList.add('checker');f.append(c,T(s.name));$('atSet').append(f)});
  $('atInfo').textContent=`${set.length} piezas de ${set[0].w}×${set[0].h}`;$('atAdd').disabled=false;
};
$('atAdd').onclick=()=>{
  if(!atLast)return;const{o,set}=atLast,{w,h}=set[0];
  if(S.tiles.length&&(S.tiles[0].w!==w||S.tiles[0].h!==h))return toast(`La bandeja usa tiles de ${S.tiles[0].w}×${S.tiles[0].h}.`);
  push();const map={};set.forEach(s=>{const id=S.nextId++;S.tiles.push({id,w,h,grid:[...s.grid],name:o.name+' · '+T(s.name)});map[s.key]=id});
  S.terrains.push({name:o.name,kind:'set',map,color:palMap().get(o.out)?.hex||'#5B8C3E'});
  if(S.cols<8)S.cols=8;
  renderTray();setTab('scene');$('scMode').value='t'+(S.terrains.length-1);renderScene();persist();
  toast(`${set.length} piezas en la bandeja. En la Vista de escena ya puedes pintar con «${o.name}».`);
};
function applyTerrains(){
  sceneFix();const s=S.scene,on=(x,y,ti)=>x<0||x>=s.w||y>=s.h?true:y<0?false:s.terr[y*s.w+x]===ti;
  for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const i=y*s.w+x,ti=s.terr[i];if(ti<0)continue;const tr=S.terrains[ti];if(!tr){s.terr[i]=-1;continue}
    if(tr.kind==='set'){s.cells[i]=tr.map[pickPiece(!on(x,y-1,ti),!on(x,y+1,ti),!on(x-1,y,ti),!on(x+1,y,ti))]||0;continue}
    const m=(on(x,y-1,ti)?1:0)|(on(x+1,y,ti)?2:0)|(on(x,y+1,ti)?4:0)|(on(x-1,y,ti)?8:0)|(on(x+1,y-1,ti)?16:0)|(on(x+1,y+1,ti)?32:0)|(on(x-1,y+1,ti)?64:0)|(on(x-1,y-1,ti)?128:0);
    s.cells[i]=tr.map[atKey(m,tr.kind)]||0}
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
  const rows=[];for(let y=0;y<s.h;y++)rows.push(s.cells.slice(y*s.w,y*s.w+s.w).map(id=>idx.get(id)||0).join(','));
  return`<?xml version="1.0" encoding="UTF-8"?>
<map version="1.10" tiledversion="1.10.2" orientation="orthogonal" renderorder="right-down" width="${s.w}" height="${s.h}" tilewidth="${i.tw}" tileheight="${i.th}" infinite="0" nextlayerid="2" nextobjectid="1">
 ${tilesetTag(i,'firstgid="1" ')}
 <layer id="1" name="Suelo" width="${s.w}" height="${s.h}">
  <data encoding="csv">
${rows.join(',\n')}
</data>
 </layer>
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
$('eCopyTmx').onclick=()=>S.tiles.length?copy(tmxXml(),'Mapa .tmx'):toast('La bandeja está vacía');
$('eCopyDart').onclick=()=>copy(dartCode(),'Código Dart');

/* ---------- animación ---------- */
function renderFrames(){
  const f=$('frames');f.innerHTML='';
  S.frames.forEach((g,i)=>{const b=document.createElement('button');b.className='checker'+(i===S.fi?' on':'');b.dataset.i=i;b.title='Cuadro '+(i+1);b.append(tileCanvas(g,S.w,S.h));const n=document.createElement('i');n.textContent=i+1;b.append(n);f.append(b)});
  $('frInfo').textContent=`${S.frames.length} cuadro${S.frames.length>1?'s':''} · editando el ${S.fi+1}`;
  $('bFrDel').disabled=$('bFrL').disabled=$('bFrR').disabled=S.frames.length<2;
  $('bPlay').textContent=S.play?'■ Detener':'▶ Reproducir';$('inFps').value=S.fps;$('ckOnion').checked=S.onion;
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
  vars.forEach((it,i)=>{const b=document.createElement('button');b.className='checker'+(it.on?' on':'');b.dataset.i=i;b.title='Clic: marcar · doble clic: abrir en el lienzo';b.append(tileCanvas(it.grid,S.w,S.h));const m=document.createElement('i');m.textContent=it.on?'✓':'';b.append(m);v.append(b)});
  const any=vars.some(x=>x.on);$('bVarAdd').disabled=$('bVarFr').disabled=!any;
}
$('bVarGen').onclick=()=>{const n=Math.max(1,Math.min(12,+$('inVarN').value|0||4));vars=Array.from({length:n},()=>({grid:makeVariant(S.grid),on:true,w:S.w,h:S.h}));renderVars()};
$('vars').onclick=e=>{const b=e.target.closest('button');if(!b)return;vars[+b.dataset.i].on=!vars[+b.dataset.i].on;renderVars()};
$('vars').ondblclick=e=>{const b=e.target.closest('button');if(!b)return;const it=vars[+b.dataset.i];if(it.w!==S.w||it.h!==S.h)return toast('El lienzo cambió de tamaño; genera de nuevo');push();S.grid=[...it.grid];$('txt').value=S.text=genText();all()};
const varsOk=()=>{const ok=vars.filter(x=>x.on&&x.w===S.w&&x.h===S.h);if(!ok.length)toast('Marca al menos una variante del tamaño actual');return ok};
$('bVarAdd').onclick=()=>{const ok=varsOk();if(!ok.length)return;if(S.tiles.length&&(S.tiles[0].w!==S.w||S.tiles[0].h!==S.h))return toast(`La bandeja usa tiles de ${S.tiles[0].w}×${S.tiles[0].h}.`);push();ok.forEach(x=>S.tiles.push({id:S.nextId++,w:S.w,h:S.h,grid:[...x.grid],name:T('variante')}));S.sel=S.tiles.length-1;renderTray();persist();toast(`${ok.length} variante${ok.length>1?'s':''} en la bandeja`)};
$('bVarFr').onclick=()=>{const ok=varsOk();if(!ok.length)return;push();S.frames.splice(S.fi+1,0,...ok.map(x=>[...x.grid]));all();toast(`${ok.length} cuadro${ok.length>1?'s':''} añadido${ok.length>1?'s':''}: pulsa «▶ Reproducir» para verlos`)};

/* ---------- proyecto ---------- */
const palOut=pal=>pal.map(p=>({symbol:p.s,hex:p.hex,name:p.name||''}));
function serialize(){sceneFix();const idx=new Map(S.tiles.map((t,j)=>[t.id,j+1]));return{app:'text-to-tile',version:2,tileW:S.w,tileH:S.h,palette:palOut(S.pal),palettes:S.sets.map(st=>({name:st.name,colors:palOut(st.pal)})),activePalette:S.si,transparent:'.',map:toRows(S.grid,S.w,S.h),frames:S.frames.map(g=>toRows(g,S.w,S.h)),fps:S.fps,animations:S.anims.map(a=>({tiles:a.ids.map(id=>S.tiles.findIndex(t=>t.id===id)).filter(i=>i>=0),ms:a.ms})),text:$('txt').value,tileset:{columns:S.cols,tiles:S.tiles.map(t=>({name:t.name||'',w:t.w,h:t.h,map:toRows(t.grid,t.w,t.h)}))},scene:{w:S.scene.w,h:S.scene.h,cells:S.scene.cells.map(id=>idx.get(id)||0),terrain:S.scene.terr},terrains:S.terrains.map(tr=>({name:tr.name,kind:tr.kind,color:tr.color,tiles:Object.fromEntries(Object.entries(tr.map).map(([k,id])=>[k,(idx.get(id)||0)-1]).filter(([,v])=>v>=0))})),ui:{active:S.active,tool:S.tool,zoom:S.zoom,showGrid:S.showGrid,showSym:S.showSym,preview:S.pm,seam:S.seam,name:S.name,sceneGrid:S.sceneGrid,mirror:S.mirror,rectFill:S.rectFill,known:S.known,onion:S.onion,sync:S.sync,tab:S.tab,rtab:S.rtab,autoZoom:S.autoZoom!==false}}}
function palIn(arr){const seen=new Set();return(arr||[]).map(p=>({s:chars(String(p.symbol??p.s??''))[0],hex:normHex(p.hex)||'#FF00FF',name:p.name||''})).filter(p=>p.s&&p.s!=='.'&&!seen.has(p.s)&&seen.add(p.s))}
function load(o){
  if(!o||!Array.isArray(o.map))throw new Error('formato');
  S.sets=Array.isArray(o.palettes)&&o.palettes.length?o.palettes.map((st,i)=>({name:String(st.name||'Paleta '+(i+1)),pal:palIn(st.colors)})):[{name:'Paleta 1',pal:palIn(o.palette)}];
  S.si=Math.max(0,Math.min(S.sets.length-1,o.activePalette|0));syncSyms();
  S.w=Math.max(1,Math.min(MAXD,o.tileW|0||16));S.h=Math.max(1,Math.min(MAXD,o.tileH|0||16));S.frames=Array.isArray(o.frames)&&o.frames.length?o.frames.map(f=>fromRows(f,S.w,S.h)):[fromRows(o.map,S.w,S.h)];S.fi=0;S.fps=Math.max(1,Math.min(30,o.fps|0||6));
  S.nextId=1;S.cols=o.tileset?.columns|0||4;S.tiles=(o.tileset?.tiles||[]).map(t=>({id:S.nextId++,name:t.name||'',w:t.w|0||S.w,h:t.h|0||S.h,grid:fromRows(t.map||[],t.w|0||S.w,t.h|0||S.h)}));S.sel=S.tiles.length?0:-1;
  S.anims=(o.animations||[]).map(a=>({ids:(a.tiles||[]).map(v=>S.tiles[v|0]?.id).filter(Boolean),ms:Math.max(16,a.ms|0||166)})).filter(a=>a.ids.length>1);
  S.terrains=(o.terrains||[]).map(tr=>({name:String(tr.name||'Terreno'),kind:tr.kind==='set'?'set':tr.kind==='16'?'16':'47',color:normHex(tr.color)||'#5B8C3E',map:Object.fromEntries(Object.entries(tr.tiles||{}).map(([k,v])=>[k,S.tiles[v|0]?.id]).filter(([,id])=>id))}));
  const sc0=o.scene||{};S.scene={w:sc0.w|0||12,h:sc0.h|0||6,cells:(sc0.cells||[]).map(v=>S.tiles[(v|0)-1]?.id||0),terr:Array.isArray(sc0.terrain)?sc0.terrain.map(v=>v|0):undefined};sceneFix();S.sceneGrid=o.ui?.sceneGrid!==false;
  const u=o.ui||{};S.active=u.active??S.pal[0]?.s??'.';S.tool=u.tool||'pen';S.zoom=u.zoom||24;S.showGrid=u.showGrid!==false;S.showSym=u.showSym!==false;S.pm=u.preview==='1x3'?'1x3':'3x3';S.seam=!!u.seam;S.name=u.name||S.name;S.mirror={h:!!u.mirror?.h,v:!!u.mirror?.v};S.rectFill=!!u.rectFill;S.known=KNOWN[u.known]?u.known:'pico8';S.onion=!!u.onion;S.sync=u.sync!==false;S.tab=u.tab||'tile';S.rtab=u.rtab||'tray';S.autoZoom=u.autoZoom!==false;
  $('txt').value=S.text=typeof o.text==='string'?o.text:'';
}
$('eJson').onclick=()=>save(`${fname()}.json`,new Blob([JSON.stringify(serialize(),null,2)],{type:'application/json'}));
$('eCopyJson').onclick=()=>copy(JSON.stringify(serialize(),null,2),'Proyecto JSON');
function openProject(text,name){try{const o=JSON.parse(text);push();load(o);uiSync();all();toast('Proyecto «'+name+'» cargado')}catch(err){toast('No pude leer ese archivo: ¿es un proyecto de Text to Tile?')}}
$('bOpen').onclick=async()=>{
  if(!TAURI)return $('fileIn').click();
  try{
    const path=await TAURI.dialog.open({multiple:false,directory:false,filters:[{name:T('Proyecto de Text to Tile'),extensions:['json']}]});
    if(!path)return;
    openProject(await TAURI.core.invoke('read_text',{path}),String(path).split(/[\\/]/).pop());
  }catch(e){toast('No se pudo abrir: '+e)}
};
$('fileIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;openProject(await f.text(),f.name)};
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
  const en=(window.I18N&&window.I18N.lang)==='en';
  const what=$('aiWhat').value.trim()||(en?'a ground tile for a 2D platformer':'un tile de suelo para un juego de plataformas 2D');
  const kind=$('aiKind').value,n=Math.max(2,Math.min(12,$('aiN').value|0||4)),mine=$('aiPal').value==='mine'&&S.pal.length>0;
  const nc=Math.max(3,Math.min(16,$('aiNC').value|0||6)),json=$('aiFmt').value==='json',seam=$('aiSeam').checked;
  const W=S.w,H=S.h,L=[];
  const palLines=S.pal.map(p=>`${p.s} = ${p.hex}${p.name?' ('+p.name+')':''}`);
  const count={tile:1,terrain:9,vars:n,anim:n}[kind];
  if(en){
    L.push('You are a pixel art artist. Design '+(kind==='terrain'?'a terrain set':kind==='anim'?'an animated tile':kind==='vars'?`${n} variants of one tile`:'a tile')+' for a 2D game: '+what+'.','');
    L.push(`Size: every tile is exactly ${W}×${H} pixels (${H} rows of ${W} letters).`);
    if(mine){L.push('Palette (use ONLY these letters; "." is transparent):',...palLines)}
    else L.push(`Palette: propose ${nc} colors that suit the theme. For each color give one uppercase letter, its hex code and a name, like "L = #A3C95B (moss light)". Use "." for transparent.`);
    L.push('','Rules:','- Light comes from the top left; shadows go to the bottom right.','- At most 3 shades per material. Avoid single stray pixels of a different color.');
    if(seam&&kind!=='terrain')L.push(`- It must tile without seams: column ${W-1} continues into column 0 and row ${H-1} continues into row 0.`);
    if(kind==='terrain')L.push('- Give 9 pieces that fit together, in this order: top left corner, top edge, top right corner, left edge, center, right edge, bottom left corner, bottom edge, bottom right corner.','- The center repeats without seams in all 4 directions. The outer edges are closed with the darkest color.');
    if(kind==='vars')L.push(`- Give ${n} tiles in the same style, each slightly different, that can be mixed without the change showing.`);
    if(kind==='anim')L.push(`- Give ${n} animation frames of the same tile. Only a few pixels change from one frame to the next, and the last frame leads back into the first.`);
    L.push('','Answer format:');
    if(json){L.push('Reply only with a JSON code block like this:','{','  "palette": [ {"symbol": "L", "hex": "#A3C95B", "name": "moss light"} ],','  "tileset": { "tiles": [ {"name": "piece name", "map": ["L L M . …", "…"]} ] }','}',`Each "map" has ${H} rows and each row has ${W} letters separated by spaces. Give ${count} tile${count>1?'s':''} in "tiles".`)}
    else{L.push('Reply with a code block.'+(mine?'':' First the palette, one line per color: L = #A3C95B (moss light).')+` Then each tile, starting with a line "// piece name", and its ${H} rows like this:`,'Fila 0: L L M . …',`Each row has ${W} letters separated by spaces. Give ${count} tile${count>1?'s':''}.`)}
    L.push('',`Before answering, check that every row has exactly ${W} letters and every tile has ${H} rows.`);
  }else{
    L.push('Eres un artista de pixel art. Diseña '+(kind==='terrain'?'un set de terreno':kind==='anim'?'un tile animado':kind==='vars'?`${n} variantes de un mismo tile`:'un tile')+' para un juego 2D: '+what+'.','');
    L.push(`Tamaño: cada tile mide exactamente ${W}×${H} píxeles (${H} filas de ${W} letras).`);
    if(mine){L.push('Paleta (usa SOLO estas letras; «.» es transparente):',...palLines)}
    else L.push(`Paleta: propón ${nc} colores que combinen con el tema. Para cada color dame una letra mayúscula, su código hex y un nombre, así: «L = #A3C95B (luz musgo)». Usa «.» para lo transparente.`);
    L.push('','Reglas:','- La luz viene de arriba a la izquierda; las sombras van abajo a la derecha.','- Máximo 3 tonos por material. Evita píxeles sueltos de un color distinto.');
    if(seam&&kind!=='terrain')L.push(`- Debe repetirse sin cortes: la columna ${W-1} continúa en la columna 0 y la fila ${H-1} continúa en la fila 0.`);
    if(kind==='terrain')L.push('- Entrega 9 piezas que encajen entre sí, en este orden: esquina superior izquierda, borde superior, esquina superior derecha, borde izquierdo, centro, borde derecho, esquina inferior izquierda, borde inferior, esquina inferior derecha.','- El centro se repite sin cortes en las 4 direcciones. Los bordes exteriores se cierran con el color más oscuro.');
    if(kind==='vars')L.push(`- Entrega ${n} tiles del mismo estilo, cada uno un poco distinto, que se puedan mezclar sin que se note el cambio.`);
    if(kind==='anim')L.push(`- Entrega ${n} cuadros de animación del mismo tile. De un cuadro al siguiente cambian pocos píxeles, y el último vuelve al primero.`);
    L.push('','Formato de la respuesta:');
    if(json){L.push('Responde solo con un bloque de código JSON así:','{','  "palette": [ {"symbol": "L", "hex": "#A3C95B", "name": "luz musgo"} ],','  "tileset": { "tiles": [ {"name": "nombre de la pieza", "map": ["L L M . …", "…"]} ] }','}',`Cada "map" tiene ${H} filas y cada fila ${W} letras separadas por espacio. Entrega ${count} tile${count>1?'s':''} en "tiles".`)}
    else{L.push('Responde con un bloque de código.'+(mine?'':' Primero la paleta, una línea por color: L = #A3C95B (luz musgo).')+` Luego cada tile, empezando con una línea «// nombre de la pieza», y sus ${H} filas así:`,'Fila 0: L L M . …',`Cada fila lleva ${W} letras separadas por espacio. Entrega ${count} tile${count>1?'s':''}.`)}
    L.push('',`Antes de responder, revisa que cada fila tenga exactamente ${W} letras y cada tile ${H} filas.`);
  }
  return L.join('\n');
}
function aiUpdate(){
  const kind=$('aiKind').value;$('aiN').closest('label').hidden=!(kind==='vars'||kind==='anim');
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
document.addEventListener('drop',async e=>{const f=e.dataTransfer?.files?.[0];if(!f)return;e.preventDefault();if(/\.json$/i.test(f.name)){try{push();load(JSON.parse(await f.text()));uiSync();all();toast('Proyecto cargado')}catch(err){toast('Ese JSON no es un proyecto válido')}}else if(/\.(txt|md)$/i.test(f.name)){$('txt').value=await f.text();applyText()}});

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
  if(e.key==='Escape'){$('help').classList.remove('v');$('about').classList.remove('v');closePaste();closeAI()}
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='o'){e.preventDefault();$('bOpen').click();return}
  if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='v'){e.preventDefault();openPaste();return}
  const tg=e.target.tagName;if(/INPUT|TEXTAREA|SELECT/.test(tg))return;
  const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();e.shiftKey?doRedo():doUndo();return}
  if((e.ctrlKey||e.metaKey)&&k==='y'){e.preventDefault();doRedo();return}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(k==='b')setTool('pen');else if(k==='e')setTool('eraser');else if(k==='g')setTool('fill');else if(k==='i')setTool('pick');else if(k==='l')setTool('line');else if(k==='r')setTool('rect');else if(k==='m')$('bMirH').click();else if(k==='n')$('bMirV').click();
  else if(k==='+'||k==='=')setZoom(S.zoom+2);else if(k==='-')setZoom(S.zoom-2);
  else if(k==='0'){setActive('.');setTool('eraser')}
  else if(k===','&&S.frames.length>1)useFrame(S.fi-1);else if(k==='.'&&S.frames.length>1)useFrame(S.fi+1);
  else if(k==='['&&S.sets.length>1)useSet(S.si-1);else if(k===']'&&S.sets.length>1)useSet(S.si+1);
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
 ['boxPal','Cada color tiene una <b>letra</b>. Cambia un color y todo el dibujo se recolorea; prueba otra paleta con ◀ ▶.'],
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
function resetState(){S.frames=[[]];S.fi=0;S.anims=[];S.terrains=[];S.tiles=[];S.sel=-1;S.nextId=1;S.cols=4;S.play=false;S.onion=false;S.scene={w:12,h:6,cells:[]};S.mirror={h:false,v:false};S.tool='pen';S.active='M';vars=[];atLast=null;$('atSet').innerHTML='';$('atDemo').hidden=true;$('atAdd').disabled=true;$('atInfo').textContent=''}
$('bExample').onclick=()=>{push();resetState();defaults();uiSync();fitZoom();all();renderVars();restartTimer();showGuide(true);terrBrush();toast('Proyecto de ejemplo cargado. Ctrl+Z vuelve a lo que tenías.')};
$('bNew').onclick=()=>{push();resetState();S.sets=[{name:T('Bosque Oscuro'),pal:FOREST.map(f=>({...f}))}];S.si=0;S.w=S.h=16;S.grid=Array(256).fill('.');S.name='mi_tile';$('txt').value=S.text='';$('parseMsg').innerHTML='<span class="muted">Proyecto en blanco de 16×16. Pinta en el lienzo o escribe un mapa de letras aquí.</span>';uiSync();fitZoom();all();renderVars();restartTimer();toast('Proyecto nuevo. Ctrl+Z vuelve a lo que tenías.')};

/* ---------- acerca de, versión y enlaces ---------- */
const APP_VERSION='0.2.0';
function setVer(v){$('appVer').textContent='v'+v;$('aboutVer').textContent=v}
setVer(APP_VERSION);
$('atName').value=T($('atName').value);TAURI?.app?.getVersion?.().then(setVer).catch(()=>{});
$('bAbout').onclick=()=>$('about').classList.add('v');$('bAboutX').onclick=()=>$('about').classList.remove('v');
$('about').onclick=e=>{if(e.target.id==='about')$('about').classList.remove('v')};
// en escritorio, los enlaces web se abren en el navegador del sistema
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="http"]');if(!a||!TAURI)return;e.preventDefault();TAURI.opener.openUrl(a.href).catch(()=>toast('No se pudo abrir '+a.href))});

addEventListener('beforeunload',()=>{try{localStorage.setItem(LSKEY,JSON.stringify(serialize()))}catch(e){}});

/* ---------- arranque ---------- */
function uiSync(){$('ckSync').checked=S.sync!==false;setTab(S.tab||'tile');setRTab(S.rtab||'tray');setTimeout(repInfo);syncToggles();renderKnown();$('ckGrid').checked=S.showGrid;$('ckSym').checked=S.showSym;$('ckSeam').checked=S.seam;$('inName').value=S.name;$('inW').value=S.w;$('inH').value=S.h;setTool(S.tool)}
function all(pal=true){syncText();atSources();if(pal)renderPal();renderFrames();renderSets();$('knownSym').textContent=S.active;$('inW').value=S.w;$('inH').value=S.h;draw();status();preview();unknown();renderTray();renderPalCounts();persist()}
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
}
function terrBrush(){if(!AUTOTILE)return;const m=$('scMode');if(m.querySelector('[value=t0]')){m.value='t0';renderScene()}}
window.claude?.hot?.snapshot?.(()=>({state:serialize()}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
restartTimer();
let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(preview,80)}).observe($('prevBox'));
addEventListener('pointerup',()=>{if(painting){painting=null;changed()}});
}
