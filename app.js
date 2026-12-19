const $=i=>document.getElementById(i),W=1024,H=1024;
(()=>{const g=$,q=s=>document.querySelector(s),B=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;return b},E=(t,id,h)=>{const e=document.createElement(t);e.id=id;e.innerHTML=h;return e};
 const app=g('app'),hd=q('header'),main=q('main'),aside=q('aside'),bx=[...aside.querySelectorAll('.box')],bt=['bUn','bRe','bOpen','bYdd','bYdr','bClr','bExp'].map(g);
 bt[2].textContent='Open image';
 hd.innerHTML='<h1>Texture <i>Studio</i></h1><span class="sub">Clothing &amp; Vehicle Designer</span><span class="sp"></span>';
 hd.append(B('3D Live Window',()=>g('vp').classList.toggle('big')),B('Photoshop link',()=>g('psB').click()));
 const ws=E('div','ws','<div><small>Workspace › Texture design</small><div class="pn"><input id="pname" value="untitled" aria-label="Project name"><span class="ed">Edited</span></div></div><span class="sp"></span><span id="wsb"></span>');
 hd.after(E('div','tabs',''),ws);
 [bt[0],bt[1],B('3D panel',()=>{const v=g('vp');v.style.display=v.style.display==='none'?'':'none'}),bt[2],bt[3],bt[4],bt[5],bt[6]].forEach(b=>g('wsb').appendChild(b));
 const tk=E('section','tk','<div class="ph"><div><small>Toolkit</small><h2>Project assets</h2></div></div><div class="tkb"><button class="card" id="cPng"><div><b>PNG design</b><span>Add transparent artwork</span></div></button><button class="card" id="cMdl"><div><b>Clothing model</b><span id="mdlN">Open a .ydd, .ydr or .obj</span></div></button></div>');
 main.insertBefore(tk,g('tools').nextSibling);g('cPng').onclick=()=>g('bOpen').click();g('cMdl').onclick=()=>g('bYdd').click();
 const vp=E('section','vp','<div class="ph"><div><small>Viewport 02</small><h2>3D asset preview</h2></div><span class="sp"></span><span id="mdlSel"></span></div><div id="vpb"><i class="badge">● PERSPECTIVE</i><span id="hashL">no model</span></div><div class="vbar"></div><div class="vhint">Drag to orbit · Scroll to zoom · Drop images onto the canvas</div>');
 main.insertBefore(vp,aside);g('vpb').appendChild(g('v3'));g('mdlSel').appendChild(g('mdl'));
 [['Top',1.5,0],['Front',0,0],['Back',0,Math.PI],['Left',0,Math.PI/2],['Right',0,-Math.PI/2]].forEach(([n,a,b])=>vp.querySelector('.vbar').appendChild(B(n,()=>goView(a,b))));
 tk.querySelector('.tkb').appendChild(bx[1]);bx[0].remove();
 main.insertBefore(tk,g('tools').nextSibling);main.insertBefore(vp,aside);
 q('#opt').insertAdjacentHTML('afterbegin','<b id="tn" class="tn">Move Tool</b>');
 g('ctr').appendChild(E('div','cfoot','<span>● RGBA</span><span class="sp"></span><button id="zOut">−</button><span id="zr">52%</span><button id="zIn">+</button><button id="zFit">Fit</button><button id="z11">1:1</button><span>1024 × 1024 px · Transparent canvas</span>'));
 app.appendChild(E('div','sbar','<span id="st">Ready</span><span class="sp"></span><span>Texture Studio · projects live in this tab only</span>'))})();
const cv=$('c'),ctx=cv.getContext('2d'),ov=$('o'),oc=ov.getContext('2d');
let layers=[],sel=null,tool='move',undoS=[],redoS=[],color='#ff7eb6',id=1,drag=null,dirty=0,bs=24;
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const cur=()=>layers.find(l=>l.id===sel);
function addL(o){const l=Object.assign({id:id++,vis:1,lock:0,op:1,bm:'source-over',x:W/2,y:H/2,r:0,fx:0,fy:0,br:100,co:100,sa:100,hu:0,bl:0,gr:0,w:W,h:H,font:'Arial',col:'#ffffff',name:'Layer'},o);layers.push(l);sel=l.id;return l}
function clone(){return layers.map(l=>{const c={...l};if(l.cv){c.cv=mk();c.cv.getContext('2d').drawImage(l.cv,0,0)}return c})}
function snap(){document.body.classList.add('edited');undoS.push({L:clone(),s:sel});if(undoS.length>40)undoS.shift();redoS=[]}
function restore(st){layers=st.L.map(l=>{const c={...l};if(l.cv){c.cv=mk();c.cv.getContext('2d').drawImage(l.cv,0,0)}return c});sel=st.s;full()}
function undo(){if(!undoS.length)return;redoS.push({L:clone(),s:sel});restore(undoS.pop())}
function redo(){if(!redoS.length)return;undoS.push({L:clone(),s:sel});restore(redoS.pop())}
function toast(t){const s=$('st');if(s)s.textContent='✓ '+t;const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',1800)}
/* render */
function draw(x){x.clearRect(0,0,W,H);for(const l of layers){if(!l.vis)continue;x.save();x.globalAlpha=l.op;x.globalCompositeOperation=l.bm;{const f=fstr(l);if(f)x.filter=f}
 if(l.t==='paint')x.drawImage(l.cv,0,0);else{x.translate(l.x,l.y);x.rotate(l.r);x.scale(l.fx?-1:1,l.fy?-1:1);
  if(l.t==='rect'){x.fillStyle=l.col;x.fillRect(-l.w/2,-l.h/2,l.w,l.h)}else if(l.t==='ellipse'){x.fillStyle=l.col;x.beginPath();x.ellipse(0,0,l.w/2,l.h/2,0,0,7);x.fill()}
  else if(l.t==='img')x.drawImage(l.img,-l.w/2,-l.h/2,l.w,l.h);
  else{x.font='bold '+l.h+'px '+l.font;x.textAlign='center';x.textBaseline='middle';l.w=x.measureText(l.txt).width;if(l.ts>0){x.lineJoin='round';x.lineWidth=l.ts*2;x.strokeStyle=l.tc||'#000000';x.strokeText(l.txt,0,0)}x.fillStyle=l.col;x.fillText(l.txt,0,0)}}
 x.restore()}}
const sc=()=>W/cv.clientWidth;
function overlay(){oc.clearRect(0,0,W,H);const s=sc();
 if($('grid').checked){oc.strokeStyle='#ffffff22';oc.lineWidth=s;oc.beginPath();for(let i=0;i<=W;i+=64){oc.moveTo(i,0);oc.lineTo(i,H);oc.moveTo(0,i);oc.lineTo(W,i)}oc.stroke()}
 if(guide){oc.strokeStyle='#ff7eb6';oc.lineWidth=s;oc.beginPath();if(guide.x!=null){oc.moveTo(guide.x,0);oc.lineTo(guide.x,H)}if(guide.y!=null){oc.moveTo(0,guide.y);oc.lineTo(W,guide.y)}oc.stroke()}
 uvDraw();selDraw();const l=cur();if(!l||l.t==='paint'||!l.vis)return;oc.save();oc.translate(l.x,l.y);oc.rotate(l.r);
 oc.strokeStyle='#ff7eb6';oc.lineWidth=2*s;oc.strokeRect(-l.w/2,-l.h/2,l.w,l.h);
 oc.beginPath();oc.moveTo(0,-l.h/2);oc.lineTo(0,-l.h/2-40*s);oc.stroke();
 oc.fillStyle='#fff';const hs=10*s;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1],[0,-2]]){const px=a*l.w/2,py=b==-2?-l.h/2-40*s:b*l.h/2;oc.beginPath();oc.arc(px,py,hs/1.3,0,7);oc.fill();oc.stroke()}oc.restore()}
