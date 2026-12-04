const BASE={ok:false,nombre:'',sexo:'Masculino',edad:30,altura:170,peso:70,objetivo:70,cuerpo:[],metas:[],nivel:'Principiante',lesiones:[],dias:3,min:45,
 material:['mancuernas','comba','goma'],barra:2,discos:[{kg:1.25,n:4},{kg:2.5,n:0}],gomas:'Una dura y una de tela (suave)',otro:'',
 evita:[],desayuno:DESAYUNO,fotos:[],ayunos:[],historial:[],pesos:[],colores:{fondo:'#141414',tarjeta:'#242426',acento:'#ccff44',texto:'#ffffff'}};
let S=BASE;try{S={...BASE,...JSON.parse(localStorage.forja2||'{}')}}catch(e){}
let vista='hoy',paso=0,tiempo=null,reloj=null,resta=0;
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const guarda=()=>{try{localStorage.forja2=JSON.stringify(S)}catch(e){alert('No queda espacio. Borra alguna foto.')}};
const hoy=()=>new Date().toLocaleDateString('sv');
const pinta=()=>{for(const k in S.colores)document.documentElement.style.setProperty('--'+k,S.colores[k])};
const campo=(l,k,t='number')=>`<small>${l}</small><input type="${t}" step="any" value="${esc(S[k])}" onchange="pon('${k}',this.value,'${t}')">`;
function pon(k,v,t){S[k]=t==='number'?+v||0:v;guarda()}
const uno=(k,ops)=>ops.map(o=>`<button class="${S[k]===o?'on':''}" onclick='elige("${k}",${JSON.stringify(o)})'>${o}</button>`).join('');
const varios=(k,ops)=>ops.map(o=>`<button class="${S[k].includes(o)?'on':''}" onclick='marca("${k}","${o}")'>${o}</button>`).join('');
function elige(k,v){S[k]=v;guarda();render()}
function marca(k,v){S[k]=S[k].includes(v)?S[k].filter(x=>x!==v):[...S[k],v];guarda();render()}

/* mancuernas: pesos posibles cargando igual ambos lados */
function pesos(unidades){let t=new Set([0]);for(const d of S.discos){const porLado=Math.floor(d.n/(2*unidades)),nu=new Set();for(const a of t)for(let i=0;i<=porLado;i++)nu.add(a+i*d.kg);t=nu}return [...t].map(x=>+(S.barra+2*x).toFixed(2)).sort((a,b)=>a-b)}
const material=()=>`<div class="c">${varios('material',['mancuernas','comba','goma'])}
 ${campo('Peso de cada barra sin discos (kg)','barra')}
 <small>Discos en total (entre las dos mancuernas)</small>
 ${S.discos.map((d,i)=>`<div class="f"><input type="number" step="any" value="${d.kg}" onchange="disco(${i},'kg',this.value)" aria-label="kg"><input type="number" value="${d.n}" onchange="disco(${i},'n',this.value)" aria-label="unidades"></div>`).join('')}
 <small>Izquierda: kg del disco. Derecha: cuántos tienes.</small><br><button onclick="S.discos.push({kg:5,n:0});guarda();render()">+ Otro disco</button>
 <p class="s">Con dos mancuernas: ${pesos(2).join(', ')} kg cada una<br>Con una sola: ${pesos(1).join(', ')} kg</p>
 ${campo('Tus gomas','gomas','text')}${campo('Otro material (aún no entra en las rutinas)','otro','text')}</div>`;
function disco(i,k,v){S.discos[i][k]=Math.max(0,+v||0);guarda();render()}

const CUERPOS={
 Ectomorfo:['Delgado y fino: hombros y caderas estrechos, extremidades largas. Suele costarle ganar peso.',{h:16,c:10,k:11,g:5,col:'#4fd1ff'}],
 Mesomorfo:['Atlético: hombros anchos, cintura estrecha. Suele ganar músculo con facilidad.',{h:27,c:14,k:15,g:9,col:'#ccff44'}],
 Endomorfo:['Ancho y redondeado: cintura y caderas amplias. Suele acumular grasa con facilidad.',{h:25,c:25,k:25,g:11,col:'#ffa24c'}]};
