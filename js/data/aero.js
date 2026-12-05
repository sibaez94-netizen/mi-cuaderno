/* =====================================================================
   DATOS · AULA AERO (Aeronáutica: de 1975 a hoy)
   Puesta al día respetuosa y rigurosa del Grado en Ingeniería Aeroespacial,
   conectando lo que se estudiaba hacia 1975 con lo que se enseña hoy.
   6 asignaturas × 4 lecciones = 24 lecciones (ampliable).
   ===================================================================== */
window.ASIGNATURAS_AERO = {
  aerodinamica: { nombre: 'Aerodinámica y Vuelo',       corto: 'Aerodinámica', color: '#1a4a7a', desc: 'Winglets, simulación CFD, perfiles supercríticos y estabilidad activa.' },
  propulsion:   { nombre: 'Propulsión y Motores',       corto: 'Propulsión',   color: '#8c3b1e', desc: 'Turbofán de alto bypass, álabes monocristalinos, FADEC y combustibles SAF.' },
  estructuras:  { nombre: 'Estructuras y Materiales',   corto: 'Estructuras',  color: '#34586e', desc: 'Fibra de carbono, aluminio-litio, tolerancia al daño e impresión 3D.' },
  avionica:     { nombre: 'Aviónica y Control',         corto: 'Aviónica',     color: '#1e5c6b', desc: 'Fly-by-Wire, cabinas digitales, navegación por satélite y sistemas TCAS.' },
  espacio:      { nombre: 'Espacio y Satélites',        corto: 'Espacio',      color: '#2c3668', desc: 'Cohetes reutilizables, constelaciones bajas, propulsión iónica y Galileo.' },
  nuevos:       { nombre: 'Diseño Actual y Drones',     corto: 'Diseño y UAS', color: '#3d5a45', desc: 'Drones, eVTOL eléctricos, CAD 3D con elementos finitos y factores humanos.' }
};

