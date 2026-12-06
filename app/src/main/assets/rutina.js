/* ===== Plan de entrenamiento ===== */
const INTEN={Suave:{ic:'🌤️',d:'Lejos del límite'},Normal:{ic:'💪',d:'A 2 reps del fallo'},Intenso:{ic:'🔥',d:'Casi al fallo'}};
const MODOS={Fuerza:{ic:'🏋️',d:'Tu plan'},Circuito:{ic:'🌀',d:'Vueltas seguidas'},HIIT:{ic:'⚡',d:'Intervalos con reloj'},'Técnicas':{ic:'🧪',d:'Pirámides y más'}};
const ZONAS=['piernas','pecho','espalda','hombros','brazos','abdomen','cardio'];
const PAT={pec:['Press en banco con mancuernas','Press de pecho en suelo','Flexiones','Flexiones declinadas','Flexiones abiertas','Flexiones inclinadas','Aperturas en suelo','Flexiones en pared'],
 hom:['Press de hombro sentado','Press Arnold','Flexiones en pica','Press de hombro con goma'],
 lat:['Elevaciones laterales','Pájaros sentado','Elevaciones frontales','Apertura de goma al pecho'],
 esp:['Dominadas','Remo con mancuerna apoyado','Remo inclinado con dos mancuernas','Dominadas supinas','Remo sentado con goma','Apertura de goma al pecho','Superman'],
 rod:['Sentadilla búlgara','Sentadilla goblet','Zancadas con mancuernas','Zancada hacia atrás','Subidas al banco','Sentadilla sin peso','Sentadilla isométrica en pared','Sentarse y levantarse de silla'],
 cad:['Peso muerto rumano','Puente de glúteo a una pierna','Balanceo con pesa rusa','Puente de glúteo','Abducción con goma de tela'],
 gem:['Elevación de gemelos'],
 bic:['Curl de bíceps','Curl martillo','Dominadas supinas'],
 tri:['Extensión de tríceps tumbado','Flexiones diamante','Fondos en silla'],
 core:['Plancha sobre antebrazos','Elevación de piernas tumbado','Rueda abdominal','Bicho muerto','Plancha lateral','Elevación de rodillas colgado','Abdominales cortos']};
const SEG=['Plancha sobre antebrazos','Plancha lateral','Sentadilla isométrica en pared'];
const porTiempo=e=>e.z==='cardio'||SEG.includes(e.n);
const D=(n,pat)=>({n,pat:pat.split(' ')});
const DIAS={A:D('Cuerpo completo A','rod pec esp cad hom core bic tri lat gem'),B:D('Cuerpo completo B','cad esp hom rod pec tri core bic lat core'),C:D('Cuerpo completo C','rod esp pec cad lat bic core tri hom gem'),
 TA:D('Torso A','pec esp hom esp pec bic tri lat core tri'),PA:D('Pierna A','rod cad rod cad gem core core rod cad gem'),TB:D('Torso B','esp pec esp hom lat tri bic pec core bic'),PB:D('Pierna B','cad rod cad rod core gem core cad rod core'),
 EM:D('Empuje','pec hom pec lat tri tri core pec hom core'),TI:D('Tirón','esp esp esp lat bic bic core esp bic core'),GL:D('Glúteo y core','cad cad rod cad core core rod lat core cad')};
function semana(){const d=Math.max(1,Math.min(7,S.dias)),m=S.sexo==='Femenino';
 if(d<=3)return['A','B','C'].slice(0,Math.max(2,d));
 if(d===4)return m?['PA','TA','GL','TB']:['TA','PA','TB','PB'];
 const l=m?['PA','TA','GL','TB','PB']:['EM','TI','PA','TA','PB'];if(d>=6)l.push(m?'C':'TB');return l}
const FOCOS=['Pecho','Espalda','Hombros','Brazos','Abdomen','Glúteos','Piernas'];
const FPAT={Pecho:['pec'],Espalda:['esp'],Hombros:['lat','hom'],Brazos:['bic','tri'],Abdomen:['core'],'Glúteos':['cad'],Piernas:['rod']};
const focos=()=>S.foco?.length?S.foco:S.sexo==='Femenino'?['Glúteos','Piernas']:['Pecho','Espalda'];
const hechosPlan=()=>S.historial.filter(h=>h.plan!==undefined).length;
const FASES=[['Base','Aprende los pesos y apunta todo.'],['Carga','Supera en repeticiones o kilos la semana anterior.'],['Pico','La semana más dura: exprime cada serie.'],['Descarga','Menos series para recuperar y volver más fuerte.']];
const fase=()=>Math.floor(hechosPlan()/Math.max(1,S.dias))%4;
const diaToca=()=>{const s=semana();return S.diaSel&&s.includes(S.diaSel)?S.diaSel:s[hechosPlan()%s.length]};
const cuidado=()=>(S.salud||[]).length>0;
const inten=()=>cuidado()?'Suave':S.inten[hoy()]||'Normal';
function nivelCalc(){const p={Nunca:0,'Menos de 6 meses':1,'Estuve en forma y vuelvo':2,'De 6 meses a 2 años':2,'Más de 2 años':3}[S.exp]||0,
 f=S.sexo==='Femenino',t=(S.flex>=(f?15:30)?2:S.flex>=(f?5:12)?1:0)+(S.sent>=40?1:0)+(S.planchaS>=90?1:0),n=p+t;return n>=5?'Avanzado':n>=2?'Intermedio':'Principiante'}

