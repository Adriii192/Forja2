const BASE={ok:false,nombre:'',sexo:'Masculino',edad:30,altura:170,peso:70,objetivo:70,cuerpo:[],metas:[],nivel:'Principiante',lesiones:[],dias:3,min:45,
 material:['mancuernas','comba','goma'],barra:2,discos:[{kg:1.25,n:4},{kg:2.5,n:0}],gomas:'Una dura y una de tela (suave)',otro:'',
 evita:[],desayuno:[],propio:null,cambio:{},productos:[],misEj:[],autoDes:true,fijo:{},comprado:[],huecos:[],elegida:{},sust:{},comido:{},inten:{},fotos:[],ayunos:[],historial:[],pesos:[],colores:{fondo:'#141414',tarjeta:'#242426',acento:'#ccff44',texto:'#ffffff'}};
let S=BASE;try{S={...BASE,...JSON.parse(localStorage.forja2||'{}')}}catch(e){}
if(S.propio===null&&S.desayuno[0]?.n==='Queso fresco batido 0%')S.propio=false;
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
const MAT=['mancuernas','comba','goma','banco','dominadas','kettlebell','rueda','bici'];
const NMAT={mancuernas:'Mancuernas',comba:'Comba',goma:'Gomas',banco:'Banco',dominadas:'Barra de dominadas',kettlebell:'Pesa rusa',rueda:'Rueda abdominal',bici:'Bici estática'};
const material=()=>`<div class="c">${[...MAT,...new Set(S.misEj.map(e=>e.m).filter(m=>m!=='nada'&&!MAT.includes(m)))].map(m=>`<button class="${S.material.includes(m)?'on':''}" data-m="${esc(m)}" onclick="marca('material',this.dataset.m)">${esc(NMAT[m]||m)}</button>`).join('')}
 <p class="s">El banco se usa junto con las mancuernas.</p>
 ${campo('Peso de cada barra sin discos (kg)','barra')}
 <small>Discos en total (entre las dos mancuernas)</small>
 ${S.discos.map((d,i)=>`<div class="f"><input type="number" step="any" value="${d.kg}" onchange="disco(${i},'kg',this.value)" aria-label="kg"><input type="number" value="${d.n}" onchange="disco(${i},'n',this.value)" aria-label="unidades"></div>`).join('')}
 <small>Izquierda: kg del disco. Derecha: cuántos tienes.</small><br><button onclick="S.discos.push({kg:5,n:0});guarda();render()">+ Otro disco</button>
 <p class="s">Con dos mancuernas: ${pesos(2).join(', ')} kg cada una<br>Con una sola: ${pesos(1).join(', ')} kg</p>
 ${campo('Tus gomas','gomas','text')}</div>
 <details class="c"><summary>+ Añadir otro material y su ejercicio</summary><input id="xm" placeholder="Material (ej. disco deslizante)"><input id="xn" placeholder="Nombre del ejercicio"><select id="xz">${['pecho','espalda','piernas','hombros','brazos','abdomen','cardio'].map(z=>`<option>${z}</option>`).join('')}</select><input id="xt" placeholder="Cómo se hace (opcional)"><button onclick="nuevoEj()">Añadir a mis rutinas</button></details>
 ${S.misEj.map((e,i)=>`<div class="c">${esc(e.n)} <small>(${esc(e.m)}, ${e.z})</small><br><button onclick="S.misEj=S.misEj.filter((_,j)=>j!==${i});guarda();render()">Borrar</button></div>`).join('')}`;
