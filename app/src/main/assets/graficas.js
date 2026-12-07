/* Gráficas de pasos y entrenos (día / semana / mes) + aviso del widget */
const GS={p:{m:'sem',ref:'',sub:'dias'},e:{m:'sem',ref:'',sub:'dias'}};
const iso=d=>d.toLocaleDateString('sv'),mkD=s=>new Date(s+'T12:00:00'),masD=(s,n)=>{const x=mkD(s);x.setDate(x.getDate()+n);return iso(x)},
 lunes=s=>masD(s,-((mkD(s).getDay()+6)%7)),mesDe=s=>s.slice(0,7),
 masMes=(s,n)=>{const x=mkD(s.slice(0,7)+'-15');x.setMonth(x.getMonth()+n);return iso(x)},
 diasMes=s=>{const x=mkD(s.slice(0,7)+'-01'),r=[];while(x.getMonth()===mkD(s).getMonth()){r.push(iso(x));x.setDate(x.getDate()+1)}return r};
const metaPasos=()=>S.metaPasos||10000;
const valD={p:d=>d===hoy()?pasosHoy():(S.pasosD?.[d]||0),e:d=>S.historial.filter(h=>iso(new Date(h.f))===d).reduce((a,h)=>a+h.min,0)};
const gSt=k=>{const g=GS[k];if(!g.ref)g.ref=hoy();return g};
function gSet(k,m,v){const g=gSt(k);if(m==='m')g.m=v;else if(m==='sub')g.sub=v;else if(m==='ref')g.ref=v||hoy();render()}
function gMueve(k,n){const g=gSt(k);g.ref=g.m==='mes'?masMes(g.ref,n):masD(g.ref,g.m==='sem'?7*n:n);render()}
function gIr(k,m,ref){const g=gSt(k);g.m=m;g.ref=ref;render()}
function ponMeta(v){v=Math.round(+v);if(v>=500&&v<=100000){S.metaPasos=v;guarda();render()}}