let cambios={},apuntes={};
const todosEj=()=>[...EJ,...S.misEj];
const disponibles=()=>todosEj().filter(e=>(e.m==='nada'||S.material.includes(e.m))&&(e.m!=='banco'||S.material.includes('mancuernas'))&&!e.les.some(l=>S.lesiones.includes(l)));
/* qué dificultades valen y en qué orden, según nivel e intensidad */
function ordenDif(){const I=inten();if(S.nivel==='Principiante')return{Suave:[1,2],Normal:[2,1],Intenso:[2,3,1]}[I];
 if(S.nivel==='Avanzado')return{Suave:[2,1,3],Normal:[3,2,1],Intenso:[3,2,1]}[I];return{Suave:[1,2],Normal:[2,3,1],Intenso:[3,2,1]}[I]}
function apto(e){if(S.exp){if(e.n==='Flexiones en pared'&&S.flex>=8)return false;if(['Flexiones declinadas','Flexiones diamante','Flexiones en pica'].includes(e.n)&&S.flex<10)return false;if(['Flexiones','Flexiones abiertas'].includes(e.n)&&S.flex<5)return false}
 if(e.n==='Sentadilla sin peso'&&S.nivel!=='Principiante'&&S.material.includes('mancuernas')&&!S.lesiones.includes('Espalda'))return false;
 if(e.n==='Sentarse y levantarse de silla'&&S.nivel!=='Principiante')return false;return true}
const casero=e=>['nada','dominadas','goma'].includes(e.m);
function ordena(l,giro){const pref=e=>['Calistenia','Militar'].includes(S.estilo)?(casero(e)?0:1):(S.estilo==='Pesas'?(casero(e)?1:0):0);
 const r=ordenDif().flatMap(d=>{const c=l.filter(e=>dif(e)===d).sort((a,b)=>pref(a)-pref(b)||(casero(a)?1:0)-(casero(b)?1:0)),k=c.length>2?giro%2:0;return[...c.slice(k),...c.slice(0,k)]});
 return ['Calistenia','Militar'].includes(S.estilo)?r.sort((a,b)=>pref(a)-pref(b)):r}
function elegir(vale,zonas,cuantos){const n=S.historial.length;
 const colas=zonas.map(z=>ordenDif().flatMap(d=>{const c=vale.filter(e=>e.z===z&&dif(e)===d&&apto(e)),k=c.length?n%c.length:0;return[...c.slice(k),...c.slice(0,k)]}));
 const l=[];while(l.length<cuantos&&colas.some(c=>c.length))for(const c of colas)if(c.length&&l.length<cuantos)l.push(c.shift());return l}
const CARDIOS=['Burpees','Escaladores','Sentadilla con salto','Comba','Saltos de tijera','Boxeo al aire','Bicicleta estática','Marcha rápida en el sitio','Paso lateral con toque'];
function listaCardio(n){const I=inten(),vale=disponibles(),c=CARDIOS.map(x=>vale.find(e=>e.n===x)).filter(e=>e&&(dif(e)<3||(I!=='Suave'&&S.nivel!=='Principiante')));
 if(I==='Suave')c.reverse();const k=c.length?S.historial.length%Math.min(3,c.length):0;return[...c.slice(k),...c.slice(0,k)].slice(0,n)}

