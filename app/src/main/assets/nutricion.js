/* ===== Fase de nutrición, agua y motivación ===== */
const NUT={
 Volumen:{ic:'💪',f:1.08,p:1.8,d:'Ganar músculo: un poco más de lo que gastas',enf:'Músculo',metas:['Ganar músculo']},
 'Definición':{ic:'🔥',f:.82,p:2,d:'Perder grasa conservando músculo: menos de lo que gastas y proteína alta',enf:'Equilibrado',metas:['Perder grasa']},
 'Recomposición':{ic:'⚖️',f:.92,p:2,d:'Perder algo de grasa mientras ganas músculo, a ritmo lento',enf:'Equilibrado',metas:['Ganar músculo','Perder grasa']},
 Mantenimiento:{ic:'🧘',f:1,p:1.6,d:'Quedarte como estás y rendir bien',enf:'Equilibrado',metas:[]}};
const faseNut=()=>NUT[S.faseNut]?S.faseNut:S.metas.includes('Perder grasa')?S.metas.includes('Ganar músculo')?'Recomposición':'Definición':S.metas.includes('Ganar músculo')?'Volumen':'Mantenimiento';
function metas(){
 const n=NUT[faseNut()],tmb=10*S.peso+6.25*S.altura-5*S.edad+(S.sexo==='Masculino'?5:-161),gasto=tmb*(1.3+.05*Math.min(S.dias,6));
 const k=Math.max(tmb,gasto*n.f+(S.ajusteK||0)),pr=Math.round(n.p*Math.min(S.peso,faseNut()==='Volumen'?S.peso:S.objetivo||S.peso)),gr=Math.round(k*.28/9);
 return{k:Math.round(k),p:pr,gr,h:Math.max(0,Math.round((k-pr*4-gr*9)/4))}}
function ponFase(f){const n=NUT[f];S.faseNut=f;S.ajusteK=0;S.ajusteF=hoy();S.enfoque=n.enf;S.metas=[...S.metas.filter(m=>m!=='Ganar músculo'&&m!=='Perder grasa'),...n.metas];limpiaSesion();guarda();render()}
/* revisa la báscula: compara el último peso con otro de hace 2 a 5 semanas */
function revision(){const l=S.pesos;if(l.length<2)return null;const u=l[l.length-1],dias=p=>(new Date(u.f)-new Date(p.f))/864e5,a=[...l].reverse().find(p=>dias(p)>=14&&dias(p)<=35);if(!a)return null;
 const r=(u.kg-a.kg)/a.kg*100/(dias(a)/7),f=faseNut();let d=0;
 if(f==='Volumen')d=r<.1?150:r>.6?-150:0;else if(f==='Definición')d=r>-.25?-150:r<-1.2?150:0;else if(f==='Mantenimiento')d=r>.4?-150:r<-.4?150:0;
 const reciente=S.ajusteF&&(new Date(hoy())-new Date(S.ajusteF))/864e5<14;
 d=Math.max(-300,Math.min(450,(S.ajusteK||0)+d))-(S.ajusteK||0);return{r,d:reciente?0:d}}
function ajustaKcal(d){S.ajusteK=(S.ajusteK||0)+d;S.ajusteF=hoy();guarda();render()}
function faseCard(){const f=faseNut(),m=metas(),v=revision();
 return `<div class="c"><b>${NUT[f].ic} Fase actual: ${f}</b><p class="s">${NUT[f].d}.</p><p><b>${m.k} kcal</b> · ${m.p} g proteína · ${m.h} g hidratos · ${m.gr} g grasa${S.ajusteK?` <small>(ajuste por báscula ${S.ajusteK>0?'+':''}${S.ajusteK})</small>`:''}</p>
 ${v?`<p class="s">⚖️ Tu peso va a ${v.r>0?'+':''}${v.r.toFixed(2)} % por semana.${v.d?'':' Seguimos igual.'}</p>${v.d?`<button class="p" onclick="ajustaKcal(${v.d})">Ajustar ${v.d>0?'+':''}${v.d} kcal</button>`:''}`:'<p class="s">Pésate en Progreso (en ayunas, varias veces por semana). Con 2 semanas de datos te propondré ajustes.</p>'}
 <details data-k="cambiafase"><summary>🔁 Cambiar de fase</summary>${Object.entries(NUT).map(([n,x])=>`<button class="op2 ${n===f?'on':''}" onclick="ponFase('${n}')"><b>${x.ic} ${n}</b><small>${x.d}</small></button>`).join('')}<p class="s">Al cambiar se recalculan calorías, menú y el enfoque del entreno.</p></details></div>`}
