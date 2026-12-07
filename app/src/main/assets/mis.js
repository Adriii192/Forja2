/* ===== Lo mío: desayunos, comidas, cenas y snacks guardados, en grupos con nombre ===== */
const TABS_MIO=[['d','☀️','Desayuno'],['a','🍽️','Comida'],['c','🌙','Cena'],['s','🍿','Snacks'],['o','⚙️','Más']];
const NOMT={d:'desayuno',a:'comida',c:'cena',s:'snack'},ICT={d:'☀️',a:'🍽️',c:'🌙',s:'🍿'};
let tabMio='d';
const tipoSlot=t=>t==='d'||t==='a'||t==='c'?t:'s';
const copiaIt=it=>it.map(x=>({...x}));
const grupo=id=>(S.mis||[]).find(g=>g.id===id);
const misDe=t=>(S.mis||[]).filter(g=>g.t===t);
/* el desayuno que uso de normal (S.desayuno) se copia en su grupo */
function syncDes(){const g=grupo(S.desActivo);if(g&&g.t==='d'&&Array.isArray(S.desayuno))g.it=copiaIt(S.desayuno)}
function migraMis(){S.mis=S.mis||[];if(!(S.plantillas||[]).length&&(S.mis.some(g=>g.t==="d")||!(S.desayuno||[]).length))return;
 if((S.desayuno||[]).length&&!S.mis.some(g=>g.t==='d')){const id='m'+Date.now();S.mis.push({id,t:'d',n:'Mi desayuno',it:copiaIt(S.desayuno)});S.desActivo=id}
 for(const p of S.plantillas||[])S.mis.push({id:p.id,t:'a',n:p.n,it:p.it.map(x=>({...x}))});S.plantillas=[];S.misOk=true;guarda()}
function misSync(g){if(g.t==='d'&&S.desActivo===g.id){S.desayuno=copiaIt(g.it).map(x=>({...x,fijo:true}));S.propio=true}guarda()}
function activaDes(id){syncDes();const g=grupo(id);if(!g)return;S.desActivo=id;S.desayuno=copiaIt(g.it).map(x=>({...x,fijo:true}));S.propio=true;guarda();render()}
function nuevoGrupo(t){const id='m'+Date.now();S.mis=[...(S.mis||[]),{id,t,n:'Nuevo '+NOMT[t],it:[]}];abierta['g'+id]=true;guarda();render()}
function importaReceta(t,n){if(!n)return;const r=RECETAS.find(x=>x.n===n);if(!r)return;const id='m'+Date.now();
 const it=r.i.filter(([a])=>AL[a]).map(([a,g])=>{const[fi,az,sa]=micro(a);return{n:AL[a][0],g,k:AL[a][1],p:AL[a][2],h:AL[a][3],gr:AL[a][4],fi,az,sa}});
 S.mis=[...(S.mis||[]),{id,t,n:limpio(r.n.replace(' ⭐','')),it}];abierta['g'+id]=true;guarda();render()}
function misNombre(id,v){const g=grupo(id);if(g){g.n=limpio(v)||'Sin nombre';guarda()}}
function misG(id,j,v){const g=grupo(id),n=+String(v).replace(',','.');if(!g)return;if(!(n>0))return alert('Pon los gramos.');g.it[j].g=n;misSync(g);render()}
function misQuita(id,j){const g=grupo(id);if(!g)return;g.it.splice(j,1);misSync(g);render()}
function misBorra(id){const g=grupo(id);if(!g||!confirm('¿Borrar «'+g.n+'»?'))return;S.mis=S.mis.filter(x=>x.id!==id);if(S.desActivo===id)S.desActivo='';guarda();render()}
function sugGrupo(id){const box=$('#gs'+id),v=$('#ga'+id).value,l=listaSug(v);box.innerHTML=l.map(x=>`<button class="sug" data-n="${esc(x.n)}" onclick="eligeGrupo('${id}',this.dataset.n)">${esc(x.n)} <small>${Math.round(x.k)} kcal</small></button>`).join('')||(v.trim()?'<small>No está en la lista: créalo abajo en «Alimento que no está».</small>':'')}
function eligeGrupo(id,n){$('#ga'+id).value=n;$('#gs'+id).innerHTML='';$('#gg'+id).focus()}
function misAnade(id){const g=grupo(id),x=buscaAl($('#ga'+id).value),q=+$('#gg'+id).value;if(!x)return alert('Elige un alimento de la lista.');if(!(q>0))return alert('Pon los gramos.');
 g.it.push({n:x.n,g:q,k:x.k,p:x.p,h:x.h,gr:x.gr,fi:x.fi,az:x.az,sa:x.sa});abierta['g'+id]=true;misSync(g);render()}
function misOtro(id){const g=grupo(id),v=i=>$('#'+i+id).value,n=limpio(v('mn')),x={n,k:+v('mk'),p:+v('mp'),h:+v('mh'),gr:+v('mg'),fi:+v('mf')||0,az:+v('ma')||0,sa:+v('ms')||0},q=+v('mq');
 if(!n||v('mk')==='')return alert('Pon el nombre y las kcal por 100 g.');if(!(q>0))return alert('Pon los gramos.');
 if([x.k,x.p,x.h,x.gr,x.fi,x.az,x.sa].some(y=>y<0)||x.k>900||x.p+x.h+x.gr>101)return alert('Revisa los valores: son por 100 g.');
 if($('#mw'+id).checked)S.misAl=[...(S.misAl||[]).filter(y=>y.n.toLowerCase()!==n.toLowerCase()),x];
 g.it.push({...x,g:q});abierta['g'+id]=true;misSync(g);render()}
