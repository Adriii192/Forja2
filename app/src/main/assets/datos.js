// m: material (nada, mancuernas, comba, goma) · z: zona · les: lesiones con las que se evita
const EJ=[
 ['Press de pecho en suelo','mancuernas','pecho',['Hombro','Muñeca'],'Tumbado, codos a 45°, empuja hacia arriba.'],
 ['Flexiones inclinadas','nada','pecho',['Muñeca','Hombro'],'Manos en una mesa estable, cuerpo recto.'],
 ['Remo con mancuerna apoyado','mancuernas','espalda',[],'Mano y rodilla apoyadas, lleva el codo a la cadera.'],
 ['Remo sentado con goma','goma','espalda',[],'Sentado, goma en los pies, junta las escápulas.'],
 ['Press de hombro sentado','mancuernas','hombros',['Hombro','Espalda'],'Espalda apoyada, sube sin arquear.'],
 ['Elevaciones laterales','mancuernas','hombros',['Hombro'],'Brazos casi rectos hasta la altura del hombro.'],
 ['Curl de bíceps','mancuernas','brazos',['Muñeca'],'Codos pegados al cuerpo.'],
 ['Extensión de tríceps tumbado','mancuernas','brazos',['Muñeca','Hombro'],'Solo se mueven los antebrazos.'],
 ['Sentadilla goblet','mancuernas','piernas',['Rodilla','Espalda'],'Mancuerna al pecho, baja controlando.'],
 ['Puente de glúteo','nada','piernas',[],'Sube la cadera apretando glúteos.'],
 ['Abducción con goma de tela','goma','piernas',[],'Goma sobre las rodillas, ábrelas despacio.'],
 ['Bicho muerto','nada','abdomen',[],'Lumbar pegada al suelo, alterna brazo y pierna.'],
 ['Plancha sobre antebrazos','nada','abdomen',['Hombro'],'Cuerpo recto. Cada repetición son 3 segundos.'],
 ['Comba','comba','cardio',['Rodilla','Tobillo','Pierna','Muñeca'],'Saltos bajos y suaves.'],
 ['Marcha rápida en el sitio','nada','cardio',[],'Brazos activos, sin impacto.']

 ,['Zancada hacia atrás','nada','piernas',['Rodilla','Pierna','Tobillo'],'Paso largo atrás, tronco recto. Repeticiones por pierna.'],
 ['Peso muerto rumano','mancuernas','piernas',['Espalda'],'Cadera atrás, espalda recta, mancuernas pegadas.'],
 ['Aperturas en suelo','mancuernas','pecho',['Hombro'],'Brazos algo flexionados, abre y cierra.'],
 ['Apertura de goma al pecho','goma','espalda',[],'Brazos estirados, separa la goma.'],
 ['Press de hombro con goma','goma','hombros',['Hombro'],'Pisa la goma y empuja arriba.'],
 ['Curl martillo','mancuernas','brazos',['Muñeca'],'Palmas enfrentadas.'],
 ['Fondos en silla','nada','brazos',['Hombro','Muñeca'],'Silla estable, baja poco a poco.'],
 ['Elevación de piernas tumbado','nada','abdomen',['Espalda'],'Lumbar pegada al suelo.']
].map(([n,m,z,les,t])=>({n,m,z,les,t}));
// por 100 g en crudo (salvo indicado): kcal, proteína, hidratos, grasa, categorías. Valores orientativos
// imágenes: img/<índice>_0.jpg (inicio) y _1.jpg (final), de free-exercise-db (dominio público)
EJ.forEach((e,i)=>{if(i!==10&&i!==14)e.img=i});
EJ.push(...[{"n": "Press en banco con mancuernas", "m": "banco", "z": "pecho", "les": ["Hombro", "Muñeca"], "t": "Pies firmes, baja controlando.", "img": 23}, {"n": "Sentadilla búlgara", "m": "banco", "z": "piernas", "les": ["Rodilla", "Pierna", "Tobillo"], "t": "Pie trasero en el banco. Repeticiones por pierna.", "img": 24}, {"n": "Dominadas", "m": "dominadas", "z": "espalda", "les": ["Hombro", "Muñeca"], "t": "Sube llevando el pecho a la barra.", "img": 25}, {"n": "Elevación de rodillas colgado", "m": "dominadas", "z": "abdomen", "les": ["Hombro", "Muñeca", "Espalda"], "t": "Sin balanceo.", "img": 26}, {"n": "Balanceo con pesa rusa", "m": "kettlebell", "z": "piernas", "les": ["Espalda"], "t": "El impulso sale de la cadera.", "img": 27}, {"n": "Rueda abdominal", "m": "rueda", "z": "abdomen", "les": ["Espalda", "Hombro", "Muñeca"], "t": "Avanza solo hasta donde controles la espalda.", "img": 28}, {"n": "Bicicleta estática", "m": "bici", "z": "cardio", "les": ["Rodilla"], "t": "Alterna ritmo fuerte y suave.", "img": 29}]);
const N2=(n,m,z,les,t)=>({n,m,z,les,t});
EJ.push(
 N2('Sentarse y levantarse de silla','nada','piernas',[],'Silla estable, sube sin impulso.'),
 N2('Sentadilla sin peso','nada','piernas',['Rodilla'],'Cadera atrás y pecho arriba.'),
 N2('Sentadilla con salto','nada','piernas',['Rodilla','Tobillo','Pierna','Espalda'],'Aterriza suave, rodillas flexionadas.'),
 N2('Flexiones en pared','nada','pecho',[],'Cuerpo recto, acerca el pecho a la pared.'),
 N2('Flexiones','nada','pecho',['Muñeca','Hombro'],'Cuerpo recto, pecho cerca del suelo.'),
 N2('Paso lateral con toque','nada','cardio',[],'De lado a lado, sin saltar.'),
 N2('Boxeo al aire','nada','cardio',['Hombro'],'Puños rápidos, abdomen firme.'),
 N2('Saltos de tijera','nada','cardio',['Rodilla','Tobillo','Pierna','Hombro'],'Abre y cierra brazos y piernas.'),
 N2('Escaladores','nada','cardio',['Muñeca','Hombro','Espalda','Rodilla'],'En plancha, rodillas al pecho alternando.'),
 N2('Burpees','nada','cardio',['Muñeca','Hombro','Espalda','Rodilla','Tobillo','Pierna'],'Agáchate, plancha, vuelve y salta.')
);
/* dificultad: 1 suave, 2 media (por defecto), 3 exigente */
const DIF={1:['Sentarse y levantarse de silla','Flexiones en pared','Flexiones inclinadas','Puente de glúteo','Marcha rápida en el sitio','Paso lateral con toque','Bicho muerto','Abducción con goma de tela','Apertura de goma al pecho','Remo sentado con goma','Press de hombro con goma','Bicicleta estática'],
 3:['Zancada hacia atrás','Sentadilla búlgara','Peso muerto rumano','Sentadilla con salto','Press en banco con mancuernas','Flexiones','Dominadas','Elevación de rodillas colgado','Rueda abdominal','Balanceo con pesa rusa','Elevación de piernas tumbado','Escaladores','Burpees','Fondos en silla','Comba']};