const limpio=t=>t.replace(/[<>"'&\\`]/g,'').trim();
function nuevoEj(){const v=i=>limpio($('#'+i).value),n=v('xn'),m=v('xm')||'nada';if(!n)return alert('Pon el nombre del ejercicio.');if(todosEj().some(e=>e.n===n))return alert('Ya existe un ejercicio con ese nombre.');
 S.misEj=[...S.misEj,{n,m,z:$('#xz').value,les:[],t:v('xt')}];if(m!=='nada'&&!S.material.includes(m))S.material=[...S.material,m];guarda();render()}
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

/* rutina ajustada al tiempo y la intensidad */
const INTEN={Suave:{ic:'🌤️',d:'Moverte un poco',extra:-1,desc:60},Normal:{ic:'💪',d:'Tu plan habitual',extra:0,desc:90},Intenso:{ic:'🔥',d:'A darlo todo',extra:1,desc:75}};
const inten=()=>S.inten[hoy()]||'Normal';
let cambios={},apuntes={};
const todosEj=()=>[...EJ,...S.misEj];
const disponibles=()=>todosEj().filter(e=>(e.m==='nada'||S.material.includes(e.m))&&(e.m!=='banco'||S.material.includes('mancuernas'))&&!e.les.some(l=>S.lesiones.includes(l)));
function rutina(min){
 const n=S.historial.length,I=inten(),vale=disponibles(),zonas=['piernas','pecho','espalda','hombros','abdomen','brazos'];
 const circuito=min<=30||I==='Suave';
 const base=circuito?(min<=12?2:3):(S.nivel==='Principiante'?3:4);
 const series=Math.max(2,Math.min(5,base+INTEN[I].extra));
 const cardio=I==='Suave'||S.metas.includes('Perder grasa')||S.metas.includes('Mejorar condición física');
 const reserva=cardio&&min>=20?Math.round(min*(I==='Suave'?.25:.15)):0;
 const cuantos=Math.max(2,Math.min(I==='Suave'?5:8,Math.floor((min-3-reserva)/(series*(circuito?1.1:2.5)))));
 const lista=[];
 for(let v=0;v<3&&lista.length<cuantos;v++)for(const z of zonas){const c=vale.filter(e=>e.z===z&&!lista.includes(e));if(c.length&&lista.length<cuantos)lista.push(c[n%c.length])}
 lista.forEach((e,i)=>{const x=vale.find(v=>v.n===cambios[i]);if(x&&!lista.includes(x))lista[i]=x});
 const reps=I==='Suave'?'10-12':S.metas.includes('Ganar fuerza')&&!circuito?'6-8':circuito?'12-15':'8-12';
 const car=vale.find(e=>e.z==='cardio');
 return{circuito,series,reps,lista,desc:INTEN[I].desc,cardio:reserva&&car?{e:car,min:reserva}:null}
}
function cambiaEj(i,n){cambios[i]=n;for(const k in hechas)if(k.startsWith(i+'-'))delete hechas[k];render()}
function ponInten(v){S.inten={...S.inten,[hoy()]:v};hechas={};guarda();render()}
const anterior=n=>{for(let i=S.historial.length-1;i>=0;i--){const x=S.historial[i].ej.find(e=>e.n===n);if(x&&x.reps?.some(v=>v))return x}};
function reto(e,rango){const a=anterior(e.n);if(!a)return'Primera vez: apunta tus repeticiones y la próxima las superas.';
 const hechasR=a.reps.filter(v=>v),top=+rango.split('-')[1],txt=`Última vez: ${hechasR.join(' / ')} reps${a.kg?' con '+a.kg+' kg':''}.`;
 if(inten()==='Suave')return txt+' Hoy sin buscar marca.';
 if(hechasR.every(v=>v>=top)){const s=e.m==='mancuernas'&&a.kg>0&&[...new Set([...pesos(2),...pesos(1)])].sort((x,y)=>x-y).find(p=>p>a.kg);return txt+(s?` 🎯 Prueba ${s} kg si controlas la técnica.`:' 🎯 Haz el movimiento más lento o añade una repetición.')}
 return txt+' 🎯 Suma 1 repetición en alguna serie.'}
function anota(n,j,v){(apuntes[n]=apuntes[n]||{r:[]}).r[j]=+v||0}
function anotaKg(n,v){(apuntes[n]=apuntes[n]||{r:[]}).kg=+v||0}
const ultimo=n=>{for(let i=S.historial.length-1;i>=0;i--){const x=S.historial[i].ej.find(e=>e.n===n);if(x&&x.kg)return x.kg}return''};
const ZONA={piernas:['🦵','#ffa24c'],pecho:['🛡️','#ff5d8f'],espalda:['🦅','#4fd1ff'],hombros:['🗿','#b48cff'],brazos:['💪','#ccff44'],abdomen:['🔥','#ffd43b'],cardio:['⚡','#37e6a0']};
const FRASES=['Hoy sumas, aunque sean 10 minutos.','La constancia gana a la perfección.','Tu yo de mañana te lo va a agradecer.','Una serie más cerca de tu meta.','Empieza suave y termina orgulloso.','No hace falta ganas, hace falta empezar.'];
let hechas={},total=0;
function racha(){const sem=i=>S.historial.some(h=>{const e=(Date.now()-new Date(h.f))/6048e5;return e>=i&&e<i+1});let i=sem(0)?0:1,n=0;while(sem(i)){n++;i++}return n}
function pone(t){tiempo=t;hechas={};cambios={};render()}
function serie(b,id,desc){hechas[id]=!hechas[id];b.classList.toggle('on',hechas[id]);b.closest('.ej').classList.toggle('fin',[...b.parentNode.children].every(x=>x.classList.contains('on')));avance();if(hechas[id]){navigator.vibrate&&navigator.vibrate(30);descanso(desc)}}
function avance(){const n=Object.values(hechas).filter(Boolean).length,p=total?Math.round(n/total*100):0;$('#av').style.width=p+'%';$('#avt').textContent=p===100?'¡Completado! 🎉':p>=50?`${p}% · ¡ya queda menos!`:`${p}% completado`}
function hoyV(){
 const t=tiempo||S.min,r=rutina(t),semana=S.historial.filter(h=>Date.now()-new Date(h.f)<6048e5).length,pc=Math.min(100,semana/S.dias*100);
 const lista=r.cardio?[...r.lista,r.cardio.e]:r.lista;total=r.lista.length*r.series+(r.cardio?1:0);
 return `<div class="heroe"><div><small>Hola, ${esc(S.nombre||'atleta')} 👋</small><h1>${FRASES[(new Date().getDate()+S.historial.length)%FRASES.length]}</h1><span class="chip">🔥 ${racha()} semanas seguidas</span><span class="chip">🏅 ${S.historial.length} entrenos</span></div><div class="aro" style="--p:${pc}"><b>${semana}/${S.dias}</b><small>semana</small></div></div>
 <h2>🎚️ ¿Cómo quieres entrenar hoy?</h2><div class="tira tres">${Object.entries(INTEN).map(([n,x])=>`<button class="${inten()===n?'on':''}" onclick="ponInten('${n}')"><b>${x.ic}</b>${n}<small>${x.d}</small></button>`).join('')}</div>
 <h2>⏱️ ¿Cuánto tiempo tienes?</h2><div class="tira">${[10,15,20,30,45,60,75,90].map(m=>`<button class="${t===m?'on':''}" onclick="pone(${m})"><b>${m}</b><small>min</small></button>`).join('')}</div>
 <input type="number" min="8" max="150" placeholder="Otros minutos" onchange="pone(Math.max(8,Math.min(150,+this.value||S.min)))">
 <div class="modo"><i>${r.circuito?'🌀':'🏋️'}</i><div><b>${r.circuito?'Circuito exprés':'Sesión completa'}</b><small>3 min de calentamiento · ${r.circuito?`${r.series} vueltas`:`${r.series} series por ejercicio`}</small></div></div>
 <div class="barra"><div id="av" style="width:0"></div></div><small id="avt">Toca cada serie al terminarla</small>
 ${lista.map((e,i)=>{const car=r.cardio&&i===r.lista.length,z=ZONA[e.z];return `<div class="ej" style="--z:${z[1]};animation-delay:${i*70}ms"><div class="cab"><i>${z[0]}</i><div><b>${e.n}</b><small>${e.z} · ${car?r.cardio.min+' min, 30 s fuerte y 30 s suave':r.series+' × '+r.reps}</small></div></div>${e.img!==undefined?`<div class="fotos">${["Inicio","Final"].map((n,k)=>`<figure><img src="img/${e.img}_${k}.jpg" alt="${n}: ${e.n}" loading="lazy"><figcaption>${n}</figcaption></figure>`).join("")}</div>`:""}<p class="s">${e.t}${NOTA[e.n]?" "+NOTA[e.n]:""}</p>
 <div class="series">${Array.from({length:car?1:r.series},(_,j)=>`<button class="${hechas[i+'-'+j]?'on':''}" onclick="serie(this,'${i}-${j}',${r.circuito?(i===r.lista.length-1?60:20):r.desc})">${car?'✓':j+1}</button>`).join('')}</div>
 ${car?'':`<small>Repeticiones hechas en cada serie</small><div class="f">${Array.from({length:r.series},(_,j)=>`<input type="number" inputmode="numeric" placeholder="S${j+1}" aria-label="Repeticiones serie ${j+1}" value="${apuntes[e.n]?.r[j]||''}" oninput="anota('${e.n}',${j},this.value)">`).join('')}</div>
 ${['mancuernas','banco'].includes(e.m)?`<select onchange="anotaKg('${e.n}',this.value)"><option value="">Peso usado (kg)</option>${[...new Set([...pesos(2),...pesos(1)])].sort((a,b)=>a-b).map(p=>`<option ${p===(apuntes[e.n]?.kg??ultimo(e.n))?'selected':''}>${p}</option>`).join('')}</select>`:''}
 <p class="s">${reto(e,r.reps)}</p>
 <select onchange="cambiaEj(${i},this.value)" aria-label="Cambiar ejercicio"><option value="">🔄 Cambiar este ejercicio…</option>${disponibles().filter(x=>x.z!=='cardio'&&!r.lista.includes(x)).sort((x,y)=>(y.z===e.z)-(x.z===e.z)).map(x=>`<option value="${x.n}">${x.n} (${x.z})</option>`).join('')}</select>`}</div>`}).join('')}
 <p class="s">Si algo duele, para ese ejercicio.</p><div id="t" onclick="clearInterval(reloj);this.textContent=''"></div>
 <button class="p" onclick="termina()">Terminar entrenamiento 🏁</button>`}
function fiesta(){for(let i=0;i<60;i++){const e=document.createElement('span');e.className='confeti';e.textContent=['🎉','💪','⭐','🔥'][i%4];e.style.left=Math.random()*95+'%';e.style.animationDelay=Math.random()*.7+'s';document.body.append(e);setTimeout(()=>e.remove(),3200)}}
function descanso(s){clearInterval(reloj);const fin=Date.now()+s*1000;const f=()=>{resta=Math.max(0,Math.ceil((fin-Date.now())/1000));if($('#t'))$('#t').textContent=resta?'😮‍💨 Descanso '+resta+' s':'¡Vamos! 💥';if(!resta){clearInterval(reloj);navigator.vibrate&&navigator.vibrate(400)}};f();reloj=setInterval(f,250)}
function termina(){const t=tiempo||S.min,r=rutina(t);S.historial=[...S.historial,{f:new Date().toISOString(),min:t,inten:inten(),ej:r.lista.map(e=>{const x=apuntes[e.n]||{r:[]};return{n:e.n,kg:x.kg??(e.m==='mancuernas'?+ultimo(e.n)||0:0),reps:Array.from(x.r,v=>v||0)}})}];tiempo=null;hechas={};cambios={};apuntes={};clearInterval(reloj);vista='progreso';guarda();render();scrollTo(0,0);fiesta()}

/* nutrición */
function metas(){
 const tmb=10*S.peso+6.25*S.altura-5*S.edad+(S.sexo==='Masculino'?5:-161);
 const gasto=tmb*(1.3+.05*Math.min(S.dias,6));
 const g=S.metas.includes('Ganar músculo'),p=S.metas.includes('Perder grasa');
 const k=Math.max(tmb,gasto*(g&&p?.9:p?.82:g?1.08:1));
 const pr=Math.round(1.8*Math.min(S.peso,S.objetivo||S.peso)),gr=Math.round(k*.28/9);
 return{k:Math.round(k),p:pr,gr,h:Math.max(0,Math.round((k-pr*4-gr*9)/4))}}
const CERO=()=>({k:0,p:0,h:0,gr:0});
const mas=(a,x,g)=>{a.k+=x[0]*g/100;a.p+=x[1]*g/100;a.h+=x[2]*g/100;a.gr+=x[3]*g/100;return a};
const suma=()=>desayunoCalc().reduce((a,x)=>mas(a,[x.k,x.p,x.h,x.gr],x.g),CERO());
const fila=m=>`${Math.round(m.k)} kcal · P ${Math.round(m.p)} · H ${Math.round(m.h)} · G ${Math.round(m.gr)}`;
const apta=r=>!r.i.some(([a])=>AL[a][5].some(c=>S.evita.includes(c)));
/* productos propios: entran como un alimento más */
const dominante=x=>{const a=x.p*4,b=x.h*4,c=x.gr*9;return a>=b&&a>=c?'p':b>=c?'h':'g'};
function cargaProductos(){for(const x of S.productos){AL[x.id]=[esc(x.n),x.k,x.p,x.h,x.gr,[]];const r=dominante(x);if(!GRUPO[r].includes(x.id))GRUPO[r].push(x.id)}}
function nuevoProducto(){const v=i=>$('#'+i).value,n=limpio(v('pn')),x={id:'u'+Date.now(),n,k:+v('pk'),p:+v('pp'),h:+v('ph'),gr:+v('pg')};
 if(!n||!(x.k>0))return alert('Pon el nombre y las kcal por 100 g.');if([x.k,x.p,x.h,x.gr].some(y=>y<0)||x.k>900||x.p+x.h+x.gr>101)return alert('Revisa los valores: son por 100 g.');
 S.productos=[...S.productos,x];if($('#pd').checked)S.desayuno=[...S.desayuno,{n,g:100,k:x.k,p:x.p,h:x.h,gr:x.gr}],S.propio=true;cargaProductos();guarda();render()}
function borraProducto(id){S.productos=S.productos.filter(x=>x.id!==id);for(const r in GRUPO)GRUPO[r]=GRUPO[r].filter(a=>a!==id);
 for(const o of [S.sust])for(const k in o)for(const j in o[k])if(o[k][j]===id)delete o[k][j];delete AL[id];guarda();render()}
/* código de barras (Open Food Facts) */
function escanea(){window.Android?Android.escanear():alert('El escáner solo funciona en la app. Escribe el número.')}
async function codigoLeido(c){c=String(c).replace(/\D/g,'');if(c.length<6)return alert('Escribe el número completo del código.');
 abierta.prod=true;if(vista!=='comida'){vista='comida';render()}
 try{const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${c}.json?fields=product_name,product_name_es,brands,nutriments`);
  if(!r.ok&&r.status!==404)throw 0;const d=await r.json(),p=d.product,n=p?.nutriments;
  if(!n)return alert('Ese producto no está en la base de datos. Copia los valores de la etiqueta.');
  const num=k=>n[k]===undefined||n[k]===''?'':Math.round(+n[k]*10)/10;
  $('#pn').value=limpio(((p.product_name_es||p.product_name||'Producto')+' '+(p.brands||'').split(',')[0]).slice(0,60));
  const v={pk:num('energy-kcal_100g'),pp:num('proteins_100g'),ph:num('carbohydrates_100g'),pg:num('fat_100g')};for(const k in v)$('#'+k).value=v[k];
  $('#pn').scrollIntoView({block:'center'});
  alert(Object.values(v).includes('')?'Faltan datos: complétalos con la etiqueta y guarda.':'Encontrado. Compara con la etiqueta y pulsa «Guardar producto».')
 }catch(e){alert('No he podido consultar. Revisa tu conexión.')}}
/* copia de seguridad */
function exporta(){const d=JSON.stringify({app:'forja2',datos:S}),n=`forja2-copia-${hoy()}.json`;if(window.Android)return Android.exportar(d,n);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([d],{type:'application/json'}));a.download=n;a.click()}
function depura(v){if(typeof v==='string')return /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v)?v:v.replace(/[<>"'`\\]/g,'');if(Array.isArray(v))return v.map(depura);if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[depura(k),depura(x)]));return v}
async function importa(f){if(!f)return;try{const x=JSON.parse(await f.text());if(x.app!=='forja2'||!Array.isArray(x.datos?.historial))throw 0;
 if(!confirm('Se sustituirán los datos de este móvil por los de la copia. ¿Seguir?'))return;
 localStorage.forja2=JSON.stringify({...BASE,...depura(x.datos)});location.reload()}catch(e){alert('Ese archivo no es una copia válida de Forja2.')}}