/* guardar lo que apuntaste en el Menú */
function guardaPlantilla(t){const f=fecha(dia),it=(S.comido[f]||[]).filter(x=>x.t===t);if(!it.length)return;const tp=tipoSlot(t),n=limpio(($('#pln'+t)||{}).value||'')||('Mi '+NOMT[tp]);
 S.mis=[...(S.mis||[]),{id:'m'+Date.now(),t:tp,n,it:it.map(({t,...r})=>r)}];guarda();alert('Guardado en «Lo mío», pestaña '+NOMT[tp]+'. Ahí puedes cambiarle el nombre.')}
function usaPlantilla(t,id){const p=grupo(id);if(!p)return;const f=fecha(dia);S.comido={...S.comido,[f]:[...(S.comido[f]||[]),...p.it.map(x=>({...x,t}))]};abierta['mi'+t]=true;guarda();render()}
function grupoCard(g){const tot=CERO(),mi=MI0();g.it.forEach(x=>{mas(tot,[x.k,x.p,x.h,x.gr],x.g);m100(mi,x,x.g)});
 const act=g.t==='d'&&S.desActivo===g.id,k='g'+g.id,id=g.id;
 return `<details class="ej" data-k="${k}" style="--z:${COL[g.t==='s'?'x':g.t]}" ${abierta[k]?'open':''} ontoggle="abierta['${k}']=this.open"><summary class="cab"><i>${act?'✅':'⭐'}</i><div><small>${Math.round(tot.k)} kcal · ${g.it.length} alimento${g.it.length===1?'':'s'}${act?' · el de normal':''}</small><b>${esc(g.n)}</b></div><em>▾</em></summary>
 <small>Nombre</small><input id="gnom${id}" value="${esc(g.n)}" oninput="misNombre('${id}',this.value)">
 ${g.it.map((x,j)=>`<div class="c"><b>${esc(x.n)}</b><div class="f"><input type="number" inputmode="decimal" value="${x.g}" onchange="misG('${id}',${j},this.value)" aria-label="Gramos"><button onclick="misQuita('${id}',${j})" aria-label="Quitar">🗑️</button></div><small>${fila(mas(CERO(),[x.k,x.p,x.h,x.gr],x.g))}</small></div>`).join('')||'<p class="s">Aún no tiene alimentos.</p>'}
 <div class="c"><b>Total</b><br>${fila(tot)}<br>${filaMic(mi)}</div>
 <input id="ga${id}" placeholder="Añadir alimento (escribe para buscar)" oninput="sugGrupo('${id}')" autocomplete="off"><div id="gs${id}"></div>
 <div class="f"><input id="gg${id}" type="number" inputmode="decimal" placeholder="Gramos"><button class="p" onclick="misAnade('${id}')">➕ Añadir</button></div>
 <details class="c" data-k="mo${id}"><summary>🆕 Alimento que no está</summary><input id="mn${id}" placeholder="Nombre"><small>Valores por 100 g (están en la etiqueta)</small>
 <div class="f"><input id="mk${id}" type="number" inputmode="decimal" placeholder="kcal"><input id="mp${id}" type="number" inputmode="decimal" placeholder="Prot."><input id="mh${id}" type="number" inputmode="decimal" placeholder="Hidr."><input id="mg${id}" type="number" inputmode="decimal" placeholder="Grasa"></div>
 <div class="f"><input id="mf${id}" type="number" inputmode="decimal" placeholder="Fibra"><input id="ma${id}" type="number" inputmode="decimal" placeholder="Azúcares"><input id="ms${id}" type="number" inputmode="decimal" placeholder="Sal"></div>
 <input id="mq${id}" type="number" inputmode="decimal" placeholder="Gramos que lleva"><label><input id="mw${id}" type="checkbox" style="width:auto"> Guardarlo en mis alimentos</label><br><button class="p" onclick="misOtro('${id}')">➕ Añadir</button></details>
 ${g.t==='d'?(act?'':`<button class="p" onclick="activaDes('${id}')">✅ Usarlo de normal</button>`)+`<button onclick="usaPlantilla('d','${id}');ve('menu')">📅 Solo en el día elegido</button>`:`<button class="p" onclick="usaPlantilla('${g.t==='s'?'e':g.t}','${id}');ve('menu')">📅 Comerlo en el día elegido</button>`}
 <button onclick="misBorra('${id}')">🗑️ Borrar este ${NOMT[g.t]}</button></details>`}
function vGrupos(t){const l=misDe(t),R=RECETAS.filter(r=>t==='d'?r.t==='d':t==='s'?r.t==='m':sirve(r,t));
 return `<h2>${ICT[t]} Mis ${t==='s'?'snacks':NOMT[t]+(t==='c'?'as':t==='d'?'s':'s')}</h2><p class="s">${t==='d'?'Guarda tus desayunos con nombre. Uno es el que usas de normal y los demás los eliges cuando quieras.':'Guarda lo que sueles repetir con un nombre y elígelo el día que quieras, sin escribirlo otra vez.'}</p>
 ${l.map(grupoCard).join('')||'<div class="c">Todavía no tienes ninguno.</div>'}
 <button class="p" onclick="nuevoGrupo('${t}')">➕ Nuevo ${NOMT[t]} (con mis alimentos)</button>
 <small>O parte de una receta de la app</small><select onchange="importaReceta('${t}',this.value);this.value=''"><option value="">Elige una receta…</option>${R.map(r=>`<option value="${esc(r.n)}">${esc(r.n)}</option>`).join('')}</select>
 <p class="s">También puedes guardar lo que apuntes en el Menú con «💾 Guardar para repetirla».</p>`}
