/* ===== Comidas habituales y actividad diaria ===== */
function cargaHab(){for(let i=RECETAS.length-1;i>=0;i--)if(RECETAS[i].hab)RECETAS.splice(i,1);
 for(const h of S.hab||[])if(h.i.every(([a])=>AL[a]))RECETAS.push({t:h.t,n:h.n,ic:'⭐',i:h.i,pasos:h.pasos,hab:true,id:h.id})}
/* guarda la comida tal y como la ves, con tus gramos */
function guardaHab(k,ed){const P=plan(dia),c=P.comidas.find(x=>P.f+x.t===k);if(!c||!c.r)return;
 const roles=a=>dominante({p:AL[a][2],h:AL[a][3],gr:AL[a][4]});
 const i=c.ing.filter(([a])=>AL[a]&&!a.startsWith('_')).map(([a,g,t,fijo])=>{const peque=AL[a][1]*g/100<20;return[a,g,fijo||peque||t==='v'?'v':roles(a)]});
 if(!i.length)return;const id='h'+Date.now(),n=c.r.hab?c.r.n:c.r.n+' ⭐';
 S.hab=[...(S.hab||[]).filter(h=>!(h.t===c.t&&h.n===n)),{id,t:c.t,n,i,pasos:c.r.pasos}];S.habUsa={...S.habUsa,[c.t]:id};
 cargaHab();guarda();render();alert('Guardada. Saldrá como tu '+c.nombre.toLowerCase()+' habitual cada día, con los gramos ajustados a tus macros.')}
function quitaHab(id){const h=(S.hab||[]).find(x=>x.id===id);if(!h||!confirm('¿Quitar «'+h.n+'» de tus habituales?'))return;S.hab=S.hab.filter(x=>x.id!==id);if(S.habUsa?.[h.t]===id)delete S.habUsa[h.t];cargaHab();guarda();render()}
/* actividad: pasos del móvil + lo que apuntes a mano */
const FACT={Caminar:.55,Correr:1,Bici:.25};
const kmPasos=n=>n*S.altura*.415/1e5;
const pasosHoy=()=>S.pasosD?.[hoy()]||0;
const extraHoy=()=>(S.extraAct?.[hoy()])||[];
const kmHoy=()=>kmPasos(pasosHoy())+extraHoy().reduce((a,x)=>a+x.km,0);
const kcalActHoy=()=>kmPasos(pasosHoy())*S.peso*FACT.Caminar+extraHoy().reduce((a,x)=>a+x.km*S.peso*FACT[x.t],0);
function pasosLeidos(n){if(n<0){S.sinSensor=true}else{S.sinSensor=false;S.pasosD={...(S.pasosD||{}),[hoy()]:n};}guarda();if(['hoy','progreso'].includes(vista)&&!document.querySelector('#m :focus'))render()}
function leePasos(){if(window.Android?.pasos)window.Android.pasos()}
function anadeAct(){const km=+$('#ak').value.replace(',','.'),t=$('#at').value;if(!(km>0&&km<300))return alert('Pon los kilómetros.');S.extraAct={...S.extraAct,[hoy()]:[...extraHoy(),{t,km}]};guarda();render()}
function quitaAct(i){S.extraAct={...S.extraAct,[hoy()]:extraHoy().filter((_,j)=>j!==i)};guarda();render()}
function actCard(){const n=pasosHoy(),e=extraHoy(),nat=!!window.Android?.pasos,
 sem=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return[d.toLocaleDateString('es',{weekday:'short'}),S.pasosD?.[d.toLocaleDateString('sv')]||0]}).reverse();
 return `<div class="c"><b>👟 Actividad de hoy</b>${nat?`<p><b>${n.toLocaleString('es')}</b> pasos${S.sinSensor?' <small>(este móvil no tiene sensor)</small>':''}</p>`:'<p class="s">Los pasos automáticos solo funcionan en la app instalada.</p>'}
 <p>📏 <b>${kmHoy().toFixed(1).replace('.',',')} km</b> · 🔥 <b>${Math.round(kcalActHoy())} kcal</b> gastadas</p>
 ${e.map((x,i)=>`<div class="c">${x.t}: ${x.km} km <button onclick="quitaAct(${i})" aria-label="Borrar">🗑️</button></div>`).join('')}
 <details data-k="actman"><summary>➕ Apuntar a mano (sin llevar el móvil, bici, correr…)</summary><select id="at"><option>Caminar</option><option>Correr</option><option>Bici</option></select><input id="ak" inputmode="decimal" placeholder="Kilómetros"><button class="p" onclick="anadeAct()">Añadir</button><p class="s">Los pasos del móvil ya cuentan como caminar: apunta solo lo que el móvil no ha contado.</p></details>
 ${nat?`<details data-k="actsem"><summary>📅 Última semana</summary>${sem.map(([d,v])=>`<div>${d}: ${v.toLocaleString('es')} pasos</div>`).join('')}</details>`:''}
 <p class="s">Estimación: distancia = pasos × zancada según tu altura; kcal ≈ 0,55 por kg y km caminando. No se suman al menú: tus calorías ya cuentan con un día activo.</p></div>`}
