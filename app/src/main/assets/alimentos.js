/* ===== Alimentos para apuntar comidas propias + fibra, azúcares y sal ===== */
/* fibra, azúcares y sal (g por 100 g) de los alimentos de las recetas */
const MIC={cebolla:[1.7,4,.01],maiz:[13,.9,.02],chocolate:[13,12,.02],pollo:[0,0,.18],pavo:[0,0,.2],ternera:[0,0,.17],salmon:[0,0,.15],merluza:[0,0,.25],atun:[0,0,.8],huevo:[0,.4,.35],claras:[0,.5,.4],tofu:[1,.5,.03],
 arroz:[1.3,.1,.01],pasta:[8,2,.01],patata:[2.2,.8,.01],boniato:[3,4.2,.1],pan:[7,4,1.2],avena:[10,1,.02],tortitas:[3,1,.3],lentejas:[4,1,.1],garbanzos:[5,1.5,.4],yogur:[0,4,.1],queso:[0,3.5,.2],leche:[0,4.8,.13],bebida:[.6,.2,.1],
 platano:[2.6,12,0],fresas:[2,5,0],manzana:[2.4,10,0],aceite:[0,0,0],nueces:[6.7,2.6,0],aguacate:[6.7,.7,.01],verdura:[2.5,2.5,.05],tomate:[1.2,2.6,.02],espinacas:[2.2,.4,.2]};
