/* ===== Técnicas avanzadas guiadas ===== */
const W=(s,t)=>({w:s,t}),T=(s,t)=>({t,s});
const unir=(n,f,pausa)=>{const l=[];for(let i=0;i<n;i++){if(i)l.push(T(pausa,'💧 Descanso'));l.push(...f(i))}return l};
const serieR=(lista,p)=>lista.flatMap((r,i)=>[...(i?[T(p,'😮‍💨 Respira')]:[]),W(r*3,`${r} ${r>1?'repeticiones':'repetición'}`)]);
const carga=e=>['mancuernas','banco','kettlebell'].includes(e.m);
/* los ejercicios de un solo lado doblarían el tiempo: quedan fuera de las técnicas */
const unLado=e=>/por (pierna|lado)/i.test(e.t)||['Remo con mancuerna apoyado','Sentadilla búlgara'].includes(e.n);
const dinamico=e=>!porTiempo(e)&&!unLado(e);
const grande=e=>['pecho','espalda','piernas','hombros'].includes(e.z)&&dinamico(e);
const TEC={
 piramide:{ic:'🔻',n:'Pirámide descendente 7→1',niv:1,ok:dinamico,u:[1,2],ev:'Moderada',
  que:'7 reps, 15 s, 6 reps, 15 s… hasta 1. Usa un peso con el que podrías hacer unas 10-12.',por:'Junta muchas repeticiones exigentes en poco tiempo. Se parece a las series con pausa corta, que en estudios logran un crecimiento similar a las series normales en menos tiempo.',
  f:n=>unir(n,()=>serieR([7,6,5,4,3,2,1],15),90)},
 doble:{ic:'💎',n:'Pirámide doble 7→1→7',niv:2,ok:dinamico,u:[1,2],ev:'Limitada',
  que:'Bajas de 7 a 1 y vuelves a subir hasta 7, con 15 s de pausa. Elige un peso moderado.',por:'Mucho volumen y mucha fatiga. No hay estudios sobre este formato exacto; su base es el volumen con descansos cortos.',
  f:n=>unir(n,()=>serieR([7,6,5,4,3,2,1,2,3,4,5,6,7],15),120)},
 escalera:{ic:'🪜',n:'Escalera 1→6',niv:0,ok:dinamico,u:[1,3],ev:'Limitada',
  que:'1 rep, pausa, 2 reps, pausa… hasta 6. Técnica perfecta en todas.',por:'Acumulas repeticiones de calidad empezando fresco. Muy usada para mejorar en ejercicios de peso corporal.',
  f:n=>unir(n,()=>serieR([1,2,3,4,5,6],15),90)},
 restpause:{ic:'⏸️',n:'Rest-pause',niv:1,ok:dinamico,u:[1,3],ev:'Moderada',
  que:'Una serie hasta quedarte a 1 repetición del fallo y 3 miniseries más con 20 s de pausa.',por:'Crecimiento parecido al de las series tradicionales empleando menos tiempo.',
  f:n=>unir(n,()=>[W(40,'Serie principal: a 1 rep del fallo'),T(20,'Respira'),W(18,'Miniserie 1: las que salgan'),T(20,'Respira'),W(15,'Miniserie 2'),T(20,'Respira'),W(12,'Miniserie 3')],90)},
 myo:{ic:'🧬',n:'Myo-reps',niv:1,ok:dinamico,u:[1,3],ev:'Moderada',
  que:'Serie de activación de 12-20 reps cerca del fallo y 4 miniseries de 4 reps con 15 s.',por:'Tras la activación, cada miniserie empieza ya con el músculo muy implicado. Ahorra tiempo con cargas ligeras.',
  f:n=>unir(n,()=>[W(50,'Activación: 12-20 reps cerca del fallo'),...[1,2,3,4].flatMap(k=>[T(15,'5 respiraciones'),W(12,`Miniserie ${k}: 4 reps`)])],90)},
 cluster:{ic:'🧱',n:'Series cluster',niv:1,ok:e=>grande(e)&&(carga(e)||e.m==='dominadas'),u:[1,3],ev:'Moderada',
  que:'5 bloques de 3 reps con 20 s entre ellos, con el peso más alto que domines.',por:'Las pausas cortas mantienen la velocidad y la técnica con cargas altas. Útil para fuerza y potencia.',
  f:n=>unir(n,()=>serieR([3,3,3,3,3],20),120)},
 drop:{ic:'📉',n:'Series descendentes (drop set)',niv:1,ok:e=>e.m==='mancuernas'&&dinamico(e),u:[1,3],ev:'Buena',
  que:'Serie casi al fallo, quita peso (20-30 %) y sigue. Dos bajadas. Deja los discos preparados.',por:'Los metaanálisis encuentran un crecimiento similar al de las series tradicionales en bastante menos tiempo.',
  f:n=>unir(n,()=>[W(35,'Peso normal: casi al fallo'),T(20,'Quita discos'),W(25,'Bajada 1: casi al fallo'),T(20,'Quita discos'),W(25,'Bajada 2: casi al fallo')],90)},
 tempo:{ic:'🐢',n:'Tempo 4-1-1',niv:0,ok:dinamico,u:[2,4],ev:'Moderada',
  que:'8 reps: 4 s bajando, 1 s de pausa, 1 s subiendo.',por:'Mejora el control y hace más duro un peso ligero. Ir lentísimo no da más músculo por sí mismo.',
  f:n=>unir(n,()=>[W(50,'8 reps lentas: 4 s bajar, 1 pausa, 1 subir')],60)},
 parciales:{ic:'📏',n:'Parciales en estiramiento',niv:1,ok:dinamico,u:[2,4],ev:'Moderada (reciente)',
  que:'8-10 reps completas y, al terminar, 5 medias reps en la parte donde el músculo está estirado.',por:'Trabajar el músculo estirado estimula bien. En un estudio de 2025 con gente entrenada, las parciales en estiramiento dieron resultados similares al recorrido completo.',
  f:n=>unir(n,()=>[W(45,'8-10 completas + 5 medias abajo (estirado)')],75)},
 unoymedio:{ic:'➗',n:'Repetición y media',niv:0,ok:dinamico,u:[2,3],ev:'Limitada',
  que:'Baja, sube a la mitad, vuelve abajo y sube del todo: eso es 1. Haz 8.',por:'Duplica el tiempo en la parte más exigente sin necesitar más peso.',
  f:n=>unir(n,()=>[W(40,'8 repeticiones y media')],75)},
 veintiuno:{ic:'2️⃣1️⃣',n:'Los 21',niv:0,ok:e=>['Curl de bíceps','Curl martillo','Elevaciones frontales','Elevaciones laterales'].includes(e.n),u:[2,3],ev:'Limitada',
  que:'7 reps en la mitad baja, 7 en la mitad alta y 7 completas, sin soltar. Peso ligero.',por:'Mucho tiempo bajo tensión con poco material. Clásico de gimnasio, con poca investigación propia.',
  f:n=>unir(n,()=>[W(21,'7 en la mitad baja'),W(21,'7 en la mitad alta'),W(21,'7 completas')],75)},
 emom:{ic:'⏰',n:'EMOM (cada minuto)',niv:0,ok:dinamico,u:[4,10],ev:'Limitada',reloj:1,
  que:'Al empezar cada minuto haces 6-10 reps y descansas lo que sobre.',por:'Controla el volumen y el descanso. Si no te da tiempo, baja repeticiones.',
  f:n=>Array.from({length:n},(_,i)=>T(60,`Minuto ${i+1}/${n}: 6-10 reps y descansa`))},
 densidad:{ic:'🧨',n:'Bloque de densidad (AMRAP)',niv:0,ok:dinamico,u:[3,8],ev:'Limitada',reloj:1,
  que:'Durante el bloque, haz todas las series de 6 reps que puedas con buena técnica. Apunta el total y supéralo.',por:'Hacer más trabajo en el mismo tiempo es una forma clara de sobrecarga progresiva.',
  f:n=>[T(n*60,`Series de 6 reps, descansa lo justo`)]},
 tabata:{ic:'🔥',n:'Tabata 20/10',niv:1,ok:e=>(e.z==='cardio'&&!['Marcha rápida en el sitio','Paso lateral con toque'].includes(e.n))||['Sentadilla sin peso','Flexiones'].includes(e.n),u:[1,2],ev:'Buena (condición física)',reloj:1,
  que:'8 rondas de 20 s a tope y 10 s de pausa.',por:'El estudio original (Tabata, 1996) mejoró la capacidad aeróbica y anaeróbica, en bici y a una intensidad altísima.',
  f:n=>unir(n,()=>Array.from({length:8},(_,i)=>[T(20,`A tope · ${i+1}/8`),T(10,'Pausa')]).flat(),60)},
 militar:{ic:'🪖',n:'Pirámide militar',niv:9,oculto:1,ok:dinamico,u:[3,10],ev:'Limitada',
  que:'1 rep, 2, 3… hasta la cima y vuelta a bajar, con 10 s entre escalones.',por:'Formato clásico de preparación física: mucho volumen con peso corporal en poco tiempo.',
  f:n=>serieR([...Array(n)].map((_,i)=>i+1).concat([...Array(n-1)].map((_,i)=>n-1-i)),10)},
 aleman:{ic:'🇩🇪',n:'Volumen alemán 10×10',niv:2,ok:e=>grande(e)&&carga(e),u:[4,10],ev:'Moderada',
  que:'Hasta 10 series de 10 reps con 60 s, con un peso cómodo (unas 20 reps posibles).',por:'Muy duro. Un ensayo de 12 semanas no vio ventaja de 10 series frente a 5, así que con 5-6 ya trabajas muy bien.',
  f:n=>unir(n,i=>[W(30,`Serie ${i+1}/${n}: 10 reps`)],60)}
};
const nivelNum=()=>cuidado()||inten()==='Suave'?0:{Principiante:0,Intermedio:1,Avanzado:2}[S.nivel];
const permitidas=()=>Object.keys(TEC).filter(k=>TEC[k].niv<=nivelNum()&&!(cuidado()&&k==='tabata'));
const durPasos=l=>l.reduce((a,p)=>a+(p.w||p.s),0);
/* rellena "libre" segundos con bloques de técnicas */
function bloquesTec(libre,usados,sel,max){
 const todos=disponibles().filter(apto),base=plan_fuerza(90,{usados}).items.map(x=>x.e),pool=[...base,...ordena(todos.filter(e=>!base.includes(e)&&e.z!=='cardio'),0),...todos.filter(e=>e.z==='cardio')];
 const ok=permitidas(),zs=S.zonas,vale=e=>!zs.length||zs.includes(e.z);
 if(sel==='mix'&&tipos().join()==='Técnicas'&&ok.includes(S.tec))sel=S.tec;
 const orden=sel==='mix'?['cluster','piramide','drop','restpause','myo','parciales','escalera','tempo','veintiuno','unoymedio','densidad','emom','doble','tabata','aleman'].filter(k=>ok.includes(k)):[sel];
 const items=[],propios=new Set(usados);let seg=0,fallos=0;const giro=S.historial.length;
 while(items.length<max&&fallos<orden.length){
  const k=orden[(items.length+fallos+(sel==='mix'?giro:0))%orden.length],t=TEC[k];
  let e=pool.find(x=>!propios.has(x.n)&&vale(x)&&t.ok(x));
  const orig=e?.n;
  const hueco=libre-seg-(items.length?90:0);let n=t.u[1];while(n>=t.u[0]&&durPasos(t.f(n))>hueco)n--;
  /* en la mezcla, ningún bloque se come la sesión entera */
  if(sel==='mix'&&max>1)while(n>t.u[0]&&durPasos(t.f(n))>Math.max(360,libre/4))n--;
  if(!e||n<t.u[0]||(sel==='mix'&&items.some(x=>x.k===k))){fallos++;continue}
  const pasos=t.f(n);seg+=durPasos(pasos)+(items.length?90:0);propios.add(e.n);items.push({e,orig,k,n,pasos,series:1,seg:false,min:Math.ceil(durPasos(pasos)/60)});fallos=0}
 return{items,seg}}
