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
/* widget de la pantalla de inicio */
const WID={Lima:['#141414','#ffffff','#ccff44'],Océano:['#0b1f33','#cfe8ff','#4fd1ff'],Fuego:['#2a0e0a','#ffe3d6','#ff7a3d'],Rosa:['#2a1020','#ffe0f0','#ff5d8f'],Claro:['#f4f4f0','#333333','#1b8f4a'],Negro:['#000000','#bbbbbb','#ffffff']};
const wid=()=>({d:'a',f:'#141414',t:'#ffffff',a:'#ccff44',o:90,...(S.widget||{})});
function enviaWidget(){const A=window.Android;if(!A?.widgetDatos)return;const w=wid();try{A.widgetEstilo(w.f,w.t,w.a,w.d,w.o);A.widgetDatos(S.peso,S.altura,extraHoy().reduce((a,x)=>a+x.km,0),extraHoy().reduce((a,x)=>a+x.km*S.peso*FACT[x.t],0))}catch(e){}}
function ponWidget(k,v){S.widget={...wid(),[k]:k==='o'?+v:v};guarda();enviaWidget();if(k==='o'||/^#/.test(v)){vistaPrevia()}else render()}
function presetWidget(n){const[f,t,a]=WID[n];S.widget={...wid(),f,t,a};guarda();enviaWidget();render()}
function vistaPrevia(){const e=$('#wprev');if(e)e.outerHTML=prevWidget()}
function prevWidget(){const w=wid(),n=pasosHoy(),km=kmHoy().toFixed(1).replace('.',','),k=Math.round(kcalActHoy()),fondo=w.f+Math.round(w.o*2.55).toString(16).padStart(2,'0'),
 num=(v,l)=>`<div style="text-align:center"><b style="color:${w.a};font-size:${w.d==='b'?18:22}px">${v}</b><br><small style="color:${w.t}">${l}</small></div>`;
 const cuerpo=w.d==='b'?`<div style="text-align:center"><b style="color:${w.a};font-size:40px">${n.toLocaleString('es')}</b><br><small style="color:${w.t}">👟 pasos hoy</small><div style="margin-top:6px;color:${w.a}"><b>${km}</b> <small style="color:${w.t}">km</small> &nbsp; <b>${k}</b> <small style="color:${w.t}">kcal</small></div></div>`
 :w.d==='c'?`<div style="color:${w.a};font-weight:800">${n.toLocaleString('es')} <small style="color:${w.t};font-weight:400">👟 &nbsp;</small>${km} <small style="color:${w.t};font-weight:400">km &nbsp;</small>${k} <small style="color:${w.t};font-weight:400">kcal</small></div>`
 :`<div style="display:flex;justify-content:space-around;width:100%">${num(n.toLocaleString('es'),'👟 pasos')}${num(km,'📏 km')}${num(k,'🔥 kcal')}</div>`;
 return `<div id="wprev" style="background:${fondo};border-radius:22px;padding:14px;margin:10px 0;display:flex;align-items:center;justify-content:center;min-height:${w.d==='c'?56:100}px;border:1px dashed #555">${cuerpo}</div>`}
function widgetUI(){const w=wid();return `<h2>🧩 Widget de pasos</h2><div class="c"><p class="s">Para ponerlo: mantén pulsado un hueco del escritorio, toca <b>Widgets</b>, busca <b>Forja2</b> y arrástralo. ${window.Android?.widgetEstilo?'':'(Solo en la app instalada.)'}</p>${prevWidget()}
 <small>Diseño</small><div>${[['a','Tres columnas'],['b','Grande'],['c','Una línea']].map(([k,n])=>`<button class="${w.d===k?'on':''}" onclick="ponWidget('d','${k}')">${n}</button>`).join('')}</div>
 <small>Estilos rápidos</small><div class="zonas">${Object.keys(WID).map(n=>`<button style="border-left:12px solid ${WID[n][2]}" onclick="presetWidget('${n}')">${n}</button>`).join('')}</div>
 <small>Colores</small><div class="colw"><label>Fondo<input type="color" value="${w.f}" oninput="ponWidget('f',this.value)"></label><label>Números<input type="color" value="${w.a}" oninput="ponWidget('a',this.value)"></label><label>Letras<input type="color" value="${w.t}" oninput="ponWidget('t',this.value)"></label></div>
 <small>Transparencia del fondo: ${100-w.o} %</small><input type="range" min="0" max="100" step="5" value="${w.o}" oninput="ponWidget('o',this.value)" aria-label="Opacidad"></div>`}
function pasosLeidos(n){if(n<0){S.sinSensor=true}else{S.sinSensor=false;S.pasosD={...(S.pasosD||{}),[hoy()]:n};}guarda();enviaWidget();if(['hoy','progreso'].includes(vista)&&!document.querySelector('#m :focus'))render()}
function leePasos(){if(window.Android?.pasos)window.Android.pasos()}
function anadeAct(){const km=+$('#ak').value.replace(',','.'),t=$('#at').value;if(!(km>0&&km<300))return alert('Pon los kilómetros.');S.extraAct={...S.extraAct,[hoy()]:[...extraHoy(),{t,km}]};guarda();enviaWidget();render()}
function quitaAct(i){S.extraAct={...S.extraAct,[hoy()]:extraHoy().filter((_,j)=>j!==i)};guarda();enviaWidget();render()}
function actCard(){const n=pasosHoy(),e=extraHoy(),nat=!!window.Android?.pasos,
 sem=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return[d.toLocaleDateString('es',{weekday:'short'}),S.pasosD?.[d.toLocaleDateString('sv')]||0]}).reverse();
 return `<div class="c"><b>👟 Actividad de hoy</b>${nat?`<p><b>${n.toLocaleString('es')}</b> pasos${S.sinSensor?' <small>(este móvil no tiene sensor)</small>':''}</p>`:'<p class="s">Los pasos automáticos solo funcionan en la app instalada.</p>'}
 <p>📏 <b>${kmHoy().toFixed(1).replace('.',',')} km</b> · 🔥 <b>${Math.round(kcalActHoy())} kcal</b> gastadas</p>
 ${e.map((x,i)=>`<div class="c">${x.t}: ${x.km} km <button onclick="quitaAct(${i})" aria-label="Borrar">🗑️</button></div>`).join('')}
 <details data-k="actman"><summary>➕ Apuntar a mano (sin llevar el móvil, bici, correr…)</summary><select id="at"><option>Caminar</option><option>Correr</option><option>Bici</option></select><input id="ak" inputmode="decimal" placeholder="Kilómetros"><button class="p" onclick="anadeAct()">Añadir</button><p class="s">Los pasos del móvil ya cuentan como caminar: apunta solo lo que el móvil no ha contado.</p></details>
 ${nat?`<details data-k="actsem"><summary>📅 Última semana</summary>${sem.map(([d,v])=>`<div>${d}: ${v.toLocaleString('es')} pasos</div>`).join('')}</details>`:''}
 <p class="s">Estimación: distancia = pasos × zancada según tu altura; kcal ≈ 0,55 por kg y km caminando. No se suman al menú: tus calorías ya cuentan con un día activo.</p></div>`}
