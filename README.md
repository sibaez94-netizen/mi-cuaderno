# Mi cuaderno · versión 2.0

> Para seguir desarrollando con un agente (Antigravity, etc.), empieza por `AGENTS.md` y `docs/ESTADO.md`.

PWA offline para tablet Android. Contenido: lanzador, «Mi rato de hoy» (calentamiento, diez palabras, protocolo de referencia, reto que rota cada día entre todas las apps y recuerdo diferido), **Paso a Paso** (24 protocolos, 3 modos), **La Cesta** (presupuesto, cesta con estimación, reajuste, recuerdo en el puesto, vuelta con monedas, práctica e historial), **Chispa** (6 ejercicios mentales), **Cuaderno de Plantas** (36 especies mediterráneas, lupa por toque, usos, estaciones, herbario y «Nuestro jardín»), **Cantos de Aves** (32 especies mediterráneas, onda sonora, Coro del bosque, cuaderno de campo y «Nuestros paseos»), **Refranero** (48 refranes y 32 grupos de palabra intrusa), **Sonidos de Época** (24 recuerdos sonoros y «Nuestro álbum») y **Panel del cuidador completo** (descarga offline de fotos y cantos, tendencias 30/90 días, línea base robusta, curva de aprendizaje e informe imprimible para el neurólogo).

## Publicar en GitHub Pages
1. Crea un repositorio nuevo (por ejemplo `mi-cuaderno`) y sube todo el contenido de esta carpeta a la raíz.
2. Settings › Pages › Source: «Deploy from a branch», rama `main`, carpeta `/ (root)`.
3. A los 1–2 minutos estará en `https://TU-USUARIO.github.io/mi-cuaderno/`.

## Instalar en la tablet
1. Abre esa dirección en Chrome con wifi.
2. Menú ⋮ › «Añadir a pantalla de inicio» › Instalar.
3. Ábrela una vez con wifi y entra al Panel del cuidador › «Contenido offline» para descargar las fotos de Wikimedia Commons y los cantos reales de xeno-canto. A partir de ahí funciona al 100 % sin conexión.
4. Recomendado: Ajustes de Android › Seguridad › «Fijar aplicaciones», para que no se salga sin querer.
5. Voz: Ajustes › Idiomas › Salida de texto a voz › Motor de Google › Instalar datos de voz › Español (España).

## Panel del cuidador
Mantén pulsado 3 segundos el título «Mi cuaderno». PIN inicial: 1234 (cámbialo).

## Actualizar
Sube los archivos nuevos y cambia `VERSION` en `sw.js`. La tablet se actualiza sola la próxima vez que tenga wifi; los datos se conservan.

## Ampliar contenido
- `js/data/frutas.js`: catálogo de frutas con temporada y precio orientativo.
- `js/data/protocolos.js`: cada protocolo lleva sus pasos con requisitos (`req`). No cambies los cuatro marcados como `referencia: true`.
- `js/data/plantas.js`, `js/data/aves.js`, `js/data/refranero.js`, `js/data/epoca.js`: catálogos comentados listos para ampliar hasta 100 fichas por app.

## Marcas (versión 2.0)
- **Mi cuaderno**: el lanzador y «Mi rato de hoy». Pizarra con pestañas de colores.
- **Paso a Paso**: oficio, campo y casa. Lacre y pergamino; títulos en Fraunces.
- **La Cesta**: la fruta del domingo. Toldo verde de puesto; títulos en Bree Serif.
- **Chispa**: gimnasio de la mente. Verde azulado y destello amarillo; títulos en Sora.
- **Cuaderno de Plantas**: flora mediterránea y jardín. Verde oliva y terracota; títulos en Fraunces.
- **Cantos de Aves**: pájaros del campo y la costa. Azul pizarra y ocre; títulos en Fraunces.
- **Refranero**: sabiduría y palabras de la tierra. Ocre teja y dorado; títulos en Bree Serif.
- **Sonidos de Época**: recuerdos y álbum familiar. Ciruela y latón; títulos en Fraunces.

Texto general en Lexend. Las fuentes están en `fonts/` y funcionan sin conexión. Logotipos e ilustraciones en `js/core/marca.js`.
