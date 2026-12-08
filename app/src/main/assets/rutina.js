/* ===== Plan de entrenamiento ===== */
const INTEN={Suave:{ic:'🌤️',d:'Lejos del límite'},Normal:{ic:'💪',d:'A 2 reps del fallo'},Intenso:{ic:'🔥',d:'Casi al fallo'}};
const MODOS={Fuerza:{ic:'🏋️',d:'Series y descansos, siguiendo tu plan'},Calistenia:{ic:'🤸',d:'Solo tu cuerpo (y barra o goma si tienes)'},Militar:{ic:'🪖',d:'Pirámides de repeticiones y circuito duro'},Circuito:{ic:'🌀',d:'Ejercicios seguidos, por vueltas'},HIIT:{ic:'⚡',d:'Muy fuerte y pausa, con reloj'},'Técnicas':{ic:'🧪',d:'Pirámides, drop sets y otros métodos'}};
const ENFOQUES={'Músculo':{ic:'💪',d:'Casi todo el tiempo para series de fuerza. Cardio mínimo'},Equilibrado:{ic:'⚖️',d:'Músculo y un circuito final moderado'},Quemar:{ic:'🔥',d:'Músculo y un final largo para gastar más'}};
const tipos=()=>{const t=(S.tipos||[]).filter(x=>MODOS[x]);return t.length?t:MODOS[S.modo]?[S.modo]:['Fuerza','Técnicas','Circuito']};
const enfoque=()=>S.enfoque||(S.metas.includes('Perder grasa')?S.metas.includes('Ganar músculo')?'Equilibrado':'Quemar':'Músculo');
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
/* lesiones que cuentan hoy: las fijas y las intermitentes que hoy molestan */
const lesHoy=()=>S.lesiones.filter(l=>!S.aveces.includes(l)||(S.molesta[hoy()]||[]).includes(l));
function duele(l,aveces){S.aveces=S.aveces.filter(x=>x!==l).concat(aveces?[l]:[]);guarda();render()}
function hoyDuele(l){const m=S.molesta[hoy()]||[];S.molesta={[hoy()]:m.includes(l)?m.filter(x=>x!==l):[...m,l]};limpiaSesion();guarda();render()}
const cuandoDuele=()=>S.lesiones.map(l=>`<div class="c"><b>${l}: ¿cuándo te duele?</b><br><button class="${S.aveces.includes(l)?'':'on'}" onclick="duele('${l}',false)">Siempre</button><button class="${S.aveces.includes(l)?'on':''}" onclick="duele('${l}',true)">Solo a veces</button></div>`).join('');
const todosEj=()=>[...EJ,...S.misEj];
const lugarOk=e=>e.m==='gym'?S.lugar==='gym':e.m==='calle'?S.lugar!=='casa':true;
const disponibles=()=>todosEj().filter(e=>lugarOk(e)&&(['nada','gym','calle'].includes(e.m)||S.material.includes(e.m))&&(e.m!=='banco'||S.material.includes('mancuernas'))&&!e.les.some(l=>lesHoy().includes(l)));
/* qué dificultades valen y en qué orden, según nivel e intensidad */
function ordenDif(){const I=inten();if(S.nivel==='Principiante')return{Suave:[1,2],Normal:[2,1],Intenso:[2,3,1]}[I];
 if(S.nivel==='Avanzado')return{Suave:[2,1,3],Normal:[3,2,1],Intenso:[3,2,1]}[I];return{Suave:[1,2],Normal:[2,3,1],Intenso:[3,2,1]}[I]}
function apto(e){if(S.exp){if(e.n==='Flexiones en pared'&&S.flex>=8)return false;if(['Flexiones declinadas','Flexiones diamante','Flexiones en pica'].includes(e.n)&&S.flex<10)return false;if(['Flexiones','Flexiones abiertas'].includes(e.n)&&S.flex<5)return false}
 if(e.n==='Sentadilla sin peso'&&S.nivel!=='Principiante'&&S.material.includes('mancuernas')&&!lesHoy().includes('Espalda'))return false;
 if(e.n==='Sentarse y levantarse de silla'&&S.nivel!=='Principiante')return false;return true}
const casero=e=>['nada','dominadas','goma','calle'].includes(e.m);
function ordena(l,giro){const pref=e=>['Calistenia','Militar'].includes(S.estilo)?(casero(e)?0:1):(S.estilo==='Pesas'?(casero(e)?1:0):0);
 const r=ordenDif().flatMap(d=>{const c=l.filter(e=>dif(e)===d).sort((a,b)=>(S.lugar==='gym'?(a.m==='gym'?0:1)-(b.m==='gym'?0:1):0)||pref(a)-pref(b)||(casero(a)?1:0)-(casero(b)?1:0)),k=c.length>2?giro%2:0;return[...c.slice(k),...c.slice(0,k)]});
 const pr=S.lugar==='gym'?e=>e.m==='gym':S.lugar==='calle'?e=>e.m==='calle':null,r2=pr?[...r.filter(pr),...r.filter(e=>!pr(e))]:r;
 return ['Calistenia','Militar'].includes(S.estilo)?r2.sort((a,b)=>pref(a)-pref(b)):r2}
function elegir(vale,zonas,cuantos){const n=S.historial.length;
 const colas=zonas.map(z=>ordenDif().flatMap(d=>{const c=vale.filter(e=>e.z===z&&dif(e)===d&&apto(e)),k=c.length?n%c.length:0;return[...c.slice(k),...c.slice(0,k)]}));
 const l=[];while(l.length<cuantos&&colas.some(c=>c.length))for(const c of colas)if(c.length&&l.length<cuantos)l.push(c.shift());return l}
const CARDIOS=['Comba','Burpees','Escaladores','Sentadilla con salto','Saltos de tijera','Boxeo al aire','Bicicleta estática','Marcha rápida en el sitio','Paso lateral con toque'];
function listaCardio(n){const I=inten(),vale=disponibles(),c=CARDIOS.map(x=>vale.find(e=>e.n===x)).filter(e=>e&&(dif(e)<3||(I!=='Suave'&&S.nivel!=='Principiante')));
 /* la comba va siempre primero si se puede; el resto rota */
 const comba=c.filter(e=>e.n==='Comba'),r=c.filter(e=>e.n!=='Comba');if(I==='Suave')r.reverse();const k=r.length?S.historial.length%Math.min(3,r.length):0;return[...comba,...r.slice(k),...r.slice(0,k)].slice(0,n)}