/* aviso de versión nueva */
let nueva=0;
async function buscaVersion(manual){if(!window.Android)return;try{const r=await fetch('https://api.github.com/repos/Adriii192/Forja2/releases/latest');if(!r.ok)throw 0;
 const v=+String((await r.json()).tag_name).replace(/\D/g,'');if(v>Android.version()){nueva=v;if(S.ok)render()}else if(manual)alert('Ya tienes la última versión.')}catch(e){if(manual)alert('No he podido comprobarlo. Revisa tu conexión.')}}
const avisoVersion=()=>nueva?`<div class="c">🎁 <b>Hay una versión nueva (v0.1.${nueva})</b><br><small>Descarga Forja2.apk e instálalo encima.</small><button class="p" onclick="Android.descargas()">Descargar</button></div>`:'';
const misProductos=()=>`<h2>🏷️ Mis productos</h2><p class="s">Copia los valores por 100 g de la etiqueta. La app calculará cuántos gramos comer: sale al pulsar «cambiar» en un ingrediente.</p>
 <details class="c" ${abierta.prod?'open':''} ontoggle="abierta.prod=this.open"><summary>+ Nuevo producto</summary><button onclick="escanea()">📷 Escanear código</button><div class="f"><input id="pc" inputmode="numeric" placeholder="o escribe el número"><button onclick="codigoLeido($('#pc').value)">Buscar</button></div><p class="s">Datos de Open Food Facts (licencia ODbL), aportados por voluntarios. Necesita internet.</p><input id="pn" placeholder="Nombre"><div class="f"><input id="pk" type="number" placeholder="kcal"><input id="pp" type="number" placeholder="Prot."><input id="ph" type="number" placeholder="Hidr."><input id="pg" type="number" placeholder="Grasa"></div><label><input id="pd" type="checkbox" style="width:auto"> Va en mi desayuno</label><br><button onclick="nuevoProducto()">Guardar producto</button></details>
 ${S.productos.map(x=>`<div class="c">${esc(x.n)}<br><small>${fila(x)} por 100 g</small><br><button onclick="borraProducto('${x.id}')">Borrar</button></div>`).join('')}`;
