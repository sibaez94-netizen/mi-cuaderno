/* =====================================================================
   DATOS · CANTOS DE AVES (Levante y Mediterráneo)
   32 especies muy reconocibles en parques, huertas, sierras, humedales
   y costas de Alicante, Valencia, Murcia, Cataluña y Baleares.
   Preparado para ampliar hasta 100 especies siguiendo el mismo formato.
   Categoría personal «Nuestros paseos» guardada en IndexedDB.
   ===================================================================== */
window.FAMILIAS_AVES = {
  turdidos:    'Túrdidos',
  fringilidos: 'Fringílidos',
  paridos:     'Páridos',
  columbidos:  'Colúmbidos',
  galiformes:  'Aves de campo',
  corvidos:    'Córvidos',
  estrigidos:  'Nocturnas',
  rapaces:     'Rapaces y planeadoras',
  cantoras:    'Otras cantoras',
  acuaticas:   'Costa y humedal',
  paseos:      'Nuestros paseos'
};

window.HABITATS_AVES = {
  parque:   'Parque y ciudad',
  bosque:   'Bosque y huerta',
  monte:    'Monte y sierra',
  nocturno: 'Nocturnas',
  costa:    'Costa y humedal',
  paseos:   'Nuestros paseos'
};

window.AVES = [
  /* ===================== PARQUE Y CIUDAD ===================== */
  {
    id: 'mirlo', nombre: 'Mirlo común', cientifico: 'Turdus merula', familia: 'turdidos', habitat: 'parque',
    onomatopeya: '«Tiu-liu-lo… trrríi»',
    descripcion: 'Flauta melodiosa, pausada y muy clara al amanecer y al atardecer, con frases ricas y sin prisa.',
    curiosidad: 'El macho adulto es completamente negro con el pico y el anillo del ojo amarillo anaranjado; la hembra es parda.',
    cantoSynth: { base: 1950, notas: [[0.9, 1.12], [1.12, 0.96], [1.0, 1.24], [1.18, 0.88]], dur: 0.24, pausa: 0.08, tipo: 'sine', vib: 6, rep: 2 },
    paleta: { cuerpo: '#1f2328', pecho: '#252a30', ala: '#14171a', pico: '#e69c1e', cresta: false }
  },
  {
    id: 'petirrojo', nombre: 'Petirrojo europeo', cientifico: 'Erithacus rubecula', familia: 'turdidos', habitat: 'parque',
    onomatopeya: '«Ti-ti-lirí… tic-tic»',
    descripcion: 'Canto cristalino y fluido como agua cayendo en cascada, intercalado con un «tic-tic» seco de aviso.',
    curiosidad: 'Es uno de los pocos pájaros que canta con fuerza también en otoño e invierno para defender su territorio en el jardín.',
    cantoSynth: { base: 3200, notas: [[1.15, 0.85], [0.95, 1.3], [1.22, 0.9], [1.05, 1.35], [1.1, 0.8]], dur: 0.12, pausa: 0.05, tipo: 'sine', vib: 14, rep: 3 },
    paleta: { cuerpo: '#7d6b52', pecho: '#d65e24', ala: '#63533d', pico: '#3a3430', cresta: false }
  },
  {
    id: 'gorrion', nombre: 'Gorrión común', cientifico: 'Passer domesticus', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«Chíp-chip… chirrip»',
    descripcion: 'Piar corto, vivo y repetitivo en corrillos cerca de plazas, terrazas y tejados.',
    curiosidad: 'El macho luce un babero negro en el pecho que crece en primavera; en las plazas vive siempre cerca de la gente.',
    cantoSynth: { base: 2900, notas: [[1.0, 1.18], [0.95, 1.12], [1.05, 0.92]], dur: 0.1, pausa: 0.12, tipo: 'triangle', vib: 18, rep: 3 },
    paleta: { cuerpo: '#8d6e4c', pecho: '#c9bfb0', ala: '#6c4d2e', pico: '#4a4036', cresta: false }
  },
  {
    id: 'estornino', nombre: 'Estornino negro', cientifico: 'Sturnus unicolor', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«Fiiiu… chas-chas-crík»',
    descripcion: 'Silbidos largos y limpios mezclados con chasquidos rápidos y pequeñas imitaciones desde las antenas y tejados.',
    curiosidad: 'Al atardecer forman bandos enormes que dibujan olas en el cielo antes de posarse en los dormideros.',
    cantoSynth: { base: 2300, notas: [[0.85, 1.4], [1.35, 0.9], [1.0, 1.05], [1.5, 1.1]], dur: 0.18, pausa: 0.09, tipo: 'sawtooth', vib: 20, rep: 2 },
    paleta: { cuerpo: '#262b38', pecho: '#2c3648', ala: '#1a1e28', pico: '#d4b438', cresta: false }
  },
  {
    id: 'tortola_turca', nombre: 'Tórtola turca', cientifico: 'Streptopelia decaocto', familia: 'columbidos', habitat: 'parque',
    onomatopeya: '«Cu-cúuu-cu»',
    descripcion: 'Arrullo dulce y muy regular de tres sílabas con acento en la segunda, repetido con calma desde postes y pinos.',
    curiosidad: 'Se distingue al instante por su collar negro fino en la nuca y su plumaje gris arena muy uniforme.',
    cantoSynth: { base: 560, notas: [0.95, [1.12, 1.16], 0.92], dur: 0.24, pausa: 0.12, tipo: 'sine', vib: 4, rep: 3, pausaFrase: 0.45 },
    paleta: { cuerpo: '#c2b4a2', pecho: '#d8cdbe', ala: '#9e8f7d', pico: '#3c3834', cresta: false }
  },
  {
    id: 'paloma_torcaz', nombre: 'Paloma torcaz', cientifico: 'Columba palumbus', familia: 'columbidos', habitat: 'parque',
    onomatopeya: '«Cu-cúuu-cu, cu-cu»',
    descripcion: 'Arrullo grave y hueco de cinco notas con ritmo de vals, muy sonoro entre las copas altas.',
    curiosidad: 'Es la mayor de nuestras palomas y lleva dos manchas blancas muy visibles a los lados del cuello.',
    cantoSynth: { base: 440, notas: [0.92, [1.1, 1.05], 0.92, 0.96, 0.88], dur: 0.2, pausa: 0.08, tipo: 'sine', vib: 3, rep: 2, pausaFrase: 0.45 },
    paleta: { cuerpo: '#6c7a88', pecho: '#9c7c88', ala: '#566472', pico: '#d89c3a', cresta: false }
  },
  {
    id: 'lavandera', nombre: 'Lavandera blanca', cientifico: 'Motacilla alba', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«Chis-ít, chis-ít»',
    descripcion: 'Reclamo agudo de dos notas metálicas que lanza al levantar el vuelo ondulado o al caminar moviendo la cola.',
    curiosidad: 'En muchos pueblos la llaman «pajarita de las nieves» porque llega en gran número en otoño e invierno.',
    cantoSynth: { base: 3600, notas: [[0.9, 1.25], [0.95, 1.28]], dur: 0.11, pausa: 0.14, tipo: 'sine', vib: 10, rep: 3 },
    paleta: { cuerpo: '#8a9298', pecho: '#f2f3f4', ala: '#2a2e32', pico: '#2a2e32', cresta: false }
  },
  {
    id: 'golondrina', nombre: 'Golondrina común', cientifico: 'Hirundo rustica', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«Chíuit-chiuit… chrrr»',
    descripcion: 'Gorjeo alegre y acelerado terminado en un leve carraspeo, cantado en vuelo o posada en cables.',
    curiosidad: 'Vuelve cada primavera desde África a menudo al mismo nido de barro bajo el alero de la casa.',
    cantoSynth: { base: 3100, notas: [[1.0, 1.25], [1.15, 0.9], [1.05, 1.3], [0.9, 0.82]], dur: 0.11, pausa: 0.05, tipo: 'triangle', vib: 22, rep: 3 },
    paleta: { cuerpo: '#263858', pecho: '#f2efe8', ala: '#1d2b45', pico: '#222', cresta: false }
  },
  {
    id: 'vencejo', nombre: 'Vencejo común', cientifico: 'Apus apus', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«¡Sriiiiiii! ¡Sriiiiiii!»',
    descripcion: 'Chirrido agudo y prolongado que lanzan en bandos veloces al atardecer de verano sobre calles y plazas.',
    curiosidad: 'Pasa casi toda su vida en el aire: come, bebe, duerme planeando y solo se posa para criar.',
    cantoSynth: { base: 4100, notas: [[1.05, 0.92], [1.08, 0.9]], dur: 0.42, pausa: 0.22, tipo: 'sawtooth', vib: 28, rep: 2 },
    paleta: { cuerpo: '#38322e', pecho: '#4a423c', ala: '#262220', pico: '#222', cresta: false }
  },

  /* ===================== BOSQUE Y HUERTA ===================== */
  {
    id: 'jilguero', nombre: 'Jilguero europeo', cientifico: 'Carduelis carduelis', familia: 'fringilidos', habitat: 'bosque',
    onomatopeya: '«Tsvit-vit-vit… tililí»',
    descripcion: 'Tintineo alegre, cristalino y ligero, con notas rápidas que suben y bajan como campanillas.',
    curiosidad: 'Su careta roja y la franja amarilla en el ala negra lo hacen inconfundible en los cardos de huertas y ribazos.',
    cantoSynth: { base: 3500, notas: [[0.92, 1.18], [1.1, 1.28], [1.0, 0.88], [1.15, 1.32], [1.22, 1.02]], dur: 0.1, pausa: 0.04, tipo: 'sine', vib: 16, rep: 3 },
    paleta: { cuerpo: '#a8845c', pecho: '#f4efe4', ala: '#262422', pico: '#e6c8a8', cresta: false, detalle: '#c82828' }
  },
  {
    id: 'verderon', nombre: 'Verderón común', cientifico: 'Chloris chloris', familia: 'fringilidos', habitat: 'bosque',
    onomatopeya: '«Chi-chi-chi… ¡dzyuuu!»',
    descripcion: 'Trino fluido y rápido seguido de un reclamo nasal muy característico, alargado hacia arriba.',
    curiosidad: 'En los huertos de naranjos y cipreses del Levante anida muy bien gracias a su pico grueso de granívoro.',
    cantoSynth: { base: 2700, notas: [[1.0, 1.08], [1.05, 1.12], [1.1, 1.18], [0.82, 1.22]], dur: 0.16, pausa: 0.06, tipo: 'triangle', vib: 20, rep: 2 },
    paleta: { cuerpo: '#6c8a3c', pecho: '#96b24a', ala: '#4b662b', pico: '#d8c2a4', cresta: false }
  },
  {
    id: 'verdecillo', nombre: 'Verdecillo (chamariz)', cientifico: 'Serinus serinus', familia: 'fringilidos', habitat: 'bosque',
    onomatopeya: '«Tsiriririririrí»',
    descripcion: 'Chirrido apresurado y cascabeleante, continuo y muy agudo, como unas llaves finas agitándose al sol.',
    curiosidad: 'Es el pariente silvestre europeo del canario y es muy abundante en arboledas y naranjales mediterráneos.',
    cantoSynth: { base: 4300, notas: [[1.0, 1.14], [1.12, 0.95], [1.02, 1.18], [1.16, 0.92], [1.05, 1.2], [1.18, 0.98]], dur: 0.07, pausa: 0.02, tipo: 'sine', vib: 32, rep: 3 },
    paleta: { cuerpo: '#8a9c36', pecho: '#d6cc46', ala: '#5c6b28', pico: '#9a8c74', cresta: false }
  },
  {
    id: 'pinzon', nombre: 'Pinzón vulgar', cientifico: 'Fringilla coelebs', familia: 'fringilidos', habitat: 'bosque',
    onomatopeya: '«Chit-chit-chit-chiribío»',
    descripcion: 'Cascada enérgica y descendente de notas que siempre remata con un floreo final brillante.',
    curiosidad: 'Su reclamo «pink-pink» desde los pinos suele ser la primera pista de que anda cerca antes de verlo.',
    cantoSynth: { base: 2950, notas: [1.28, 1.24, 1.18, 1.1, 1.0, [0.95, 1.26]], dur: 0.11, pausa: 0.04, tipo: 'sine', vib: 10, rep: 2 },
    paleta: { cuerpo: '#7d8ca0', pecho: '#c47264', ala: '#383634', pico: '#7a808a', cresta: false }
  },
  {
    id: 'carbonero', nombre: 'Carbonero común', cientifico: 'Parus major', familia: 'paridos', habitat: 'bosque',
    onomatopeya: '«¡Ti-tú, ti-tú, ti-tú!»',
    descripcion: 'Dos notas claras y mecánicas que alternan agudo y grave como el vaivén de una sierra o una bomba de bici.',
    curiosidad: 'Fácil de reconocer por su cabeza negra brillante, mejillas blancas y pecho amarillo cruzado por una corbata negra.',
    cantoSynth: { base: 2800, notas: [1.22, 0.88, 1.22, 0.88, 1.22, 0.88], dur: 0.14, pausa: 0.06, tipo: 'sine', vib: 4, rep: 2 },
    paleta: { cuerpo: '#687a46', pecho: '#e8c838', ala: '#4b5a46', pico: '#222', cresta: false }
  },
  {
    id: 'herrerillo', nombre: 'Herrerillo común', cientifico: 'Cyanistes caeruleus', familia: 'paridos', habitat: 'bosque',
    onomatopeya: '«Tsi-tsi… tiriririrí»',
    descripcion: 'Dos o tres notas finísimas muy agudas seguidas de un trino plateado descendente.',
    curiosidad: 'Pequeño acróbata de gorro azul celeste que se cuelga boca abajo de las ramas buscando orugas para sus pollos.',
    cantoSynth: { base: 4200, notas: [1.18, 1.18, [1.12, 0.86], [1.06, 0.82]], dur: 0.14, pausa: 0.05, tipo: 'sine', vib: 26, rep: 2 },
    paleta: { cuerpo: '#4c7cb0', pecho: '#ebd042', ala: '#3c6896', pico: '#333', cresta: false }
  },
  {
    id: 'mito', nombre: 'Mito común', cientifico: 'Aegithalos caudatus', familia: 'paridos', habitat: 'bosque',
    onomatopeya: '«Tsirrrp… tsii-tsii»',
    descripcion: 'Llamadas suaves y ronquitas en grupo para no perderse mientras saltan en fila de rama en rama.',
    curiosidad: 'Parece una pequeña bola de algodón rosado con una cola larguísima, y teje nidos cerrados cubiertos de líquenes.',
    cantoSynth: { base: 3900, notas: [[1.0, 0.92], [1.15, 1.18], [1.0, 0.9]], dur: 0.12, pausa: 0.08, tipo: 'triangle', vib: 24, rep: 3 },
    paleta: { cuerpo: '#d8c2c6', pecho: '#f4ecee', ala: '#463c40', pico: '#2e2a2c', cresta: false }
  },
  {
    id: 'ruisenor', nombre: 'Ruiseñor común', cientifico: 'Luscinia megarhynchos', familia: 'turdidos', habitat: 'bosque',
    onomatopeya: '«Piu-piu-piu… ¡chocoroc!»',
    descripcion: 'Canto potentísimo y variado en sotos y cañaverales, famoso por su nota sostenida que crece en volumen y rompe en borboteos.',
    curiosidad: 'Pese a tener un plumaje pardo muy discreto, canta incluso de noche cerrada durante la primavera.',
    cantoSynth: { base: 2450, notas: [1.0, 1.0, 1.05, [1.1, 1.35], [1.3, 0.85], [0.9, 1.25]], dur: 0.18, pausa: 0.06, tipo: 'sine', vib: 14, rep: 2 },
    paleta: { cuerpo: '#8c6844', pecho: '#d8ccb8', ala: '#725030', pico: '#4c3a28', cresta: false }
  },
  {
    id: 'abubilla', nombre: 'Abubilla común', cientifico: 'Upupa epops', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Up-up-up!»',
    descripcion: 'Tres golpes huecos, graves y apagados que se oyen de lejos en huertas, almendros y caminos rurales.',
    curiosidad: 'Cuando se posa despliega su cresta de plumas anaranjadas con punta negra como un abanico.',
    cantoSynth: { base: 480, notas: [1.0, 1.0, 0.98], dur: 0.16, pausa: 0.1, tipo: 'sine', vib: 3, rep: 3, pausaFrase: 0.5 },
    paleta: { cuerpo: '#d88c48', pecho: '#e8a868', ala: '#262422', pico: '#3c342e', cresta: true }
  },
  {
    id: 'abejaruco', nombre: 'Abejaruco europeo', cientifico: 'Merops apiaster', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Prú-up, prú-up!»',
    descripcion: 'Reclamo líquido, vibrante y aflautado que lanzan desde lo alto del cielo azul en primavera y verano.',
    curiosidad: 'Es una de las aves más vistosas de Europa, con plumaje turquesa, dorado y castaño; excava túneles en taludes arenosos.',
    cantoSynth: { base: 2050, notas: [[0.92, 1.22], [0.95, 1.2]], dur: 0.22, pausa: 0.18, tipo: 'sine', vib: 26, rep: 3 },
    paleta: { cuerpo: '#2c96a8', pecho: '#42b0be', ala: '#c87028', pico: '#262422', cresta: false, detalle: '#ecc834' }
  },

  /* ===================== MONTE Y SIERRA ===================== */
  {
    id: 'perdiz', nombre: 'Perdiz roja', cientifico: 'Alectoris rufa', familia: 'galiformes', habitat: 'monte',
    onomatopeya: '«¡Cha-ka-ka… chukar!»',
    descripcion: 'Canto metálico y rítmico que arranca despacio y acelera como una locomotora, muy conocido en el monte levantino.',
    curiosidad: 'Su pico y patas rojo vivo y los flancos barrados de blanco, negro y castaño la distinguen al instante en rastrojos y laderas.',
    cantoSynth: { base: 1450, notas: [0.9, 1.08, 0.94, 1.15, 0.96, 1.18], dur: 0.13, pausa: 0.08, tipo: 'sawtooth', vib: 18, rep: 2 },
    paleta: { cuerpo: '#9a846c', pecho: '#c8b498', ala: '#7a6650', pico: '#c82828', cresta: false }
  },
  {
    id: 'codorniz', nombre: 'Codorniz común', cientifico: 'Coturnix coturnix', familia: 'galiformes', habitat: 'monte',
    onomatopeya: '«¡Pal-pa-lá! ¡Pal-pa-lá!»',
    descripcion: 'Tres golpes secos, breves y sonoros que el macho repite escondido entre los cereales y herbazales.',
    curiosidad: 'Popularmente la gente traduce su ritmo como «¡pan pa ti!» o «¡pal-pa-lá!» al amanecer de primavera.',
    cantoSynth: { base: 2150, notas: [1.0, 0.85, 1.12], dur: 0.11, pausa: 0.08, tipo: 'triangle', vib: 8, rep: 3, pausaFrase: 0.48 },
    paleta: { cuerpo: '#9c7c54', pecho: '#d6be96', ala: '#755a3a', pico: '#5c4a38', cresta: false }
  },
  {
    id: 'cuco', nombre: 'Cuco común', cientifico: 'Cuculus canorus', familia: 'cantoras', habitat: 'monte',
    onomatopeya: '«¡Cu-cú! ¡Cu-cú!»',
    descripcion: 'El intervalo musical más famoso del campo: dos notas puras, la primera más aguda y la segunda más grave.',
    curiosidad: 'No construye nido propio: la hembra deja su huevo en el nido de pequeños pájaros cantores que crían al pollo.',
    cantoSynth: { base: 680, notas: [1.14, 0.9], dur: 0.22, pausa: 0.16, tipo: 'sine', vib: 2, rep: 3, pausaFrase: 0.55 },
    paleta: { cuerpo: '#6c7682', pecho: '#d6dadf', ala: '#545e68', pico: '#c8a438', cresta: false }
  },
  {
    id: 'urraca', nombre: 'Urraca común', cientifico: 'Pica pica', familia: 'corvidos', habitat: 'monte',
    onomatopeya: '«¡Chak-chak-chak-chak!»',
    descripcion: 'Matraca seca, áspera y rápida con la que avisa de cualquier movimiento en almendros y lindes.',
    curiosidad: 'Es uno de los animales más inteligentes del campo: su plumaje blanco y negro tiene reflejos azul verdosos al sol.',
    cantoSynth: { base: 1150, notas: [1.0, 1.04, 0.96, 1.02, 0.94], dur: 0.09, pausa: 0.07, tipo: 'sawtooth', vib: 34, rep: 2 },
    paleta: { cuerpo: '#1d2228', pecho: '#f6f6f4', ala: '#223a52', pico: '#1d2228', cresta: false }
  },
  {
    id: 'arrendajo', nombre: 'Arrendajo euroasiático', cientifico: 'Garrulus glandarius', familia: 'corvidos', habitat: 'monte',
    onomatopeya: '«¡Kschräääk!»',
    descripcion: 'Graznido ronco y desgarrado que funciona como alarma del bosque de encinas y pinares.',
    curiosidad: 'Es el gran «jardinero» del monte: entierra miles de bellotas cada otoño y muchas brotan formando encinas nuevas.',
    cantoSynth: { base: 1350, notas: [[1.15, 0.78], [1.1, 0.74]], dur: 0.34, pausa: 0.28, tipo: 'sawtooth', vib: 36, rep: 2 },
    paleta: { cuerpo: '#b88c76', pecho: '#d2b2a0', ala: '#3874b8', pico: '#2c2826', cresta: false }
  },
  {
    id: 'cernicalo', nombre: 'Cernícalo vulgar', cientifico: 'Falco tinnunculus', familia: 'rapaces', habitat: 'monte',
    onomatopeya: '«¡Ki-ki-ki-ki-ki!»',
    descripcion: 'Serie aguda, rápida y estridente de notas iguales emitidas cerca de cortados, torres o campos abiertos.',
    curiosidad: 'Se distingue fácilmente porque sabe «cernerse», quedándose quieto en el aire aleteando contra el viento mientras otea.',
    cantoSynth: { base: 3400, notas: [1.04, 1.02, 1.0, 0.98, 0.96, 0.94], dur: 0.1, pausa: 0.05, tipo: 'triangle', vib: 12, rep: 2 },
    paleta: { cuerpo: '#a8643c', pecho: '#e2cca4', ala: '#7a4a2c', pico: '#4c4c4c', cresta: false }
  },

  /* ===================== NOCTURNAS ===================== */
  {
    id: 'autillo', nombre: 'Autillo europeo', cientifico: 'Otus scops', familia: 'estrigidos', habitat: 'nocturno',
    onomatopeya: '«¡Tiu! … ¡Tiu! … ¡Tiu!»',
    descripcion: 'Silbido breve, puro y aflautado repetido con precisión de reloj cada dos o tres segundos en las noches templadas.',
    curiosidad: 'Es la rapaz nocturna más pequeña de nuestros parques y huertas; de día se camufla pegado a la corteza de un árbol.',
    cantoSynth: { base: 1320, notas: [[1.02, 0.98]], dur: 0.18, pausa: 0.75, tipo: 'sine', vib: 2, rep: 4, pausaFrase: 0.25 },
    paleta: { cuerpo: '#7d7264', pecho: '#a69a8a', ala: '#5c5246', pico: '#3c3834', cresta: true }
  },
  {
    id: 'mochuelo', nombre: 'Mochuelo europeo', cientifico: 'Athene noctua', familia: 'estrigidos', habitat: 'nocturno',
    onomatopeya: '«¡Gúiu! ¡Gúiu!»',
    descripcion: 'Maullido nasal ascendente y algo quejumbroso al anochecer desde muros de piedra, olivos y postes.',
    curiosidad: 'Es más fácil verlo de día que a otras nocturnas, posado al sol con sus llamativos ojos amarillos y mirada seria.',
    cantoSynth: { base: 1080, notas: [[0.85, 1.22], [0.88, 1.24]], dur: 0.28, pausa: 0.42, tipo: 'triangle', vib: 10, rep: 2 },
    paleta: { cuerpo: '#6c5a48', pecho: '#c8bcac', ala: '#544434', pico: '#d8be4a', cresta: false }
  },
  {
    id: 'carabo', nombre: 'Cárabo común', cientifico: 'Strix aluco', familia: 'estrigidos', habitat: 'nocturno',
    onomatopeya: '«¡Huuu… hu-hu-huuuu!»',
    descripcion: 'Ulular hondo y tembloroso que se alarga en la noche; la hembra suele responder con un seco «¡ki-vít!».',
    curiosidad: 'Es el auténtico autor del clásico ulular de búho que se oye en bosques de encinas y pinares de montaña.',
    cantoSynth: { base: 520, notas: [[1.05, 0.96], 0.88, [0.92, 1.02]], dur: 0.38, pausa: 0.16, tipo: 'sine', vib: 7, rep: 2, pausaFrase: 0.5 },
    paleta: { cuerpo: '#7a5c44', pecho: '#b8a28c', ala: '#5a422e', pico: '#c8b878', cresta: false }
  },
  {
    id: 'lechuza', nombre: 'Lechuza común', cientifico: 'Tyto alba', familia: 'estrigidos', habitat: 'nocturno',
    onomatopeya: '«¡Shhrrrrrrík!»',
    descripcion: 'No ulula: lanza un bufido largo, rasgado y espectral mientras planea en silencio absoluto sobre los campos.',
    curiosidad: 'Su rostro blanco en forma de corazón actúa como una antena parabólica para localizar ratones en total oscuridad.',
    cantoSynth: { base: 1850, notas: [[1.2, 0.72]], dur: 0.65, pausa: 0.55, tipo: 'sawtooth', vib: 40, rep: 2 },
    paleta: { cuerpo: '#d8b47c', pecho: '#f8f6f0', ala: '#b8945e', pico: '#e6d6bc', cresta: false }
  },

  /* ===================== COSTA Y HUMEDAL ===================== */
  {
    id: 'gaviota', nombre: 'Gaviota patiamarilla', cientifico: 'Larus michahellis', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Kiau-kiau-kiau!»',
    descripcion: 'Risa sonora y descendente de notas nasales muy conocidas en puertos, playas y azoteas costeras.',
    curiosidad: 'Es la gran gaviota del Mediterráneo: los adultos tienen manto gris perla, patas amarillas y punto rojo en el pico.',
    cantoSynth: { base: 1650, notas: [[1.24, 0.92], [1.18, 0.88], [1.1, 0.82]], dur: 0.26, pausa: 0.12, tipo: 'sawtooth', vib: 12, rep: 2 },
    paleta: { cuerpo: '#eef0f2', pecho: '#ffffff', ala: '#8c96a0', pico: '#ecc028', cresta: false }
  },
  {
    id: 'garza', nombre: 'Garza real', cientifico: 'Ardea cinerea', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Fraaaank!»',
    descripcion: 'Graznido grave, seco y rasposo que suele soltar al levantar el vuelo con aleteos lentos sobre acequias y lagunas.',
    curiosidad: 'Permanece inmóvil como una estatua en la orilla esperando el momento justo para arponear un pez con su pico.',
    cantoSynth: { base: 640, notas: [[1.08, 0.76]], dur: 0.45, pausa: 0.5, tipo: 'sawtooth', vib: 26, rep: 2 },
    paleta: { cuerpo: '#9aa4ae', pecho: '#e8ecef', ala: '#66707a', pico: '#e0a63a', cresta: true }
  },
  {
    id: 'flamenco', nombre: 'Flamenco común', cientifico: 'Phoenicopterus roseus', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Ka-hank, ka-hank!»',
    descripcion: 'Trompeteo nasal parecido al de los gansos que llena las salinas de Santa Pola, El Hondo o la Albufera.',
    curiosidad: 'Su color rosado no es de nacimiento: procede de los diminutos crustáceos y algas que filtra con su pico curvo.',
    cantoSynth: { base: 760, notas: [[0.92, 1.12], [0.95, 1.1]], dur: 0.24, pausa: 0.18, tipo: 'sawtooth', vib: 14, rep: 3 },
    paleta: { cuerpo: '#f2b8c2', pecho: '#f8d2d8', ala: '#d94862', pico: '#3c3438', cresta: false }
  },
  /* ===================== AMPLIACIÓN (hasta 42 especies) ===================== */
  {
    id: 'zorzal', nombre: 'Zorzal común', cientifico: 'Turdus philomelos', familia: 'turdidos', habitat: 'bosque',
    onomatopeya: '«¡Chíu-chíu! ¡Tilí-tilí!»',
    descripcion: 'Canto sonoro y claro muy fácil de reconocer porque repite cada pequeña frase musical dos o tres veces seguidas.',
    curiosidad: 'Rompe las conchas de los caracoles golpeándolas siempre contra la misma piedra plana a modo de yunque.',
    cantoSynth: { base: 2500, notas: [1.1, 1.1, 0.9, 0.9, 1.25, 1.25], dur: 0.15, pausa: 0.08, tipo: 'sine', vib: 10, rep: 2 },
    paleta: { cuerpo: '#8a6c4e', pecho: '#ebe0c8', ala: '#6e543a', pico: '#524436', cresta: false }
  },
  {
    id: 'curruca', nombre: 'Curruca cabecinegra', cientifico: 'Curruca melanocephala', familia: 'cantoras', habitat: 'monte',
    onomatopeya: '«¡Charr-charr-charr!»',
    descripcion: 'Canto vivaz y parlanchín entre matorrales y jardines mediterráneos, precedido de una matraca seca muy nerviosa.',
    curiosidad: 'Es uno de los pajarillos más típicos del Levante: el macho lleva capirote negro azabache y un aro rojo vivo en el ojo.',
    cantoSynth: { base: 3100, notas: [1.0, 1.15, 0.95, 1.2, 1.05, 0.9], dur: 0.09, pausa: 0.04, tipo: 'triangle', vib: 28, rep: 3 },
    paleta: { cuerpo: '#5c6670', pecho: '#eceef0', ala: '#444c54', pico: '#2c2c2c', cresta: false, detalle: '#d62c2c' }
  },
  {
    id: 'mosquitero', nombre: 'Mosquitero común', cientifico: 'Phylloscopus collybita', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«Chif-chaf, chif-chaf»',
    descripcion: 'Goteo rítmico y simpático de dos notas alternas que recuerda al caer de monedas o gotas desde la copa del árbol.',
    curiosidad: 'Pasa el invierno en parques y huertos del Mediterráneo buscando insectos sin parar de mover las alas.',
    cantoSynth: { base: 3700, notas: [1.14, 0.88, 1.12, 0.86, 1.14, 0.88], dur: 0.12, pausa: 0.12, tipo: 'sine', vib: 6, rep: 2 },
    paleta: { cuerpo: '#82885c', pecho: '#e0e2c8', ala: '#666c44', pico: '#3c3830', cresta: false }
  },
  {
    id: 'chochin', nombre: 'Chochín paleártico', cientifico: 'Troglodytes troglodytes', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Tsi-tsi-trrrrrrr-ti!»',
    descripcion: 'Explosión de notas potentísima y vibrante con un trino mecánico en medio, increíble para un pájaro tan menudo.',
    curiosidad: 'Suele llevar su minúscula cola tiesa apuntando hacia arriba mientras se cuela entre zarzas y muros de piedra.',
    cantoSynth: { base: 4000, notas: [1.05, 1.18, 1.12, 0.94, 1.24, 1.0], dur: 0.09, pausa: 0.03, tipo: 'sine', vib: 34, rep: 3 },
    paleta: { cuerpo: '#8c5c3a', pecho: '#c8a684', ala: '#6c4226', pico: '#4c3828', cresta: false }
  },
  {
    id: 'colirrojo', nombre: 'Colirrojo tizón', cientifico: 'Phoenicurus ochruros', familia: 'turdidos', habitat: 'parque',
    onomatopeya: '«Tsí-ti… crssshhh»',
    descripcion: 'Breve frase aguda interrumpida en seco por un crujido característico, como papel arrugándose o chispas finas.',
    curiosidad: 'Se posa en chimeneas y muros haciendo reverencias rápidas mientras agita su cola rojo ladrillo.',
    cantoSynth: { base: 3300, notas: [[1.1, 1.25], [0.95, 0.85], [1.15, 0.9]], dur: 0.14, pausa: 0.07, tipo: 'triangle', vib: 26, rep: 2 },
    paleta: { cuerpo: '#32363c', pecho: '#44484e', ala: '#22262a', pico: '#1e1e1e', cresta: false, detalle: '#c85028' }
  },
  {
    id: 'oropendola', nombre: 'Oropéndola europea', cientifico: 'Oriolus oriolus', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Dí-di-li-óo!»',
    descripcion: 'Silbido aflautado, líquido y tropical de cuatro notas que resuena en las alamedas y huertas de verano.',
    curiosidad: 'Aunque el macho es amarillo oro brillante con alas negras, cuesta mucho verlo porque vive escondido en lo alto de la fronda.',
    cantoSynth: { base: 1850, notas: [0.95, 1.18, 1.05, [1.26, 0.92]], dur: 0.2, pausa: 0.07, tipo: 'sine', vib: 5, rep: 2 },
    paleta: { cuerpo: '#ecc424', pecho: '#f4d43a', ala: '#1e2024', pico: '#c85848', cresta: false }
  },
  {
    id: 'pito_real', nombre: 'Pito ibérico', cientifico: 'Picus sharpei', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Klu-klu-klu-klu-klu!»',
    descripcion: 'Carcajada sonora y descendente lanzada al volar en ondas entre almendros, pinares y huertas.',
    curiosidad: 'Es nuestro pájaro carpintero verde; baja a menudo al suelo para lamer hormigas con su larguísima lengua.',
    cantoSynth: { base: 1550, notas: [1.24, 1.18, 1.12, 1.06, 1.0, 0.94, 0.88], dur: 0.1, pausa: 0.05, tipo: 'triangle', vib: 10, rep: 2 },
    paleta: { cuerpo: '#568a38', pecho: '#a8be78', ala: '#426e2a', pico: '#4a4e52', cresta: false, detalle: '#c82828' }
  },
  {
    id: 'ciguena', nombre: 'Cigüeña blanca', cientifico: 'Ciconia ciconia', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Clac-clac-clac-clac!»',
    descripcion: 'No canta con la garganta: saluda echando la cabeza hacia atrás y entrechocando su largo pico rojo (crotoreo).',
    curiosidad: 'Sus enormes nidos de ramas sobre campanarios pueden usarse durante décadas y superar los doscientos kilos.',
    cantoSynth: { base: 920, notas: [1.0, 0.96, 1.04, 0.94, 1.02, 0.92], dur: 0.06, pausa: 0.07, tipo: 'square', vib: 2, rep: 3 },
    paleta: { cuerpo: '#f6f6f2', pecho: '#ffffff', ala: '#1e2226', pico: '#d83828', cresta: false }
  },
  {
    id: 'martin', nombre: 'Martín pescador', cientifico: 'Alcedo atthis', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Chíi-ii! ¡Chíi-ii!»',
    descripcion: 'Silbido agudo, limpio y veloz como una flecha cuando pasa rasando la superficie de ríos y acequias.',
    curiosidad: 'Su azul eléctrico metalizado y pecho naranja lo convierten en una joya viviente junto al agua clara.',
    cantoSynth: { base: 4400, notas: [[1.04, 0.96], [1.08, 0.95]], dur: 0.18, pausa: 0.18, tipo: 'sine', vib: 8, rep: 3 },
    paleta: { cuerpo: '#1a7ca8', pecho: '#d86e28', ala: '#146288', pico: '#282624', cresta: false }
  },
  {
    id: 'buho_real', nombre: 'Búho real', cientifico: 'Bubo bubo', familia: 'estrigidos', habitat: 'nocturno',
    onomatopeya: '«¡Úu-ho… úu-ho!»',
    descripcion: 'Ulular potentísimo, muy grave y pausado de dos sílabas que se oye a kilómetros en barrancos y sierras.',
    curiosidad: 'Es la mayor rapaz nocturna de Europa, con grandes penachos como orejas y unos ojos naranja intenso.',
    cantoSynth: { base: 340, notas: [[1.05, 0.88]], dur: 0.45, pausa: 0.75, tipo: 'sine', vib: 3, rep: 3 },
    paleta: { cuerpo: '#8c623c', pecho: '#c8a06e', ala: '#624226', pico: '#2a2624', cresta: true }
  },
  /* ===================== AMPLIACIÓN II (hasta 60 especies) ===================== */
  {
    id: 'cotorra', nombre: 'Cotorra argentina', cientifico: 'Myiopsitta monachus', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«¡Chrak-chrak-kríi!»',
    descripcion: 'Cháchara ruidosa, áspera y en bandos muy bulliciosos alrededor de palmeras y parques urbanos.',
    curiosidad: 'Es la única cotorra que construye enormes nidos comunales de ramas con varias entradas en lo alto de palmeras y pinos.',
    cantoSynth: { base: 2200, notas: [1.1, 0.9, 1.15, 0.88, 1.12], dur: 0.14, pausa: 0.08, tipo: 'sawtooth', vib: 26, rep: 2 },
    paleta: { cuerpo: '#4c9c3a', pecho: '#c8cfd4', ala: '#387e2e', pico: '#d8b47c', cresta: false }
  },
  {
    id: 'avion_comun', nombre: 'Avión común', cientifico: 'Delichon urbicum', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«¡Prrit-prrit!»',
    descripcion: 'Llamada seca y vibrante mientras gira en círculos sobre plazas y tejados atrapando insectos al vuelo.',
    curiosidad: 'Se distingue de la golondrina por su mancha blanca brillante en el obispillo y sus nidos cerrados de barro con un pequeño orificio arriba.',
    cantoSynth: { base: 3350, notas: [[1.0, 1.18], [0.95, 1.16], [1.05, 1.2]], dur: 0.12, pausa: 0.1, tipo: 'triangle', vib: 24, rep: 3 },
    paleta: { cuerpo: '#1f2e48', pecho: '#ffffff', ala: '#162034', pico: '#222', cresta: false }
  },
  {
    id: 'papamoscas', nombre: 'Papamoscas gris', cientifico: 'Muscicapa striata', familia: 'cantoras', habitat: 'parque',
    onomatopeya: '«Tsii… tsit-tsit»',
    descripcion: 'Notas finísimas, agudas y algo apagadas que emite desde una rama despejada entre vuelo y vuelo.',
    curiosidad: 'Caza insectos saliendo disparado desde su posadero y regresando siempre a la misma rama tras dar una pirueta en el aire.',
    cantoSynth: { base: 4500, notas: [1.02, 0.96, 1.08, 0.92], dur: 0.14, pausa: 0.16, tipo: 'sine', vib: 10, rep: 2 },
    paleta: { cuerpo: '#8c8678', pecho: '#e6e2d8', ala: '#6e685c', pico: '#3c3834', cresta: false }
  },
  {
    id: 'agateador', nombre: 'Agateador europeo', cientifico: 'Certhia brachydactyla', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Tít-tít-titirí-ti!»',
    descripcion: 'Frase breve, aguda y saltarina repetida con regularidad mientras trepa en espiral por la corteza de los pinos.',
    curiosidad: 'Sube por los troncos apoyándose en su cola rígida y con su pico fino y curvo extrae insectos escondidos en las grietas.',
    cantoSynth: { base: 4600, notas: [1.0, 1.04, 1.16, 1.08, 0.94], dur: 0.1, pausa: 0.05, tipo: 'sine', vib: 14, rep: 3 },
    paleta: { cuerpo: '#8c6c4c', pecho: '#f0ece2', ala: '#6e5034', pico: '#4a3c2e', cresta: false }
  },
  {
    id: 'trepador', nombre: 'Trepador azul', cientifico: 'Sitta europaea', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Tuit-tuit-tuit-tuit!»',
    descripcion: 'Silbidos claros, metálicos y ascendentes que retumban con mucha fuerza en bosques maduros y arboledas.',
    curiosidad: 'Es el único pájaro europeo capaz de bajar cabeza abajo por un tronco con total facilidad sin apoyarse en la cola.',
    cantoSynth: { base: 2450, notas: [[0.9, 1.2], [0.9, 1.2], [0.9, 1.2], [0.9, 1.2]], dur: 0.16, pausa: 0.1, tipo: 'sine', vib: 6, rep: 2 },
    paleta: { cuerpo: '#4c769c', pecho: '#d89a5c', ala: '#385c7c', pico: '#2c3034', cresta: false }
  },
  {
    id: 'picapinos', nombre: 'Pico picapinos', cientifico: 'Dendrocopos major', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«¡Kik! … trrrrrrr»',
    descripcion: 'Un golpe seco y cortante («¡kik!») acompañado en primavera por un tamborileo rapidísimo sobre ramas huecas.',
    curiosidad: 'Su tamborileo no busca comida: es su manera de marcar territorio y llamar a la pareja golpeando hasta veinte veces por segundo.',
    cantoSynth: { base: 2900, notas: [1.05, 1.0, 1.02, 0.98], dur: 0.08, pausa: 0.18, tipo: 'triangle', vib: 12, rep: 3 },
    paleta: { cuerpo: '#1e2024', pecho: '#f2f0e8', ala: '#222428', pico: '#3c4044', cresta: false, detalle: '#cc2424' }
  },
  {
    id: 'capirotada', nombre: 'Curruca capirotada', cientifico: 'Sylvia atricapilla', familia: 'cantoras', habitat: 'bosque',
    onomatopeya: '«Tiu-liu-tiu-li-láa»',
    descripcion: 'Arranca con un murmullo rápido y estalla en flautas ricas y dulces muy parecidas a las del mirlo, pero más agudas.',
    curiosidad: 'El macho luce una boina negra impecable en la coronilla y la hembra lleva exactamente la misma boina, pero de color castaño rojizo.',
    cantoSynth: { base: 2700, notas: [[0.95, 1.15], [1.18, 0.92], [1.0, 1.26], [1.2, 0.95]], dur: 0.15, pausa: 0.06, tipo: 'sine', vib: 12, rep: 2 },
    paleta: { cuerpo: '#7d8286', pecho: '#d4d8da', ala: '#5c6266', pico: '#3a3a3c', cresta: false }
  },
  {
    id: 'pardillo', nombre: 'Pardillo común', cientifico: 'Linaria cannabina', familia: 'fringilidos', habitat: 'monte',
    onomatopeya: '«Chic-chic… tui-tui»',
    descripcion: 'Gorjeo ligero, chispeante y musical mezclado con reclamos secos en vuelo ondulado sobre barbechos y almendros.',
    curiosidad: 'En primavera el macho estrena un pecho y una frente rojo carmesí muy vivos que desaparecen con la muda de otoño.',
    cantoSynth: { base: 3300, notas: [1.0, 1.15, 0.95, 1.22, 1.08, 0.92], dur: 0.1, pausa: 0.05, tipo: 'sine', vib: 18, rep: 3 },
    paleta: { cuerpo: '#8c6244', pecho: '#c84248', ala: '#6e4c34', pico: '#66605c', cresta: false }
  },
  {
    id: 'alcaudon', nombre: 'Alcaudón común', cientifico: 'Lanius senator', familia: 'cantoras', habitat: 'monte',
    onomatopeya: '«¡Krék-krék… trirí!»',
    descripcion: 'Reclamo áspero desde lo alto de un almendro o poste, seguido en primavera de un canto parlanchín que imita a otras aves.',
    curiosidad: 'Caza insectos grandes y lagartijas con su pico ganchudo y a veces los ensarta en espinos como despensa.',
    cantoSynth: { base: 2600, notas: [[1.05, 0.88], [1.18, 0.96], [0.95, 1.24]], dur: 0.16, pausa: 0.1, tipo: 'sawtooth', vib: 22, rep: 2 },
    paleta: { cuerpo: '#26282c', pecho: '#f6f4ee', ala: '#222428', pico: '#2c2c2e', cresta: false, detalle: '#b04824' }
  },
  {
    id: 'cogujada', nombre: 'Cogujada común', cientifico: 'Galerida cristata', familia: 'cantoras', habitat: 'monte',
    onomatopeya: '«¡Di-di-dríi-u!»',
    descripcion: 'Silbido dulce y melancólico de tres o cuatro notas que lanza desde el suelo de caminos rurales o subiendo al cielo.',
    curiosidad: 'Su cresta puntiaguda y su costumbre de caminar confiada por las orillas de caminos y eras la hacen inconfundible.',
    cantoSynth: { base: 2850, notas: [0.95, 1.08, [1.24, 0.94]], dur: 0.18, pausa: 0.08, tipo: 'sine', vib: 10, rep: 3 },
    paleta: { cuerpo: '#9e886c', pecho: '#dcd0be', ala: '#7e6a50', pico: '#6e5c48', cresta: true }
  },
  {
    id: 'triguero', nombre: 'Triguero', cientifico: 'Emberiza calandra', familia: 'cantoras', habitat: 'monte',
    onomatopeya: '«Tic-tic-tsirrrrrík»',
    descripcion: 'Empieza con dos golpes metálicos y remata con un tintineo acelerado idéntico a un manojo de llaves agitándose.',
    curiosidad: 'Canta horas enteras posado en lo más visible de un cable, un cardo alto o un almendro al borde del sembrado.',
    cantoSynth: { base: 4200, notas: [1.0, 1.0, 1.05, 1.12, 1.18, 1.08, 0.96], dur: 0.07, pausa: 0.03, tipo: 'triangle', vib: 32, rep: 3 },
    paleta: { cuerpo: '#9a8466', pecho: '#ded4c2', ala: '#7a664c', pico: '#c4a874', cresta: false }
  },
  {
    id: 'buitre', nombre: 'Buitre leonado', cientifico: 'Gyps fulvus', familia: 'rapaces', habitat: 'monte',
    onomatopeya: '«¡Grrrr-hssss!»',
    descripcion: 'Generalmente silencioso en las alturas; en los posaderos emite gruñidos graves y bufidos roncos.',
    curiosidad: 'Con más de dos metros y medio de envergadura, aprovecha las corrientes térmicas del sol para recorrer decenas de kilómetros sin dar un aletazo.',
    cantoSynth: { base: 420, notas: [[1.05, 0.78], [0.95, 0.72]], dur: 0.42, pausa: 0.35, tipo: 'sawtooth', vib: 28, rep: 2 },
    paleta: { cuerpo: '#b89464', pecho: '#d6bc92', ala: '#4a3a2c', pico: '#c4b898', cresta: false }
  },
  {
    id: 'aguila_real', nombre: 'Águila real', cientifico: 'Aquila chrysaetos', familia: 'rapaces', habitat: 'monte',
    onomatopeya: '«¡Ki-ak! ¡Ki-ak!»',
    descripcion: 'Gañido breve, agudo y claro que resuena entre los cortados rocosos de las grandes sierras españolas.',
    curiosidad: 'Su vista es varias veces más aguda que la humana y los adultos lucen plumas doradas brillantes en la nuca.',
    cantoSynth: { base: 2350, notas: [[1.18, 0.86], [1.14, 0.84]], dur: 0.24, pausa: 0.34, tipo: 'triangle', vib: 10, rep: 2 },
    paleta: { cuerpo: '#5c422c', pecho: '#6e5036', ala: '#44301e', pico: '#c8a63c', cresta: false, detalle: '#c89a44' }
  },
  {
    id: 'chova', nombre: 'Chova piquirroja', cientifico: 'Pyrrhocorax pyrrhocorax', familia: 'corvidos', habitat: 'monte',
    onomatopeya: '«¡Chí-aa! ¡Chí-aa!»',
    descripcion: 'Llamada nasal, brillante y sonora que lanzan en acrobacias aéreas junto a barrancos y castillos en sierra.',
    curiosidad: 'Inconfundible por su plumaje negro brillante y su largo pico curvo y patas de color rojo coral.',
    cantoSynth: { base: 1850, notas: [[1.15, 0.88], [1.18, 0.86]], dur: 0.24, pausa: 0.28, tipo: 'sawtooth', vib: 14, rep: 2 },
    paleta: { cuerpo: '#1b1e24', pecho: '#22262e', ala: '#14171c', pico: '#d83028', cresta: false }
  },
  {
    id: 'ciguenuela', nombre: 'Cigüeñuela común', cientifico: 'Himantopus himantopus', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Kik-kik-kik-kik!»',
    descripcion: 'Ladrido agudo, insistente y nasal con el que avisa si alguien se acerca a la orilla de salinas y marismas.',
    curiosidad: 'Tiene las patas rosadas proporcionalmente más largas de casi todas las aves respecto a su cuerpo blanco y negro.',
    cantoSynth: { base: 2750, notas: [1.04, 1.0, 1.06, 0.98, 1.04], dur: 0.11, pausa: 0.12, tipo: 'triangle', vib: 16, rep: 2 },
    paleta: { cuerpo: '#1f2328', pecho: '#ffffff', ala: '#1a1e22', pico: '#262626', cresta: false }
  },
  {
    id: 'focha', nombre: 'Focha común', cientifico: 'Fulica atra', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Kóuk! ¡Pix!»',
    descripcion: 'Llamadas secas y explosivas sobre lagunas y charcas mientras nada cabeceando rítmicamente.',
    curiosidad: 'Totalmente negra excepto el pico y el escudete blanco brillante en la frente; sus dedos tienen lóbulos anchos para nadar.',
    cantoSynth: { base: 1950, notas: [[1.12, 0.82], [1.08, 0.84]], dur: 0.16, pausa: 0.3, tipo: 'triangle', vib: 8, rep: 3 },
    paleta: { cuerpo: '#262a30', pecho: '#32363c', ala: '#1c2026', pico: '#f6f6f2', cresta: false }
  },
  {
    id: 'azulon', nombre: 'Ánade azulón', cientifico: 'Anas platyrhynchos', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Cuac-cuac-cuac!»',
    descripcion: 'El clásico graznido sonoro y descendente de la hembra en estanques, ríos y parques; el macho emite un silbido suave.',
    curiosidad: 'Es el pato silvestre más común de Europa y el antepasado de casi todos los patos domésticos; el macho luce cabeza verde esmeralda.',
    cantoSynth: { base: 720, notas: [[1.08, 0.92], [1.02, 0.88], [0.96, 0.84]], dur: 0.22, pausa: 0.12, tipo: 'sawtooth', vib: 18, rep: 2 },
    paleta: { cuerpo: '#7d8286', pecho: '#6e422e', ala: '#54668c', pico: '#e6c22e', cresta: false, detalle: '#1e6e44' }
  },
  {
    id: 'somormujo', nombre: 'Somormujo lavanco', cientifico: 'Podiceps cristatus', familia: 'acuaticas', habitat: 'costa',
    onomatopeya: '«¡Krrrk-krrrk-krrrk!»',
    descripcion: 'Reclamo grave, vibrante y sonoro que cruza las aguas tranquilas de embalses y albuferas en primavera.',
    curiosidad: 'Famoso por su elegante baile nupcial sobre el agua y por llevar a sus polluelos a cuestas entre las plumas de la espalda.',
    cantoSynth: { base: 860, notas: [[1.05, 0.88], [1.02, 0.86], [0.98, 0.84]], dur: 0.24, pausa: 0.16, tipo: 'sawtooth', vib: 28, rep: 2 },
    paleta: { cuerpo: '#6c5a48', pecho: '#f8f8f4', ala: '#4c3e30', pico: '#c8725a', cresta: true, detalle: '#b85c28' }
  }
  /* Ampliar aquí hasta 100 especies siguiendo el mismo formato. */
];