function item(e,i){const I=inten(),f=fase(),compuesto=i<2,fuerza=S.metas.includes('Ganar fuerza');
 let reps=porTiempo(e)?{Suave:'20-30',Normal:'30-45',Intenso:'45-60'}[I]:compuesto&&fuerza&&['mancuernas','banco','dominadas'].includes(e.m)?'5-8':casero(e)?(I==='Suave'?'8-12':'10-20'):compuesto?'8-10':'10-15';
 if(e.n==='Dominadas'||e.n==='Dominadas supinas')reps='4-10';
 const rir=f===3||I==='Suave'?'Termina cada serie pudiendo hacer 3 o 4 más.':I==='Normal'?'Termina cada serie pudiendo hacer solo 2 más.':'Termina cada serie pudiendo hacer como mucho 1 más, sin perder la técnica.';
 const a=anterior(e.n),alTope=S.lugar!=='gym'&&e.m==='mancuernas'&&a?.kg>0&&a.kg>=Math.max(...pesos(2))&&Math.min(...a.reps.filter(v=>v))>=10;if(alTope)reps='15-25';
 let tec='';if(f!==3&&I==='Intenso'&&S.nivel!=='Principiante')tec=porTiempo(e)?'Última serie: aguanta todo lo que puedas.':['mancuernas','banco'].includes(e.m)?'Última serie con descarga de peso: al llegar al límite, baja kilos y sigue.':'Última serie: pausa de 15 s al llegar al límite y saca unas reps más.';
 else if(f===2&&I!=='Suave')tec='Baja en 3 segundos y haz una pausa abajo.';
 else if(casero(e)&&!porTiempo(e)&&I!=='Suave')tec='Si pasas de 20 reps, baja en 3 segundos.';
 return{e,reps,seg:porTiempo(e),nota:rir+(tec?' '+tec:'')+(alTope?' Ya vas al máximo de tus discos: más repeticiones y sin pausas arriba.':'')}}

function plan_fuerza(min,o={}){
 const I=inten(),ya=o.usados||new Set(),vale=disponibles().filter(e=>e.z!=='cardio'&&apto(e)&&!ya.has(e.n)&&(!o.filtro||o.filtro(e))),clave=diaToca(),dia=DIAS[clave],giro=Math.floor(hechosPlan()/(Math.max(1,S.dias)*4));
 let pats=[...(o.pats||dia.pat)];
 if(S.zonas.some(z=>z!=='cardio')){const m={pecho:['pec'],espalda:['esp'],hombros:['hom','lat'],brazos:['bic','tri'],abdomen:['core'],piernas:['rod','cad','gem']},p=S.zonas.flatMap(z=>m[z]||[]);pats=Array.from({length:10},(_,i)=>p[i%p.length])}
 else if(!o.pats){const fp=focos().flatMap(x=>FPAT[x]).filter(p=>dia.pat.includes(p));if(fp.length)pats.splice(3,0,...fp.slice(0,2))}
 const usados=new Set(),cand=[];for(const p of pats){const c=ordena(PAT[p].map(n=>vale.find(e=>e.n===n)).filter(Boolean),giro).find(e=>!usados.has(e.n));if(c){usados.add(c.n);cand.push(c)}}
 for(const e of S.misEj.map(x=>vale.find(v=>v.n===x.n)).filter(Boolean))if(!usados.has(e.n)&&cand.length<12){cand.push(e);usados.add(e.n)}
 const hueco=o.hueco??min-5,corto=hueco<=14,dr=corto?40:75,dp=corto?40:{Suave:75,Normal:60,Intenso:45}[I];
 /* los accesorios se agrupan en superseries, o en triseries si es Intenso; todo el grupo hace las mismas vueltas */
 const ini=o.todo||corto?0:I==='Suave'?99:2,g=I==='Intenso'&&S.nivel!=='Principiante'?3:2;
 const grupo=(i,n)=>{if(i<ini)return null;const j=Math.floor((i-ini)/g),a=ini+j*g,m=Math.min(g,n-a);return m<2?null:{j,a,m,desc:dp+(m===3?15:0)}};
 const unidad=(i,n)=>grupo(i,n)?ini+grupo(i,n).j:i;
 const coste=(n,v)=>{let t=0;for(let i=0;i<n;i++){const q=grupo(i,n);t+=v[unidad(i,n)]*(q?50+q.desc/q.m:40+dr)/60}return t};
 const igual=(n,k)=>Array(12).fill(k);
 let base=hueco>=14&&fase()!==3?3:2,n=Math.min(cand.length,hueco<=8?3:hueco<=14?4:hueco<=22?5:hueco<=35?6:hueco<=55?7:8);
 /* mejor menos ejercicios con 3 series que muchos con 2 */
 while(n>3&&coste(n,igual(n,base))>hueco)n--;
 while(base>1&&coste(n,igual(n,base))>hueco)base--;
 while(n>0&&coste(n,igual(n,base))>hueco)n--;
 const v=igual(n,base),principiante=S.nivel==='Principiante'||I==='Suave';
 const tope=u=>Math.max(base,(u<2?(principiante?3:I==='Intenso'?5:4):(principiante?3:4))-(fase()===3?1:0));
 const sube=()=>{for(let k=base+1;k<=5;k++)for(let i=0;i<n;i++){const u=unidad(i,n);if(v[u]===k-1&&k<=tope(u)){v[u]++;if(coste(n,v)>hueco)v[u]--}}};
 sube();while(n&&n<Math.min(10,cand.length)&&coste(n+1,v)<=hueco){n++;sube()}
 const elegidos=cand.slice(0,n);
 const items=elegidos.map((c,i)=>{const e=c,q=grupo(i,n),ult=q&&i===q.a+q.m-1;
  return{...item(e,i),orig:c.n,series:v[unidad(i,n)],desc:!q?dr:ult?q.desc:0,bloque:!q?(i<2&&!corto?'Principal':'Accesorio'):'',
   grp:q?`${o.sec||'F'}${q.j}`:'',gnom:q?`${q.m===3?'Triserie':'Superserie'} ${String.fromCharCode(65+q.j)}`:'',gdesc:q?.desc,pos:q?i-q.a+1:0,sup:!q?'':ult?`Último: ahora descansa ${q.desc} s y vuelve al 1`:'Sin descanso: pasa al siguiente'}});
 return{clave,titulo:S.zonas.length?'Sesión a medida':dia.n,items,coste:coste(n,v)}
}
function plan_vueltas(min){
 const I=inten(),modo=S.modo,vale=disponibles();
 let zonas=ZONAS.filter(z=>S.zonas.includes(z));if(!zonas.length)zonas=modo==='HIIT'?['cardio','piernas','pecho','abdomen','espalda']:['piernas','pecho','espalda','cardio','hombros','abdomen','brazos'];
 const w=min<=15?3:5,desc={Suave:90,Normal:60,Intenso:45}[I],r=desc/60;
 let hueco=min-w,extra=0;if(modo==='HIIT'&&hueco>30){extra=hueco-30;hueco=30}
 const cuantos=min<=12?3:min<=20?5:min<=40?6:min<=60?8:9,l=elegir(vale,zonas,cuantos),k=Math.max(1,l.length),orig=l.map(e=>e.n);
 l.forEach((e,i)=>{const x=vale.find(v=>v.n===cambios[e.n]);if(x&&!l.includes(x))l[i]=x});
 const series=Math.max(1,Math.min(modo==='HIIT'?6:7,Math.floor((hueco+r)/(k+r)))),usado=series*k+(series-1)*r;
 const [trabajo,pausa]=modo==='HIIT'?{Suave:[20,40],Normal:[30,30],Intenso:[40,20]}[I]:[40,20];
 const items=l.map((e,i)=>{const t=modo==='HIIT'||porTiempo(e);return{e,orig:orig[i],series,seg:t,reps:modo==='HIIT'?`${trabajo} s fuerte / ${pausa} s pausa`:t?{Suave:'30',Normal:'40',Intenso:'45'}[I]:{Suave:'10-12',Normal:'12-15',Intenso:'15-20'}[I],desc:i===k-1?desc:20,bloque:'',sup:'',nota:modo==='HIIT'?'Máxima calidad en cada intervalo.':'Sin parar entre ejercicios más de lo necesario.'}});
 const libre=Math.floor(extra+hueco-usado),suave=libre>=4?listaCardio(9).filter(e=>dif(e)<3).pop():null;
 return{modo,clave:'',titulo:modo,items,calienta:w,frio:0,final:null,suave:suave&&{e:suave,min:libre},series,desc,trabajo,pausa,usa:Math.round(w+usado+(suave?libre:0))}
}
/* circuito final que rellena los minutos indicados */
function circuito(min,lista,tr,pa){let l=lista;while(l.length>1&&l.length*(tr+pa)>min*60)l=l.slice(0,-1);
 const v=Math.floor(min*60/(l.length*(tr+pa)));return l.length&&v?{lista:l,trabajo:tr,pausa:pa,vueltas:v,min:Math.ceil(v*l.length*(tr+pa)/60)}:null}