let guide=null;
function render(){draw(ctx);overlay();tex.needsUpdate=true}
/* geometry */
function pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
function loc(l,p){const dx=p.x-l.x,dy=p.y-l.y,c=Math.cos(-l.r),s=Math.sin(-l.r);return{x:dx*c-dy*s,y:dx*s+dy*c}}
const inside=(l,p)=>{const q=loc(l,p);return Math.abs(q.x)<=l.w/2&&Math.abs(q.y)<=l.h/2};
function hitH(l,p){const q=loc(l,p),t=16*sc();if(Math.hypot(q.x,q.y+l.h/2+40*sc())<t)return'rot';for(const a of[-1,1])for(const b of[-1,1])if(Math.hypot(q.x-a*l.w/2,q.y-b*l.h/2)<t)return'rs';return null}
function pick(p){for(let i=layers.length-1;i>=0;i--){const l=layers[i];if(l.vis&&l.t!=='paint'&&inside(l,p))return l}return null}
function snapPos(l){if(!$('snap').checked){guide=null;return}guide={};const T=8*sc();
 const sx=[0,W/2,W],sy=[0,H/2,H];let g=0;
 for(const v of sx){for(const e of[-l.w/2,0,l.w/2])if(Math.abs(l.x+e-v)<T){l.x=v-e;guide.x=v;g=1}}
 for(const v of sy){for(const e of[-l.h/2,0,l.h/2])if(Math.abs(l.y+e-v)<T){l.y=v-e;guide.y=v;g=1}}
 if(!g)guide=null}
function stroke(d,p){const l=d.l,lx=l.cv.getContext('2d'),r=bs/2,dist=Math.hypot(p.x-d.lx,p.y-d.ly),n=Math.max(1,Math.ceil(dist/Math.max(1,bs*.12))),m=(tool==='brush'||tool==='eraser')?sm:null;
 let x=lx;if(m)x=tmpC().getContext('2d');
 for(let i=1;i<=n;i++){const q={x:d.lx+(p.x-d.lx)*i/n,y:d.ly+(p.y-d.ly)*i/n};stamp(x,d,q,r,tool==='eraser'&&!m);d.pv={x:q.x,y:q.y}}
 if(m){x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);lx.save();lx.globalCompositeOperation=tool==='eraser'?'destination-out':'source-over';lx.drawImage(x.canvas,0,0);lx.restore()}
 d.lx=p.x;d.ly=p.y}
/* pointer */
ov.onpointerdown=e=>{ov.setPointerCapture(e.pointerId);const p=pos(e);drag=null;
 if(tool==='brush'||tool==='eraser'){snap();let l=cur();if(!l||l.t!=='paint'||l.lock)l=addL({t:'paint',name:'Paint',cv:mk()});drag={m:'paint',l,lx:p.x,ly:p.y};stroke(drag,p);render();return}
 if(tool==='rect'||tool==='ellipse'){snap();const l=addL({t:tool,name:tool==='rect'?'Rectangle':'Ellipse',x:p.x,y:p.y,w:1,h:1,col:color});drag={m:'rect',l,sx:p.x,sy:p.y};return}
 if(newTool(e,p))return;
 if(tool==='move'&&uvT&&$('uvp').checked){pickIsland(p);overlay();return}
 if(tool==='pick'){const t=mk(),tx=t.getContext('2d');draw(tx);const q=tx.getImageData(Math.round(p.x),Math.round(p.y),1,1).data;if(q[3]){color=cp.value='#'+[q[0],q[1],q[2]].map(n=>n.toString(16).padStart(2,'0')).join('');toast('Picked '+color)}return}
 if(tool==='bucket'){snap();let l=cur();if(!l||l.t!=='paint'||l.lock)l=addL({t:'paint',name:'Fill',cv:mk()});flood(l,p);full();return}
 if(tool==='text'){snap();addL({t:'text',name:'Text',txt:'Your text',x:p.x,y:p.y,h:96,col:color});setTool('move');full();return}
 let l=cur();
 if(l&&l.t!=='paint'&&!l.lock){const h=hitH(l,p);if(h){snap();drag={m:h,l,w0:l.w,h0:l.h};return}}
 if($('auto').checked){const h=pick(p);sel=h?h.id:null;layers_();props()}
 l=cur();if(l&&l.t!=='paint'&&!l.lock&&inside(l,p)){snap();drag={m:'move',l,dx:l.x-p.x,dy:l.y-p.y}}overlay()};
ov.onpointermove=e=>{if(!drag)return;const p=pos(e),l=drag.l;
 if(drag.m==='paint')stroke(drag,p);else if(drag.m==='sel')selDrag(e,p);else if(drag.m==='shape')shapeDrag(p);
 else if(drag.m==='rect'){l.w=Math.max(2,Math.abs(p.x-drag.sx));l.h=Math.max(2,Math.abs(p.y-drag.sy));l.x=(p.x+drag.sx)/2;l.y=(p.y+drag.sy)/2}
 else if(drag.m==='move'){l.x=p.x+drag.dx;l.y=p.y+drag.dy;snapPos(l)}
 else if(drag.m==='rot'){l.r=Math.atan2(p.y-l.y,p.x-l.x)+Math.PI/2;if(e.shiftKey)l.r=Math.round(l.r/(Math.PI/12))*Math.PI/12}
 else if(drag.m==='rs'){const q=loc(l,p),k=Math.max(Math.abs(q.x)/(drag.w0/2),Math.abs(q.y)/(drag.h0/2),.02);
  if(l.t==='text'||$('keep').checked){l.w=drag.w0*k;l.h=drag.h0*k}else{l.w=Math.max(4,2*Math.abs(q.x));l.h=Math.max(4,2*Math.abs(q.y))}}
 render()};
ov.onpointerup=()=>{if(drag){const d=drag;drag=null;guide=null;if(d.m==='rect'&&d.l.w<4&&d.l.h<4){layers.splice(layers.indexOf(d.l),1);sel=layers.length?layers[layers.length-1].id:null}full()}};
/* layers & props */
function layers_(){const L=$('ll');L.innerHTML='';[...layers].reverse().forEach(l=>{const r=document.createElement('div');r.className='row'+(l.id===sel?' on':'');
 r.innerHTML='<span class="t'+(l.vis?'':' off')+'" data-a="v" title="Show or hide">👁</span><b>'+({img:'🖼',rect:'▭',ellipse:'◯',text:'T',paint:'✎'})[l.t]+'</b><span class="n"></span><em class="ty">'+({img:'Image',rect:'Shape',ellipse:'Shape',text:'Text',paint:'Paint'})[l.t]+'</em><span class="t'+(l.lock?'':' off')+'" data-a="k" title="Lock">🔒</span>';
 r.querySelector('.n').textContent=l.name;
 r.onclick=e=>{const a=e.target.dataset.a;if(a==='v'){snap();l.vis=!l.vis}else if(a==='k'){snap();l.lock=!l.lock}else sel=l.id;full()};L.appendChild(r)});
 if(!layers.length)L.innerHTML='<p class="hint">No layers yet. Import an image, or use the brush, rectangle or text tool.</p>'}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const BM=['source-over','multiply','screen','overlay','darken','lighten','difference'],FN=['Arial','Georgia','Impact','Courier New','Brush Script MT','Trebuchet MS'];