/* gramos de tu desayuno: ajusta los alimentos principales; condimentos y los marcados quedan fijos */
function desayunoCalc(){if(!S.autoDes)return S.desayuno;const o=metas(),obj={k:o.k*.25,p:o.p*.25,h:o.h*.25,gr:o.gr*.25};
 const ings=S.desayuno.map((x,i)=>{const id='_d'+i;AL[id]=[x.n,x.k,x.p,x.h,x.gr,[]];const quieto=x.fijo||x.k*x.g/100<20;return[id,x.g,quieto?'x':dominante(x),quieto?'x':undefined]});
 const r=ajusta(ings,obj);return S.desayuno.map((x,i)=>({...x,g:r.ing[i][1]}))}
/* ajusta los gramos de proteína, hidratos y grasa para acercarse al objetivo de la comida */
function ajusta(ings,obj){const f={p:1,h:1,g:1},lim={p:[.5,2.2],h:[.3,2.8],g:[0,2.5]},clave={p:'p',h:'h',g:'gr'},col={p:1,h:2,g:3};
 for(let n=0;n<40;n++)for(const q of ['p','h','g']){let resto=0,prop=0;for(const [a,g,t] of ings){const v=AL[a][col[q]+1]*g/100;if(t===q)prop+=v;else resto+=v*(f[t]??1)}if(prop)f[q]=Math.max(lim[q][0],Math.min(lim[q][1],(obj[clave[q]]-resto)/prop))}
 const ing=ings.map(([a,g,t,fijo])=>[a,fijo?g:Math.round(g*(f[t]??1)/5)*5,fijo||t,!!fijo]);
 return{ing,m:ing.reduce((m,[a,g])=>mas(m,AL[a].slice(1,5),g),CERO())}}