const porNombre=n=>{const d=disponibles();return n.map(x=>d.find(e=>e.n===x)).filter(e=>e&&(inten()!=='Suave'||dif(e)<3)&&(S.nivel!=='Principiante'||dif(e)<3))};
function quemar(usados){const l=[...listaCardio(3),...porNombre(['Sentadilla con salto','Sentadilla sin peso','Flexiones','Flexiones inclinadas','Escaladores','Abdominales cortos','Puente de glúteo','Boxeo al aire','Superman','Plancha sobre antebrazos','Marcha rápida en el sitio'])];return[...new Set(l)].filter(e=>!usados.has(e.n)).slice(0,5)}
const apto2=e=>e.n==='Sentadilla sin peso'||(e.n==='Sentarse y levantarse de silla'&&S.nivel==='Principiante')||apto(e);
function bloquesMil(libre,usados,max){const I=inten(),pico=Math.max(3,{Principiante:5,Intermedio:7,Avanzado:10}[S.nivel]-(I==='Suave'?2:0));
 const grupos=[['Flexiones declinadas','Flexiones','Flexiones inclinadas','Flexiones en pared'],['Sentadilla sin peso','Sentarse y levantarse de silla'],['Abdominales cortos','Elevación de piernas tumbado','Bicho muerto'],['Dominadas','Remo sentado con goma','Superman'],['Fondos en silla','Flexiones diamante','Flexiones abiertas'],['Puente de glúteo','Abducción con goma de tela']];
 const items=[],propios=new Set(usados);let seg=0;
 for(const g of grupos){if(items.length>=max)break;if(S.zonas.length&&!porNombre(g).some(e=>S.zonas.includes(e.z)))continue;const c=porNombre(g).filter(e=>apto2(e)&&!propios.has(e.n))[0];if(!c)continue;
  const e=c,hueco=libre-seg-(items.length?90:0);let p=pico;while(p>=3&&durPasos(TEC.militar.f(p))>hueco)p--;if(p<3)continue;
  const pasos=TEC.militar.f(p),d=durPasos(pasos);seg+=d+(items.length?90:0);propios.add(e.n);items.push({e,orig:c.n,k:'militar',n:p,pasos,series:1,seg:false,min:Math.ceil(d/60)})}
 return{items,seg}}
/* los cambios a mano se aplican sobre la sesión ya montada */
function cambiados(l){const d=disponibles(),puestos=new Set(l.map(x=>x.e.n));return l.map((x,i)=>{const e=d.find(y=>y.n===cambios[x.orig]);if(!e||puestos.has(e.n))return x;puestos.add(e.n);
 if(x.k)return{...x,e};const n=item(e,i);return{...x,e,reps:n.reps,seg:n.seg,nota:n.nota}})}