function props(){const l=cur(),P=$('props');if(!l){P.innerHTML='<p class="hint">Select a layer to edit it.</p>';return}
 P.innerHTML='<label>Layer name<input id="pn" value="'+esc(l.name)+'"></label>'+
 '<label>Opacity <input type="range" id="po" min="0" max="1" step=".01" value="'+l.op+'"></label>'+
 '<label>Blend mode<select id="pb">'+BM.map(b=>'<option'+(b==l.bm?' selected':'')+'>'+b+'</option>').join('')+'</select></label>'+
 (l.t==='text'?'<label>Text<input id="pt" value="'+esc(l.txt)+'"></label><label>Font<select id="pf">'+FN.map(f=>'<option'+(f==l.font?' selected':'')+'>'+f+'</option>').join('')+'</select></label>':'')+
 (l.t==='text'||l.t==='rect'||l.t==='ellipse'?'<label>Colour<input type="color" id="pc" value="'+l.col+'"></label>':'')+(l.t==='text'?'<div class="g2"><label>Outline<input type="number" id="ts" min="0" value="'+(l.ts||0)+'"></label><label>Outline colour<input type="color" id="tc" value="'+(l.tc||'#000000')+'"></label></div>':'')+
 (l.t!=='paint'?'<div class="g2"><label>Width<input type="number" id="pw" value="'+Math.round(l.w)+'"></label><label>Height<input type="number" id="ph" value="'+Math.round(l.h)+'"></label></div><label>Rotation (°)<input type="number" id="pr" value="'+Math.round(l.r*180/Math.PI)+'"></label>':'')+
 '<p class="hint">Filters (non-destructive)</p>'+FL.map(([k,n,a,b])=>'<label>'+n+' <input type="range" id="f_'+k+'" min="'+a+'" max="'+b+'" value="'+(l[k]??(k=='br'||k=='co'||k=='sa'?100:0))+'"></label>').join('')+'<div class="g3"><button data-a="dup">Duplicate</button><button data-a="up">Raise</button><button data-a="dn">Lower</button>'+
 (l.t!=='paint'?'<button data-a="fh">Flip H</button><button data-a="fv">Flip V</button><button data-a="cx">Center X</button><button data-a="cy">Center Y</button><button data-a="fit">Fit canvas</button><button data-a="ras">Rasterize</button>':'')+
 '<button data-a="del">Delete</button></div>';
 const on=(i,fn)=>{const e=$(i);if(!e)return;e.oninput=()=>{if(!dirty){snap();dirty=1}fn(e);render()};e.onchange=()=>{dirty=0;layers_()}};
 on('pn',e=>l.name=e.value);on('po',e=>l.op=+e.value);on('pb',e=>l.bm=e.value);on('pt',e=>l.txt=e.value||' ');on('pf',e=>l.font=e.value);on('pc',e=>l.col=e.value);
 FL.forEach(([k])=>on('f_'+k,e=>l[k]=+e.value));on('ts',e=>l.ts=+e.value);on('tc',e=>l.tc=e.value);on('pw',e=>l.w=+e.value||1);on('ph',e=>l.h=+e.value||1);on('pr',e=>l.r=e.value*Math.PI/180);
 P.querySelectorAll('button').forEach(b=>b.onclick=()=>act(b.dataset.a))}
function act(a){const l=cur();if(!l)return;snap();const i=layers.indexOf(l);
 if(a==='dup'){const c={...l,id:id++,name:l.name+' copy',x:l.x+30,y:l.y+30};if(l.cv){c.cv=mk();c.cv.getContext('2d').drawImage(l.cv,0,0)}layers.splice(i+1,0,c);sel=c.id}
 else if(a==='up'&&i<layers.length-1)[layers[i],layers[i+1]]=[layers[i+1],layers[i]];
 else if(a==='dn'&&i>0)[layers[i],layers[i-1]]=[layers[i-1],layers[i]];
 else if(a==='del'){layers.splice(i,1);sel=layers.length?layers[Math.max(0,i-1)].id:null}
 else if(a==='fh'){if(l.t==='paint')flipPaint(l,1);else l.fx=!l.fx}
 else if(a==='fv'){if(l.t==='paint')flipPaint(l,0);else l.fy=!l.fy}
 else if(a==='ras'){raster(l);return}else if(a==='cx')l.x=W/2;else if(a==='cy')l.y=H/2;
 else if(a==='fit'){const k=Math.min(W/l.w,H/l.h);l.w*=k;l.h*=k;l.x=W/2;l.y=H/2}
 full()}
function flipPaint(l,h){const t=mk(),x=t.getContext('2d');x.translate(h?W:0,h?0:H);x.scale(h?-1:1,h?1:-1);x.drawImage(l.cv,0,0);const y=l.cv.getContext('2d');y.clearRect(0,0,W,H);y.drawImage(t,0,0)}
function full(){layers_();props();render()}
/* tools */
const TL=[['move','↖','Move (V)'],['brush','🖌','Brush (B)'],['eraser','⌫','Eraser (E)'],['rect','▭','Rectangle (R)'],['text','T','Text (T)'],['ellipse','◯','Ellipse (O)'],['bucket','🪣','Fill bucket (G)'],['pick','💧','Eyedropper (I)'],['marq','⬚','Rectangle select (M)'],['ell','◌','Ellipse select'],['lasso','➰','Lasso select (L)'],['wand','✨','Magic wand (W)'],['grad','▤','Gradient'],['line','╱','Line'],['blur','🌫','Blur brush'],['smudge','👆','Smudge'],['dodge','☀','Dodge (lighten)'],['burn','🌑','Burn (darken)'],['clone','⎘','Clone stamp (S). Alt-click sets source']];
function setTool(t){tool=t;const nm=$('tn');if(nm){const f=TL.find(x=>x[0]===t);nm.textContent=(f?f[2].split(' (')[0].split('.')[0]:t)+' Tool'}[...$('tools').querySelectorAll('button')].forEach(b=>b.classList.toggle('on',b.dataset.t===t));ov.style.cursor=t==='move'?'default':'crosshair'}
TL.forEach(([t,i,n])=>{const b=document.createElement('button');b.textContent=i;b.title=n;b.dataset.t=t;b.setAttribute('aria-label',n);b.onclick=()=>setTool(t);$('tools').appendChild(b)});
const cp=document.createElement('input');cp.type='color';cp.value=color;cp.title='Draw colour';cp.oninput=()=>color=cp.value;$('tools').appendChild(cp);const c2=document.createElement('input');c2.type='color';c2.value='#7ad7ff';c2.title='Gradient end colour';c2.oninput=()=>color2=c2.value;$('tools').appendChild(c2);
['#ff7eb6','#b48cff','#ffffff','#111111','#7ad7ff','#ffd166'].forEach(c=>{const s=document.createElement('button');s.style.cssText='width:22px;height:22px;padding:0;border-radius:50%;background:'+c;s.setAttribute('aria-label','Colour '+c);s.onclick=()=>{color=cp.value=c;const l=cur();if(l&&(l.t==='rect'||l.t==='text')&&tool==='move'){snap();l.col=c;full()}};$('tools').appendChild(s)});
$('bs').oninput=e=>{bs=+e.target.value;$('bsv').textContent=bs};$('grid').onchange=overlay;
/* files */
function loadFile(f){if(!f)return;if(/\.(ydd|ydr|obj)$/i.test(f.name))return loadModel(f);if(!f.type.startsWith('image/'))return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{snap();const k=Math.min(1,700/Math.max(im.width,im.height));addL({t:'img',name:f.name,img:im,w:im.width*k,h:im.height*k});full();toast('Imported '+f.name)};im.src=r.result};r.readAsDataURL(f)}
$('bOpen').onclick=()=>$('fi').click();$('fi').onchange=e=>{[...e.target.files].forEach(loadFile);e.target.value=''};
$('stage').ondragover=e=>e.preventDefault();$('stage').ondrop=e=>{e.preventDefault();[...e.dataTransfer.files].forEach(loadFile)};
document.onpaste=e=>{for(const i of e.clipboardData.items)if(i.type.startsWith('image/'))loadFile(i.getAsFile())};
$('bUn').onclick=undo;$('bRe').onclick=redo;
$('bClr').onclick=()=>{snap();layers=[];sel=null;full()};
$('bExp').onclick=()=>{const t=mk();draw(t.getContext('2d'));$('ex').src=t.toDataURL('image/png');$('modal').classList.add('s')};
$('mc').onclick=()=>$('modal').classList.remove('s');
document.onkeydown=e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=='checkbox'&&e.target.type!=='range')return;
 const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if((e.ctrlKey||e.metaKey)&&k==='y'){e.preventDefault();redo()}
 else if(k==='delete'||k==='backspace')act('del');else if(k==='v')setTool('move');else if(k==='b')setTool('brush');else if(k==='e')setTool('eraser');else if(k==='r')setTool('rect');else if(k==='t')setTool('text');else if(k==='o')setTool('ellipse');else if(k==='m')setTool('marq');else if(k==='l')setTool('lasso');else if(k==='w')setTool('wand');else if(k==='s')setTool('clone');else if(k==='escape'){setSel(null);$('vp').classList.remove('big')}else if(k==='g')setTool('bucket');else if(k==='i')setTool('pick');
 else if(k.startsWith('arrow')){const l=cur();if(!l||l.t==='paint')return;e.preventDefault();snap();const d=e.shiftKey?10:1;if(k==='arrowleft')l.x-=d;if(k==='arrowright')l.x+=d;if(k==='arrowup')l.y-=d;if(k==='arrowdown')l.y+=d;render()}};