/* gramos puestos a mano: no se reajustan */
const fijados=(ings,k)=>ings.map(([a,g,t],j)=>{const v=S.fijo[k]?.[j];return v===undefined?ings[j]:[a,v,'x',ings[j][3]||t]});
function fija(k,j,v){const o={...S.fijo[k]};if(v===''||+v<0)delete o[j];else o[j]=+v;S.fijo={...S.fijo,[k]:o};guarda();setTimeout(render)}
const GRUPO={p:['pollo','pavo','ternera','salmon','merluza','atun','huevo','claras','tofu','yogur','queso','leche','bebida'],h:['arroz','pasta','patata','boniato','pan','avena','tortitas','maiz','lentejas','garbanzos','platano','fresas','manzana'],g:['aceite','nueces','aguacate','chocolate','huevo'],v:['verdura','cebolla','tomate','espinacas','queso','yogur']};
const permitido=a=>!AL[a][5].some(c=>S.evita.includes(c));
/* aplica los cambios de ingrediente, convirtiendo la cantidad base */
function ingredientes(r,k){const s=S.sust[k+r.n]||{};return r.i.map(([a,g,t],j)=>{const n=s[j];if(!n)return[a,g,t];const c={p:2,h:3,g:4}[t];return[n,c&&AL[n][c]?g*AL[a][c]/AL[n][c]:g,t]})}
function sustituye(k,j,v){if(S.fijo[k])delete S.fijo[k][j];S.sust={...S.sust,[k]:{...S.sust[k],[j]:v}};guarda();render()}
let dia=0,abierta={},dias=3;
const fecha=d=>{const x=new Date();x.setDate(x.getDate()+d);return x.toLocaleDateString('sv')};
const HUECOS=[['d','Desayuno',.25],['x','Media mañana',.1],['a','Comida',.35],['m','Merienda',.1],['c','Cena',.3]];
const NOM={d:'Desayuno',x:'Media mañana',a:'Comida',m:'Merienda',c:'Cena',e:'Picoteo / extra'};
const sirve=(r,t)=>t==='x'?r.t==='m':r.t===t||((t==='a'||t==='c')&&r.t==='b');
function plan(d){
 const f=fecha(d),ay=S.ayunos.includes(f),obj=metas(),com=S.comido[f]||[];
 if((S.inten[f])==='Intenso'){obj.k+=150;obj.h+=38}
 const ya=new Set(com.map(x=>x.t)),propio=S.desayuno.length&&S.propio!==false;
 const activos=HUECOS.filter(([t])=>(!('xm'.includes(t))||S.huecos.includes(t))&&!(ay&&t==='d'));
 const resto={...obj},quita=x=>{for(const c in resto)resto[c]-=x[c]};
 com.forEach(x=>quita(mas(CERO(),[x.k,x.p,x.h,x.gr],x.g)));
 if(propio&&!ay&&!ya.has('d'))quita(suma());
 const n=Math.floor(new Date(f+'T12:00')/864e5);
 const comidas=activos.filter(([t])=>!ya.has(t)&&!(t==='d'&&propio)).map(([t,nombre,peso],i)=>{const todas=RECETAS.filter(r=>sirve(r,t)&&apta(r));if(!todas.length)return{t,nombre,peso};
  const g=n+i+(S.cambio[f+t]||0),ops=[0,1,2].map(j=>todas[(g+j)%todas.length]).filter((r,j,l)=>l.indexOf(r)===j);
  const r=RECETAS.find(r=>r.n===S.elegida[f+t]&&sirve(r,t))||ops[0];return{t,nombre,peso,ops,r}});
 /* primero las comidas que has modificado; el resto se reparte lo que queda */
 let tot=comidas.reduce((a,c)=>a+c.peso,0);
 const tocada=c=>!!(c.r&&(S.sust[f+c.t+c.r.n]||Object.keys(S.fijo[f+c.t+c.r.n]||{}).length));
 [...comidas].sort((a,b)=>tocada(b)-tocada(a)).forEach(c=>{if(c.r){const o={};for(const k in resto)o[k]=Math.max(0,resto[k])*c.peso/tot;Object.assign(c,ajusta(fijados(fijados(ingredientes(c.r,f+c.t),'lote'+c.r.n).map(x=>x),f+c.t+c.r.n),o));quita(c.m)}tot-=c.peso});
 return{f,ay,propio:propio&&!ya.has('d'),obj,comidas,com}}
