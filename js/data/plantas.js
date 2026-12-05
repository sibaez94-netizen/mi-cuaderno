/* =====================================================================
   DATOS · CUADERNO DE PLANTAS (Levante y Mediterráneo)
   36 especies iniciales muy reconocibles en Alicante, Valencia, Murcia,
   Cataluña y Baleares, listas para ampliar hasta 100 fichas siguiendo
   el mismo formato.
   Categorías:
     aromaticas · Aromáticas y medicinales
     arboles    · Árboles mediterráneos
     frutales   · Frutales y huerta
     flores     · Flores de jardín
     interior   · Interior y patio
     jardin     · Nuestro jardín (fotos y fichas añadidas por la familia)
   ===================================================================== */
window.CAT_PLANTAS = {
  aromaticas: { nombre: 'Aromáticas y medicinales', color: '#4d7a42' },
  arboles:    { nombre: 'Árboles mediterráneos',    color: '#3c5e3a' },
  frutales:   { nombre: 'Frutales y huerta',        color: '#b86424' },
  flores:     { nombre: 'Flores de jardín',         color: '#9c3a56' },
  interior:   { nombre: 'Interior y patio',         color: '#2e6b63' },
  jardin:     { nombre: 'Nuestro jardín',           color: '#7a5230' }
};