/* unidades habituales: gramos de una unidad */
const UN={huevo:[55,'huevo'],platano:[120,'plátano'],manzana:[180,'manzana'],pan:[30,'rebanada']};
/* nombre, kcal, prot, hidr, grasa, fibra, azúcares, sal [, [g por unidad, nombre]] — por 100 g, orientativo (tablas tipo BEDCA/USDA) */
const EXTRA=[
['Huevo a la plancha',196,13.6,.8,15,0,.4,.4,[60,'huevo']],['Huevo cocido',155,12.6,1.1,10.6,0,1.1,.4,[55,'huevo']],['Tortilla francesa',185,12,.6,14.5,0,.5,.5,[110,'tortilla de 2 huevos']],['Tortilla de patata',190,6,14,12,1.2,1,.7,[150,'ración']],
['Patata hervida',86,1.9,20,.1,1.8,.9,.02,[120,'patata']],['Patata frita (sartén o freidora)',300,3.8,38,15,3.5,.5,.4],['Patatas fritas de bolsa',536,6.6,53,33,4.4,.5,1.3],
['Pechuga de pollo a la plancha',165,31,0,3.6,0,0,.2],['Muslo de pollo asado sin piel',190,26,0,9,0,0,.25],['Filete de ternera a la plancha',190,29,0,8,0,0,.2],['Lomo de cerdo a la plancha',190,29,0,8,0,0,.2],['Carne picada mixta cocinada',250,25,0,16,0,0,.3],['Hamburguesa de ternera cocinada',250,26,0,16,0,0,.5,[100,'hamburguesa']],
['Pan de hamburguesa',270,9,48,4,2.5,5,1.2,[60,'pan']],['Pan blanco (barra)',265,9,52,1.5,2.5,3,1.2,[30,'rebanada']],['Pan de molde',250,8,47,3,2.5,4,1.1,[28,'rebanada']],['Wrap / tortilla de trigo',300,8,50,7,2.5,3,1.5,[60,'tortilla']],
['Macarrones o espaguetis cocidos',158,5.8,31,.9,1.8,.6,.01],['Pasta integral cocida',124,5.3,25,1.1,3.9,.6,.01],['Arroz blanco cocido',130,2.7,28,.3,.4,.1,.01],['Arroz integral cocido',123,2.7,26,1,1.6,.4,.01],['Paella de pollo y verduras',140,7,18,4,1,1,.6],
['Tomate frito (envasado)',80,1.4,11,3.5,1.5,8.5,.9],['Pizza margarita',250,10,31,9,2,3.5,1.3,[110,'porción']],['Pizza de jamón y queso / pepperoni',270,12,29,12,2,3.5,1.5,[110,'porción']],
['Queso mozzarella',280,22,2.2,22,0,1,.6],['Queso curado',400,26,.5,33,0,.5,1.8],['Queso en lonchas',300,20,2,24,0,1,1.7,[20,'loncha']],['Queso fresco de Burgos',170,12,3.5,12,0,3,.8],['Queso cottage',98,11,3.4,4.3,0,2.7,.8],
['Jamón cocido (york)',105,17,1,3.5,0,.8,1.8,[20,'loncha']],['Jamón serrano',200,30,0,9,0,0,4.5],['Pavo en fiambre',95,17,1.5,2,0,1,1.7],['Chorizo',440,23,2,38,0,1,3.7],['Salchichas tipo frankfurt',270,11,4,23,0,2,2.2,[50,'salchicha']],['Bacon frito',540,37,1.4,42,0,0,3.9],
['Croquetas',220,6,20,12,1.2,1.5,1.1,[30,'croqueta']],['Empanadilla',330,8,32,19,1.5,2,1.2,[60,'empanadilla']],['Lentejas estofadas con chorizo',120,7,14,4,3.5,1,.7],['Alubias cocidas',95,6.5,14,.5,6,.5,.4],['Hummus',230,7,14,16,5.5,.3,.9],
['Atún en lata en aceite (escurrido)',190,27,0,9,0,0,.9],['Sardinas en lata',210,24,0,12,0,0,1],['Bacalao cocinado',105,23,0,.9,0,0,.5],['Gambas cocidas',99,21,0,1.1,0,0,1.3],
['Lechuga',15,1.4,2,.2,1.3,.8,.02],['Zanahoria',41,.9,9.6,.2,2.8,4.7,.15,[80,'zanahoria']],['Brócoli cocido',35,2.4,7,.4,3.3,1.4,.03],['Champiñones',22,3.1,3.3,.3,1,2,.01],['Pimiento',28,1,6,.3,1.7,4,.01],['Calabacín',17,1.2,3.1,.3,1,2.5,.02],['Judías verdes cocidas',31,1.8,7,.2,3.4,3.3,.01],['Coliflor',25,1.9,5,.3,2,1.9,.02],['Pepino',15,.7,3.6,.1,.5,1.7,.01],['Guisantes cocidos',80,5,14,.4,5.5,5,.02],['Maíz dulce en lata',100,3,17,1.5,2.5,5,.6],['Aceitunas',145,1,4,15,3,0,3.5],
['Naranja',47,.9,12,.1,2.4,9,0,[150,'naranja']],['Mandarina',53,.8,13,.3,1.8,10.6,0,[80,'mandarina']],['Uvas',69,.7,18,.2,.9,15.5,0],['Pera',57,.4,15,.1,3.1,9.8,0,[170,'pera']],['Kiwi',61,1.1,15,.5,3,9,0,[75,'kiwi']],['Sandía',30,.6,8,.2,.4,6,0],['Melón',34,.8,8,.2,.9,8,.02],['Piña',50,.5,13,.1,1.4,10,0],['Melocotón',39,.9,10,.3,1.5,8.4,0,[150,'melocotón']],
['Yogur natural',61,3.5,4.7,3.3,0,4.7,.1,[125,'yogur']],['Yogur de sabores / azucarado',90,3.5,14,2.5,0,13,.15,[125,'yogur']],['Leche entera',64,3.3,4.7,3.6,0,4.7,.1],['Kéfir',55,3.5,4.5,2,0,4.5,.1],['Leche de avena',45,.5,7,1.5,.8,4,.1],
['Galletas María',440,7,74,12,2.5,20,.8,[7,'galleta']],['Cereales de chocolate',380,7,78,3,5,25,.5],['Muesli',370,10,64,7,8,15,.05],['Cruasán',400,8,45,21,2,10,1,[60,'cruasán']],['Magdalena',430,6,52,22,1.5,25,.7,[40,'magdalena']],
['Chocolate con leche',535,7.5,59,30,2,56,.2],['Chocolate negro 70%',570,8,35,41,10,25,.02],['Helado de vainilla',200,3.5,24,11,.5,21,.15],['Azúcar',400,0,100,0,0,100,0],['Miel',304,.3,82,0,.2,82,0],['Mermelada',250,.4,62,.1,.8,55,.05],['Crema de cacao y avellanas',540,6,58,31,3.4,56,.1],['Crema de cacahuete',590,25,16,50,6,9,.5],
['Almendras',580,21,22,50,12,4,.01],['Cacahuetes',590,26,16,50,8.5,4,.01],['Pistachos',560,20,28,45,10,8,.01],['Anacardos',570,18,30,44,3.3,6,.02],
['Coca-Cola / refresco con azúcar',42,0,10.6,0,0,10.6,0],['Refresco zero',0,0,0,0,0,0,0],['Zumo de naranja',45,.7,10,.2,.2,8.4,0],['Cerveza',43,.4,3.6,0,0,0,.01],['Vino tinto',85,.1,2.6,0,0,.6,0],['Café solo',2,.1,0,0,0,0,0],
['Mayonesa',680,1,2,75,0,1,1.5],['Ketchup',110,1.2,26,.1,.9,22,2],['Mantequilla',740,.8,.1,82,0,.1,.1],['Proteína en polvo (whey)',380,78,6,6,1,4,.5,[30,'cacito']]];
const micro=a=>{if(MIC[a])return MIC[a];const p=(S.productos||[]).find(x=>x.id===a);return p?[p.fi||0,p.az||0,p.sa||0]:[0,0,0]};
const MI0=()=>({fi:0,az:0,sa:0});
const m100=(o,x,g)=>{o.fi+=(x.fi||0)*g/100;o.az+=(x.az||0)*g/100;o.sa+=(x.sa||0)*g/100;return o};
const filaMic=m=>`🌾 Fibra ${m.fi.toFixed(1).replace('.',',')} g · 🍬 Azúcares ${m.az.toFixed(1).replace('.',',')} g · 🧂 Sal ${m.sa.toFixed(1).replace('.',',')} g`;
const microIng=ing=>ing.reduce((o,[a,g])=>{const[fi,az,sa]=micro(a);return m100(o,{fi,az,sa},g)},MI0());
/* base completa: recetas + productos + extra + mis alimentos */
function FOODS(){const m=new Map();
 for(const[id,x]of Object.entries(AL)){if(id[0]==='_')continue;const[fi,az,sa]=micro(id),u=UN[id];m.set(x[0].toLowerCase(),{n:x[0],k:x[1],p:x[2],h:x[3],gr:x[4],fi,az,sa,u})}
 for(const x of EXTRA)m.set(x[0].toLowerCase(),{n:x[0],k:x[1],p:x[2],h:x[3],gr:x[4],fi:x[5],az:x[6],sa:x[7],u:x[8]});
 for(const x of S.misAl||[])m.set(x.n.toLowerCase(),{...x});
 return m}
