/* =====================================================================
   DATOS · RAZAS DE PERROS (36 razas reales + «Nuestros perros»)
   Grupos:
     caza      · Caza y campo
     pastores  · Pastores y trabajo
     compania  · Compañía y hogar
     guarda    · Guarda y montaña
     nuestros  · Nuestros perros (fotos y recuerdos familiares)
   Preparado para ampliar hasta 100 razas siguiendo el mismo formato.
   ===================================================================== */
window.GRUPOS_PERROS = {
  caza:     { nombre: 'Caza y campo',       color: '#7c5326' },
  pastores: { nombre: 'Pastores y trabajo', color: '#3b6446' },
  compania: { nombre: 'Compañía y hogar',   color: '#8a4658' },
  guarda:   { nombre: 'Guarda y montaña',   color: '#3c526e' },
  nuestros: { nombre: 'Nuestros perros',    color: '#9c6828' }
};

window.PERROS = [
  /* ===================== CAZA Y CAMPO ===================== */
  {
    id: 'braco_aleman', nombre: 'Braco alemán', grupo: 'caza', origen: 'Alemania', tamano: 'Grande',
    wiki: 'German Shorthaired Pointer',
    descripcion: 'Perro de muestra atlético, de pelo corto hígado o jaspeado, orejas caídas y gran resistencia en el monte.',
    pista: 'Perro polivalente de muestra y cobro muy apreciado para la perdiz, con manto corto jaspeado en marrón y blanco.',
    curiosidad: 'Su olfato y disciplina le permiten buscar en zigzag siguiendo el viento y quedarse completamente inmóvil en la muestra.'
  },
  {
    id: 'pointer', nombre: 'Pointer inglés', grupo: 'caza', origen: 'Reino Unido', tamano: 'Grande',
    wiki: 'Pointer (dog breed)',
    descripcion: 'Estilizado y veloz, con morro ligeramente respingón, pelo muy fino y una postura de muestra inconfundible.',
    pista: 'Famoso por su galope incansable en campos abiertos y su muestra escultórica con la cabeza alta y la cola recta.',
    curiosidad: 'El propio nombre «Pointer» significa literalmente «señalador» por su instinto natural de indicar la caza.'
  },
  {
    id: 'setter_ingles', nombre: 'Setter inglés', grupo: 'caza', origen: 'Reino Unido', tamano: 'Grande',
    wiki: 'English Setter',
    descripcion: 'Elegante perro de pelo largo y sedoso con motas negras, naranjas o tricolores y flecos en patas y cola.',
    pista: 'Perro de muestra de manto blanco moteado y flecos sedosos, conocido por su carácter dulcísimo en casa y su finura en el campo.',
    curiosidad: 'A diferencia del pointer, suele agacharse ligeramente al quedarse en muestra; de ahí el nombre «setter» (que se agacha).'
  },
  {
    id: 'breton', nombre: 'Epagneul Bretón', grupo: 'caza', origen: 'Francia', tamano: 'Mediano',
    wiki: 'Brittany dog',
    descripcion: 'Compacto, vivo y de tamaño manejable, con pelo ondulado blanco y naranja o negro y mirada muy expresiva.',
    pista: 'Es el perro de muestra más pequeño y compacto, incansable en la perdiz y tan cariñoso que se adapta de maravilla al hogar.',
    curiosidad: 'Muchos bretones nacen de forma natural con la cola muy corta y destacan por aprender órdenes con enorme rapidez.'
  },
  {
    id: 'perdiguero', nombre: 'Perdiguero de Burgos', grupo: 'caza', origen: 'España', tamano: 'Grande',
    wiki: 'Burgos Pointer',
    descripcion: 'Raza española clásica de hueso fuerte, orejas largas y colgantes, papada marcada y manto jaspeado marrón.',
    pista: 'Raza española noble y tranquila criada desde hace siglos en Castilla para la muestra pausada de la perdiz y la liebre.',
    curiosidad: 'A diferencia de razas más nerviosas, el Perdiguero de Burgos caza metódico y siempre muy pendiente del paso de su dueño.'
  },
  {
    id: 'podenco_ibicenco', nombre: 'Podenco ibicenco', grupo: 'caza', origen: 'España (Baleares)', tamano: 'Grande',
    wiki: 'Ibizan Hound',
    descripcion: 'Esbelto y ligerísimo, de largas orejas erguidas en forma de rombo y capa blanca y canela o rojiza.',
    pista: 'Raza mediterránea antiquísima de grandes orejas tiesas capaz de saltar muros de piedra casi sin tomar carrerilla.',
    curiosidad: 'En las islas Baleares y el Levante se le conoce como «ca eivissenc» y caza guiándose a la vez por la vista, el oído y el olfato.'
  },
  {
    id: 'podenco_andaluz', nombre: 'Podenco andaluz', grupo: 'caza', origen: 'España', tamano: 'Mediano',
    wiki: 'Andalusian Hound',
    descripcion: 'Ágil, rústico y muy listo, de orejas triangulares erguidas y manto canela, blanco o berrendo.',
    pista: 'Perro español muy resistente al calor mediterráneo, de orejas erectas, experto en monte espeso y muy fiel a su familia.',
    curiosidad: 'Existen tres tallas (chico, mediano y grande) y tres tipos de pelo: liso, sedeño y duro.'
  },
  {
    id: 'galgo_espanol', nombre: 'Galgo español', grupo: 'caza', origen: 'España', tamano: 'Grande',
    wiki: 'Spanish Greyhound',
    descripcion: 'Cuerpo aerodinámico de pecho profundo, patas largas, cabeza afilada y carácter extraordinariamente sereno y noble.',
    pista: 'El velocista clásico de los llanos españoles que, en casa, disfruta como nadie durmiendo tranquilo durante horas.',
    curiosidad: 'Ya aparecía mencionado en las primeras líneas del Quijote: «un galgo corredor».'
  },
  {
    id: 'teckel', nombre: 'Teckel (perro salchicha)', grupo: 'caza', origen: 'Alemania', tamano: 'Pequeño',
    wiki: 'Dachshund',
    descripcion: 'Cuerpo alargado, patas muy cortas, orejas caídas y gran valentía pese a su tamaño reducido.',
    pista: 'Conocido por su cuerpo largo y patas cortas, fue criado originalmente para entrar en madrigueras de tejón y zorro.',
    curiosidad: 'Tiene un olfato extraordinario y existe en tres variedades de pelo: corto, largo y duro.'
  },
  {
    id: 'beagle', nombre: 'Beagle', grupo: 'caza', origen: 'Reino Unido', tamano: 'Mediano',
    wiki: 'Beagle',
    descripcion: 'Sabueso compacto de orejas anchas y caídas, cola alegre con punta blanca y manto tricolor.',
    pista: 'Sabueso tricolor de mirada tierna, cola siempre en alto con la punta blanca y un olfato prodigioso.',
    curiosidad: 'La punta blanca de la cola servía para localizarlo fácilmente entre la hierba alta del campo.'
  },

  /* ===================== PASTORES Y TRABAJO ===================== */
  {
    id: 'pastor_aleman', nombre: 'Pastor alemán', grupo: 'pastores', origen: 'Alemania', tamano: 'Grande',
    wiki: 'German Shepherd',
    descripcion: 'Fuerte, equilibrado, de orejas erguidas y manto negro y fuego; símbolo universal de obediencia e inteligencia.',
    pista: 'Una de las razas más inteligentes y leales, empleada en pastoreo, rescate, policía y como perro guía.',
    curiosidad: 'Su capacidad de aprendizaje y apego a la familia lo convirtieron en el perro de trabajo más conocido del siglo XX.'
  },
  {
    id: 'border_collie', nombre: 'Border Collie', grupo: 'pastores', origen: 'Reino Unido', tamano: 'Mediano',
    wiki: 'Border Collie',
    descripcion: 'Ágil, de pelo semilargo habitualmente blanco y negro y mirada fija e hipnótica al guiar el rebaño.',
    pista: 'Considerado el perro más rápido aprendiendo órdenes y palabras, famoso por dirigir ovejas solo con la mirada.',
    curiosidad: 'Un Border Collie bien entrenado puede llegar a reconocer decenas de nombres distintos de objetos.'
  },
  {
    id: 'mastin_espanol', nombre: 'Mastín español', grupo: 'pastores', origen: 'España', tamano: 'Gigante',
    wiki: 'Spanish Mastiff',
    descripcion: 'Coloso de gran cabeza, papada abundante, voz grave y carácter bonachón y protector con los suyos.',
    pista: 'Gigante español sereno y valiente que durante siglos protegió los rebaños trashumantes de la Mesta frente al lobo.',
    curiosidad: 'Pese a superar con facilidad los setenta kilos, con los niños y los mayores de su casa es manso y cuidadoso.'
  },
  {
    id: 'gos_datura', nombre: 'Gos d’Atura (pastor catalán)', grupo: 'pastores', origen: 'España (Cataluña)', tamano: 'Mediano',
    wiki: 'Catalan Sheepdog',
    descripcion: 'Perro pastor rústico de pelo largo ligeramente ondulado que le cae sobre los ojos y barba muy simpática.',
    pista: 'Pastor español de pelo largo leonado o gris con flequillo sobre los ojos, incansable cuidando rebaños en la montaña.',
    curiosidad: 'Su nombre significa literalmente «perro de parada», por su habilidad para detener y agrupar el ganado.'
  },
  {
    id: 'perro_agua', nombre: 'Perro de agua español', grupo: 'pastores', origen: 'España', tamano: 'Mediano',
    wiki: 'Spanish Water Dog',
    descripcion: 'Rústico y musculoso, cubierto de pelo rizado lanoso que forma cordones si crece, y excelente nadador.',
    pista: 'Raza española de pelo rizado que ayudaba tanto a los pastores en el campo como a los pescadores recogiendo cabos en el mar.',
    curiosidad: 'Su pelo rizado no muda como el de otras razas y le protege tanto del agua fría como de las zarzas del monte.'
  },
  {
    id: 'labrador', nombre: 'Labrador Retriever', grupo: 'pastores', origen: 'Canadá / R. Unido', tamano: 'Grande',
    wiki: 'Labrador Retriever',
    descripcion: 'Robusto, de pelo corto denso (amarillo, negro o chocolate), cola gruesa «de nutria» y temperamento muy sociable.',
    pista: 'Gran nadador de cola gruesa y boca muy suave, líder mundial como perro guía y compañero familiar.',
    curiosidad: 'Sus dedos tienen pequeñas membranas interdigitales que le ayudan a nadar con muchísima soltura.'
  },
  {
    id: 'golden', nombre: 'Golden Retriever', grupo: 'pastores', origen: 'Escocia', tamano: 'Grande',
    wiki: 'Golden Retriever',
    descripcion: 'Perro grande de pelaje dorado ondulado, expresión bondadosa y carácter excepcionalmente paciente.',
    pista: 'Famoso por su manto dorado brillante, su paciencia infinita y su papel en terapias y rescate.',
    curiosidad: 'Se le llama «retriever» (cobrador) por su instinto natural de llevar suavemente objetos en la boca sin morderlos.'
  },
  {
    id: 'boxer', nombre: 'Bóxer', grupo: 'pastores', origen: 'Alemania', tamano: 'Grande',
    wiki: 'Boxer (dog)',
    descripcion: 'Atlético, de morro ancho y chato, pelo corto leonado o atigrado y espíritu juguetón hasta edad avanzada.',
    pista: 'Perro musculoso de hocico cuadrado, muy protector con la casa pero eternamente alegre y cariñoso con los niños.',
    curiosidad: 'Recibe su nombre por su costumbre de levantarse sobre las patas traseras y jugar dando golpes suaves con las delanteras.'
  },

  /* ===================== COMPAÑÍA Y HOGAR ===================== */
  {
    id: 'caniche', nombre: 'Caniche (Poodle)', grupo: 'compania', origen: 'Francia / Alemania', tamano: 'Variado',
    wiki: 'Poodle',
    descripcion: 'De porte distinguido, pelo rizado muy esponjoso que apenas suelta pelo e inteligencia sobresaliente.',
    pista: 'Aunque hoy es símbolo de elegancia en casa, su origen era cobrar aves en el agua y es una de las razas más listas.',
    curiosidad: 'Existe en cuatro tamaños oficiales: gigante, mediano, enano y toy.'
  },
  {
    id: 'bichon_maltes', nombre: 'Bichón maltés', grupo: 'compania', origen: 'Mediterráneo central', tamano: 'Pequeño',
    wiki: 'Maltese dog',
    descripcion: 'Pequeño perro de compañía con manto blanco puro, liso y sedoso y grandes ojos oscuros muy vivos.',
    pista: 'Una de las razas de compañía más antiguas del Mediterráneo, de pequeño tamaño y manto completamente blanco.',
    curiosidad: 'Ya aparecía retratado en vasijas griegas y textos romanos de hace más de dos mil años.'
  },
  {
    id: 'yorkshire', nombre: 'Yorkshire Terrier', grupo: 'compania', origen: 'Reino Unido', tamano: 'Pequeño',
    wiki: 'Yorkshire Terrier',
    descripcion: 'Menudo y vivaz, de pelo largo liso color azul acero y fuego dorado, con gran personalidad pese a pesar tres kilos.',
    pista: 'Pequeño terrier de pelo sedoso dorado y gris acero, muy atento y despierto, criado originalmente en talleres ingleses.',
    curiosidad: 'Pese a su aire de perro de salón, conserva el carácter valiente y curioso típico de los terriers.'
  },
  {
    id: 'carlino', nombre: 'Carlino (Pug)', grupo: 'compania', origen: 'China', tamano: 'Pequeño',
    wiki: 'Pug',
    descripcion: 'Compacto, de cara arrugada con máscara negra, ojos redondos grandes y cola enroscada sobre el lomo.',
    pista: 'Perro pequeño de hocico chato, frente arrugada y cola rizada, tranquilo y muy apegado a estar siempre en compañía.',
    curiosidad: 'Su lema clásico en latín es «multum in parvo», que significa «mucho perro en poco espacio».'
  },
  {
    id: 'chihuahua', nombre: 'Chihuahua', grupo: 'compania', origen: 'México', tamano: 'Miniatura',
    wiki: 'Chihuahua (dog breed)',
    descripcion: 'La raza más pequeña del mundo, de orejas grandes abiertas y mirada viva, muy fiel a su persona favorita.',
    pista: 'Es la raza canina de menor peso del mundo, de grandes orejas y carácter sorprendentemente alerta.',
    curiosidad: 'Lleva el nombre del estado mexicano de Chihuahua y suele vivir muchos años, a menudo más de quince.'
  },
  {
    id: 'bulldog_frances', nombre: 'Bulldog francés', grupo: 'compania', origen: 'Francia', tamano: 'Pequeño',
    wiki: 'French Bulldog',
    descripcion: 'Compacto y musculoso, inconfundible por sus grandes orejas erguidas en forma de ala de murciélago.',
    pista: 'Pequeño moloso de grandes orejas redondeadas siempre tiesas, silencioso (apenas ladra) y muy casero.',
    curiosidad: 'A finales del siglo XIX se hizo famoso en los cafés de París entre artistas y escritores.'
  },
  {
    id: 'cavalier', nombre: 'Cavalier King Charles', grupo: 'compania', origen: 'Reino Unido', tamano: 'Pequeño',
    wiki: 'Cavalier King Charles Spaniel',
    descripcion: 'Spaniel pequeño de orejas largas con flecos, expresión dulce y carácter extraordinariamente afectuoso.',
    pista: 'Pequeño spaniel de orejas largas y sedosas que aparece en numerosos retratos clásicos de la corte inglesa.',
    curiosidad: 'Se lleva de maravilla con las visitas y es uno de los perros más sosegados y agradecidos en pisos tranquilos.'
  },
  {
    id: 'pomerania', nombre: 'Pomerania (Spitz enano)', grupo: 'compania', origen: 'Alemania / Polonia', tamano: 'Pequeño',
    wiki: 'Pomeranian dog',
    descripcion: 'Pequeña bola de pelo esponjoso con collarín abundante, carita de zorro y cola en penacho sobre el lomo.',
    pista: 'Pequeño spitz de carita afilada como un zorro y abundante melena esponjosa alrededor del cuello.',
    curiosidad: 'Desciende de perros de trineo del norte de Europa seleccionados progresivamente hasta su talla diminuta.'
  },

  /* ===================== GUARDA Y MONTAÑA ===================== */
  {
    id: 'san_bernardo', nombre: 'San Bernardo', grupo: 'guarda', origen: 'Suiza', tamano: 'Gigante',
    wiki: 'St. Bernard (dog breed)',
    descripcion: 'Imponente perro de montaña blanco y rojizo con máscara oscura, de paso tranquilo y fama legendaria en rescates.',
    pista: 'Gigante alpino famoso por rescatar viajeros perdidos en la nieve del paso del Gran San Bernardo.',
    curiosidad: 'El famoso barrilito al cuello en realidad nació de un cuadro del siglo XIX; los perros de rescate no lo llevaban.'
  },
  {
    id: 'dalmata', nombre: 'Dálmata', grupo: 'guarda', origen: 'Croacia', tamano: 'Grande',
    wiki: 'Dalmatian dog',
    descripcion: 'Atlético e inconfundible por su manto blanco cubierto de lunares redondos negros o marrón hígado.',
    pista: 'Famoso por su manto blanco moteado de lunares negros y por haber acompañado antaño a los carruajes de caballos.',
    curiosidad: 'Los cachorros de dálmata nacen completamente blancos y sus manchas aparecen a partir de las dos semanas de vida.'
  },
  {
    id: 'husky', nombre: 'Husky siberiano', grupo: 'guarda', origen: 'Siberia', tamano: 'Grande',
    wiki: 'Siberian Husky',
    descripcion: 'Perro nórdico de pelaje doble espeso, máscara facial llamativa y a menudo ojos azul hielo o uno de cada color.',
    pista: 'Perro de trineo de pelaje espeso que casi no ladra, sino que «habla» con aullidos melódicos.',
    curiosidad: 'Es habitual que tenga heterocromía: un ojo azul claro y el otro marrón.'
  },
  {
    id: 'rottweiler', nombre: 'Rottweiler', grupo: 'guarda', origen: 'Alemania', tamano: 'Grande',
    wiki: 'Rottweiler',
    descripcion: 'Fuerte y sereno, de pelo corto negro con marcas fuego bien definidas en mejillas, pecho y patas.',
    pista: 'Perro de guarda robusto de manto negro y fuego que antiguamente conducía ganado y tiraba de carros de mercado.',
    curiosidad: 'Toma su nombre de la ciudad alemana de Rottweil y, bien educado, es extraordinariamente tranquilo y equilibrado.'
  },
  {
    id: 'doberman', nombre: 'Dóberman', grupo: 'guarda', origen: 'Alemania', tamano: 'Grande',
    wiki: 'Dobermann',
    descripcion: 'Silueta estilizada, atlética y elegante, de pelo raso negro o marrón con marcas fuego y gran agilidad.',
    pista: 'Perro de guarda elegante y veloz de pelo corto negro y fuego, creado en Alemania a finales del siglo XIX.',
    curiosidad: 'Pese a su aspecto serio de guardián, dentro de casa suele ser muy apegado y busca siempre estar cerca de su dueño.'
  },
  {
    id: 'schnauzer', nombre: 'Schnauzer', grupo: 'guarda', origen: 'Alemania', tamano: 'Mediano',
    wiki: 'Standard Schnauzer',
    descripcion: 'Fácil de distinguir por sus cejas pobladas y su inconfundible barba áspera en el hocico, en color sal y pimienta o negro.',
    pista: 'Perro alerta y barbudo con cejas espesas y pelaje duro color «sal y pimienta» o negro.',
    curiosidad: 'La palabra alemana «Schnauze» significa hocico o bigote, en referencia directa a su barba característica.'
  },
  {
    id: 'cocker', nombre: 'Cocker Spaniel inglés', grupo: 'caza', origen: 'Reino Unido', tamano: 'Mediano',
    wiki: 'English Cocker Spaniel',
    descripcion: 'Alegre y compacto, de orejas largas y sedosas que casi rozan el suelo al olfatear y cola siempre en movimiento.',
    pista: 'Spaniel mediano de largas orejas colgantes y carácter entusiasta, criado para levantar becadas en la maleza.',
    curiosidad: 'El nombre «cocker» viene de «woodcock» (becada), el ave de bosque que levantaba con tanta habilidad.'
  },
  {
    id: 'ratonero', nombre: 'Ratonero valenciano (Gos Rater)', grupo: 'compania', origen: 'España (Valencia)', tamano: 'Pequeño',
    wiki: 'Ratonero Valenciano',
    descripcion: 'Pequeño, nervioso y valiente, de pelo cortísimo negro y fuego o blanco manchado y orejas triangulares erguidas.',
    pista: 'Raza autóctona valenciana de pequeño tamaño y orejas tiesas, compañera inseparable de huertas, masías y casas de campo.',
    curiosidad: 'En la huerta valenciana y alicantina se le conoce como «gos rater» y era famoso por mantener los graneros libres de roedores.'
  },
  {
    id: 'samoyedo', nombre: 'Samoyedo', grupo: 'guarda', origen: 'Siberia', tamano: 'Grande',
    wiki: 'Samoyed dog',
    descripcion: 'Majestuoso perro nórdico de pelaje blanco nieve abundante y una comisura de labios que parece una sonrisa permanente.',
    pista: 'Perro nórdico completamente blanco famoso por su «sonrisa» natural y su carácter afable y sociable.',
    curiosidad: 'Las comisuras ligeramente curvadas hacia arriba evitaban que babeara y se le formaran carámbanos en el hielo ártico.'
  },
  {
    id: 'shiba', nombre: 'Shiba Inu', grupo: 'compania', origen: 'Japón', tamano: 'Mediano',
    wiki: 'Shiba Inu',
    descripcion: 'Compacto y limpio como un gato, de pelaje rojizo con mejillas claras, orejas erguidas y cola enroscada.',
    pista: 'Perro japonés de aspecto parecido a un zorro menudo, muy independiente, pulcro y de cola enroscada sobre el lomo.',
    curiosidad: 'Es una de las razas más antiguas de Japón y destaca por su escrupulosa limpieza personal.'
  }
  /* Ampliar aquí hasta 100 razas siguiendo el mismo formato. */
];