function otra(k){S.cambio={...S.cambio,[k]:(S.cambio[k]||0)+3};delete S.elegida[k];guarda();render()}
function escoge(k,n){S.elegida={...S.elegida,[k]:n};abierta[k]=true;guarda();render()}
const lineas=(c,k,veces=1,cambiar=true)=>`<ul>${c.ing.map(([a,g,t,fijo],j)=>{const libre=t==='v'&&!fijo&&AL[a][5].includes('verdura');return `<li>${AL[a][0]}: <b>${libre?'al gusto':g*veces+' g'}</b>${fijo?' 📌':''}${k&&!libre?`<div class="f edita"><input type="number" inputmode="numeric" min="0" placeholder="fijar g" value="${fijo?g:''}" aria-label="Fijar gramos de ${AL[a][0]}" onchange="fija('${k}',${j},this.value)">${cambiar?`<select aria-label="Cambiar ingrediente" onchange="sustituye('${k}',${j},this.value)"><option value="">🔄 cambiar…</option>${GRUPO[t].filter(x=>x!==a&&permitido(x)).map(x=>`<option value="${x}">${AL[x][0]}</option>`).join('')}</select>`:''}</div>`:''}</li>`}).join('')}</ul>`;
const original=k=>{delete S.sust[k];delete S.fijo[k];guarda();render()};
/* lista de la compra */
let compraDias=7;
function marcaCompra(a){marca('comprado',a)}
function compra(){const t={},suma1=(n,g)=>t[n]=(t[n]||0)+g;
 for(let d=0;d<compraDias;d++){const P=plan(d);P.comidas.forEach(c=>c.ing?.forEach(([a,g])=>suma1(AL[a][0],g)));if(P.propio&&!P.ay)desayunoCalc().forEach(x=>suma1(x.n,x.g))}
 return `<details class="ej" style="--z:#4fd1ff" ${abierta.compra?'open':''} ontoggle="abierta.compra=this.open"><summary class="cab"><i>🛒</i><div><b>Lista de la compra</b><small>Desde hoy, ${compraDias} días, para una persona</small></div></summary>${[3,7].map(n=>`<button class="${compraDias===n?'on':''}" onclick="compraDias=${n};render()">${n} días</button>`).join('')}
 ${Object.entries(t).filter(x=>x[1]).sort((a,b)=>a[0].localeCompare(b[0])).map(([n,g])=>`<button class="item ${S.comprado.includes(n)?'hecho':''}" data-n="${esc(n)}" onclick="marcaCompra(this.dataset.n)"><span>${S.comprado.includes(n)?'✅':'⬜'} ${esc(n)}</span><b>${Math.round(g)} g</b></button>`).join('')}
 <p class="s">Pesos en crudo (o ml en líquidos). Las verduras son orientativas.</p><button onclick="S.comprado=[];guarda();render()">Desmarcar todo</button></details>`}
/* registro manual */
function registra(){const f=fecha(dia),v=i=>$('#'+i).value,a=v('ra'),g=+v('rg');if(!(g>0))return alert('Pon los gramos.');
 const x=a?{n:AL[a][0],k:AL[a][1],p:AL[a][2],h:AL[a][3],gr:AL[a][4]}:{n:v('rn')||'Mi comida',k:+v('rk'),p:+v('rp'),h:+v('rh'),gr:+v('rf')};
 if(!a&&!x.k)return alert('Pon al menos las kcal por 100 g.');
 S.comido={...S.comido,[f]:[...(S.comido[f]||[]),{...x,g,t:v('rt')}]};guarda();render()}
function borraReg(i){const f=fecha(dia);S.comido={...S.comido,[f]:S.comido[f].filter((_,j)=>j!==i)};guarda();render()}
const registro=P=>`<h2>✍️ Apunta lo que has comido</h2><p class="s">Si lo apuntas en una comida, sustituye a la propuesta. Si añades varios alimentos, elige la misma comida.</p>
 ${P.com.map((x,i)=>`<div class="c"><b>${NOM[x.t]}:</b> ${esc(x.n)}, ${x.g} g<br><small>${fila(mas(CERO(),[x.k,x.p,x.h,x.gr],x.g))}</small><br><button onclick="borraReg(${i})">Borrar</button></div>`).join('')}
 <details class="c" ${abierta.reg?'open':''} ontoggle="abierta.reg=this.open"><summary>+ Añadir</summary><select id="rt">${Object.entries(NOM).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select>
 <select id="ra" onchange="$('#otro').hidden=!!this.value"><option value="">Otro (lo escribo yo)</option>${Object.entries(AL).map(([k,x])=>`<option value="${k}">${x[0]}</option>`).join('')}</select>
 <div id="otro"><input id="rn" placeholder="Nombre"><small>Valores por 100 g (están en la etiqueta)</small><div class="f"><input id="rk" type="number" placeholder="kcal"><input id="rp" type="number" placeholder="Prot."><input id="rh" type="number" placeholder="Hidr."><input id="rf" type="number" placeholder="Grasa"></div></div>
 <input id="rg" type="number" placeholder="Gramos que has comido"><button class="p" onclick="registra()">Apuntar</button></details>`;