const dif=e=>DIF[1].includes(e.n)?1:DIF[3].includes(e.n)?3:2;
const NOTA={'Marcha rápida en el sitio':'La foto es un skipping rápido; tú marcha en el sitio, sin saltar.','Paso lateral con toque':'La foto es un paso lateral rápido; tú sin saltar, tocando con el pie.','Remo sentado con goma':'La foto usa polea; tú haz el mismo gesto con la goma.','Peso muerto rumano':'La foto usa barra; tú con mancuernas.','Aperturas en suelo':'La foto usa banco; tú en el suelo.','Press de hombro sentado':'Apoya la espalda en una silla.','Extensión de tríceps tumbado':'La foto usa banco; puedes hacerlo en el suelo.','Remo con mancuerna apoyado':'Sirve una silla o cama estable.','Elevación de piernas tumbado':'La foto usa banco; tú en el suelo.'};
const AL={
 cebolla:['Cebolla y pimiento',30,1,6,0.2,['verdura']],maiz:['Maíz para palomitas (sin aceite)',365,11,64,4.5,[]],chocolate:['Chocolate negro 85%',590,10,19,46,[]],
 pollo:['Pechuga de pollo',110,23,0,1.5,['pollo','carne']],pavo:['Pavo picado magro',120,22,0,3.5,['carne']],ternera:['Ternera magra',135,21,0,5.5,['carne']],
 salmon:['Salmón',200,20,0,13,['pescado']],merluza:['Merluza',80,17,0,1.3,['pescado']],atun:['Atún al natural (escurrido)',110,25,0,1,['pescado']],
 huevo:['Huevo (1 ud. ≈ 55 g)',145,12.5,1,10,['huevo']],claras:['Claras de huevo',48,11,0.7,0.2,['huevo']],tofu:['Tofu firme',125,13,2,7.5,[]],
 arroz:['Arroz (crudo)',355,7,78,0.9,['arroz']],pasta:['Pasta integral (cruda)',350,13,66,2.5,['pasta']],patata:['Patata',77,2,17,0.1,['patata']],boniato:['Boniato',86,1.6,20,0.1,['patata']],
 pan:['Pan integral',250,10,43,3.5,[]],avena:['Copos de avena',375,13,60,7,[]],tortitas:['Tortitas de arroz',385,8,81,3,['arroz']],
 lentejas:['Lentejas cocidas',105,8,15,0.5,['legumbres']],garbanzos:['Garbanzos cocidos',140,8,19,2.6,['legumbres']],
 yogur:['Yogur griego 0%',57,10,4,0.2,['lácteos']],queso:['Queso fresco batido 0%',46,8,3.5,0.2,['lácteos']],leche:['Leche semidesnatada',46,3.3,4.8,1.6,['lácteos']],bebida:['Bebida de soja sin azúcar',35,3.3,0.8,1.9,[]],
 platano:['Plátano',90,1.1,20,0.3,['fruta']],fresas:['Fresas',33,0.7,6,0.3,['fruta']],manzana:['Manzana',52,0.3,12,0.2,['fruta']],
 aceite:['Aceite de oliva',900,0,0,100,[]],nueces:['Nueces',660,15,7,65,['frutos secos']],aguacate:['Aguacate',160,2,2,15,[]],
 verdura:['Verduras variadas',30,2,4,0.3,['verdura']],tomate:['Tomate',20,1,3.5,0.2,['verdura']],espinacas:['Espinacas',23,3,1.5,0.4,['verdura']]
};
// comida: d desayuno, a almuerzo, m merienda, c cena. ingredientes: [alimento, gramos base, papel p/h/g/v (v = cantidad fija)]
const R=(t,n,ic,i,pasos)=>({t,n,ic,i,pasos});
const RECETAS=[
 R('d','Gachas de avena con yogur','🥣',[['yogur',200,'p'],['avena',50,'h'],['nueces',15,'g']],['Calienta la avena con agua 2 minutos en el microondas.','Deja templar y mezcla con el yogur.','Añade las nueces troceadas y canela si te gusta.']),
 R('d','Tostadas con huevos revueltos','🍳',[['claras',150,'p'],['pan',80,'h'],['huevo',55,'g'],['tomate',80,'v']],['Bate el huevo con las claras.','Cuaja a fuego suave en sartén antiadherente.','Sirve sobre el pan tostado con el tomate.']),
 R('d','Tostada de aguacate y pavo','🥑',[['pavo',100,'p'],['pan',80,'h'],['aguacate',60,'g'],['tomate',80,'v']],['Cocina el pavo picado en la sartén con especias.','Tuesta el pan y chafa el aguacate encima.','Añade el pavo y el tomate.']),
 R('d','Bol de queso batido y plátano','🍌',[['queso',250,'p'],['platano',100,'h'],['nueces',15,'g']],['Pon el queso en un bol.','Corta el plátano por encima.','Termina con las nueces.']),
 R('a','Pollo con arroz y verduras','🍗',[['pollo',150,'p'],['arroz',70,'h'],['aceite',10,'g'],['verdura',200,'v']],['Cuece el arroz unos 18 minutos.','Haz el pollo a la plancha con la mitad del aceite hasta que no quede rosado.','Saltea la verdura con el resto y junta todo.']),
 R('a','Pasta integral con pavo y tomate','🍝',[['pavo',150,'p'],['pasta',75,'h'],['aceite',10,'g'],['tomate',200,'v']],['Cuece la pasta según el paquete.','Dora el pavo con el aceite.','Añade el tomate triturado, 10 minutos, y mezcla.']),
 R('a','Lentejas con atún','🥗',[['atun',100,'p'],['lentejas',220,'h'],['aceite',12,'g'],['verdura',150,'v']],['Enjuaga las lentejas cocidas.','Pica la verdura.','Mezcla con el atún y aliña con aceite y vinagre.']),
 R('a','Ternera con patata y ensalada','🥩',[['ternera',150,'p'],['patata',300,'h'],['aceite',10,'g'],['verdura',150,'v']],['Haz la patata troceada 8 minutos al microondas, tapada.','Cocina la ternera a la plancha.','Acompaña con ensalada aliñada.']),
 R('a','Garbanzos salteados con tofu','🫘',[['tofu',180,'p'],['garbanzos',180,'h'],['aceite',8,'g'],['espinacas',150,'v']],['Dora el tofu en dados.','Añade garbanzos y pimentón.','Incorpora las espinacas hasta que reduzcan.']),
 R('m','Yogur con fresas y nueces','🍓',[['yogur',170,'p'],['fresas',150,'h'],['nueces',12,'g']],['Lava y corta las fresas.','Mezcla con el yogur y las nueces.']),
 R('m','Tortitas de arroz con atún','🍘',[['atun',70,'p'],['tortitas',30,'h'],['aguacate',40,'g']],['Chafa el aguacate sobre las tortitas.','Pon el atún encima.']),
 R('m','Batido de soja, avena y manzana','🥤',[['bebida',300,'p'],['manzana',120,'h'],['avena',25,'h'],['nueces',10,'g']],['Trocea la manzana.','Tritura todo hasta que quede fino.']),
 R('m','Sándwich de pavo','🥪',[['pavo',80,'p'],['pan',60,'h'],['aguacate',30,'g'],['tomate',60,'v']],['Cocina el pavo a la plancha.','Monta el sándwich con aguacate y tomate.']),
 R('c','Merluza al horno con patata','🐟',[['merluza',180,'p'],['patata',220,'h'],['aceite',12,'g'],['verdura',200,'v']],['Corta la patata fina y hornea 15 minutos a 200 °C.','Pon encima la merluza y la verdura con el aceite.','Hornea 12 minutos más.']),
 R('c','Salmón con boniato y espinacas','🍣',[['salmon',140,'p'],['boniato',200,'h'],['aceite',5,'g'],['espinacas',150,'v']],['Hornea el boniato en dados 25 minutos a 200 °C.','Haz el salmón a la plancha, 4 minutos por lado.','Saltea las espinacas con el aceite.']),
 R('c','Tortilla de espinacas con pan','🥚',[['claras',180,'p'],['pan',60,'h'],['huevo',110,'g'],['espinacas',150,'v']],['Saltea las espinacas.','Añade huevos y claras batidos.','Cuaja por ambos lados y sirve con pan.']),
 R('c','Wok de pollo y verduras con arroz','🥡',[['pollo',150,'p'],['arroz',55,'h'],['aceite',10,'g'],['verdura',250,'v']],['Cuece el arroz.','Saltea el pollo en tiras a fuego fuerte.','Añade verdura y un chorrito de soja, y mezcla con el arroz.']),
 R('c','Tofu al pimentón con boniato','🍠',[['tofu',200,'p'],['boniato',220,'h'],['aceite',8,'g'],['verdura',200,'v']],['Hornea el boniato 25 minutos.','Dora el tofu con pimentón.','Saltea la verdura.']),
 R('m','Palomitas caseras con yogur proteico','🍿',[['yogur',150,'p'],['maiz',35,'h'],['chocolate',10,'g']],['Haz el maíz tapado en el microondas o en olla, sin aceite.','Sazona con canela o pimentón.','Toma el yogur aparte con el chocolate rallado.']),
 R('m','Queso batido con chocolate y fresas','🍫',[['queso',200,'p'],['fresas',120,'h'],['chocolate',15,'g']],['Ralla el chocolate sobre el queso.','Añade las fresas.']),
 R('d','Tortitas de avena y claras','🥞',[['claras',150,'p'],['avena',60,'h'],['chocolate',12,'g']],['Tritura claras, avena y canela.','Haz tortitas en sartén antiadherente.','Funde el chocolate por encima.']),
 R('a','Pollo al curry cremoso con arroz','🍛',[['pollo',150,'p'],['queso',80,'v'],['arroz',60,'h'],['aceite',8,'g'],['cebolla',120,'v']],['Cuece el arroz.','Pocha la cebolla, dora el pollo y añade curry.','Fuera del fuego, mezcla el queso batido para que no se corte.']),
 R('c','Fajitas de ternera con aguacate','🌯',[['ternera',140,'p'],['pan',70,'h'],['aguacate',60,'g'],['cebolla',150,'v']],['Saltea cebolla y pimiento.','Añade la ternera en tiras con comino y pimentón.','Sirve en pan integral o tortilla con aguacate.']),
 R('c','Salmón con costra de mostaza y arroz al limón','🍋',[['salmon',140,'p'],['arroz',55,'h'],['aceite',3,'g'],['verdura',200,'v']],['Unta mostaza y hierbas en el salmón.','Horno 12 minutos a 200 °C.','Arroz con ralladura de limón y verdura al lado.'])
];
// para cocinar una vez y comer varios días
const B=(n,ic,i,pasos,congela)=>({t:'b',n,ic,i,pasos,congela});
RECETAS.push(
 B('Pasta con atún, tomate y sofrito','🍝',[['atun',110,'p'],['pasta',60,'h'],['aceite',10,'g'],['tomate',150,'v'],['cebolla',100,'v'],['verdura',100,'v']],['Pocha cebolla, pimiento y calabacín con el aceite 10 minutos.','Añade tomate triturado, orégano y ajo, 15 minutos.','Cuece la pasta al dente, mezcla con la salsa y el atún.']),
 B('Chili de pavo y alubias','🌶️',[['pavo',130,'p'],['garbanzos',130,'h'],['aceite',8,'g'],['tomate',150,'v'],['cebolla',120,'v']],['Sofríe la cebolla y dora el pavo.','Añade tomate, comino, pimentón y la legumbre cocida.','Cuece a fuego lento 25 minutos.']),
 B('Pollo tikka con yogur y arroz','🍛',[['pollo',150,'p'],['yogur',80,'v'],['arroz',60,'h'],['aceite',8,'g'],['cebolla',120,'v']],['Marina el pollo con yogur, curry y ajo.','Hornéalo con la cebolla 25 minutos a 200 °C.','Cuece el arroz y reparte en recipientes.']),
 B('Guiso de ternera con patata','🍲',[['ternera',140,'p'],['patata',250,'h'],['aceite',8,'g'],['cebolla',100,'v'],['verdura',150,'v']],['Sella la ternera y sofríe la verdura.','Cubre con agua o caldo y cuece 45 minutos (15 en olla rápida).','Añade la patata los últimos 20 minutos.'])
);