function item(e,i){const I=inten(),f=fase(),compuesto=i<2,fuerza=S.metas.includes('Ganar fuerza');
 let reps=porTiempo(e)?{Suave:'20-30',Normal:'30-45',Intenso:'45-60'}[I]:compuesto&&fuerza&&['mancuernas','banco','dominadas'].includes(e.m)?'5-8':casero(e)?(I==='Suave'?'8-12':'10-20'):compuesto?'8-10':'10-15';
 if(e.n==='Dominadas'||e.n==='Dominadas supinas')reps='4-10';
 const rir=f===3||I==='Suave'?'Termina cada serie pudiendo hacer 3 o 4 más.':I==='Normal'?'Termina cada serie pudiendo hacer solo 2 más.':'Termina cada serie pudiendo hacer como mucho 1 más, sin perder la técnica.';
 let tec='';if(f!==3&&I==='Intenso'&&S.nivel!=='Principiante')tec=porTiempo(e)?'Última serie: aguanta todo lo que puedas.':['mancuernas','banco'].includes(e.m)?'Última serie con descarga de peso: al llegar al límite, baja kilos y sigue.':'Última serie: pausa de 15 s al llegar al límite y saca unas reps más.';
 else if(f===2&&I!=='Suave')tec='Baja en 3 segundos y haz una pausa abajo.';
 else if(casero(e)&&!porTiempo(e)&&I!=='Suave')tec='Si pasas de 20 reps, baja en 3 segundos.';
 return{e,reps,seg:porTiempo(e),nota:rir+(tec?' '+tec:'')}}

function plan_fuerza(min){
 const I=inten(),vale=disponibles().filter(e=>e.z!=='cardio'&&apto(e)),clave=diaToca(),dia=DIAS[clave],giro=Math.floor(hechosPlan()/(Math.max(1,S.dias)*4));
 let pats=[...dia.pat];
 if(S.zonas.some(z=>z!=='cardio')){const m={pecho:['pec'],espalda:['esp'],hombros:['hom','lat'],brazos:['bic','tri'],abdomen:['core'],piernas:['rod','cad','gem']},p=S.zonas.flatMap(z=>m[z]||[]);pats=Array.from({length:10},(_,i)=>p[i%p.length])}
 else{const fp=focos().flatMap(x=>FPAT[x]).filter(p=>dia.pat.includes(p));if(fp.length)pats.splice(3,0,...fp.slice(0,2))}
 const usados=new Set(),cand=[];for(const p of pats){const c=ordena(PAT[p].map(n=>vale.find(e=>e.n===n)).filter(Boolean),giro).find(e=>!usados.has(e.n));if(c){usados.add(c.n);cand.push(c)}}
 for(const e of S.misEj.map(x=>vale.find(v=>v.n===x.n)).filter(Boolean))if(!usados.has(e.n)&&cand.length<12){cand.push(e);usados.add(e.n)}
 const w=min<=20?3:5,militar=S.estilo==='Militar';
 let fin=min<20?0:{Suave:5,Normal:6,Intenso:8}[I]+(militar?4:0)+(S.metas.includes('Perder grasa')?2:0)+(S.zonas.includes('cardio')?4:0);
 fin=Math.min(fin,Math.floor(min*.3));const frio=min>=60?4:min>=45?3:0;
 let hueco=min-w-fin-frio;
 const corto=min<=20,dr=corto?40:{Suave:75,Normal:75,Intenso:75}[I],dp=corto?40:{Suave:75,Normal:60,Intenso:45}[I];
 /* a partir del tercer ejercicio van en superseries: se alternan por parejas */
 const pareja=(i,n)=>{const ini=corto?0:I==='Suave'?99:2;if(i<ini)return-1;const j=i-((i-ini)%2);return j+1<n?j:-1};
 const coste=s=>s.reduce((t,v,i)=>t+v*(pareja(i,s.length)<0?40+dr:50+dp/2)/60,0);
 let n=Math.min(cand.length,min<=10?3:min<=15?4:min<=20?5:min<=30?5:min<=45?6:min<=60?7:8),s=Array(n).fill(2);
 while(n>1&&coste(s)>hueco)s=Array(--n).fill(2);
 while(n&&coste(s)>hueco&&s.some(v=>v>1))s[s.lastIndexOf(Math.max(...s))]--;
 const tope=i=>Math.max(1,(i<2?(S.nivel==='Principiante'||I==='Suave'?3:I==='Intenso'?5:4):(S.nivel==='Principiante'||I==='Suave'?3:4))-(fase()===3?1:0));
 const sube=()=>{for(let v=3;v<=5;v++)for(let i=0;i<s.length;i++)if(s[i]===v-1&&v<=tope(i)){s[i]++;if(coste(s)>hueco)s[i]--}};
 sube();while(s.length<Math.min(10,cand.length)&&coste([...s,2])<=hueco){s.push(2);sube()}
 const lista=cand.slice(0,s.length).map((e,i)=>vale.find(v=>v.n===cambios[i]&&!cand.slice(0,s.length).includes(v))||e);
 const items=lista.map((e,i)=>{const p=pareja(i,s.length),segundo=p>=0&&i>p;return{...item(e,i),series:s[i],desc:p<0?dr:segundo?Math.round(dp*.7):15,
  bloque:p<0?(i<2&&!corto?'Principal':'Accesorio'):`Superserie ${String.fromCharCode(65+(p-(corto?0:2))/2)}`,sup:p>=0?(segundo?'Descansa y vuelve al anterior':'Sin descanso, pasa al siguiente'):''}});
 /* final metabólico por intervalos; recoge el tiempo que sobre */
 if(fin)fin=Math.min(15,fin+Math.max(0,Math.floor(hueco-coste(s))));
 let final=null;if(fin){const l=listaCardio(I==='Intenso'||militar?4:3),[tr,pa]={Suave:[30,30],Normal:[35,25],Intenso:[40,20]}[I];if(l.length){const v=Math.max(1,Math.floor(fin*60/(l.length*(tr+pa))));final={lista:l,trabajo:tr,pausa:pa,vueltas:v,min:Math.round(v*l.length*(tr+pa)/60)}}}
 const usa=w+coste(s)+(final?final.min:0)+frio;
 return{modo:'Fuerza',clave,titulo:S.zonas.length?'Sesión a medida':dia.n,items,calienta:w,frio,final,usa:Math.min(min,Math.round(usa))}
}
function plan_vueltas(min){
 const I=inten(),modo=S.modo,vale=disponibles();
 let zonas=ZONAS.filter(z=>S.zonas.includes(z));if(!zonas.length)zonas=modo==='HIIT'?['cardio','piernas','pecho','abdomen','espalda']:['piernas','pecho','espalda','cardio','hombros','abdomen','brazos'];
 const w=min<=15?3:5,desc={Suave:90,Normal:60,Intenso:45}[I],r=desc/60;
 let hueco=min-w,extra=0;if(modo==='HIIT'&&hueco>30){extra=hueco-30;hueco=30}
 const cuantos=min<=12?3:min<=20?5:min<=40?6:min<=60?8:9,l=elegir(vale,zonas,cuantos),k=Math.max(1,l.length);
 l.forEach((e,i)=>{const x=vale.find(v=>v.n===cambios[i]);if(x&&!l.includes(x))l[i]=x});
 const series=Math.max(1,Math.min(modo==='HIIT'?6:7,Math.floor((hueco+r)/(k+r)))),usado=series*k+(series-1)*r;
 const [trabajo,pausa]=modo==='HIIT'?{Suave:[20,40],Normal:[30,30],Intenso:[40,20]}[I]:[40,20];
 const items=l.map((e,i)=>{const t=modo==='HIIT'||porTiempo(e);return{e,series,seg:t,reps:modo==='HIIT'?`${trabajo} s fuerte / ${pausa} s pausa`:t?{Suave:'30',Normal:'40',Intenso:'45'}[I]:{Suave:'10-12',Normal:'12-15',Intenso:'15-20'}[I],desc:i===k-1?desc:20,bloque:'',sup:'',nota:modo==='HIIT'?'Máxima calidad en cada intervalo.':'Sin parar entre ejercicios más de lo necesario.'}});
 const libre=Math.floor(extra+hueco-usado),suave=libre>=4?listaCardio(9).filter(e=>dif(e)<3).pop():null;
 return{modo,clave:'',titulo:modo,items,calienta:w,frio:0,final:null,suave:suave&&{e:suave,min:libre},series,desc,trabajo,pausa,usa:Math.round(w+usado+(suave?libre:0))}
}
const rutina=min=>S.modo==='Fuerza'?plan_fuerza(min):S.modo==='Técnicas'?plan_tec(min):plan_vueltas(min);