const dibujo=d=>`<svg class="cuerpo" viewBox="0 0 80 130" style="fill:${d.col};stroke:${d.col}"><circle cx="40" cy="15" r="11"/>
<path d="M${40-d.h} 33Q40 27 ${40+d.h} 33Q${40+d.c} 52 ${40+d.c} 62L${40+d.k} 76H${40-d.k}L${40-d.c} 62Q${40-d.c} 52 ${40-d.h} 33Z"/>
<g fill="none" stroke-linecap="round"><path stroke-width="${d.g*.8}" d="M${40-d.h} 37L${34-d.h} 75M${40+d.h} 37L${46+d.h} 75"/><path stroke-width="${d.g}" d="M${40-d.k/2} 77L${38-d.k/2} 122M${40+d.k/2} 77L${42+d.k/2} 122"/></g></svg>`;
function tipo(n){let c=[].concat(S.cuerpo).filter(x=>CUERPOS[x]);if(n==='No lo sé')c=[n];else c=c.includes(n)?c.filter(x=>x!==n):[...c,n].slice(-2);S.cuerpo=c;guarda();render()}
const cuerpos=()=>{const c=[].concat(S.cuerpo);return Object.entries(CUERPOS).map(([n,[t,d]])=>`<button class="op cu ${c.includes(n)?'on':''}" onclick="tipo('${n}')">${dibujo(d)}<span><b>${n}</b><small>${t}</small></span></button>`).join('')+`<button class="op ${c.includes('No lo sé')?'on':''}" onclick="tipo('No lo sé')"><i>🤔</i><span><b>No lo sé</b></span></button><p class="s">Puedes marcar dos si eres una mezcla. Es una clasificación orientativa con poca base científica: tus calorías se calculan con tus medidas.</p>`};

/* tarjetas de opción */
const ICO={Masculino:'👨',Femenino:'👩','Ganar músculo':'💪','Perder grasa':'🔥','Ganar fuerza':'🏋️','Mejorar condición física':'🏃',Principiante:'🌱',Intermedio:'⚡',Avanzado:'🏆',Espalda:'🔙',Hombro:'🤷',Rodilla:'🦵',Muñeca:'✋',Pierna:'🦿',Tobillo:'🦶'};
const tarjetas=(k,ops,multi,pie={})=>ops.map(o=>`<button class="op ${(multi?S[k].includes(o):S[k]===o)?'on':''}" onclick='${multi?'marca':'elige'}("${k}",${JSON.stringify(o)})'><i>${ICO[o]||'✨'}</i><span><b>${o}${pie[o]?'':''}</b>${pie[o]?`<small>${pie[o]}</small>`:''}</span></button>`).join('');

/* ruedas tipo candado */
const ALTO=56;
function rueda(id,min,max,val){let h='';for(let i=min;i<=max;i++)h+=`<div onclick="this.parentNode.scrollTo({top:${(i-min)*ALTO},behavior:'smooth'})">${i}</div>`;return `<div class="rueda" id="${id}" data-min="${min}" data-max="${max}" data-v="${val}">${h}</div>`}
const candado=(k,min,max,unidad,dec)=>{const v=Math.min(max,Math.max(min,+S[k]||min)),d=Math.round(v*10);return `<div class="candado">${rueda('r_'+k,min,max,dec?Math.floor(d/10):Math.round(v))}${dec?`<em>,</em>${rueda('d_'+k,0,9,d%10)}`:''}<em>${unidad}</em></div>`};
function activaRuedas(){document.querySelectorAll('.rueda').forEach(r=>{const min=+r.dataset.min,k=r.id.slice(2);
 const lee=()=>{const i=Math.max(0,Math.min(r.children.length-1,Math.round(r.scrollTop/ALTO)));[...r.children].forEach((c,j)=>c.className=j===i?'sel':Math.abs(j-i)===1?'cerca':'');return min+i};
 r.scrollTop=(+r.dataset.v-min)*ALTO;lee();
 r.onscroll=()=>{const v=lee(),e=document.getElementById('r_'+k),d=document.getElementById('d_'+k);const val=d?(r===e?v:+e.dataset.v)+(r===d?v:+d.dataset.v)/10:v;if(+r.dataset.v!==v){r.dataset.v=v;S[k]=val;guarda();navigator.vibrate&&navigator.vibrate(8)}}})}