/* ejercicios añadidos (imágenes 100+ de free-exercise-db) */
EJ.push(
 N2('Flexiones declinadas','nada','pecho',['Muñeca','Hombro'],'Pies en una silla, cuerpo recto.'),
 N2('Flexiones abiertas','nada','pecho',['Muñeca','Hombro'],'Manos más anchas que los hombros.'),
 N2('Flexiones diamante','nada','brazos',['Muñeca','Hombro'],'Manos juntas bajo el pecho, codos pegados.'),
 N2('Remo inclinado con dos mancuernas','mancuernas','espalda',['Espalda'],'Torso inclinado y espalda recta, codos atrás.'),
 N2('Dominadas supinas','dominadas','espalda',['Hombro','Muñeca'],'Palmas hacia ti, barbilla sobre la barra.'),
 N2('Superman','nada','espalda',['Espalda'],'Boca abajo, eleva brazos y piernas y aguanta un segundo.'),
 N2('Pájaros sentado','mancuernas','hombros',['Hombro','Espalda'],'Inclinado, abre los brazos hacia los lados.'),
 N2('Elevaciones frontales','mancuernas','hombros',['Hombro'],'Sube al frente sin balanceo.'),
 N2('Press Arnold','mancuernas','hombros',['Hombro','Muñeca'],'Empieza con palmas hacia ti y gira al subir.'),
 N2('Zancadas con mancuernas','mancuernas','piernas',['Rodilla','Pierna','Tobillo'],'Paso largo, tronco recto. Repeticiones por pierna.'),
 N2('Subidas al banco','banco','piernas',['Rodilla','Pierna','Tobillo'],'Sube empujando con el pie de arriba. Repeticiones por pierna.'),
 N2('Puente de glúteo a una pierna','nada','piernas',[],'Sube la cadera con un solo apoyo. Repeticiones por pierna.'),
 N2('Elevación de gemelos','mancuernas','piernas',['Tobillo'],'Sube de puntillas, pausa arriba y baja lento.'),
 N2('Plancha lateral','nada','abdomen',['Hombro'],'Cadera alta y cuerpo en línea. Segundos por lado.'),
 N2('Abdominales cortos','nada','abdomen',['Espalda'],'Despega solo los hombros del suelo.'),
 N2('Sentadilla isométrica en pared','nada','piernas',['Rodilla'],'Espalda en la pared, muslos casi paralelos.'),
 N2('Flexiones en pica','nada','hombros',['Hombro','Muñeca'],'Cadera alta en V, baja la cabeza hacia el suelo.')
);
{const img={'Flexiones declinadas':100,'Flexiones abiertas':101,'Flexiones diamante':102,'Remo inclinado con dos mancuernas':103,'Dominadas supinas':104,'Superman':105,'Pájaros sentado':106,'Elevaciones frontales':107,'Press Arnold':108,'Zancadas con mancuernas':109,'Subidas al banco':110,'Puente de glúteo a una pierna':111,'Elevación de gemelos':112,'Plancha lateral':113,'Abdominales cortos':114,'Escaladores':115,'Sentadilla sin peso':116,'Sentadilla con salto':117,'Flexiones':118,'Flexiones en pared':119,'Flexiones en pica':120,'Sentadilla isométrica en pared':121,'Boxeo al aire':122,'Saltos de tijera':123,'Burpees':124,'Abducción con goma de tela':125,'Sentarse y levantarse de silla':126,'Marcha rápida en el sitio':127,'Paso lateral con toque':128};
for(const e of EJ)if(e.n in img)e.img=img[e.n]}
DIF[1].push('Abdominales cortos','Superman');DIF[3].push('Flexiones declinadas','Flexiones diamante','Flexiones en pica','Dominadas supinas','Puente de glúteo a una pierna','Zancadas con mancuernas','Press Arnold','Plancha lateral');