/* 3D */
const R=new THREE.WebGLRenderer({canvas:$('v3'),antialias:true,alpha:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100);
const tex=new THREE.CanvasTexture(cv),M=new THREE.MeshStandardMaterial({map:tex,transparent:true,side:THREE.DoubleSide,roughness:.85});
S.add(new THREE.HemisphereLight(0xffffff,0x555566,.75));const dl=new THREE.DirectionalLight(0xffffff,.65);dl.position.set(2,3,4);S.add(dl);const fl2=new THREE.DirectionalLight(0xb8c4ff,.3);fl2.position.set(-3,1,-2);S.add(fl2);
const G={Cap:()=>new THREE.SphereGeometry(1,64,32,0,Math.PI*2,0,Math.PI/2),Torso:()=>new THREE.CylinderGeometry(.9,.9,1.9,64,1,true),Cube:()=>new THREE.BoxGeometry(1.5,1.5,1.5),Sphere:()=>new THREE.SphereGeometry(1,64,32),Plane:()=>new THREE.PlaneGeometry(2,2),Loaded:()=>uv?geo3(uv.dr[+$('uvd').value],+$('uvs').value):new THREE.BoxGeometry(1,1,1)};
let mesh,ry=.5,rx=.25,zoom=4,dr=false,px=0,py=0;
function setM(n){if(mesh){S.remove(mesh);mesh.geometry.dispose()}mesh=new THREE.Mesh(G[n](),M);if(n==='Cap')mesh.position.y=-.4;S.add(mesh)}
$('mdl').onchange=e=>setM(e.target.value);setM('Cap');
const v=$('v3');v.onpointerdown=e=>{tv=null;dr=true;px=e.clientX;py=e.clientY;v.setPointerCapture(e.pointerId);v.style.cursor='grabbing'};
v.onpointermove=e=>{if(!dr)return;ry+=(e.clientX-px)*.01;rx=Math.max(-1.4,Math.min(1.4,rx+(e.clientY-py)*.01));px=e.clientX;py=e.clientY};
v.onpointerup=()=>{dr=false;v.style.cursor='grab'};v.onwheel=e=>{e.preventDefault();zoom=Math.max(2,Math.min(8,zoom+e.deltaY*.004))};
function loop(){const w=v.clientWidth,h=v.clientHeight;if(v.width!==w||v.height!==h){R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
 if(tv){rx+=(tv[0]-rx)*.15;ry+=(tv[1]-ry)*.15;if(Math.abs(tv[0]-rx)+Math.abs(tv[1]-ry)<.002)tv=null}mesh.rotation.set(rx,ry,0);C.position.z=zoom;R.render(S,C);requestAnimationFrame(loop)}
/* ===== UV layout, YDD reader, extra editing ===== */
let uv=null,uvT=null,isl=-1;
const FL=[['br','Brightness',0,200],['co','Contrast',0,200],['sa','Saturation',0,300],['hu','Hue shift',-180,180],['bl','Blur',0,30],['gr','Grayscale',0,100],['iv','Invert',0,100],['sp','Sepia',0,100]];
function fstr(l){const a=[];if(l.br!=null&&l.br!==100)a.push('brightness('+l.br+'%)');if(l.co!=null&&l.co!==100)a.push('contrast('+l.co+'%)');if(l.sa!=null&&l.sa!==100)a.push('saturate('+l.sa+'%)');if(l.hu)a.push('hue-rotate('+l.hu+'deg)');if(l.bl)a.push('blur('+l.bl+'px)');if(l.gr)a.push('grayscale('+l.gr+'%)');if(l.iv)a.push('invert('+l.iv+'%)');if(l.sp)a.push('sepia('+l.sp+'%)');return a.join(' ')}
function flood(l,p){const s=mk(),sx=s.getContext('2d');draw(sx);const sd=sx.getImageData(0,0,W,H).data,x=l.cv.getContext('2d'),od=x.getImageData(0,0,W,H),o=od.data,tol=+$('tol').value*4,X=p.x|0,Y=p.y|0,i0=(Y*W+X)*4,r=sd[i0],g=sd[i0+1],b=sd[i0+2],a=sd[i0+3],cc=[1,3,5].map(i=>parseInt(color.substr(i,2),16)),seen=new Uint8Array(W*H),st=[X+Y*W];
 while(st.length){const n=st.pop();if(seen[n])continue;seen[n]=1;const i=n*4;if(Math.abs(sd[i]-r)+Math.abs(sd[i+1]-g)+Math.abs(sd[i+2]-b)+Math.abs(sd[i+3]-a)>tol)continue;o[i]=cc[0];o[i+1]=cc[1];o[i+2]=cc[2];o[i+3]=255;const px=n%W;if(px>0)st.push(n-1);if(px<W-1)st.push(n+1);if(n>=W)st.push(n-W);if(n<W*H-W)st.push(n+W)}
 x.putImageData(od,0,0)}
const tri=(x,f)=>{const P=uvT.P;for(let t=0;t<uvT.n;t++){if(!f(uvT.id[t]))continue;const o=t*6;x.moveTo(P[o]*W,P[o+1]*H);x.lineTo(P[o+2]*W,P[o+3]*H);x.lineTo(P[o+4]*W,P[o+5]*H);x.closePath()}};
function uvDraw(){if(!uvT||!$('uvw').checked)return;oc.save();oc.globalAlpha=+$('uvo').value;oc.lineWidth=sc();oc.strokeStyle=$('uvk').value;oc.beginPath();tri(oc,i=>i!==isl);oc.stroke();if(isl>=0){oc.globalAlpha=1;oc.fillStyle='#ff7eb655';oc.strokeStyle='#ff7eb6';oc.beginPath();tri(oc,i=>i===isl);oc.fill();oc.stroke()}oc.restore()}
function uvBuild(){const d=uv.dr[+$('uvd').value],s=+$('uvs').value,P=[];
 for(const g of d){const u=g.uv[s]||g.uv[0];for(let i=0;i+2<g.idx.length;i+=3){const a=g.idx[i],b=g.idx[i+1],c=g.idx[i+2];if(a===b||b===c||a===c)continue;P.push(u[a*2],u[a*2+1],u[b*2],u[b*2+1],u[c*2],u[c*2+1])}}
 const n=P.length/6,par=Int32Array.from({length:n},(_,i)=>i),f=x=>{while(par[x]!==x)x=par[x]=par[par[x]];return x},m=new Map();
 for(let t=0;t<n;t++)for(let k=0;k<3;k++){const key=Math.round(P[t*6+k*2]*2000)+','+Math.round(P[t*6+k*2+1]*2000);if(m.has(key))par[f(t)]=f(m.get(key));else m.set(key,t)}
 const id=new Int32Array(n);for(let t=0;t<n;t++)id[t]=f(t);uvT={P,id,n};isl=-1;
 $('uvi').textContent=uv.name+': '+d.length+' parts, '+n+' triangles, '+new Set(id).size+' UV islands'+(uv.bad?' ('+uv.bad+' parts skipped)':'')+(uv.auto?' [auto-generated UVs]':'');render()}
function pickIsland(p){const x=p.x/W,y=p.y/H,P=uvT.P;isl=-1;const s=(ax,ay,bx,by)=>(x-bx)*(ay-by)-(ax-bx)*(y-by);
 for(let t=uvT.n-1;t>=0;t--){const o=t*6,d1=s(P[o],P[o+1],P[o+2],P[o+3]),d2=s(P[o+2],P[o+3],P[o+4],P[o+5]),d3=s(P[o+4],P[o+5],P[o],P[o+1]);if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))){isl=uvT.id[t];break}}}