window.PLANTAS = [
  /* ===================== AROMÁTICAS Y MEDICINALES ===================== */
  {
    id: 'romero', nombre: 'Romero', cientifico: 'Salvia rosmarinus', categoria: 'aromaticas',
    wiki: 'Salvia rosmarinus', wiki_detalle: 'Salvia rosmarinus flower leaves',
    sensorial: { aroma: 'Intenso y resinoso', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Casi todo el año' },
    descripcion: 'Arbusto leñoso de hojas finas como agujas verdes por arriba y blanquecinas por debajo, con flores azul pálido.',
    pista_uso: 'Se echa una ramita en la paella o el asado y, macerado en alcohol, se usa en friegas para el cansancio.',
    estacion: { epoca: 'Invierno y primavera', pista: 'Da pequeñas flores azuladas muy buscadas por las abejas para la miel clara de monte.' },
    curiosidad: 'Su nombre latino significa «rocío del mar», porque aguanta la brisa salina y los suelos secos de la costa levantina.',
    svg: { forma: 'agujas', hoja: '#3d6b3b', flor: '#7d9bd6', fruto: '#5b4a34' }
  },
  {
    id: 'tomillo', nombre: 'Tomillo', cientifico: 'Thymus vulgaris', categoria: 'aromaticas',
    wiki: 'Thymus vulgaris', wiki_detalle: 'Thymus vulgaris flowers close up',
    sensorial: { aroma: 'Seco y especiado', luz: 'Pleno sol', riego: 'Muy escaso', floracion: 'Primavera' },
    descripcion: 'Mata baja y apretada de hojas diminutas grisáceas y ramilletes de flores rosadas o blancas en las puntas.',
    pista_uso: 'Indispensable para aliñar aceitunas, guisos de caza y preparar vahos o infusiones para la garganta.',
    estacion: { epoca: 'Primavera', pista: 'En abril y mayo cubre las laderas secas de una alfombra perfumada de flores rosadas diminutas.' },
    curiosidad: 'El tomillo de monte tiene más timol que el regado en maceta: cuanto más sol y menos agua, más aroma concentra.',
    svg: { forma: 'mata', hoja: '#5d7758', flor: '#d99bb5', fruto: '#7c6b4e' }
  },
  {
    id: 'lavanda', nombre: 'Lavanda (espliego)', cientifico: 'Lavandula angustifolia', categoria: 'aromaticas',
    wiki: 'Lavandula angustifolia', wiki_detalle: 'Lavandula angustifolia spike flower',
    sensorial: { aroma: 'Fresco y limpio', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Verano' },
    descripcion: 'Mata grisácea con largos tallos rectos rematados en espigas de flores violetas muy aromáticas.',
    pista_uso: 'Se secan sus espigas en bolsitas de tela para perfumar los armarios y ahuyentar las polillas.',
    estacion: { epoca: 'Verano', pista: 'Al llegar junio levanta espigas moradas que se cortan antes de que se abran todas para secarlas.' },
    curiosidad: 'En las sierras de Alicante y Murcia crece el espliego silvestre, de aroma más alcanforado que la lavanda fina.',
    svg: { forma: 'espiga', hoja: '#6c8478', flor: '#7b5ab0', fruto: '#6f627e' }
  },
  {
    id: 'salvia', nombre: 'Salvia', cientifico: 'Salvia officinalis', categoria: 'aromaticas',
    wiki: 'Salvia officinalis', wiki_detalle: 'Salvia officinalis leaves texture',
    sensorial: { aroma: 'Balsámico', luz: 'Sol o semisombra', riego: 'Moderado', floracion: 'Primavera' },
    descripcion: 'Hojas ovaladas, gruesas y aterciopeladas de color verde grisáceo, con nervadura muy marcada al tacto.',
    pista_uso: 'Sus hojas aterciopeladas se toman en infusión para las digestiones pesadas y suavizan la garganta.',
    estacion: { epoca: 'Final de primavera', pista: 'Abre flores bilabiadas de color lila azulado agrupadas en pisos a lo largo del tallo.' },
    curiosidad: 'El nombre salvia viene del latín «salvare» (curar), por la fama medicinal que tuvo desde la Antigüedad.',
    svg: { forma: 'oval', hoja: '#6c8772', flor: '#8c6ab8', fruto: '#6e5c45' }
  },
  {
    id: 'hierbabuena', nombre: 'Hierbabuena', cientifico: 'Mentha spicata', categoria: 'aromaticas',
    wiki: 'Mentha spicata', wiki_detalle: 'Mentha spicata leaves close up',
    sensorial: { aroma: 'Mentolado fresco', luz: 'Semisombra', riego: 'Abundante', floracion: 'Verano' },
    descripcion: 'Planta de tallo cuadrado y hojas verde vivo, arrugadas y con bordes dentados, que cunde rápido en tierra húmeda.',
    pista_uso: 'Una hojita fresca perfuma los guisos de habas, el caldo y las infusiones después de comer.',
    estacion: { epoca: 'Verano', pista: 'En pleno calor saca espigas delgadas con flores blanquecinas y conviene recortarla para que brote tierna.' },
    curiosidad: 'Se extiende por tallos subterráneos; por eso en el huerto suele plantarse aparte o en maceta para que no invada todo.',
    svg: { forma: 'dentada', hoja: '#3a8c4a', flor: '#d9d4eb', fruto: '#4c6e46' }
  },
  {
    id: 'manzanilla', nombre: 'Manzanilla', cientifico: 'Matricaria chamomilla', categoria: 'aromaticas',
    wiki: 'Matricaria chamomilla', wiki_detalle: 'Matricaria chamomilla flower',
    sensorial: { aroma: 'Dulce a manzana', luz: 'Pleno sol', riego: 'Moderado', floracion: 'Primavera' },
    descripcion: 'Hierba fina de hojas muy recortadas y florecillas parecidas a margaritas pequeñas con centro amarillo abombado.',
    pista_uso: 'Se toma en infusión caliente después de comer para asentar el estómago y huele suavemente a manzana.',
    estacion: { epoca: 'Primavera', pista: 'Cuando los pétalos blancos se inclinan hacia atrás es el momento exacto de recoger las flores para secar.' },
    curiosidad: 'El receptáculo amarillo de la manzanilla dulce es hueco por dentro, detalle clásico para distinguirla de falsas manzanillas.',
    svg: { forma: 'margarita', hoja: '#588c46', flor: '#f2c12e', fruto: '#c9982a' }
  },
  {
    id: 'laurel', nombre: 'Laurel', cientifico: 'Laurus nobilis', categoria: 'aromaticas',
    wiki: 'Laurus nobilis', wiki_detalle: 'Laurus nobilis leaves berries',
    sensorial: { aroma: 'Especiado noble', luz: 'Sol o semisombra', riego: 'Moderado', floracion: 'Primavera' },
    descripcion: 'Arbusto o árbol perenne de hojas coriáceas, brillantes por arriba, alargadas y de borde ligeramente ondulado.',
    pista_uso: 'Dos hojas secas dan fondo a las lentejas, escabeches y estofados, y se retiran antes de servir.',
    estacion: { epoca: 'Otoño', pista: 'En los ejemplares hembra maduran bayas negras parecidas a aceitunas pequeñas.' },
    curiosidad: 'Con sus ramas se tejían las coronas de los vencedores en Grecia y Roma; de ahí viene la palabra «laureado».',
    svg: { forma: 'lanceolada', hoja: '#2f6134', flor: '#d9cf7e', fruto: '#23202a' }
  },
  {
    id: 'albahaca', nombre: 'Albahaca', cientifico: 'Ocimum basilicum', categoria: 'aromaticas',
    wiki: 'Ocimum basilicum', wiki_detalle: 'Ocimum basilicum leaves',
    sensorial: { aroma: 'Dulce y fresco', luz: 'Sol suave', riego: 'Frecuente', floracion: 'Verano' },
    descripcion: 'Planta tierna de verano con hojas anchas, abombadas, muy brillantes y de un verde intenso.',
    pista_uso: 'Acompaña al tomate fresco y a la pasta, y en los balcones levantinos se pone en maceta para espantar mosquitos.',
    estacion: { epoca: 'Verano', pista: 'Al espigar da flores blancas en la punta; despuntarlas alarga la vida de la mata todo el verano.' },
    curiosidad: 'Es una planta friolera: disfruta del calor veraniego y desaparece con las primeras noches frías de noviembre.',
    svg: { forma: 'ancha', hoja: '#3f9142', flor: '#f2f0e4', fruto: '#6b5c3e' }
  },

  /* ===================== ÁRBOLES MEDITERRÁNEOS ===================== */
  {
    id: 'olivo', nombre: 'Olivo', cientifico: 'Olea europaea', categoria: 'arboles',
    wiki: 'Olea europaea', wiki_detalle: 'Olea europaea olives branch',
    sensorial: { aroma: 'Suave al corte', luz: 'Pleno sol', riego: 'Muy escaso', floracion: 'Mayo' },
    descripcion: 'Árbol de tronco retorcido y gris, con hojas estrechas verdes por el haz y plateadas por el envés.',
    pista_uso: 'Da aceitunas para mesa y el aceite virgen que es la base de nuestra cocina mediterránea.',
    estacion: { epoca: 'Otoño e invierno', pista: 'El fruto pasa de verde a morado y negro cuando llega el frío, momento del vareo y la almazara.' },
    curiosidad: 'Un olivo bien cuidado puede superar el millar de años y rebrotar incluso después de heladas fuertes.',
    svg: { forma: 'arbol_olivo', hoja: '#5f7a58', flor: '#e8e4c8', fruto: '#3a3448' }
  },
  {
    id: 'algarrobo', nombre: 'Algarrobo', cientifico: 'Ceratonia siliqua', categoria: 'arboles',
    wiki: 'Ceratonia siliqua', wiki_detalle: 'Ceratonia siliqua pods',
    sensorial: { aroma: 'Dulzón en el fruto', luz: 'Pleno sol', riego: 'Secano', floracion: 'Otoño' },
    descripcion: 'Árbol recio de copa ancha y sombra densa, con hojas compuestas de folíolos redondeados, duros y brillantes.',
    pista_uso: 'Sus vainas oscuras y dulces alimentaron al ganado durante siglos y hoy se tuestan como harina parecida al cacao.',
    estacion: { epoca: 'Final de verano', pista: 'Cuelgan largas vainas marrones casi negras con semillas durísimas en su interior.' },
    curiosidad: 'Las semillas del algarrobo pesan casi siempre lo mismo (0,2 g) y dieron origen al «quilate» con que se pesan las joyas.',
    svg: { forma: 'vaina', hoja: '#2f5d32', flor: '#9e8f48', fruto: '#4f2c1d' }
  },
  {
    id: 'pino_carrasco', nombre: 'Pino carrasco', cientifico: 'Pinus halepensis', categoria: 'arboles',
    wiki: 'Pinus halepensis', wiki_detalle: 'Pinus halepensis pine cones',
    sensorial: { aroma: 'Resina fresca', luz: 'Pleno sol', riego: 'Secano', floracion: 'Primavera' },
    descripcion: 'Pino mediterráneo de tronco a menudo inclinado, corteza gris clara y acículas finas agrupadas de dos en dos.',
    pista_uso: 'Proporciona sombra en los montes costeros y sus piñas secas encienden muy bien la lumbre.',
    estacion: { epoca: 'Todo el año', pista: 'Conserva piñas ovaladas con un pequeño rabillo que se abren con el calor del verano para soltar piñones alados.' },
    curiosidad: 'Es el pino más común del litoral levantino y resiste suelos calizos y veranos muy secos.',
    svg: { forma: 'pino', hoja: '#3b6b3e', flor: '#d4b85a', fruto: '#8a5832' }
  },
  {
    id: 'encina', nombre: 'Encina (carrasca)', cientifico: 'Quercus ilex', categoria: 'arboles',
    wiki: 'Quercus ilex', wiki_detalle: 'Quercus ilex acorns leaves',
    sensorial: { aroma: 'Madera densa', luz: 'Pleno sol', riego: 'Secano', floracion: 'Primavera' },
    descripcion: 'Árbol robusto de copa redonda, hoja perenne dura y algo espinosa en las ramas bajas, con envés grisáceo.',
    pista_uso: 'Da bellotas que aprovecha la fauna del monte y su leña es una de las que mejor brasa mantiene.',
    estacion: { epoca: 'Otoño', pista: 'Maduran las bellotas encajadas en su caperuza escamosa y caen entre octubre y noviembre.' },
    curiosidad: 'En las sierras del interior levantino se la llama carrasca y sus hojas jóvenes pinchan más para defenderse del ganado.',
    svg: { forma: 'bellota', hoja: '#3d5938', flor: '#c5b868', fruto: '#7c4d26' }
  },
  {
    id: 'cipres', nombre: 'Ciprés', cientifico: 'Cupressus sempervirens', categoria: 'arboles',
    wiki: 'Cupressus sempervirens', wiki_detalle: 'Cupressus sempervirens cones',
    sensorial: { aroma: 'Resinoso seco', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Final de invierno' },
    descripcion: 'Árbol alto y estrecho en forma de llama o columna, de follaje verde oscuro formado por escamas apretadas.',
    pista_uso: 'Se planta en hileras como cortavientos en las huertas y su madera olorosa resiste muy bien la pudrición.',
    estacion: { epoca: 'Otoño', pista: 'Produce pequeñas bolas leñosas llamadas gálbulos que se agrietan como un mosaico al madurar.' },
    curiosidad: 'En muchas masías tradicionales, plantar cipreses junto a la entrada era señal de hospitalidad para el viajero.',
    svg: { forma: 'cipres', hoja: '#2c5436', flor: '#b6a850', fruto: '#6f5a44' }
  },
  {
    id: 'higuera', nombre: 'Higuera', cientifico: 'Ficus carica', categoria: 'arboles',
    wiki: 'Ficus carica', wiki_detalle: 'Ficus carica leaf fig',
    sensorial: { aroma: 'Hoja verde cálida', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Dos cosechas' },
    descripcion: 'Árbol de tronco liso y gris claro, ramas abiertas y hojas grandes con lóbulos profundos, ásperas al tacto.',
    pista_uso: 'Da brevas a comienzos del verano e higos dulces entre agosto y septiembre, frescos o secos.',
    estacion: { epoca: 'Verano', pista: 'En junio maduran las brevas sobre la madera del año anterior y en agosto los higos sobre los brotes nuevos.' },
    curiosidad: 'Al partir una hoja suelta una savia blanca lechosa que antiguamente se usaba incluso para cuajar la leche.',
    svg: { forma: 'lobulada', hoja: '#487a3c', flor: '#7a8a48', fruto: '#5e3c66' }
  },
  {
    id: 'palmera', nombre: 'Palmera datilera', cientifico: 'Phoenix dactylifera', categoria: 'arboles',
    wiki: 'Phoenix dactylifera', wiki_detalle: 'Phoenix dactylifera dates',
    sensorial: { aroma: 'Suave', luz: 'Pleno sol', riego: 'Moderado', floracion: 'Primavera' },
    descripcion: 'Palmera alta de tronco marcado por las cicatrices de las hojas y gran penacho de palmas verde azuladas.',
    pista_uso: 'Da dátiles dulces en grandes racimos dorados y sombra alta en paseos y huertos del sureste.',
    estacion: { epoca: 'Otoño', pista: 'Los racimos cargados de dátiles pasan del amarillo brillante al ámbar oscuro con el otoño.' },
    curiosidad: 'El Palmeral de Elche es el mayor de Europa y conserva el riego tradicional por acequias desde hace siglos.',
    svg: { forma: 'palma', hoja: '#4d7a5c', flor: '#e5d48a', fruto: '#c8802a' }
  },
  {
    id: 'ficus', nombre: 'Ficus de paseo', cientifico: 'Ficus macrophylla', categoria: 'arboles',
    wiki: 'Ficus macrophylla', wiki_detalle: 'Ficus macrophylla roots leaves',
    sensorial: { aroma: 'Neutro', luz: 'Sol', riego: 'Moderado', floracion: 'Verano' },
    descripcion: 'Árbol monumental de copa inmensa, hojas grandes y coriáceas y raíces gruesas que bajan hasta el suelo.',
    pista_uso: 'Forma las plazas y paseos más frescos del litoral levantino gracias a su sombra espesa.',
    estacion: { epoca: 'Otoño', pista: 'Suelta pequeños higos redondeados no comestibles que manchan el suelo cuando maduran.' },
    curiosidad: 'Los ficus centenarios de plazas como las de Alicante o Valencia pueden superar los veinte metros de copa.',
    svg: { forma: 'arbol_ancho', hoja: '#2f5e36', flor: '#7e8c54', fruto: '#784838' }
  },

  /* ===================== FRUTALES Y HUERTA ===================== */
  {
    id: 'naranjo', nombre: 'Naranjo', cientifico: 'Citrus sinensis', categoria: 'frutales',
    wiki: 'Citrus sinensis', wiki_detalle: 'Citrus sinensis blossom orange',
    sensorial: { aroma: 'Azahar intenso', luz: 'Pleno sol', riego: 'Regular', floracion: 'Abril' },
    descripcion: 'Árbol mediano de copa redondeada, hoja perenne verde brillante con pequeño pecíolo alado y flores blancas.',
    pista_uso: 'Da naranjas de mesa y zumo en invierno, y su flor de azahar perfuma calles enteras en primavera.',
    estacion: { epoca: 'Primavera e invierno', pista: 'Florece de blanco perfumado en abril y sus frutos maduran de noviembre a mayo según la variedad.' },
    curiosidad: 'En primavera se llegan a ver a la vez en el mismo árbol la flor de azahar y las naranjas tardías por recoger.',
    svg: { forma: 'citrico', hoja: '#326b36', flor: '#fffef5', fruto: '#eb7d1c' }
  },
  {
    id: 'limonero', nombre: 'Limonero', cientifico: 'Citrus limon', categoria: 'frutales',
    wiki: 'Citrus limon', wiki_detalle: 'Citrus limon fruit flower',
    sensorial: { aroma: 'Cítrico punzante', luz: 'Pleno sol', riego: 'Regular', floracion: 'Varias veces al año' },
    descripcion: 'Árbol de ramas algo espinosas, brotes tiernos rojizos y flores blancas teñidas de violeta por fuera.',
    pista_uso: 'Con su zumo y su piel rallada se aliñan pescados, arroces, ensaladas y postres durante todo el año.',
    estacion: { epoca: 'Casi todo el año', pista: 'Las variedades luneras pueden dar flor y limones amarillos al mismo tiempo en varias oleadas.' },
    curiosidad: 'Al frotar una hoja de limonero entre los dedos huele claramente a limón, mucho más intenso que la del naranjo.',
    svg: { forma: 'citrico', hoja: '#3e7a3a', flor: '#f5ebf5', fruto: '#ebd02a' }
  },
  {
    id: 'almendro', nombre: 'Almendro', cientifico: 'Prunus dulcis', categoria: 'frutales',
    wiki: 'Prunus dulcis', wiki_detalle: 'Prunus dulcis blossom',
    sensorial: { aroma: 'Dulce en flor', luz: 'Pleno sol', riego: 'Secano', floracion: 'Enero y febrero' },
    descripcion: 'Árbol de porte ligero y hojas estrechas aserradas que pierde en otoño; es el primero en llenarse de flor blanca y rosa.',
    pista_uso: 'Sus semillas tostadas o crudas son base del turrón, la repostería y muchos guisos tradicionales.',
    estacion: { epoca: 'Final de invierno', pista: 'En pleno enero o febrero se viste entero de blanco antes de sacar una sola hoja; en verano se abre la cáscara verde.' },
    curiosidad: 'Los almendros marcona de las montañas de Alicante son muy apreciados por su grano redondo y dulce.',
    svg: { forma: 'flor_arbol', hoja: '#568046', flor: '#f7d8e0', fruto: '#9c7848' }
  },
  {
    id: 'granado', nombre: 'Granado', cientifico: 'Punica granatum', categoria: 'frutales',
    wiki: 'Punica granatum', wiki_detalle: 'Punica granatum flower fruit',
    sensorial: { aroma: 'Suave', luz: 'Pleno sol', riego: 'Moderado', floracion: 'Mayo y junio' },
    descripcion: 'Árbol pequeño de ramas finas, hojas pequeñas brillantes que amarillean en otoño y flores rojo anaranjado vivo.',
    pista_uso: 'En otoño se abren sus frutos coronados para comer los granos rubí, solos o con un poco de zumo.',
    estacion: { epoca: 'Otoño', pista: 'Tras las flores rojas de mayo, en octubre cuelgan frutos redondos con corona que se agrietan si están muy maduros.' },
    curiosidad: 'La granada mollar del campo de Elche tiene pepita blanda y un sabor dulce muy característico.',
    svg: { forma: 'fruto_rojo', hoja: '#487c3a', flor: '#d94526', fruto: '#b82a34' }
  },
  {
    id: 'nispero', nombre: 'Níspero', cientifico: 'Eriobotrya japonica', categoria: 'frutales',
    wiki: 'Eriobotrya japonica', wiki_detalle: 'Eriobotrya japonica fruits',
    sensorial: { aroma: 'Dulce en otoño', luz: 'Sol o semisombra', riego: 'Moderado', floracion: 'Otoño' },
    descripcion: 'Árbol perenne de hojas grandes, alargadas, muy rugosas por arriba y cubiertas de pelusa clara por debajo.',
    pista_uso: 'Es una de las primeras frutas frescas de la primavera, de piel fina anaranjada y grandes huesos brillantes.',
    estacion: { epoca: 'Primavera', pista: 'Al revés que casi todos los frutales, florece en otoño y madura sus racimos amarillos en abril y mayo.' },
    curiosidad: 'Los valles de Callosa d’en Sarrià y la Marina Baixa concentran buena parte de la cosecha de níspero en España.',
    svg: { forma: 'nispero', hoja: '#365e36', flor: '#efe9d0', fruto: '#e59a2e' }
  },
  {
    id: 'tomatera', nombre: 'Tomatera', cientifico: 'Solanum lycopersicum', categoria: 'frutales',
    wiki: 'Solanum lycopersicum', wiki_detalle: 'Solanum lycopersicum flower tomato',
    sensorial: { aroma: 'Verde inconfundible', luz: 'Pleno sol', riego: 'Regular', floracion: 'Primavera y verano' },
    descripcion: 'Planta de huerto de tallos vellosos que se entutoran con cañas, hojas compuestas olorosas y florecillas amarillas.',
    pista_uso: 'Se cultiva en verano para ensaladas, sofritos y conservas; hay que quitar los «chupones» axilares para que engorde el fruto.',
    estacion: { epoca: 'Verano', pista: 'De cada ramillete de flores amarillas cuelgan tomates que pasan del verde brillante al rojo maduro.' },
    curiosidad: 'El olor intenso de la tomatera al rozarla viene de unos pelillos glandulares en el tallo que repelen insectos.',
    svg: { forma: 'huerta', hoja: '#3d7a36', flor: '#f0cc2e', fruto: '#d12c24' }
  },
  {
    id: 'pimiento', nombre: 'Pimiento', cientifico: 'Capsicum annuum', categoria: 'frutales',
    wiki: 'Capsicum annuum', wiki_detalle: 'Capsicum annuum plant fruit',
    sensorial: { aroma: 'Suave', luz: 'Pleno sol', riego: 'Regular', floracion: 'Verano' },
    descripcion: 'Mata erguida de hojas lisas verde brillante y pequeñas flores blancas colgantes de las que nace el fruto hueco.',
    pista_uso: 'Se asa al horno, se fríe en tiras o se seca al sol para hacer ñoras y pimentón.',
    estacion: { epoca: 'Verano y principio de otoño', pista: 'Si se deja en la mata, el fruto verde acaba volviéndose rojo intenso y mucho más dulce.' },
    curiosidad: 'La ñora, tan usada en los arroces levantinos, es una variedad de pimiento pequeño y redondo que se seca en ristras al sol.',
    svg: { forma: 'huerta', hoja: '#367536', flor: '#faf8ee', fruto: '#c93424' }
  },
  {
    id: 'alcachofa', nombre: 'Alcachofa', cientifico: 'Cynara cardunculus var. scolymus', categoria: 'frutales',
    wiki: 'Cynara cardunculus', wiki_detalle: 'Artichoke flower head',
    sensorial: { aroma: 'Herbáceo', luz: 'Pleno sol', riego: 'Regular', floracion: 'Invierno y primavera' },
    descripcion: 'Planta grande de hojas plateadas muy recortadas que forma cabezuelas apretadas en el extremo de tallos gruesos.',
    pista_uso: 'En invierno y primavera se come a la brasa, hervida o en arroz, y en realidad es el capullo de la flor antes de abrirse.',
    estacion: { epoca: 'Invierno y primavera', pista: 'Si no se corta a tiempo, el capullo se abre en una vistosa flor de filamentos azul violeta.' },
    curiosidad: 'Las huertas de Benicarló y la Vega Baja son famosas por sus alcachofas tiernas de invierno.',
    svg: { forma: 'alcachofa', hoja: '#638068', flor: '#7a52b0', fruto: '#4c7548' }
  },

  /* ===================== FLORES DE JARDÍN ===================== */
  {
    id: 'geranio', nombre: 'Geranio', cientifico: 'Pelargonium zonale', categoria: 'flores',
    wiki: 'Pelargonium zonale', wiki_detalle: 'Pelargonium red flower',
    sensorial: { aroma: 'Acre al frotar', luz: 'Mucho sol', riego: 'Moderado', floracion: 'Primavera a otoño' },
    descripcion: 'Planta clásica de balcón con hojas redondeadas marcadas por un anillo oscuro y ramilletes de flores rojas, rosas o blancas.',
    pista_uso: 'Alegra balcones y patios casi todo el año y se multiplica con facilidad pinchando un esqueje en tierra.',
    estacion: { epoca: 'Primavera y verano', pista: 'Conviene retirar las flores marchitas desde la base del tallo para que no deje de echar ramilletes nuevos.' },
    curiosidad: 'El geranio de jardín pertenece en realidad al género Pelargonium, traído originalmente de Sudáfrica.',
    svg: { forma: 'ramillete', hoja: '#41783c', flor: '#d42c34', fruto: '#5e5240' }
  },
  {
    id: 'buganvilla', nombre: 'Buganvilla', cientifico: 'Bougainvillea glabra', categoria: 'flores',
    wiki: 'Bougainvillea glabra', wiki_detalle: 'Bougainvillea bracts',
    sensorial: { aroma: 'Sin aroma', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Primavera a otoño' },
    descripcion: 'Trepadora leñosa con espinas que cubre tapias y pérgolas de cascadas magenta, fucsia, naranja o blanco.',
    pista_uso: 'Viste muros soleados de chalets y patios mediterráneos sin pedir apenas riego una vez arraigada.',
    estacion: { epoca: 'Verano', pista: 'Cuanto más sol directo recibe y menos se la encharca, más intensa es su explosión de color.' },
    curiosidad: 'Lo que parece pétalo de papel de seda son en realidad hojas modificadas (brácteas); la verdadera flor es el tubito blanco del centro.',
    svg: { forma: 'trepadora', hoja: '#3a6e38', flor: '#b82274', fruto: '#784862' }
  },
  {
    id: 'adelfa', nombre: 'Adelfa (baladre)', cientifico: 'Nerium oleander', categoria: 'flores',
    wiki: 'Nerium oleander', wiki_detalle: 'Nerium oleander flowers',
    sensorial: { aroma: 'Dulce ligero', luz: 'Pleno sol', riego: 'Muy escaso', floracion: 'Verano' },
    descripcion: 'Arbusto grande de ramblas y jardines, con hojas estrechas y alargadas como lanzas y ramilletes de flores rosas o blancas.',
    pista_uso: 'Resiste el calor extremo en carreteras y ramblas secas, pero toda la planta es tóxica y nunca debe ingerirse.',
    estacion: { epoca: 'Verano', pista: 'En pleno agosto florece con fuerza donde otras plantas se agostan; luego forma vainas largas con semillas sedosas.' },
    curiosidad: 'En Valencia y Alicante se la conoce tradicionalmente como «baladre» y es señal de humedad subterránea en las ramblas.',
    svg: { forma: 'flor_estrella', hoja: '#36613e', flor: '#e37294', fruto: '#6c5a44' }
  },
  {
    id: 'jazmin', nombre: 'Jazmín', cientifico: 'Jasminum officinale', categoria: 'flores',
    wiki: 'Jasminum officinale', wiki_detalle: 'Jasminum officinale flowers',
    sensorial: { aroma: 'Muy perfumado', luz: 'Sol', riego: 'Moderado', floracion: 'Verano' },
    descripcion: 'Trepadora ligera de hojas compuestas finas y flores blancas en forma de estrella que abren al caer la tarde.',
    pista_uso: 'Perfuma terrazas y cenadores las noches de verano, cuando su aroma dulce se vuelve más intenso.',
    estacion: { epoca: 'Verano y principio de otoño', pista: 'Al atardecer se abren las estrellas blancas y caen a la mañana siguiente dejando la tierra salpicada de blanco.' },
    curiosidad: 'En Andalucía y el sureste es tradición ensartar capullos de jazmín en biznagas para perfumar las veladas.',
    svg: { forma: 'flor_estrella', hoja: '#3c753e', flor: '#fffdf2', fruto: '#3a3438' }
  },
  {
    id: 'rosal', nombre: 'Rosal', cientifico: 'Rosa', categoria: 'flores',
    wiki: 'Rosa garden flower', wiki_detalle: 'Rose flower petals close up',
    sensorial: { aroma: 'Floral clásico', luz: 'Pleno sol', riego: 'Regular', floracion: 'Primavera y otoño' },
    descripcion: 'Arbusto de tallos con espinas, hojas compuestas dentadas y flores de múltiples pétalos en capas.',
    pista_uso: 'Protagonista del jardín tradicional; se poda a finales de invierno por encima de una yema que mire hacia fuera.',
    estacion: { epoca: 'Primavera', pista: 'Tras la floración forma unos frutos rojizos llamados escaramujos si no se cortan las rosas secas.' },
    curiosidad: 'Cortar por encima de una yema exterior abre la copa del rosal para que entre el aire y la luz.',
    svg: { forma: 'rosa', hoja: '#356b38', flor: '#c4243b', fruto: '#c44a24' }
  },
  {
    id: 'dama_noche', nombre: 'Dama de noche', cientifico: 'Cestrum nocturnum', categoria: 'flores',
    wiki: 'Cestrum nocturnum', wiki_detalle: 'Cestrum nocturnum flowers',
    sensorial: { aroma: 'Nocturno muy intenso', luz: 'Sol o semisombra', riego: 'Moderado', floracion: 'Verano' },
    descripcion: 'Arbusto de ramas arqueadas, hojas verdes lisas y racimos de florecillas tubulares verde amarillentas.',
    pista_uso: 'De día apenas huele, pero al anochecer llena todo el patio o jardín de un perfume inconfundible.',
    estacion: { epoca: 'Verano', pista: 'Abre varias tandas de flores a lo largo del verano y después produce bayas blancas pequeñas.' },
    curiosidad: 'Concentra su perfume de noche para atraer a las mariposas nocturnas que polinizan sus flores.',
    svg: { forma: 'ramillete', hoja: '#3d783c', flor: '#e5ebc0', fruto: '#f0efe6' }
  },
  {
    id: 'hibisco', nombre: 'Hibisco (rosa de China)', cientifico: 'Hibiscus rosa-sinensis', categoria: 'flores',
    wiki: 'Hibiscus rosa-sinensis', wiki_detalle: 'Hibiscus rosa-sinensis stamen',
    sensorial: { aroma: 'Muy suave', luz: 'Sol', riego: 'Regular', floracion: 'Primavera a otoño' },
    descripcion: 'Arbusto de hojas verdes muy lustrosas y grandes flores en trompeta con un pistilo central muy largo y llamativo.',
    pista_uso: 'Forma setos floridos en la costa mediterránea donde no hiela, con flores rojas, amarillas o salmón.',
    estacion: { epoca: 'Verano y otoño', pista: 'Cada flor dura abierta apenas un día o dos, pero el arbusto saca capullos nuevos sin parar.' },
    curiosidad: 'Agradece el clima suave de la costa; si el invierno es templado puede llegar a abrir flores incluso en diciembre.',
    svg: { forma: 'hibisco', hoja: '#2f6b36', flor: '#e03e2d', fruto: '#785a3a' }
  },
  {
    id: 'clavel', nombre: 'Clavel', cientifico: 'Dianthus caryophyllus', categoria: 'flores',
    wiki: 'Dianthus caryophyllus', wiki_detalle: 'Dianthus caryophyllus petals',
    sensorial: { aroma: 'Especiado a clavo', luz: 'Pleno sol', riego: 'Moderado', floracion: 'Primavera y verano' },
    descripcion: 'Planta de tallos nudosos, hojas estrechas de color verde azulado y flores de pétalos rizados en el borde.',
    pista_uso: 'Muy usado en patios, macetas y ramos tradicionales porque aguanta muchos días fresco una vez cortado.',
    estacion: { epoca: 'Primavera', pista: 'En mayo se llenan los tallos de capullos hinchados que abren sus pétalos dentados con olor a especia.' },
    curiosidad: 'Su aroma recuerda al clavo de olor, y de ahí procede tanto su nombre castellano como el botánico.',
    svg: { forma: 'rosa', hoja: '#567a6c', flor: '#d4304c', fruto: '#7a684e' }
  },

  /* ===================== INTERIOR Y PATIO ===================== */
  {
    id: 'poto', nombre: 'Poto', cientifico: 'Epipremnum aureum', categoria: 'interior',
    wiki: 'Epipremnum aureum', wiki_detalle: 'Epipremnum aureum variegated leaf',
    sensorial: { aroma: 'Sin aroma', luz: 'Luz indirecta', riego: 'Moderado', floracion: 'No florece en casa' },
    descripcion: 'Planta colgante o trepadora de interior con hojas en forma de corazón verdes salpicadas de manchas crema o amarillas.',
    pista_uso: 'Una de las plantas más agradecidas dentro de casa: basta meter un esqueje en agua para que eche raíces.',
    estacion: { epoca: 'Todo el año', pista: 'Si recibe poca luz las hojas se vuelven más verdes; con luz clara saca vetas doradas más vivas.' },
    curiosidad: 'Cuando le falta agua sus hojas pierden firmeza y se inclinan, y a las pocas horas de regarla se levantan de nuevo.',
    svg: { forma: 'corazon', hoja: '#3f8a42', flor: '#e8e096', fruto: '#4c7542' }
  },
  {
    id: 'cinta', nombre: 'Cinta (malamadre)', cientifico: 'Chlorophytum comosum', categoria: 'interior',
    wiki: 'Chlorophytum comosum', wiki_detalle: 'Chlorophytum comosum plantlets',
    sensorial: { aroma: 'Sin aroma', luz: 'Luz clara sin sol fuerte', riego: 'Moderado', floracion: 'Primavera y verano' },
    descripcion: 'Mata de hojas largas, estrechas y arqueadas de color verde con una franja blanca central.',
    pista_uso: 'Cuelga largos tallos llenos de hijuelos ya listos para plantar en otra maceta y regalar.',
    estacion: { epoca: 'Primavera y verano', pista: 'Echa varas colgantes con florecillas blancas estrelladas donde luego brotan pequeñas plantas nuevas.' },
    curiosidad: 'Sus raíces gruesas y blancas almacenan agua, por eso perdona algún olvido de riego mejor que otras plantas de casa.',
    svg: { forma: 'cinta', hoja: '#48904c', flor: '#ffffff', fruto: '#d4e4cf' }
  },
  {
    id: 'sansevieria', nombre: 'Lengua de suegra', cientifico: 'Dracaena trifasciata', categoria: 'interior',
    wiki: 'Dracaena trifasciata', wiki_detalle: 'Sansevieria trifasciata leaves',
    sensorial: { aroma: 'Suave si florece', luz: 'Casi cualquiera', riego: 'Muy escaso', floracion: 'Rara' },
    descripcion: 'Hojas erguidas, tiesas y puntiagudas como espadas, con bandas transversales verde oscuro y borde amarillo.',
    pista_uso: 'Ideal para recibidores y patios sombreados porque soporta semanas sin riego; su único enemigo es el exceso de agua.',
    estacion: { epoca: 'Todo el año', pista: 'Crece despacio en verano y casi descansa en invierno, cuando apenas necesita un sorbo de agua al mes.' },
    curiosidad: 'Al igual que los cactus, abre sus poros de noche para captar aire sin perder agua durante el calor del día.',
    svg: { forma: 'espada', hoja: '#3d7042', flor: '#e5dc88', fruto: '#c87e2e' }
  },
  {
    id: 'aloe', nombre: 'Aloe vera', cientifico: 'Aloe vera', categoria: 'interior',
    wiki: 'Aloe vera', wiki_detalle: 'Aloe vera leaf gel',
    sensorial: { aroma: 'Herbáceo fresco', luz: 'Mucho sol', riego: 'Muy escaso', floracion: 'Primavera' },
    descripcion: 'Roseta de hojas gruesas y carnosas de color verde grisáceo con pequeños dientes suaves en los bordes.',
    pista_uso: 'Al cortar una hoja sale una pulpa transparente que calma al instante quemaduras leves de cocina y picaduras.',
    estacion: { epoca: 'Primavera', pista: 'En los ejemplares adultos brota del centro una vara alta con flores tubulares amarillas.' },
    curiosidad: 'Solo los ejemplares de más de dos o tres años acumulan la mayor concentración de gel en las hojas más bajas.',
    svg: { forma: 'aloe', hoja: '#5c8c62', flor: '#ecc43a', fruto: '#788a5a' }
  },
  /* ===================== AMPLIACIÓN MEDITERRÁNEA (hasta 50 especies) ===================== */
  {
    id: 'oregano', nombre: 'Orégano', cientifico: 'Origanum vulgare', categoria: 'aromaticas',
    wiki: 'Origanum vulgare', wiki_detalle: 'Origanum vulgare flowers close up',
    sensorial: { aroma: 'Cálido y picante', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Verano' },
    descripcion: 'Mata aromática de tallos rojizos, hojas ovaladas pequeñas y ramilletes rosados en verano.',
    pista_uso: 'Seco perfuma las tostadas con tomate y aceite, las ensaladas y los adobos de carne.',
    estacion: { epoca: 'Verano', pista: 'Se cortan los ramilletes cuando empiezan a abrir las flores y se secan colgados a la sombra.' },
    curiosidad: 'Al revés que otras hierbas, el orégano concentra aún más su sabor cuando se seca que recién cortado.',
    svg: { forma: 'mata', hoja: '#4e7a46', flor: '#d89ab4', fruto: '#6f5c44' }
  },
  {
    id: 'perejil', nombre: 'Perejil', cientifico: 'Petroselinum crispum', categoria: 'aromaticas',
    wiki: 'Petroselinum crispum', wiki_detalle: 'Petroselinum crispum flat leaves',
    sensorial: { aroma: 'Verde fresco', luz: 'Sol suave', riego: 'Regular', floracion: 'Segundo año' },
    descripcion: 'Hierba de cocina de hojas muy divididas, lisas o rizadas, verde intenso y tallo tierno.',
    pista_uso: 'Picado con ajo y aceite da alegría al pescado a la plancha, las patatas y los guisos de diario.',
    estacion: { epoca: 'Todo el año', pista: 'Al segundo año sube un tallo alto con flores verdosas; conviene cortar siempre los tallos exteriores.' },
    curiosidad: 'Las semillas de perejil tardan varias semanas en brotar; antiguamente las ponían en remojo la noche anterior.',
    svg: { forma: 'dentada', hoja: '#348038', flor: '#d8e09e', fruto: '#5e6d44' }
  },
  {
    id: 'melisa', nombre: 'Melisa (toronjil)', cientifico: 'Melissa officinalis', categoria: 'aromaticas',
    wiki: 'Melissa officinalis', wiki_detalle: 'Melissa officinalis leaves',
    sensorial: { aroma: 'Suave a limón', luz: 'Semisombra', riego: 'Regular', floracion: 'Verano' },
    descripcion: 'Planta parecida a la menta, de hojas rugosas y bordes dentados que al rozarlas huelen claramente a limón.',
    pista_uso: 'Se toma en infusión templada por la tarde para sosegar los nervios y ayudar a descansar.',
    estacion: { epoca: 'Primavera y verano', pista: 'Sus diminutas flores blancas atraen tanto a las abejas que «melissa» significa abeja en griego.' },
    curiosidad: 'Es uno de los ingredientes principales de la tradicional «agua del Carmen» desde hace siglos.',
    svg: { forma: 'dentada', hoja: '#528e48', flor: '#f5f5ea', fruto: '#66754e' }
  },
  {
    id: 'poleo', nombre: 'Menta poleo', cientifico: 'Mentha pulegium', categoria: 'aromaticas',
    wiki: 'Mentha pulegium', wiki_detalle: 'Mentha pulegium flowers',
    sensorial: { aroma: 'Mentolado intenso', luz: 'Sol o semisombra', riego: 'Abundante', floracion: 'Verano' },
    descripcion: 'Menta menuda de porte rastrero, hojas ovaladas pequeñas y bolitas de flores lilas alrededor del tallo.',
    pista_uso: 'Infusión clásica de sobremesa en toda España para facilitar la digestión después de una comida copiosa.',
    estacion: { epoca: 'Verano', pista: 'Crece silvestre junto a acequias y fuentes frescas y florece en pisos morados en julio.' },
    curiosidad: 'Su olor fuerte ahuyentaba insectos en las casas de campo; de ahí viene su nombre latino «pulegium».',
    svg: { forma: 'espiga', hoja: '#438452', flor: '#a682c8', fruto: '#586e54' }
  },
  {
    id: 'almez', nombre: 'Almez (lledoner)', cientifico: 'Celtis australis', categoria: 'arboles',
    wiki: 'Celtis australis', wiki_detalle: 'Celtis australis fruit leaves',
    sensorial: { aroma: 'Suave', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Primavera' },
    descripcion: 'Árbol grande de corteza gris lisa como piel de elefante, sombra fresca y hojas aserradas algo ásperas.',
    pista_uso: 'Da una sombra estupenda en plazas levantinas y su madera flexible se usaba para horcas y mangos de herramientas.',
    estacion: { epoca: 'Otoño', pista: 'Produce pequeñas bolitas oscuras y dulces llamadas almecinas que encantan a mirlos y niños.' },
    curiosidad: 'En la Comunidad Valenciana y Cataluña se le llama «lledoner» y es uno de los árboles más resistentes al calor urbano.',
    svg: { forma: 'arbol_ancho', hoja: '#446e3c', flor: '#c8d08e', fruto: '#3a2c38' }
  },
  {
    id: 'jacaranda', nombre: 'Jacaranda', cientifico: 'Jacaranda mimosifolia', categoria: 'arboles',
    wiki: 'Jacaranda mimosifolia', wiki_detalle: 'Jacaranda mimosifolia flowers',
    sensorial: { aroma: 'Dulce ligero', luz: 'Pleno sol', riego: 'Moderado', floracion: 'Mayo y junio' },
    descripcion: 'Árbol de paseos mediterráneos con hojas finas como helechos que se cubre entero de flores azul violeta.',
    pista_uso: 'Tiñe de alfombra lila las avenidas de Alicante, Valencia y Sevilla al llegar el mes de mayo.',
    estacion: { epoca: 'Final de primavera', pista: 'Tras la lluvia de flores lilas forma cápsulas leñosas redondas y planas como castañuelas.' },
    curiosidad: 'A veces vuelve a dar una segunda floración más suave en octubre si el otoño llega templado.',
    svg: { forma: 'flor_arbol', hoja: '#4a7c48', flor: '#7e6ce0', fruto: '#785a3c' }
  },
  {
    id: 'jara', nombre: 'Jara blanca', cientifico: 'Cistus albidus', categoria: 'aromaticas',
    wiki: 'Cistus albidus', wiki_detalle: 'Cistus albidus flower',
    sensorial: { aroma: 'Balsámico de monte', luz: 'Pleno sol', riego: 'Secano', floracion: 'Primavera' },
    descripcion: 'Arbusto típico del monte mediterráneo con hojas afelpadas gris blanquecinas y flores rosas de pétalos arrugados.',
    pista_uso: 'Señala los suelos calizos soleados de nuestras sierras y da polen abundante en primavera.',
    estacion: { epoca: 'Primavera', pista: 'Abre grandes flores rosadas de aspecto de papel de seda con el centro amarillo vivo.' },
    curiosidad: 'Sus pétalos parecen recién sacados de un sobre arrugado cuando la flor se abre por la mañana.',
    svg: { forma: 'hibisco', hoja: '#7c8c78', flor: '#e08cb4', fruto: '#7a6244' }
  },
  {
    id: 'mandarino', nombre: 'Mandarino', cientifico: 'Citrus reticulata', categoria: 'frutales',
    wiki: 'Citrus reticulata', wiki_detalle: 'Citrus reticulata fruit tree',
    sensorial: { aroma: 'Dulce al pelar', luz: 'Pleno sol', riego: 'Regular', floracion: 'Abril' },
    descripcion: 'Árbol más menudo y redondeado que el naranjo, con hojas pequeñas estrechas y frutos fáciles de pelar a mano.',
    pista_uso: 'Sus gajos dulces son la merienda por excelencia del otoño y el invierno en toda la costa levantina.',
    estacion: { epoca: 'Otoño e invierno', pista: 'Las clementinas empiezan a colorear ya en octubre y aguantan dulces hasta bien entrado el invierno.' },
    curiosidad: 'La piel del mandarino se separa casi sola y desprende un aceite esencial dulce muy apreciado en repostería.',
    svg: { forma: 'citrico', hoja: '#326a34', flor: '#fffef2', fruto: '#ee8818' }
  },
  {
    id: 'vid', nombre: 'Parra (vid)', cientifico: 'Vitis vinifera', categoria: 'frutales',
    wiki: 'Vitis vinifera', wiki_detalle: 'Vitis vinifera grapes leaves',
    sensorial: { aroma: 'Fresco en vendimia', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Mayo' },
    descripcion: 'Trepadora leñosa de corteza fibrosa, zarcillos que se enroscan y grandes hojas palmeadas que dan sombra en verano.',
    pista_uso: 'Cubre emparrados de casas de campo con sombra espesa en agosto y deja pasar el sol en invierno al perder la hoja.',
    estacion: { epoca: 'Final de verano', pista: 'Entre agosto y octubre maduran los racimos de uva y las hojas se tiñen de oro y rojo antes de caer.' },
    curiosidad: 'Las uvas embolsadas del Vinalopó maduran protegidas en bolsas de papel para llegar sanas hasta Nochevieja.',
    svg: { forma: 'lobulada', hoja: '#4c8036', flor: '#c2cc7a', fruto: '#643472' }
  },
  {
    id: 'melocotonero', nombre: 'Melocotonero', cientifico: 'Prunus persica', categoria: 'frutales',
    wiki: 'Prunus persica', wiki_detalle: 'Prunus persica blossom fruit',
    sensorial: { aroma: 'Dulce en verano', luz: 'Pleno sol', riego: 'Regular', floracion: 'Marzo' },
    descripcion: 'Frutal mediano de hojas largas y estrechas que en marzo se llena de flores rosa vivo antes de brotar las hojas.',
    pista_uso: 'Da fruta carnosa y aterciopelada en verano, muy apreciada tanto fresca como en almíbar.',
    estacion: { epoca: 'Primavera y verano', pista: 'Florece en rosa intenso al inicio de la primavera y se recolecta entre junio y septiembre.' },
    curiosidad: 'Agradece una poda anual en vaso abierto y aclarar algunos frutos pequeños para que los demás engorden mejor.',
    svg: { forma: 'flor_arbol', hoja: '#487a3c', flor: '#e87ea0', fruto: '#e8823c' }
  },
  {
    id: 'ciruelo', nombre: 'Ciruelo', cientifico: 'Prunus domestica', categoria: 'frutales',
    wiki: 'Prunus domestica', wiki_detalle: 'Prunus domestica plums branch',
    sensorial: { aroma: 'Suave', luz: 'Sol', riego: 'Regular', floracion: 'Marzo y abril' },
    descripcion: 'Árbol frutal de copa abierta, flor blanca abundante en primavera y frutos lisos cubiertos de una fina película blanquecina.',
    pista_uso: 'Sus frutos frescos o pasas ayudan al tránsito y sirven para mermeladas y postres caseros.',
    estacion: { epoca: 'Verano', pista: 'Cuelgan racimos de ciruelas amarillas, rojas o moradas cubiertas de una cera natural llamada pruina.' },
    curiosidad: 'Esa veladura blanca que tienen las ciruelas recién cogidas es señal de que no han sido manipuladas.',
    svg: { forma: 'fruto_rojo', hoja: '#42763c', flor: '#ffffff', fruto: '#64346c' }
  },
  {
    id: 'lantana', nombre: 'Lantana (bandera española)', cientifico: 'Lantana camara', categoria: 'flores',
    wiki: 'Lantana camara', wiki_detalle: 'Lantana camara flowers close up',
    sensorial: { aroma: 'Herbáceo intenso', luz: 'Pleno sol', riego: 'Escaso', floracion: 'Primavera a otoño' },
    descripcion: 'Arbusto compacto de jardín con ramilletes redondos de florecillas que mezclan rojo, naranja y amarillo en la misma cabeza.',
    pista_uso: 'Aguanta el calor y la sequía en paseos y setos bajos atrayendo mariposas todo el verano.',
    estacion: { epoca: 'Verano y otoño', pista: 'Las florecillas cambian de color conforme maduran, por eso cada ramillete parece un mosaico bicolor.' },
    curiosidad: 'Popularmente la llaman «bandera española» por la combinación de amarillo y rojo en sus ramilletes.',
    svg: { forma: 'ramillete', hoja: '#44763c', flor: '#e87822', fruto: '#342c38' }
  },
  {
    id: 'hortensia', nombre: 'Hortensia', cientifico: 'Hydrangea macrophylla', categoria: 'flores',
    wiki: 'Hydrangea macrophylla', wiki_detalle: 'Hydrangea macrophylla flower head',
    sensorial: { aroma: 'Muy suave', luz: 'Sombra luminosa', riego: 'Abundante', floracion: 'Primavera y verano' },
    descripcion: 'Arbusto de patios frescos con hojas grandes dentadas y enormes bolas de flores azules, rosas o blancas.',
    pista_uso: 'Alegra rincones sombreados de patios y porches donde el sol directo no quema sus flores.',
    estacion: { epoca: 'Verano', pista: 'Sus grandes pompones duran meses y cambian a tonos verdosos antiguos al llegar el otoño.' },
    curiosidad: 'El color de la hortensia depende de la acidez de la tierra: en suelo ácido sale azul y en suelo calizo sale rosa.',
    svg: { forma: 'ramillete', hoja: '#3a703a', flor: '#688cd8', fruto: '#788a68' }
  },
  {
    id: 'monstera', nombre: 'Costilla de Adán', cientifico: 'Monstera deliciosa', categoria: 'interior',
    wiki: 'Monstera deliciosa', wiki_detalle: 'Monstera deliciosa leaf',
    sensorial: { aroma: 'Sin aroma', luz: 'Luz clara sin sol directo', riego: 'Moderado', floracion: 'Rara en casa' },
    descripcion: 'Planta grande de interior muy reconocible por sus enormes hojas verdes brillantes partidas como costillas.',
    pista_uso: 'Decora salones y patios cubiertos con mucha presencia y pide solo luz clara y riego moderado.',
    estacion: { epoca: 'Todo el año', pista: 'Las hojas jóvenes nacen enteras y van abriendo sus características hendiduras cuando la planta madura.' },
    curiosidad: 'En su hábitat natural las aberturas de las hojas dejan pasar el viento fuerte y la luz hacia las hojas inferiores.',
    svg: { forma: 'lobulada', hoja: '#2c6b3a', flor: '#efe8c8', fruto: '#5c7a48' }
  }
  /* Ampliar aquí hasta 100 especies siguiendo el mismo formato. */
];