const P=(t,sub,cuerpo)=>`<h1>${t}</h1><p class="sub">${sub}</p>${cuerpo}`;
const PASOS=[
 ()=>`<div class="hola"><div class="logo">🏋️</div><h1>Comenzar es lo más difícil.<br><span>¡Vamos a por ello!</span></h1><p class="sub">Creemos tu plan en unos minutos.</p></div>`,
 ()=>P('¿Cómo te llamas?','Para personalizar tu experiencia',`<input class="grande" placeholder="Tu nombre" value="${esc(S.nombre)}" oninput="pon('nombre',this.value,'text')">`),
 ()=>P('¿Cuál es tu sexo?','Influye en el cálculo de calorías',tarjetas('sexo',['Masculino','Femenino'])),
 ()=>P('¿Cuántos años tienes?','Gira la rueda',candado('edad',14,90,'años')),
 ()=>P('¿Cuánto mides?','Gira la rueda',candado('altura',130,220,'cm')),
 ()=>P('¿Cuánto pesas?','Aquí empieza tu camino',candado('peso',35,200,'kg',true)),
 ()=>P('¿Cuál es tu peso objetivo?','Una meta que puedas alcanzar',candado('objetivo',35,200,'kg',true)),
 ()=>P('¿Qué quieres conseguir?','Puedes elegir varios',tarjetas('metas',['Ganar músculo','Perder grasa','Ganar fuerza','Mejorar condición física'],true)),
 ()=>P('¿Cómo es tu cuerpo?','Elige el que más se parezca',cuerpos()),
 ()=>P('¿Qué experiencia tienes?','Sé sincero, ajustamos las series',tarjetas('nivel',['Principiante','Intermedio','Avanzado'],false,{Principiante:'Empiezo o vuelvo tras un parón',Intermedio:'Entreno con regularidad',Avanzado:'Llevo años entrenando'})),
 ()=>P('¿Alguna lesión o molestia?','Si no tienes, pulsa Continuar',tarjetas('lesiones',['Espalda','Hombro','Rodilla','Muñeca','Pierna','Tobillo'],true)),
 ()=>P('¿Cuántos días por semana?','Gira la rueda',candado('dias',1,7,'días')),
 ()=>P('¿Cuánto tiempo sueles tener?','Cada día podrás cambiarlo',candado('min',10,120,'min')),
 ()=>P('¿Qué material tienes?','Ajusta tus discos',material()),
 ()=>P('¿Algo que no comas?','Lo quitamos de las recetas',evita())
];
const evita=()=>varios('evita',['fruta','lácteos','huevo','pescado','carne','pollo','legumbres','frutos secos','verdura','pasta','arroz','patata']);

/* rutina ajustada al tiempo */
function rutina(min){
 const n=S.historial.length;
 const vale=EJ.filter(e=>(e.m==='nada'||S.material.includes(e.m))&&!e.les.some(l=>S.lesiones.includes(l)));
 const zonas=['piernas','pecho','espalda','hombros','abdomen','brazos'];
 const circuito=min<=30;
 const series=circuito?(min<=12?2:3):(S.nivel==='Principiante'?3:4);
 const cardio=S.metas.includes('Perder grasa')||S.metas.includes('Mejorar condición física');
 const reserva=cardio&&min>=20?Math.round(min*.15):0;
 const porEj=series*(circuito?1.1:2.5);
 const cuantos=Math.max(2,Math.min(8,Math.floor((min-3-reserva)/porEj)));
 const lista=[];
 for(let v=0;v<3&&lista.length<cuantos;v++)for(const z of zonas){const c=vale.filter(e=>e.z===z&&!lista.includes(e));if(c.length&&lista.length<cuantos)lista.push(c[n%c.length])}
 const reps=S.metas.includes('Ganar fuerza')&&!circuito?'6-8':circuito?'12-15':'8-12';
 const car=vale.find(e=>e.z==='cardio');
 return{circuito,series,reps,lista,cardio:reserva&&car?{e:car,min:reserva}:null}
}
const ultimo=n=>{for(let i=S.historial.length-1;i>=0;i--){const x=S.historial[i].ej.find(e=>e.n===n);if(x&&x.kg)return x.kg}return''};
function hoyV(){
 const t=tiempo||S.min,r=rutina(t),semana=S.historial.filter(h=>Date.now()-new Date(h.f)<6048e5).length;
 return `<h1>Hola, ${esc(S.nombre||'atleta')}</h1><small>${semana} de ${S.dias} entrenos en los últimos 7 días</small>
 <h2>¿Cuánto tiempo tienes hoy?</h2>${[10,15,20,30,45,60,75,90].map(m=>`<button class="${t===m?'on':''}" onclick="tiempo=${m};render()">${m} min</button>`).join('')}
 <input type="number" min="8" max="150" placeholder="Otros minutos" onchange="tiempo=Math.max(8,Math.min(150,+this.value||S.min));render()">
 <div class="c">3 min de calentamiento. ${r.circuito?`<b>Circuito:</b> un ejercicio tras otro, ${r.series} vueltas, 60 s entre vueltas.`:`<b>Series normales:</b> 90 s de descanso.`}</div>
 ${r.lista.map((e,i)=>`<div class="c"><b>${e.n}</b><br>${r.series} × ${r.reps}<br><small>${e.t}</small>${e.m==='mancuernas'?`<select id="k${i}"><option value="">Peso usado (kg)</option>${[...new Set([...pesos(2),...pesos(1)])].sort((a,b)=>a-b).map(p=>`<option ${p===ultimo(e.n)?'selected':''}>${p}</option>`).join('')}</select>`:''}</div>`).join('')}
 ${r.cardio?`<div class="c"><b>${r.cardio.e.n}</b><br>${r.cardio.min} min a intervalos (30 s activo, 30 s suave)</div>`:''}
 <p class="s">Si algo duele, para ese ejercicio.</p>
 <div class="f"><button onclick="descanso(60)">Descanso 60 s</button><button onclick="descanso(90)">90 s</button></div><h2 id="t"></h2>
 <button class="p" onclick="termina()">Terminar entrenamiento</button>`}