/* cocinar para varios días */
function reserva(nombre,t){for(let d=dia;d<dia+dias;d++)S.elegida={...S.elegida,[fecha(d)+t]:nombre};guarda();alert(`Puesto en tu ${NOM[t].toLowerCase()} durante ${dias} días.`);render()}
function lote(P){const o=P.obj,racion={k:o.k*.35,p:o.p*.35,h:o.h*.35,gr:o.gr*.35};
 return `<h2>🍱 Cocina una vez, come varios días</h2><div>${[2,3,4].map(n=>`<button class="${dias===n?'on':''}" onclick="dias=${n};render()">${n} días</button>`).join('')}</div>
 ${RECETAS.filter(r=>r.t==='b'&&apta(r)).map(r=>{const c=ajusta(fijados(r.i,'lote'+r.n),racion);return `<details class="ej" style="--z:#37e6a0" ${abierta[r.n]?'open':''} ontoggle="abierta['${r.n}']=this.open"><summary class="cab"><i>${r.ic}</i><div><b>${r.n}</b><small>Por ración: ${fila(c.m)}</small></div></summary><h3>Por ración</h3>${lineas(c,'lote'+r.n,1,false)}<h3>Para cocinar (${dias} raciones)</h3>${lineas(c,null,dias)}${Object.keys(S.fijo['lote'+r.n]||{}).length?`<button onclick="original('lote${r.n}')">Quitar gramos fijados</button>`:''}<h3>Preparación</h3><ol>${r.pasos.map(p=>`<li>${p}</li>`).join('')}</ol><p class="s">❄️ Enfría y guarda en la nevera antes de 2 horas.${dias>3?' La ración del 4.º día, mejor congelada.':''} Calienta bien antes de comer.</p><button onclick="reserva('${r.n}','a')">Usar en comidas</button><button onclick="reserva('${r.n}','c')">Usar en cenas</button></details>`}).join('')}`}
function comida(){
 if(S.edad<18)return'<h1>Comida</h1><div class="c">Las dietas con cifras son solo para adultos. Consulta con un médico o dietista.</div>';
 const P=plan(dia),total=P.com.reduce((a,x)=>mas(a,[x.k,x.p,x.h,x.gr],x.g),P.propio&&!P.ay?suma():CERO());
 P.comidas.forEach(c=>{if(c.m)for(const k in total)total[k]+=c.m[k]});
 const pasado=total.k>P.obj.k*1.1;
 return `<h1>🥗 Tu dieta</h1><div class="tira">${[0,1,2,3,4,5,6].map(d=>{const x=new Date(fecha(d)+'T12:00');return `<button class="${dia===d?'on':''}" onclick="dia=${d};render()"><small>${d?x.toLocaleDateString('es',{weekday:'short'}):'Hoy'}</small><b>${x.getDate()}</b></button>`}).join('')}</div>
 <div class="heroe"><div><small>Objetivo del día${S.inten[P.f]==='Intenso'?' (+150 por entreno intenso)':''}</small><h1>${P.obj.k} kcal</h1><small>Total del día: ${fila(total)}</small></div></div>
 <div class="macros">${[['Proteína','p','#ff5d8f'],['Hidratos','h','#ffd43b'],['Grasa','gr','#4fd1ff']].map(([n,k,c])=>`<div>${n}<b>${Math.round(total[k])}/${P.obj[k]} g</b><div class="barra"><div style="width:${Math.min(100,total[k]/P.obj[k]*100)}%;background:${c}"></div></div></div>`).join('')}</div>
 ${pasado?'<div class="c">Hoy te sales un poco del objetivo. No pasa nada: sigue con tus comidas normales, no hace falta compensar saltándote ninguna.</div>':total.k<P.obj.k*.9?'<div class="c">Este menú se queda corto. Añade una merienda o cambia algún plato.</div>':''}
 <p class="s">Comidas opcionales:</p>${[['x','Media mañana'],['m','Merienda']].map(([k,n])=>`<button class="${S.huecos.includes(k)?'on':''}" onclick="marca('huecos','${k}')">${n}</button>`).join('')}
 <button class="${P.ay?'on':''}" onclick="marca('ayunos','${P.f}')">⏳ Ayuno (sin desayuno)</button>
 ${P.propio&&!P.ay?`<div class="ej" style="--z:#ffd43b"><div class="cab"><i>☀️</i><div><b>Mi desayuno</b><small>${fila(suma())}</small></div></div><ul>${desayunoCalc().map(x=>`<li>${esc(x.n)}: <b>${x.g} g</b></li>`).join('')}</ul></div>`:''}
 ${P.comidas.map(c=>{const k=P.f+c.t;return c.r?`<details class="ej" style="--z:${{d:'#ffd43b',x:'#4fd1ff',a:'#ccff44',m:'#ff5d8f',c:'#b48cff'}[c.t]}" ${abierta[k]?'open':''} ontoggle="abierta['${k}']=this.open"><summary class="cab"><i>${c.r.ic}</i><div><small>${c.nombre}</small><b>${c.r.n}</b><small>${fila(c.m)}</small></div></summary><h3>Elige entre estas</h3>${c.ops.map(r=>`<button class="${r===c.r?'on':''}" onclick="escoge('${k}','${r.n}')">${r.ic} ${r.n}</button>`).join('')}<button onclick="otra('${k}')">Ver otras 3</button><h3>Pesa</h3>${lineas(c,k+c.r.n)}<p class="s">Escribe en «fijar g» para decidir tú la cantidad; borra para volver al cálculo.</p>${S.sust[k+c.r.n]||S.fijo[k+c.r.n]?`<button onclick="original('${k+c.r.n}')">Volver a la receta original</button>`:''}<h3>Preparación</h3><ol>${c.r.pasos.map(p=>`<li>${p}</li>`).join('')}</ol></details>`:`<div class="c">${c.nombre}: ninguna receta encaja con lo que has quitado.</div>`}).join('')}
 ${registro(P)}${lote(P)}${compra()}
 <p class="s">Cantidades en crudo salvo que se indique. Valores orientativos: no sustituye a un dietista-nutricionista. Si tienes alergias, revisa las etiquetas.</p>
 <h2>☀️ Desayuno propio (opcional)</h2><p class="s">${S.desayuno.length?'':'Si siempre desayunas lo mismo, añade aquí tus alimentos.'}</p>
 ${S.desayuno.length?`<button class="${S.propio!==false?'on':''}" onclick="S.propio=true;guarda();render()">Usar el mío</button><button class="${S.propio===false?'on':''}" onclick="S.propio=false;guarda();render()">Proponme desayunos</button><button onclick="if(confirm('¿Vaciar el desayuno propio?')){S.desayuno=[];guarda();render()}">Vaciar</button><br><button class="${S.autoDes?'on':''}" onclick="S.autoDes=!S.autoDes;guarda();render()">🧮 La app calcula mis gramos: ${S.autoDes?'sí':'no'}</button>`:''}
 ${S.desayuno.map((x,i)=>`<details class="c"><summary>${esc(x.n)} · ${x.g} g</summary>${[['n','Nombre'],['g','Cantidad (g/ml)'],['k','kcal por 100'],['p','Proteína por 100'],['h','Hidratos por 100'],['gr','Grasa por 100']].map(([c,l])=>`<small>${l}</small><input value="${esc(x[c])}" ${c==='n'?'':'type="number" step="any"'} onchange="al(${i},'${c}',this.value)">`).join('')}<button class="${x.fijo?'on':''}" onclick="S.desayuno[${i}].fijo=!S.desayuno[${i}].fijo;guarda();render()">📌 Cantidad fija</button><button onclick="S.desayuno.splice(${i},1);guarda();render()">Borrar</button></details>`).join('')}
 <button onclick="S.desayuno=[...S.desayuno,{n:'Nuevo alimento',g:100,k:0,p:0,h:0,gr:0}];guarda();render()">+ Alimento</button>
 ${misProductos()}
 <h2>📷 Fotos de etiquetas</h2><input type="file" accept="image/*" onchange="foto(this.files[0])">
 ${S.fotos.map((f,i)=>`<div class="c"><img src="${f}" alt="Etiqueta"><button onclick="S.fotos.splice(${i},1);guarda();render()">Borrar</button></div>`).join('')}
 <h2>🚫 No quiero comer</h2>${evita()}`}