/* agua */
const metaAgua=()=>Math.max(1500,Math.min(3500,Math.round(S.peso*33/250)*250))+(S.historial.some(h=>new Date(h.f).toLocaleDateString('sv')===hoy())?500:0);
const aguaHoy=()=>S.agua?.[hoy()]||0;
function bebe(ml){const antes=aguaHoy(),n=Math.max(0,antes+ml);S.agua={...S.agua,[hoy()]:n};guarda();render();if(antes<metaAgua()&&n>=metaAgua())fiesta()}
function avisosAgua(){if(!window.Android?.recordarAgua)return alert('Los avisos solo funcionan en la app instalada.');S.avisoAgua=!S.avisoAgua;window.Android.recordarAgua(!!S.avisoAgua);guarda();render()}
const TRUCOS=['Un vaso nada más levantarte, antes del café.','Botella siempre a la vista: en la mesa, en el coche, junto a la cama.','Ata el vaso a algo que ya haces: cada comida y cada visita al baño.','Si el agua te aburre, ponle limón, pepino, menta o toma infusiones sin azúcar.','Marca tu botella por horas y ve cumpliendo las rayas.','Durante el entreno, unos sorbos en cada descanso.','La orina amarillo claro suele indicar que vas bien.'];
function aguaCard(){const m=metaAgua(),a=aguaHoy(),p=Math.min(100,a/m*100);
 return `<div class="c agua"><b>💧 Agua hoy: ${(a/1000).toFixed(2).replace('.',',')} de ${(m/1000).toFixed(2).replace('.',',')} L ${a>=m?'✅':''}</b><div class="barra"><div style="width:${p}%;background:#4fd1ff"></div></div><button onclick="bebe(250)">🥛 +vaso</button><button onclick="bebe(500)">🍶 +botella</button><button onclick="bebe(-250)" aria-label="Quitar un vaso">↩️</button>
 <details data-k="trucos"><summary>💡 Trucos y avisos</summary><button class="${S.avisoAgua?'on':''}" onclick="avisosAgua()">🔔 Avisarme cada 2 h (9 a 21 h): ${S.avisoAgua?'sí':'no'}</button><ul>${TRUCOS.map(t=>`<li>${t}</li>`).join('')}</ul><p class="s">Es una guía: bebe más con calor y no te fuerces muy por encima. Si tienes problemas de riñón o corazón, sigue lo que diga tu médico.</p></details></div>`}
/* motivación */
const RETOS=['Completa todas tus sesiones de la semana.','Supera en una repetición tres ejercicios.','Cumple tu agua 5 días.','Cocina una receta nueva de la app.','Camina 30 minutos extra dos días.','Duerme 7 horas o más cinco noches.','Haz una sesión con una técnica que no hayas probado.'];
function motivacion(){const n=S.historial.length,dias=Object.entries(S.agua||{}).filter(([,v])=>v>=2000).length,r=racha();
 const L=[['🥉','Primer paso','1 entreno',n,1],['🔟','Diez en la mochila','10 entrenos',n,10],['🥈','Imparable','25 entrenos',n,25],['🥇','Máquina','50 entrenos',n,50],['🏆','Leyenda','100 entrenos',n,100],['🔥','Un mes seguido','4 semanas de racha',r,4],['⚡','Tres meses','12 semanas de racha',r,12],['💧','Bien hidratado','7 días con 2 L o más',dias,7],['🌊','Como pez en el agua','30 días con 2 L o más',dias,30]];
 const sem=Math.floor(Date.now()/6048e5),sig=L.find(x=>x[3]<x[4]&&x[3]===Math.min(x[3],x[4]));
 return `<div class="c"><b>🎯 Reto de la semana</b><p>${RETOS[sem%RETOS.length]}</p></div>${sig?`<div class="c"><b>Siguiente medalla: ${sig[0]} ${sig[1]}</b><p class="s">Te faltan ${sig[4]-sig[3]} · ${sig[2]}</p><div class="barra"><div style="width:${sig[3]/sig[4]*100}%"></div></div></div>`:''}
 <h2>🏅 Medallas</h2><div class="medallas">${L.map(([ic,t,d,v,m])=>`<div class="${v>=m?'':'no'}"><i>${ic}</i><b>${t}</b><small>${d}</small></div>`).join('')}</div>`}