function descanso(s){clearInterval(reloj);const fin=Date.now()+s*1000;const f=()=>{resta=Math.max(0,Math.ceil((fin-Date.now())/1000));if($('#t'))$('#t').textContent=resta?resta+' s':'¡Vamos!';if(!resta){clearInterval(reloj);navigator.vibrate&&navigator.vibrate(400)}};f();reloj=setInterval(f,250)}
function termina(){const t=tiempo||S.min,r=rutina(t);S.historial.push({f:new Date().toISOString(),min:t,ej:r.lista.map((e,i)=>({n:e.n,kg:+($('#k'+i)?.value||0)}))});tiempo=null;vista='progreso';guarda();render()}

/* nutrición */
function metas(){
 const tmb=10*S.peso+6.25*S.altura-5*S.edad+(S.sexo==='Masculino'?5:-161);
 const gasto=tmb*(1.3+.05*Math.min(S.dias,6));
 const g=S.metas.includes('Ganar músculo'),p=S.metas.includes('Perder grasa');
 const k=Math.max(tmb,gasto*(g&&p?.9:p?.82:g?1.08:1));
 const pr=Math.round(1.8*Math.min(S.peso,S.objetivo||S.peso)),gr=Math.round(k*.28/9);
 return{k:Math.round(k),p:pr,gr,h:Math.max(0,Math.round((k-pr*4-gr*9)/4))}}
const suma=()=>S.desayuno.reduce((a,x)=>{for(const c of ['k','p','h','gr'])a[c]+=x[c]*x.g/100;return a},{k:0,p:0,h:0,gr:0});
const fila=m=>`${Math.round(m.k)} kcal · P ${Math.round(m.p)} g · H ${Math.round(m.h)} g · G ${Math.round(m.gr)} g`;
function comida(){
 if(S.edad<18)return'<h1>Comida</h1><div class="c">Las cifras de dieta son solo para adultos. Consulta con un médico o dietista.</div>';
 const m=metas(),ay=S.ayunos.includes(hoy()),d=suma(),q={};for(const c in m)q[c]=Math.max(0,m[c]-(ay?0:d[c]));
 const n=ay?2:3;for(const c in q)q[c]/=n;
 return `<h1>Comida</h1><div class="c"><b>Objetivo diario</b><br>${fila(m)}<br><small>Estimación orientativa, no sustituye a un dietista.</small></div>
 <button class="p" onclick="marca('ayunos',hoy())">${ay?'Quitar ayuno de hoy':'Hoy ayuno (sin desayuno)'}</button>
 <div class="c">${ay?'Hoy haces 2 comidas':'Además del desayuno, 3 comidas'} de unos:<br><b>${fila(q)}</b></div>
 <h2>Mi desayuno</h2><div class="c">${fila(d)}<br><small>Gramos o ml aproximados. Corrige los valores por 100 con tu etiqueta.</small></div>
 ${S.desayuno.map((x,i)=>`<details class="c"><summary>${esc(x.n)} · ${x.g} g</summary>${[['n','Nombre'],['g','Cantidad (g/ml)'],['k','kcal por 100'],['p','Proteína por 100'],['h','Hidratos por 100'],['gr','Grasa por 100']].map(([c,l])=>`<small>${l}</small><input value="${esc(x[c])}" ${c==='n'?'':'type="number" step="any"'} onchange="al(${i},'${c}',this.value)">`).join('')}<button onclick="S.desayuno.splice(${i},1);guarda();render()">Borrar</button></details>`).join('')}
 <button onclick="S.desayuno.push({n:'Nuevo alimento',g:100,k:0,p:0,h:0,gr:0});guarda();render()">+ Alimento</button>
 <h2>Fotos de etiquetas</h2><input type="file" accept="image/*" onchange="foto(this.files[0])">
 ${S.fotos.map((f,i)=>`<div class="c"><img src="${f}" alt="Etiqueta"><button onclick="S.fotos.splice(${i},1);guarda();render()">Borrar</button></div>`).join('')}
 <h2>Recetas para ti</h2>${RECETAS.filter(r=>!r[1].some(i=>S.evita.includes(i))).map(r=>`<div class="c"><b>${r[0]}</b><br><small>${r[1].join(', ')}. ${r[2]}</small></div>`).join('')||'<p>Ninguna receta encaja todavía.</p>'}
 <h2>No quiero comer</h2>${evita()}`}
