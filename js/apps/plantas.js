/* =====================================================================
   SUB-APP · CUADERNO DE PLANTAS (marca: plantas)
   Detalle visual con lupa por toque, «¿Para qué sirvo?», Reto de las
   estaciones y Herbario + «Nuestro jardín» (fotos propias).
   ===================================================================== */
window.Plantas = (() => {
  const APP = 'plantas';
  const vista = (h, c) => UI.vista(h, c, 'plantas');
  const { $, esc, barajar } = UI;
  let ultimaId = null;

  /* Iconos sensoriales SVG propios (sin emojis) */
  const ICO = {
    aroma: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 19c0-3 2-4 2-7s-2-4-2-7M14 19c0-3 2-4 2-7s-2-4-2-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    luz: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.2 2.2M16.8 16.8L19 19M19 5l-2.2 2.2M7.2 16.8L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    riego: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c4 6 6.5 9.2 6.5 12.2a6.5 6.5 0 1 1-13 0C5.5 12.2 8 9 12 3z" fill="currentColor"/></svg>',
    flor: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="6" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="18" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
  };

  /* Ilustración botánica SVG de respaldo (vista general y primer plano detalle) */
  function dibujoPlanta(p, detalle = false) {
    const s = p.svg || { forma: 'oval', hoja: '#3f6230', flor: '#c26a2e', fruto: '#7a5230' };
    const bg = detalle ? '#ede9da' : '#f4f2e8';
    const H = s.hoja, F = s.flor, R = s.fruto;
    if (detalle) {
      let motivo = '';
      switch (s.forma) {
        case 'agujas': case 'pino':
          motivo = `<path d="M20 110L140 28" stroke="#6a5236" stroke-width="7" stroke-linecap="round"/>
            ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${38 + i * 15} ${98 - i * 10}l-18-26M${38 + i * 15} ${98 - i * 10}l26 14" stroke="${H}" stroke-width="4.5" stroke-linecap="round"/>`).join('')}
            <circle cx="84" cy="54" r="10" fill="${F}"/><circle cx="106" cy="40" r="8" fill="${F}"/>`;
          break;
        case 'espiga':
          motivo = `<path d="M80 124V22" stroke="${H}" stroke-width="5" stroke-linecap="round"/>
            ${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${68 + (i % 2) * 24}" cy="${30 + i * 14}" rx="12" ry="7" fill="${F}" transform="rotate(${i % 2 ? 25 : -25} ${68 + (i % 2) * 24} ${30 + i * 14})"/>`).join('')}`;
          break;
        case 'margarita': case 'flor_estrella': case 'hibisco': case 'rosa':
          motivo = `<circle cx="80" cy="68" r="42" fill="${H}" opacity=".18"/>
            ${Array.from({ length: s.forma === 'margarita' ? 10 : 6 }, (_, i) => `<ellipse cx="80" cy="36" rx="${s.forma === 'margarita' ? 8 : 15}" ry="24" fill="${s.forma === 'margarita' ? '#ffffff' : F}" stroke="#d8cfc0" stroke-width="1" transform="rotate(${i * (s.forma === 'margarita' ? 36 : 60)} 80 68)"/>`).join('')}
            <circle cx="80" cy="68" r="14" fill="${s.forma === 'margarita' ? F : '#e5b838'}"/>`;
          break;
        case 'citrico': case 'fruto_rojo': case 'nispero': case 'huerta': case 'bellota':
          motivo = `<path d="M22 36c34-6 78-4 116 14" stroke="#5b432b" stroke-width="6" fill="none" stroke-linecap="round"/>
            <ellipse cx="52" cy="48" rx="26" ry="13" fill="${H}" transform="rotate(-24 52 48)"/>
            <ellipse cx="114" cy="48" rx="24" ry="12" fill="${H}" transform="rotate(22 114 48)"/>
            <circle cx="82" cy="82" r="30" fill="${R}"/><ellipse cx="72" cy="70" rx="8" ry="5" fill="#fff" opacity=".28" transform="rotate(-25 72 70)"/>
            <circle cx="120" cy="86" r="11" fill="${F}" opacity=".9"/>`;
          break;
        case 'vaina':
          motivo = `<path d="M36 22c6 36 26 70 80 86" fill="none" stroke="${R}" stroke-width="18" stroke-linecap="round"/>
            <path d="M40 28c6 32 24 62 72 78" fill="none" stroke="#6f412c" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
            <ellipse cx="116" cy="40" rx="22" ry="14" fill="${H}"/><ellipse cx="92" cy="34" rx="18" ry="11" fill="${H}" opacity=".85"/>`;
          break;
        case 'aloe': case 'espada': case 'cinta':
          motivo = `<path d="M52 126L76 16l28 110z" fill="${H}"/>
            <path d="M62 126L78 36l16 90z" fill="#e6edd8" opacity="${s.forma === 'cinta' ? '.75' : '.2'}"/>
            <path d="M30 126L56 44l18 82z" fill="${H}" opacity=".85"/><path d="M90 126l20-76 22 76z" fill="${H}" opacity=".85"/>`;
          break;
        default:
          motivo = `<path d="M26 112C34 52 72 22 132 24c-6 58-42 92-106 88z" fill="${H}"/>
            <path d="M26 112L126 30" stroke="#e8f0df" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M54 88l2-26M78 68l4-24M102 48l2-18M60 84l26 4M84 64l24 4" stroke="#e8f0df" stroke-width="2" stroke-linecap="round" opacity=".8"/>
            <circle cx="118" cy="96" r="14" fill="${F}"/><circle cx="102" cy="108" r="10" fill="${R}"/>`;
      }
      return `<svg viewBox="0 0 160 132" aria-hidden="true"><rect width="160" height="132" fill="${bg}"/>${motivo}</svg>`;
    }

    /* Vista general de la planta */
    let cuerpo = '';
    if (['arbol_olivo', 'vaina', 'pino', 'bellota', 'cipres', 'lobulada', 'palma', 'arbol_ancho', 'citrico', 'flor_arbol', 'fruto_rojo', 'nispero'].includes(s.forma)) {
      if (s.forma === 'cipres') {
        cuerpo = `<rect x="75" y="92" width="10" height="28" fill="#6b4a30"/><path d="M80 12c18 28 24 62 16 88H64c-8-26-2-60 16-88z" fill="${H}"/>`;
      } else if (s.forma === 'palma') {
        cuerpo = `<path d="M76 120c2-24 2-46 4-66h8c-2 20-2 42 0 66z" fill="#8a6844"/>
          ${[-65, -35, -8, 18, 45, 72].map(a => `<path d="M82 54c18-18 36-18 52-6-18 2-34 8-52 6z" fill="${H}" transform="rotate(${a} 82 54)"/>`).join('')}
          <circle cx="88" cy="62" r="5" fill="${R}"/><circle cx="76" cy="64" r="5" fill="${R}"/>`;
      } else {
        cuerpo = `<path d="M74 120c2-18 2-30-4-42h20c-6 12-6 24-4 42z" fill="#6e4c32"/>
          <circle cx="80" cy="54" r="34" fill="${H}"/><circle cx="56" cy="64" r="22" fill="${H}"/><circle cx="104" cy="64" r="22" fill="${H}"/>
          <circle cx="66" cy="48" r="6" fill="${R}"/><circle cx="94" cy="52" r="6" fill="${R}"/><circle cx="78" cy="68" r="6" fill="${R}"/>
          <circle cx="84" cy="40" r="4.5" fill="${F}"/><circle cx="62" cy="66" r="4.5" fill="${F}"/>`;
      }
    } else if (['aloe', 'espada', 'cinta'].includes(s.forma)) {
      cuerpo = `<path d="M52 106h56l-6 18H58z" fill="#b86b42"/>
        <path d="M80 106L66 28l14 40 14-40z" fill="${H}"/><path d="M74 106L42 44l30 34z" fill="${H}" opacity=".9"/>
        <path d="M86 106l32-62-30 34z" fill="${H}" opacity=".9"/>
        ${s.forma === 'cinta' ? '<path d="M80 106L74 34l6 34 6-34z" fill="#f6f7ec" opacity=".8"/>' : ''}`;
    } else {
      cuerpo = `<path d="M40 118h80" stroke="#c8bfa8" stroke-width="4" stroke-linecap="round"/>
        <path d="M80 116V52M80 94L52 72M80 86l28-20" stroke="${H}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="52" cy="70" rx="18" ry="10" fill="${H}" transform="rotate(-24 52 70)"/>
        <ellipse cx="108" cy="66" rx="18" ry="10" fill="${H}" transform="rotate(24 108 66)"/>
        <ellipse cx="62" cy="92" rx="15" ry="9" fill="${H}" transform="rotate(-14 62 92)"/>
        <ellipse cx="98" cy="90" rx="15" ry="9" fill="${H}" transform="rotate(14 98 90)"/>
        <circle cx="80" cy="42" r="14" fill="${F}"/><circle cx="56" cy="52" r="10" fill="${F}"/><circle cx="104" cy="50" r="10" fill="${F}"/>
        <circle cx="80" cy="42" r="5" fill="#f3d250"/>`;
    }
    return `<svg viewBox="0 0 160 132" aria-hidden="true"><rect width="160" height="132" fill="${bg}"/>${cuerpo}</svg>`;
  }

  /* Carga catálogo base + plantas de «Nuestro jardín» */
  async function todas() {
    const propias = await DB.get('plantas:propias', []);
    return [...PLANTAS, ...propias];
  }

  async function porId(id) {
    return (await todas()).find(p => p.id === id) || null;
  }

  async function renderFoto(el, planta, tipo = 'full') {
    const clave = `planta:${planta.id}:${tipo}`;
    const m = await Medios.obtener(clave);
    if (m && m.url) {
      el.innerHTML = `<img src="${m.url}" alt="${esc(planta.nombre)}">${m.autor ? `<span class="credito">${esc(m.autor)}${m.licencia ? ' · ' + esc(m.licencia) : ''}</span>` : ''}`;
      return m;
    }
    el.innerHTML = dibujoPlanta(planta, tipo === 'detail');
    return null;
  }

  async function selladas() {
    let n = 0;
    for (const p of await todas()) if ((await Adapt.item(APP, p.id)).limpias >= Adapt.SELLO) n++;
    return n;
  }

  /* =================== PORTADA =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const lista = await todas();
    const s = await selladas();
    const nJardin = lista.filter(p => p.categoria === 'jardin').length;
    const m = vista(`${UI.cab({ etiqueta: `Cuaderno de Plantas · ${s} de ${lista.length} con sello`, titulo: 'Cuaderno de Plantas', boton: 'Inicio' })}
      <div class="zona rejilla-2x2">
        <button class="tile bloque" type="button" data-m="detalle" style="--bloque:#3f6230">
          <span class="tile-ilu">${Marca.ESCENA.planta_detalle}</span>
          <span class="tile-txt"><span class="ac-t">Detalle visual</span><span class="ac-s">Estudie varias plantas, examine un primer plano con lupa y reconózcala.</span></span>
        </button>
        <button class="tile bloque" type="button" data-m="uso" style="--bloque:#c26a2e">
          <span class="tile-ilu">${Marca.ESCENA.planta_uso}</span>
          <span class="tile-txt"><span class="ac-t">¿Para qué sirvo?</span><span class="ac-s">Reconozca cada planta por su aroma o su uso tradicional.</span></span>
        </button>
        <button class="tile bloque" type="button" data-m="estaciones" style="--bloque:#6e7a30">
          <span class="tile-ilu">${Marca.ESCENA.planta_estacion}</span>
          <span class="tile-txt"><span class="ac-t">Reto de las estaciones</span><span class="ac-s">Asocie cada fruto, flor o cambio estacional con su planta.</span></span>
        </button>
        <button class="tile bloque" type="button" data-m="herbario" style="--bloque:#7a5230">
          <span class="tile-ilu">${Marca.ESCENA.planta_herbario}</span>
          <span class="tile-txt"><span class="ac-t">Herbario y Nuestro jardín</span><span class="ac-s">Consulte las ${lista.length} fichas${nJardin ? ` (${nJardin} de casa)` : ''} o añada una planta propia.</span></span>
        </button>
      </div>`);
    $('.salir', m).onclick = App.inicio;
    $('[data-m="detalle"]', m).onclick = () => elegirDetalle();
    $('[data-m="uso"]', m).onclick = () => modoUso({});
    $('[data-m="estaciones"]', m).onclick = () => modoEstaciones({});
    $('[data-m="herbario"]', m).onclick = () => herbario('todas', 0);
  }

  /* Selector rápido antes de Detalle visual (tamaño 3/4/5 y categoría) */
  async function elegirDetalle() {
    const lista = await todas();
    let n = await DB.get('plantas:tam', 3);
    let cat = await DB.get('plantas:cat', 'todas');
    const cats = [['todas', 'Todas'], ...Object.entries(CAT_PLANTAS).filter(([k]) => lista.some(p => p.categoria === k)).map(([k, v]) => [k, v.nombre])];
    const m = vista(`${UI.cab({ etiqueta: 'Cuaderno de Plantas · Detalle visual', titulo: 'Prepare la ronda', boton: 'Volver' })}
      <div class="zona config-ronda">
        <section class="cfg-bloque">
          <h2>¿Cuántas plantas por ronda?</h2>
          <div class="cfg-chips">${[3, 4, 5].map(k => `<button class="boton suave chip${n === k ? ' on' : ''}" type="button" data-n="${k}">${k} plantas</button>`).join('')}</div>
        </section>
        <section class="cfg-bloque">
          <h2>Categoría</h2>
          <div class="cfg-chips">${cats.map(([k, nom]) => `<button class="boton suave chip${cat === k ? ' on' : ''}" type="button" data-c="${k}">${esc(nom)}</button>`).join('')}</div>
        </section>
        <div class="cfg-pie"><button class="boton grande empezar" type="button">Empezar ronda</button></div>
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
      n = +b.dataset.n; DB.set('plantas:tam', n);
      m.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('on', x === b));
    });
    m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      cat = b.dataset.c; DB.set('plantas:cat', cat);
      m.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b));
    });
    $('.empezar', m).onclick = () => modoDetalle({ n, cat });
  }

  /* =================== MODO 1: DETALLE VISUAL (3 FASES + LUPA POR TOQUE) =================== */
  async function modoDetalle(ctx = {}) {
    UI.pantallaEncendida(true);
    const lista = await todas();
    const nv = await Adapt.nivel('plantas:detalle', 3, 3, 5);
    const n = ctx.n || nv.n;
    let pool = ctx.cat && ctx.cat !== 'todas' ? lista.filter(p => p.categoria === ctx.cat) : lista;
    if (pool.length < n) pool = lista;

    const objetivo = await Adapt.elegir(APP, pool, ultimaId);
    ultimaId = objetivo.id;
    const distractores = barajar(pool.filter(p => p.id !== objetivo.id)).slice(0, n - 1);
    const grupo = barajar([objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);
    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.categoria, modo: 'plantas_detalle', item_id: objetivo.id,
      distractores: distractores.map(d => d.id), dominio: 'visoespacial', dificultad: n,
      n_opciones: n, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Cuaderno de Plantas';
    const salir = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };

    /* FASE 1: ESTUDIO */
    const m1 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 1 de 3', titulo: 'Observe estas plantas', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona rejilla-estudio" style="--cols:${n <= 3 ? 3 : n}">
        ${grupo.map(p => `<article class="ficha-estudio">
          <div class="foto-caja" data-foto="${p.id}"></div>
          <div class="ficha-body">
            <h3>${esc(p.nombre)}</h3>
            <p class="ficha-desc">${esc(p.descripcion)}</p>
            <div class="sens-fila">
              <span>${ICO.aroma} ${esc(p.sensorial.aroma)}</span>
              <span>${ICO.luz} ${esc(p.sensorial.luz)}</span>
            </div>
          </div>
        </article>`).join('')}
      </div>`, 'tarea');
    UI.consigna(m1, 'Fíjese en la forma de las hojas, las flores y el color. Cuando esté listo, pase al primer plano.', { t: 'Ver detalle', fn: fase2 });
    $('.ahora-no', m1).onclick = salir;
    for (const p of grupo) renderFoto(m1.querySelector(`[data-foto="${p.id}"]`), p, 'full');

    /* FASE 2: PRIMER PLANO CON LUPA POR TOQUE (SIN ARRASTRAR) */
    async function fase2() {
      const m2 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 2 de 3', titulo: 'Examine el detalle', boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona detalle-zona">
          <div class="visor-lupa" tabindex="0" role="button" aria-label="Toque un punto de la imagen para ampliar con la lupa">
            <div class="visor-media"></div>
            <div class="lupa-lente" hidden></div>
          </div>
          <div class="detalle-lado">
            <p class="detalle-pista">Toque cualquier punto de la imagen para acercarlo con la lupa. Puede tocar otros puntos sin arrastrar.</p>
            <button class="boton suave quitar-lupa" type="button" hidden>Quitar lupa</button>
            <button class="boton grande ir-eleccion" type="button">Elegir la planta</button>
          </div>
        </div>`, 'tarea');
      UI.consigna(m2, '¿A qué planta pertenece este primer plano? Toque la imagen si quiere usar la lupa.');
      $('.ahora-no', m2).onclick = salir;
      const visor = $('.visor-lupa', m2);
      const media = $('.visor-media', m2);
      const lente = $('.lupa-lente', m2);
      const btnQuitar = $('.quitar-lupa', m2);
      const fotoReal = await renderFoto(media, objetivo, 'detail');

      visor.addEventListener('click', ev => {
        const rect = visor.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, ev.clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, ev.clientY - rect.top));
        const L = Math.min(156, rect.width * 0.44, rect.height * 0.44);
        const ZOOM = 2.4;
        lente.style.width = lente.style.height = L + 'px';
        lente.style.left = Math.max(4, Math.min(rect.width - L - 4, x - L / 2)) + 'px';
        lente.style.top = Math.max(4, Math.min(rect.height - L - 4, y - L / 2)) + 'px';
        if (fotoReal && fotoReal.url) {
          lente.innerHTML = '';
          lente.style.backgroundImage = `url("${fotoReal.url}")`;
          lente.style.backgroundSize = `${rect.width * ZOOM}px ${rect.height * ZOOM}px`;
          lente.style.backgroundPosition = `${L / 2 - x * ZOOM}px ${L / 2 - y * ZOOM}px`;
        } else {
          lente.style.backgroundImage = 'none';
          lente.innerHTML = `<div class="lupa-svg" style="width:${rect.width}px;height:${rect.height}px;transform:translate(${L / 2 - x * ZOOM}px,${L / 2 - y * ZOOM}px) scale(${ZOOM});transform-origin:0 0">${dibujoPlanta(objetivo, true)}</div>`;
        }
        lente.hidden = false;
        btnQuitar.hidden = false;
      });
      btnQuitar.onclick = () => { lente.hidden = true; btnQuitar.hidden = true; };
      $('.ir-eleccion', m2).onclick = fase3;
    }

    /* FASE 3: ELECCIÓN (SIN DESCRIPCIONES) */
    async function fase3() {
      const m3 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 3 de 3', titulo: '¿Qué planta era?', boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona rejilla-eleccion" style="--cols:${n <= 3 ? 3 : n}">
          ${grupo.map(p => `<button class="carta carta-visual" type="button" data-id="${p.id}">
            <span class="foto-caja" data-foto="${p.id}"></span>
            <span class="cv-nombre">${esc(p.nombre)}</span>
          </button>`).join('')}
        </div>`, 'tarea');
      const cons = UI.consigna(m3, 'Toque la planta a la que pertenecía el primer plano.');
      $('.ahora-no', m3).onclick = salir;
      for (const p of grupo) renderFoto(m3.querySelector(`[data-foto="${p.id}"]`), p, 'full');
      r.vista();
      let resuelta = false;
      m3.querySelectorAll('.carta-visual').forEach(b => b.onclick = async () => {
        if (resuelta) return;
        const id = b.dataset.id;
        if (b.classList.contains('atenuada')) { r.toqueAtenuada(id); return; }
        if (id === objetivo.id) {
          resuelta = true;
          b.classList.add('correcta');
          r.acierto();
          const reg = await r.terminar();
          const prog = await Adapt.registrar(APP, objetivo.id, reg);
          await Adapt.ajustarNivel('plantas:detalle', reg, 3, 3, 5);
          UI.pantallaEncendida(false);
          setTimeout(() => UI.refuerzo({
            titulo: prog.selloNuevo ? 'Sello en el Herbario' : 'Correcto: ' + objetivo.nombre,
            texto: `${objetivo.nombre} (${objetivo.cientifico}).`,
            dato: objetivo.curiosidad, sello: prog.selloNuevo, consultar: consultaPlanta(objetivo),
            acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
              : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otra planta', fn: () => modoDetalle(ctx) }]
          }), 450);
        } else {
          r.error(id, 'visual');
          b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
          cons.poner('Esa no era la del primer plano. Pruebe con otra.', 'aviso');
        }
      });
    }
  }

  /* =================== MODO 2: «¿PARA QUÉ SIRVO?» =================== */
  async function modoUso(ctx = {}) {
    UI.pantallaEncendida(true);
    const lista = await todas();
    const nv = await Adapt.nivel('plantas:uso', 3, 3, 4);
    const objetivo = await Adapt.elegir(APP, lista, ultimaId);
    ultimaId = objetivo.id;
    const distractores = barajar(lista.filter(p => p.id !== objetivo.id)).slice(0, nv.n - 1);
    const opciones = barajar([objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);
    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.categoria, modo: 'plantas_uso', item_id: objetivo.id,
      distractores: distractores.map(d => d.id), dominio: 'memoria_semantica', dificultad: nv.n,
      n_opciones: nv.n, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Cuaderno de Plantas';
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: '¿Para qué sirvo?', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona planta-pregunta">
        <div class="pista-grande"><p>${esc(objetivo.pista_uso)}</p><div class="sens-fila"><span>${ICO.aroma} ${esc(objetivo.sensorial.aroma)}</span><span>${ICO.flor} ${esc(objetivo.sensorial.floracion)}</span></div></div>
        <div class="rejilla-eleccion" style="--cols:${nv.n}">
          ${opciones.map(p => `<button class="carta carta-visual" type="button" data-id="${p.id}">
            <span class="foto-caja" data-foto="${p.id}"></span>
            <span class="cv-nombre">${esc(p.nombre)}</span>
          </button>`).join('')}
        </div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, objetivo.pista_uso, {
      t: 'Una pista', fn: () => { r.ayuda(); cons.poner(`Pertenece a ${CAT_PLANTAS[objetivo.categoria]?.nombre.toLowerCase() || 'nuestro jardín'}. ${objetivo.descripcion}`); }
    });
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };
    for (const p of opciones) renderFoto(m.querySelector(`[data-foto="${p.id}"]`), p, 'full');
    r.vista();
    let fin = false;
    m.querySelectorAll('.carta-visual').forEach(b => b.onclick = async () => {
      if (fin) return;
      const id = b.dataset.id;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(id); return; }
      if (id === objetivo.id) {
        fin = true; b.classList.add('correcta'); r.acierto();
        const reg = await r.terminar();
        const prog = await Adapt.registrar(APP, objetivo.id, reg);
        await Adapt.ajustarNivel('plantas:uso', reg, 3, 3, 4);
        UI.pantallaEncendida(false);
        setTimeout(() => UI.refuerzo({
          titulo: prog.selloNuevo ? 'Sello en el Herbario' : objetivo.nombre,
          texto: objetivo.pista_uso, dato: objetivo.curiosidad, sello: prog.selloNuevo,
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
            : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Siguiente', fn: () => modoUso(ctx) }]
        }), 450);
      } else {
        r.error(id, 'semantica'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Esa planta tiene otro uso. Pruebe otra.', 'aviso');
      }
    });
  }

  /* =================== MODO 3: RETO DE LAS ESTACIONES =================== */
  async function modoEstaciones(ctx = {}) {
    UI.pantallaEncendida(true);
    const lista = (await todas()).filter(p => p.estacion && p.estacion.pista);
    const nv = await Adapt.nivel('plantas:estaciones', 3, 3, 4);
    const objetivo = await Adapt.elegir(APP, lista, ultimaId);
    ultimaId = objetivo.id;
    const distractores = barajar(lista.filter(p => p.id !== objetivo.id)).slice(0, nv.n - 1);
    const opciones = barajar([objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);
    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.categoria, modo: 'plantas_estaciones', item_id: objetivo.id,
      distractores: distractores.map(d => d.id), dominio: 'memoria_semantica', dificultad: nv.n,
      n_opciones: nv.n, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Cuaderno de Plantas';
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: 'Reto de las estaciones', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona planta-pregunta">
        <div class="pista-estacion">
          <div class="foto-caja mini-det" data-det="1"></div>
          <div><p class="etiqueta">Época: ${esc(objetivo.estacion.epoca)}</p><p class="est-pista">${esc(objetivo.estacion.pista)}</p></div>
        </div>
        <div class="rejilla-eleccion" style="--cols:${nv.n}">
          ${opciones.map(p => `<button class="carta carta-visual" type="button" data-id="${p.id}">
            <span class="foto-caja" data-foto="${p.id}"></span>
            <span class="cv-nombre">${esc(p.nombre)}</span>
          </button>`).join('')}
        </div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, `${objetivo.estacion.epoca}: ${objetivo.estacion.pista}`);
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };
    renderFoto($('[data-det]', m), objetivo, 'detail');
    for (const p of opciones) renderFoto(m.querySelector(`[data-foto="${p.id}"]`), p, 'full');
    r.vista();
    let fin = false;
    m.querySelectorAll('.carta-visual').forEach(b => b.onclick = async () => {
      if (fin) return;
      const id = b.dataset.id;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(id); return; }
      if (id === objetivo.id) {
        fin = true; b.classList.add('correcta'); r.acierto();
        const reg = await r.terminar();
        const prog = await Adapt.registrar(APP, objetivo.id, reg);
        await Adapt.ajustarNivel('plantas:estaciones', reg, 3, 3, 4);
        UI.pantallaEncendida(false);
        setTimeout(() => UI.refuerzo({
          titulo: prog.selloNuevo ? 'Sello en el Herbario' : objetivo.nombre,
          texto: `${objetivo.estacion.epoca}: ${objetivo.estacion.pista}`, dato: objetivo.curiosidad, sello: prog.selloNuevo,
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
            : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Siguiente', fn: () => modoEstaciones(ctx) }]
        }), 450);
      } else {
        r.error(id, 'estacion'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Esa no coincide con esa estación. Pruebe otra.', 'aviso');
      }
    });
  }

  /* =================== MODO 4: HERBARIO Y NUESTRO JARDÍN =================== */
  async function herbario(cat = 'todas', pag = 0) {
    const lista = await todas();
    const filtrada = cat === 'todas' ? lista : lista.filter(p => p.categoria === cat);
    const POR_PAG = 6;
    const totalPags = Math.max(1, Math.ceil(filtrada.length / POR_PAG));
    const pActual = Math.max(0, Math.min(totalPags - 1, pag));
    const trozo = filtrada.slice(pActual * POR_PAG, (pActual + 1) * POR_PAG);
    const estados = {};
    for (const p of trozo) estados[p.id] = await Adapt.item(APP, p.id);

    const m = vista(`${UI.cab({ etiqueta: `Herbario · ${filtrada.length} plantas`, titulo: 'Herbario y Nuestro jardín', boton: 'Volver' })}
      <div class="barra-filtros">
        <div class="filtros-scroll">
          ${[['todas', 'Todas'], ...Object.entries(CAT_PLANTAS).map(([k, v]) => [k, v.nombre.split(' ')[0]])].map(([k, nom]) =>
            `<button class="boton suave chip-sm${cat === k ? ' on' : ''}" type="button" data-c="${k}">${esc(nom)}</button>`).join('')}
        </div>
        <button class="boton anadir-jardin" type="button">Añadir de casa</button>
      </div>
      <div class="zona herbario-zona">
        ${trozo.length ? `<div class="rejilla-herbario">${trozo.map(p => {
          const st = estados[p.id];
          return `<button class="carta ficha-herb" type="button" data-id="${p.id}">
            <span class="foto-caja" data-foto="${p.id}"></span>
            <span class="fh-txt"><strong>${esc(p.nombre)}</strong><span class="etiqueta">${esc(CAT_PLANTAS[p.categoria]?.nombre || '')}</span>
            <span class="a-marcas">${st.limpias >= Adapt.SELLO ? '<span class="mini-sello">Sello</span>' : [0, 1, 2].map(i => `<i class="${i < st.limpias ? 'on' : ''}"></i>`).join('')}</span></span>
          </button>`;
        }).join('')}</div>` : '<p class="nota">Aún no hay plantas en «Nuestro jardín». Pulse «Añadir de casa» para guardar la primera con una foto.</p>'}
        ${totalPags > 1 ? `<div class="paginador">
          <button class="boton suave ant" type="button" ${pActual === 0 ? 'disabled' : ''}>Anterior</button>
          <span>Página ${pActual + 1} de ${totalPags}</span>
          <button class="boton suave sig" type="button" ${pActual >= totalPags - 1 ? 'disabled' : ''}>Siguiente</button>
        </div>` : ''}
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => herbario(b.dataset.c, 0));
    $('.anadir-jardin', m).onclick = () => formularioJardin(() => herbario('jardin', 0));
    for (const p of trozo) renderFoto(m.querySelector(`[data-foto="${p.id}"]`), p, 'full');
    m.querySelectorAll('.ficha-herb').forEach(b => b.onclick = async () => {
      const p = await porId(b.dataset.id);
      if (p) abrirFicha(p, () => herbario(cat, pActual));
    });
    if ($('.ant', m)) $('.ant', m).onclick = () => herbario(cat, pActual - 1);
    if ($('.sig', m)) $('.sig', m).onclick = () => herbario(cat, pActual + 1);
  }

  function consultaPlanta(p) {
    return {
      tema: 'Cuaderno de Plantas', titulo: p.nombre,
      contexto: `Planta: ${p.nombre} (${p.cientifico}). Categoría: ${CAT_PLANTAS[p.categoria]?.nombre || ''}. Descripción: ${p.descripcion} Uso: ${p.pista_uso} Curiosidad: ${p.curiosidad}`,
      sugerencias: [
        '¿Cómo se cuida y se poda mejor en el Mediterráneo?',
        '¿Qué plagas o problemas conviene vigilar?',
        'Cuénteme algún uso tradicional o curiosidad más'
      ]
    };
  }

  async function abrirFicha(p, alCerrar) {
    const capa = UI.ventana(`
      <div class="v-cab"><div><p class="etiqueta">${esc(CAT_PLANTAS[p.categoria]?.nombre || '')}${p.cientifico ? ' · ' + esc(p.cientifico) : ''}</p><h2>${esc(p.nombre)}</h2></div></div>
      <div class="ficha-modal">
        <div class="foto-caja modal-foto" data-mf="1"></div>
        <div class="ficha-modal-txt">
          <p>${esc(p.descripcion)}</p>
          <div class="sens-grid">
            <span>${ICO.aroma} <b>Aroma:</b> ${esc(p.sensorial.aroma)}</span>
            <span>${ICO.luz} <b>Luz:</b> ${esc(p.sensorial.luz)}</span>
            <span>${ICO.riego} <b>Riego:</b> ${esc(p.sensorial.riego)}</span>
            <span>${ICO.flor} <b>Floración:</b> ${esc(p.sensorial.floracion)}</span>
          </div>
          <p class="dato"><span class="dato-t">Uso y curiosidad:</span> ${esc(p.pista_uso)} ${esc(p.curiosidad)}</p>
        </div>
      </div>
      <div class="v-voz"></div>`, [{ t: 'Cerrar', fn: alCerrar }]);
    renderFoto($('[data-mf]', capa), p, 'full');
    const vz = $('.v-voz', capa);
    vz.appendChild(Voz.boton(`${p.nombre}. ${p.descripcion} ${p.pista_uso} ${p.curiosidad}`));
    if (window.IA) vz.appendChild(IA.boton(consultaPlanta(p), 'Consultar duda'));
  }

  function formularioJardin(alGuardar) {
    let archivoFull = null, archivoDet = null;
    const capa = UI.ventana(`
      <h2>Añadir a «Nuestro jardín»</h2>
      <div class="form-familiar">
        <label>Nombre de la planta<input type="text" class="f-nombre" placeholder="Ej.: Limonero del patio"></label>
        <label>Descripción o dónde está<input type="text" class="f-desc" placeholder="Ej.: Junto a la valla, da limones todo el año"></label>
        <label>Uso o recuerdo<input type="text" class="f-uso" placeholder="Ej.: Lo plantamos en 2010 y da limones muy jugosos"></label>
        <div class="fila-botones">
          <label class="boton suave">Foto general<input type="file" accept="image/*" capture="environment" class="f-full" hidden></label>
          <label class="boton suave">Foto de detalle (opcional)<input type="file" accept="image/*" capture="environment" class="f-det" hidden></label>
        </div>
        <p class="nota f-estado">Puede hacer la foto con la cámara o elegir una de la galería.</p>
      </div>`,
      [{ t: 'Cancelar', clase: 'suave' }, { t: 'Guardar planta', fn: async () => {
        const nombre = $('.f-nombre', capa).value.trim();
        if (!nombre) { UI.aviso('Escriba el nombre de la planta.'); return; }
        const id = 'jardin_' + Date.now();
        const desc = $('.f-desc', capa).value.trim() || 'Planta de nuestro propio jardín.';
        const uso = $('.f-uso', capa).value.trim() || 'Cuidada en casa con esmero.';
        if (archivoFull) await Medios.guardarFoto(`planta:${id}:full`, archivoFull, { autor: 'Nuestro jardín' });
        if (archivoDet) await Medios.guardarFoto(`planta:${id}:detail`, archivoDet, { autor: 'Nuestro jardín' });
        else if (archivoFull) await Medios.guardarFoto(`planta:${id}:detail`, archivoFull, { autor: 'Nuestro jardín' });
        const propias = await DB.get('plantas:propias', []);
        propias.push({
          id, nombre, cientifico: 'Nuestro jardín', categoria: 'jardin',
          sensorial: { aroma: 'Propio', luz: 'Jardín', riego: 'A mano', floracion: 'De casa' },
          descripcion: desc, pista_uso: uso,
          estacion: { epoca: 'Nuestro jardín', pista: desc },
          curiosidad: uso,
          svg: { forma: 'citrico', hoja: '#3f6230', flor: '#f5efe0', fruto: '#c26a2e' }
        });
        await DB.set('plantas:propias', propias);
        UI.aviso('Planta guardada en Nuestro jardín.');
        alGuardar && alGuardar();
      } }]);
    $('.f-full', capa).onchange = e => { archivoFull = e.target.files[0] || null; if (archivoFull) $('.f-estado', capa).textContent = 'Foto general lista: ' + archivoFull.name; };
    $('.f-det', capa).onchange = e => { archivoDet = e.target.files[0] || null; if (archivoDet) $('.f-estado', capa).textContent = 'Foto de detalle lista: ' + archivoDet.name; };
  }

  function jugar(modo, ctx) {
    if (modo === 'plantas_uso') return modoUso(ctx);
    if (modo === 'plantas_estaciones') return modoEstaciones(ctx);
    return modoDetalle(ctx);
  }

  return { portada, jugar, porId, todas, selladas };
})();