const buscaAl=n=>FOODS().get(String(n).trim().toLowerCase());
const listaAl=()=>`<datalist id="listaal">${[...FOODS().values()].sort((a,b)=>a.n.localeCompare(b.n)).map(x=>`<option value="${esc(x.n)}">`).join('')}</datalist>`;
const slotsOrden=['d','x','a','m','c','e'];
function pistaAl(t,i=t){const x=buscaAl($('#bn'+i).value),h=$('#bh'+i),u=$('#bu'+i);if(!x){h.textContent='';u.hidden=true;return}
 h.innerHTML=`Por 100 g: ${Math.round(x.k)} kcal · P ${x.p} · H ${x.h} · G ${x.gr}<br>🌾 ${x.fi} · 🍬 ${x.az} · 🧂 ${x.sa}${x.u?`<br>1 ${x.u[1]} ≈ ${x.u[0]} g`:''}`;
 u.hidden=!x.u;u.placeholder=x.u?'o nº de '+x.u[1]+'(s)':''}
function unidadAl(t,i=t){const x=buscaAl($('#bn'+i).value),n=+$('#bu'+i).value.replace(',','.');if(x?.u&&n>0)$('#bg'+i).value=Math.round(x.u[0]*n)}
function guardaComido(t,x,g){const f=fecha(dia);S.comido={...S.comido,[f]:[...(S.comido[f]||[]),{n:limpio(x.n),k:+x.k||0,p:+x.p||0,h:+x.h||0,gr:+x.gr||0,fi:+x.fi||0,az:+x.az||0,sa:+x.sa||0,g,t}]};abierta['mi'+t]=true;guarda();render()}
function anadeComida(t,i=t){const x=buscaAl($('#bn'+i).value),g=+$('#bg'+i).value;if(!x)return alert('Elige un alimento de la lista, o créalo abajo en «Otro alimento».');if(!(g>0))return alert('Pon los gramos (o ml).');guardaComido(t,x,g)}
function anadeOtro(t,id=t){const v=i=>$('#'+i+id).value,n=limpio(v('on')),x={n,k:+v('ok'),p:+v('op'),h:+v('oh'),gr:+v('og'),fi:+v('of')||0,az:+v('oa')||0,sa:+v('os')||0},g=+v('oq')||100;
 if(!n||!(x.k>=0)||v('ok')==='')return alert('Pon el nombre y las kcal por 100 g.');if([x.k,x.p,x.h,x.gr,x.fi,x.az,x.sa].some(y=>y<0)||x.k>900||x.p+x.h+x.gr>101)return alert('Revisa los valores: son por 100 g.');
 if($('#ow'+id).checked)S.misAl=[...(S.misAl||[]).filter(y=>y.n.toLowerCase()!==n.toLowerCase()),x];guardaComido(t,x,g)}
