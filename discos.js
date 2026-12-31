// Discos (CD) que hay en el coche y temas de fondo con su estética.
// Los discos se guardan en la tabla «discos» de datos.js; el tema elegido, en la ficha del coche (campo «tema»: id del disco).
// La foto de la carátula se reduce aquí mismo y no sale del dispositivo.
const DISCOS=(()=>{
// ---------- Colores ----------
const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const hsl=x=>{const[r,g,b]=rgb(x).map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;return[d?60*(M==r?((g-b)/d+6)%6:M==g?(b-r)/d+2:(r-g)/d+4):0,d?d/(1-Math.abs(2*l-1)):0,l]};
const tono=(t,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+t/30)%12;return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))};return hex([f(0),f(8),f(4)])};
const lum=x=>{const[r,g,b]=rgb(x).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b},contraste=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/** Colores de toda la aplicación a partir de los dos del disco. El panel queda siempre oscuro y los textos, con contraste suficiente. */
function paleta(c1,c2){const[t,s0,l0]=hsl(c1),s=Math.min(s0,.62),mut=tono(t,Math.min(s,.22),.82),sup=tono(t,s*.62,.165);
  let l=Math.max(.13,Math.min(.29,l0));while(l>.08&&contraste(mut,tono(t,s,l))<5.5)l-=.01;
  let[t2,s2,l2]=hsl(c2);while(l2<.95&&contraste(tono(t2,s2,l2),sup)<6)l2+=.01;
  return{'--fondo':tono(t,s,l),'--suelo':tono(t,s,l*.5),'--luz':tono(t,s,Math.min(.52,l+.24)),'--pan':tono(t,s*.6,.10),'--sup':sup,'--lin':tono(t,s*.5,.31),'--mut':mut,'--ac':tono(t2,s2,l2),'--sob':tono(t,s*.6,.10)}}
