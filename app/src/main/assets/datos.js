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
].map(([n,m,z,les,t])=>({n,m,z,les,t}));
// por 100 g o ml: kcal, proteína, hidratos, grasa. Valores orientativos y editables
const DESAYUNO=[
 ['Queso fresco batido 0%',250,46,8,3.5,0.2],['Avena en polvo',40,375,13,60,7],['Canela en polvo',2,250,4,80,1],
 ['Bebida vegetal',125,35,1,4,1.5],['Leche semidesnatada',125,46,3.3,4.8,1.6],['Té matcha',2,300,30,39,5]
].map(([n,g,k,p,h,gr])=>({n,g,k,p,h,gr}));
// nombre, ingredientes (para filtrar), preparación
const RECETAS=[
 ['Pollo con arroz y verduras',['pollo','arroz','verdura'],'Plancha el pollo y saltea la verdura.'],
 ['Tortilla de espinacas con patata',['huevo','patata','verdura'],'Patata al microondas y cuajar con espinacas.'],
 ['Ensalada de lentejas y atún',['legumbres','pescado','verdura'],'Lentejas cocidas, atún, tomate y aceite.'],
 ['Salmón al horno con boniato',['pescado','patata','verdura'],'20 minutos a 200 °C.'],
 ['Pasta integral con pavo',['pasta','carne','verdura'],'Pavo picado con tomate triturado.'],
 ['Yogur griego con fruta y nueces',['lácteos','fruta','frutos secos'],'Mezclar y listo.'],
 ['Garbanzos salteados con huevo',['legumbres','huevo','verdura'],'Saltear con pimentón.']
];