/* entrenador guiado: los pasos de trabajo se confirman tocando, las pausas cuentan solas */
let coach=null;
function empiezaTec(i){const r=rutina(tiempo||S.min),x=r.items[i];para();coach={l:[T(5,'Prepárate'),...x.pasos],p:0,i,nombre:x.e.n};window.Android?.pantalla?.(true);paso_tec()}
function paso_tec(){clearInterval(reloj);if(!coach)return;const s=coach.l[coach.p];
 if(!s){const i=coach.i,m=coach.marcas;para();entra('fin');(m||[i+'-0']).forEach(k=>hechas[k]=true);render();avance();if($('#t'))$('#t').textContent='¡Bloque completado! 💥';return}
 const pinta_=t=>{if($('#t'))$('#t').innerHTML=`<small>${esc(coach.nombre)} · ${coach.p+1}/${coach.l.length}</small><br>${t}<br><span class="salir" onclick="event.stopPropagation();para()">✖ Parar</span>`};
 const tipo=s.w?'trabajo':tipoPaso(s.t),antes=coach.l[coach.p-1];
 /* anuncia cada cambio de fase; entre dos series seguidas no repite */
 if(coach.dicho!==coach.p){coach.dicho=coach.p;if(antes&&(tipo!=='trabajo'||!antes.w))entra(tipo)}
 if(s.w){pinta_(`${s.t}<br><u>Toca aquí al terminar</u>`);return}
 const fin=Date.now()+s.s*1000;const f=()=>{const q=Math.ceil((fin-Date.now())/1000);if(q<s.s)segundo(q,fin);if(q<=0){navigator.vibrate&&navigator.vibrate([200,100,200]);coach.p++;paso_tec()}else pinta_(`${s.t} · ${q} s`)};reloj=setInterval(f,250);f()}