function geo3(d,s){const P=[],U=[],I=[];let b=0;for(const q of d){const u=q.uv[s]||q.uv[0],n=q.pos.length/3;for(let i=0;i<n;i++){const x=q.pos[i*3],y=q.pos[i*3+1],z=q.pos[i*3+2];if(uv.zup)P.push(x,z,-y);else P.push(x,y,z);U.push(u[i*2],1-u[i*2+1])}for(const i of q.idx)I.push(i+b);b+=n}
 const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<P.length;i++){const a=i%3;mn[a]=Math.min(mn[a],P[i]);mx[a]=Math.max(mx[a],P[i])}
 const k=2/Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2],1e-6);for(let i=0;i<P.length;i++){const a=i%3;P[i]=(P[i]-(mn[a]+mx[a])/2)*k}
 const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));bg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));bg.setIndex(I);bg.computeVertexNormals();return bg}
function parseObj(t){const V=[],T=[],pos=[],uvs=[],idx=[],map=new Map(),ix=(s,n)=>+s<0?n+ +s:+s-1;
 for(const ln of t.split('\n')){const a=ln.trim().split(/\s+/);if(a[0]==='v')V.push(a.slice(1,4).map(Number));else if(a[0]==='vt')T.push([+a[1],1-(+a[2])]);else if(a[0]==='f'){const ids=a.slice(1).map(s=>{if(map.has(s))return map.get(s);const q=s.split('/'),v=V[ix(q[0],V.length)]||[0,0,0],tt=q[1]?T[ix(q[1],T.length)]||[0,0]:[0,0],i=pos.length/3;pos.push(...v);uvs.push(...tt);map.set(s,i);return i});for(let i=1;i<ids.length-1;i++)idx.push(ids[0],ids[i],ids[i+1])}}
 return{dr:[[{pos:Float32Array.from(pos),uv:[Float32Array.from(uvs),null],idx:Uint32Array.from(idx)}]],zup:false,bad:0}}