function al(i,c,v){S.desayuno=S.desayuno.map((x,j)=>j===i?{...x,[c]:c==='n'?v:+v||0}:x);guarda();render()}
function foto(f){if(!f)return;const im=new Image();im.onload=()=>{const e=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*e;c.height=im.height*e;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.fotos=[...S.fotos,c.toDataURL('image/jpeg',.7)];guarda();render()};im.src=URL.createObjectURL(f)}

function progreso(){return `<h1>Progreso</h1><small>Peso de hoy (kg)</small><input type="number" step="any" onchange="apunta(+this.value)">
 ${S.pesos.slice(-10).reverse().map(p=>`<div class="c">${p.f}: ${p.kg} kg</div>`).join('')}<h2>Entrenamientos</h2>
 ${S.historial.slice().reverse().map(h=>`<div class="c"><b>${new Date(h.f).toLocaleDateString('es')} · ${h.min} min</b><br><small>${h.ej.map(e=>e.n+(e.kg?` (${e.kg} kg)`:'')).join(', ')}</small></div>`).join('')||'<p>Aún no hay ninguno.</p>'}`}
function apunta(k){if(k>0){S.pesos=[...S.pesos.filter(p=>p.f!==hoy()),{f:hoy(),kg:k}];S.peso=k;guarda();render()}}
function ajustes(){return `<h1>Ajustes</h1><button class="p" onclick="S.ok=false;paso=1;visto=-1;render()">Editar mis datos y objetivos</button><h2>Colores</h2><div class="c">${Object.keys(S.colores).map(k=>`<small>${k}</small><input type="color" value="${S.colores[k]}" onchange="S.colores={...S.colores,${k}:this.value};guarda();pinta()">`).join('')}<button onclick="S.colores={...BASE.colores};guarda();pinta();render()">Restaurar</button></div><h2>Material</h2>${material()}`}
let dir='der',visto=-1;
function mueve(n){if(n>0&&PASOS_REQ[paso]&&!PASOS_REQ[paso]())return aviso();dir=n>0?'der':'izq';if(paso+n>=PASOS.length){S.ok=true;vista='hoy';visto=-1;guarda()}else paso=Math.max(0,paso+n);render();scrollTo(0,0)}
const PASOS_REQ={7:()=>S.metas.length};
const aviso=()=>alert('Elige al menos un objetivo.');
window.atras=()=>{if(!S.ok&&paso){mueve(-1);return true}if(S.ok&&vista!=='hoy'){vista='hoy';render();return true}return false};
function render(){
 if(!S.ok){const nuevo=visto!==paso;visto=paso;$('#n').innerHTML='';
  $('#m').innerHTML=`<header>${paso?'<button class="atr" onclick="mueve(-1)" aria-label="Atrás">‹</button>':''}<div class="barra"><div style="width:${paso/(PASOS.length-1)*100}%"></div></div></header><section class="${nuevo?dir:''}">${PASOS[paso]()}</section><footer><button class="p" onclick="mueve(1)">${paso===PASOS.length-1?'Crear mi plan 🚀':paso?'Continuar':'Empezar'}</button></footer>`;
  activaRuedas();return}
 $('#m').innerHTML=`<section class="${visto!==vista?'der':''}">${{hoy:hoyV,comida,progreso,ajustes}[vista]()}</section>`;visto=vista;
 $('#n').innerHTML=[['hoy','🏋️','Entreno'],['comida','🥗','Comida'],['progreso','📈','Progreso'],['ajustes','⚙️','Ajustes']].map(([v,i,t])=>`<button class="${vista===v?'on':''}" onclick="vista='${v}';render();scrollTo(0,0)"><i>${i}</i>${t}</button>`).join('')}
pinta();render();
