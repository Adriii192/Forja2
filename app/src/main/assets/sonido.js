/* ===== Sonido: tic-tac, voz y música ===== */
let ac=null;
function tic(alto){if(S.sinTic)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
 o.type='square';o.frequency.value=alto?1900:1300;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.06)}catch(e){}}
function decir(txt){if(S.sinVoz)return;agacha();
 if(window.Android?.decir)return window.Android.decir(txt);
 if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='es-ES';speechSynthesis.speak(u)}}
/* se llama muchas veces por segundo: solo suena cuando cambia el número */
let ultimoSeg='';
function segundo(q,id){const k=id+':'+q;if(k===ultimoSeg||q<=0)return;ultimoSeg=k;if(q<=3)decir(['uno','dos','tres'][q-1]);else tic(q%2)}
const entra=tipo=>{if(tipo==='trabajo')decir('¡Go!');else if(tipo==='descanso')decir('Descanso');else if(tipo==='cambio')decir('Cambio');else if(tipo==='fin')decir('¡Hecho!')};
const tipoPaso=t=>/^(Prepárate|Colócate)/.test(t)?'prep':/^(🔥|¡Aguanta|A tope|Minuto|Series de)/.test(t)?'trabajo':/^Cambia/.test(t)?'cambio':'descanso';

/* música */
const audio=new Audio();let propias=[],sonando=-1,bajada=null;
const volumen=()=>S.volumen??0.7;
function agacha(){if(audio.paused)return;audio.volume=volumen()*.25;clearTimeout(bajada);bajada=setTimeout(()=>audio.volume=volumen(),1300)}
const pistas=()=>[...(window.PISTAS||[]),...propias];
function pon_pista(i){const l=pistas();if(!l.length)return;sonando=(i+l.length)%l.length;audio.src=l[sonando].f;audio.volume=volumen();audio.play().catch(()=>alert('No se pudo reproducir esa pista.'));S.pista=l[sonando].n;guarda();render()}
function playPausa(){if(sonando<0){const i=pistas().findIndex(p=>p.n===S.pista);return pon_pista(Math.max(0,i))}audio.paused?audio.play():audio.pause();setTimeout(render,100)}
audio.onended=()=>pon_pista(sonando+1);
function ponVolumen(v){S.volumen=+v;audio.volume=+v;guarda()}
/* tus propias canciones se guardan en el móvil */
const base=()=>new Promise((ok,mal)=>{const r=indexedDB.open('forja2musica',1);r.onupgradeneeded=()=>r.result.createObjectStore('p',{keyPath:'n'});r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)});
async function cargaMusica(){try{const db=await base(),r=db.transaction('p').objectStore('p').getAll();r.onsuccess=()=>{propias=r.result.map(x=>({n:x.n,f:URL.createObjectURL(x.b),mia:true}));if(propias.length)render()}}catch(e){}}
async function anadeMusica(files){try{const db=await base(),tx=db.transaction('p','readwrite');for(const f of files)tx.objectStore('p').put({n:f.name.replace(/\.[^.]+$/,''),b:f});tx.oncomplete=()=>{cargaMusica();alert('Música añadida 🎵')};tx.onerror=()=>alert('No se pudo guardar: puede que falte espacio.')}catch(e){alert('No se pudo guardar la música.')}}
async function borraMusica(){const p=pistas()[sonando]||pistas().find(x=>x.n===S.pista);if(!p?.mia||!confirm('¿Quitar «'+p.n+'»?'))return;const db=await base(),tx=db.transaction('p','readwrite');tx.objectStore('p').delete(p.n);tx.oncomplete=()=>{audio.pause();sonando=-1;propias=[];render();cargaMusica()}}
function musicaCuerpo(){const l=pistas(),act=sonando>=0?l[sonando]?.n:S.pista;
 return `${l.length?`<select aria-label="Elegir canción" onchange="pon_pista(+this.value)"><option value="-1" disabled ${act?'':'selected'}>Elige una canción…</option>${l.map((p,i)=>`<option value="${i}" ${p.n===act?'selected':''}>${p.mia?'📱':'🎧'} ${esc(p.n)}</option>`).join('')}</select>
 <div class="mandos"><button onclick="pon_pista(sonando-1)" aria-label="Anterior">⏮️</button><button class="p" onclick="playPausa()">${audio.paused?'▶️ Sonar':'⏸️ Pausa'}</button><button onclick="pon_pista(sonando+1)" aria-label="Siguiente">⏭️</button></div>
 <small>Volumen</small><input type="range" min="0" max="1" step="0.05" value="${volumen()}" oninput="ponVolumen(this.value)" aria-label="Volumen">`:'<p class="s">Todavía no hay canciones. Añade las tuyas.</p>'}
 <label class="subir">➕ Añadir mi música<input type="file" accept="audio/*" multiple hidden onchange="anadeMusica(this.files)"></label>${l.find(p=>p.n===act)?.mia?'<button onclick="borraMusica()">🗑️ Quitar esta</button>':''}
 ${window.PISTAS?.length?'<p class="s">🎧 Música de Kevin MacLeod (incompetech.com). Créditos en Ajustes.</p>':''}`}
function ajustesSonido(){return `<h2>🔊 Sonido</h2><div class="c"><button class="${S.sinTic?'':'on'}" onclick="S.sinTic=!S.sinTic;guarda();render()">⏱️ Tic-tac: ${S.sinTic?'no':'sí'}</button><button class="${S.sinVoz?'':'on'}" onclick="S.sinVoz=!S.sinVoz;guarda();render()">🗣️ Voz: ${S.sinVoz?'no':'sí'}</button><button onclick="tic(1);decir('tres, dos, uno, ¡Go!')">Probar</button></div>
 ${window.PISTAS?.length?`<details class="c"><summary>🎼 Créditos de la música</summary>${window.PISTAS.map(p=>`<p class="s">"${esc(p.n)}" Kevin MacLeod (incompetech.com). Licensed under Creative Commons: By Attribution 4.0. https://creativecommons.org/licenses/by/4.0/ (convertida a menor calidad)</p>`).join('')}</details>`:''}`}