const rsz=f=>{const s=((f>>>27)&1)+(((f>>>26)&1)<<1)+(((f>>>25)&1)<<2)+(((f>>>24)&1)<<3)+(((f>>>17)&127)<<4)+(((f>>>11)&63)<<5)+(((f>>>7)&15)<<6)+(((f>>>5)&3)<<7)+(((f>>>4)&1)<<8);return(0x200<<(f&15))*s};
const hf=h=>{const s=h&32768?-1:1,e=(h>>10)&31,m=h&1023;return e===0?s*m*5.960464477539063e-8:e===31?NaN:s*Math.pow(2,e-15)*(1+m/1024)};
async function parseYdd(buf,ydr){if(buf.byteLength<16)throw Error('File is too small.');const h=new DataView(buf),mg=h.getUint32(0,true);
 if(mg===0x38435352)throw Error('This is a GTA V Enhanced (RSC8) file. Only legacy RSC7 .ydd files are supported.');
 if(mg!==0x37435352)throw Error('Not an RSC7 resource file. Export the .ydd from OpenIV or CodeWalker.');
 const ss=rsz(h.getUint32(8,true));let raw;
 try{raw=await new Response(new Blob([buf.slice(16)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()}catch(e){throw Error('Could not decompress. The file may be encrypted (export it unencrypted) or this browser lacks DecompressionStream.')}
 const d=new DataView(raw),N=raw.byteLength,u16=o=>d.getUint16(o,true),u32=o=>d.getUint32(o,true);
 const rp=o=>{if(o<0||o+8>N)throw Error('Bad offset');const p=u32(o);if(!p)return -1;const b=p>>>28,r=b===5?p-0x50000000:b===6?ss+p-0x60000000:-1;if(r<0||r>=N)throw Error('Bad pointer');return r};
 const dr=[];let bad=0,dp=0,cnt=1;if(!ydr){dp=rp(0x30);cnt=u16(0x38);if(dp<0||cnt>500)throw Error('Unexpected drawable dictionary layout.')}
 for(let i=0;i<cnt;i++){const gl=[];dr.push(gl);try{const o=ydr?0:rp(dp+i*8);if(o<0)continue;const mp=rp(o+0x50);if(mp<0)continue;const ep=rp(mp),mc=u16(mp+8);
  for(let j=0;j<mc;j++){const mo=rp(ep+j*8),gp=rp(mo+8),gc=u16(mo+0x10);for(let k=0;k<gc;k++){try{gl.push(readGeo(rp(gp+k*8)))}catch(e){bad++}}}}catch(e){bad++}}
 if(!dr.some(x=>x.length))throw Error('Could not locate any geometry (unsupported layout?).');
 return{dr,zup:true,bad};
 function readGeo(go){const vb=rp(go+0x18),ib=rp(go+0x38);if(vb<0||ib<0)throw 0;const st=u16(vb+8),vc=u32(vb+0x18);let dat=rp(vb+0x10);if(dat<0)dat=rp(vb+0x20);const inf=rp(vb+0x30);if(inf<0)throw 0;
  const fl=u32(inf),lo=u32(inf+8),hi=u32(inf+12),SZ=[0,4,4,8,4,8,12,16,4,4,4,4,4,4,4,4],cm={};let o=0;
  for(let i=0;i<16;i++)if((fl>>i)&1){const t=(i<8?lo>>>(i*4):hi>>>((i-8)*4))&15;cm[i]=[o,t];o+=SZ[t]}
  if(!cm[0]||!cm[6]||!st||dat<0||dat+vc*st>N||vc>300000)throw 0;
  const rd=(a,t,n)=>{const r=[];for(let q=0;q<n;q++)r.push(t===1||t===3?hf(u16(a+q*2)):d.getFloat32(a+q*4,true));return r};
  const pos=new Float32Array(vc*3),u0=new Float32Array(vc*2),u1=cm[7]?new Float32Array(vc*2):null;
  for(let v=0;v<vc;v++){const b=dat+v*st;pos.set(rd(b+cm[0][0],cm[0][1],3),v*3);u0.set(rd(b+cm[6][0],cm[6][1],2),v*2);if(u1)u1.set(rd(b+cm[7][0],cm[7][1],2),v*2)}
  const ic=u32(ib+8),ip=rp(ib+0x10);if(ip<0||ip+ic*2>N)throw 0;const idx=new Uint32Array(ic);for(let q=0;q<ic;q++){idx[q]=u16(ip+q*2);if(idx[q]>=vc)throw 0}
  return{pos,uv:[u0,u1],idx}}}
async function loadModel(f){try{const b=await f.arrayBuffer(),m=/\.obj$/i.test(f.name)?parseObj(new TextDecoder().decode(b)):await parseYdd(b,/\.ydr$/i.test(f.name));m.dr=m.dr.filter(d=>d.length);if(!m.dr.length)throw Error('No readable geometry with UVs found.');if(m.dr.every(d=>d.every(g=>!g.uv[0].some(v=>v)))){m.dr=m.dr.map(autoUV);m.auto=1}m.name=f.name;uv=m;
 $('uvd').innerHTML=m.dr.map((d,i)=>'<option value="'+i+'">Drawable '+(i+1)+' ('+d.length+' parts)</option>').join('');$('uvc').hidden=false;uvBuild();$('mdl').value='Loaded';setM('Loaded');toast('Loaded '+f.name);$('mdlN').textContent=f.name;$('hashL').textContent=f.name}catch(e){console.error(e);$('uvi').textContent='Could not read '+f.name+': '+(e.message||'unsupported layout')}}
$('bYdd').onclick=$('bYdr').onclick=()=>$('fm').click();$('fm').onchange=e=>{if(e.target.files[0])loadModel(e.target.files[0]);e.target.value=''};
$('uvd').onchange=$('uvs').onchange=()=>{uvBuild();if($('mdl').value==='Loaded')setM('Loaded')};
['uvw','uvo','uvk'].forEach(i=>$(i).oninput=overlay);$('uvx').onclick=()=>{isl=-1;overlay()};
$('uvf').onclick=()=>{if(!uvT||isl<0)return toast('Pick an island first');snap();const l=addL({t:'paint',name:'Island fill',cv:mk()}),x=l.cv.getContext('2d');x.fillStyle=x.strokeStyle=color;x.lineWidth=2;x.beginPath();tri(x,i=>i===isl);x.fill();x.stroke();full()};
$('uvm').onclick=()=>{if(!uvT)return;const t=mk(),x=t.getContext('2d');x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();tri(x,()=>1);x.stroke();$('ex').src=t.toDataURL('image/png');$('modal').classList.add('s')};
$('zm').oninput=e=>{$('wrap').style.setProperty('--z',e.target.value);overlay();zr()};
/* ===== Photoshop-style tools ===== */
let sm=null,selV=null,cs=null,color2='#7ad7ff';const TC=mk();
function tmpC(){const x=TC.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);return TC}
function setSel(m){sm=m;selV=null;if(m){selV=mk();const x=selV.getContext('2d');x.fillStyle='#4aa8ff';x.fillRect(0,0,W,H);x.globalCompositeOperation='destination-in';x.drawImage(m,0,0)}overlay()}
function selDraw(){if(selV){oc.save();oc.globalAlpha=.4;oc.drawImage(selV,0,0);oc.restore()}}
function dab(x,px,py,r,c,a,h){const [R,G,B]=[1,3,5].map(i=>parseInt(c.substr(i,2),16)),g=x.createRadialGradient(px,py,0,px,py,r),k='rgba('+R+','+G+','+B+',';g.addColorStop(0,k+a+')');g.addColorStop(Math.min(.99,Math.max(0,h)),k+a+')');g.addColorStop(1,k+'0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
function stamp(x,d,q,r,er){const fl=+$('fl').value,hd=+$('hd').value;
 if(tool==='brush'||tool==='eraser'){x.save();x.globalCompositeOperation=er?'destination-out':'source-over';dab(x,q.x,q.y,r,color,fl,hd);x.restore();return}
 if(tool==='dodge'||tool==='burn'){x.save();x.globalCompositeOperation='source-atop';dab(x,q.x,q.y,r,tool==='dodge'?'#ffffff':'#000000',.08*fl,hd);x.restore();return}
 const w=Math.ceil(r*2)+4,s=tool==='clone'?{x:q.x-d.off.x,y:q.y-d.off.y}:tool==='smudge'?d.pv:q,t=document.createElement('canvas');t.width=t.height=w;t.getContext('2d').drawImage(x.canvas,s.x-w/2,s.y-w/2,w,w,0,0,w,w);
 x.save();x.beginPath();x.arc(q.x,q.y,r,0,7);x.clip();if(tool==='blur')x.filter='blur(3px)';x.globalAlpha=tool==='smudge'?.55:tool==='clone'?fl:1;x.drawImage(t,q.x-w/2,q.y-w/2);x.restore()}
function raster(l){const t=mk(),old=layers;layers=[l];const v=l.vis;l.vis=1;draw(t.getContext('2d'));layers=old;l.vis=v;delete l.img;Object.assign(l,{t:'paint',cv:t,x:W/2,y:H/2,r:0,fx:0,fy:0,w:W,h:H,br:100,co:100,sa:100,hu:0,bl:0,gr:0,iv:0,sp:0,op:1});full()}
function newTool(e,p){
 if(['marq','ell','lasso'].includes(tool)){const b=e.shiftKey&&sm?mk():null;if(b)b.getContext('2d').drawImage(sm,0,0);drag={m:'sel',k:tool,s:p,pts:[p],base:b};return true}
 if(tool==='wand'){const m=region(p);if(e.shiftKey&&sm)m.getContext('2d').drawImage(sm,0,0);setSel(m);return true}
 if(['blur','smudge','dodge','burn','clone'].includes(tool)){const l=cur();if(!l){toast('Select a layer first');return true}if(l.lock)return true;
  if(tool==='clone'&&e.altKey){cs=p;toast('Clone source set');return true}if(tool==='clone'&&!cs){toast('Alt-click to set the clone source');return true}
  snap();if(l.t!=='paint')raster(l);drag={m:'paint',l,lx:p.x,ly:p.y,pv:p,off:tool==='clone'?{x:p.x-cs.x,y:p.y-cs.y}:null};stroke(drag,p);render();return true}
 if(tool==='grad'||tool==='line'){snap();let l=cur();if(!l||l.t!=='paint'||l.lock)l=addL({t:'paint',name:tool==='grad'?'Gradient':'Line',cv:mk()});const pre=mk();pre.getContext('2d').drawImage(l.cv,0,0);drag={m:'shape',l,s:p,pre};return true}
 return false}
function selDrag(e,p){const d=drag,m=mk(),x=m.getContext('2d');if(d.base)x.drawImage(d.base,0,0);x.fillStyle='#fff';x.beginPath();
 if(d.k==='marq')x.rect(d.s.x,d.s.y,p.x-d.s.x,p.y-d.s.y);else if(d.k==='ell')x.ellipse((d.s.x+p.x)/2,(d.s.y+p.y)/2,Math.abs(p.x-d.s.x)/2,Math.abs(p.y-d.s.y)/2,0,0,7);else{d.pts.push(p);d.pts.forEach((q,i)=>i?x.lineTo(q.x,q.y):x.moveTo(q.x,q.y));x.closePath()}
 x.fill();setSel(m)}
function shapeDrag(p){const d=drag,x=d.l.cv.getContext('2d');x.clearRect(0,0,W,H);x.drawImage(d.pre,0,0);const t=tmpC(),y=t.getContext('2d');
 if(tool==='grad'){const g=y.createLinearGradient(d.s.x,d.s.y,p.x,p.y);g.addColorStop(0,color);g.addColorStop(1,color2);y.fillStyle=g;y.fillRect(0,0,W,H)}else{y.strokeStyle=color;y.lineWidth=bs;y.lineCap='round';y.beginPath();y.moveTo(d.s.x,d.s.y);y.lineTo(p.x,p.y);y.stroke()}
 if(sm){y.globalCompositeOperation='destination-in';y.drawImage(sm,0,0)}x.drawImage(t,0,0)}
function region(p){const s=mk(),sx=s.getContext('2d');draw(sx);const sd=sx.getImageData(0,0,W,H).data,tol=+$('tol').value*4,X=p.x|0,Y=p.y|0,i0=(Y*W+X)*4,seen=new Uint8Array(W*H),m=mk(),mx=m.getContext('2d'),od=mx.createImageData(W,H),o=od.data,st=[X+Y*W];
 while(st.length){const n=st.pop();if(seen[n])continue;seen[n]=1;const i=n*4;if(Math.abs(sd[i]-sd[i0])+Math.abs(sd[i+1]-sd[i0+1])+Math.abs(sd[i+2]-sd[i0+2])+Math.abs(sd[i+3]-sd[i0+3])>tol)continue;o[i]=o[i+1]=o[i+2]=o[i+3]=255;const px=n%W;if(px>0)st.push(n-1);if(px<W-1)st.push(n+1);if(n>=W)st.push(n-W);if(n<W*H-W)st.push(n+W)}
 mx.putImageData(od,0,0);return m}
$('sD').onclick=()=>setSel(null);
$('sI').onclick=()=>{if(!sm)return;const m=mk(),x=m.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.globalCompositeOperation='destination-out';x.drawImage(sm,0,0);setSel(m)};
$('sF').onclick=()=>{if(!sm)return toast('Make a selection first');snap();const l=addL({t:'paint',name:'Selection fill',cv:mk()}),x=l.cv.getContext('2d');x.fillStyle=color;x.fillRect(0,0,W,H);x.globalCompositeOperation='destination-in';x.drawImage(sm,0,0);full()};
$('sC').onclick=()=>{const l=cur();if(!sm||!l||l.lock)return toast('Select a layer and make a selection');snap();if(l.t!=='paint')raster(l);const x=l.cv.getContext('2d');x.save();x.globalCompositeOperation='destination-out';x.drawImage(sm,0,0);x.restore();full()};
$('bImp2').onclick=()=>$('fi').click();
/* ===== Auto UV ===== */
function autoUV(d){const B=[0,1,2,3,4,5].map(()=>[1e9,-1e9,1e9,-1e9]),tr=[];
 for(const g of d)for(let i=0;i+2<g.idx.length;i+=3){const v=[0,1,2].map(k=>{const j=g.idx[i+k]*3;return[g.pos[j],g.pos[j+1],g.pos[j+2]]}),e1=v[1].map((c,k)=>c-v[0][k]),e2=v[2].map((c,k)=>c-v[0][k]),n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]],an=n.map(Math.abs),ax=an.indexOf(Math.max(...an)),c=ax*2+(n[ax]<0?1:0),[a,b]=[[1,2],[0,2],[0,1]][ax],pr=v.map(q=>[q[a],q[b]]);
  pr.forEach(q=>{B[c][0]=Math.min(B[c][0],q[0]);B[c][1]=Math.max(B[c][1],q[0]);B[c][2]=Math.min(B[c][2],q[1]);B[c][3]=Math.max(B[c][3],q[1])});tr.push({c,v,pr,g})}
 const out=new Map();d.forEach(g=>out.set(g,{pos:[],uv:[]}));
 for(const t of tr){const b=B[t.c],sz=Math.max(b[1]-b[0],b[3]-b[2],1e-6),o=out.get(t.g),cx=t.c%3,cy=(t.c/3)|0;t.v.forEach((q,k)=>{o.pos.push(...q);o.uv.push((cx+.04+.92*(t.pr[k][0]-b[0])/sz)/3,(cy+.04+.92*(t.pr[k][1]-b[2])/sz)/2)})}
 return d.map(g=>{const o=out.get(g),n=o.pos.length/3;return{pos:Float32Array.from(o.pos),uv:[Float32Array.from(o.uv),null],idx:Uint32Array.from({length:n},(_,i)=>i)}})}
$('uva').onclick=()=>{if(!uv)return;const i=+$('uvd').value;uv.dr[i]=autoUV(uv.dr[i]);uv.auto=1;uvBuild();if($('mdl').value==='Loaded')setM('Loaded')};
const uvSel=f=>{if(!uvT)return;const m=mk(),x=m.getContext('2d');x.fillStyle=x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();tri(x,f);x.fill();x.stroke();setSel(m)};
$('uvq1').onclick=()=>isl<0?toast('Pick an island first'):uvSel(i=>i===isl);$('uvq2').onclick=()=>uvSel(()=>1);
/* ===== Photoshop live link (File System Access API) ===== */
let psH=null,psSig='',psL=null,psTm=null;const psSet=t=>$('psS').textContent=t;
async function psLink(){try{if(!window.showOpenFilePicker)throw Error('This browser has no File System Access API. Use Chrome or Edge.');const [h]=await window.showOpenFilePicker({types:[{description:'Image',accept:{'image/*':['.png','.jpg','.jpeg','.webp']}}]});psH=h;psSig='';psL=null;clearInterval(psTm);psTm=setInterval(psPoll,700);psSet('Linked: '+h.name);psPoll()}catch(e){if(e.name!=='AbortError')psSet('Link failed: '+e.message+' If this page is embedded, open it in its own browser tab and try again.')}}
async function psPoll(){if(!psH)return;try{const f=await psH.getFile(),sg=f.lastModified+':'+f.size;if(sg===psSig)return;psSig=sg;const u=URL.createObjectURL(f),im=new Image();im.onerror=()=>{psSig=''};im.onload=()=>{URL.revokeObjectURL(u);const k=Math.min(W/im.width,H/im.height);let l=layers.find(x=>x.id===psL);if(!l){snap();l=addL({t:'img',name:'Photoshop link'});psL=l.id}l.img=im;l.w=im.width*k;l.h=im.height*k;l.x=W/2;l.y=H/2;full();psSet('Updated '+new Date().toLocaleTimeString())};im.src=u}catch(e){psSet('Lost the file: '+e.message);clearInterval(psTm);psH=null}}
$('psB').onclick=psLink;$('psU').onclick=()=>{clearInterval(psTm);psH=null;psSet('Not linked.')};
/* ===== Layout: views, project tabs, zoom ===== */
let tv=null;function goView(a,b){tv=[a,b]}
const TB=[{n:'untitled'}];let tc=0;
function tabsR(){const e=$('tabs');e.innerHTML='';TB.forEach((t,i)=>{const b=document.createElement('div');b.className='tab'+(i===tc?' on':'');b.innerHTML='<span></span><u title="Close">×</u>';b.firstChild.textContent=t.n;b.onclick=ev=>{if(ev.target.tagName==='U')closeTab(i);else switchTab(i)};e.appendChild(b)});const p=document.createElement('button');p.className='plus';p.textContent='+';p.title='New project';p.onclick=newTab;e.appendChild(p)}
function saveTab(){const t=TB[tc];t.L=layers;t.s=sel;t.u=undoS;t.r=redoS;t.n=$('pname').value||'untitled'}
function loadTab(i){tc=i;const t=TB[i];layers=t.L;sel=t.s;undoS=t.u;redoS=t.r;$('pname').value=t.n;document.body.classList.toggle('edited',undoS.length>0);full();tabsR()}
function switchTab(i){if(i===tc)return;saveTab();loadTab(i)}
function newTab(){saveTab();TB.push({n:'untitled '+(TB.length+1),L:[],s:null,u:[],r:[]});loadTab(TB.length-1)}
function closeTab(i){if(TB.length<2)return toast('Keep at least one project open');if(i!==tc)saveTab();TB.splice(i,1);if(i<tc)tc--;else if(i===tc)tc=Math.min(i,TB.length-1);loadTab(tc)}
$('pname').oninput=()=>{TB[tc].n=$('pname').value;tabsR()};
function zr(){const e=$('zr');if(e)e.textContent=Math.round(cv.clientWidth/W*100)+'%'}
function zs(v){const z=$('zm');z.value=Math.max(.5,Math.min(3,+z.value+v));z.oninput({target:z})}
$('zIn').onclick=()=>zs(.1);$('zOut').onclick=()=>zs(-.1);
$('zFit').onclick=()=>{const z=$('zm');z.value=1;z.oninput({target:z})};
$('z11').onclick=()=>{const z=$('zm'),base=cv.clientWidth/(+z.value);z.value=Math.max(.5,Math.min(3,W/base));z.oninput({target:z})};
addEventListener('resize',zr);
R.outputEncoding=THREE.sRGBEncoding;tex.encoding=THREE.sRGBEncoding;M.needsUpdate=true;R.setPixelRatio(Math.min(devicePixelRatio||1,2));
tabsR();setTimeout(zr,80);
/* ===== Menus, dialogs, projects ===== */
{const st=document.createElement('style');st.textContent='#dlg{position:fixed;inset:0;background:#000c;display:none;place-items:center;z-index:9;padding:20px}#dlg.s{display:grid}#dlg>div{background:var(--pn);border:1px solid var(--ln);border-radius:12px;padding:16px;min-width:300px;max-width:620px;max-height:80vh;overflow:auto}#dlg h3{margin:0 0 10px;font:700 16px Georgia,serif}#dlg label{margin-right:12px;color:var(--mu)}#dlg li{margin:6px 0}';document.head.appendChild(st);
 const d=document.createElement('div');d.id='dlg';d.innerHTML='<div><h3 id="dT"></h3><div id="dB"></div><p style="text-align:right"><button id="dX">Close</button></p></div>';document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.classList.remove('s')};$('dX').onclick=()=>d.classList.remove('s')}
function dlg(t,h){$('dT').textContent=t;$('dB').innerHTML=h;$('dlg').classList.add('s')}
function help(){dlg('Help and shortcuts','<ul><li><b>V</b> Move, <b>B</b> Brush, <b>E</b> Eraser, <b>R</b> Rectangle, <b>O</b> Ellipse, <b>T</b> Text, <b>M</b> Marquee, <b>L</b> Lasso, <b>W</b> Magic wand, <b>G</b> Bucket, <b>I</b> Eyedropper, <b>S</b> Clone stamp (Alt-click sets the source)</li><li>Ctrl+Z and Ctrl+Y undo and redo. Arrow keys nudge a layer (Shift moves 10 px). Esc deselects. Shift adds to a selection.</li><li>Open a .ydd, .ydr or .obj to see its UV layout. Pick an island, turn it into a selection, then paint inside it.</li><li>Photoshop link: in Photoshop use File › Generate › Image Assets, then link the exported PNG.</li><li><b>Game conversion:</b> export the PNG at 1024 or 2048, then convert it to DDS and replace the texture in the .ytd with OpenIV or CodeWalker. This app does not write .ytd or .dds files.</li></ul>')}
function histo(){const n=undoS.length,m=n+1+redoS.length,h=[];for(let i=0;i<m;i++)h.push('<button data-i="'+i+'" style="display:block;width:100%;text-align:left;margin:3px 0'+(i===n?';border-color:var(--ac)':'')+'">'+(i===0?'Start':'Step '+i)+(i===n?' (current)':'')+'</button>');dlg('History',h.join(''));$('dB').querySelectorAll('button').forEach(b=>b.onclick=()=>{let k=+b.dataset.i-undoS.length;while(k<0){undo();k++}while(k>0){redo();k--}histo()})}
const ser=l=>{const o={...l};if(l.cv)o.cv=l.cv.toDataURL();if(l.img){const c=document.createElement('canvas');c.width=l.img.naturalWidth||l.img.width;c.height=l.img.naturalHeight||l.img.height;c.getContext('2d').drawImage(l.img,0,0);o.img=c.toDataURL()}return o};
const ldI=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=u});
async function deser(o){const l={...o};if(o.cv){const i=await ldI(o.cv);l.cv=mk();l.cv.getContext('2d').drawImage(i,0,0)}if(o.img)l.img=await ldI(o.img);return l}
const idbO=()=>new Promise((res,rej)=>{const r=indexedDB.open('texstudio',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const idbDo=(m,f)=>idbO().then(db=>new Promise((res,rej)=>{const t=db.transaction('p',m),q=f(t.objectStore('p'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
async function saveP(){try{const n=$('pname').value||'untitled';await idbDo('readwrite',s=>s.put({name:n,layers:layers.map(ser),sel},n));toast('Saved “'+n+'” in this browser')}catch(e){toast('Saving failed: '+(e.message||'storage unavailable'))}}
async function openP(){try{const ks=await idbDo('readonly',s=>s.getAllKeys());if(!ks.length)return dlg('Open project','<p>No saved projects yet. Use Save first.</p>');
 dlg('Open project',ks.map((k,i)=>'<div style="display:flex;gap:6px;margin:4px 0"><button data-o="'+i+'" style="flex:1;text-align:left"></button><button data-x="'+i+'">Delete</button></div>').join(''));
 $('dB').querySelectorAll('[data-o]').forEach(b=>{b.textContent=ks[b.dataset.o];b.onclick=()=>loadP(ks[b.dataset.o])});
 $('dB').querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{await idbDo('readwrite',s=>s.delete(ks[b.dataset.x]));openP()})}catch(e){toast('Could not read saved projects')}}
async function loadP(k){const d=await idbDo('readonly',s=>s.get(k));if(!d)return;snap();layers=await Promise.all(d.layers.map(deser));sel=d.sel;id=Math.max(0,...layers.map(l=>l.id))+1;$('pname').value=d.name;TB[tc].n=d.name;$('dlg').classList.remove('s');full();tabsR();toast('Opened “'+d.name+'”')}
function mergeDown(){const l=cur(),i=layers.indexOf(l);if(!l||i<1)return toast('Select a layer that has one below it');snap();const b=layers[i-1];if(b.t!=='paint')raster(b);const t=mk(),old=layers,v=l.vis;layers=[l];l.vis=1;draw(t.getContext('2d'));layers=old;l.vis=v;b.cv.getContext('2d').drawImage(t,0,0);layers.splice(layers.indexOf(l),1);sel=b.id;full()}
function flat(drop){snap();if(drop)layers=layers.filter(l=>l.vis);if(!layers.length)return full();const t=mk();draw(t.getContext('2d'));layers=[];addL({t:'paint',name:'Flattened',cv:t});full()}
function trim(){const l=cur();if(!l)return toast('Select a layer first');snap();const t=mk(),old=layers,v=l.vis;layers=[l];l.vis=1;draw(t.getContext('2d'));layers=old;l.vis=v;const d=t.getContext('2d').getImageData(0,0,W,H).data;let a=W,b=H,c=-1,e=-1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>0){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y}
 if(c<0)return toast('This layer is empty');const w=c-a+1,h=e-b+1,o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(t,a,b,w,h,0,0,w,h);
 for(const k of['cv','txt','font','tc','ts'])delete l[k];Object.assign(l,{t:'img',img:o,x:a+w/2,y:b+h/2,w,h,r:0,fx:0,fy:0,op:1,br:100,co:100,sa:100,hu:0,bl:0,gr:0,iv:0,sp:0});full();toast('Trimmed to visible content')}
function cropSel(){if(!sm)return toast('Make a selection first');snap();for(const l of layers){if(l.t!=='paint')raster(l);const x=l.cv.getContext('2d');x.save();x.globalCompositeOperation='destination-in';x.drawImage(sm,0,0);x.restore()}setSel(null);full()}
{const ls=document.createElement('select');ls.setAttribute('aria-label','Layer menu');ls.style.width='auto';ls.innerHTML='<option>Layer…</option>'+['New paint layer','New text layer','Duplicate','Merge down','Trim to content','Flatten all','Optimize (drop hidden, flatten)','Delete layer','Clear all layers'].map(x=>'<option>'+x+'</option>').join('');
 const F=[0,()=>{snap();addL({t:'paint',name:'Paint',cv:mk()});full()},()=>{snap();addL({t:'text',name:'Text',txt:'Your text',h:96,col:color});full()},()=>act('dup'),mergeDown,trim,()=>flat(0),()=>flat(1),()=>act('del'),()=>{snap();layers=[];sel=null;full()}];
 ls.onchange=()=>{const i=ls.selectedIndex;ls.selectedIndex=0;if(F[i])F[i]()};
 const wsb=$('wsb'),mkB=(t,f,ref)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;wsb.insertBefore(b,ref);return b};
 wsb.insertBefore(ls,$('bUn'));mkB('Help',help,$('bUn'));mkB('History',histo,$('bUn'));mkB('Save',saveP,$('bExp'));mkB('Open project',openP,$('bExp'));
 const o=$('opt'),ob=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;o.appendChild(b)};
 ob('Free transform',()=>{setTool('move');toast('Drag the handles to resize, the top handle to rotate')});ob('Crop to selection',cropSel);ob('Trim',trim);
 $('sbar').lastChild.textContent='Texture Studio · Save keeps projects in this browser'}
$('bExp').onclick=()=>{dlg('Export texture','<label>Size <select id="xs"><option>256</option><option>512</option><option selected>1024</option><option>2048</option></select></label><label>Format <select id="xf"><option value="image/png">PNG</option><option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option></select></label><p><button class="p" id="xg">Generate</button></p><img id="xi" alt="Export preview" style="max-width:100%;max-height:45vh"><p class="hint">Press and hold or right-click the image, then choose Save image.</p>');
 $('xg').onclick=()=>{const s=+$('xs').value,t=mk();draw(t.getContext('2d'));const o=document.createElement('canvas');o.width=o.height=s;const x=o.getContext('2d');if($('xf').value==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,s,s)}x.imageSmoothingQuality='high';x.drawImage(t,0,0,s,s);$('xi').src=o.toDataURL($('xf').value,.92)};$('xg').click()};
/* start with a demo layout */
addL({t:'rect',name:'Base colour',col:'#f7d9e6'});
addL({t:'text',name:'Title',txt:'Texture Studio',x:W/2,y:H/2,h:120,col:'#d4457f',font:'Georgia'});
setTool('move');full();loop();
window.addEventListener('resize',overlay);