function tocaReloj(){if(!coach)return para();if(coach.l[coach.p]?.w){coach.p++;paso_tec()}}
function ponTec(k){S.tec=k;abierto='';limpiaSesion();guarda();render()}
function tarjetaTec(x,i){const t=TEC[x.k],e=x.e,z=ZONA[e.z];
 return `<div class="ej" style="--z:${z[1]};animation-delay:${i*60}ms"><span class="chip">${t.ic} ${t.n}</span><div class="cab"><i>${z[0]}</i><div><b>${e.n}</b><small>${e.z} · unos ${x.min} min${x.k==='militar'?` · cima ${x.n}`:['emom','densidad'].includes(x.k)?'':x.n>1?` · ${x.n} ${x.k==='aleman'?'series':'rondas'}`:''}</small></div></div>${fotos(e)}<p class="s">${e.t}</p><p class="s">🎯 ${t.que}</p>
 <button class="p" onclick="empiezaTec(${i})">▶️ Guíame</button><div class="series"><button class="${hechas[i+'-0']?'on':''}" onclick="serie(this,'${i}-0',0)">✓</button></div>
 <small>Repeticiones totales (para superarte)</small><input type="number" inputmode="numeric" value="${apuntes[e.n]?.r[0]||''}" oninput="anota('${e.n}',0,this.value)">
 ${carga(e)?`<select onchange="anotaKg('${e.n}',this.value)"><option value="">Peso usado (kg)</option>${[...new Set([...pesos(2),...pesos(1)])].sort((a,b)=>a-b).map(p=>`<option ${p===(apuntes[e.n]?.kg??ultimo(e.n))?'selected':''}>${p}</option>`).join('')}</select>`:''}
 <details><summary>🔬 ¿Por qué funciona?</summary><p class="s">${t.por}<br>Evidencia: ${t.ev}.</p></details>
 <select onchange="cambiaEj(${i},this.value)" aria-label="Cambiar ejercicio"><option value="">🔄 Cambiar este ejercicio…</option>${disponibles().filter(t.ok).filter(y=>y!==e).map(y=>`<option value="${y.n}">${y.n} (${y.z})</option>`).join('')}</select></div>`}