// ---------- Fondos: dibujos propios, hechos con los colores del disco ----------
const azar=n=>()=>(n=n*16807%2147483647)/2147483647,F=n=>+n.toFixed(1);
const FONDOS={
rayos:['Rayos',({W,y,a,b})=>{let o='';for(let i=0;i<18;i++){const u=Math.PI*(1+i/18),v=Math.PI*(1+(i+.5)/18),R=W+y;o+=`<path d="M${F(W/2)} ${F(y)}L${F(W/2+Math.cos(u)*R)} ${F(y+Math.sin(u)*R)}L${F(W/2+Math.cos(v)*R)} ${F(y+Math.sin(v)*R)}z" fill="${i%2?a:b}" opacity="${i%2?.75:.5}"/>`}return o}],
ondas:['Ondas',({W,y,a,b})=>{let o='';for(let i=13;i>0;i--){const r=Math.max(W,y)*.075*i,p=[];for(let k=0;k<=72;k++){const g=k/72*2*Math.PI,q=r*(1+.09*Math.sin(5*g+i*.55));p.push(F(W/2+Math.cos(g)*q)+' '+F(y*.74+Math.sin(g)*q))}o+=`<path d="M${p.join('L')}z" fill="${i%2?a:b}" opacity="${i%2?.8:.42}"/>`}return o}],
neon:['Sol de neón',({W,H,y,a,b})=>{const r=Math.min(W*.36,y*.52),cy=y-r*.42;let o=`<defs><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs><circle cx="${F(W/2)}" cy="${F(cy)}" r="${F(r)}" fill="url(#n)"/>`;for(let i=0;i<6;i++)o+=`<rect x="0" y="${F(cy+r*(.02+i*.17))}" width="${W}" height="${F(r*(.025+i*.014))}" fill="#0b0714" opacity=".75"/>`;o+=`<rect y="${F(y)}" width="${W}" height="${F(H-y)}" fill="#0b0714" opacity=".7"/><g stroke="${b}" stroke-width="${F(Math.max(.5,W/330))}" opacity=".6">`;for(let i=-14;i<=14;i++)o+=`<path d="M${F(W/2+i*W*.055)} ${F(y)}L${F(W/2+i*W*.26)} ${F(H)}"/>`;for(let i=0;i<8;i++)o+=`<path d="M0 ${F(y+(H-y)*(i/7)**2)}H${W}"/>`;return o+'</g>'}],
cosmos:['Cosmos',({W,y,a,b})=>{const z=azar(77);let o=`<defs><radialGradient id="c"><stop stop-color="${a}" stop-opacity=".95"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${b}"/><stop offset=".8" stop-color="${a}"/></linearGradient></defs><rect width="${W}" height="${F(y)}" fill="#05070f" opacity=".55"/><ellipse cx="${F(W*.3)}" cy="${F(y*.65)}" rx="${F(W*.6)}" ry="${F(y*.42)}" fill="url(#c)"/>`;for(let i=0;i<110;i++)o+=`<circle cx="${F(z()*W)}" cy="${F(z()*y)}" r="${F(Math.max(.3,W/420)*(.6+z()**5*3))}" fill="${z()<.3?b:'#fff'}" opacity="${F(.35+z()*.6)}"/>`;const R=Math.min(W,y)*.17;return o+`<circle cx="${F(W*.8)}" cy="${F(y*.5)}" r="${F(R)}" fill="url(#p)"/><ellipse cx="${F(W*.8)}" cy="${F(y*.5)}" rx="${F(R*1.75)}" ry="${F(R*.34)}" fill="none" stroke="${b}" stroke-width="${F(R*.09)}" opacity=".75" transform="rotate(-18 ${F(W*.8)} ${F(y*.5)})"/>`}],
montes:['Montañas',({W,y,a,b})=>{let o=`<circle cx="${F(W*.7)}" cy="${F(y*.5)}" r="${F(Math.min(W,y)*.13)}" fill="${b}" opacity=".9"/>`;[[.5,.45,b],[.36,.9,a],[.2,.6,'#07100c']].forEach(([al,op,c],i)=>{const z=azar(31+i*17),n=6+i*2;let p=`M0 ${F(y)}`;for(let k=0;k<=n;k++)p+=`L${F(W*k/n)} ${F(y*(1-al*(k%2?1:.55)*(.75+z()*.5)))}`;o+=`<path d="${p}L${W} ${F(y)}z" fill="${c}" opacity="${op}"/>`});return o}],
olas:['Olas',({W,y,a,b})=>{let o=`<circle cx="${F(W*.5)}" cy="${F(y*.62)}" r="${F(Math.min(W,y)*.3)}" fill="${b}" opacity=".85"/>`;for(let i=0;i<5;i++){const t=y*(.58+i*.095),l=W/(2.2+i*.5),m=y*.035;let p=`M${F(-l+i*l*.3)} ${F(t)}`;for(let x=-l+i*l*.3;x<W+l;x+=l)p+=`q${F(l/4)} ${F(-m*2)} ${F(l/2)} 0t${F(l/2)} 0`;o+=`<path d="${p}V${F(y)}H${F(-l)}z" fill="${i%2?b:a}" opacity="${i%2?.38:.85}"/>`}return o}],
lunares:['Lunares',({W,y,a,b})=>{const p=Math.max(W/8,y/7),r=p*.23;let o=`<rect width="${W}" height="${F(y)}" fill="${a}" opacity=".72"/>`;for(let j=0,Y=p*.3;Y<y+r;j++,Y+=p*.8)for(let x=j%2?0:p/2;x<W+p;x+=p)o+=`<circle cx="${F(x)}" cy="${F(Y)}" r="${F(r)}" fill="${b}" opacity=".62"/>`;return`<clipPath id="k"><path d="M0 0H${W}V${F(y)}H0z"/></clipPath><g clip-path="url(#k)">${o}</g>`}],
puntos:['Puntos de imprenta',({W,y,a,b})=>{const p=Math.max(W,y)/24;let o=`<rect width="${W}" height="${F(y)}" fill="${a}" opacity=".7"/>`;for(let j=0;j*p*.5<y;j++)for(let i=0;i*p<W+p;i++){const Y=j*p*.5,r=p*.36*Math.min(1,Y/y*1.15);if(r>p*.05)o+=`<circle cx="${F(i*p+(j%2?p/2:0))}" cy="${F(Y)}" r="${F(r)}" fill="${b}" opacity=".6"/>`}return o}],
arcos:['Arcos',({W,y,a,b})=>{let o='';const n=5,w=W/n;for(let i=-1;i<=n;i++)for(let k=4;k>0;k--)o+=`<circle cx="${F(i*w+w/2)}" cy="${F(y)}" r="${F(w*.27*k)}" fill="${k%2?b:a}" opacity="${k%2?.5:.85}"/>`;for(let i=0;i<=n;i++)for(let k=3;k>0;k--)o+=`<circle cx="${F(i*w)}" cy="${F(y*.5)}" r="${F(w*.15*k)}" fill="${k%2?a:b}" opacity="${k%2?.85:.45}"/>`;return`<clipPath id="k"><path d="M0 0H${W}V${F(y)}H0z"/></clipPath><g clip-path="url(#k)">${o}</g>`}],
ciudad:['Ciudad',({W,y,a,b})=>{const z=azar(9);let o=`<rect y="${F(y*.35)}" width="${W}" height="${F(y*.65)}" fill="${b}" opacity=".28"/>`;for(let c=0;c<2;c++)for(let x=-2;x<W;){const w=W*(.06+z()*.07),t=y*(c?.2+z()*.25:.38+z()*.27);o+=`<rect x="${F(x)}" y="${F(y-t)}" width="${F(w)}" height="${F(t)}" fill="${c?'#0c0e13':a}" opacity="${c?.9:.75}"/>`;if(c)for(let v=y-t+w*.2;v<y-w*.2;v+=w*.3)for(let u=x+w*.18;u<x+w*.75;u+=w*.28)if(z()<.42)o+=`<rect x="${F(u)}" y="${F(v)}" width="${F(w*.13)}" height="${F(w*.15)}" fill="${b}"/>`;x+=w+W*.004}return o}],
tiras:['Tiras rasgadas',({W,y,a,b})=>{const z=azar(23);let o='';for(let i=0;i<9;i++){const t=y*(i/9),g=y/9*(.5+z()*.6),d=y*.13;let p=`M0 ${F(t+d)}`;for(let k=1;k<=16;k++)p+=`L${F(W*k/16)} ${F(t+d*(1-k/8)+z()*g*.28)}`;for(let k=16;k>=0;k--)p+=`L${F(W*k/16)} ${F(t+g+d*(1-k/8)+z()*g*.28)}`;o+=`<path d="${p}z" fill="${i%2?b:a}" opacity="${i%2?.62:.85}"/>`}return`<clipPath id="k"><path d="M0 0H${W}V${F(y)}H0z"/></clipPath><g clip-path="url(#k)">${o}</g>`}],
tormenta:['Tormenta',({W,y,a,b})=>{const z=azar(41);let o=`<defs><radialGradient id="c"><stop stop-color="${b}" stop-opacity=".55"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${F(W/2)}" cy="${F(y*.55)}" rx="${F(W*.7)}" ry="${F(y*.5)}" fill="url(#c)"/>`;for(const[x0,g]of[[.16,1],[.86,1.2],[.6,.5]]){let x=W*x0,Y=0,p=`M${F(x)} 0`;while(Y<y){Y=Math.min(y,Y+y*(.07+z()*.08));x+=W*(z()-.5)*.13;p+=`L${F(x)} ${F(Y)}`;if(z()<.4)p+=`l${F(W*(z()-.5)*.2)} ${F(y*.09)}M${F(x)} ${F(Y)}`}o+=`<path d="${p}" fill="none" stroke="${b}" stroke-width="${F(W/45*g)}" opacity=".25"/><path d="${p}" fill="none" stroke="#fff" stroke-width="${F(Math.max(.5,W/170*g))}" opacity=".9"/>`}return o}]};
const GENEROS={'Rock':['rayos','#8c2320','#ffb03a'],'Rock psicodélico':['ondas','#5a2f8f','#ff9d4d'],'Metal':['tormenta','#343842','#e85a4f'],'Punk':['tiras','#a3212b','#f3e13a'],'Pop':['puntos','#c23a7a','#ffd84d'],'Electrónica':['neon','#6a2bb0','#ff5fb0'],'Hip hop':['ciudad','#4a4f5c','#f0b429'],'Jazz y blues':['arcos','#1f4a94','#f28a3c'],'Soul y funk':['arcos','#8a4419','#ffc24a'],'Flamenco':['lunares','#a11d2a','#fff1dc'],'Reggae':['olas','#1f7a42','#ffd23f'],'Latina':['olas','#0f7f8a','#ff8a5c'],'Folk e indie':['montes','#47705b','#e9c58a'],'Clásica':['ondas','#5b4a36','#d9bf8c'],'Ambient':['cosmos','#2a3f8a','#9fc4ff'],'Otro':['cosmos','#2f5f73','#bfe0ea']};
const color=(x,o)=>/^#[0-9a-f]{6}$/i.test(x||'')?x:o,foto=d=>/^data:image\/(jpeg|webp|png);base64,[\w+/=]+$/.test(d.foto||'')?d.foto:'';
const aire=d=>{const g=GENEROS[d.gen]||GENEROS.Otro;return{t:d.fon=='caratula'&&foto(d)||FONDOS[d.fon]?d.fon:g[0],a:color(d.c1,g[1]),b:color(d.c2,g[2])}};
/** Dibujo del tema a un tamaño dado, con el horizonte a la altura del suelo de la escena. */
function dibujo(d,W,H){const{t,a,b}=aire(d),P=paleta(a,b),y=H*.625;W=Math.max(1,Math.round(W));H=Math.max(1,Math.round(H));
  const s=t=='caratula'?`<defs><filter id="f" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${F(W/75)}"/></filter></defs><g filter="url(#f)"><image href="${foto(d)}" x="${F(-W*.05)}" y="${F(-y*.05)}" width="${F(W*1.1)}" height="${F(y*1.05)}" preserveAspectRatio="xMidYMid slice"/></g>`:FONDOS[t][1]({W,H,y,a,b});
  return`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${P['--fondo']}"/>${s}<linearGradient id="su" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${P['--suelo']}"/><stop offset="1" stop-color="${P['--fondo']}"/></linearGradient><rect y="${F(y)}" width="${W}" height="${F(H-y+1)}" fill="url(#su)" opacity="${t=='neon'?.35:1}"/></svg>`).replace(/'/g,'%27')}")`}
// ---------- Datos ----------
const todos=()=>DATOS.discos.todas().sort((a,b)=>(a.q||'').localeCompare(b.q||'','es')),dentro=()=>todos().filter(d=>d.den=='Sí');
/** Disco cuyo tema se ve ahora. Si se saca del coche, vuelve el fondo original. */
const puesto=()=>dentro().find(d=>d.id==coche().tema);
let ultimo='';
function aplica(){const d=puesto(),r=document.documentElement,e=$('#tema'),m=$('meta[name=theme-color]'),P=d?paleta(aire(d).a,aire(d).b):{};
  for(const k of['--fondo','--suelo','--luz','--pan','--sup','--lin','--mut','--ac','--sob'])P[k]?r.style.setProperty(k,P[k]):r.style.removeProperty(k);
  m.content=P['--fondo']||VE[ve].color;e.hidden=!d;if(d){const k=JSON.stringify([d,e.clientWidth,e.clientHeight]);if(k!=ultimo){ultimo=k;e.style.backgroundImage=dibujo(d,e.clientWidth,e.clientHeight)}}
  const b=$('#disco');b.hidden=!dentro().length;b.setAttribute('aria-label','Cambiar el tema de fondo. Ahora: '+(d?d.q:'original'));
  const s=$('#sona');if(s)s.textContent=d?'Tema: '+d.q:'';
  document.querySelectorAll('[data-tema]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tema==(d?.id||'')))}
function elige(id){const c={...coche()};if(id)c.tema=id;else delete c.tema;DATOS.vehiculos.pon(c);aplica()}
addEventListener('resize',()=>aplica());
// ---------- Sección ----------
const cd=d=>{const{a,b}=aire(d);return foto(d)?`<img class="cd" src="${foto(d)}" alt="">`:`<i class="cd" style="--a:${a};--b:${b}"></i>`};
let abiertos=false;
const fila=(d,si)=>`<div class="fila disco"><button data-disco="${h(d.id)}">${cd(d)}<span><h3>${h(d.q)}</h3><small>${h([d.art,d.gen].filter(Boolean).join(' · '))}</small></span></button><button class="lig" data-mueve="${h(d.id)}" aria-label="${si?'Sacar del coche':'Meter en el coche'}: ${h(d.q)}">${si?'Sacar':'Meter'}</button></div>`;
function seccion(){const D=dentro(),X=todos().filter(d=>d.den!='Sí');
  return`<section id="discos"><div class="cap"><h2>Discos</h2><button class="lig" data-disco="">Añadir disco</button></div>${D.length?`<p>${D.length==1?'Hay 1 disco en el coche.':`Hay ${D.length} discos en el coche.`} Elija uno para vestir la aplicación.</p><div class="temas" role="group" aria-label="Tema de fondo"><button data-tema=""><i class="orig"></i><span>Original</span></button>${D.map(d=>`<button data-tema="${h(d.id)}"><i style='background-image:${dibujo(d,132,96)}'></i><span>${h(d.q)}</span></button>`).join('')}</div><div>${D.map(d=>fila(d,1)).join('')}</div>`:`<p class="mut">${X.length?'Ahora no hay ningún disco en el coche. Meta uno para poder usar su tema de fondo.':'Anote los discos que lleva en el coche. Cada uno le dará un tema de fondo con sus colores.'}</p>${X.length?'':'<button class="pri" data-disco="">Añadir el primer disco</button>'}`}
  ${X.length?`<details id="fuera" ${abiertos||!D.length?'open':''}><summary>Fuera del coche (${X.length})</summary>${X.map(d=>fila(d)).join('')}</details>`:''}</section>`}
// ---------- Foto de la carátula ----------
/** Recorta la foto en cuadrado, la reduce y saca sus dos colores: el que más ocupa y el que más destaca sobre él. */
async function lee(a){const u=URL.createObjectURL(a);try{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas'),n=260,m=Math.min(i.naturalWidth,i.naturalHeight);c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,n,n);g.drawImage(i,(i.naturalWidth-m)/2,(i.naturalHeight-m)/2,m,m,0,0,n,n);
  const p=g.getImageData(0,0,n,n).data,B={};for(let k=0;k<p.length;k+=4*7){const q=[p[k],p[k+1],p[k+2]],b=B[q.map(v=>v>>5).join()]??=[0,0,0,0];b[0]++;for(let j=0;j<3;j++)b[j+1]+=q[j]}
  const l=Object.values(B).map(([n,...s])=>{const x=hex(s.map(v=>v/n));return{n,x,z:hsl(x),q:s.map(v=>v/n)}}),N=l.reduce((s,x)=>s+x.n,0);
  // Los blancos, negros y grises pesan menos: el color del disco suele ser el otro.
  const viveza=x=>x.z[1]*(1-Math.abs(2*x.z[2]-1)),c1=l.reduce((m,x)=>x.n*(.12+viveza(x))>m.n*(.12+viveza(m))?x:m),lejos=x=>Math.hypot(...x.q.map((v,i)=>v-c1.q[i]))/441;
  const c2=l.filter(x=>x.n>N*.004).reduce((m,x)=>{const v=y=>Math.sqrt(y.n/N)*(.15+viveza(y))*lejos(y);return v(x)>v(m)?x:m},c1);
  return{foto:c.toDataURL('image/jpeg',.78),c1:c1.x,c2:c2==c1?'#e8e8e8':c2.x}}finally{URL.revokeObjectURL(u)}}
/** Si no se puede guardar nada (vista previa), se deja probar sin avisar de falta de sitio. */
const guarda=()=>{try{localStorage.setItem(PRE+'prueba','1');localStorage.removeItem(PRE+'prueba');return true}catch{return false}};
// ---------- Formulario ----------
function forma(id){const d0=id&&DATOS.discos.una(id),d={id:'d-'+uid(),gen:'',den:'Sí',...d0};let toca=!!d0;
  const op=(l,v)=>l.map(([k,n])=>`<option value="${h(k)}" ${k==v?'selected':''}>${h(n)}</option>`).join('');
  abre(`<form id="fdisco"><h2>${d0?'Cambiar disco':'Nuevo disco'}</h2><label>Título<input name="q" value="${h(d.q)}" required autocomplete="off"></label><label>Artista o grupo<input name="art" value="${h(d.art)}" autocomplete="off"></label>
  <label>Estilo de música<select name="gen">${op([['','Sin elegir'],...Object.keys(GENEROS).map(g=>[g,g])],d.gen||'')}</select></label>
  <label class="sino"><input type="checkbox" name="den" ${d.den=='Sí'?'checked':''}><span>Está en el coche</span></label>
  <div class="mec"><h3>Su tema de fondo</h3><div id="muestra" role="img" aria-label="Muestra del tema"></div><p class="mut">Haga una foto a la carátula y el tema tomará sus colores. La foto se queda en este dispositivo.</p>
  <div class="pie"><button type="button" id="foto">Foto de la carátula</button><button type="button" class="pel" id="sinfoto">Quitar foto</button></div><input type="file" id="ffoto" accept="image/*" hidden><p id="fotomal" class="ojo" role="status" hidden></p>
  <label>Dibujo<select name="fon"></select></label><div class="dos"><label>Color principal<input type="color" name="c1"></label><label>Color de detalle<input type="color" name="c2"></label></div></div>
  <div class="pie"><button class="pri">Guardar</button><button type="button" data-cierra>Cancelar</button>${d0?'<button type="button" class="pel" id="bdisco">Borrar</button>':''}</div></form>`);
  const f=$('#fdisco'),E=f.elements,mal=t=>{const m=$('#fotomal');m.hidden=!t;m.textContent=t};
  const pinta=()=>{const x=aire(d);E.fon.innerHTML=op([...(foto(d)?[['caratula','La carátula, difuminada']]:[]),...Object.entries(FONDOS).map(([k,v])=>[k,v[0]])],x.t);E.c1.value=x.a;E.c2.value=x.b;$('#sinfoto').hidden=!foto(d);const m=$('#muestra');m.style.backgroundImage=dibujo(d,m.clientWidth||320,170);const P=paleta(x.a,x.b);m.innerHTML=`<span style="background:${P['--pan']};color:${P['--mut']}">Texto <b style="background:${P['--ac']};color:${P['--sob']}">Botón</b></span>`};pinta();
  // Cambiar el estilo propone dibujo y colores, salvo que ya se hayan elegido a mano o con la foto.
  E.gen.onchange=()=>{d.gen=E.gen.value;if(!toca){delete d.fon;delete d.c1;delete d.c2}pinta()};
  E.fon.onchange=()=>{toca=true;d.fon=E.fon.value;d.c1=E.c1.value;d.c2=E.c2.value;pinta()};
  for(const k of['c1','c2'])E[k].oninput=()=>{toca=true;d.fon=E.fon.value;d.c1=E.c1.value;d.c2=E.c2.value;pinta()};
  $('#foto').onclick=()=>$('#ffoto').click();
  $('#ffoto').onchange=async e=>{const a=e.target.files[0];e.target.value='';if(!a)return;mal('');try{Object.assign(d,await lee(a),{fon:'caratula'});toca=true;if(f.isConnected)pinta()}catch{mal('No se ha podido leer esa imagen. Pruebe con otra foto.')}};
  $('#sinfoto').onclick=()=>{delete d.foto;delete d.fon;pinta()};
  f.onsubmit=e=>{e.preventDefault();const q=E.q.value.trim();if(!q)return E.q.focus();const x=aire(d),o={...d,v:'coche',q,art:E.art.value.trim(),gen:E.gen.value,den:E.den.checked?'Sí':'No',fon:x.t,c1:x.a,c2:x.b,alta:d.alta||iso(new Date())};
    if(!DATOS.discos.pon(o)&&o.foto&&guarda()){d0?DATOS.discos.pon(d0):DATOS.discos.quita(o.id);return mal('No queda sitio en este dispositivo para guardar la foto. Quítela y vuelva a guardar.')}
    $('#dlg').close();dibuja()};
  const b=$('#bdisco');if(b)b.onclick=()=>{if(b.dataset.si){DATOS.discos.quita(d.id);$('#dlg').close();dibuja()}else{b.dataset.si=1;b.textContent='Pulse otra vez para borrarlo'}}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('disco'in d)forma(d.disco);else if('tema'in d)elige(d.tema);
  else if(b.id=='disco'){const l=['',...dentro().map(x=>x.id)];elige(l[(l.indexOf(puesto()?.id||'')+1)%l.length])}
  else if(d.mueve){const x=DATOS.discos.una(d.mueve);if(!x)return;abiertos=!!$('#fuera')?.open;DATOS.discos.pon({...x,den:x.den=='Sí'?'No':'Sí'});dibuja();$(`[data-mueve="${CSS.escape(x.id)}"]`)?.focus({preventScroll:true})}});
return{seccion,aplica,dentro,todos,paleta,contraste,GENEROS}})();