function cambiaEj(i,n){cambios[i]=n;for(const k in hechas)if(k.startsWith(i+'-'))delete hechas[k];render()}
function limpiaSesion(){hechas={};cambios={};para()}
function ponInten(v){if(cuidado())return alert('Por lo que marcaste en salud, entrena en Suave hasta que un médico te dé el visto bueno. Puedes cambiarlo en Ajustes > Editar mis datos.');S.inten={...S.inten,[hoy()]:v};limpiaSesion();guarda();render()}
function ponModo(v){S.modo=v;limpiaSesion();guarda();render()}
function ponDia(k){S.diaSel=k;limpiaSesion();guarda();render()}
function zona(z){limpiaSesion();if(z){marca('zonas',z)}else{S.zonas=[];guarda();render()}}
function para(){clearInterval(reloj);coach=null;window.Android?.pantalla?.(false);if($('#t'))$('#t').textContent=''}
/* reloj guiado de intervalos */
function guia(){const r=rutina(tiempo||S.min),pasos=[['Prepárate',10]],f=r.final;
 const lista=f?f.lista:r.items.map(x=>x.e),v=f?f.vueltas:r.series,tr=f?f.trabajo:r.trabajo,pa=f?f.pausa:r.pausa;
 for(let k=0;k<v;k++){lista.forEach((e,i)=>{pasos.push([`🔥 ${e.n} · vuelta ${k+1}/${v}`,tr]);pasos.push([`😮‍💨 Pausa${lista[i+1]?' · ahora '+lista[i+1].n:''}`,pa])});if(!f&&k<v-1)pasos.push(['💧 Descanso entre vueltas',r.desc])}
 reloj_pasos(pasos,'¡Intervalos completados! 🎉')}
