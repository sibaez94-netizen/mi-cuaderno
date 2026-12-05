/* =====================================================================
   DATOS · REFRANERO Y PALABRAS DE LA TIERRA
   48 refranes españoles verificados + 32 grupos de «La palabra intrusa».
   Estructura comentada para ampliar hasta 100 fichas por modo.
   ===================================================================== */
window.BLOQUES_REFRAN = {
  campo:   'Tiempo y campo',
  oficio:  'Trabajo y prudencia',
  casa:    'Casa y trato',
  sentido: 'Sentido común'
};

window.REFRANERO = [
  /* ---------- Tiempo y campo ---------- */
  { id: 'ref_abril', bloque: 'campo', inicio: 'En abril,', fin: 'aguas mil.', distractores: ['calor sutil.', 'heladas mil.'], significado: 'Abril suele traer lluvias frecuentes y muy provechosas para los sembrados y el monte.' },
  { id: 'ref_mayo', bloque: 'campo', inicio: 'Hasta el cuarenta de mayo,', fin: 'no te quites el sayo.', distractores: ['no guardes el arado.', 'no siembres el grano.'], significado: 'Aconseja no fiarse demasiado pronto del calor de primavera, porque hasta mediados de junio puede refrescar.' },
  { id: 'ref_marzo', bloque: 'campo', inicio: 'Agua de marzo,', fin: 'peor que la mancha en el paño.', distractores: ['oro para el campo.', 'alegría en el verano.'], significado: 'En el campo tradicional se decía que las lluvias tardías y frías de marzo a veces dañan la floración temprana.' },
  { id: 'ref_niebla', bloque: 'campo', inicio: 'Mañana de niebla,', fin: 'tarde de paseo.', distractores: ['noche de tormenta.', 'día de granizo.'], significado: 'La niebla matinal en calma suele anunciar un día sereno y soleado al despejarse.' },
  { id: 'ref_santo_tomas', bloque: 'campo', inicio: 'Por San Blas,', fin: 'la cigüeña verás.', distractores: ['el frío vendrá.', 'la poda harás.'], significado: 'A comienzos de febrero (3 de febrero) regresan las cigüeñas y anuncian que el invierno empieza a aflojar.' },
  { id: 'ref_enero', bloque: 'campo', inicio: 'Año de nieves,', fin: 'año de bienes.', distractores: ['año de penas.', 'año de vientos.'], significado: 'La nieve empapa la tierra despacio sin arrastrarla y asegura buenas cosechas en primavera.' },
  { id: 'ref_olivo', bloque: 'campo', inicio: 'Quien planta un olivo,', fin: 'planta para sus nietos.', distractores: ['cosecha al mes siguiente.', 'no necesita sol.'], significado: 'El olivo tarda años en hacerse grande, pero recompensa con creces a las generaciones futuras.' },
  { id: 'ref_pajaros', bloque: 'campo', inicio: 'Más vale pájaro en mano,', fin: 'que ciento volando.', distractores: ['que nido en el árbol.', 'que pluma en el viento.'], significado: 'Es más prudente asegurar lo que ya se tiene que arriesgarlo todo por una promesa incierta.' },
  { id: 'ref_arbol', bloque: 'campo', inicio: 'Quien a buen árbol se arrima,', fin: 'buena sombra le cobija.', distractores: ['buenos frutos recoge.', 'nunca pasa sed.'], significado: 'Rodearse de personas honradas y capaces da respaldo y tranquilidad.' },
  { id: 'ref_grano', bloque: 'campo', inicio: 'Grano a grano,', fin: 'se llena el granero.', distractores: ['se seca la tierra.', 'se pierde el tiempo.'], significado: 'Las pequeñas constancias de cada día terminan logrando grandes resultados.' },
  { id: 'ref_llueve', bloque: 'campo', inicio: 'Nunca llueve,', fin: 'a gusto de todos.', distractores: ['sobre campo seco.', 'en dos domingos seguidos.'], significado: 'Lo que a unos les viene muy bien, a otros puede resultarles incómodo.' },
  { id: 'ref_rio', bloque: 'campo', inicio: 'Cuando el río suena,', fin: 'agua lleva.', distractores: ['piedras trae.', 'peces esconde.'], significado: 'Cuando corre un rumor con insistencia, suele haber algún fundamento detrás.' },

  /* ---------- Trabajo y prudencia ---------- */
  { id: 'ref_prisa', bloque: 'oficio', inicio: 'Vísteme despacio,', fin: 'que tengo prisa.', distractores: ['que es de noche.', 'que hace frío.'], significado: 'Hacer las cosas con orden y calma evita errores que después hacen perder el doble de tiempo.' },
  { id: 'ref_madruga', bloque: 'oficio', inicio: 'A quien madruga,', fin: 'Dios le ayuda.', distractores: ['el día le sobra.', 'el sol le espera.'], significado: 'Empezar la jornada temprano y con diligencia facilita sacar adelante el trabajo.' },
  { id: 'ref_cuentas', bloque: 'oficio', inicio: 'Las cuentas claras,', fin: 'y el chocolate espeso.', distractores: ['y el libro cerrado.', 'y el trato ligero.'], significado: 'En asuntos de dinero y documentos, la claridad desde el principio evita cualquier malentendido.' },
  { id: 'ref_papel', bloque: 'oficio', inicio: 'Las palabras se las lleva el viento,', fin: 'pero lo escrito permanece.', distractores: ['y el sello las borra.', 'cuando llega el invierno.'], significado: 'Todo acuerdo importante conviene dejarlo por escrito para que quede constancia segura.' },
  { id: 'ref_manana', bloque: 'oficio', inicio: 'No dejes para mañana,', fin: 'lo que puedas hacer hoy.', distractores: ['lo que ya terminaste.', 'lo que pide paciencia.'], significado: 'Conviene despachar a tiempo las tareas pendientes en vez de ir acumulándolas.' },
  { id: 'ref_hierro', bloque: 'oficio', inicio: 'A hierro caliente,', fin: 'batir de repente.', distractores: ['dejarlo enfriar.', 'agua corriente.'], significado: 'Las buenas oportunidades hay que aprovecharlas en el momento preciso.' },
  { id: 'ref_siete', bloque: 'oficio', inicio: 'Mide dos veces,', fin: 'y corta una.', distractores: ['y apunta tres.', 'y guarda el metro.'], significado: 'Comprobar los cálculos y medidas antes de actuar ahorra fallos irreversibles.' },
  { id: 'ref_oficio', bloque: 'oficio', inicio: 'Quien tiene oficio,', fin: 'tiene beneficio.', distractores: ['tiene descanso.', 'no necesita socios.'], significado: 'Dominar bien un trabajo útil proporciona siempre seguridad e independencia.' },
  { id: 'ref_sastre', bloque: 'oficio', inicio: 'En casa del herrero,', fin: 'cuchillo de palo.', distractores: ['yunque de bronce.', 'fuego apagado.'], significado: 'A veces falta precisamente aquello que sería más lógico encontrar por el oficio de la casa.' },
  { id: 'ref_zapatero', bloque: 'oficio', inicio: 'Zapatero,', fin: 'a tus zapatos.', distractores: ['a tu taller.', 'a tus hormas.'], significado: 'Recomienda opinar y ocuparse de aquello que uno conoce de verdad.' },
  { id: 'ref_paso', bloque: 'oficio', inicio: 'Poco a poco,', fin: 'se anda lejos.', distractores: ['se pierde el paso.', 'se acaba el camino.'], significado: 'Un ritmo constante vale más que un esfuerzo brusco que agota enseguida.' },
  { id: 'ref_maestro', bloque: 'oficio', inicio: 'Cada maestrillo,', fin: 'tiene su librillo.', distractores: ['tiene su horario.', 'tiene su herramienta.'], significado: 'Cada persona experimentada desarrolla su propio método eficaz para resolver las tareas.' },

  /* ---------- Casa y trato ---------- */
  { id: 'ref_palabras', bloque: 'casa', inicio: 'A buen entendedor,', fin: 'pocas palabras bastan.', distractores: ['muchos libros sobran.', 'buenas cuentas salen.'], significado: 'Quien tiene criterio comprende enseguida lo que se le quiere decir sin rodeos.' },
  { id: 'ref_hogar', bloque: 'casa', inicio: 'Cada uno en su casa,', fin: 'y Dios en la de todos.', distractores: ['y la puerta abierta.', 'y paz en el barrio.'], significado: 'Respetar la independencia de cada familia ayuda a llevarse bien.' },
  { id: 'ref_pan', bloque: 'casa', inicio: 'Al pan, pan,', fin: 'y al vino, vino.', distractores: ['y al agua, calma.', 'y a la sal, medida.'], significado: 'Elogia hablar con franqueza y llamar a las cosas por su nombre.' },
  { id: 'ref_dime', bloque: 'casa', inicio: 'Dime con quién andas,', fin: 'y te diré quién eres.', distractores: ['y sabré a dónde vas.', 'y conoceré tu oficio.'], significado: 'Las compañías que uno elige reflejan muy bien su carácter y sus costumbres.' },
  { id: 'ref_es_de', bloque: 'casa', inicio: 'Es de bien nacidos,', fin: 'ser agradecidos.', distractores: ['hablar despacio.', 'llegar temprano.'], significado: 'Reconocer los favores recibidos es una muestra elemental de educación.' },
  { id: 'ref_cortes', bloque: 'casa', inicio: 'Lo cortés,', fin: 'no quita lo valiente.', distractores: ['no cuesta dinero.', 'siempre convence.'], significado: 'Ser educado y amable es totalmente compatible con mantenerse firme cuando hace falta.' },
  { id: 'ref_ropa', bloque: 'casa', inicio: 'La ropa sucia,', fin: 'se lava en casa.', distractores: ['se tiende al sol.', 'se guarda aparte.'], significado: 'Los asuntos delicados de la familia se resuelven mejor en privado.' },
  { id: 'ref_invitado', bloque: 'casa', inicio: 'Donde comen dos,', fin: 'comen tres.', distractores: ['sobra el pan.', 'falta la mesa.'], significado: 'Expresa hospitalidad: siempre se puede hacer un hueco más en la mesa.' },
  { id: 'ref_vecino', bloque: 'casa', inicio: 'Más vale un buen vecino,', fin: 'que un pariente lejano.', distractores: ['que una casa grande.', 'que un huerto cercado.'], significado: 'En un apuro cotidiano, quien vive cerca y echa una mano vale muchísimo.' },
  { id: 'ref_boca', bloque: 'casa', inicio: 'En boca cerrada,', fin: 'no entran moscas.', distractores: ['no caben dudas.', 'sobran razones.'], significado: 'A veces la discreción y el silencio evitan problemas innecesarios.' },
  { id: 'ref_ojos', bloque: 'casa', inicio: 'Ojos que no ven,', fin: 'corazón que no siente.', distractores: ['manos que no alcanzan.', 'pasos que se pierden.'], significado: 'Aquello que desconocemos no nos preocupa ni nos duele.' },
  { id: 'ref_obras', bloque: 'casa', inicio: 'Obras son amores,', fin: 'que no buenas razones.', distractores: ['y no solo promesas.', 'cuando llega el día.'], significado: 'El afecto y la seriedad se demuestran con hechos concretos, no solo con discursos.' },

  /* ---------- Sentido común ---------- */
  { id: 'ref_tiempo', bloque: 'sentido', inicio: 'Al mal tiempo,', fin: 'buena cara.', distractores: ['puerta cerrada.', 'paso ligero.'], significado: 'Afrontar los contratiempos con ánimo sereno ayuda a superarlos mejor.' },
  { id: 'ref_mal', bloque: 'sentido', inicio: 'No hay mal,', fin: 'que por bien no venga.', distractores: ['que dure dos inviernos.', 'que no tenga remedio.'], significado: 'Incluso de un tropiezo inesperado puede acabar saliendo algo positivo.' },
  { id: 'ref_gato', bloque: 'sentido', inicio: 'De noche,', fin: 'todos los gatos son pardos.', distractores: ['todas las calles son largas.', 'todos los relojes suenan.'], significado: 'Sin buena luz ni claridad es difícil distinguir la calidad real de las cosas.' },
  { id: 'ref_oro', bloque: 'sentido', inicio: 'No es oro,', fin: 'todo lo que reluce.', distractores: ['lo que pesa mucho.', 'lo que cuesta caro.'], significado: 'Las apariencias vistosas pueden engañar; conviene examinar el fondo.' },
  { id: 'ref_perro', bloque: 'sentido', inicio: 'Perro ladrador,', fin: 'poco mordedor.', distractores: ['buen guardador.', 'mal cazador.'], significado: 'Quien levanta mucha voz o amenaza demasiado suele hacer menos daño del que aparenta.' },
  { id: 'ref_sabe', bloque: 'sentido', inicio: 'Más sabe el diablo por viejo,', fin: 'que por diablo.', distractores: ['que por astuto.', 'que por viajero.'], significado: 'La experiencia acumulada con los años enseña más que el simple ingenio.' },
  { id: 'ref_camaron', bloque: 'sentido', inicio: 'Camarón que se duerme,', fin: 'se lo lleva la corriente.', distractores: ['no llega a la orilla.', 'pierde la marea.'], significado: 'Quien se descuida demasiado acaba perdiendo su ocasión.' },
  { id: 'ref_quien_mucho', bloque: 'sentido', inicio: 'Quien mucho abarca,', fin: 'poco aprieta.', distractores: ['pronto termina.', 'nunca descansa.'], significado: 'Intentar atender demasiadas cosas a la vez impide hacer bien cualquiera de ellas.' },
  { id: 'ref_barato', bloque: 'sentido', inicio: 'Lo barato,', fin: 'sale caro.', distractores: ['dura poco.', 'se acaba pronto.'], significado: 'Ahorrar comprando algo de mala calidad suele obligar a pagar dos veces.' },
  { id: 'ref_caballo', bloque: 'sentido', inicio: 'A caballo regalado,', fin: 'no le mires el diente.', distractores: ['no le cambies la silla.', 'no le pidas carrera.'], significado: 'Los obsequios se aceptan con gratitud, sin buscarles defectos.' },
  { id: 'ref_ciego', bloque: 'sentido', inicio: 'No hay peor ciego,', fin: 'que el que no quiere ver.', distractores: ['que el que camina deprisa.', 'que el que cierra los ojos.'], significado: 'Es inútil mostrar pruebas a quien se niega de antemano a aceptar la realidad.' },
  { id: 'ref_camino', bloque: 'sentido', inicio: 'Se coge antes a un mentiroso,', fin: 'que a un cojo.', distractores: ['que a un ladrón.', 'que a un distraído.'], significado: 'La mentira acaba cayendo por su propio peso mucho antes de lo que parece.' },
  /* ---------- Ampliación (hasta 64 refranes) ---------- */
  { id: 'ref_san_martin', bloque: 'campo', inicio: 'A cada cerdo,', fin: 'le llega su San Martín.', distractores: ['le crece la bellota.', 'le alcanza el invierno.'], significado: 'Todo el mundo acaba recibiendo tarde o temprano las consecuencias de sus actos.' },
  { id: 'ref_marzo_ventoso', bloque: 'campo', inicio: 'Marzo ventoso y abril lluvioso,', fin: 'sacan a mayo florido y hermoso.', distractores: ['dejan el verano caluroso.', 'traen el otoño perezoso.'], significado: 'El viento de marzo y la lluvia de abril preparan una primavera llena de flores y cosecha.' },
  { id: 'ref_llover_mojado', bloque: 'campo', inicio: 'Llueve,', fin: 'sobre mojado.', distractores: ['cuando hay sol.', 'bajo el tejado.'], significado: 'Se dice cuando un problema o contratiempo se suma a otro que ya venía de antes.' },
  { id: 'ref_sembrar', bloque: 'campo', inicio: 'Quien siembra vientos,', fin: 'recoge tempestades.', distractores: ['cosecha frutos tarde.', 'pierde la simiente.'], significado: 'Quien provoca conflictos o actúa mal acaba sufriendo consecuencias mucho mayores.' },
  { id: 'ref_agua_pasada', bloque: 'oficio', inicio: 'Agua pasada,', fin: 'no mueve molino.', distractores: ['no riega el huerto.', 'no llena el cántaro.'], significado: 'No sirve de nada quedarse atascado lamentando lo que ya ocurrió y no se puede cambiar.' },
  { id: 'ref_paciencia', bloque: 'oficio', inicio: 'Con paciencia y una caña,', fin: 'todo se alcanza.', distractores: ['se cruza el río.', 'se llena la cesta.'], significado: 'La serenidad y la constancia permiten resolver incluso lo que parece difícil.' },
  { id: 'ref_ojo_amo', bloque: 'oficio', inicio: 'El ojo del amo,', fin: 'engorda el caballo.', distractores: ['arregla el carro.', 'guarda la llave.'], significado: 'Los asuntos propios funcionan mucho mejor cuando uno mismo los vigila de cerca.' },
  { id: 'ref_obra', bloque: 'oficio', inicio: 'A falta de pan,', fin: 'buenas son tortas.', distractores: ['sobran las migas.', 'agua del pozo.'], significado: 'Cuando no se dispone de lo ideal, conviene saber conformarse y aprovechar lo que hay.' },
  { id: 'ref_mesa', bloque: 'casa', inicio: 'Barriga llena,', fin: 'corazón contento.', distractores: ['sueño ligero.', 'charla corta.'], significado: 'Una buena comida compartida mejora el ánimo y predispone a la tranquilidad.' },
  { id: 'ref_invierno', bloque: 'casa', inicio: 'Ande yo caliente,', fin: 'y ríase la gente.', distractores: ['y cierre la puerta.', 'que el frío miente.'], significado: 'Prioriza la comodidad propia frente a las modas o las opiniones ajenas.' },
  { id: 'ref_casa_tejado', bloque: 'casa', inicio: 'No se empieza la casa,', fin: 'por el tejado.', distractores: ['por la ventana.', 'sin buen vecino.'], significado: 'Todo trabajo serio debe comenzar por sus cimientos y seguir el orden lógico.' },
  { id: 'ref_perro_flaco', bloque: 'casa', inicio: 'A perro flaco,', fin: 'todo son pulgas.', distractores: ['le sobra collar.', 'le falta camino.'], significado: 'Cuando alguien pasa una mala racha parece que se le acumulan todos los pequeños apuros.' },
  { id: 'ref_santo', bloque: 'sentido', inicio: 'Cuando el diablo no tiene qué hacer,', fin: 'con el rabo mata moscas.', distractores: ['cuenta las estrellas.', 'cierra las ventanas.'], significado: 'El aburrimiento y la ociosidad llevan a enredarse en asuntos inútiles.' },
  { id: 'ref_nunca_tarde', bloque: 'sentido', inicio: 'Nunca es tarde,', fin: 'si la dicha es buena.', distractores: ['si el paso es corto.', 'cuando el sol calienta.'], significado: 'Lo bueno sigue siendo bienvenido aunque llegue después de lo esperado.' },
  { id: 'ref_dos_piedras', bloque: 'sentido', inicio: 'El hombre es el único animal,', fin: 'que tropieza dos veces en la misma piedra.', distractores: ['que guarda sus huellas.', 'que olvida el sendero.'], significado: 'Advierte sobre lo fácil que resulta repetir un error ya conocido si no se presta atención.' },
  { id: 'ref_gato_agua', bloque: 'sentido', inicio: 'Gato escaldado,', fin: 'del agua fría huye.', distractores: ['al sol se duerme.', 'no sube al tejado.'], significado: 'Tras una mala experiencia, uno se vuelve muy cauteloso ante cualquier señal parecida.' }
  /* Ampliar aquí hasta 100 refranes siguiendo el mismo formato. */
];