for(const e of EJ)if(e.n==='Plancha sobre antebrazos')e.t='Codos bajo los hombros, cuerpo recto y abdomen apretado. No hundas la cadera.';

/* ===== entrenar en gimnasio o en la calle ===== */
EJ.push(...[{"n": "Press de banca con barra", "m": "gym", "z": "pecho", "les": ["Hombro", "Muñeca"], "t": "Escápulas juntas, baja la barra al pecho y empuja sin rebotar.", "img": 129}, {"n": "Press inclinado con barra", "m": "gym", "z": "pecho", "les": ["Hombro", "Muñeca"], "t": "Banco a 30°, baja a la parte alta del pecho.", "img": 130}, {"n": "Aperturas en máquina", "m": "gym", "z": "pecho", "les": ["Hombro"], "t": "Codos ligeramente flexionados, junta los brazos al frente.", "img": 131}, {"n": "Cruce de poleas", "m": "gym", "z": "pecho", "les": ["Hombro"], "t": "Tronco firme, junta las manos delante del pecho.", "img": 132}, {"n": "Jalón al pecho", "m": "gym", "z": "espalda", "les": ["Hombro"], "t": "Tira de la barra hacia la clavícula bajando los codos.", "img": 133}, {"n": "Remo en polea baja", "m": "gym", "z": "espalda", "les": [], "t": "Espalda recta, lleva el agarre al abdomen y junta las escápulas.", "img": 134}, {"n": "Remo con barra", "m": "gym", "z": "espalda", "les": ["Espalda"], "t": "Tronco inclinado y plano, sube la barra hacia el ombligo.", "img": 135}, {"n": "Peso muerto con barra", "m": "gym", "z": "espalda", "les": ["Espalda"], "t": "Barra pegada a las piernas, espalda neutra y empuja el suelo.", "img": 136}, {"n": "Sentadilla con barra", "m": "gym", "z": "piernas", "les": ["Rodilla", "Espalda"], "t": "Barra sobre los trapecios, espalda recta y sube empujando el suelo.", "img": 137}, {"n": "Prensa de piernas", "m": "gym", "z": "piernas", "les": ["Rodilla"], "t": "Pies a la anchura de hombros, baja controlando sin despegar la espalda.", "img": 138}, {"n": "Extensión de cuádriceps", "m": "gym", "z": "piernas", "les": ["Rodilla"], "t": "Sube estirando la pierna sin sacudidas.", "img": 139}, {"n": "Curl femoral tumbado", "m": "gym", "z": "piernas", "les": [], "t": "Lleva los talones a los glúteos y baja despacio.", "img": 140}, {"n": "Hip thrust con barra", "m": "gym", "z": "piernas", "les": ["Espalda"], "t": "Espalda alta apoyada, sube la cadera apretando glúteos.", "img": 141}, {"n": "Elevación de gemelos de pie", "m": "gym", "z": "piernas", "les": ["Tobillo"], "t": "Sube de puntillas despacio y baja estirando bien.", "img": 142}, {"n": "Press militar con barra", "m": "gym", "z": "hombros", "les": ["Hombro", "Espalda"], "t": "Empuja la barra sobre la cabeza sin arquear la espalda.", "img": 143}, {"n": "Press de hombro en máquina", "m": "gym", "z": "hombros", "les": ["Hombro"], "t": "Espalda apoyada, empuja sin bloquear los codos.", "img": 144}, {"n": "Face pull en polea", "m": "gym", "z": "hombros", "les": [], "t": "Tira de la cuerda hacia la cara abriendo los codos.", "img": 145}, {"n": "Curl con barra", "m": "gym", "z": "brazos", "les": ["Muñeca"], "t": "Codos pegados al cuerpo, sube sin balancear.", "img": 146}, {"n": "Extensión de tríceps en polea", "m": "gym", "z": "brazos", "les": ["Muñeca"], "t": "Codos pegados, estira del todo y sube despacio.", "img": 147}, {"n": "Press francés con barra", "m": "gym", "z": "brazos", "les": ["Muñeca", "Hombro"], "t": "Tumbado, baja la barra hacia la frente y extiende.", "img": 148}, {"n": "Crunch en polea", "m": "gym", "z": "abdomen", "les": ["Espalda"], "t": "De rodillas, flexiona el tronco llevando los codos a las rodillas.", "img": 149}, {"n": "Fondos en paralelas", "m": "calle", "z": "brazos", "les": ["Hombro", "Muñeca"], "t": "Cuerpo recto, baja hasta 90° en los codos y empuja.", "img": 150}, {"n": "Zancadas caminando", "m": "calle", "z": "piernas", "les": ["Rodilla"], "t": "Paso largo, rodilla trasera cerca del suelo y avanza.", "img": 151}, {"n": "Salto al banco", "m": "calle", "z": "piernas", "les": ["Rodilla", "Tobillo", "Espalda"], "t": "Salta con los dos pies, aterriza suave y baja andando.", "img": 152}, {"n": "Carrera continua", "m": "calle", "z": "cardio", "les": ["Rodilla", "Tobillo", "Pierna", "Espalda"], "t": "Ritmo cómodo en el que podrías hablar. Pisa suave."}, {"n": "Sprints de 20 metros", "m": "calle", "z": "cardio", "les": ["Rodilla", "Tobillo", "Pierna", "Espalda"], "t": "Acelera a tope 20 m y vuelve andando. Calienta antes."}, {"n": "Cinta de correr", "m": "gym", "z": "cardio", "les": ["Rodilla", "Tobillo", "Pierna"], "t": "Trota a ritmo cómodo; sube la inclinación para más intensidad."}, {"n": "Remo en ergómetro", "m": "gym", "z": "cardio", "les": ["Espalda"], "t": "Empuja con las piernas, luego espalda y brazos. Vuelve en orden inverso."}, {"n": "Elíptica", "m": "gym", "z": "cardio", "les": [], "t": "Postura erguida y zancada fluida. Cambia la resistencia cada minuto."}]);
DIF[1].push(...["Aperturas en máquina", "Jalón al pecho", "Remo en polea baja", "Extensión de cuádriceps", "Curl femoral tumbado", "Elevación de gemelos de pie", "Press de hombro en máquina", "Extensión de tríceps en polea", "Elíptica"]);DIF[3].push(...["Press inclinado con barra", "Remo con barra", "Peso muerto con barra", "Sentadilla con barra", "Press militar con barra", "Press francés con barra", "Fondos en paralelas", "Salto al banco", "Sprints de 20 metros"]);