window.LECCIONES_AERO = [
  /* ===================== 1. AERODINÁMICA Y VUELO ===================== */
  {
    id: 'aero_winglets', asignatura: 'aerodinamica',
    titulo: 'Puntas de ala y winglets',
    antes: 'En 1975 casi todos los reactores comerciales (727, DC-9, Caravelle) terminaban en punta de ala lisa. El torbellino marginal robaba energía durante todo el crucero.',
    ahora: 'Hoy casi toda la flota lleva aletas verticales o curvadas («winglets» o «sharklets») que debilitan el vórtice de punta y recortan la resistencia inducida.',
    explicacion: 'Al haber más presión bajo el ala que encima, el aire tiende a rodear la punta y formar un torbellino que frena al avión. Las aletas de punta alargan el efecto aerodinámico del ala sin tener que aumentar tanto su envergadura, ahorrando entre un 3 % y un 5 % de combustible en vuelos largos.',
    clave: 'Menos torbellino en la punta del ala significa menos resistencia inducida y menos consumo en crucero.',
    pregunta: '¿Qué efecto principal buscan los «winglets» que hoy llevan casi todos los aviones comerciales en las puntas de las alas?',
    opciones: [
      { t: 'Reducir la resistencia inducida debilitando el torbellino de punta', ok: true },
      { t: 'Aumentar el peso en las puntas para frenar el avión al aterrizar', ok: false },
      { t: 'Sustituir por completo a los alerones clásicos de alabeo', ok: false }
    ],
    dato: 'En el Airbus A350 y el Boeing 787 las puntas se curvan suavemente hacia arriba y el ala entera se flexiona en vuelo como el ala de un planeador.'
  },
  {
    id: 'aero_cfd', asignatura: 'aerodinamica',
    titulo: 'Del túnel de viento a la simulación CFD',
    antes: 'En los años 70 diseñar un ala exigía fabricar decenas de maquetas y pasar meses ensayando en el túnel de viento; calcular flujos tridimensionales a mano era inviable.',
    ahora: 'En el grado actual la Dinámica de Fluidos Computacional (CFD) permite resolver numéricamente las ecuaciones de Navier-Stokes en ordenador antes de construir nada.',
    explicacion: 'El ingeniero divide el aire alrededor del avión en millones de celdas diminutas (una malla) y el ordenador calcula presiones, velocidades y capas límite en cada punto. El túnel de viento no ha desaparecido, pero hoy se usa sobre todo para validar el diseño final y casos extremos.',
    clave: 'La simulación CFD no sustituye del todo al túnel de viento, pero permite probar cientos de formas en días antes de fabricar una sola maqueta.',
    pregunta: '¿Cómo se combinan hoy la simulación por ordenador (CFD) y el túnel de viento en el diseño aeronáutico?',
    opciones: [
      { t: 'La CFD filtra y afina cientos de diseños primero, y el túnel valida el resultado final', ok: true },
      { t: 'Los túneles de viento se han prohibido y solo se aceptan cálculos a mano', ok: false },
      { t: 'La CFD únicamente sirve para calcular el peso del equipaje en bodega', ok: false }
    ],
    dato: 'Las ecuaciones de Navier-Stokes ya se conocían en el siglo XIX, pero ha sido la potencia de cálculo moderna la que ha permitido resolverlas sobre un avión completo.'
  },
  {
    id: 'aero_supercritico', asignatura: 'aerodinamica',
    titulo: 'Perfiles supercríticos y vuelo transónico',
    antes: 'Los perfiles clásicos aceleraban demasiado el aire sobre el extradós y generaban ondas de choque bruscas cerca de Mach 0,78, disparando la resistencia.',
    ahora: 'Los perfiles supercríticos tienen la parte superior más aplanada y una curvatura marcada hacia abajo en el borde de salida para domar la onda de choque.',
    explicacion: 'Al aplanar la parte superior del ala, el flujo supersónico local es más débil y la onda de choque aparece más atrás y con menor pérdida de energía. Además, permite hacer alas algo más gruesas por dentro, donde caben más depósitos de combustible y una estructura más rígida y ligera.',
    clave: 'Un perfil supercrítico retrasa y suaviza la onda de choque, permitiendo volar cerca de Mach 0,85 con un consumo muy contenido.',
    pregunta: '¿Qué caracteriza la forma de un perfil aerodinámico supercrítico moderno?',
    opciones: [
      { t: 'Parte superior más aplanada para debilitar y retrasar la onda de choque', ok: true },
      { t: 'Borde de ataque totalmente cuadrado para frenar el flujo de aire', ok: false },
      { t: 'Un perfil completamente simétrico sin ninguna curvatura en el borde de salida', ok: false }
    ],
    dato: 'Richard Whitcomb desarrolló los perfiles supercríticos en la NASA a finales de los 60 y hoy son el estándar de prácticamente todos los reactores comerciales.'
  },
  {
    id: 'aero_estabilidad', asignatura: 'aerodinamica',
    titulo: 'Estabilidad estática relajada',
    antes: 'En 1975 un avión debía ser siempre muy estable por sí solo: el estabilizador horizontal empujaba fuerte hacia abajo, creando una fuerza extra que aumentaba el consumo.',
    ahora: 'Con ordenadores de vuelo rápidos se diseña con estabilidad relajada (o incluso inestabilidad en cazas), reduciendo el tamaño de la cola y la resistencia de equilibrado.',
    explicacion: 'Cuanto menos tiene que empujar la cola hacia abajo para equilibrar el morro, menos sustentación extra necesita el ala y menos combustible se quema. Los ordenadores corrigen desviaciones cien veces por segundo de forma imperceptible para el piloto y los pasajeros.',
    clave: 'Relajar la estabilidad natural y delegarla en el control activo reduce el tamaño de la cola, el peso y la resistencia en crucero.',
    pregunta: '¿Qué ventaja aerodinámica aporta diseñar un avión moderno con menor estabilidad estática natural (estabilidad relajada)?',
    opciones: [
      { t: 'Reduce la fuerza de equilibrado de la cola, el peso y el consumo en crucero', ok: true },
      { t: 'Permite volar sin necesidad de combustible durante el ascenso', ok: false },
      { t: 'Elimina la necesidad de tener timón de dirección en tierra', ok: false }
    ],
    dato: 'En aviones comerciales se mantiene un margen suave por seguridad, mientras que cazas como el Eurofighter son intencionadamente inestables para ganar agilidad.'
  },

  /* ===================== 2. PROPULSIÓN Y MOTORES ===================== */
  {
    id: 'prop_bypass', asignatura: 'propulsion',
    titulo: 'Turbofán de altísimo índice de derivación',
    antes: 'En 1975 muchos aviones aún usaban turborreactores puros o turbofanes de bajo bypass (1:1 a 5:1): ruidosos, con chorro muy rápido y alto consumo.',
    ahora: 'Los motores actuales (LEAP, Trent XWB, Geared Turbofan) mueven entre 10 y 12 veces más aire frío alrededor del núcleo que por dentro de la cámara de combustión.',
    explicacion: 'Por conservación de la cantidad de movimiento, acelerar una gran masa de aire despacio rinde mucha más propulsión por kilo de combustible que lanzar un chorro pequeño a enorme velocidad. Por eso las góndolas de los aviones modernos son tan anchas y silenciosas.',
    clave: 'Un mayor índice de derivación (bypass) dispara el rendimiento propulsivo y reduce drásticamente el ruido en los aeropuertos.',
    pregunta: '¿Por qué los motores modernos tienen ventiladores (fans) tan grandes y un índice de derivación superior a 10:1?',
    opciones: [
      { t: 'Porque acelerar mucha masa de aire a menor velocidad mejora el rendimiento y baja el ruido', ok: true },
      { t: 'Porque así el aire no pasa nunca por la turbina de alta presión', ok: false },
      { t: 'Solo por estética, para que las alas parezcan más estrechas', ok: false }
    ],
    dato: 'Los motores con caja reductora (Geared Turbofan) dejan girar el fan despacio y la turbina muy rápido, cada uno a su velocidad óptima.'
  },
  {
    id: 'prop_alabes', asignatura: 'propulsion',
    titulo: 'Álabes monocristalinos y refrigeración',
    antes: 'La temperatura a la entrada de la turbina limitaba el rendimiento termodinámico porque los álabes metálicos sufrían fluencia (deformación lenta en caliente) por los bordes de grano.',
    ahora: 'Los álabes de alta presión se funden como un solo cristal metálico de superaleación de níquel, con conductos internos y miles de microagujeros de aire frío.',
    explicacion: 'Al eliminar los bordes entre granos cristalinos, el álabe soporta esfuerzos centrífugos enormes a temperaturas de gases superiores a 1.600 °C —más calientes que el punto de fusión del propio metal— gracias a una película fina de aire que recubre su superficie y a un recubrimiento cerámico.',
    clave: 'Un álabe monocristalino con refrigeración por película permite temperaturas de combustión mucho mayores y, con ellas, mayor rendimiento térmico.',
    pregunta: '¿Cómo logra un álabe de turbina moderno trabajar rodeado de gases más calientes que el punto de fusión del metal?',
    opciones: [
      { t: 'Combinando estructura monocristalina, recubrimiento cerámico y refrigeración interna con película de aire', ok: true },
      { t: 'Fabricándolo en madera prensada que no conduce el calor', ok: false },
      { t: 'Apagando la cámara de combustión cada dos minutos para enfriarlo', ok: false }
    ],
    dato: 'Cada álabe de primera etapa de un gran motor comercial tiene el tamaño de la palma de una mano, pero extrae una potencia equivalente a la de varios coches deportivos.'
  },
  {
    id: 'prop_fadec', asignatura: 'propulsion',
    titulo: 'Control electrónico total del motor (FADEC)',
    antes: 'En los años 70 el piloto ajustaba el empuje vigilando temperaturas y revoluciones, con reguladores hidromecánicos llenos de levas, muelles y válvulas de combustible.',
    ahora: 'El sistema FADEC (Full Authority Digital Engine Control) mide presiones, temperaturas y altitud en tiempo real y dosifica el combustible con precisión digital.',
    explicacion: 'El piloto coloca la palanca en la posición deseada (despegue, ascenso, crucero) y el FADEC —siempre duplicado por seguridad— calcula el empuje exacto sin superar nunca los límites de temperatura o velocidad de giro, evitando entradas en pérdida del compresor.',
    clave: 'El FADEC sustituye la compleja regulación hidromecánica por control digital redundante que protege el motor y ahorra combustible.',
    pregunta: '¿Qué misión cumple el sistema FADEC en un motor aeronáutico actual?',
    opciones: [
      { t: 'Gestionar electrónicamente el combustible y el empuje manteniendo el motor dentro de sus límites seguros', ok: true },
      { t: 'Desplegar el tren de aterrizaje automáticamente al acercarse a la pista', ok: false },
      { t: 'Comunicar el equipaje facturado con la torre de control', ok: false }
    ],
    dato: 'El FADEC cuenta con su propio alternador acoplado al motor para seguir funcionando incluso si fallara el sistema eléctrico principal del avión.'
  },
  {
    id: 'prop_saf', asignatura: 'propulsion',
    titulo: 'Combustibles sostenibles (SAF) e hidrógeno',
    antes: 'En 1975 la única preocupación sobre el queroseno era su precio tras la crisis del petróleo de 1973; apenas se estudiaban alternativas descarbonizadas.',
    ahora: 'En el grado actual se estudian los combustibles sostenibles (SAF), la propulsión híbrido-eléctrica para corto alcance y los desafíos del hidrógeno líquido.',
    explicacion: 'Los combustibles SAF tienen la misma química que el queroseno Jet A-1 —pueden usarse en los motores actuales sin cambiarlos—, pero se producen a partir de residuos orgánicos o captura de CO₂. Las baterías siguen siendo demasiado pesadas para vuelos largos, pero ya se prueban en avionetas escuela y enlaces cortos.',
    clave: 'El SAF permite reducir emisiones sin rediseñar la flota actual; las baterías sirven para vuelos cortos y el hidrógeno exige nuevos depósitos criogénicos.',
    pregunta: '¿Cuál es la principal limitación actual de las baterías eléctricas para los aviones comerciales de largo alcance?',
    opciones: [
      { t: 'Su baja densidad energética: pesan demasiado en comparación con un kilo de queroseno', ok: true },
      { t: 'Que la electricidad no funciona por encima de 1.000 metros de altura', ok: false },
      { t: 'Que las hélices no pueden girar con motores eléctricos', ok: false }
    ],
    dato: 'Un kilogramo de queroseno almacena unas cuarenta veces más energía que un kilogramo de baterías de litio actuales.'
  },

  /* ===================== 3. ESTRUCTURAS Y MATERIALES ===================== */
  {
    id: 'est_carbono', asignatura: 'estructuras',
    titulo: 'Del aluminio remachado a la fibra de carbono',
    antes: 'En 1975 el fuselaje y las alas eran casi al 100 % aleaciones de aluminio (2024 y 7075) unidas con cientos de miles de remaches.',
    ahora: 'Aviones como el Boeing 787 y el Airbus A350 superan el 50 % de su peso estructural en materiales compuestos de fibra de carbono con matriz epoxi (CFRP).',
    explicacion: 'La fibra de carbono ofrece una altísima resistencia con mucho menos peso y prácticamente no sufre corrosión ni fatiga metálica clásica. Eso permite incluso presurizar la cabina a una altitud equivalente más cómoda y con mayor humedad sin corroer el fuselaje.',
    clave: 'Los composites de fibra de carbono aligeran la estructura, resisten la corrosión y permiten fabricar secciones enteras de fuselaje en una sola pieza.',
    pregunta: 'Además de reducir el peso, ¿qué gran ventaja aporta un fuselaje de fibra de carbono frente al aluminio tradicional?',
    opciones: [
      { t: 'Prácticamente no sufre corrosión ni fatiga metálica clásica, permitiendo incluso mayor humedad en cabina', ok: true },
      { t: 'Se repara simplemente soldándolo con estaño como una tubería', ok: false },
      { t: 'Hace que el avión no necesite alas para planear', ok: false }
    ],
    dato: 'Al ser un material anisótropo, el ingeniero orienta cada capa de fibras exactamente en la dirección donde trabajan las cargas principales.'
  },
  {
    id: 'est_aluli', asignatura: 'estructuras',
    titulo: 'Aleaciones aluminio-litio y titanio',
    antes: 'Se empleaban aleaciones de aluminio clásicas y aceros pesados en herrajes y trenes de aterrizaje.',
    ahora: 'Donde conviene el metal se usan aleaciones aluminio-litio (más ligeras y rígidas) y titanio en zonas calientes y uniones con fibra de carbono.',
    explicacion: 'El litio es el metal más ligero de la tabla periódica: añadir solo un 2 % al aluminio reduce la densidad y aumenta la rigidez. Por su parte, el titanio no provoca corrosión galvánica al tocar la fibra de carbono y aguanta muy bien las temperaturas alrededor de los motores.',
    clave: 'El avión moderno es multimaterial: fibra de carbono en grandes paneles, aluminio-litio donde hace falta tenacidad y titanio en herrajes y zonas calientes.',
    pregunta: '¿Por qué el titanio se emplea con frecuencia en las piezas de unión que están en contacto con fibra de carbono?',
    opciones: [
      { t: 'Por su alta resistencia, buena tolerancia al calor y porque evita la corrosión galvánica con el carbono', ok: true },
      { t: 'Porque es el metal más barato y blando de la industria', ok: false },
      { t: 'Porque se derrite a temperatura ambiente para facilitar el montaje', ok: false }
    ],
    dato: 'En los grandes reactores modernos, las vigas principales del tren de aterrizaje siguen combinando titanio y aceros especiales de altísima resistencia.'
  },
  {
    id: 'est_tolerancia', asignatura: 'estructuras',
    titulo: 'Tolerancia al daño e inspección no destructiva',
    antes: 'En los primeros reactores dominaba la filosofía «safe-life» (retirar piezas tras un número fijo de horas) y muchas inspecciones se hacían de forma visual o con líquidos penetrantes.',
    ahora: 'Hoy rige el diseño por tolerancia al daño: se asume que pueden existir microgrietas y se garantiza que crecen despacio y se detectan antes de comprometer la seguridad.',
    explicacion: 'Los técnicos usan ultrasonidos, corrientes inducidas, termografía y radiografía digital para mirar «por dentro» de los paneles de carbono y las cuadernas sin desmontar el avión. Las estructuras tienen caminos alternativos de carga para soportar un fallo local hasta la siguiente revisión.',
    clave: 'Tolerancia al daño significa diseñar con redundancia estructural e inspecciones periódicas capaces de detectar cualquier defecto mucho antes de que sea crítico.',
    pregunta: '¿En qué consiste el enfoque moderno de «diseño por tolerancia al daño»?',
    opciones: [
      { t: 'Garantizar que cualquier microgrieta crezca lentamente y sea detectada en inspección antes de ser peligrosa', ok: true },
      { t: 'Dejar de hacer inspecciones periódicas porque los materiales modernos nunca se estropean', ok: false },
      { t: 'Cambiar las alas enteras del avión cada seis meses por precaución', ok: false }
    ],
    dato: 'Las pruebas de fatiga en tierra simulan en pocos meses el equivalente a dos o tres vidas completas de despegues, presurizaciones y aterrizajes.'
  },
  {
    id: 'est_3d', asignatura: 'estructuras',
    titulo: 'Impresión 3D en metal y gemelo digital',
    antes: 'Una pieza metálica compleja se mecanizaba arrancando viruta de un gran bloque o uniendo veinte piezas pequeñas con tornillos y soldaduras.',
    ahora: 'La fabricación aditiva funde polvo metálico capa a capa con láser, creando piezas con canales internos imposibles antes, y cada avión tiene un «gemelo digital».',
    explicacion: 'Inyectores de combustible que antes reunían veinte piezas hoy se imprimen en una sola pieza más ligera y duradera. Además, los sensores a bordo envían datos de vibraciones y esfuerzos al modelo informático del avión (su gemelo digital) para anticipar el mantenimiento antes de que algo falle.',
    clave: 'La impresión 3D metálica reduce piezas y peso, y el gemelo digital permite pasar del mantenimiento reactivo al predictivo.',
    pregunta: '¿Qué ventaja clave aporta la fabricación aditiva (impresión 3D en metal) en piezas como los inyectores de un motor?',
    opciones: [
      { t: 'Unificar muchas piezas en una sola más ligera y con conductos internos complejos', ok: true },
      { t: 'Permitir que los pasajeros impriman asientos nuevos durante el vuelo', ok: false },
      { t: 'Hacer las piezas mucho más pesadas para mejorar el equilibrio', ok: false }
    ],
    dato: 'Los motores LEAP de nueva generación ya vuelan comercialmente con inyectores de combustible fabricados mediante impresión 3D metálica.'
  },

  /* ===================== 4. AVIÓNICA Y CONTROL ===================== */
  {
    id: 'avi_fbw', asignatura: 'avionica',
    titulo: 'Mando electrónico de vuelo (Fly-by-Wire)',
    antes: 'En 1975 la palanca del piloto movía cables de acero, poleas y varillas hasta los actuadores hidráulicos de alerones, timón y profundidades.',
    ahora: 'Con el Fly-by-Wire la orden del piloto se lee como señal eléctrica, pasa por ordenadores redundantes y llega por cableado a los actuadores de cada superficie.',
    explicacion: 'Además de ahorrar cientos de kilos de cables y mecanismos, el ordenador interpreta la maniobra deseada y añade protecciones de envolvente: impide superar el ángulo de entrada en pérdida o los límites estructurales de factor de carga, incluso ante una maniobra brusca de emergencia.',
    clave: 'El Fly-by-Wire aligera el avión, suaviza la respuesta en turbulencia y protege al aparato frente a maniobras fuera de sus límites.',
    pregunta: '¿Qué hace un sistema «Fly-by-Wire» entre la palanca del piloto y las superficies de control del ala y la cola?',
    opciones: [
      { t: 'Convierte la orden en señal digital procesada por ordenadores que aplican leyes de control y protecciones', ok: true },
      { t: 'Sustituye las alas por cables tensados por fuera del fuselaje', ok: false },
      { t: 'Impide que el piloto pueda girar el avión a izquierda o derecha', ok: false }
    ],
    dato: 'El Airbus A320 (1988) fue el primer avión comercial de gran serie en incorporar mando Fly-by-Wire digital completo con palanca lateral (sidestick).'
  },
  {
    id: 'avi_glass', asignatura: 'avionica',
    titulo: 'De los relojes analógicos al «Glass Cockpit»',
    antes: 'Las cabinas de los 70 tenían más de cien indicadores de aguja y requerían tres tripulantes: comandante, copiloto e ingeniero de vuelo vigilando sistemas.',
    ahora: 'Las cabinas digitales («Glass Cockpit») agrupan vuelo, navegación y motores en pantallas grandes y claras, reduciendo la carga de trabajo a dos pilotos.',
    explicacion: 'Hoy los sistemas solo resaltan en pantalla lo que requiere atención en cada fase del vuelo o cuando aparece una anomalía, mostrando incluso la lista de comprobación electrónica. Muchos aviones añaden un HUD transparente ante los ojos del piloto para aterrizar con niebla densa.',
    clave: 'Las pantallas integradas presentan la información justa en el momento oportuno, mejorando la conciencia situacional y reduciendo errores.',
    pregunta: '¿Por qué desapareció la figura del tercer tripulante (ingeniero de vuelo) en las cabinas modernas?',
    opciones: [
      { t: 'Porque la automatización y las pantallas digitales supervisan los sistemas y avisan solo ante anomalías', ok: true },
      { t: 'Porque los aviones modernos ya no tienen sistema eléctrico ni hidráulico', ok: false },
      { t: 'Porque las cabinas actuales son demasiado estrechas para dos pantallas', ok: false }
    ],
    dato: 'Los primeros indicadores electrónicos fueron tubos de rayos catódicos en los 80; hoy se usan pantallas planas de cristal líquido muy ligeras y legibles a pleno sol.'
  },
  {
    id: 'avi_gnss', asignatura: 'avionica',
    titulo: 'Navegación por satélite y rutas directas',
    antes: 'Los aviones volaban en zigzag saltando de un radiofaro terrestre (VOR o NDB) al siguiente, y sobre el océano dependían de inerciales que acumulaban deriva.',
    ahora: 'Con la navegación basada en prestaciones (PBN), constelaciones por satélite (GPS, Galileo) y vigilancia ADS-B, las aeronaves siguen rutas precisas y directas.',
    explicacion: 'Gracias al sistema ADS-B, cada avión transmite continuamente su posición exacta por satélite a controladores y a otros aviones, incluso sobre el mar donde no llega el radar terrestre. Eso permite descensos continuos suaves que ahorran queroseno y reducen el ruido sobre las ciudades.',
    clave: 'La navegación por satélite y el ADS-B permiten rutas más directas, aterrizajes de gran precisión y vigilancia continua incluso sobre los océanos.',
    pregunta: '¿Qué mejora principal ha traído la navegación por satélite (GNSS y PBN) frente a volar de radiofaro en radiofaro?',
    opciones: [
      { t: 'Rutas más directas, descensos continuos y precisión constante sin depender solo de estaciones en tierra', ok: true },
      { t: 'Que los aviones ya no necesitan alas presurizadas sobre el océano', ok: false },
      { t: 'Que los pilotos ya no se comunican nunca con el control aéreo', ok: false }
    ],
    dato: 'En Europa el sistema EGNOS corrige la señal de satélite para permitir aproximaciones de precisión en aeropuertos pequeños sin costosos equipos ILS en pista.'
  },
  {
    id: 'avi_tcas', asignatura: 'avionica',
    titulo: 'Redundancia y anticolisión (TCAS)',
    antes: 'Evitar colisiones en el aire dependía casi por completo de la separación del control aéreo y del principio visual «ver y ser visto».',
    ahora: 'El sistema TCAS interroga los transpondedores de aviones cercanos y, si hay riesgo de cruce, coordina automáticamente con el otro avión quién sube y quién baja.',
    explicacion: 'Además, los ordenadores críticos de vuelo siguen el principio de redundancia disímil: varios equipos independientes —a menudo con distinto procesador y distinto programa— votan el resultado. Si uno falla o discrepa, queda aislado al instante sin afectar al vuelo.',
    clave: 'La combinación de redundancia independiente y alertas coordinadas TCAS es una de las mayores conquistas de seguridad de la aviación moderna.',
    pregunta: '¿Qué hace el sistema TCAS si detecta dos aviones en trayectoria de conflicto en el aire?',
    opciones: [
      { t: 'Coordina ambos equipos y da instrucciones claras y opuestas (uno sube y el otro desciende)', ok: true },
      { t: 'Apaga los motores de ambos aviones hasta que pase el peligro', ok: false },
      { t: 'Solo avisa a los pasajeros por megafonía para que miren por la ventanilla', ok: false }
    ],
    dato: 'Por normativa internacional, ante un aviso de resolución del TCAS el piloto debe seguir siempre la orden del sistema, incluso si difiere de una instrucción previa por radio.'
  },

  /* ===================== 5. ESPACIO Y SATÉLITES ===================== */
  {
    id: 'esp_reutilizable', asignatura: 'espacio',
    titulo: 'Cohetes reutilizables que aterrizan solos',
    antes: 'En 1975 cada lanzamiento espacial era de usar y tirar: las primeras etapas caían al océano tras pocos minutos de vuelo, como tirar un avión nuevo tras cada viaje.',
    ahora: 'Hoy las primeras etapas reencienden sus motores, despliegan aletas de rejilla y aterrizan verticalmente en tierra o sobre plataformas en el mar para volver a volar.',
    explicacion: 'Esto ha sido posible combinando motores capaces de reencenderse varias veces y regular su empuje con algoritmos de guiado y control en tiempo real muy sofisticados. Al reutilizar la etapa principal decenas de veces, el coste de poner un kilo en órbita ha caído drásticamente.',
    clave: 'El guiado autónomo y el reencendido de motores han convertido el lanzamiento espacial en un transporte reutilizable y mucho más frecuente.',
    pregunta: '¿Qué gran cambio económico y técnico ha traído la reutilización de las primeras etapas de los cohetes?',
    opciones: [
      { t: 'Recuperar y volver a volar la parte más costosa del lanzador, abaratando enormemente el acceso al espacio', ok: true },
      { t: 'Eliminar por completo la gravedad terrestre alrededor del cohete', ok: false },
      { t: 'Permitir que los cohetes despeguen sin combustible ni oxidante', ok: false }
    ],
    dato: 'Las aletas de rejilla de titanio en la parte alta del cohete guían la etapa en su caída supersónica de regreso hacia la plataforma.'
  },
  {
    id: 'esp_cubesats', asignatura: 'espacio',
    titulo: 'Constelaciones en órbita baja y CubeSats',
    antes: 'Los satélites eran piezas únicas del tamaño de un autobús situadas a 36.000 km (órbita geoestacionaria), con años de fabricación y altísimo coste.',
    ahora: 'Hoy conviven con miles de pequeños satélites en órbita baja (400–1.200 km) y nanosatélites estandarizados llamados CubeSats, del tamaño de una caja de zapatos.',
    explicacion: 'Al estar mucho más cerca de la Tierra, las señales llegan con mínima latencia y las cámaras obtienen imágenes muy detalladas de cultivos, incendios, costas y tráfico marítimo. Incluso universidades españolas diseñan y lanzan hoy sus propios CubeSats en el grado.',
    clave: 'La miniaturización electrónica permite lanzar enjambres de satélites en órbita baja con menor latencia, menos coste y renovación constante.',
    pregunta: '¿Qué ventaja ofrece situar constelaciones de satélites en órbita baja frente a un satélite geoestacionario a 36.000 km?',
    opciones: [
      { t: 'Menor retardo en las comunicaciones y observaciones mucho más cercanas y detalladas de la Tierra', ok: true },
      { t: 'Que en órbita baja los satélites nunca giran alrededor de la Tierra', ok: false },
      { t: 'Que no necesitan paneles solares porque llega la corriente desde tierra', ok: false }
    ],
    dato: 'España participa activamente en programas europeos de satélites y cuenta con empresas que fabrican estructuras, paneles y sistemas de control espacial.'
  },
  {
    id: 'esp_ionica', asignatura: 'espacio',
    titulo: 'Propulsión eléctrica iónica en el espacio',
    antes: 'Prácticamente todas las maniobras orbitales se hacían quemando propelentes químicos: gran empuje en pocos segundos, pero enorme consumo de masa.',
    ahora: 'Muchos satélites y sondas usan propulsores iónicos o de efecto Hall que aceleran gas xenón o kriptón mediante campos eléctricos alimentados por paneles solares.',
    explicacion: 'El empuje de un motor iónico equivale al peso de una hoja de papel sobre la mano —jamás podría despegar desde la Tierra—, pero en el vacío espacial puede funcionar suavemente durante meses enteros con un consumo diez veces menor que un cohete químico.',
    clave: 'La propulsión eléctrica tiene un empuje diminuto pero un impulso específico altísimo: ahorra toneladas de combustible en misiones largas.',
    pregunta: '¿Por qué la propulsión eléctrica iónica resulta tan útil en satélites y sondas aunque tenga un empuje muy pequeño?',
    opciones: [
      { t: 'Porque en el vacío puede empujar de forma continua durante meses con un consumo mínimo de propelente', ok: true },
      { t: 'Porque sirve para despegar desde la pista de un aeropuerto convencional', ok: false },
      { t: 'Porque funciona quemando carbón mineral en el espacio', ok: false }
    ],
    dato: 'La sonda europea BepiColombo rumbo a Mercurio utiliza propulsión eléctrica solar para ajustar su órbita con una fracción del combustible clásico.'
  },
  {
    id: 'esp_galileo', asignatura: 'espacio',
    titulo: 'Galileo y Copernicus: Europa en el espacio',
    antes: 'En 1975 la carrera espacial estaba dominada casi exclusivamente por EE. UU. y la URSS; la Agencia Espacial Europea (ESA) acababa literalmente de nacer ese mismo año.',
    ahora: 'Hoy Europa opera Galileo (su propio sistema de navegación por satélite, más preciso que el GPS clásico) y Copernicus, la red de observación ambiental más avanzada del mundo.',
    explicacion: 'Los satélites Sentinel de Copernicus vigilan con radar e infrarrojos la humedad del suelo agrícola, la temperatura del Mediterráneo, los vertidos en el mar y los incendios forestales, con datos abiertos que usan agricultores, meteorólogos e ingenieros cada día.',
    clave: 'La ESA, fundada en 1975, lidera hoy programas civiles clave en navegación (Galileo) y observación gratuita de la Tierra (Copernicus).',
    pregunta: '¿Para qué sirve principalmente la constelación europea Copernicus (satélites Sentinel)?',
    opciones: [
      { t: 'Observar la Tierra y vigilar agricultura, mares, clima, incendios y emergencias con datos abiertos', ok: true },
      { t: 'Transportar turistas comerciales hasta la superficie de Marte', ok: false },
      { t: 'Sustituir los radares de velocidad de las carreteras urbanas', ok: false }
    ],
    dato: 'En 1975 nació la Agencia Espacial Europea (ESA), con España como uno de sus países fundadores.'
  },

  /* ===================== 6. DISEÑO ACTUAL Y DRONES ===================== */
  {
    id: 'nue_drones', asignatura: 'nuevos',
    titulo: 'Drones (UAS) e ingeniería no tripulada',
    antes: 'En los años 70 existían blancos aéreos radiocontrolados sencillos, pero no existía una disciplina de aeronaves autónomas civiles.',
    ahora: 'Las aeronaves no tripuladas (UAS) son una especialidad completa del grado: combinan aerodinámica ligera, sensores inerciales diminutos (MEMS), visión artificial y gestión de tráfico U-Space.',
    explicacion: 'Hoy los drones inspeccionan palas de aerogeneradores, cartografían fincas agrícolas para ahorrar agua de riego, vigilan montes contra incendios y ayudan en rescates. Su ingeniería exige gran eficiencia energética y enlaces de comunicaciones muy seguros.',
    clave: 'Los drones civiles combinan miniaturización de sensores, piloto automático autónomo y nuevas normas de integración en el espacio aéreo.',
    pregunta: '¿Qué papel desempeñan hoy las aeronaves no tripuladas (drones) en ingeniería civil y agricultura?',
    opciones: [
      { t: 'Inspeccionar infraestructuras, cartografiar cultivos con precisión y apoyar la vigilancia forestal y rescates', ok: true },
      { t: 'Sustituir a los aviones transatlánticos de trescientos pasajeros', ok: false },
      { t: 'Volar únicamente dentro de túneles subterráneos sin sensores', ok: false }
    ],
    dato: 'Los mismos giróscopos y acelerómetros microscópicos (MEMS) que estabilizan un teléfono móvil son los que permiten a un dron mantenerse quieto en el aire contra el viento.'
  },
  {
    id: 'nue_evtol', asignatura: 'nuevos',
    titulo: 'Aeronaves eléctricas verticales (eVTOL)',
    antes: 'Despegar en vertical exigía helicópteros complejos con caja de transmisión mecánica, rotor de cola y alto nivel de ruido y mantenimiento.',
    ahora: 'Hoy se desarrollan aeronaves eléctricas de despegue vertical (eVTOL) con propulsión distribuida: múltiples rotores pequeños que basculan para volar luego como avión.',
    explicacion: 'Al repartir el empuje en varios motores eléctricos independientes se gana redundancia y se reduce muchísimo el ruido respecto a un helicóptero convencional. El gran reto que se estudia en el grado es certificar su seguridad al mismo nivel estricto que la aviación comercial.',
    clave: 'La propulsión eléctrica distribuida permite aeronaves verticales más silenciosas y sencillas mecánicamente, hoy en fase de certificación.',
    pregunta: '¿Qué busca la propulsión eléctrica distribuida (varios rotores pequeños) en las nuevas aeronaves eVTOL?',
    opciones: [
      { t: 'Reducir el ruido, ganar redundancia ante el fallo de un motor y simplificar la transmisión mecánica', ok: true },
      { t: 'Alcanzar velocidades supersónicas por encima de Mach 2', ok: false },
      { t: 'Eliminar la necesidad de cualquier certificación de seguridad', ok: false }
    ],
    dato: 'La transición entre vuelo estacionario vertical y vuelo horizontal con alas es una de las maniobras aerodinámicas más estudiadas en las escuelas actuales.'
  },
  {
    id: 'nue_cad', asignatura: 'nuevos',
    titulo: 'Del tablero de dibujo al CAD 3D y elementos finitos',
    antes: 'En 1975 el proyecto se trazaba a mano en papel vegetal con paralex, rotring y regla de cálculo; si una tubería chocaba con una cuaderna se descubría al montar la maqueta.',
    ahora: 'Todo el avión se diseña en maqueta digital 3D paramétrica (CATIA, Siemens NX) y los esfuerzos se calculan por Método de los Elementos Finitos (FEM).',
    explicacion: 'Con el FEM se divide cada viga, nervio y revestimiento en miles de pequeños elementos para ver en colores exactamente dónde se concentran las tensiones y dónde sobra peso. El Airbus A380 y el Boeing 777 fueron hitos del diseño 100 % digital sin maqueta física previa.',
    clave: 'El CAD 3D evita interferencias entre miles de piezas y el cálculo por elementos finitos permite optimizar cada gramo de estructura.',
    pregunta: '¿Qué permite el Método de los Elementos Finitos (FEM) que hoy aprenden todos los estudiantes de ingeniería aeroespacial?',
    opciones: [
      { t: 'Calcular con precisión las tensiones y deformaciones de piezas complejas en ordenador antes de fabricarlas', ok: true },
      { t: 'Adivinar el tiempo meteorológico del mes siguiente en el aeropuerto', ok: false },
      { t: 'Evitar tener que estudiar física ni resistencia de materiales', ok: false }
    ],
    dato: 'Los ingenieros de los años 70 dominaban la regla de cálculo y el cálculo analítico, una base física que sigue siendo oro para detectar si un ordenador da un resultado absurdo.'
  },
  {
    id: 'nue_crm', asignatura: 'nuevos',
    titulo: 'Factores humanos y gestión en cabina (CRM)',
    antes: 'En 1975 la formación se centraba casi exclusivamente en la técnica pura y en una jerarquía muy rígida dentro de la cabina de mando.',
    ahora: 'La gestión de recursos de tripulación (CRM) y los factores humanos son materias esenciales: fomentan la comunicación clara, las listas cruzadas y la cultura justa.',
    explicacion: 'El análisis de accidentes de los años 70 demostró que muchas tragedias no ocurrían por fallo mecánico, sino por errores de comunicación o sobrecarga mental. Hoy se entrena a toda la tripulación para hablar abiertamente ante cualquier duda y reportar incidentes sin miedo, aprendiendo antes de que ocurra un fallo grave.',
    clave: 'La cultura de seguridad abierta y el trabajo en equipo en cabina han sido tan decisivos como la tecnología para hacer la aviación el transporte más seguro.',
    pregunta: '¿Qué objetivo persigue la disciplina de Factores Humanos y CRM (Crew Resource Management) en la aviación moderna?',
    opciones: [
      { t: 'Mejorar la comunicación, la toma de decisiones en equipo y la prevención de errores humanos en cabina', ok: true },
      { t: 'Sustituir las listas de comprobación por la improvisación individual', ok: false },
      { t: 'Aumentar el número de anuncios comerciales durante el embarque', ok: false }
    ],
    dato: 'La cultura de seguridad aérea con listas de verificación (checklists) ha tenido tanto éxito que hoy la aplican también quirófanos y hospitales de todo el mundo.'
  }
];
