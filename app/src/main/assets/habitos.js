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
const WIDG={Noche:['#1b0a5c','#7b3fe4','#ffffff','#ff5d8f','c'],Atardecer:['#ff512f','#dd2476','#ffffff','#ffe259','o'],Aurora:['#0f2027','#2c7a7b','#e6fffb','#7fffd4','r'],Menta:['#0f9b8e','#38ef7d','#06352b','#ffffff','z'],Lava:['#200122','#6f0000','#ffe6e6','#ffb347','b'],Cielo:['#2193b0','#6dd5ed','#ffffff','#fff3a0','o']};
const DECOS=[['n','Sin adorno'],['r','Rayas'],['c','Círculos'],['o','Olas'],['z','👟 Zapatilla'],['b','Barra']];
const wid=()=>({tam:'n',d:'a',f:'#141414',t:'#ffffff',a:'#ccff44',o:90,g:'',dec:'n',...(S.widget||{})});
function enviaWidget(){const A=window.Android;if(!A?.widgetDatos||!PRINCIPAL)return;const w=wid();try{A.widgetFondo?.(w.g||'',w.dec);A.widgetTam?.(w.tam);A.widgetEstilo(w.f,w.t,w.a,w.d,w.o);A.widgetDatos(S.peso,S.altura,extraHoy().reduce((a,x)=>a+x.km,0),extraHoy().reduce((a,x)=>a+x.km*S.peso*FACT[x.t],0))}catch(e){}}
function ponWidget(k,v){S.widget={...wid(),[k]:k==='o'?+v:v};guarda();enviaWidget();if(k==='o'||/^#/.test(v)){vistaPrevia();const l=$('#wo');if(l)l.textContent=100-wid().o}else render()}
function presetWidget(n){const[f,t,a]=WID[n];S.widget={...wid(),f,t,a,g:'',dec:'n'};guarda();enviaWidget();render()}
function presetDeg(n){const[f,g,t,a,dec]=WIDG[n];S.widget={...wid(),f,g,t,a,dec};guarda();enviaWidget();render()}
function vistaPrevia(){const e=$('#wprev');if(e)e.outerHTML=prevWidget()}
function prevWidget(){const w=wid(),n=pasosHoy(),km=kmHoy().toFixed(1).replace('.',','),k=Math.round(kcalActHoy()),al=Math.round(w.o*2.55).toString(16).padStart(2,'0'),
 fondo=w.g?`linear-gradient(135deg,${w.f}${al},${w.g}${al})`:w.f+al,
 num=(v,l)=>`<div style="text-align:center"><b style="color:${w.a};font-size:${w.d==='b'?18:22}px">${v}</b><br><small style="color:${w.t}">${l}</small></div>`,
 deco={r:`<div style="position:absolute;inset:0;background:repeating-linear-gradient(135deg,${w.a}28 0 9px,transparent 9px 34px)"></div>`,
 c:`<div style="position:absolute;inset:0;background:radial-gradient(circle at 92% 5%,${w.a}33 0 42%,transparent 43%),radial-gradient(circle at 6% 100%,${w.a}26 0 28%,transparent 29%)"></div>`,
 o:`<svg viewBox="0 0 100 30" preserveAspectRatio="none" style="position:absolute;left:0;bottom:0;width:100%;height:55%"><path d="M0 14Q12 6 25 14T50 14T75 14T100 12V30H0Z" fill="${w.a}3A"/><path d="M0 22Q12 16 25 22T50 22T75 22T100 20V30H0Z" fill="${w.a}2A"/></svg>`,
 z:`<span style="position:absolute;right:6%;top:2%;font-size:84px;transform:rotate(-18deg);opacity:.25">👟</span>`,
 b:`<div style="position:absolute;left:0;right:0;bottom:0;height:7px;background:${w.a}"></div><div style="position:absolute;left:0;width:45%;bottom:9px;height:5px;background:${w.a}55"></div>`,n:''}[w.dec]||'';
 const cuerpo=w.d==='b'?`<div style="text-align:center"><b style="color:${w.a};font-size:40px">${n.toLocaleString('es')}</b><br><small style="color:${w.t}">👟 pasos hoy</small><div style="margin-top:6px;color:${w.a}"><b>${km}</b> <small style="color:${w.t}">km</small> &nbsp; <b>${k}</b> <small style="color:${w.t}">kcal</small></div></div>`
 :w.d==='d'?`<div style="color:${w.a};font-weight:800;font-size:26px"><small style="color:${w.t};font-weight:400;font-size:14px">👟 </small>${n.toLocaleString('es')}</div>`
 :w.d==='c'?`<div style="color:${w.a};font-weight:800">${n.toLocaleString('es')} <small style="color:${w.t};font-weight:400">👟 &nbsp;</small>${km} <small style="color:${w.t};font-weight:400">km &nbsp;</small>${k} <small style="color:${w.t};font-weight:400">kcal</small></div>`
 :`<div style="display:flex;justify-content:space-around;width:100%">${num(n.toLocaleString('es'),'👟 pasos')}${num(km,'📏 km')}${num(k,'🔥 kcal')}</div>`;
 return `<div id="wprev" style="position:relative;overflow:hidden;background:${fondo};border-radius:22px;padding:14px;margin:10px 0;display:flex;align-items:center;justify-content:center;min-height:${w.d==='c'||w.d==='d'?56:100}px;border:1px dashed #555">${deco}<div style="position:relative;width:100%;display:flex;justify-content:center;zoom:${({p:.78,n:1,g:1.25})[w.tam]||1}">${cuerpo}</div></div>`}
function widgetUI(){const w=wid();return `<h2>🧩 Widget de pasos</h2><div class="c"><p class="s">Para ponerlo: mantén pulsado un hueco del escritorio, toca <b>Widgets</b>, busca <b>Forja2</b> y arrástralo, o pulsa el botón.</p>${window.Android?.anadirWidget?'<small>Añadir al escritorio (elige el tamaño; luego también se puede estirar o encoger)</small><div><button class="p" onclick="anadeWidget(\'mini\')">➕ Mini (1×1)</button><button class="p" onclick="anadeWidget(\'normal\')">➕ Normal (3×1)</button><button class="p" onclick="anadeWidget(\'grande\')">➕ Grande (4×2)</button></div><p class="s">Si ya tenías uno puesto y no lo puedes estirar, quítalo y añade uno nuevo con estos botones: los antiguos conservan su forma.</p>':'<p class="s">(Solo en la app instalada.)</p>'}${prevWidget()}
 <small>Diseño</small><div>${[['a','Tres columnas'],['b','Grande'],['c','Una línea'],['d','Solo pasos']].map(([k,n])=>`<button class="${w.d===k?'on':''}" onclick="ponWidget('d','${k}')">${n}</button>`).join('')}</div>
 <small>Tamaño del texto (se ve en el escritorio y en la vista previa)</small><div>${[['p','Pequeño'],['n','Normal'],['g','Grande']].map(([k,n])=>`<button class="${w.tam===k?'on':''}" onclick="ponWidget('tam','${k}')">${n}</button>`).join('')}</div>
 <small>Estilos rápidos</small><div class="zonas">${Object.keys(WID).map(n=>`<button style="border-left:12px solid ${WID[n][2]}" onclick="presetWidget('${n}')">${n}</button>`).join('')}</div>
 <small>Degradados de dos colores</small><div class="zonas">${Object.keys(WIDG).map(n=>`<button style="border:0;color:${WIDG[n][2]};background:linear-gradient(135deg,${WIDG[n][0]},${WIDG[n][1]})" onclick="presetDeg('${n}')">${n}</button>`).join('')}</div>
 <small>Adorno</small><div class="zonas">${DECOS.map(([k,n])=>`<button class="${w.dec===k?'on':''}" onclick="ponWidget('dec','${k}')">${n}</button>`).join('')}</div>
 <small>Colores</small><div class="colw"><label>Fondo<input type="color" value="${w.f}" oninput="ponWidget('f',this.value)"></label><label>${w.g?'Fondo 2':'Degradado'}<input type="color" value="${w.g||w.f}" oninput="ponWidget('g',this.value)"></label></div>
 <div class="colw"><label>Números<input type="color" value="${w.a}" oninput="ponWidget('a',this.value)"></label><label>Letras<input type="color" value="${w.t}" oninput="ponWidget('t',this.value)"></label></div>
 ${w.g?`<button onclick="ponWidget('g','')">Quitar degradado</button>`:''}
 <small>Transparencia del fondo: <span id="wo">${100-w.o}</span> %</small><input type="range" min="0" max="100" step="5" value="${w.o}" oninput="ponWidget('o',this.value)" aria-label="Opacidad"></div>`}
function anadeWidget(t='normal'){const A=window.Android;let ok=false;try{ok=A?.anadirWidgetTipo?A.anadirWidgetTipo(t):A?.anadirWidget?.()}catch(e){}if(!ok)alert('Tu móvil no deja añadirlo con un botón. Mantén pulsado un hueco del escritorio, toca «Widgets», busca Forja2 y arrástralo.')}
/* pasos por horas: el aumento desde la última lectura se reparte entre esas horas */
function repartePasos(n){const d=hoy(),prev=S.pasosD?.[d]||0,ahora=Date.now(),delta=n-prev;S.pasosH=S.pasosH||{};if(delta>0){const a=S.pasosH[d]||(S.pasosH[d]=Array(24).fill(0)),ini0=new Date(d+'T00:00:00').getTime(),desde=S.ultLec&&S.ultLec>ini0?S.ultLec:ini0,t=Math.max(1,ahora-desde);for(let h=0;h<24;h++){const a0=ini0+h*36e5,o=Math.min(ahora,a0+36e5)-Math.max(desde,a0);if(o>0)a[h]+=delta*o/t}}S.ultLec=ahora;const ks=Object.keys(S.pasosH);if(ks.length>120)ks.sort().slice(0,ks.length-120).forEach(k=>delete S.pasosH[k])}
function fusionaHist(){try{const h=JSON.parse(window.Android?.pasosHist?.()||'{}');S.pasosD=S.pasosD||{};for(const[k,v]of Object.entries(h))if(k!==hoy())S.pasosD[k]=Math.max(S.pasosD[k]||0,v)}catch(e){}}
function pasosLeidos(n){if(!PRINCIPAL)return;if(n>=0&&S.hcHoy?.d===hoy())n=Math.max(n,S.hcHoy.n);if(n<0){S.sinSensor=true}else{S.sinSensor=false;repartePasos(n);S.pasosD={...(S.pasosD||{}),[hoy()]:n};}guarda();enviaWidget();if(['hoy','progreso'].includes(vista)&&!document.querySelector('#m :focus'))render()}
function saludEstado(e){if(e==='ok'){S.hc=true}else if(e==='falta'){alert('Instala o actualiza «Health Connect» desde Play Store y vuelve a pulsar Conectar.')}else{S.hc=false;alert('No diste permiso para leer los pasos.')}guarda();render()}
function saludLeidos(n){if(!PRINCIPAL||!S.hc)return;S.hcHoy={d:hoy(),n};if(n>pasosHoy()){repartePasos(n);S.pasosD={...(S.pasosD||{}),[hoy()]:n}}guarda();enviaWidget();if(['hoy','progreso'].includes(vista)&&!document.querySelector('#m :focus'))render()}
const saludUI=()=>!PRINCIPAL||!window.Android?.saludConectar?'':`<details class="c" ${abierta.salud?'open':''} ontoggle="abierta.salud=this.open"><summary>⌚ Reloj y Health Connect ${S.hc?'· conectado ✅':''}</summary><p class="s">Si tu reloj (o Samsung Health / Google Fit) guarda los pasos en Health Connect, la app los leerá y mostrará el mayor entre ese dato y el del móvil.</p>${S.hc?'<button onclick="S.hc=false;guarda();render()">Desconectar</button><button onclick="Android.saludPasos()">🔄 Leer ahora</button>':'<button class="p" onclick="Android.saludConectar()">Conectar con Health Connect</button>'}</details>`;
function leePasos(){if(!PRINCIPAL)return;if(S.hc&&window.Android?.saludPasos)window.Android.saludPasos();if(!S.fix24){S.pasosD={};S.pasosH={};S.ultLec=0;S.fix24=true;guarda()}fusionaHist();if(window.Android?.pasos)window.Android.pasos()}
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