function borraReg(i){const f=fecha(dia);S.comido={...S.comido,[f]:S.comido[f].filter((_,j)=>j!==i)};guarda();render()}
function vuelvePropuesta(t){const f=fecha(dia);S.comido={...S.comido,[f]:(S.comido[f]||[]).filter(x=>x.t!==t)};guarda();render()}
function guardaPlantilla(t){const f=fecha(dia),it=(S.comido[f]||[]).filter(x=>x.t===t);if(!it.length)return;const n=limpio(prompt('Ponle un nombre (p. ej. «Pizza del viernes»)','')||'');if(!n)return;
 S.plantillas=[...(S.plantillas||[]),{id:'p'+Date.now(),n,it:it.map(({t,...r})=>r)}];guarda();render()}
function usaPlantilla(t,id){const p=(S.plantillas||[]).find(x=>x.id===id);if(!p)return;const f=fecha(dia);S.comido={...S.comido,[f]:[...(S.comido[f]||[]),...p.it.map(x=>({...x,t}))]};abierta['mi'+t]=true;guarda();render()}
function borraPlantilla(id){if(!confirm('¿Borrar esta comida guardada?'))return;S.plantillas=(S.plantillas||[]).filter(x=>x.id!==id);guarda();render()}
/* formulario para añadir alimentos a una comida */
const constructor=(t,id=t)=>`<div class="c cons"><b>✍️ Apunta lo que comes</b><p class="s">Busca el alimento (pizza, macarrones, huevo a la plancha…), pon los gramos y la app suma kcal, macros, fibra, azúcares y sal.</p>
 <input id="bn${id}" list="listaal" placeholder="Buscar alimento…" oninput="pistaAl('${t}','${id}')" autocomplete="off"><div id="bh${id}" class="s"></div>
 <input id="bu${id}" hidden inputmode="decimal" oninput="unidadAl('${t}','${id}')"><input id="bg${id}" type="number" inputmode="decimal" placeholder="Gramos (o ml)"><button class="p" onclick="anadeComida('${t}','${id}')">➕ Añadir</button>
 ${(S.plantillas||[]).length?`<small>Repetir una comida guardada</small><select onchange="if(this.value)usaPlantilla('${t}',this.value)"><option value="">Elige…</option>${S.plantillas.map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select>`:''}
 <details class="c" data-k="otro${id}"><summary>🆕 Otro alimento (lo escribo yo)</summary><input id="on${id}" placeholder="Nombre"><small>Valores por 100 g (están en la etiqueta)</small>
 <div class="f"><input id="ok${id}" type="number" inputmode="decimal" placeholder="kcal"><input id="op${id}" type="number" inputmode="decimal" placeholder="Prot."><input id="oh${id}" type="number" inputmode="decimal" placeholder="Hidr."><input id="og${id}" type="number" inputmode="decimal" placeholder="Grasa"></div>
 <div class="f"><input id="of${id}" type="number" inputmode="decimal" placeholder="Fibra"><input id="oa${id}" type="number" inputmode="decimal" placeholder="Azúcares"><input id="os${id}" type="number" inputmode="decimal" placeholder="Sal"></div>
 <input id="oq${id}" type="number" inputmode="decimal" placeholder="Gramos que comes"><label><input id="ow${id}" type="checkbox" style="width:auto"> Guardarlo en mis alimentos</label><br><button class="p" onclick="anadeOtro('${t}','${id}')">➕ Añadir</button></details></div>`;
/* tarjeta de una comida apuntada por mí */
function miComida(P,t){const L=(S.comido[P.f]||[]).map((x,i)=>({x,i})).filter(o=>o.x.t===t),tot=CERO(),mi=MI0();
 L.forEach(({x})=>{mas(tot,[x.k,x.p,x.h,x.gr],x.g);m100(mi,x,x.g)});
 return `<details class="ej" data-k="mi${t}" style="--z:${COL[t]||'#4fd1ff'}" ${abierta['mi'+t]?'open':''} ontoggle="abierta['mi${t}']=this.open"><summary class="cab"><i>✍️</i><div><small>${NOM[t]} · ${Math.round(tot.k)} kcal</small><b>Mi comida</b></div><em>▾</em></summary>
 ${L.map(({x,i})=>`<div class="c"><b>${esc(x.n)}</b>: ${x.g} g<br><small>${fila(mas(CERO(),[x.k,x.p,x.h,x.gr],x.g))}</small><br><small>${filaMic(m100(MI0(),x,x.g))}</small><br><button onclick="borraReg(${i})">🗑️ Quitar</button></div>`).join('')}
 <div class="c"><b>Total</b><br>${fila(tot)}<br>${filaMic(mi)}</div>${constructor(t)}
 <button onclick="guardaPlantilla('${t}')">💾 Guardar para repetirla</button><button onclick="vuelvePropuesta('${t}')">↩️ Volver a la propuesta de la app</button></details>`}
/* total de fibra, azúcares y sal del día */
function microDia(P){const o=MI0();P.com.forEach(x=>m100(o,x,x.g));if(P.propio&&!P.ay)desayunoCalc().forEach(x=>m100(o,x,x.g));P.comidas.forEach(c=>{if(c.ing){const m=microIng(c.ing);o.fi+=m.fi;o.az+=m.az;o.sa+=m.sa}});return o}
function microCard(P){const m=microDia(P),fi=Math.max(20,Math.round(14*P.obj.k/1000)),az=Math.round(P.obj.k*.1/4);
 const col=(n,v,mx,u,bien,c)=>`<div>${n}<b>${v.toFixed(1).replace('.',',')}${bien?'/'+mx:' / máx. '+mx} ${u}</b><div class="barra"><div style="width:${Math.min(100,v/mx*100)}%;background:${!bien&&v>mx?'#ff5d5d':c}"></div></div></div>`;
 return `<div class="macros">${col('🌾 Fibra',m.fi,fi,'g',true,'#4cd964')}${col('🍬 Azúcares',m.az,az,'g',false,'#ffd43b')}${col('🧂 Sal',m.sa,5,'g',false,'#4fd1ff')}</div><p class="s">Fibra: unos 14 g por cada 1000 kcal. Azúcares y sal: tope orientativo de la OMS (azúcares libres bajo el 10 % de las kcal; sal bajo 5 g). Los azúcares de la fruta y la leche también suman aquí.</p>`}