function reloj_pasos(pasos,fin_txt){clearInterval(reloj);window.Android?.pantalla?.(true);let p=0,fin=Date.now()+pasos[0][1]*1000;
 const f=()=>{if(Date.now()>=fin){p++;navigator.vibrate&&navigator.vibrate([200,100,200]);if(p>=pasos.length){para();if($('#t'))$('#t').textContent=fin_txt;return}fin+=pasos[p][1]*1000}
  if($('#t'))$('#t').textContent=`${pasos[p][0]} · ${Math.max(0,Math.ceil((fin-Date.now())/1000))} s (toca para parar)`};f();reloj=setInterval(f,250)}
const cronometro=s=>reloj_pasos([['Colócate',5],['¡Aguanta! 💥',s]],'¡Hecho! ✅');
const anterior=n=>{for(let i=S.historial.length-1;i>=0;i--){const x=S.historial[i].ej.find(e=>e.n===n);if(x&&x.reps?.some(v=>v))return x}};
function reto(x){const e=x.e,a=anterior(e.n),u=x.seg?'s':'reps';if(!a)return x.seg?'Primera vez: apunta los segundos y la próxima los superas.':'Primera vez: apunta tus repeticiones y la próxima las superas.';
 const h=a.reps.filter(v=>v),top=+x.reps.split('-').pop(),txt=`Última vez: ${h.join(' / ')} ${u}${a.kg?' con '+a.kg+' kg':''}.`;
 if(inten()==='Suave'||fase()===3)return txt+' Hoy sin buscar marca.';
 if(h.every(v=>v>=top)){const s=e.m==='mancuernas'&&a.kg>0&&[...new Set([...pesos(2),...pesos(1)])].sort((p,q)=>p-q).find(p=>p>a.kg);return txt+(s?` 🎯 Prueba ${s} kg si controlas la técnica.`:x.seg?' 🎯 Suma 5 segundos.':' 🎯 Baja más lento o pasa a una variante más difícil.')}
 return txt+(x.seg?' 🎯 Suma 5 segundos en alguna serie.':' 🎯 Suma 1 repetición en alguna serie.')}
function anota(n,j,v){(apuntes[n]=apuntes[n]||{r:[]}).r[j]=+v||0}
function anotaKg(n,v){(apuntes[n]=apuntes[n]||{r:[]}).kg=+v||0}
const ultimo=n=>{for(let i=S.historial.length-1;i>=0;i--){const x=S.historial[i].ej.find(e=>e.n===n);if(x&&x.kg)return x.kg}return''};
const ZONA={piernas:['🦵','#ffa24c'],pecho:['🛡️','#ff5d8f'],espalda:['🦅','#4fd1ff'],hombros:['🗿','#b48cff'],brazos:['💪','#ccff44'],abdomen:['🔥','#ffd43b'],cardio:['⚡','#37e6a0']};
const FRASES=['Hoy sumas, aunque sean 10 minutos.','La constancia gana a la perfección.','Tu yo de mañana te lo va a agradecer.','Una serie más cerca de tu meta.','Empieza fuerte y termina orgulloso.','No hace falta ganas, hace falta empezar.'];
let hechas={},total=0;
function racha(){const sem=i=>S.historial.some(h=>{const e=(Date.now()-new Date(h.f))/6048e5;return e>=i&&e<i+1});let i=sem(0)?0:1,n=0;while(sem(i)){n++;i++}return n}
function pone(t){tiempo=t;limpiaSesion();render()}
function serie(b,id,desc){hechas[id]=!hechas[id];b.classList.toggle('on',hechas[id]);b.closest('.ej').classList.toggle('fin',[...b.parentNode.children].every(x=>x.classList.contains('on')));avance();if(hechas[id]){navigator.vibrate&&navigator.vibrate(30);if(desc)descanso(desc)}}
function avance(){const n=Object.values(hechas).filter(Boolean).length,p=total?Math.round(n/total*100):0;$('#av').style.width=p+'%';$('#avt').textContent=p===100?'¡Completado! 🎉':p>=50?`${p}% · ¡ya queda menos!`:`${p}% completado`}
function calentamiento(r){const pierna=r.items.some(x=>x.e.z==='piernas'),torso=r.items.some(x=>['pecho','espalda','hombros','brazos'].includes(x.e.z));
 return[`${r.calienta>3?'2 min':'1 min'} de marcha o paso lateral para entrar en calor`,'10 círculos de brazos adelante y 10 atrás',pierna&&'10 sentadillas suaves y 10 puentes de glúteo',torso&&'10 flexiones en pared y 10 aperturas sin peso',S.modo==='Fuerza'&&'Antes de los dos primeros ejercicios, 1 serie ligera de cada uno'].filter(Boolean)}