function al(i,c,v){S.desayuno=S.desayuno.map((x,j)=>j===i?{...x,[c]:c==='n'?v:+v||0}:x);guarda();render()}
function foto(f){if(!f)return;const im=new Image();im.onload=()=>{const e=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*e;c.height=im.height*e;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.fotos=[...S.fotos,c.toDataURL('image/jpeg',.7)];guarda();render()};im.src=URL.createObjectURL(f)}

function progreso(){return `<h1>Progreso</h1><small>Peso de hoy (kg)</small><input type="number" step="any" onchange="apunta(+this.value)">
 ${S.pesos.slice(-10).reverse().map(p=>`<div class="c">${p.f}: ${p.kg} kg</div>`).join('')}<h2>Entrenamientos</h2>
 ${S.historial.slice().reverse().map(h=>`<div class="c"><b>${new Date(h.f).toLocaleDateString('es')} · ${h.min} min</b><br><small>${h.ej.map(e=>e.n+(e.kg?` (${e.kg} kg)`:'')+(e.reps?.some(v=>v)?': '+e.reps.join('/'):'')).join(', ')}</small></div>`).join('')||'<p>Aún no hay ninguno.</p>'}`}
function apunta(k){if(k>0){S.pesos=[...S.pesos.filter(p=>p.f!==hoy()),{f:hoy(),kg:k}];S.peso=k;guarda();render()}}
function ajustes(){return `<h1>Ajustes</h1><button class="p" onclick="S.ok=false;paso=1;visto=-1;render()">Editar mis datos y objetivos</button><h2>💾 Copia de seguridad</h2><div class="c"><button onclick="exporta()">Guardar copia</button><p class="s">Puedes guardarla en Drive. Incluye datos personales: no la compartas.</p><small>Recuperar una copia</small><input type="file" onchange="importa(this.files[0])"></div><button onclick="buscaVersion(true)">🔄 Buscar actualización</button><h2>Colores</h2><div class="c">${Object.keys(S.colores).map(k=>`<small>${k}</small><input type="color" value="${S.colores[k]}" onchange="S.colores={...S.colores,${k}:this.value};guarda();pinta()">`).join('')}<button onclick="S.colores={...BASE.colores};guarda();pinta();render()">Restaurar</button></div><h2>Material</h2>${material()}`}
let dir='der',visto=-1;
function mueve(n){if(n>0&&PASOS_REQ[paso]&&!PASOS_REQ[paso]())return aviso();dir=n>0?'der':'izq';if(paso+n>=PASOS.length){S.ok=true;vista='hoy';visto=-1;guarda()}else paso=Math.max(0,paso+n);render();scrollTo(0,0)}
const PASOS_REQ={7:()=>S.metas.length};
const aviso=()=>alert('Elige al menos un objetivo.');
window.atras=()=>{if(!S.ok&&paso){mueve(-1);return true}if(S.ok&&vista!=='hoy'){vista='hoy';render();return true}return false};
function render(){
 if(!S.ok){const nuevo=visto!==paso;visto=paso;$('#n').innerHTML='';
  $('#m').innerHTML=`<header>${paso?'<button class="atr" onclick="mueve(-1)" aria-label="Atrás">‹</button>':''}<div class="barra"><div style="width:${paso/(PASOS.length-1)*100}%"></div></div></header><section class="${nuevo?dir:''}">${PASOS[paso]()}</section><footer><button class="p" onclick="mueve(1)">${paso===PASOS.length-1?'Crear mi plan 🚀':paso?'Continuar':'Empezar'}</button></footer>`;
  activaRuedas();return}
 $('#m').innerHTML=`${avisoVersion()}<section class="${visto!==vista?'der entra':''}">${{hoy:hoyV,comida,progreso,ajustes}[vista]()}</section>`;visto=vista;
 $('#n').innerHTML=[['hoy','🏋️','Entreno'],['comida','🥗','Comida'],['progreso','📈','Progreso'],['ajustes','⚙️','Ajustes']].map(([v,i,t])=>`<button class="${vista===v?'on':''}" onclick="vista='${v}';render();scrollTo(0,0)"><i>${i}</i>${t}</button>`).join('')}
cargaProductos();pinta();render();buscaVersion();
