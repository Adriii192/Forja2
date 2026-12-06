/* Presentación de bienvenida (carrusel) */
const TOUR=[
 ['💪','Bienvenido a Forja2','Tu entrenador y tu nutricionista de bolsillo. Gratis, sin conexión y con los datos solo en tu móvil. Desliza para ver qué hace cada pestaña.'],
 ['🏋️','Entreno','Cada día te propone una rutina según tu tiempo, tu material y tu objetivo: fuerza, circuito, HIIT, calistenia… con fotos, cuentas atrás, voz y música.'],
 ['🗺️','Mi plan','Tu ciclo de 4 semanas, tu evaluación y la academia con las técnicas de entrenamiento explicadas paso a paso.'],
 ['🥗','Comida','Menús con los gramos exactos, recetas, cocina para varios días y lista de la compra. Puedes apuntar lo que comes tú, con fibra, azúcares y sal, y ajustar las kcal a tu fase.'],
 ['📈','Progreso','Tus pasos, km y kcal con gráficas por día, semana y mes, tus entrenos, tu peso, medallas y retos.'],
 ['🧩','Widget','Pon los pasos de hoy en el escritorio con tus colores, degradados y el tamaño que quieras.'],
 ['⚙️','Ajustes','Cambia colores, sonido, música, material y tus datos. Y guarda copias de seguridad cuando quieras.']];
let tourOn=!S.ok&&!S.tour,tourI=0,tx=null;
function tourVe(n){tourI=Math.max(0,Math.min(TOUR.length-1,n));render()}
function tourFin(){S.tour=true;tourOn=false;guarda();render();scrollTo(0,0)}
function tourVista(){return `<div class="tour" ontouchstart="tx=event.touches[0].clientX" ontouchend="if(tx!==null){const d=event.changedTouches[0].clientX-tx;if(Math.abs(d)>50)tourVe(tourI+(d<0?1:-1));tx=null}">
 <button class="saltar" onclick="tourFin()">Saltar</button>
 <div class="tpista" style="transform:translateX(-${tourI*100}%)">${TOUR.map(([i,t,d])=>`<div class="tdiap"><div class="tico">${i}</div><h1>${t}</h1><p>${d}</p></div>`).join('')}</div>
 <div class="tpie"><div class="tpuntos">${TOUR.map((_,i)=>`<i class="${i===tourI?'on':''}" onclick="tourVe(${i})"></i>`).join('')}</div>
 <div class="tbot">${tourI?`<button onclick="tourVe(${tourI-1})">‹ Atrás</button>`:'<span></span>'}<button class="p" onclick="${tourI===TOUR.length-1?'tourFin()':`tourVe(${tourI+1})`}">${tourI===TOUR.length-1?'¡Empezar! 🚀':'Siguiente ›'}</button></div></div></div>`}
function verTour(){tourI=0;tourOn=true;render();scrollTo(0,0)}