/* sesión compuesta: combina los tipos elegidos y reparte el tiempo según el enfoque */
function plan_combo(min){
 const t=tipos(),enf=enfoque(),I=inten(),w=min<=20?3:5,frio=enf==='Músculo'&&min>=45?3:0,R=min-w-frio;
 const musculo=['Fuerza','Calistenia','Técnicas','Militar'].filter(x=>t.includes(x)),aero=t.filter(x=>x==='Circuito'||x==='HIIT');
 let fin=0;if(aero.length||enf!=='Músculo'||t.includes('Militar'))fin={'Músculo':aero.length?.12:.1,Equilibrado:.22,Quemar:.35}[enf]*R;
 fin=fin?Math.round(Math.max(3,Math.min({'Músculo':8,Equilibrado:12,Quemar:20}[enf],fin))):0;if(R-fin<4)fin=0;
 const M=R-fin,peso={Fuerza:enf==='Músculo'?3:2,Calistenia:2,'Técnicas':1.3,Militar:1.3},total=musculo.reduce((a,x)=>a+peso[x],0);
 const usados=new Set(),partes={},omitidos=[];let gastado=0,pendiente=total;
 /* los bloques guiados van primero en el cálculo: la fuerza absorbe lo que sobre */
 for(const x of ['Militar','Técnicas','Calistenia','Fuerza'].filter(x=>musculo.includes(x))){
  const quedan=M-gastado,cuota=x===['Militar','Técnicas','Calistenia','Fuerza'].filter(y=>musculo.includes(y)).pop()?quedan:quedan*peso[x]/pendiente;pendiente-=peso[x];
  const margen=Object.keys(partes).length?1.5:0;let p;
  if(x==='Fuerza'||x==='Calistenia'){const cali=x==='Calistenia';p=plan_fuerza(min,{hueco:Math.max(0,cuota-margen),usados,sec:x[0],todo:cali&&I!=='Suave',filtro:cali?e=>['nada','dominadas','goma'].includes(e.m):null,pats:cali&&!S.zonas.length?'pec esp rod hom cad core tri esp pec core'.split(' '):null});p.min=p.coste}
  else{const libre=Math.floor((cuota-margen)*60);p=x==='Militar'?bloquesMil(libre,usados,musculo.length>1?3:6):bloquesTec(libre,usados,'mix',musculo.length>1?3:8);p.min=p.seg/60}
  if(!p.items.length){omitidos.push(x);continue}
  p.items.forEach(i=>usados.add(i.e.n));partes[x]=p;gastado+=p.min+margen}
 const items=cambiados(musculo.filter(x=>partes[x]).flatMap(x=>partes[x].items.map(i=>({...i,sec:x}))));
 /* el final recoge los minutos sobrantes sin pasar de su tope */
 if(fin)fin=Math.min(enf==='Quemar'||t.join()==='Militar'?20:15,Math.floor(fin+Math.max(0,M-gastado)));
 const hiit=aero.includes('HIIT'),[tr,pa]=hiit?{Suave:[30,30],Normal:[35,25],Intenso:[40,20]}[I]:{Suave:[30,30],Normal:[35,20],Intenso:[40,20]}[I];
 const final=fin?circuito(fin,quemar(usados),tr,pa):null;
 const nombre=musculo.length===1&&partes.Fuerza?partes.Fuerza.titulo:t.join(' + ');
 return{modo:'Combo',clave:partes.Fuerza?.clave||'',titulo:nombre,items,calienta:w,frio,final,omitidos,usa:Math.min(min,Math.ceil(w+gastado+(final?final.min:0)+frio))}}
const rutina=min=>{const t=tipos();if(t.length===1&&(t[0]==='Circuito'||t[0]==='HIIT')){S.modo=t[0];return plan_vueltas(min)}return plan_combo(min)};
function cambiaEj(i,n){const x=rutina(tiempo||S.min).items[i];cambios[x.orig||i]=n;for(const k in hechas)if(k.startsWith(i+'-'))delete hechas[k];render()}
function limpiaSesion(){hechas={};cambios={};para()}
function ponInten(v){if(cuidado())return alert('Por lo que marcaste en salud, entrena en Suave hasta que un médico te dé el visto bueno. Puedes cambiarlo en Ajustes > Editar mis datos.');S.inten={...S.inten,[hoy()]:v};abierto='';limpiaSesion();guarda();render()}
function ponEnfoque(v){S.enfoque=v;abierto='';limpiaSesion();guarda();render()}
function mixto(){S.tipos=['Fuerza','Técnicas','Circuito'];limpiaSesion();guarda();render()}
function ponModo(v){const t=tipos(),n=t.includes(v)?t.filter(x=>x!==v):[...t,v];if(!n.length)return;S.tipos=n;S.modo=n[0];limpiaSesion();guarda();render()}
function ponDia(k){S.diaSel=k;abierto='';limpiaSesion();guarda();render()}
function zona(z){limpiaSesion();if(z){marca('zonas',z)}else{S.zonas=[];guarda();render()}}
function para(){clearInterval(reloj);coach=null;window.Android?.pantalla?.(false);if($('#t'))$('#t').textContent=''}
/* reloj guiado de intervalos */
function guia(){const r=rutina(tiempo||S.min),pasos=[['Prepárate',10]],f=r.final;
 const lista=f?f.lista:r.items.map(x=>x.e),v=f?f.vueltas:r.series,tr=f?f.trabajo:r.trabajo,pa=f?f.pausa:r.pausa;
 for(let k=0;k<v;k++){lista.forEach((e,i)=>{pasos.push([`🔥 ${e.n} · vuelta ${k+1}/${v}`,tr]);pasos.push([`😮‍💨 Pausa${lista[i+1]?' · ahora '+lista[i+1].n:''}`,pa])});if(!f&&k<v-1)pasos.push(['💧 Descanso entre vueltas',r.desc])}
 reloj_pasos(pasos,'¡Intervalos completados! 🎉')}
function reloj_pasos(pasos,fin_txt){clearInterval(reloj);window.Android?.pantalla?.(true);let p=0,fin=Date.now()+pasos[0][1]*1000;
 const id=fin,f=()=>{if(Date.now()>=fin){p++;navigator.vibrate&&navigator.vibrate([200,100,200]);if(p>=pasos.length){para();entra('fin');if($('#t'))$('#t').textContent=fin_txt;return}fin+=pasos[p][1]*1000;entra(tipoPaso(pasos[p][0]))}
  const q=Math.ceil((fin-Date.now())/1000);if(q<pasos[p][1])segundo(q,id+'-'+p);
  if($('#t'))$('#t').textContent=`${pasos[p][0]} · ${Math.max(0,Math.ceil((fin-Date.now())/1000))} s (toca para parar)`};f();reloj=setInterval(f,250)}
