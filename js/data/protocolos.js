/* =====================================================================
   OFICIO, CAMPO Y CASA · Banco de protocolos
   ---------------------------------------------------------------------
   Cada protocolo:
     id          identificador estable (se guarda en la telemetría)
     bloque      notaria | caza | poda | casa
     titulo      nombre del expediente o tarea
     intro       frase que se lee al empezar
     referencia  true = forma parte del banco fijo de rondas de referencia
                 (una por bloque; no cambiar su contenido una vez en uso,
                 o las tendencias dejarán de ser comparables)
     pasos[]     { id, t: texto, req: [ids previos obligatorios],
                   porque: explicación si se intenta antes de tiempo }
                 El orden del array es un orden válido.
                 Cualquier otro orden que respete "req" también vale.
     imprevisto  { tras: id del paso tras el que ocurre, texto,
                   opciones: [{ t, ok, porque }] }
     dato        refuerzo positivo al terminar (dato útil o refrán)

   Para ampliar: copiar un bloque, cambiar el id y revisar los "req".
   ===================================================================== */
window.PROTOCOLOS = [

/* ---------------------------- NOTARÍA ---------------------------- */
{
  id: 'herencia_testada', bloque: 'notaria', referencia: true,
  titulo: 'Herencia con testamento',
  intro: 'Fallece una clienta y deja testamento. Ordene la tramitación completa de la herencia.',
  pasos: [
    { id: 'defuncion', t: 'Obtener el certificado literal de defunción', req: [],
      porque: 'Todo empieza aquí: sin acreditar el fallecimiento no se puede pedir nada más.' },
    { id: 'cuv', t: 'Pedir el Certificado de Últimas Voluntades', req: ['defuncion'],
      porque: 'El Registro de Últimas Voluntades exige el certificado de defunción y no lo expide hasta pasados 15 días hábiles.' },
    { id: 'seguros', t: 'Pedir el certificado de seguros de cobertura de fallecimiento', req: ['defuncion'],
      porque: 'También se solicita con el certificado de defunción y pasados 15 días hábiles.' },
    { id: 'copia', t: 'Pedir copia autorizada del último testamento', req: ['cuv'],
      porque: 'Hasta tener el Certificado de Últimas Voluntades no sabemos cuál es el último testamento ni en qué notaría está.' },
    { id: 'inventario', t: 'Hacer inventario y valoración de bienes y deudas', req: ['copia', 'seguros'],
      porque: 'El inventario necesita saber quién hereda (testamento) y si hay seguros de vida, que también cuentan para el impuesto.' },
    { id: 'escritura', t: 'Firmar la escritura de aceptación y adjudicación de herencia', req: ['inventario'],
      porque: 'Para adjudicar hay que tener antes el inventario: no se reparte lo que no está valorado.' },
    { id: 'impuestos', t: 'Liquidar el Impuesto de Sucesiones y la plusvalía municipal', req: ['escritura'],
      porque: 'La liquidación se presenta con la escritura de adjudicación; el plazo es de 6 meses desde el fallecimiento.' },
    { id: 'registro', t: 'Inscribir los inmuebles en el Registro de la Propiedad', req: ['impuestos'],
      porque: 'El Registro no inscribe sin acreditar que se han presentado los impuestos.' }
  ],
  imprevisto: {
    tras: 'copia',
    texto: 'En el testamento aparece un heredero que vive en Argentina y no puede venir a firmar.',
    opciones: [
      { t: 'Que otorgue un poder en el consulado español para que alguien firme en su nombre', ok: true,
        porque: 'El poder consular permite que firme un apoderado sin que él viaje.' },
      { t: 'Dejar su parte fuera del inventario', ok: false },
      { t: 'Repartir la herencia entre los demás herederos', ok: false }
    ]
  },
  dato: 'El Registro General de Actos de Última Voluntad funciona en España desde 1885.'
},
{
  id: 'herencia_intestada', bloque: 'notaria', referencia: false,
  titulo: 'Herencia sin testamento',
  intro: 'Fallece un cliente sin haber hecho testamento. Ordene la tramitación.',
  pasos: [
    { id: 'defuncion', t: 'Obtener el certificado literal de defunción', req: [],
      porque: 'Sin acreditar el fallecimiento no puede empezar el expediente.' },
    { id: 'cuv', t: 'Pedir el Certificado de Últimas Voluntades', req: ['defuncion'],
      porque: 'Hace falta el certificado de defunción y esperar 15 días hábiles.' },
    { id: 'seguros', t: 'Pedir el certificado de seguros de cobertura de fallecimiento', req: ['defuncion'],
      porque: 'Se solicita con el certificado de defunción.' },
    { id: 'acta', t: 'Tramitar ante notario el acta de declaración de herederos', req: ['cuv'],
      porque: 'Antes hay que demostrar con el Certificado de Últimas Voluntades que no hay testamento.' },
    { id: 'inventario', t: 'Hacer inventario y valoración de bienes y deudas', req: ['acta', 'seguros'],
      porque: 'Sin la declaración de herederos no sabemos entre quién se reparte.' },
    { id: 'escritura', t: 'Firmar la escritura de aceptación y partición', req: ['inventario'],
      porque: 'La partición se hace sobre el inventario valorado.' },
    { id: 'impuestos', t: 'Liquidar el Impuesto de Sucesiones y la plusvalía municipal', req: ['escritura'],
      porque: 'Se liquida sobre lo adjudicado en la escritura.' },
    { id: 'registro', t: 'Inscribir los inmuebles en el Registro de la Propiedad', req: ['impuestos'],
      porque: 'El Registro pide acreditar el pago o presentación de los impuestos.' }
  ],
  imprevisto: {
    tras: 'inventario',
    texto: 'En el inventario aparecen más deudas que bienes.',
    opciones: [
      { t: 'Aceptar a beneficio de inventario', ok: true,
        porque: 'Así los herederos solo responden de las deudas con lo que heredan, no con su propio patrimonio.' },
      { t: 'Aceptar pura y simplemente y pagar las deudas', ok: false },
      { t: 'Firmar sin incluir esas deudas', ok: false }
    ]
  },
  dato: 'Desde 2015 el notario puede declarar herederos también a hermanos y sobrinos; antes hacía falta el juzgado.'
},
{
  id: 'compraventa_hipoteca', bloque: 'notaria', referencia: false,
  titulo: 'Compraventa con hipoteca pendiente',
  intro: 'Un vendedor quiere vender su piso, que todavía tiene hipoteca. Ordene la operación.',
  pasos: [
    { id: 'nota', t: 'Pedir nota simple actualizada al Registro de la Propiedad', req: [],
      porque: 'Lo primero es saber quién es el titular y qué cargas tiene la finca.' },
    { id: 'deuda', t: 'Pedir al banco el certificado de deuda pendiente', req: [],
      porque: 'Hay que saber cuánto falta por pagar de la hipoteca.' },
    { id: 'arras', t: 'Firmar el contrato de arras con la señal', req: ['nota'],
      porque: 'Antes de comprometer dinero hay que ver en la nota simple el titular y las cargas.' },
    { id: 'docs', t: 'Reunir recibo del IBI, certificado de la comunidad y certificado energético', req: [],
      porque: 'Son documentos que se piden para la firma.' },
    { id: 'escritura', t: 'Firmar la escritura: se paga el precio y con parte se salda la hipoteca', req: ['arras', 'deuda', 'docs'],
      porque: 'Para firmar hacen falta el acuerdo de arras, la deuda exacta y la documentación completa.' },
    { id: 'cancelacion', t: 'Otorgar con el banco la escritura de cancelación de hipoteca', req: ['escritura'],
      porque: 'El banco solo cancela cuando la deuda está pagada, y se paga en la firma de la compraventa.' },
    { id: 'impuestos', t: 'Liquidar el ITP (comprador) y la plusvalía municipal (vendedor)', req: ['escritura'],
      porque: 'Los impuestos se liquidan sobre la compraventa ya firmada.' },
    { id: 'registro', t: 'Inscribir la compraventa y la cancelación en el Registro', req: ['cancelacion', 'impuestos'],
      porque: 'Para inscribir libre de cargas hace falta la cancelación y acreditar los impuestos.' }
  ],
  imprevisto: {
    tras: 'nota',
    texto: 'En la nota simple aparece una carga antigua: un embargo de hace años que ya se pagó.',
    opciones: [
      { t: 'Pedir el justificante de pago y cancelar el embargo en el Registro antes de firmar', ok: true,
        porque: 'Si no se cancela, la carga sigue constando y el comprador la heredaría en el Registro.' },
      { t: 'Firmar igual: si está pagado, no importa', ok: false },
      { t: 'Bajar el precio y que el comprador lo resuelva', ok: false }
    ]
  },
  dato: 'Con arras penitenciales se puede desistir: quien las dio las pierde y quien las recibió las devuelve dobladas.'
},
{
  id: 'obra_nueva_dh', bloque: 'notaria', referencia: false,
  titulo: 'Obra nueva y división horizontal',
  intro: 'Un promotor termina un edificio de viviendas. Ordene los pasos hasta poder vender cada piso.',
  pasos: [
    { id: 'licencia', t: 'Obtener la licencia de obras del ayuntamiento', req: [],
      porque: 'Sin licencia no se puede construir.' },
    { id: 'construir', t: 'Construir el edificio según el proyecto', req: ['licencia'],
      porque: 'La obra empieza cuando hay licencia.' },
    { id: 'cfo', t: 'Obtener el certificado final de obra del arquitecto', req: ['construir'],
      porque: 'El arquitecto certifica la obra cuando está terminada.' },
    { id: 'obranueva', t: 'Firmar la escritura de declaración de obra nueva terminada', req: ['cfo'],
      porque: 'El notario necesita el certificado final de obra para declararla terminada.' },
    { id: 'dh', t: 'Constituir la división horizontal: cuotas de participación y estatutos', req: ['obranueva'],
      porque: 'Solo se divide en pisos un edificio que ya consta declarado.' },
    { id: 'ajd', t: 'Liquidar el impuesto de Actos Jurídicos Documentados', req: ['dh'],
      porque: 'El impuesto se liquida sobre las escrituras ya firmadas.' },
    { id: 'registro', t: 'Inscribir obra nueva y división horizontal en el Registro', req: ['ajd'],
      porque: 'El Registro pide acreditar el impuesto antes de inscribir.' },
    { id: 'catastro', t: 'Comunicar la nueva construcción al Catastro', req: ['obranueva'],
      porque: 'Al Catastro se comunica una construcción ya declarada.' }
  ],
  imprevisto: {
    tras: 'cfo',
    texto: 'Para dar de alta la luz y el agua, la compañía pide la licencia de primera ocupación.',
    opciones: [
      { t: 'Solicitar al ayuntamiento la licencia de primera ocupación con el certificado final', ok: true,
        porque: 'La primera ocupación acredita que el edificio se puede habitar.' },
      { t: 'Contratar los suministros a nombre del constructor', ok: false },
      { t: 'Dejarlo para cuando se vendan los pisos', ok: false }
    ]
  },
  dato: 'La Ley de Propiedad Horizontal es de 1960 y sigue siendo la base de las comunidades de vecinos.'
},

/* ----------------------------- CAZA ----------------------------- */
{
  id: 'jornada_salto', bloque: 'caza', referencia: true,
  titulo: 'Jornada de perdiz al salto',
  intro: 'Sale una mañana de perdiz al salto con dos compañeros. Ordene la jornada.',
  pasos: [
    { id: 'veda', t: 'Comprobar fechas hábiles, cupo y permiso del coto', req: [],
      porque: 'Antes de salir hay que saber si se puede cazar ese día y cuántas piezas.' },
    { id: 'papeles', t: 'Revisar licencia de armas, licencia de caza, seguro y guía', req: [],
      porque: 'La documentación se revisa en casa, no en el campo.' },
    { id: 'transporte', t: 'Llevar la escopeta enfundada y descargada hasta el cazadero', req: ['veda', 'papeles'],
      porque: 'No se sale de casa con el arma sin haber comprobado permisos y documentación.' },
    { id: 'viento', t: 'Leer el viento y el terreno y entrar con el aire de cara', req: ['transporte'],
      porque: 'Primero hay que llegar al cazadero.' },
    { id: 'cargar', t: 'Cargar solo al empezar la mano, ya en línea con los compañeros', req: ['viento'],
      porque: 'Se carga cuando la línea está formada y se empieza a cazar, nunca antes.' },
    { id: 'avanzar', t: 'Avanzar en línea, con los compañeros siempre a la vista', req: ['cargar'],
      porque: 'Se avanza cazando una vez cargado y en línea.' },
    { id: 'cobrar', t: 'Marcar dónde cae la perdiz y cobrarla con el perro', req: ['avanzar'],
      porque: 'Se cobra después del lance.' },
    { id: 'descargar', t: 'Descargar antes de cruzar lindes, saltar acequias o subir al coche', req: ['cobrar'],
      porque: 'Se descarga al terminar la mano o ante cualquier obstáculo.' }
  ],
  imprevisto: {
    tras: 'viento',
    texto: 'Un compañero se adelanta y rompe la línea.',
    opciones: [
      { t: 'Avisarle y no tirar hasta que vuelva a la línea', ok: true,
        porque: 'Fuera de línea, cualquier tiro de lado puede alcanzarle.' },
      { t: 'Seguir tirando hacia los lados', ok: false },
      { t: 'Adelantarse también para no quedarse atrás', ok: false }
    ]
  },
  dato: 'La perdiz roja es autóctona de la península ibérica, Francia y el norte de Italia.'
},
{
  id: 'puesto_ojeo', bloque: 'caza', referencia: false,
  titulo: 'Puesto en un ojeo de perdiz',
  intro: 'Le ha tocado puesto en un ojeo. Ordene lo que hace desde el sorteo hasta el final.',
  pasos: [
    { id: 'sorteo', t: 'Recibir el número de puesto en el sorteo', req: [],
      porque: 'Sin sorteo no se sabe qué puesto ocupar.' },
    { id: 'ocupar', t: 'Ocupar el puesto y localizar a los vecinos de cada lado', req: ['sorteo'],
      porque: 'Primero hay que saber cuál es su puesto.' },
    { id: 'angulos', t: 'Marcar los ángulos de seguridad con los piquetes', req: ['ocupar'],
      porque: 'Los ángulos se marcan desde el puesto, sabiendo dónde están los vecinos.' },
    { id: 'cargar', t: 'Cargar solo al oír la señal de inicio del ojeo', req: ['angulos'],
      porque: 'No se carga hasta tener claros los ángulos y oír la señal.' },
    { id: 'tirar', t: 'Tirar siempre dentro del ángulo, nunca hacia la línea de puestos', req: ['cargar'],
      porque: 'Solo se tira con el ojeo en marcha.' },
    { id: 'ojeadores', t: 'Dejar de tirar hacia delante cuando avisan que llegan los ojeadores', req: ['tirar'],
      porque: 'Ese aviso llega al final del ojeo.' },
    { id: 'descargar', t: 'Descargar al oír la señal de fin', req: ['ojeadores'],
      porque: 'Se descarga al terminar el ojeo.' },
    { id: 'cobrar', t: 'Cobrar y recoger las perdices abatidas', req: ['descargar'],
      porque: 'Nadie sale del puesto a cobrar con el ojeo en marcha ni con el arma cargada.' }
  ],
  imprevisto: {
    tras: 'cargar',
    texto: 'Se levanta una perdiz baja que vuela directa hacia el puesto vecino.',
    opciones: [
      { t: 'Dejarla pasar: está fuera del ángulo seguro', ok: true,
        porque: 'Ninguna perdiz vale un tiro hacia otro puesto.' },
      { t: 'Tirar rápido antes de que llegue al vecino', ok: false },
      { t: 'Seguirla con la escopeta aunque apunte hacia el vecino', ok: false }
    ]
  },
  dato: 'En el ojeo los cazadores esperan quietos y son los ojeadores quienes empujan las perdices hacia la línea.'
},
{
  id: 'perdiz_reclamo', bloque: 'caza', referencia: false,
  titulo: 'Caza de la perdiz con reclamo',
  intro: 'Va a cazar con reclamo, donde la ley lo permite. Ordene la jornada.',
  pasos: [
    { id: 'legal', t: 'Comprobar que su comunidad autoriza el reclamo y las fechas', req: [],
      porque: 'Solo algunas comunidades lo permiten y en fechas concretas.' },
    { id: 'puesto', t: 'Elegir un puesto en terreno de perdiz', req: ['legal'],
      porque: 'Primero hay que saber si se puede cazar.' },
    { id: 'tollo', t: 'Montar el tollo antes de que amanezca', req: ['puesto'],
      porque: 'El escondite se monta en el puesto elegido.' },
    { id: 'jaula', t: 'Colocar la jaula del reclamo visible desde el campo', req: ['tollo'],
      porque: 'El pájaro se coloca con el tollo ya montado, para no espantar luego.' },
    { id: 'esperar', t: 'Esperar en silencio a que el pájaro cante y responda el campo', req: ['jaula'],
      porque: 'Sin el reclamo colocado no hay canto.' },
    { id: 'tirar', t: 'Tirar solo cuando la perdiz entre en la plaza, sin riesgo para el reclamo', req: ['esperar'],
      porque: 'Se tira cuando la perdiz ha acudido al canto.' },
    { id: 'retirar', t: 'Tapar la jaula y retirar el reclamo', req: ['tirar'],
      porque: 'Se retira al terminar el puesto.' },
    { id: 'cuidar', t: 'Dar al pájaro agua, comida y descanso en casa', req: ['retirar'],
      porque: 'El cuidado viene al volver.' }
  ],
  imprevisto: {
    tras: 'jaula',
    texto: 'Se levanta un viento fuerte y frío.',
    opciones: [
      { t: 'Tapar la jaula y retirar el reclamo', ok: true,
        porque: 'Con viento el pájaro sufre y el campo no responde.' },
      { t: 'Dejarlo más tiempo a ver si canta', ok: false },
      { t: 'Cambiar de puesto con la jaula destapada', ok: false }
    ]
  },
  dato: 'El refrán «La perdiz, por el pico se pierde» viene de esta caza: el canto delata al pájaro.'
},
{
  id: 'tras_jornada', bloque: 'caza', referencia: false,
  titulo: 'Al volver de cazar',
  intro: 'Vuelve a casa después de la jornada. Ordene lo que hay que hacer.',
  pasos: [
    { id: 'descargar', t: 'Comprobar que el arma está descargada y enfundarla', req: [],
      porque: 'Es lo primero, siempre.' },
    { id: 'perro', t: 'Revisar al perro: espigas, heridas, agua', req: [],
      porque: 'El perro se revisa al llegar.' },
    { id: 'airear', t: 'Colgar las perdices al aire, sin amontonarlas', req: [],
      porque: 'Las piezas se airean al llegar.' },
    { id: 'limpiar', t: 'Limpiar cañón y recámara de la escopeta', req: ['descargar'],
      porque: 'Nunca se limpia un arma sin comprobar que está descargada.' },
    { id: 'aceitar', t: 'Aceitar ligeramente y guardar en el armero bajo llave', req: ['limpiar'],
      porque: 'Se aceita y guarda ya limpia.' },
    { id: 'municion', t: 'Guardar la munición aparte del arma', req: ['descargar'],
      porque: 'Los cartuchos salen del arma al descargarla.' },
    { id: 'desplumar', t: 'Desplumar y limpiar las perdices', req: ['airear'],
      porque: 'Primero se airean y enfrían.' }
  ],
  imprevisto: {
    tras: 'limpiar',
    texto: 'Al limpiarla ve una pequeña abolladura dentro del cañón.',
    opciones: [
      { t: 'No volver a usarla y llevarla al armero para que la revise', ok: true,
        porque: 'Una abolladura puede hacer que el cañón reviente al disparar.' },
      { t: 'Probarla en el campo para ver si va bien', ok: false },
      { t: 'Pulirla con una lija fina', ok: false }
    ]
  },
  dato: 'El arma se guarda descargada y la munición en un lugar separado: así lo exige el Reglamento de Armas.'
},

/* --------------------------- PODA Y HUERTO --------------------------- */
{
  id: 'poda_frutal', bloque: 'poda', referencia: true,
  titulo: 'Poda de invierno de un frutal',
  intro: 'Toca podar un melocotonero en invierno. Ordene el trabajo.',
  pasos: [
    { id: 'dia', t: 'Esperar a la parada invernal, en un día seco y sin heladas', req: [],
      porque: 'Con helada o lluvia los cortes cicatrizan mal.' },
    { id: 'desinfectar', t: 'Desinfectar tijeras y serrucho', req: [],
      porque: 'Se desinfecta antes de cortar para no pasar enfermedades.' },
    { id: 'muertas', t: 'Quitar primero ramas secas, enfermas o rotas', req: ['dia', 'desinfectar'],
      porque: 'No se corta nada sin herramienta desinfectada y en el día adecuado.' },
    { id: 'chupones', t: 'Quitar chupones y ramas que se cruzan hacia el centro', req: ['muertas'],
      porque: 'Antes se limpia lo seco y enfermo: así se ve bien qué queda.' },
    { id: 'yemas', t: 'Elegir yemas que miren hacia fuera', req: ['chupones'],
      porque: 'Las yemas se eligen sobre las ramas que se van a quedar.' },
    { id: 'bisel', t: 'Cortar en bisel, unos 5 mm por encima de la yema', req: ['yemas'],
      porque: 'Antes de cortar hay que haber elegido la yema.' },
    { id: 'sellar', t: 'Sellar los cortes gruesos con pasta cicatrizante', req: ['bisel'],
      porque: 'Se sella lo que ya está cortado.' },
    { id: 'restos', t: 'Retirar los restos de poda enfermos', req: ['sellar'],
      porque: 'Se recoge al terminar.' }
  ],
  imprevisto: {
    tras: 'bisel',
    texto: 'Empieza a llover antes de sellar los cortes gruesos.',
    opciones: [
      { t: 'Parar y sellar en cuanto la madera esté seca', ok: true,
        porque: 'La pasta no agarra sobre madera mojada.' },
      { t: 'Sellar ya, con la madera mojada', ok: false },
      { t: 'Dejar los cortes sin sellar todo el invierno', ok: false }
    ]
  },
  dato: 'El corte en bisel hace que el agua escurra y no se quede sobre la herida.'
},
{
  id: 'plantar_tomates', bloque: 'poda', referencia: false,
  titulo: 'Plantar tomateras',
  intro: 'Llega la primavera y toca plantar tomateras en el huerto. Ordene el trabajo.',
  pasos: [
    { id: 'tierra', t: 'Cavar y abonar la tierra con estiércol bien hecho', req: [],
      porque: 'La tierra se prepara antes de plantar.' },
    { id: 'heladas', t: 'Esperar a que pase el riesgo de heladas', req: [],
      porque: 'La tomatera muere con la helada.' },
    { id: 'endurecer', t: 'Sacar los plantones al exterior unos días para endurecerlos', req: [],
      porque: 'Así se acostumbran al sol y al aire.' },
    { id: 'hoyo', t: 'Hacer el hoyo y regarlo', req: ['tierra'],
      porque: 'El hoyo se hace en tierra ya preparada.' },
    { id: 'plantar', t: 'Plantar enterrando parte del tallo', req: ['hoyo', 'heladas', 'endurecer'],
      porque: 'Se planta con el hoyo hecho, sin heladas y con el plantón endurecido.' },
    { id: 'tutor', t: 'Poner la caña o tutor', req: ['plantar'],
      porque: 'El tutor se pone junto a la planta ya plantada.' },
    { id: 'regar', t: 'Regar al pie sin mojar las hojas', req: ['plantar'],
      porque: 'Se riega la planta ya puesta.' },
    { id: 'acolchar', t: 'Acolchar con paja para guardar la humedad', req: ['regar'],
      porque: 'Se acolcha sobre tierra ya regada.' }
  ],
  imprevisto: {
    tras: 'plantar',
    texto: 'Anuncian helada para esta noche.',
    opciones: [
      { t: 'Cubrir las tomateras con manta térmica o botellas cortadas', ok: true,
        porque: 'Una cubierta ligera guarda el calor de la tierra durante la noche.' },
      { t: 'Arrancarlas y volver a plantarlas mañana', ok: false },
      { t: 'Abonar fuerte para que resistan', ok: false }
    ]
  },
  dato: 'Al enterrar parte del tallo, la tomatera echa raíces nuevas a lo largo de él y gana fuerza.'
},
{
  id: 'esquejes', bloque: 'poda', referencia: false,
  titulo: 'Esquejes de romero',
  intro: 'Quiere sacar plantas nuevas de un romero. Ordene el trabajo.',
  pasos: [
    { id: 'desinfectar', t: 'Desinfectar la tijera', req: [],
      porque: 'Se desinfecta antes de cortar.' },
    { id: 'cortar', t: 'Cortar un esqueje de unos 10 cm de una rama sana sin flor', req: ['desinfectar'],
      porque: 'Primero la tijera limpia.' },
    { id: 'hojas', t: 'Quitar las hojas de la parte de abajo', req: ['cortar'],
      porque: 'Se limpia el esqueje ya cortado.' },
    { id: 'sustrato', t: 'Preparar una maceta con sustrato ligero y arena', req: [],
      porque: 'La maceta se prepara aparte.' },
    { id: 'plantar', t: 'Clavar el esqueje en el sustrato', req: ['hojas', 'sustrato'],
      porque: 'Se planta con el esqueje limpio y la maceta preparada.' },
    { id: 'regar', t: 'Regar poco y dejar en sombra luminosa', req: ['plantar'],
      porque: 'Se riega una vez plantado.' },
    { id: 'trasplantar', t: 'Trasplantar cuando haya echado raíces', req: ['regar'],
      porque: 'Hay que esperar a que enraíce.' }
  ],
  imprevisto: {
    tras: 'regar',
    texto: 'Las hojas del esqueje se ponen amarillas y el tallo blando.',
    opciones: [
      { t: 'Regar menos: es exceso de agua', ok: true,
        porque: 'El romero no soporta el encharcamiento y el tallo se pudre.' },
      { t: 'Regar más', ok: false },
      { t: 'Ponerlo a pleno sol de mediodía', ok: false }
    ]
  },
  dato: 'El romero aguanta la sequía mucho mejor que el exceso de agua.'
},
{
  id: 'pulgon', bloque: 'poda', referencia: false,
  titulo: 'Tratar el pulgón con jabón potásico',
  intro: 'Los rosales tienen pulgón. Ordene el tratamiento.',
  pasos: [
    { id: 'identificar', t: 'Revisar el envés de las hojas y los brotes para confirmar la plaga', req: [],
      porque: 'Antes de tratar hay que saber qué plaga es.' },
    { id: 'preparar', t: 'Preparar la dilución de jabón potásico en agua', req: ['identificar'],
      porque: 'Se prepara el producto cuando se sabe qué hay que tratar.' },
    { id: 'hora', t: 'Esperar al atardecer, sin viento ni sol fuerte', req: [],
      porque: 'Con sol fuerte el jabón quema las hojas.' },
    { id: 'probar', t: 'Probar en unas pocas hojas', req: ['preparar'],
      porque: 'Se prueba con la mezcla ya hecha.' },
    { id: 'pulverizar', t: 'Pulverizar bien el envés y los brotes', req: ['probar', 'hora'],
      porque: 'Se pulveriza tras la prueba y a la hora adecuada.' },
    { id: 'repetir', t: 'Repetir a los 5–7 días', req: ['pulverizar'],
      porque: 'La segunda pasada va después de la primera.' }
  ],
  imprevisto: {
    tras: 'preparar',
    texto: 'Es mediodía y hace un sol de justicia.',
    opciones: [
      { t: 'Esperar al atardecer para pulverizar', ok: true,
        porque: 'Con sol, las gotas hacen de lupa y queman las hojas.' },
      { t: 'Pulverizar ya, con más concentración', ok: false },
      { t: 'Pulverizar solo las flores', ok: false }
    ]
  },
  dato: 'Las mariquitas son las mejores aliadas contra el pulgón: cada una se come decenas al día.'
},

/* ------------------------- CASA Y PISCINA ------------------------- */
{
  id: 'lona_invierno', bloque: 'casa', referencia: true,
  titulo: 'Poner la lona de invierno de la piscina',
  intro: 'Acaba el verano y toca invernar la piscina. Ordene el trabajo.',
  pasos: [
    { id: 'limpiar', t: 'Limpiar fondo, paredes y línea de flotación', req: [],
      porque: 'La piscina tiene que estar limpia antes de tratar el agua.' },
    { id: 'filtro', t: 'Hacer un lavado del filtro', req: ['limpiar'],
      porque: 'El filtro se lava después de recoger la suciedad.' },
    { id: 'ph', t: 'Ajustar el pH entre 7,2 y 7,6', req: ['limpiar'],
      porque: 'El pH se ajusta con el agua ya limpia.' },
    { id: 'invernador', t: 'Añadir el invernador con la depuradora en marcha', req: ['ph', 'filtro'],
      porque: 'El invernador funciona con el pH correcto y necesita la depuradora para repartirse.' },
    { id: 'nivel', t: 'Bajar el nivel del agua por debajo de los skimmers', req: ['invernador'],
      porque: 'Si se baja antes, la depuradora no puede repartir el invernador.' },
    { id: 'accesorios', t: 'Quitar escaleras y accesorios', req: [],
      porque: 'Hay que despejar antes de extender la lona.' },
    { id: 'extender', t: 'Extender la lona sin que roce con bordes cortantes', req: ['nivel', 'accesorios'],
      porque: 'La lona va encima cuando el agua está tratada, bajada y sin accesorios.' },
    { id: 'tensar', t: 'Tensar los anclajes en orden cruzado, de un lado al opuesto', req: ['extender'],
      porque: 'Primero hay que presentar la lona; después se tensa.' }
  ],
  imprevisto: {
    tras: 'ph',
    texto: 'La depuradora hace un ruido raro y deja de mover agua.',
    opciones: [
      { t: 'Apagarla y revisar el prefiltro de la bomba antes de seguir', ok: true,
        porque: 'Un prefiltro atascado deja la bomba en seco y la estropea.' },
      { t: 'Echar el invernador igualmente sin depuradora', ok: false },
      { t: 'Bajar ya el agua para acabar antes', ok: false }
    ]
  },
  dato: 'El invernador frena algas y cal durante meses: por eso no hace falta vaciar la piscina.'
},
{
  id: 'cambiar_enchufe', bloque: 'casa', referencia: false,
  titulo: 'Cambiar un enchufe roto',
  intro: 'Un enchufe del salón está partido. Ordene el cambio.',
  pasos: [
    { id: 'cortar', t: 'Bajar el automático del circuito en el cuadro', req: [],
      porque: 'Lo primero es cortar la corriente.' },
    { id: 'comprobar', t: 'Comprobar con el buscapolos que no hay tensión', req: ['cortar'],
      porque: 'Se comprueba después de cortar, para estar seguros.' },
    { id: 'desmontar', t: 'Quitar el embellecedor y sacar el mecanismo', req: ['comprobar'],
      porque: 'No se toca nada sin haber comprobado que no hay tensión.' },
    { id: 'anotar', t: 'Fijarse en la posición de los cables: fase, neutro y tierra', req: ['desmontar'],
      porque: 'Los cables se ven al sacar el mecanismo.' },
    { id: 'conectar', t: 'Conectar los cables al enchufe nuevo', req: ['anotar'],
      porque: 'Hay que saber antes qué cable va en cada borne.' },
    { id: 'montar', t: 'Fijar el mecanismo y poner el embellecedor', req: ['conectar'],
      porque: 'Se monta una vez conectado.' },
    { id: 'probar', t: 'Subir el automático y probar el enchufe', req: ['montar'],
      porque: 'Se da corriente con todo montado y cerrado.' }
  ],
  imprevisto: {
    tras: 'comprobar',
    texto: 'El buscapolos se enciende: todavía hay corriente.',
    opciones: [
      { t: 'Bajar el general de toda la casa y volver a comprobar', ok: true,
        porque: 'Ese enchufe puede ir por otro circuito.' },
      { t: 'Seguir con guantes', ok: false },
      { t: 'Desconectar rápido el cable que da corriente', ok: false }
    ]
  },
  dato: 'En la instalación de casa, el cable de tierra es verde y amarillo y el neutro, azul.'
},
{
  id: 'junta_grifo', bloque: 'casa', referencia: false,
  titulo: 'Cambiar la junta de un grifo que gotea',
  intro: 'El grifo de la cocina gotea. Ordene la reparación.',
  pasos: [
    { id: 'llave', t: 'Cerrar la llave de paso', req: [],
      porque: 'Sin cerrar el agua no se puede desmontar nada.' },
    { id: 'vaciar', t: 'Abrir el grifo para quitar la presión', req: ['llave'],
      porque: 'Primero se cierra la llave; si no, saldría agua sin parar.' },
    { id: 'tapar', t: 'Tapar el desagüe para que no caigan piezas', req: [],
      porque: 'Se tapa antes de desmontar.' },
    { id: 'desmontar', t: 'Quitar la maneta y desenroscar la montura', req: ['vaciar', 'tapar'],
      porque: 'Se desmonta sin presión y con el desagüe tapado.' },
    { id: 'junta', t: 'Cambiar la junta o zapata por una igual', req: ['desmontar'],
      porque: 'La junta se ve al sacar la montura.' },
    { id: 'montar', t: 'Montar y apretar sin forzar', req: ['junta'],
      porque: 'Se monta con la junta nueva puesta.' },
    { id: 'abrir', t: 'Abrir la llave de paso y comprobar que no gotea', req: ['montar'],
      porque: 'Se da el agua con todo montado.' }
  ],
  imprevisto: {
    tras: 'desmontar',
    texto: 'La junta vieja está pegada y no sale.',
    opciones: [
      { t: 'Sacarla con un destornillador fino sin rayar el asiento', ok: true,
        porque: 'Si se raya el asiento, el grifo seguirá goteando con junta nueva.' },
      { t: 'Poner la nueva encima de la vieja', ok: false },
      { t: 'Golpear la montura para que se suelte', ok: false }
    ]
  },
  dato: 'Un grifo que gotea una gota por segundo puede perder más de 20 litros al día.'
},
{
  id: 'piscina_primavera', bloque: 'casa', referencia: false,
  titulo: 'Poner en marcha la piscina en primavera',
  intro: 'Llega el buen tiempo y toca quitar la lona. Ordene la puesta en marcha.',
  pasos: [
    { id: 'encima', t: 'Retirar hojas y agua de encima de la lona', req: [],
      porque: 'Si no, todo cae dentro al quitarla.' },
    { id: 'quitar', t: 'Destensar y quitar la lona', req: ['encima'],
      porque: 'Primero hay que limpiar lo que tiene encima.' },
    { id: 'guardar', t: 'Limpiar y secar la lona antes de guardarla', req: ['quitar'],
      porque: 'Se limpia una vez quitada.' },
    { id: 'nivel', t: 'Subir el nivel del agua hasta la mitad de los skimmers', req: ['quitar'],
      porque: 'Con la lona puesta no se puede rellenar bien.' },
    { id: 'accesorios', t: 'Montar escaleras y accesorios', req: ['quitar'],
      porque: 'Se montan con la lona quitada.' },
    { id: 'depuradora', t: 'Poner en marcha la depuradora y lavar el filtro', req: ['nivel'],
      porque: 'Sin agua en los skimmers la bomba aspira aire.' },
    { id: 'ph', t: 'Ajustar el pH', req: ['depuradora'],
      porque: 'El agua tiene que circular para medir bien.' },
    { id: 'choque', t: 'Hacer una cloración de choque al atardecer', req: ['ph'],
      porque: 'El cloro funciona con el pH ajustado.' }
  ],
  imprevisto: {
    tras: 'quitar',
    texto: 'Al quitar la lona hay una rana viva en el agua.',
    opciones: [
      { t: 'Sacarla con el recogehojas y soltarla en el jardín antes de echar productos', ok: true,
        porque: 'Así se salva la rana y el agua queda lista para tratar.' },
      { t: 'Echar el cloro de choque igualmente', ok: false },
      { t: 'Vaciar la piscina entera', ok: false }
    ]
  },
  dato: 'El sol degrada el cloro: por eso se añade al atardecer.'
},
/* ===================== AMPLIACIÓN (8 protocolos más) ===================== */
{
  id: 'testamento_abierto', bloque: 'notaria', referencia: false,
  titulo: 'Otorgar testamento abierto',
  intro: 'Un cliente quiere hacer testamento ante notario. Ordene los pasos.',
  pasos: [
    { id: 'cita', t: 'Pedir cita y explicar al notario cómo quiere repartir sus bienes', req: [],
      porque: 'El notario necesita conocer su voluntad antes de redactar nada.' },
    { id: 'dni', t: 'Llevar el DNI en vigor', req: [],
      porque: 'Sin identificar al testador no se puede otorgar.' },
    { id: 'borrador', t: 'El notario prepara el borrador del testamento', req: ['cita'],
      porque: 'El borrador se redacta con lo que el cliente ha explicado.' },
    { id: 'leer', t: 'Leer el testamento con calma antes de firmar', req: ['borrador'],
      porque: 'Hay que tener el texto para poder leerlo.' },
    { id: 'firmar', t: 'Firmar ante el notario', req: ['leer', 'dni'],
      porque: 'Se firma después de leerlo y acreditando la identidad.' },
    { id: 'registro', t: 'El notario lo comunica al Registro de Actos de Última Voluntad', req: ['firmar'],
      porque: 'Se comunica un testamento ya firmado.' },
    { id: 'copia', t: 'Guardar la copia simple en casa y decir dónde está', req: ['firmar'],
      porque: 'La copia existe cuando el testamento está firmado.' }
  ],
  imprevisto: {
    tras: 'leer',
    texto: 'Al leerlo ve que el nombre de un nieto está mal escrito.',
    opciones: [
      { t: 'Pedir que lo corrijan antes de firmar', ok: true, porque: 'Un nombre equivocado puede dar problemas al heredar.' },
      { t: 'Firmar y corregirlo otro día', ok: false },
      { t: 'Tacharlo a mano y firmar', ok: false }
    ]
  },
  dato: 'El testamento abierto se puede cambiar cuantas veces se quiera: vale siempre el último.'
},
{
  id: 'donacion_piso', bloque: 'notaria', referencia: false,
  titulo: 'Donación de un piso a un hijo',
  intro: 'Unos padres quieren donar un piso a su hijo. Ordene la operación.',
  pasos: [
    { id: 'nota', t: 'Pedir nota simple del piso', req: [],
      porque: 'Primero hay que saber a nombre de quién está y qué cargas tiene.' },
    { id: 'valor', t: 'Valorar el piso', req: ['nota'],
      porque: 'Se valora un piso del que ya se conocen titular y cargas.' },
    { id: 'bonif', t: 'Consultar las bonificaciones del Impuesto de Donaciones en la comunidad', req: ['valor'],
      porque: 'Para saber cuánto se paga hace falta el valor.' },
    { id: 'escritura', t: 'Firmar la escritura de donación, con la aceptación del hijo', req: ['bonif'],
      porque: 'Conviene firmar sabiendo ya lo que costará en impuestos.' },
    { id: 'impuestos', t: 'Liquidar Donaciones (hijo) y plusvalía municipal (padres)', req: ['escritura'],
      porque: 'Se liquida sobre la donación ya firmada.' },
    { id: 'registro', t: 'Inscribir el piso a nombre del hijo', req: ['impuestos'],
      porque: 'El Registro pide acreditar los impuestos.' },
    { id: 'ibi', t: 'Cambiar el titular del IBI', req: ['escritura'],
      porque: 'El cambio de titular se hace con la escritura firmada.' }
  ],
  imprevisto: {
    tras: 'nota',
    texto: 'La nota simple dice que el piso es de los dos cónyuges, pero solo ha venido el padre.',
    opciones: [
      { t: 'Que firmen la donación los dos cónyuges', ok: true, porque: 'Si el piso es de los dos, los dos tienen que donarlo.' },
      { t: 'Que firme solo el padre', ok: false },
      { t: 'Poner el piso solo a nombre del padre antes', ok: false }
    ]
  },
  dato: 'Muchas comunidades autónomas bonifican mucho las donaciones de padres a hijos, siempre en escritura pública.'
},
{
  id: 'perdiz_escabeche', bloque: 'caza', referencia: false,
  titulo: 'Perdiz en escabeche',
  intro: 'Trae dos perdices y quiere hacerlas en escabeche. Ordene la receta.',
  pasos: [
    { id: 'orear', t: 'Dejar orear las perdices en sitio fresco', req: [],
      porque: 'Primero se dejan reposar unas horas.' },
    { id: 'desplumar', t: 'Desplumarlas', req: ['orear'],
      porque: 'Se despluman una vez oreadas.' },
    { id: 'chamuscar', t: 'Chamuscar las plumillas que quedan', req: ['desplumar'],
      porque: 'Se quema lo que queda tras desplumar.' },
    { id: 'limpiar', t: 'Abrirlas y limpiarlas por dentro', req: ['chamuscar'],
      porque: 'Se abren ya peladas.' },
    { id: 'dorar', t: 'Dorarlas en aceite de oliva', req: ['limpiar'],
      porque: 'Se doran limpias.' },
    { id: 'aliño', t: 'Añadir ajos, laurel, pimienta, vinagre y vino', req: ['dorar'],
      porque: 'El escabeche se echa sobre la perdiz ya dorada.' },
    { id: 'cocer', t: 'Cocer a fuego lento hasta que estén tiernas', req: ['aliño'],
      porque: 'Se cuecen ya con todo el escabeche.' },
    { id: 'reposar', t: 'Dejar reposar al menos un día antes de comer', req: ['cocer'],
      porque: 'El reposo viene al final.' }
  ],
  imprevisto: {
    tras: 'limpiar',
    texto: 'Al abrirla encuentra perdigones dentro de la carne.',
    opciones: [
      { t: 'Sacarlos con la punta del cuchillo antes de cocinar', ok: true, porque: 'Un perdigón puede romper un diente.' },
      { t: 'Cocinarla igual, ya saldrán', ok: false },
      { t: 'Tirar la perdiz entera', ok: false }
    ]
  },
  dato: 'El escabeche nació para conservar la caza sin nevera: el vinagre y el aceite la guardaban semanas.'
},
{
  id: 'renovar_licencia', bloque: 'caza', referencia: false,
  titulo: 'Renovar la licencia de armas',
  intro: 'La licencia de la escopeta caduca en dos meses. Ordene los trámites.',
  pasos: [
    { id: 'cita_med', t: 'Pedir cita en un centro de reconocimiento de conductores y armas', req: [],
      porque: 'Lo primero es la cita para el reconocimiento.' },
    { id: 'reconoc', t: 'Pasar el reconocimiento médico', req: ['cita_med'],
      porque: 'Hace falta la cita.' },
    { id: 'informe', t: 'Recoger el informe de aptitud', req: ['reconoc'],
      porque: 'El informe se da tras el reconocimiento.' },
    { id: 'tasa', t: 'Pagar la tasa de renovación', req: [],
      porque: 'La tasa se paga aparte.' },
    { id: 'cita_gc', t: 'Pedir cita en la Intervención de Armas de la Guardia Civil', req: [],
      porque: 'La cita se pide aparte.' },
    { id: 'presentar', t: 'Presentar la solicitud con informe, tasa y foto', req: ['informe', 'tasa', 'cita_gc'],
      porque: 'Para presentarla hacen falta el informe, la tasa pagada y la cita.' },
    { id: 'recoger', t: 'Recoger la licencia renovada', req: ['presentar'],
      porque: 'Se recoge cuando se ha tramitado.' }
  ],
  imprevisto: {
    tras: 'informe',
    texto: 'El día antes de la cita se da cuenta de que no tiene fotos de carné.',
    opciones: [
      { t: 'Hacerse una foto reciente antes de la cita', ok: true, porque: 'La foto tiene que ser reciente y es obligatoria.' },
      { t: 'Llevar una foto antigua de otra licencia', ok: false },
      { t: 'Ir sin foto y llevarla otro día', ok: false }
    ]
  },
  dato: 'La licencia para escopetas de caza es la licencia de armas de tipo E.'
},
{
  id: 'sembrar_habas', bloque: 'poda', referencia: false,
  titulo: 'Sembrar habas en otoño',
  intro: 'Llega el otoño y toca sembrar habas. Ordene el trabajo.',
  pasos: [
    { id: 'tierra', t: 'Cavar y limpiar la tierra de hierbas', req: [],
      porque: 'La tierra se prepara antes de sembrar.' },
    { id: 'remojo', t: 'Poner las habas en remojo un día', req: [],
      porque: 'El remojo se hace antes de sembrarlas.' },
    { id: 'surcos', t: 'Hacer los surcos', req: ['tierra'],
      porque: 'Los surcos se abren en tierra ya preparada.' },
    { id: 'sembrar', t: 'Sembrar dos o tres habas por golpe, a unos 4 cm de hondo', req: ['surcos', 'remojo'],
      porque: 'Se siembra con los surcos hechos y las habas en remojo.' },
    { id: 'regar', t: 'Tapar y regar', req: ['sembrar'],
      porque: 'Se tapa lo sembrado.' },
    { id: 'aporcar', t: 'Aporcar cuando las matas tengan un palmo', req: ['regar'],
      porque: 'Se aporca cuando han crecido.' },
    { id: 'despuntar', t: 'Despuntar las matas cuando estén en flor', req: ['aporcar'],
      porque: 'Se despuntan ya crecidas y en flor.' },
    { id: 'recoger', t: 'Recoger las vainas tiernas', req: ['despuntar'],
      porque: 'La cosecha llega al final.' }
  ],
  imprevisto: {
    tras: 'despuntar',
    texto: 'Aparece pulgón negro en las puntas de las habas.',
    opciones: [
      { t: 'Cortar las puntas con pulgón y tratar con jabón potásico', ok: true, porque: 'El pulgón negro se concentra en las puntas tiernas.' },
      { t: 'Regar más para limpiarlas', ok: false },
      { t: 'Arrancar todas las matas', ok: false }
    ]
  },
  dato: 'Las habas enriquecen la tierra: sus raíces fijan nitrógeno del aire.'
},
{
  id: 'injerto_escudete', bloque: 'poda', referencia: false,
  titulo: 'Injerto de escudete',
  intro: 'Quiere injertar una variedad buena en un patrón de melocotonero. Ordene el injerto.',
  pasos: [
    { id: 'patron', t: 'Elegir un patrón sano y en plena savia', req: [],
      porque: 'Sin savia la corteza no se despega.' },
    { id: 'vareta', t: 'Cortar una vareta con yemas de la variedad buena', req: [],
      porque: 'La vareta se prepara antes de sacar la yema.' },
    { id: 'desinfectar', t: 'Desinfectar la navaja de injertar', req: [],
      porque: 'Se desinfecta antes de cortar.' },
    { id: 'corte_t', t: 'Hacer un corte en T en la corteza del patrón', req: ['patron', 'desinfectar'],
      porque: 'El corte se hace con navaja limpia en un patrón con savia.' },
    { id: 'escudete', t: 'Sacar el escudete: una yema con su trozo de corteza', req: ['vareta', 'desinfectar'],
      porque: 'Hace falta la vareta y la navaja limpia.' },
    { id: 'meter', t: 'Meter el escudete bajo la corteza abierta', req: ['corte_t', 'escudete'],
      porque: 'Hace falta tener el corte en T y el escudete.' },
    { id: 'atar', t: 'Atar con rafia dejando la yema al aire', req: ['meter'],
      porque: 'Se ata con el escudete ya colocado.' },
    { id: 'cortar', t: 'Cuando brote, cortar el patrón por encima del injerto', req: ['atar'],
      porque: 'Se corta cuando el injerto ha prendido y brotado.' }
  ],
  imprevisto: {
    tras: 'escudete',
    texto: 'La corteza del patrón no se despega bien al abrir la T.',
    opciones: [
      { t: 'Esperar unos días a que el árbol tenga más savia, regándolo antes', ok: true, porque: 'Con savia la corteza se levanta sola.' },
      { t: 'Forzarla con la punta de la navaja', ok: false },
      { t: 'Pegar el escudete por fuera', ok: false }
    ]
  },
  dato: 'Se llama escudete porque la yema va en un trocito de corteza con forma de escudo.'
},
{
  id: 'desatascar', bloque: 'casa', referencia: false,
  titulo: 'Desatascar el fregadero',
  intro: 'El fregadero de la cocina no traga. Ordene el arreglo.',
  pasos: [
    { id: 'vaciar', t: 'Sacar el agua estancada con un vaso', req: [],
      porque: 'Con el fregadero lleno no se puede trabajar.' },
    { id: 'caliente', t: 'Echar agua caliente, sin que llegue a hervir', req: ['vaciar'],
      porque: 'Primero hay que vaciar lo que hay.' },
    { id: 'ventosa', t: 'Usar el desatascador de ventosa, tapando el rebosadero', req: ['caliente'],
      porque: 'Se prueba primero lo más sencillo: el agua caliente.' },
    { id: 'cubo', t: 'Poner un cubo debajo del sifón', req: [],
      porque: 'El cubo va antes de abrir nada.' },
    { id: 'sifon', t: 'Desenroscar y limpiar el sifón', req: ['ventosa', 'cubo'],
      porque: 'Se desmonta si la ventosa no basta, y con el cubo puesto.' },
    { id: 'montar', t: 'Montar el sifón revisando las juntas', req: ['sifon'],
      porque: 'Se monta ya limpio.' },
    { id: 'probar', t: 'Abrir el grifo y comprobar que traga y no gotea', req: ['montar'],
      porque: 'Se prueba con todo montado.' }
  ],
  imprevisto: {
    tras: 'caliente',
    texto: 'Alguien propone echar sosa cáustica y después salfumán.',
    opciones: [
      { t: 'No mezclar productos: juntos desprenden gases peligrosos', ok: true, porque: 'Mezclar químicos de limpieza puede intoxicar.' },
      { t: 'Mezclarlos para que haga más efecto', ok: false },
      { t: 'Echar los dos y tapar el desagüe', ok: false }
    ]
  },
  dato: 'Casi todos los atascos de cocina son grasa: un chorro de agua caliente cada semana los previene.'
},
{
  id: 'cambiar_rueda', bloque: 'casa', referencia: false,
  titulo: 'Cambiar una rueda pinchada',
  intro: 'Pincha una rueda en el camino. Ordene el cambio.',
  pasos: [
    { id: 'aparcar', t: 'Apartar el coche en un sitio seguro y echar el freno de mano', req: [],
      porque: 'Lo primero es la seguridad.' },
    { id: 'baliza', t: 'Ponerse el chaleco y encender la baliza V16', req: ['aparcar'],
      porque: 'Se señaliza con el coche ya parado.' },
    { id: 'aflojar', t: 'Aflojar un poco los tornillos con el coche en el suelo', req: ['baliza'],
      porque: 'Se aflojan con la rueda apoyada, para que no gire.' },
    { id: 'gato', t: 'Poner el gato en su punto de apoyo y levantar el coche', req: ['aflojar'],
      porque: 'Si se levanta antes, la rueda gira al aflojar.' },
    { id: 'quitar', t: 'Quitar los tornillos y la rueda pinchada', req: ['gato'],
      porque: 'Se quita con el coche levantado.' },
    { id: 'poner', t: 'Poner la de repuesto y apretar los tornillos a mano', req: ['quitar'],
      porque: 'Primero hay que quitar la pinchada.' },
    { id: 'bajar', t: 'Bajar el coche', req: ['poner'],
      porque: 'Se baja con la rueda nueva puesta.' },
    { id: 'apretar', t: 'Apretar los tornillos en cruz', req: ['bajar'],
      porque: 'El apriete final se da con la rueda en el suelo.' }
  ],
  imprevisto: {
    tras: 'aflojar',
    texto: 'Un tornillo está muy duro y no cede.',
    opciones: [
      { t: 'Hacer fuerza con el pie en la llave, con el coche aún en el suelo', ok: true, porque: 'Con la rueda apoyada se puede hacer fuerza sin que gire.' },
      { t: 'Levantar el coche y luego insistir', ok: false },
      { t: 'Seguir conduciendo con la rueda pinchada', ok: false }
    ]
  },
  dato: 'Desde el 1 de enero de 2026, la baliza V16 conectada sustituye en España a los triángulos.'
},
{
  id: 'cancelacion_hipoteca', bloque: 'notaria', referencia: false,
  titulo: 'Cancelar en el Registro una hipoteca ya pagada',
  intro: 'La última cuota del préstamo ya se pagó hace tiempo y conviene dejar la finca libre de cargas en el Registro. Ordene el trámite.',
  pasos: [
    { id: 'cert_cero', t: 'Pedir al banco el certificado de deuda cero', req: [],
      porque: 'Sin el certificado de saldo cero el notario no puede preparar la carta de pago.' },
    { id: 'nota_simple', t: 'Solicitar nota simple para comprobar los datos registrales de la hipoteca', req: [],
      porque: 'Conviene verificar finca, tomo, libro e inscripción antes de redactar la escritura.' },
    { id: 'notaria_envio', t: 'Entregar el certificado y los datos en la notaría elegida', req: ['cert_cero', 'nota_simple'],
      porque: 'La notaría necesita el certificado de saldo cero y los datos de la finca.' },
    { id: 'firma_banco', t: 'Firma de la escritura de carta de pago por apoderado del banco', req: ['notaria_envio'],
      porque: 'El banco firma una vez preparada la escritura en notaría.' },
    { id: 'ajd', t: 'Presentar la autoliquidación de Actos Jurídicos Documentados (exenta)', req: ['firma_banco'],
      porque: 'Aunque está exenta, la carta de pago debe liquidarse antes de llevarla al Registro.' },
    { id: 'registro', t: 'Presentar escritura y justificante fiscal en el Registro de la Propiedad', req: ['ajd'],
      porque: 'El Registro exige el documento presentado previamente en Hacienda autonómica.' },
    { id: 'comprobar', t: 'Recoger la escritura inscrita y comprobar que la carga ha desaparecido', req: ['registro'],
      porque: 'El trámite concluye al confirmar la cancelación registral.' }
  ],
  imprevisto: {
    tras: 'cert_cero',
    texto: 'El banco que concedió la hipoteca fue absorbido hace años por otra entidad.',
    opciones: [
      { t: 'Pedir el certificado de deuda cero a la entidad actual sucesora', ok: true, porque: 'La entidad sucesora asume los expedientes y firma la cancelación.' },
      { t: 'Dar por imposible la cancelación hasta vender el piso', ok: false },
      { t: 'Presentar el último recibo bancario directamente en el Registro', ok: false }
    ]
  },
  dato: 'El certificado de deuda cero es gratuito por ley y el titular puede elegir libremente la notaría.'
},
{
  id: 'poder_preventivo', bloque: 'notaria', referencia: false,
  titulo: 'Otorgar un poder notarial preventivo',
  intro: 'Una persona decide otorgar un poder notarial para que un familiar de confianza pueda gestionar sus asuntos si algún día lo necesita. Ordene los pasos.',
  pasos: [
    { id: 'decidir', t: 'Elegir a la persona apoderada y qué facultades se le confieren', req: [],
      porque: 'Antes de acudir a notaría conviene tener claro a quién se nombra y con qué alcance.' },
    { id: 'documentos', t: 'Reunir el DNI del poderdante y los datos completos del apoderado', req: ['decidir'],
      porque: 'Se reúnen los datos una vez elegida la persona.' },
    { id: 'cita', t: 'Pedir cita en la notaría y explicar si se desea eficacia inmediata o futura', req: ['documentos'],
      porque: 'La notaría prepara la minuta con los datos y el alcance elegido.' },
    { id: 'lectura', t: 'Lectura íntegra ante el notario y comprobación de la voluntad libre', req: ['cita'],
      porque: 'El notario lee la escritura y comprueba que el otorgante comprende todo.' },
    { id: 'firma', t: 'Firmar la escritura matriz de poder', req: ['lectura'],
      porque: 'Solo se firma tras la lectura y conformidad ante el notario.' },
    { id: 'registro_civil', t: 'Comunicación de oficio por la notaría al Registro Civil', req: ['firma'],
      porque: 'Los poderes preventivos se comunican al Registro Civil tras otorgarse.' },
    { id: 'copia', t: 'Guardar la copia autorizada en lugar seguro y avisar al apoderado', req: ['firma'],
      porque: 'La copia autorizada se entrega tras la firma.' }
  ],
  imprevisto: {
    tras: 'copia',
    texto: 'Pasados unos años, el otorgante desea cambiar de apoderado.',
    opciones: [
      { t: 'Acudir a cualquier notaría y otorgar una revocación del poder anterior', ok: true, porque: 'Un poder notarial puede revocarse en cualquier momento mientras conserve capacidad.' },
      { t: 'Romper su copia en papel y no hacer nada más', ok: false },
      { t: 'Esperar cinco años a que caduque solo', ok: false }
    ]
  },
  dato: 'El poder preventivo evita trámites judiciales largos si llega un momento en que hace falta apoyo en gestiones.'
},
{
  id: 'limpieza_lluvia', bloque: 'caza', referencia: false,
  titulo: 'Limpiar y secar la escopeta tras jornada con lluvia',
  intro: 'Ha llovido durante la mañana en el monte y conviene dejar la escopeta impecable para evitar el óxido. Ordene el cuidado.',
  pasos: [
    { id: 'descargar', t: 'Abrir la escopeta y comprobar visualmente que las recámaras están vacías', req: [],
      porque: 'La seguridad es siempre el primer paso antes de manipular el arma.' },
    { id: 'desmontar', t: 'Separar guardamanos, cañones y báscula sobre un paño limpio', req: ['descargar'],
      porque: 'Nunca se desmonta sin haber comprobado que está descargada.' },
    { id: 'secar', t: 'Secar bien toda la humedad exterior de metales y maderas', req: ['desmontar'],
      porque: 'Hay que retirar el agua antes de pasar baqueta o aceite.' },
    { id: 'baqueta', t: 'Pasar la baqueta con trapo seco y luego ligeramente aceitado por el ánima', req: ['secar'],
      porque: 'Con el cañón desmontado y seco se limpia el interior sin arrastrar barro.' },
    { id: 'aceite_ext', t: 'Aplicar una película muy fina de aceite protector en metales y báscula', req: ['baqueta'],
      porque: 'El aceite se da sobre el metal ya limpio y seco.' },
    { id: 'madera', t: 'Repasar la culata y el guardamanos con paño seco o cera para madera', req: ['secar'],
      porque: 'La madera se cuida una vez retirada la humedad.' },
    { id: 'guardar', t: 'Montar o guardar en funda seca dentro del armero', req: ['aceite_ext', 'madera'],
      porque: 'Solo se guarda cuando todo está seco y protegido.' }
  ],
  imprevisto: {
    tras: 'secar',
    texto: 'La funda de lona del coche también está húmeda por dentro.',
    opciones: [
      { t: 'Dejar secar la funda abierta aparte y no meter la escopeta en ella hasta que esté seca', ok: true, porque: 'Guardar el arma en una funda húmeda provoca óxido en pocas horas.' },
      { t: 'Meter la escopeta igualmente porque lleva aceite', ok: false },
      { t: 'Secar los cañones apoyándolos directamente sobre un radiador ardiendo', ok: false }
    ]
  },
  dato: 'Una gota de humedad atrapada en la funda cerrada estropea más pavonado que toda una mañana de lluvia.'
},
{
  id: 'preparar_equipo', bloque: 'caza', referencia: false,
  titulo: 'Preparar el equipo la tarde antes de salir al campo',
  intro: 'Mañana sale temprano al monte. Ordene la preparación la tarde anterior para no olvidar nada ni salir con prisas.',
  pasos: [
    { id: 'tiempo', t: 'Consultar la previsión del viento y la lluvia para elegir ropa y calzado', req: [],
      porque: 'El tiempo decide qué prendas y botas conviene llevar.' },
    { id: 'papeles', t: 'Comprobar en la cartera licencia, seguro, permiso de armas y coto', req: [],
      porque: 'La documentación es obligatoria y conviene revisarla con calma.' },
    { id: 'municion', t: 'Revisar el estado del arma y apartar la cartuchería adecuada en su caja', req: ['papeles'],
      porque: 'Se prepara junto a la documentación en regla.' },
    { id: 'mochila', t: 'Preparar la mochila con agua, algo de almuerzo y botiquín sencillo', req: ['tiempo'],
      porque: 'El agua y el abrigo dependen del tiempo previsto.' },
    { id: 'bota', t: 'Dejar botas, chaleco y gorra a mano junto a la entrada', req: ['tiempo'],
      porque: 'Así no se pierde tiempo buscando ropa al alba.' },
    { id: 'aviso', t: 'Dejar dicho en casa a qué paraje se va y a qué hora se vuelve', req: ['mochila', 'municion'],
      porque: 'Avisar del destino y la hora de regreso da tranquilidad a toda la familia.' }
  ],
  imprevisto: {
    tras: 'papeles',
    texto: 'Al revisar la cartera descubre que el recibo del seguro de caza caducó la semana pasada.',
    opciones: [
      { t: 'Renovar el seguro antes de salir y no cazar sin él en vigor', ok: true, porque: 'El seguro obligatorio debe estar vigente antes de pisar el coto.' },
      { t: 'Salir igual y renovarlo el lunes', ok: false },
      { t: 'Llevar solo una fotocopia del año pasado', ok: false }
    ]
  },
  dato: 'Dejar la cartera con los papeles y las botas preparadas la noche antes evita el 90 % de los olvidos al amanecer.'
},
{
  id: 'poda_olivo', bloque: 'poda', referencia: false,
  titulo: 'Poda de aclareo de un olivo adulto',
  intro: 'Ha terminado la recogida de la aceituna y toca aclarar la copa del olivo para que entre el sol. Ordene la labor.',
  pasos: [
    { id: 'epoca', t: 'Esperar a que termine la cosecha y pasen las heladas fuertes', req: [],
      porque: 'Podar con heladas fuertes daña la madera recién cortada.' },
    { id: 'herramienta', t: 'Afilar y desinfectar el serrucho y las tijeras de dos manos', req: ['epoca'],
      porque: 'Antes de tocar el árbol las hojas deben cortar limpio.' },
    { id: 'chupones_pie', t: 'Retirar las varetas y brotes que salen de la base del tronco', req: ['herramienta'],
      porque: 'Limpiar el pie despeja el tronco y ahorra savia.' },
    { id: 'cruzadas', t: 'Cortar ramas secas, enfermas y las que se cruzan hacia el interior', req: ['chupones_pie'],
      porque: 'Primero se quita lo que estorba y cierra el centro.' },
    { id: 'luz', t: 'Abrir ventanas de luz dejando las ramas productivas bien repartidas', req: ['cruzadas'],
      porque: 'El aclareo se hace viendo ya la estructura limpia.' },
    { id: 'cicatrizar', t: 'Proteger los cortes gruesos y triturar o retirar el ramón', req: ['luz'],
      porque: 'Se remata al acabar todos los cortes.' }
  ],
  imprevisto: {
    tras: 'cruzadas',
    texto: 'Aparecen bultos rugosos (tuberculosis del olivo) en una rama vieja.',
    opciones: [
      { t: 'Cortarla al final y desinfectar bien la herramienta antes de pasar a otro olivo', ok: true, porque: 'Así no se contagia la bacteria de un árbol sano a otro.' },
      { t: 'Seguir podando otros olivos con la misma sierra sin limpiarla', ok: false },
      { t: 'Dejar la rama enferma pegada al tronco', ok: false }
    ]
  },
  dato: 'Dicen los olivareros que por la copa de un olivo bien podado debe poder entrar el sol y cruzar un pájaro.'
},
{
  id: 'bancal_verano', bloque: 'poda', referencia: false,
  titulo: 'Preparar un bancal de huerto para el verano',
  intro: 'Llega la primavera templada y va a preparar un bancal para pimientos y berenjenas. Ordene las tareas.',
  pasos: [
    { id: 'hierbas', t: 'Arrancar las malas hierbas de raíz y retirar piedras gruesas', req: [],
      porque: 'Primero se limpia la superficie del bancal.' },
    { id: 'airear', t: 'Aflojar la tierra con horca o azada sin voltear en exceso el fondo', req: ['hierbas'],
      porque: 'Se labra con el terreno ya despejado.' },
    { id: 'compost', t: 'Extender compost maduro o estiércol curado y mezclarlo', req: ['airear'],
      porque: 'El abono se incorpora sobre la tierra mullida.' },
    { id: 'goteo', t: 'Colocar y probar la goma de riego por goteo', req: ['compost'],
      porque: 'Conviene probar los goteros antes de plantar.' },
    { id: 'plantar', t: 'Trasplantar los plantones guardando su distancia junto a cada gotero', req: ['goteo'],
      porque: 'Cada planta va justo donde cae el agua.' },
    { id: 'acolchar', t: 'Cubrir el suelo con paja fina y dar un riego de asiento', req: ['plantar'],
      porque: 'El acolchado frena el calor y la evaporación una vez plantado.' }
  ],
  imprevisto: {
    tras: 'goteo',
    texto: 'Al probar el riego, dos goteros no sueltan agua por la cal.',
    opciones: [
      { t: 'Limpiarlos con vinagre o cambiar los dos goteros antes de plantar', ok: true, porque: 'Es mucho más fácil arreglar la goma antes de poner las plantas.' },
      { t: 'Plantar igual y ya se regarán a cubo en agosto', ok: false },
      { t: 'Subir la presión al máximo hasta que salten', ok: false }
    ]
  },
  dato: 'En el Mediterráneo, un buen acolchado de paja reduce casi a la mitad el agua que evapora el sol de julio.'
},
{
  id: 'purgar_radiadores', bloque: 'casa', referencia: false,
  titulo: 'Purgar los radiadores antes del invierno',
  intro: 'Al encender la calefacción algunos radiadores se quedan fríos por arriba porque tienen aire. Ordene la maniobra.',
  pasos: [
    { id: 'apagar', t: 'Apagar la caldera y esperar a que los radiadores estén templados o fríos', req: [],
      porque: 'Con la bomba parada el aire sube arriba y no hay riesgo de quemarse.' },
    { id: 'herramientas', t: 'Preparar un vaso o cuenco, un trapo y la llave o destornillador de purga', req: ['apagar'],
      porque: 'Se reúne todo antes de abrir ninguna válvula.' },
    { id: 'orden', t: 'Empezar por el radiador más cercano a la caldera e ir hacia los más lejanos', req: ['herramientas'],
      porque: 'Seguir el recorrido del circuito saca el aire de forma ordenada.' },
    { id: 'abrir', t: 'Abrir suavemente el purgador hasta que deje de silbar aire y salga agua continua', req: ['orden'],
      porque: 'Cuando sale un chorro limpio sin burbujas ya no queda aire.' },
    { id: 'cerrar', t: 'Cerrar bien el purgador sin forzar y repetir en el resto de radiadores', req: ['abrir'],
      porque: 'Se cierra cada uno antes de pasar al siguiente.' },
    { id: 'presion', t: 'Mirar el manómetro de la caldera y reponer agua si bajó de 1,2 bares', req: ['cerrar'],
      porque: 'Al sacar aire baja un poco la presión del circuito.' },
    { id: 'encender', t: 'Encender la calefacción y comprobar que todos calientan por igual', req: ['presion'],
      porque: 'Se enciende cuando el circuito está cerrado y en presión.' }
  ],
  imprevisto: {
    tras: 'presion',
    texto: 'Al rellenar la caldera, la presión se pasa un poco y sube a 2,5 bares.',
    opciones: [
      { t: 'Cerrar la llave de llenado y vaciar un vaso de agua por un purgador hasta dejarla en 1,5 bares', ok: true, porque: 'Dejarla entre 1,2 y 1,5 bares evita que salte la válvula de seguridad.' },
      { t: 'Dejar la llave de llenado abierta un poco más', ok: false },
      { t: 'Encender la caldera al máximo para que baje sola', ok: false }
    ]
  },
  dato: 'Purgar los radiadores cada otoño ahorra gas y evita ruidos de gorgoteo en las tuberías.'
},
{
  id: 'lavado_filtro', bloque: 'casa', referencia: false,
  titulo: 'Lavado y enjuague del filtro de arena de la piscina',
  intro: 'El manómetro del filtro de la piscina ha subido de presión y toca hacer un lavado a contracorriente. Ordene los pasos.',
  pasos: [
    { id: 'parar1', t: 'Apagar la bomba de la depuradora antes de tocar la válvula selectora', req: [],
      porque: 'Nunca se gira la válvula selectora con la bomba en marcha o se rompe la junta.' },
    { id: 'lavado', t: 'Girar la válvula selectora a la posición de «Lavado»', req: ['parar1'],
      porque: 'Se coloca en lavado con el motor parado.' },
    { id: 'encender1', t: 'Encender la bomba uno o dos minutos hasta que el visor salga limpio', req: ['lavado'],
      porque: 'El agua invertida arrastra la suciedad retenida hacia el desagüe.' },
    { id: 'parar2', t: 'Apagar de nuevo la bomba', req: ['encender1'],
      porque: 'Siempre se para la bomba antes de volver a mover la válvula.' },
    { id: 'enjuague', t: 'Poner la válvula en «Enjuague» y encender 20–30 segundos', req: ['parar2'],
      porque: 'El enjuague asienta la arena para que no devuelva polvo al vaso.' },
    { id: 'parar3', t: 'Apagar la bomba y volver la válvula a «Filtración»', req: ['enjuague'],
      porque: 'Se vuelve a filtración con el motor parado.' },
    { id: 'comprobar', t: 'Encender en filtración y comprobar que la presión ha bajado a zona verde', req: ['parar3'],
      porque: 'Al volver a filtrar se confirma que el filtro ya respira bien.' }
  ],
  imprevisto: {
    tras: 'enjuague',
    texto: 'Al terminar el lavado, el nivel del agua de la piscina ha bajado casi hasta el borde inferior del skimmer.',
    opciones: [
      { t: 'Añadir agua con la manguera hasta media altura del skimmer antes de dejar filtrando', ok: true, porque: 'Si el skimmer aspira aire, la bomba puede trabajar en vacío y dañarse.' },
      { t: 'Dejar filtrando toda la tarde sin reponer agua', ok: false },
      { t: 'Hacer otro lavado de cinco minutos', ok: false }
    ]
  },
  dato: 'La regla de oro en cualquier depuradora es siempre la misma: motor parado cada vez que se gira la palanca.'
}

];

window.BLOQUES = {
  notaria: { nombre: 'Notaría y propiedades', corto: 'Notaría', color: '#8a1c2b' },
  caza:    { nombre: 'Caza de perdiz',        corto: 'Caza',    color: '#7a5f2a' },
  poda:    { nombre: 'Poda y huerto',         corto: 'Huerto',  color: '#2f5d3a' },
  casa:    { nombre: 'Casa y piscina',        corto: 'Casa',    color: '#2b4f6e' }
};

window.REFRANES = [
  'A quien madruga, Dios le ayuda.',
  'Por San Martín, mata tu cochino y destapa tu vino.',
  'Hasta el cuarenta de mayo no te quites el sayo.',
  'Año de nieves, año de bienes.',
  'En abril, aguas mil.',
  'Más vale pájaro en mano que ciento volando.',
  'Agua que no has de beber, déjala correr.',
  'No por mucho madrugar amanece más temprano.',
  'Cuentas claras, amistades largas.',
  'Lo que se aprende en la cuna, siempre dura.'
];