const PRINCIPIOS=[['Sobrecarga progresiva','Cada semana algo más: peso, repeticiones, series o mejor técnica. Es lo que manda.'],['Cercanía al fallo (RIR)','RIR es cuántas repeticiones te quedaban. Entre 0 y 3 la serie estimula bien; no hace falta fallar siempre.'],['Volumen','Como orientación, unas 10 o más series semanales por músculo para crecer, subiendo poco a poco.'],['Frecuencia','Trabaja cada músculo al menos 2 veces por semana.'],['Recorrido y control','Recorrido amplio, bajada controlada y sin dolor.'],['Descarga','Cada pocas semanas baja el volumen para asimilar el trabajo.'],['Las técnicas son herramientas','Sirven sobre todo para ahorrar tiempo y apretar. No sustituyen la constancia; usa pocas por sesión.']];
const academia=()=>`<h2>🎓 Academia: principios</h2>${PRINCIPIOS.map(([t,d])=>`<details class="c"><summary>${t}</summary><p>${d}</p></details>`).join('')}<h2>🧪 Academia: técnicas</h2>${Object.values(TEC).filter(t=>!t.oculto).map(t=>`<details class="c"><summary>${t.ic} ${t.n}</summary><p>${t.que}</p><p class="s">${t.por}<br>Evidencia: ${t.ev}. Nivel: ${['todos','intermedio','avanzado'][t.niv]}.</p></details>`).join('')}`;