const cronometro=s=>reloj_pasos([['Colócate',5],['¡Aguanta! 💥',s]],'¡Hecho! ✅');
const anterior=n=>{for(let i=S.historial.length-1;i>=0;i--){const x=S.historial[i].ej.find(e=>e.n===n);if(x&&x.reps?.some(v=>v))return x}};
function reto(x){const e=x.e,a=anterior(e.n),u=x.seg?'s':'reps';if(!a)return x.seg?'Primera vez: apunta los segundos y la próxima los superas.':'Primera vez: apunta tus repeticiones y la próxima las superas.';
 const h=a.reps.filter(v=>v),top=+x.reps.split('-').pop(),txt=`Última vez: ${h.join(' / ')} ${u}${a.kg?' con '+a.kg+' kg':''}.`;
 if(inten()==='Suave'||fase()===3)return txt+' Hoy sin buscar marca.';
 if(h.every(v=>v>=top)){const s=['mancuernas','gym'].includes(e.m)&&a.kg>0&&kgLista().find(p=>p>a.kg);return txt+(s?` 🎯 Prueba ${s} kg si controlas la técnica.`:x.seg?' 🎯 Suma 5 segundos.':' 🎯 Baja más lento o pasa a una variante más difícil.')}
 return txt+(x.seg?' 🎯 Suma 5 segundos en alguna serie.':' 🎯 Suma 1 repetición en alguna serie.')}
function anota(n,j,v){(apuntes[n]=apuntes[n]||{r:[]}).r[j]=+v||0}
function anotaKg(n,v){(apuntes[n]=apuntes[n]||{r:[]}).kg=+v||0}
const ultimo=n=>{for(let i=S.historial.length-1;i>=0;i--){const x=S.historial[i].ej.find(e=>e.n===n);if(x&&x.kg)return x.kg}return''};
const ZONA={piernas:['🦵','#ffa24c'],pecho:['🛡️','#ff5d8f'],espalda:['🦅','#4fd1ff'],hombros:['🗿','#b48cff'],brazos:['💪','#ccff44'],abdomen:['🔥','#ffd43b'],cardio:['⚡','#37e6a0']};
const FRASES=['Hoy sumas, aunque sean 10 minutos.','La constancia gana a la perfección.','Tu yo de mañana te lo va a agradecer.','Una serie más cerca de tu meta.','Empieza fuerte y termina orgulloso.','No hace falta ganas, hace falta empezar.'];
let hechas={},total=0;
function racha(){const sem=i=>S.historial.some(h=>{const e=(Date.now()-new Date(h.f))/6048e5;return e>=i&&e<i+1});let i=sem(0)?0:1,n=0;while(sem(i)){n++;i++}return n}
function pone(t){tiempo=t;abierto='';limpiaSesion();render()}
function serie(b,id,desc){hechas[id]=!hechas[id];b.classList.toggle('on',hechas[id]);b.closest('.ej').classList.toggle('fin',[...b.parentNode.children].every(x=>x.classList.contains('on')));avance();if(hechas[id]){navigator.vibrate&&navigator.vibrate(30);if(desc)descanso(desc)}}
function avance(){const n=Object.values(hechas).filter(Boolean).length,p=total?Math.round(n/total*100):0;$('#av').style.width=p+'%';$('#avt').textContent=p===100?'¡Completado! 🎉':p>=50?`${p}% · ¡ya queda menos!`:`${p}% completado`}
function calentamiento(r){const pierna=r.items.some(x=>x.e.z==='piernas'),torso=r.items.some(x=>['pecho','espalda','hombros','brazos'].includes(x.e.z));
 return[`${r.calienta>3?'2 min':'1 min'} de marcha o paso lateral para entrar en calor`,'10 círculos de brazos adelante y 10 atrás',pierna&&'10 sentadillas suaves y 10 puentes de glúteo',torso&&'10 flexiones en pared y 10 aperturas sin peso',tipos().includes('Fuerza')&&'Antes de los dos primeros ejercicios, 1 serie ligera de cada uno'].filter(Boolean)}
const ESTIRA=['Cuádriceps de pie, 30 s por pierna','Isquios con la pierna estirada, 30 s por pierna','Pecho en el marco de una puerta, 30 s por lado','Espalda en postura del niño, 40 s','Respira despacio 1 minuto'];

const fotos=e=>e.img===undefined?'':e.n==='Burpees'?`<div class="fotos una"><figure><img src="img/${e.img}_1.jpg" alt="${e.n}" loading="lazy"><figcaption>Secuencia: de pie, agáchate, plancha, agáchate y salta</figcaption></figure></div>`:SEG.includes(e.n)?`<div class="fotos una"><figure><img src="img/${e.img}_1.jpg" alt="${e.n}" loading="lazy"><figcaption>🧊 Estático: aguanta en esta posición</figcaption></figure></div>`:`<div class="fotos">${['Inicio','Final'].map((n,k)=>`<figure><img src="img/${e.img}_${k}.jpg" alt="${n}: ${e.n}" loading="lazy"><figcaption>${n}</figcaption></figure>`).join('')}</div>`;
function tarjeta(x,i,r){const e=x.e,z=ZONA[e.z],circ=['Circuito','HIIT'].includes(r.modo)||!!x.grp,v=circ?'vueltas':'series';
 const dosis=r.modo==='HIIT'?`${x.series} vueltas · ${x.reps}`:`${x.series} ${circ?'vueltas':'series'} × ${x.reps} ${x.seg?'segundos':'reps'}`;
 return `<div class="ej" style="--z:${z[1]};animation-delay:${i*60}ms">${x.pos?`<span class="chip paso">Ejercicio ${x.pos} de la ${x.gnom.replace(/^./,c=>c.toLowerCase())}</span>`:x.bloque?`<span class="chip">${x.bloque}</span>`:''}<div class="cab"><i>${z[0]}</i><div><b>${e.n}</b><small>${e.z} · ${dosis}</small></div></div>${fotos(e)}<p class="s">${e.t}${NOTA[e.n]?' '+NOTA[e.n]:''}</p><p class="s">🎯 ${x.nota}${x.sup?`<br>🔁 ${x.sup}`:!circ?`<br>⏳ Descansa ${x.desc} s`:''}</p>
 <div class="series">${Array.from({length:x.series},(_,j)=>`<button class="${hechas[i+'-'+j]?'on':''}" onclick="serie(this,'${i}-${j}',${r.modo==='HIIT'?0:x.desc})">${j+1}</button>`).join('')}</div>
 ${x.seg&&r.modo!=='HIIT'?`<button onclick="cronometro(${+x.reps.split('-').pop()})">⏱️ Cronómetro ${x.reps.split('-').pop()} s</button><br>`:''}
 ${r.modo==='HIIT'?'':`<small>${x.seg?'Segundos aguantados':'Repeticiones hechas'} en cada ${circ?'vuelta':'serie'}</small><div class="f">${Array.from({length:x.series},(_,j)=>`<input type="number" inputmode="numeric" placeholder="S${j+1}" aria-label="${v} ${j+1}" value="${apuntes[e.n]?.r[j]||''}" oninput="anota('${e.n}',${j},this.value)">`).join('')}</div>`}
 ${['mancuernas','banco','gym'].includes(e.m)&&(e.m!=='gym'||e.z!=='cardio')?`<select onchange="anotaKg('${e.n}',this.value)"><option value="">Peso usado (kg)</option>${kgLista().map(p=>`<option ${p===(apuntes[e.n]?.kg??ultimo(e.n))?'selected':''}>${p}</option>`).join('')}</select>`:''}
 ${r.modo==='HIIT'?'':`<p class="s">${reto(x)}</p>`}
 <select onchange="cambiaEj(${i},this.value)" aria-label="Cambiar ejercicio"><option value="">🔄 Cambiar este ejercicio…</option>${disponibles().filter(y=>!r.items.some(q=>q.e===y)&&(x.sec!=='Calistenia'||['nada','dominadas','goma'].includes(y.m))&&(['Circuito','HIIT'].includes(r.modo)||y.z!=='cardio')).sort((a,b)=>(b.z===e.z)-(a.z===e.z)).map(y=>`<option value="${y.n}">${y.n} (${y.z})</option>`).join('')}</select></div>`}