window.INTRUSAS = [
  { id: 'int_notaria', tema: 'Notaría y registro', palabras: ['Escritura', 'Testamento', 'Nota simple', 'Regadera'], intrusa: 'Regadera', motivo: 'La regadera es del huerto; las otras tres son documentos propios de notaría y registro.' },
  { id: 'int_herencia', tema: 'Expediente de herencia', palabras: ['Heredero', 'Albacea', 'Legítima', 'Anzuelo'], intrusa: 'Anzuelo', motivo: 'El anzuelo pertenece a la pesca; los otros tres son términos de sucesiones.' },
  { id: 'int_impuestos', tema: 'Tributos y hacienda', palabras: ['Plusvalía', 'Catastro', 'Arancel', 'Podadera'], intrusa: 'Podadera', motivo: 'La podadera es una herramienta de campo; las demás son términos fiscales o registrales.' },
  { id: 'int_citricos', tema: 'Cítricos', palabras: ['Naranjo', 'Limonero', 'Mandarino', 'Almendro'], intrusa: 'Almendro', motivo: 'El almendro da fruto seco y pierde la hoja; los otros tres son cítricos de hoja perenne.' },
  { id: 'int_aromaticas', tema: 'Hierbas aromáticas', palabras: ['Romero', 'Tomillo', 'Lavanda', 'Ciprés'], intrusa: 'Ciprés', motivo: 'El ciprés es un árbol alto; las otras tres son matas aromáticas.' },
  { id: 'int_aves_noct', tema: 'Aves nocturnas', palabras: ['Lechuza', 'Mochuelo', 'Autillo', 'Jilguero'], intrusa: 'Jilguero', motivo: 'El jilguero es un pájaro cantor diurno; las otras tres son rapaces nocturnas.' },
  { id: 'int_poda', tema: 'Herramientas de poda', palabras: ['Tijera de yunque', 'Serrucho', 'Navaja de injertar', 'Sartén'], intrusa: 'Sartén', motivo: 'La sartén es de la cocina; las otras tres se emplean para podar e injertar.' },
  { id: 'int_piscina', tema: 'Cuidado de piscina', palabras: ['Skimmer', 'Cloro', 'Lona de invierno', 'Tintero'], intrusa: 'Tintero', motivo: 'El tintero pertenece al escritorio; los demás elementos son del mantenimiento de la piscina.' },
  { id: 'int_frutas_ver', tema: 'Fruta de verano', palabras: ['Sandía', 'Melón', 'Melocotón', 'Castaña'], intrusa: 'Castaña', motivo: 'La castaña es fruto de otoño; las otras tres son frutas clásicas de verano.' },
  { id: 'int_frutas_inv', tema: 'Fruta de invierno', palabras: ['Naranja', 'Mandarina', 'Caqui', 'Cereza'], intrusa: 'Cereza', motivo: 'La cereza llega a final de primavera; las otras tres se recogen en otoño e invierno.' },
  { id: 'int_monedas', tema: 'Monedas de euro', palabras: ['50 céntimos', '1 euro', '2 euros', '10 euros'], intrusa: '10 euros', motivo: '10 euros es un billete; los otros tres importes son monedas.' },
  { id: 'int_caza', tema: 'Campo y perdiz', palabras: ['Ojeo', 'Puesto', 'Reclamo', 'Timón'], intrusa: 'Timón', motivo: 'El timón pertenece a una embarcación; los otros tres son términos de la caza de perdiz.' },
  { id: 'int_huerta', tema: 'Hortalizas de verano', palabras: ['Tomate', 'Pimiento', 'Berenjena', 'Alcachofa'], intrusa: 'Alcachofa', motivo: 'La alcachofa es cultivo de invierno y primavera; las otras tres son de verano.' },
  { id: 'int_arboles_sec', tema: 'Árboles de secano', palabras: ['Olivo', 'Algarrobo', 'Encina', 'Sauce llorón'], intrusa: 'Sauce llorón', motivo: 'El sauce necesita mucha agua junto a ríos; los otros tres aguantan el secano mediterráneo.' },
  { id: 'int_viento', tema: 'Fenómenos del tiempo', palabras: ['Poniente', 'Levante', 'Tramontana', 'Acequia'], intrusa: 'Acequia', motivo: 'La acequia es un canal de riego; los otros tres son nombres de vientos.' },
  { id: 'int_cocina', tema: 'Arroces y paella', palabras: ['Azafrán', 'Ñora', 'Socarrat', 'Compás'], intrusa: 'Compás', motivo: 'El compás es un instrumento de dibujo o música; los otros tres pertenecen a la paella.' },
  { id: 'int_oficios', tema: 'Oficios de antes', palabras: ['Afilador', 'Lañador', 'Sereno', 'Teclado'], intrusa: 'Teclado', motivo: 'El teclado es un objeto moderno; los otros tres eran oficios tradicionales de calle.' },
  { id: 'int_medidas', tema: 'Medidas de peso', palabras: ['Kilo', 'Cuarto de kilo', 'Gramo', 'Litro'], intrusa: 'Litro', motivo: 'El litro mide volumen de líquidos; los otros tres miden peso.' },
  { id: 'int_aves_parque', tema: 'Aves de parque', palabras: ['Mirlo', 'Gorrión', 'Petirrojo', 'Flamenco'], intrusa: 'Flamenco', motivo: 'El flamenco vive en salinas y humedales; los otros tres frecuentan parques y jardines.' },
  { id: 'int_flores', tema: 'Flores perfumadas', palabras: ['Jazmín', 'Azahar', 'Dama de noche', 'Ortiga'], intrusa: 'Ortiga', motivo: 'La ortiga es una hierba urticante sin aroma floral; las otras tres destacan por su perfume.' },
  { id: 'int_carpintero', tema: 'Carpintería', palabras: ['Cepillo', 'Formón', 'Escuadra', 'Cuchara'], intrusa: 'Cuchara', motivo: 'La cuchara es cubierto de mesa; las otras tres son herramientas de carpintero.' },
  { id: 'int_costura', tema: 'Costura', palabras: ['Dedal', 'Canilla', 'Hilván', 'Barómetro'], intrusa: 'Barómetro', motivo: 'El barómetro mide la presión atmosférica; los otros tres pertenecen a la costura.' },
  { id: 'int_musica', tema: 'Instrumentos de cuerda', palabras: ['Guitarra', 'Bandurria', 'Laúd', 'Trompeta'], intrusa: 'Trompeta', motivo: 'La trompeta es un instrumento de viento; los otros tres son de cuerda pulsada.' },
  { id: 'int_mar', tema: 'Puerto y pesca', palabras: ['Lonja', 'Trasmallo', 'Espigón', 'Rastrojo'], intrusa: 'Rastrojo', motivo: 'El rastrojo queda en el campo tras segar cereal; los demás términos son marineros.' },
  { id: 'int_banco', tema: 'Contabilidad', palabras: ['Debe', 'Haber', 'Balance', 'Rastrillo'], intrusa: 'Rastrillo', motivo: 'El rastrillo es herramienta de jardín; los otros tres son conceptos básicos de contabilidad.' },
  { id: 'int_escritorio', tema: 'Despacho clásico', palabras: ['Pluma estilográfica', 'Secante', 'Archivador', 'Espumadera'], intrusa: 'Espumadera', motivo: 'La espumadera se usa en cocina; los otros tres son propios de un despacho.' },
  { id: 'int_meses', tema: 'Meses de verano', palabras: ['Junio', 'Julio', 'Agosto', 'Noviembre'], intrusa: 'Noviembre', motivo: 'Noviembre es mes de otoño; los otros tres corresponden al verano.' },
  { id: 'int_frutos_secos', tema: 'Frutos secos', palabras: ['Almendra', 'Nuez', 'Avellana', 'Ciruela fresca'], intrusa: 'Ciruela fresca', motivo: 'La ciruela fresca es fruta jugosa de hueso; las otras tres son frutos secos.' },
  { id: 'int_casa', tema: 'Partes de la casa', palabras: ['Zaguán', 'Alféizar', 'Desván', 'Horizonte'], intrusa: 'Horizonte', motivo: 'El horizonte está en el paisaje exterior; las otras tres son partes de una vivienda.' },
  { id: 'int_campo_agua', tema: 'Riego tradicional', palabras: ['Balsa', 'Azud', 'Acequia', 'Yunque'], intrusa: 'Yunque', motivo: 'El yunque es de la fragua; los otros tres son obras tradicionales de riego.' },
  { id: 'int_familia', tema: 'Parentesco', palabras: ['Cuñado', 'Consuegro', 'Sobrino', 'Inquilino'], intrusa: 'Inquilino', motivo: 'El inquilino es una relación de alquiler; los otros tres son lazos de parentesco.' },
  { id: 'int_aves_color', tema: 'Aves muy coloridas', palabras: ['Abejaruco', 'Jilguero', 'Herrerillo', 'Cuervo'], intrusa: 'Cuervo', motivo: 'El cuervo es enteramente negro; las otras tres destacan por sus colores vivos.' },
  { id: 'int_registros', tema: 'Registros públicos', palabras: ['Registro de la Propiedad', 'Registro Civil', 'Registro Mercantil', 'Almazara'], intrusa: 'Almazara', motivo: 'La almazara es el molino de aceite; los otros tres son registros públicos.' },
  { id: 'int_especias', tema: 'Especias de cocina', palabras: ['Pimentón', 'Azafrán', 'Canela', 'Yeso'], intrusa: 'Yeso', motivo: 'El yeso es material de obra; las otras tres son especias.' },
  { id: 'int_arboles_frut', tema: 'Frutales de hueso', palabras: ['Melocotonero', 'Ciruelo', 'Albaricoquero', 'Peral'], intrusa: 'Peral', motivo: 'La pera es fruta de pepita; los otros tres dan fruta de hueso.' },
  { id: 'int_herram_casa', tema: 'Bricolaje eléctrico', palabras: ['Buscapolos', 'Cinta aislante', 'Regleta', 'Pala de jardín'], intrusa: 'Pala de jardín', motivo: 'La pala es del huerto; los otros tres se usan en arreglos eléctricos.' },
  { id: 'int_aves_humedal', tema: 'Aves de humedal', palabras: ['Flamenco', 'Garza real', 'Martín pescador', 'Perdiz roja'], intrusa: 'Perdiz roja', motivo: 'La perdiz roja vive en montes y secanos; las otras tres frecuentan lagunas y ríos.' },
  { id: 'int_juegos_mesa', tema: 'Juegos de sobremesa', palabras: ['Dominó', 'Tute', 'Brisca', 'Pértiga'], intrusa: 'Pértiga', motivo: 'La pértiga pertenece al atletismo; los otros tres son juegos clásicos de mesa.' },
  { id: 'int_frutas_otono', tema: 'Frutas de otoño', palabras: ['Granada', 'Caqui', 'Uva', 'Fresa'], intrusa: 'Fresa', motivo: 'La fresa es fruta de primavera; las otras tres son típicas del otoño.' },
  { id: 'int_aceite', tema: 'Cosecha de aceituna', palabras: ['Vareo', 'Almazara', 'Capazo', 'Ancla'], intrusa: 'Ancla', motivo: 'El ancla es de un barco; los otros tres términos pertenecen a la recogida de aceituna.' },
  { id: 'int_flores_jardin', tema: 'Trepadoras de muro', palabras: ['Buganvilla', 'Jazmín', 'Parra', 'Alcachofa'], intrusa: 'Alcachofa', motivo: 'La alcachofa es una mata de huerta; las otras tres trepan por pérgolas y paredes.' },
  { id: 'int_relojes', tema: 'Medir el tiempo', palabras: ['Péndulo', 'Despertador', 'Reloj de arena', 'Brújula'], intrusa: 'Brújula', motivo: 'La brújula indica el rumbo geográfico; los otros tres miden el paso del tiempo.' }
  /* Ampliar aquí hasta 100 grupos siguiendo el mismo formato. */
];