/* barras SVG: items {l,v,c:'código al tocar',x:true si es el seleccionado} */
function barras(items,{meta=0,media=0,u=''}={}){
 const W=340,H=170,pl=34,pb=20,pt=10,mx=Math.max(1,...items.map(i=>i.v),meta*1.05,media),nice=(()=>{const p=Math.pow(10,Math.floor(Math.log10(mx))),m=mx/p;return(m<=1?1:m<=2?2:m<=5?5:10)*p})(),
  bw=(W-pl)/items.length,y=v=>pt+(H-pt-pb)*(1-v/nice),cada=Math.ceil(items.length/(items.length>14?8:items.length));
 const fm=v=>v>=1000?(v/1000).toFixed(v%1000?1:0).replace('.',',')+'k':Math.round(v);
 return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
 ${[0,.5,1].map(f=>`<line x1="${pl}" x2="${W}" y1="${y(nice*f)}" y2="${y(nice*f)}" stroke="#ffffff22"/><text x="${pl-4}" y="${y(nice*f)+3}" text-anchor="end" font-size="9" fill="#aaa">${fm(nice*f)}</text>`).join('')}
 ${items.map((it,i)=>{const x=pl+i*bw+bw*.12,w=bw*.76,h=Math.max(it.v>0?2:0,(H-pt-pb)*it.v/nice),ok=meta&&it.v>=meta;
  return `<g ${it.c?`onclick="${it.c}"`:''}><rect x="${pl+i*bw}" y="${pt}" width="${bw}" height="${H-pt}" fill="transparent"/><rect x="${x}" y="${H-pb-h}" width="${w}" height="${h}" rx="${Math.min(4,w/2)}" fill="${ok?'#4cd964':'var(--acento)'}" opacity="${it.x?1:.75}"/>${it.x?`<rect x="${x-1}" y="${H-pb-h-1}" width="${w+2}" height="${h+2}" rx="5" fill="none" stroke="#fff" stroke-width="1.5"/>`:''}${i%cada===0?`<text x="${x+w/2}" y="${H-5}" text-anchor="middle" font-size="9" fill="#aaa">${it.l}</text>`:''}</g>`}).join('')}
 ${meta?`<line x1="${pl}" x2="${W}" y1="${y(meta)}" y2="${y(meta)}" stroke="#4cd964" stroke-dasharray="5 4"/><text x="${W}" y="${y(meta)-3}" text-anchor="end" font-size="9" fill="#4cd964">objetivo ${fm(meta)}</text>`:''}
 ${media?`<line x1="${pl}" x2="${W}" y1="${y(media)}" y2="${y(media)}" stroke="#ffb340" stroke-dasharray="2 3"/><text x="${pl+2}" y="${y(media)-3}" font-size="9" fill="#ffb340">media ${fm(media)}${u}</text>`:''}</svg>`}

const DS=['L','M','X','J','V','S','D'],fechaL=s=>mkD(s).toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'}),mesL=s=>mkD(s).toLocaleDateString('es',{month:'long',year:'numeric'});
function mediaDe(vs){const a=vs.filter(v=>v>0);return a.length?a.reduce((x,y)=>x+y,0)/a.length:0}

function grafCard(k){
 const g=gSt(k),P=k==='p',val=valD[k],hy=hoy(),tit=P?'👟 Pasos':'🏋️ Entrenamientos',u=P?'':' min';
 let items=[],cab='',resumen='',meta=P?metaPasos():0,extra='',inp='';
 if(g.m==='dia'){
  cab=fechaL(g.ref);inp=`<input type="date" value="${g.ref}" max="${hy}" onchange="gSet('${k}','ref',this.value)">`;
  if(P){const h=g.ref===hy||S.pasosH?.[g.ref]?(S.pasosH?.[g.ref]||Array(24).fill(0)):null,tot=val(g.ref);
   if(h){const ahora=new Date().getHours();items=h.map((v,i)=>({l:i,v:Math.round(v),x:g.ref===hy&&i===ahora}));
    resumen=`<b>${tot.toLocaleString('es')}</b> pasos · ≈ ${(tot*S.altura*.415/1e5).toFixed(1).replace('.',',')} km · ≈ ${Math.round(tot*S.altura*.415/1e5*S.peso*.55)} kcal`;extra='<p class="s">El reparto por horas es aproximado: se calcula cada vez que se leen los pasos.</p>';meta=0}
   else{resumen=tot?`<b>${tot.toLocaleString('es')}</b> pasos ese día`:'Sin datos de ese día.';extra='<p class="s">De este día solo se guardó el total, no las horas.</p>'}}
  else{const l=S.historial.filter(h=>iso(new Date(h.f))===g.ref);resumen=l.length?l.map(h=>`<div class="c"><b>${h.min} min${h.modo?' · '+h.modo:''}</b><br><small>${h.ej.map(e=>e.n).join(', ')}</small></div>`).join(''):'Ese día no entrenaste.'}
 }else{
  let dias,agr=false;
  if(g.m==='sem'){const l=lunes(g.ref);dias=Array.from({length:7},(_,i)=>masD(l,i));cab=`Semana del ${mkD(l).toLocaleDateString('es',{day:'numeric',month:'short'})} al ${mkD(dias[6]).toLocaleDateString('es',{day:'numeric',month:'short'})}`;inp=`<input type="date" value="${g.ref}" max="${hy}" onchange="gSet('${k}','ref',this.value)">`;
   items=dias.map((d,i)=>({l:DS[i],v:d>hy?0:val(d),c:d>hy?'':`gIr('${k}','dia','${d}')`,x:d===hy}))}
  else{dias=diasMes(g.ref);cab=mesL(g.ref);inp=`<input type="month" value="${mesDe(g.ref)}" max="${mesDe(hy)}" onchange="gSet('${k}','ref',this.value?this.value+'-15':'')">`;
   if(g.sub==='dias')items=dias.map(d=>({l:+d.slice(8),v:d>hy?0:val(d),c:d>hy?'':`gIr('${k}','dia','${d}')`,x:d===hy}));
   else{const ws=[...new Set(dias.map(lunes))];items=ws.map(w=>{const ds=Array.from({length:7},(_,i)=>masD(w,i)).filter(d=>dias.includes(d)&&d<=hy),sum=ds.reduce((a,d)=>a+val(d),0),n=ds.filter(d=>val(d)>0).length;
     return{l:mkD(w).getDate()+'/'+(mkD(w).getMonth()+1),v:P?(n?Math.round(sum/n):0):sum,c:`gIr('${k}','sem','${w}')`,x:ds.includes(hy)}});agr=true}}
  const vs=g.m==='mes'&&g.sub==='sem'?items.map(i=>i.v):dias.filter(d=>d<=hy).map(val),med=mediaDe(vs),tot=dias.filter(d=>d<=hy).reduce((a,d)=>a+val(d),0);
  if(P){const ok=dias.filter(d=>d<=hy&&val(d)>=meta).length;resumen=`Media <b>${Math.round(med).toLocaleString('es')}</b> pasos/día${g.m==='mes'&&g.sub==='sem'?' por semana':''} · objetivo cumplido <b>${ok}</b> día${ok===1?'':'s'} · total ${tot.toLocaleString('es')}`}
  else{const n=S.historial.filter(h=>dias.includes(iso(new Date(h.f)))).length;resumen=`<b>${n}</b> entreno${n===1?'':'s'} · <b>${tot}</b> min en total`}
  extra=g.m==='mes'&&g.sub==='sem'?`<p class="s">${P?'Cada barra es la media diaria de esa semana.':'Cada barra son los minutos de esa semana.'} Toca una para verla por días.</p>`:'<p class="s">Toca una barra para ver ese '+(g.m==='sem'?'día':'día')+'.</p>';
  items.med=med;
 }
 const med=items.med||0;
 return `<div class="c"><b>${tit}</b>
 <div class="seg">${[['dia','Día'],['sem','Semana'],['mes','Mes']].map(([m,n])=>`<button class="${g.m===m?'on':''}" onclick="gSet('${k}','m','${m}')">${n}</button>`).join('')}</div>
 ${g.m==='mes'?`<div class="seg">${[['dias','Por días'],['sem','Por semanas']].map(([m,n])=>`<button class="${g.sub===m?'on':''}" onclick="gSet('${k}','sub','${m}')">${n}</button>`).join('')}</div>`:''}
 <div style="display:flex;align-items:center;gap:6px;margin:6px 0"><button onclick="gMueve('${k}',-1)" aria-label="Anterior">◀</button><b style="flex:1;text-align:center">${cab}</b><button onclick="gMueve('${k}',1)" aria-label="Siguiente" ${g.ref>=hoy()||(g.m==='mes'&&mesDe(g.ref)>=mesDe(hoy()))?'disabled style="opacity:.3"':''}>▶</button></div>
 ${inp}${items.length?barras(items,{meta,media:med,u}):''}<p>${resumen}</p>${extra}
 ${P?`<small>Objetivo diario (pasos)</small><div style="display:flex;gap:6px"><button onclick="ponMeta(${metaPasos()-1000})">−1000</button><input type="number" inputmode="numeric" value="${metaPasos()}" onchange="ponMeta(this.value)"><button onclick="ponMeta(${metaPasos()+1000})">+1000</button></div>`:''}</div>`}

/* aviso para poner el widget (al entrar en Progreso) */
function avisoWidget(){const A=window.Android;if(!A?.anadirWidget||!PRINCIPAL||S.wNo||(S.wMas||0)>Date.now())return'';let puesto=false;try{puesto=A.widgetPuesto?.()}catch(e){}if(puesto)return'';
 return `<div style="position:fixed;inset:0;background:#000a;z-index:50;display:flex;align-items:center;justify-content:center;padding:20px"><div class="c" style="max-width:340px;margin:0"><b style="font-size:18px">🧩 ¡Tienes un widget!</b><p>Puedes ver tus pasos, km y kcal de hoy desde el escritorio, con tus colores.</p><button class="p" style="width:100%;margin:4px 0" onclick="wAviso('si')">➕ Añadir el widget</button><button style="width:100%;margin:4px 0" onclick="wAviso('luego')">⏰ Recuérdamelo más tarde</button><button style="width:100%;margin:4px 0" onclick="wAviso('no')">🚫 No recordármelo más</button></div></div>`}
function wAviso(o){if(o==='no')S.wNo=true;else S.wMas=Date.now()+(o==='si'?864e5:3*864e5);guarda();if(o==='si')anadeWidget();render()}