const ESTIRA=['Cuádriceps de pie, 30 s por pierna','Isquios con la pierna estirada, 30 s por pierna','Pecho en el marco de una puerta, 30 s por lado','Espalda en postura del niño, 40 s','Respira despacio 1 minuto'];

const fotos=e=>e.img!==undefined?`<div class="fotos">${['Inicio','Final'].map((n,k)=>`<figure><img src="img/${e.img}_${k}.jpg" alt="${n}: ${e.n}" loading="lazy"><figcaption>${n}</figcaption></figure>`).join('')}</div>`:'';
function tarjeta(x,i,r){const e=x.e,z=ZONA[e.z],circ=r.modo!=='Fuerza',v=circ?'vueltas':'series';
 const dosis=r.modo==='HIIT'?`${x.series} vueltas · ${x.reps}`:`${x.series} ${circ?'vueltas':'series'} × ${x.reps} ${x.seg?'segundos':'reps'}`;
 return `<div class="ej" style="--z:${z[1]};animation-delay:${i*60}ms">${x.bloque?`<span class="chip">${x.bloque}</span>`:''}<div class="cab"><i>${z[0]}</i><div><b>${e.n}</b><small>${e.z} · ${dosis}</small></div></div>${fotos(e)}<p class="s">${e.t}${NOTA[e.n]?' '+NOTA[e.n]:''}</p><p class="s">🎯 ${x.nota}${x.sup?`<br>🔁 ${x.sup}`:r.modo==='Fuerza'?`<br>⏳ Descansa ${x.desc} s`:''}</p>
 <div class="series">${Array.from({length:x.series},(_,j)=>`<button class="${hechas[i+'-'+j]?'on':''}" onclick="serie(this,'${i}-${j}',${r.modo==='HIIT'?0:x.desc})">${j+1}</button>`).join('')}</div>
 ${x.seg&&r.modo!=='HIIT'?`<button onclick="cronometro(${+x.reps.split('-').pop()})">⏱️ Cronómetro ${x.reps.split('-').pop()} s</button><br>`:''}
 ${r.modo==='HIIT'?'':`<small>${x.seg?'Segundos aguantados':'Repeticiones hechas'} en cada ${circ?'vuelta':'serie'}</small><div class="f">${Array.from({length:x.series},(_,j)=>`<input type="number" inputmode="numeric" placeholder="S${j+1}" aria-label="${v} ${j+1}" value="${apuntes[e.n]?.r[j]||''}" oninput="anota('${e.n}',${j},this.value)">`).join('')}</div>`}
 ${['mancuernas','banco'].includes(e.m)?`<select onchange="anotaKg('${e.n}',this.value)"><option value="">Peso usado (kg)</option>${[...new Set([...pesos(2),...pesos(1)])].sort((a,b)=>a-b).map(p=>`<option ${p===(apuntes[e.n]?.kg??ultimo(e.n))?'selected':''}>${p}</option>`).join('')}</select>`:''}
 ${r.modo==='HIIT'?'':`<p class="s">${reto(x)}</p>`}
 <select onchange="cambiaEj(${i},this.value)" aria-label="Cambiar ejercicio"><option value="">🔄 Cambiar este ejercicio…</option>${disponibles().filter(y=>!r.items.some(q=>q.e===y)&&(r.modo!=='Fuerza'||y.z!=='cardio')).sort((a,b)=>(b.z===e.z)-(a.z===e.z)).map(y=>`<option value="${y.n}">${y.n} (${y.z})</option>`).join('')}</select></div>`}