function evalua(){S.ok=false;paso=PASO_EVAL;visto=-1;render();scrollTo(0,0)}
let abierto='';
function abre(k){abierto=abierto===k?'':k;render()}
const dolorHoy=()=>{const l=S.lesiones.filter(x=>S.aveces.includes(x));return l.length?`<div class="c"><b>🩹 ¿Te molesta algo hoy?</b><p class="s">Toca solo lo que te duela. Lo demás se entrena normal.</p>${l.map(x=>`<button class="${(S.molesta[hoy()]||[]).includes(x)?'on':''}" onclick="hoyDuele('${x}')">${x}</button>`).join('')}</div>`:''};
const fila_=(k,ic,titulo,valor,cuerpo)=>`<div class="sel ${abierto===k?'abierta':''}"><button class="cabsel" aria-expanded="${abierto===k}" onclick="abre('${k}')"><i>${ic}</i><span><small>${titulo}</small><b>${valor}</b></span><em>${abierto===k?'▲':'▼'}</em></button>${abierto===k?`<div class="opc">${cuerpo}</div>`:''}</div>`;
const opcion=(on,accion,titulo,d)=>`<button class="op2 ${on?'on':''}" onclick="${accion}"><b>${titulo}</b>${d?`<small>${d}</small>`:''}</button>`;
function eligeEntreno(r,t){const z=S.zonas;return `<h2>Elige y empieza</h2>
 ${fila_('modo',MODOS[tipos()[0]].ic,'Entrenos (puedes combinar varios)',tipos().join(' + '),'<p class="s">Toca para añadir o quitar.</p>'+Object.entries(MODOS).map(([n,x])=>opcion(tipos().includes(n),`ponModo('${n}')`,(tipos().includes(n)?'✅ ':'⬜ ')+x.ic+' '+n,x.d)).join('')+'<button onclick="mixto()">🎲 Mixto: fuerza + técnicas + circuito</button><button class="p" onclick="abre(\'modo\')">Listo ✔</button>')}
 ${tipos().length===1&&['Circuito','HIIT'].includes(tipos()[0])?'':fila_('enf',ENFOQUES[enfoque()].ic,'Enfoque',enfoque(),Object.entries(ENFOQUES).map(([n,x])=>opcion(enfoque()===n,`ponEnfoque('${n}')`,x.ic+' '+n,x.d)).join(''))}
 ${fila_('lugar',({casa:'🏠',gym:'🏋️',calle:'🌳'})[S.lugar],'Dónde entreno',({casa:'En casa',gym:'En el gimnasio',calle:'En la calle'})[S.lugar],LUGARES.map(([k,n,d])=>opcion(S.lugar===k,`ponLugar('${k}')`,n,d)).join('')+(S.lugar==='gym'?'':'<p class="s">El material se cambia en Ajustes.</p>'))}
 ${fila_('tiempo','⏱️','Tiempo que tienes',t+' minutos',`<div class="zonas">${[10,15,20,30,45,60,75,90].map(m=>`<button class="${t===m?'on':''}" onclick="pone(${m})">${m} min</button>`).join('')}</div><input type="number" min="8" max="150" placeholder="Otros minutos" onchange="pone(Math.max(8,Math.min(150,+this.value||S.min)))">`)}
 ${fila_('inten',INTEN[inten()].ic,'Intensidad',inten(),Object.entries(INTEN).map(([n,x])=>opcion(inten()===n,`ponInten('${n}')`,x.ic+' '+n,x.d)).join(''))}
 ${tipos().includes('Fuerza')&&!z.length?fila_('dia','📅',`Sesión de tu plan · semana ${FASES[fase()][0].toLowerCase()}`,DIAS[r.clave||diaToca()].n,[...new Set(semana())].map(k=>opcion(r.clave===k,`ponDia('${k}')`,DIAS[k].n)).join('')+'<p class="s">Ya viene marcada la que te toca.</p>'):''}
 ${fila_('zonas','🎯','Parte del cuerpo',z.length?z.join(', '):'La que toca (automático)',`<div class="zonas"><button class="${z.length?'':'on'}" onclick="zona()">Automático</button>${ZONAS.map(x=>`<button class="${z.includes(x)?'on':''}" onclick="zona('${x}')">${ZONA[x][0]} ${x}</button>`).join('')}</div><button onclick="abre('zonas')">Listo ✔</button>`)}
 ${tipos().join()==='Técnicas'?fila_('tec','🧪','Método',TEC[S.tec]&&permitidas().includes(S.tec)?TEC[S.tec].n:'Mezcla automática',opcion(!permitidas().includes(S.tec),"ponTec('mix')",'🎲 Mezcla automática','Combina varios')+permitidas().map(k=>opcion(S.tec===k,`ponTec('${k}')`,TEC[k].ic+' '+TEC[k].n,TEC[k].que)).join('')):''}`}
