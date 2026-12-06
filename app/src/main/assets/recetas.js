/* ===== Recetario ampliado. Valores orientativos por 100 g: kcal, proteína, hidratos, grasa ===== */
Object.assign(AL,{
 lomo:['Lomo de cerdo magro',143,22,0,6,['carne']],gambas:['Gambas peladas',85,18,1,1,['pescado','marisco']],sepia:['Sepia',79,16,1,1,['pescado','marisco']],bacalao:['Bacalao fresco',82,18,0,0.7,['pescado']],
 cuscus:['Cuscús (crudo)',360,12,72,1,[]],quinoa:['Quinoa (cruda)',370,14,64,6,[]],torta:['Tortilla de trigo integral',290,9,46,7,[]],alubias:['Alubias cocidas',100,7,13,0.5,['legumbres']],
 burgos:['Queso fresco de Burgos light',98,13,4,3.5,['lácteos']],mozza:['Mozzarella light',165,20,2,9,['lácteos']],cacahuete:['Crema de cacahuete 100%',610,26,14,50,['frutos secos']],
 arandanos:['Arándanos',57,0.7,12,0.3,['fruta']],kiwi:['Kiwi',61,1.1,12,0.5,['fruta']],champi:['Champiñones',25,3,1,0.3,['verdura']],calabacin:['Calabacín',20,1.3,3,0.3,['verdura']],brocoli:['Brócoli',35,3,4,0.4,['verdura']]
});
GRUPO.p.push('lomo','gambas','sepia','bacalao','burgos','mozza');GRUPO.h.push('cuscus','quinoa','torta','alubias','arandanos','kiwi');GRUPO.g.push('cacahuete');
{const X=(t,n,ic,i,...pasos)=>RECETAS.push(t==='b'?B(n,ic,i,pasos):R(t,n,ic,i,pasos));
const p=(a,g)=>[a,g,'p'],h=(a,g)=>[a,g,'h'],g=(a,x)=>[a,x,'g'],v=(a,x)=>[a,x,'v'];
/* desayunos */
X('d','Porridge de chocolate y cacahuete','🥜',[p('queso',200),h('avena',55),g('cacahuete',15)],'Cuece la avena con agua y cacao puro 3 minutos.','Fuera del fuego añade el queso batido.','Corona con la crema de cacahuete.');
X('d','Revuelto de champiñones con tostada','🍄',[p('claras',180),h('pan',70),g('huevo',55),v('champi',150)],'Saltea los champiñones con ajo hasta que doren.','Añade huevo y claras y remueve a fuego suave.','Sirve sobre el pan con perejil.');
X('d','Crepes de avena con arándanos','🫐',[p('claras',170),h('avena',50),h('arandanos',100),g('nueces',12)],'Tritura claras, avena, canela y un chorrito de agua.','Haz crepes finas en sartén antiadherente.','Rellena con arándanos y nueces.');
X('d','Tostada de queso fresco, tomate y orégano','🍅',[p('burgos',150),h('pan',80),g('aceite',8),v('tomate',120)],'Tuesta el pan y frótalo con tomate.','Pon el queso en láminas.','Aliña con aceite y orégano.');
X('d','Wrap de huevo y espinacas','🌯',[p('claras',150),h('torta',70),g('huevo',55),v('espinacas',100)],'Saltea las espinacas.','Cuaja huevo y claras como una tortilla fina.','Enrolla todo en la tortilla de trigo.');
X('d','Bol verde de yogur y kiwi','🥝',[p('yogur',220),h('kiwi',150),h('avena',30),g('nueces',15)],'Pon el yogur de base.','Reparte kiwi, avena tostada y nueces.');
/* meriendas y media mañana */
X('m','Tostada de cacahuete y plátano','🍌',[p('leche',250),h('pan',40),h('platano',80),g('cacahuete',15)],'Unta la crema en el pan caliente.','Añade rodajas de plátano y canela.','Acompaña con la leche.');
X('m','Mousse de queso y cacao','🍮',[p('queso',220),h('arandanos',80),g('chocolate',15)],'Bate el queso con cacao puro y edulcorante.','Enfría 10 minutos y añade arándanos y chocolate.');
X('m','Rollitos de burgos y calabacín','🥒',[p('burgos',120),h('tortitas',25),g('nueces',12),v('calabacin',100)],'Corta láminas finas de calabacín y márcalas 1 minuto.','Enrolla el queso con las nueces.','Acompaña con las tortitas.');
X('m','Brochetas de pavo y tomate','🍢',[p('pavo',90),h('pan',40),g('aceite',5),v('tomate',100)],'Forma bolitas de pavo con especias.','Dóralas en sartén y ensarta con tomate.','Sirve con el pan.');
X('m','Helado rápido de yogur y fruta','🍨',[p('yogur',200),h('fresas',150),g('chocolate',12)],'Tritura fresas congeladas con el yogur.','Añade virutas de chocolate y toma al momento.');
/* comidas */
X('a','Bol de gambas, quinoa y aguacate','🥗',[p('gambas',180),h('quinoa',60),g('aguacate',70),v('verdura',150)],'Cuece la quinoa lavada 15 minutos.','Saltea las gambas con ajo y limón 3 minutos.','Monta el bol con verdura y aguacate.');
X('a','Lomo a la mostaza con cuscús','🍖',[p('lomo',150),h('cuscus',65),g('aceite',7),v('calabacin',200)],'Hidrata el cuscús 5 minutos con agua hirviendo.','Marca el lomo y glaséalo con mostaza y un poco de agua.','Saltea el calabacín y sirve todo.');
X('a','Burrito bowl de pollo','🌮',[p('pollo',140),h('arroz',45),h('alubias',100),g('aguacate',60),v('tomate',150)],'Cuece el arroz.','Haz el pollo con comino, pimentón y lima.','Sirve con alubias, tomate picado y aguacate.');
X('a','Sepia al ajillo con patata','🦑',[p('sepia',200),h('patata',300),g('aceite',14),v('verdura',150)],'Patata en láminas 8 minutos al microondas.','Marca la sepia a fuego fuerte.','Aliña con aceite, ajo y perejil.');
X('a','Ensalada templada de quinoa y burgos','🥬',[p('burgos',170),h('quinoa',65),g('nueces',18),v('espinacas',120)],'Cuece la quinoa.','Mezcla templada con las espinacas.','Añade queso, nueces y vinagre balsámico.');
X('a','Pizza exprés de tortilla','🍕',[p('mozza',90),p('pavo',70),h('torta',80),v('tomate',100),v('champi',100)],'Cubre la tortilla con tomate triturado y orégano.','Añade pavo ya salteado, champiñón y mozzarella.','Horno o freidora de aire 8 minutos a 200 °C.');
X('a','Espaguetis integrales con gambas al ajillo','🍝',[p('gambas',170),h('pasta',70),g('aceite',12),v('calabacin',150)],'Cuece la pasta guardando un vaso de agua.','Saltea ajo, guindilla, calabacín en tiras y gambas.','Liga con la pasta y un poco de su agua.');
/* cenas */
X('c','Bacalao con pisto y patata','🐟',[p('bacalao',200),h('patata',200),g('aceite',12),v('calabacin',150),v('tomate',150)],'Pocha calabacín, pimiento y tomate 15 minutos.','Coloca el bacalao encima y tapa 8 minutos.','Acompaña con patata al microondas.');
X('c','Hamburguesa casera con boniato','🍔',[p('ternera',150),h('boniato',220),g('aceite',7),v('verdura',150)],'Boniato en bastones, 20 minutos a 210 °C.','Forma la hamburguesa y márcala 3 minutos por lado.','Sirve con ensalada.');
X('c','Crema de calabacín y tortilla francesa','🥣',[p('claras',150),g('huevo',110),h('pan',60),v('calabacin',300)],'Cuece el calabacín con cebolla 15 minutos y tritura.','Haz la tortilla jugosa.','Sirve con el pan tostado.');
X('c','Tacos de gambas con salsa de yogur','🌮',[p('gambas',170),h('torta',70),g('aguacate',50),v('verdura',150),v('yogur',60)],'Saltea las gambas con pimentón.','Mezcla yogur, lima y ajo.','Rellena las tortillas.');
X('c','Lomo con champiñones y arroz','🍄',[p('lomo',140),h('arroz',55),g('aceite',7),v('champi',200)],'Cuece el arroz.','Dora el lomo y retíralo.','Saltea champiñones, desglasa con un chorrito de agua y junta.');
X('c','Ensalada césar ligera','🥗',[p('pollo',160),h('pan',50),g('aceite',8),v('verdura',200),v('yogur',60)],'Haz el pollo a la plancha y tuesta dados de pan.','Salsa: yogur, mostaza, limón, ajo y el aceite.','Mezcla con la lechuga.');
X('c','Pavo con brócoli estilo asiático','🥦',[p('pavo',150),h('arroz',55),g('cacahuete',12),v('brocoli',250)],'Cuece el arroz.','Saltea pavo y brócoli a fuego fuerte.','Salsa: soja, jengibre y la crema de cacahuete con agua.');
/* para cocinar y repartir */
X('b','Albóndigas de pavo en salsa con arroz','🧆',[p('pavo',150),h('arroz',60),g('aceite',8),v('tomate',150),v('cebolla',100)],'Mezcla el pavo con ajo y perejil y forma albóndigas.','Hornéalas 15 minutos a 200 °C.','Termínalas 10 minutos en salsa de tomate y cebolla.','En nevera 3 días; el resto, al congelador.');
X('b','Lentejas estofadas con lomo','🍲',[p('lomo',120),h('lentejas',200),g('aceite',9),v('verdura',150),v('cebolla',80)],'Dora el lomo en dados.','Añade verdura, pimentón y laurel.','Incorpora las lentejas y caldo; 15 minutos.','En nevera 3 días.');
X('b','Curry rojo de garbanzos y gambas','🍛',[p('gambas',160),h('garbanzos',160),g('aceite',9),v('tomate',120),v('espinacas',120)],'Sofríe ajo, jengibre y curry.','Añade tomate y garbanzos, 10 minutos.','Gambas y espinacas los últimos 3 minutos.','En nevera 2 días.');
X('b','Cuscús marroquí con pollo','🥘',[p('pollo',150),h('cuscus',60),g('aceite',9),v('calabacin',120),v('cebolla',100)],'Hornea pollo y verduras con comino y canela 25 minutos.','Hidrata el cuscús.','Reparte en recipientes. En nevera 3 días.');
X('b','Boloñesa de ternera con verduras','🍝',[p('ternera',130),h('pasta',65),g('aceite',7),v('tomate',200),v('champi',100)],'Sofríe verduras picadas muy finas.','Dora la ternera y añade tomate, 25 minutos.','Congela la salsa por raciones y cuece la pasta al día.');
X('b','Alubias con sepia','🫘',[p('sepia',170),h('alubias',200),g('aceite',10),v('tomate',100),v('cebolla',100)],'Sofríe cebolla, ajo y tomate.','Guisa la sepia 20 minutos tapada.','Añade las alubias 10 minutos. En nevera 2 días.');
}