function evalua(){S.ok=false;paso=PASO_EVAL;visto=-1;render();scrollTo(0,0)}
function hoyV(){
 const t=tiempo||S.min,r=rutina(t),sem=S.historial.filter(h=>Date.now()-new Date(h.f)<6048e5).length,pc=Math.min(100,sem/S.dias*100),f=r.final;
 total=r.items.reduce((a,x)=>a+x.series,0)+(f?1:0)+(r.suave?1:0);
 return `<div class="heroe"><div><small>Hola, ${esc(S.nombre||'atleta')} 👋</small><h1>${FRASES[(new Date().getDate()+S.historial.length)%FRASES.length]}</h1><span class="chip">🔥 ${racha()} semanas seguidas</span><span class="chip">🏅 ${S.historial.length} entrenos</span></div><div class="aro" style="--p:${pc}"><b>${sem}/${S.dias}</b><small>semana</small></div></div>
 ${S.exp?'':`<div class="c"><b>📋 Haz tu evaluación</b><p class="s">Son 7 preguntas (experiencia, test físico, prioridades, estilo y salud) para ajustar el plan a ti.</p><button class="p" onclick="evalua()">Empezar evaluación</button></div>`}
 ${cuidado()?'<div class="c">⚠️ Has marcado un aviso de salud: consulta con tu médico antes de entrenar fuerte. El plan queda en Suave.</div>':''}
 <h2>🧭 Tipo de entrenamiento</h2><div class="tira tres cuatro">${Object.entries(MODOS).map(([n,x])=>`<button class="${S.modo===n?'on':''}" onclick="ponModo('${n}')"><b>${x.ic}</b>${n}<small>${x.d}</small></button>`).join('')}</div>
 ${S.modo==='Fuerza'&&!S.zonas.length?`<h2>📅 Sesión de hoy · semana ${FASES[fase()][0].toLowerCase()}</h2><div class="zonas">${[...new Set(semana())].map(k=>`<button class="${r.clave===k?'on':''}" onclick="ponDia('${k}')">${DIAS[k].n}</button>`).join('')}</div>`:''}
 ${S.modo==='Técnicas'?selectorTec(r):''}
 <h2>🎯 ¿Qué quieres trabajar?</h2><div class="zonas"><button class="${S.zonas.length?'':'on'}" onclick="zona()">📅 Según plan</button>${ZONAS.map(z=>`<button class="${S.zonas.includes(z)?'on':''}" onclick="zona('${z}')">${ZONA[z][0]} ${z}</button>`).join('')}</div>
 <h2>🎚️ ¿Cómo quieres entrenar hoy?</h2><div class="tira tres">${Object.entries(INTEN).map(([n,x])=>`<button class="${inten()===n?'on':''}" onclick="ponInten('${n}')"><b>${x.ic}</b>${n}<small>${x.d}</small></button>`).join('')}</div>
 <h2>⏱️ ¿Cuánto tiempo tienes?</h2><div class="tira">${[10,15,20,30,45,60,75,90].map(m=>`<button class="${t===m?'on':''}" onclick="pone(${m})"><b>${m}</b><small>min</small></button>`).join('')}</div>
 <input type="number" min="8" max="150" placeholder="Otros minutos" onchange="pone(Math.max(8,Math.min(150,+this.value||S.min)))">
 <div class="modo"><i>${MODOS[r.modo].ic}</i><div><b>${r.titulo} · unos ${r.usa} min de ${t}</b><small>${r.calienta} min calentando · ${r.items.length} ${r.modo==='Técnicas'?'bloques guiados · 90 s entre bloques':`ejercicios · ${r.items.reduce((a,x)=>a+x.series,0)} series en total`}${f?` · final de ${f.min} min`:''}${r.suave?` · ${r.suave.min} min de cardio suave`:''}${r.frio?` · ${r.frio} min estirando`:''}</small></div></div>
 <details class="c"><summary>🔥 Calentamiento (${r.calienta} min)</summary><ul>${calentamiento(r).map(x=>`<li>${x}</li>`).join('')}</ul></details>
 ${r.modo==='HIIT'?'<button class="p" onclick="guia()">▶️ Empezar reloj HIIT</button>':''}
 ${r.items.length?'':'<div class="c">No hay ejercicios para esas zonas con tu material y lesiones. Marca otra zona.</div>'}
 <div class="barra"><div id="av" style="width:0"></div></div><small id="avt">Toca cada serie al terminarla</small>
 ${r.items.map((x,i)=>r.modo==='Técnicas'?tarjetaTec(x,i):tarjeta(x,i,r)).join('')}
 ${f?`<div class="ej" style="--z:#37e6a0"><span class="chip">Final quemagrasa</span><div class="cab"><i>⚡</i><div><b>${f.vueltas} vueltas · ${f.trabajo} s fuerte / ${f.pausa} s pausa</b><small>${f.min} minutos</small></div></div>${f.lista.map(e=>`<p><b>${e.n}</b><br><small>${e.t}</small></p>${fotos(e)}`).join('')}<button class="p" onclick="guia()">▶️ Reloj del final</button><div class="series"><button class="${hechas['f-0']?'on':''}" onclick="serie(this,'f-0',0)">✓</button></div></div>`:''}
 ${r.suave?`<div class="ej" style="--z:#37e6a0"><div class="cab"><i>⚡</i><div><b>${r.suave.e.n}</b><small>${r.suave.min} minutos a ritmo cómodo</small></div></div>${fotos(r.suave.e)}<div class="series"><button class="${hechas['s-0']?'on':''}" onclick="serie(this,'s-0',0)">✓</button></div></div>`:''}
 ${r.frio?`<details class="c"><summary>🧘 Estiramientos (${r.frio} min)</summary><ul>${ESTIRA.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:''}
 <p class="s">Dolor agudo, mareo o presión en el pecho: para.</p><div id="t" onclick="tocaReloj()"></div>
 <button class="p" onclick="termina()">Terminar entrenamiento 🏁</button>`}
function termina(){const t=tiempo||S.min,r=rutina(t);S.historial=[...S.historial,{f:new Date().toISOString(),min:t,inten:inten(),modo:S.modo,...(r.modo==='Fuerza'&&!S.zonas.length?{plan:r.clave}:{}),ej:r.items.map(({e,seg})=>{const x=apuntes[e.n]||{r:[]};return{n:e.n,seg,kg:x.kg??(e.m==='mancuernas'?+ultimo(e.n)||0:0),reps:Array.from(x.r,v=>v||0)}})}];S.diaSel='';tiempo=null;hechas={};cambios={};apuntes={};para();vista='progreso';guarda();render();scrollTo(0,0);fiesta()}

/* ===== Pestaña Mi plan ===== */
function consejos(){const m=metas(),f=S.sexo==='Femenino',c=[];
 c.push(['📈 Cómo progresar','Apunta cada serie. Cuando llegues al máximo del rango en todas, sube peso o pasa a una variante más difícil. Sin eso, el cuerpo no tiene motivo para cambiar.']);
 c.push(['🍗 Proteína y comida',`Tu objetivo orientativo: ${m.k} kcal y ${m.p} g de proteína al día, repartidos en 3 a 5 tomas. La pestaña Comida lo calcula en gramos.`]);
 c.push(['😴 Descanso','Duerme de 7 a 9 horas y deja al menos 48 horas antes de volver a cargar fuerte el mismo músculo.']);
 c.push(['🚶 Fuera del entreno','Caminar a diario (por ejemplo 7.000 a 10.000 pasos) ayuda mucho a perder grasa sin restar fuerza.']);
 if(S.metas.includes('Ganar músculo'))c.push(['💪 Ritmo realista de músculo',`Subir alrededor de ${f?'0,1 a 0,25':'0,25 a 0,5'} % de tu peso por semana es buen ritmo. Si no te mueves en 3 semanas, come un poco más.`]);
 if(S.metas.includes('Perder grasa'))c.push(['🔥 Perder grasa sin perder músculo','Apunta a bajar entre 0,5 y 1 % de tu peso por semana. Más rápido suele costar músculo y energía.']);
 c.push(['🥄 Suplementos','La creatina monohidrato (3 a 5 g al día) es de los pocos con buen respaldo. Si tienes problemas de riñón, tomas medicación o hay embarazo, consulta antes.']);
 if(['mancuernas','banco'].some(x=>S.material.includes(x))&&Math.max(...pesos(1))<(f?14:22))c.push(['🏋️ Tu siguiente compra','Tu peso máximo se te quedará corto para piernas y espalda. Más discos o una barra de dominadas es lo que más rendimiento te dará.']);
 return c}
function planV(){const s=semana(),h=hechosPlan();
 return `<h1>🗺️ Mi plan</h1>${S.exp?`<div class="c"><b>Nivel: ${S.nivel}</b><br><small>${S.dias} días por semana · estilo ${S.estilo||'Mixto'} · prioridad: ${focos().join(', ')}<br>Test: ${S.flex} flexiones · ${S.sent} sentadillas · ${S.planchaS} s de plancha</small><br><button onclick="evalua()">Repetir evaluación</button></div>`:'<button class="p" onclick="evalua()">Hacer mi evaluación</button>'}
 <h2>Tu semana</h2>${s.map((k,i)=>`<div class="c"><b>Día ${i+1} · ${DIAS[k].n}</b>${k===diaToca()&&i===h%s.length?' <span class="chip">Te toca</span>':''}</div>`).join('')}
 <h2>Ciclo de 4 semanas</h2>${FASES.map(([n,d],i)=>`<div class="c" style="${i===fase()?'border:2px solid var(--acento)':''}"><b>Semana ${i+1}: ${n}</b><br><small>${d}</small></div>`).join('')}<p class="s">Avanzas de semana al completar tus ${S.dias} sesiones del plan. Cada ciclo rota algunos ejercicios.</p>
 ${academia()}<h2>Consejos para ti</h2>${consejos().map(([t,d])=>`<details class="c"><summary>${t}</summary><p>${d}</p></details>`).join('')}`}

cargaProductos();pinta();render();buscaVersion();