function empiezaGrupo(key){const l=rutina(tiempo||S.min).items.map((x,i)=>({...x,i})).filter(x=>x.grp===key),v=l[0].series,pasos=[];
 for(let k=0;k<v;k++){l.forEach((x,j)=>{if(j)pasos.push(T(10,'Cambia ya a '+x.e.n));pasos.push(W(40,`Vuelta ${k+1}/${v} · ${x.e.n}: ${x.reps} ${x.seg?'s':'reps'}`))});if(k<v-1)pasos.push(T(l[0].gdesc,'💧 Descanso'))}
 para();coach={l:[T(5,'Prepárate'),...pasos],p:0,nombre:l[0].gnom,marcas:l.flatMap(x=>Array.from({length:v},(_,k)=>x.i+'-'+k))};window.Android?.pantalla?.(true);paso_tec()}
const TITSEC={Fuerza:'🏋️ Fuerza',Calistenia:'🤸 Calistenia','Técnicas':'🧪 Técnicas',Militar:'🪖 Militar'};
function lista(r){let h='',sec='';for(let i=0;i<r.items.length;i++){const x=r.items[i];if(x.sec&&x.sec!==sec){sec=x.sec;h+=`<h2 class="secc">${TITSEC[sec]}</h2>`}
 if(x.k){h+=tarjetaTec(x,i);continue}if(!x.grp){h+=tarjeta(x,i,r);continue}
 const g=[];let j=i;while(r.items[j]?.grp===x.grp&&r.items[j].sec===x.sec){g.push([r.items[j],j]);j++}i=j-1;
 h+=`<div class="grupo"><div class="gcab"><b>🔗 ${x.gnom.toUpperCase()} · ${x.series} vueltas</b><p>Haz ${g.map((_,k)=>k+1).join(' → ')} <u>seguidos, sin descansar</u>. Después descansa ${x.gdesc} s y repite.</p><ol>${g.map(([y])=>`<li>${y.e.n} · ${y.reps} ${y.seg?'s':'reps'}</li>`).join('')}</ol><button class="p" onclick="empiezaGrupo('${x.grp}')">▶️ Guíame la ${x.gnom.split(' ')[0].toLowerCase()}</button></div>${g.map(([y,k],m)=>(m?'<div class="une">⬇️ sin descanso</div>':'')+tarjeta(y,k,r)).join('')}<div class="une">🔁 descansa ${x.gdesc} s y vuelve al 1</div></div>`}
 return h}
function hoyV(){
 const t=tiempo||S.min,r=rutina(t),sem=S.historial.filter(h=>Date.now()-new Date(h.f)<6048e5).length,pc=Math.min(100,sem/S.dias*100),f=r.final;
 total=r.items.reduce((a,x)=>a+x.series,0)+(f?1:0)+(r.suave?1:0);
 return `<div class="heroe"><div><small>Hola, ${esc(S.nombre||'atleta')} 👋</small><h1>${FRASES[(new Date().getDate()+S.historial.length)%FRASES.length]}</h1><span class="chip">🔥 ${racha()} semanas seguidas</span><span class="chip">🏅 ${S.historial.length} entrenos</span></div><div class="aro" style="--p:${pc}"><b>${sem}/${S.dias}</b><small>semana</small></div></div>
 ${S.exp?'':`<div class="c"><b>📋 Haz tu evaluación</b><p class="s">Son 7 preguntas (experiencia, test físico, prioridades, estilo y salud) para ajustar el plan a ti.</p><button class="p" onclick="evalua()">Empezar evaluación</button></div>`}
 ${cuidado()?'<div class="c">⚠️ Has marcado un aviso de salud: consulta con tu médico antes de entrenar fuerte. El plan queda en Suave.</div>':''}
 ${dolorHoy()}${eligeEntreno(r,t)}
 <div class="modo"><i>${MODOS[tipos()[0]].ic}</i><div><b>${r.titulo} · unos ${r.usa} min de ${t}</b><small>${r.calienta} min calentando · ${r.items.length} ejercicios${f?` · final de ${f.min} min`:''}${r.suave?` · ${r.suave.min} min de cardio suave`:''}${r.frio?` · ${r.frio} min estirando`:''}</small></div></div>
 ${r.omitidos?.length?`<p class="s">⚠️ Con este tiempo no cabe: ${r.omitidos.join(', ')}. Sube los minutos o quita algún tipo.</p>`:''}
 ${fila_('musica','🎵','Música',audio.paused?(S.pista||'Elige tu música'):'▶ '+(S.pista||''),musicaCuerpo())}
 <button class="p" onclick="document.getElementById('entreno').scrollIntoView({behavior:'smooth'})">▶️ Empezar</button>
 <details id="entreno" class="c"><summary>🔥 Calentamiento (${r.calienta} min)</summary><ul>${calentamiento(r).map(x=>`<li>${x}</li>`).join('')}</ul></details>
 ${r.modo==='HIIT'?'<button class="p" onclick="guia()">▶️ Empezar reloj HIIT</button>':''}
 ${r.items.length?'':'<div class="c">No hay ejercicios para esas zonas con tu material y lesiones. Marca otra zona.</div>'}
 <div class="barra"><div id="av" style="width:0"></div></div><small id="avt">Toca cada serie al terminarla</small>
 ${lista(r)}
 ${f?`<div class="ej" style="--z:#37e6a0"><span class="chip">🔥 Circuito final quemagrasa</span><div class="cab"><i>⚡</i><div><b>${f.vueltas} vueltas · ${f.trabajo} s fuerte / ${f.pausa} s pausa</b><small>${f.min} minutos</small></div></div>${f.lista.map(e=>`<p><b>${e.n}</b><br><small>${e.t}</small></p>${fotos(e)}`).join('')}<button class="p" onclick="guia()">▶️ Reloj del final</button><div class="series"><button class="${hechas['f-0']?'on':''}" onclick="serie(this,'f-0',0)">✓</button></div></div>`:''}
 ${r.suave?`<div class="ej" style="--z:#37e6a0"><div class="cab"><i>⚡</i><div><b>${r.suave.e.n}</b><small>${r.suave.min} minutos a ritmo cómodo</small></div></div>${fotos(r.suave.e)}<div class="series"><button class="${hechas['s-0']?'on':''}" onclick="serie(this,'s-0',0)">✓</button></div></div>`:''}
 ${r.frio?`<details class="c"><summary>🧘 Estiramientos (${r.frio} min)</summary><ul>${ESTIRA.map(x=>`<li>${x}</li>`).join('')}</ul></details>`:''}
 ${aguaCard()}${actCard()}
 <p class="s">Dolor agudo, mareo o presión en el pecho: para.</p><div id="t" onclick="tocaReloj()"></div>
 <button class="p" onclick="termina()">Terminar entrenamiento 🏁</button>`}
function termina(){const t=tiempo||S.min,r=rutina(t);S.historial=[...S.historial,{f:new Date().toISOString(),min:t,inten:inten(),modo:tipos().join(' + '),...(r.items.some(x=>x.sec==='Fuerza')&&!S.zonas.length?{plan:r.clave}:{}),ej:r.items.map(({e,seg})=>{const x=apuntes[e.n]||{r:[]};return{n:e.n,seg,kg:x.kg??(e.m==='mancuernas'?+ultimo(e.n)||0:0),reps:Array.from(x.r,v=>v||0)}})}];S.diaSel='';tiempo=null;hechas={};cambios={};apuntes={};para();vista='progreso';guarda();render();scrollTo(0,0);fiesta()}

/* ===== Pestaña Mi plan ===== */
function consejos(){const m=metas(),f=S.sexo==='Femenino',c=[];
 c.push(['📈 Cómo progresar','Apunta cada serie. Cuando llegues al máximo del rango en todas, sube peso o pasa a una variante más difícil. Sin eso, el cuerpo no tiene motivo para cambiar.']);
 c.push(['🍗 Proteína y comida',`Tu objetivo orientativo: ${m.k} kcal y ${m.p} g de proteína al día, repartidos en 3 a 5 tomas. La pestaña Comida lo calcula en gramos.`]);
 c.push(['😴 Descanso','Duerme de 7 a 9 horas y deja al menos 48 horas antes de volver a cargar fuerte el mismo músculo.']);
 c.push(['🚶 Fuera del entreno','Caminar a diario (por ejemplo 7.000 a 10.000 pasos) ayuda mucho a perder grasa sin restar fuerza.']);
 if(S.metas.includes('Ganar músculo'))c.push(['💪 Ritmo realista de músculo',`Subir alrededor de ${f?'0,1 a 0,25':'0,25 a 0,5'} % de tu peso por semana es buen ritmo. Si no te mueves en 3 semanas, come un poco más.`]);
 if(S.metas.includes('Perder grasa'))c.push(['🔥 Perder grasa sin perder músculo','Apunta a bajar entre 0,5 y 1 % de tu peso por semana. Más rápido suele costar músculo y energía.']);
 c.push(['🥄 Suplementos','La creatina monohidrato (3 a 5 g al día) es de los pocos con buen respaldo. Si tienes problemas de riñón, tomas medicación o hay embarazo, consulta antes.']);
 if(S.lugar==='casa'&&['mancuernas','banco'].some(x=>S.material.includes(x))&&Math.max(...pesos(1))<(f?14:22))c.push(['🏋️ Tu siguiente compra','Tu peso máximo se te quedará corto para piernas y espalda. Más discos o una barra de dominadas es lo que más rendimiento te dará.']);
 return c}
function planV(){const s=semana(),h=hechosPlan();
 return `<h1>🗺️ Mi plan</h1>${S.exp?`<div class="c"><b>Nivel: ${S.nivel}</b><br><small>${S.dias} días por semana · estilo ${S.estilo||'Mixto'} · prioridad: ${focos().join(', ')}<br>Test: ${S.flex} flexiones · ${S.sent} sentadillas · ${S.planchaS} s de plancha</small><br><button onclick="evalua()">Repetir evaluación</button></div>`:'<button class="p" onclick="evalua()">Hacer mi evaluación</button>'}
 ${faseCard()}<h2>Tu semana</h2>${s.map((k,i)=>`<div class="c"><b>Día ${i+1} · ${DIAS[k].n}</b>${k===diaToca()&&i===h%s.length?' <span class="chip">Te toca</span>':''}</div>`).join('')}
 <h2>Ciclo de 4 semanas</h2>${FASES.map(([n,d],i)=>`<div class="c" style="${i===fase()?'border:2px solid var(--acento)':''}"><b>Semana ${i+1}: ${n}</b><br><small>${d}</small></div>`).join('')}<p class="s">Avanzas de semana al completar tus ${S.dias} sesiones del plan. Cada ciclo rota algunos ejercicios.</p>
 ${academia()}<h2>Consejos para ti</h2>${consejos().map(([t,d])=>`<details class="c"><summary>${t}</summary><p>${d}</p></details>`).join('')}`}

cargaProductos();cargaHab();migraMis();cargaMusica();pinta();leePasos();enviaWidget();document.addEventListener('visibilitychange',()=>{if(!document.hidden)leePasos()});render();buscaVersion();

/* ejercicios de gimnasio y calle dentro de cada patrón de movimiento */
{const A={pec:['Press de banca con barra','Press inclinado con barra','Cruce de poleas','Aperturas en máquina'],hom:['Press militar con barra','Press de hombro en máquina'],lat:['Face pull en polea'],
 esp:['Jalón al pecho','Remo en polea baja','Remo con barra','Peso muerto con barra'],rod:['Sentadilla con barra','Prensa de piernas','Extensión de cuádriceps','Zancadas caminando','Salto al banco'],
 cad:['Hip thrust con barra','Curl femoral tumbado'],gem:['Elevación de gemelos de pie'],bic:['Curl con barra'],tri:['Extensión de tríceps en polea','Press francés con barra','Fondos en paralelas'],core:['Crunch en polea']};
 for(const k in A)if(PAT[k])PAT[k].push(...A[k])}
