/* =====================================================================
   SUB-APP · CANTOS DE AVES (marca: aves)
   Memoria de trabajo auditiva en 3 fases:
     Fase 1: Estudio con onda en tiempo real y límite visual de escuchas
     Fase 2: Sonido incógnita (1 ave o 2 simultáneas en «Coro del bosque»)
     Fase 3: Elección sin audio ni texto descriptivo
   + Cuaderno de Campo (sellos dorados e insignias) y «Nuestros paseos».
   Si el audio es sintetizado (sin descargar de xeno-canto ni grabado),
   se registra con medio_provisional: true para no alterar la línea base.
   ===================================================================== */
window.Aves = (() => {
  const APP = 'aves';
  const vista = (h, c) => UI.vista(h, c, 'aves');
  const { $, esc, barajar } = UI;
  const MAX_ESCUCHAS = 3;
  let ultimaId = null;

  /* Ilustración SVG ornitológica de respaldo (distincta por especie/plumaje) */
  function dibujoAve(a) {
    const p = a.paleta || { cuerpo: '#5c7288', pecho: '#d8e0e8', ala: '#384c60', pico: '#d4892a' };
    return `<svg viewBox="0 0 160 120" aria-hidden="true">
      <rect width="160" height="120" fill="#edf2f7"/>
      <path d="M16 96c36-6 82-8 128 0" stroke="#8a7254" stroke-width="5" stroke-linecap="round"/>
      <path d="M68 82l-4 14M82 82l4 14" stroke="#5c4838" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M48 66L18 76l28-22z" fill="${p.ala}"/>
      <ellipse cx="76" cy="64" rx="30" ry="20" fill="${p.cuerpo}"/>
      <path d="M56 68c10 14 34 16 48 0-8 14-36 18-48 0z" fill="${p.pecho}"/>
      <ellipse cx="72" cy="64" rx="22" ry="11" fill="${p.ala}" transform="rotate(-12 72 64)"/>
      <circle cx="104" cy="44" r="14" fill="${p.cuerpo}"/>
      ${p.detalle ? `<circle cx="108" cy="46" r="7" fill="${p.detalle}"/>` : ''}
      ${p.cresta ? `<path d="M96 32l-8-10 12 4 4-10 4 12z" fill="${p.cuerpo}"/>` : ''}
      <path d="M116 42l14 4-14 5z" fill="${p.pico}"/>
      <circle cx="108" cy="41" r="3" fill="#fff"/><circle cx="109" cy="41" r="1.6" fill="#14181d"/>
    </svg>`;
  }

  async function todas() {
    const propias = await DB.get('aves:propias', []);
    return [...AVES, ...propias];
  }

  async function porId(id) {
    return (await todas()).find(a => a.id === id) || null;
  }

  async function renderFoto(el, ave) {
    const m = await Medios.obtener(`ave:${ave.id}:foto`);
    if (m && m.url) {
      el.innerHTML = `<img src="${m.url}" alt="${esc(ave.nombre)}">${m.autor ? `<span class="credito">${esc(m.autor)}${m.licencia ? ' · ' + esc(m.licencia) : ''}</span>` : ''}`;
      return m;
    }
    el.innerHTML = dibujoAve(ave);
    return null;
  }

  async function selladas() {
    let n = 0;
    for (const a of await todas()) if ((await Adapt.item(APP, a.id)).limpias >= Adapt.SELLO) n++;
    return n;
  }

  async function limpiasNormales() {
    return await DB.get('aves:limpias_normal', 0);
  }

  /* =================== PORTADA =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const lista = await todas();
    const s = await selladas();
    const ln = await limpiasNormales();
    const coroActivo = ln >= 3;
    const nPaseos = lista.filter(a => a.habitat === 'paseos').length;

    const m = vista(`${UI.cab({ etiqueta: `Cantos de Aves · ${s} de ${lista.length} con sello`, titulo: 'Cantos de Aves', boton: 'Inicio' })}
      <div class="zona modos">
        <button class="modo" type="button" data-m="normal" style="--bloque:#24577a">
          <span class="m-ilu">${Marca.ESCENA.ave_normal}</span>
          <span class="m-nombre">Escucha normal</span>
          <span class="m-desc">Estudie varios pájaros, oiga un canto incógnita y acierte cuál es.</span>
        </button>
        <button class="modo" type="button" data-m="coro" style="--bloque:#d4892a">
          <span class="m-ilu">${Marca.ESCENA.ave_coro}</span>
          <span class="m-nombre">Coro del bosque</span>
          <span class="m-desc">${coroActivo ? 'Dos aves cantan a la vez: distinga las dos voces.' : `Dos aves a la vez. Se abre tras 3 rondas limpias en Escucha normal (lleva ${ln} de 3).`}</span>
        </button>
        <button class="modo" type="button" data-m="cuaderno" style="--bloque:#3d6b56">
          <span class="m-ilu">${Marca.ESCENA.ave_cuaderno}</span>
          <span class="m-nombre">Cuaderno de Campo</span>
          <span class="m-desc">Explore las ${lista.length} especies${nPaseos ? ` (${nPaseos} de paseos)` : ''}, oiga sus cantos o añada una vista juntos.</span>
        </button>
      </div>`);
    $('.salir', m).onclick = App.inicio;
    $('[data-m="normal"]', m).onclick = () => configurar('normal');
    $('[data-m="coro"]', m).onclick = () => {
      if (!coroActivo) {
        UI.ventana('<h2>Antes conviene calentar el oído</h2><p class="ref-texto">«Coro del bosque» superpone dos cantos a la vez. Complete primero 3 rondas limpias en Escucha normal (lleva ' + ln + ' de 3).</p>',
          [{ t: 'Ir a Escucha normal', fn: () => configurar('normal') }, { t: 'Volver', clase: 'suave' }]);
        return;
      }
      configurar('coro');
    };
    $('[data-m="cuaderno"]', m).onclick = () => cuadernoCampo('todos', 0);
  }

  /* Selector de tamaño, hábitat y familia */
  async function configurar(tipo) {
    const lista = await todas();
    let n = await DB.get('aves:tam', tipo === 'coro' ? 4 : 3);
    if (tipo === 'coro' && n < 4) n = 4;
    let hab = await DB.get('aves:hab', 'todos');
    let fam = await DB.get('aves:fam', 'todas');
    const habs = [['todos', 'Todos'], ...Object.entries(HABITATS_AVES).filter(([k]) => lista.some(a => a.habitat === k))];
    const fams = [['todas', 'Todas'], ...Object.entries(FAMILIAS_AVES).filter(([k]) => lista.some(a => a.familia === k))];

    const m = vista(`${UI.cab({ etiqueta: `Cantos de Aves · ${tipo === 'coro' ? 'Coro del bosque' : 'Escucha normal'}`, titulo: 'Prepare la ronda', boton: 'Volver' })}
      <div class="zona config-ronda config-aves">
        <div class="cfg-fila">
          <section class="cfg-bloque">
            <h2>¿Cuántas aves por ronda?</h2>
            <div class="cfg-chips">${(tipo === 'coro' ? [4, 5] : [3, 4, 5]).map(k => `<button class="boton suave chip${n === k ? ' on' : ''}" type="button" data-n="${k}">${k} aves</button>`).join('')}</div>
          </section>
          <section class="cfg-bloque">
            <h2>Hábitat</h2>
            <div class="cfg-chips">${habs.map(([k, nom]) => `<button class="boton suave chip${hab === k ? ' on' : ''}" type="button" data-h="${k}">${esc(nom)}</button>`).join('')}</div>
          </section>
        </div>
        <section class="cfg-bloque">
          <h2>Familia</h2>
          <div class="cfg-chips">${fams.map(([k, nom]) => `<button class="boton suave chip${fam === k ? ' on' : ''}" type="button" data-f="${k}">${esc(nom)}</button>`).join('')}</div>
        </section>
        <div class="cfg-pie"><button class="boton grande empezar" type="button">Empezar ronda</button></div>
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; DB.set('aves:tam', n); m.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('on', x === b)); });
    m.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { hab = b.dataset.h; DB.set('aves:hab', hab); m.querySelectorAll('[data-h]').forEach(x => x.classList.toggle('on', x === b)); });
    m.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { fam = b.dataset.f; DB.set('aves:fam', fam); m.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b)); });
    $('.empezar', m).onclick = () => ronda({ tipo, n, hab, fam });
  }

  /* =================== RONDA EN 3 FASES =================== */
  async function ronda(ctx = {}) {
    UI.pantallaEncendida(true);
    const tipo = ctx.tipo === 'coro' ? 'coro' : 'normal';
    const lista = await todas();
    const nv = await Adapt.nivel('aves:' + tipo, tipo === 'coro' ? 4 : 3, tipo === 'coro' ? 4 : 3, 5);
    const n = ctx.n || nv.n;

    let pool = lista.filter(a => (ctx.hab && ctx.hab !== 'todos' ? a.habitat === ctx.hab : true) && (ctx.fam && ctx.fam !== 'todas' ? a.familia === ctx.fam : true));
    if (pool.length < n) pool = lista;

    const objetivo = await Adapt.elegir(APP, pool, ultimaId);
    ultimaId = objetivo.id;
    const resto = barajar(pool.filter(a => a.id !== objetivo.id));
    const objetivo2 = tipo === 'coro' ? resto[0] : null;
    const distractores = (tipo === 'coro' ? resto.slice(1, n - 1) : resto.slice(0, n - 1));
    const grupo = barajar(tipo === 'coro' ? [objetivo, objetivo2, ...distractores] : [objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);

    /* Comprobar si hay audio real guardado (local incluido o en IndexedDB) */
    const real1 = await Medios.tiene(`ave:${objetivo.id}:audio`);
    const real2 = !objetivo2 || await Medios.tiene(`ave:${objetivo2.id}:audio`);
    const esReal = real1 && real2;

    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.habitat, modo: tipo === 'coro' ? 'aves_coro' : 'aves_normal',
      item_id: objetivo.id, distractores: distractores.map(d => d.id),
      dominio: 'memoria_trabajo', dificultad: n + (tipo === 'coro' ? 2 : 0),
      n_opciones: n, exposiciones_previas: prev.vistas, medio_provisional: !esReal,
      detalle: objetivo2 ? { pareja: objetivo2.id, coro: true } : { coro: false }
    });

    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Cantos de Aves';
    const salir = async () => { Medios.Audio.parar(); await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };

    /* FASE 1: ESTUDIO */
    const escuchasCard = Object.fromEntries(grupo.map(a => [a.id, MAX_ESCUCHAS]));
    const m1 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 1 de 3', titulo: 'Escuche y memorice los cantos', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona aves-estudio">
        <div class="onda-barra"><canvas class="onda-cv" aria-hidden="true"></canvas><span class="onda-estado">${esReal ? 'Grabación natural (xeno-canto)' : 'Canto de referencia provisional'}</span></div>
        <div class="rejilla-estudio" style="--cols:${n <= 3 ? 3 : n}">
          ${grupo.map(a => `<article class="ficha-estudio ave-card" data-id="${a.id}">
            <div class="foto-caja" data-foto="${a.id}"></div>
            <div class="ficha-body">
              <h3>${esc(a.nombre)}</h3>
              <p class="onomatopeya">${esc(a.onomatopeya)}</p>
              <p class="ficha-desc">${esc(a.descripcion)}</p>
              <div class="ave-audio-fila">
                <button class="boton suave btn-oir" type="button" data-oir="${a.id}">Oír canto</button>
                <span class="puntos-oir" data-pts="${a.id}">${'<i></i>'.repeat(MAX_ESCUCHAS)}</span>
              </div>
            </div>
          </article>`).join('')}
        </div>
      </div>`, 'tarea');
    UI.consigna(m1, 'Oiga el canto de cada ave (hasta 3 veces por ficha) y fíjese en su ritmo. Cuando quiera, pase al canto incógnita.', { t: 'Oír incógnita', fn: fase2 });
    $('.ahora-no', m1).onclick = salir;
    const cv1 = $('.onda-cv', m1);
    Medios.Audio.dibujarReposo(cv1);
    for (const a of grupo) renderFoto(m1.querySelector(`[data-foto="${a.id}"]`), a);

    m1.querySelectorAll('[data-oir]').forEach(b => b.onclick = async () => {
      const id = b.dataset.oir;
      if (escuchasCard[id] <= 0) return;
      escuchasCard[id]--;
      const pts = m1.querySelectorAll(`[data-pts="${id}"] i`);
      pts.forEach((p, idx) => p.classList.toggle('gastado', idx >= escuchasCard[id]));
      if (escuchasCard[id] <= 0) { b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'Escuchado'; }
      const ave = grupo.find(x => x.id === id);
      await Medios.Audio.reproducirAve(ave, cv1, '#24577a');
    });

    /* FASE 2: SONIDO INCÓGNITA */
    function fase2() {
      Medios.Audio.parar();
      let quedan = MAX_ESCUCHAS;
      let oido = false;
      const m2 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 2 de 3', titulo: tipo === 'coro' ? 'Escuche los dos cantos a la vez' : 'Escuche el canto incógnita', boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona incognita-zona">
          <div class="incognita-caja">
            <canvas class="onda-cv grande-cv" aria-hidden="true"></canvas>
            <button class="boton grande btn-sonar" type="button">${tipo === 'coro' ? 'Escuchar el coro' : 'Escuchar canto'}</button>
            <div class="puntos-oir grandes">${'<i></i>'.repeat(MAX_ESCUCHAS)}</div>
            <p class="nota">${esReal ? 'Audio natural descargado.' : 'Canto provisional sintetizado (puede descargar cantos reales en el panel del cuidador).'}</p>
          </div>
          <div class="cfg-pie"><button class="boton grande ir-elegir" type="button">Elegir ${tipo === 'coro' ? 'las dos aves' : 'el ave'}</button></div>
        </div>`, 'tarea');
      UI.consigna(m2, tipo === 'coro' ? 'Escuche atentamente: suenan dos aves juntas. Puede repetirlo hasta tres veces.' : 'Pulse para escuchar el canto y recuerde de qué ave era.');
      $('.ahora-no', m2).onclick = salir;
      const cv2 = $('.onda-cv', m2);
      const btnSonar = $('.btn-sonar', m2);
      Medios.Audio.dibujarReposo(cv2);

      const tocar = async () => {
        if (quedan <= 0) return;
        if (oido) r.repeticionAudio();
        oido = true;
        quedan--;
        m2.querySelectorAll('.puntos-oir i').forEach((p, idx) => p.classList.toggle('gastado', idx >= quedan));
        if (quedan <= 0) { btnSonar.classList.add('atenuada'); btnSonar.setAttribute('aria-disabled', 'true'); btnSonar.textContent = 'Sin más escuchas'; }
        if (tipo === 'coro') await Medios.Audio.reproducirCoro(objetivo, objetivo2, cv2, '#d4892a');
        else await Medios.Audio.reproducirAve(objetivo, cv2, '#24577a');
      };
      btnSonar.onclick = tocar;
      $('.ir-elegir', m2).onclick = fase3;
      setTimeout(tocar, 350);
    }

    /* FASE 3: ELECCIÓN (SIN AUDIO NI DESCRIPCIONES) */
    function fase3() {
      Medios.Audio.parar();
      const buscados = new Set(tipo === 'coro' ? [objetivo.id, objetivo2.id] : [objetivo.id]);
      const acertados = new Set();
      const m3 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 3 de 3', titulo: tipo === 'coro' ? '¿Qué dos aves cantaban?' : '¿Qué ave era?', boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona rejilla-eleccion" style="--cols:${n <= 3 ? 3 : n}">
          ${grupo.map(a => `<button class="carta carta-visual" type="button" data-id="${a.id}">
            <span class="foto-caja" data-foto="${a.id}"></span>
            <span class="cv-nombre">${esc(a.nombre)}</span>
          </button>`).join('')}
        </div>`, 'tarea');
      const cons = UI.consigna(m3, tipo === 'coro' ? 'Toque las dos aves que acaba de oír juntas.' : 'Toque el ave cuyo canto acaba de escuchar.');
      $('.ahora-no', m3).onclick = salir;
      for (const a of grupo) renderFoto(m3.querySelector(`[data-foto="${a.id}"]`), a);
      r.vista();

      let resuelta = false;
      m3.querySelectorAll('.carta-visual').forEach(b => b.onclick = async () => {
        if (resuelta) return;
        const id = b.dataset.id;
        if (b.classList.contains('atenuada')) { r.toqueAtenuada(id); return; }
        if (acertados.has(id)) return;
        if (buscados.has(id)) {
          acertados.add(id);
          b.classList.add('correcta');
          r.acierto();
          if (acertados.size < buscados.size) {
            cons.poner('Primera acertada. Toque la otra ave que cantaba a la vez.', 'bien');
            return;
          }
          resuelta = true;
          const reg = await r.terminar();
          const prog = await Adapt.registrar(APP, objetivo.id, reg);
          if (objetivo2) await Adapt.registrar(APP, objetivo2.id, reg);
          if (tipo === 'normal' && reg.errores_totales === 0 && reg.ayudas_usadas === 0) {
            await DB.set('aves:limpias_normal', (await limpiasNormales()) + 1);
          }
          await Adapt.ajustarNivel('aves:' + tipo, reg, tipo === 'coro' ? 4 : 3, tipo === 'coro' ? 4 : 3, 5);
          UI.pantallaEncendida(false);
          const tit = tipo === 'coro' ? `${objetivo.nombre} y ${objetivo2.nombre}` : objetivo.nombre;
          setTimeout(() => UI.refuerzo({
            titulo: prog.selloNuevo ? 'Sello en el Cuaderno de Campo' : 'Correcto: ' + tit,
            texto: `${objetivo.nombre}: ${objetivo.onomatopeya}.`,
            dato: objetivo.curiosidad, sello: prog.selloNuevo, consultar: consultaAve(objetivo),
            acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
              : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otra ronda', fn: () => ronda(ctx) }]
          }), 450);
        } else {
          r.error(id, 'auditiva');
          b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
          cons.poner('Esa ave tiene otro canto. Pruebe con otra.', 'aviso');
        }
      });
    }
  }

  /* =================== CUADERNO DE CAMPO Y NUESTROS PASEOS =================== */
  async function cuadernoCampo(hab = 'todos', pag = 0) {
    const lista = await todas();
    const filtrada = hab === 'todos' ? lista : lista.filter(a => a.habitat === hab);
    const POR_PAG = 6;
    const totalPags = Math.max(1, Math.ceil(filtrada.length / POR_PAG));
    const pActual = Math.max(0, Math.min(totalPags - 1, pag));
    const trozo = filtrada.slice(pActual * POR_PAG, (pActual + 1) * POR_PAG);
    const estados = {};
    for (const a of trozo) estados[a.id] = await Adapt.item(APP, a.id);

    const m = vista(`${UI.cab({ etiqueta: `Cuaderno de Campo · ${filtrada.length} especies`, titulo: 'Cuaderno de Campo', boton: 'Volver' })}
      <div class="barra-filtros">
        <div class="filtros-scroll">
          ${[['todos', 'Todas'], ...Object.entries(HABITATS_AVES).map(([k, v]) => [k, v.split(' ')[0]])].map(([k, nom]) =>
            `<button class="boton suave chip-sm${hab === k ? ' on' : ''}" type="button" data-h="${k}">${esc(nom)}</button>`).join('')}
        </div>
        <button class="boton anadir-paseo" type="button">Añadir paseo</button>
      </div>
      <div class="zona herbario-zona">
        ${trozo.length ? `<div class="rejilla-herbario">${trozo.map(a => {
          const st = estados[a.id];
          return `<button class="carta ficha-herb" type="button" data-id="${a.id}">
            <span class="foto-caja" data-foto="${a.id}"></span>
            <span class="fh-txt"><strong>${esc(a.nombre)}</strong><span class="etiqueta">${esc(a.onomatopeya)}</span>
            <span class="a-marcas">${st.limpias >= Adapt.SELLO ? '<span class="mini-sello">Sello</span>' : [0, 1, 2].map(i => `<i class="${i < st.limpias ? 'on' : ''}"></i>`).join('')}</span></span>
          </button>`;
        }).join('')}</div>` : '<p class="nota">Aún no hay aves en «Nuestros paseos». Pulse «Añadir paseo» para guardar un ave vista juntos.</p>'}
        ${totalPags > 1 ? `<div class="paginador">
          <button class="boton suave ant" type="button" ${pActual === 0 ? 'disabled' : ''}>Anterior</button>
          <span>Página ${pActual + 1} de ${totalPags}</span>
          <button class="boton suave sig" type="button" ${pActual >= totalPags - 1 ? 'disabled' : ''}>Siguiente</button>
        </div>` : ''}
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-h]').forEach(b => b.onclick = () => cuadernoCampo(b.dataset.h, 0));
    $('.anadir-paseo', m).onclick = () => formularioPaseo(() => cuadernoCampo('paseos', 0));
    for (const a of trozo) renderFoto(m.querySelector(`[data-foto="${a.id}"]`), a);
    m.querySelectorAll('.ficha-herb').forEach(b => b.onclick = async () => {
      const a = await porId(b.dataset.id);
      if (a) abrirFicha(a, () => cuadernoCampo(hab, pActual));
    });
    if ($('.ant', m)) $('.ant', m).onclick = () => cuadernoCampo(hab, pActual - 1);
    if ($('.sig', m)) $('.sig', m).onclick = () => cuadernoCampo(hab, pActual + 1);
  }

  function consultaAve(a) {
    return {
      tema: 'Cantos de Aves', titulo: a.nombre,
      contexto: `Ave: ${a.nombre} (${a.cientifico}). Familia: ${FAMILIAS_AVES[a.familia] || ''}. Hábitat: ${HABITATS_AVES[a.habitat] || ''}. Canto: ${a.onomatopeya} — ${a.descripcion} Curiosidad: ${a.curiosidad}`,
      sugerencias: [
        '¿Dónde y en qué época es más fácil verla u oírla?',
        '¿De qué se alimenta y cómo hace el nido?',
        '¿Con qué otra ave suele confundirse?'
      ]
    };
  }

  function abrirFicha(a, alCerrar) {
    const capa = UI.ventana(`
      <div class="v-cab"><div><p class="etiqueta">${esc(FAMILIAS_AVES[a.familia] || '')} · ${esc(HABITATS_AVES[a.habitat] || '')}</p><h2>${esc(a.nombre)}</h2></div></div>
      <div class="ficha-modal">
        <div class="foto-caja modal-foto" data-mf="1"></div>
        <div class="ficha-modal-txt">
          <p class="onomatopeya">${esc(a.onomatopeya)}</p>
          <p>${esc(a.descripcion)}</p>
          <canvas class="onda-cv" aria-hidden="true"></canvas>
          <p class="dato"><span class="dato-t">Curiosidad:</span> ${esc(a.curiosidad)}</p>
        </div>
      </div>
      <div class="v-voz"></div>`,
      [{ t: 'Oír canto', clase: 'suave', fn: null }, { t: 'Cerrar', fn: () => { Medios.Audio.parar(); alCerrar && alCerrar(); } }]);
    renderFoto($('[data-mf]', capa), a);
    const cv = $('.onda-cv', capa);
    Medios.Audio.dibujarReposo(cv);
    const vz = $('.v-voz', capa);
    vz.appendChild(Voz.boton(`${a.nombre}. ${a.descripcion} ${a.curiosidad}`));
    if (window.IA) vz.appendChild(IA.boton(consultaAve(a), 'Consultar duda'));
    /* Sustituimos el botón «Oír canto» para que no cierre el diálogo */
    const btnOir = capa.querySelector('.v-acciones .boton.suave');
    btnOir.onclick = () => Medios.Audio.reproducirAve(a, cv, '#24577a');
  }

  function formularioPaseo(alGuardar) {
    let foto = null, audioBlob = null, grabador = null, trozos = [];
    const capa = UI.ventana(`
      <h2>Añadir a «Nuestros paseos»</h2>
      <div class="form-familiar">
        <label>Nombre del ave<input type="text" class="f-nombre" placeholder="Ej.: Abubilla del camino de la sierra"></label>
        <label>¿Cómo suena? (onomatopeya)<input type="text" class="f-ono" placeholder="Ej.: Up-up-up"></label>
        <label>Recuerdo del paseo<input type="text" class="f-desc" placeholder="Ej.: La vimos junto a los almendros un domingo por la mañana"></label>
        <div class="fila-botones">
          <label class="boton suave">Elegir o hacer foto<input type="file" accept="image/*" capture="environment" class="f-foto" hidden></label>
          <label class="boton suave">Archivo de canto<input type="file" accept="audio/*" class="f-audio" hidden></label>
          <button class="boton suave f-grabar" type="button">Grabar canto</button>
        </div>
        <p class="nota f-estado">Puede guardar la foto y el canto real grabado en el paseo.</p>
      </div>`,
      [{ t: 'Cancelar', clase: 'suave', fn: () => { if (grabador && grabador.state === 'recording') grabador.stop(); } },
       { t: 'Guardar ave', fn: async () => {
         const nombre = $('.f-nombre', capa).value.trim();
         if (!nombre) { UI.aviso('Escriba el nombre del ave.'); return; }
         const id = 'paseo_' + Date.now();
         const ono = $('.f-ono', capa).value.trim() || 'Canto grabado en paseo';
         const desc = $('.f-desc', capa).value.trim() || 'Ave vista durante uno de nuestros paseos.';
         if (foto) await Medios.guardarFoto(`ave:${id}:foto`, foto, { autor: 'Nuestros paseos' });
         if (audioBlob) await Medios.guardarAudio(`ave:${id}:audio`, audioBlob, { autor: 'Nuestros paseos' });
         const propias = await DB.get('aves:propias', []);
         propias.push({
           id, nombre, cientifico: 'Nuestros paseos', familia: 'paseos', habitat: 'paseos',
           onomatopeya: ono, descripcion: desc, curiosidad: desc,
           cantoSynth: { base: 2400, notas: [1, 1.15, 0.95, 1.2], dur: 0.16, pausa: 0.08, tipo: 'sine', vib: 10, rep: 2 },
           paleta: { cuerpo: '#4c6e88', pecho: '#dce6ee', ala: '#2c485e', pico: '#d4892a', cresta: false }
         });
         await DB.set('aves:propias', propias);
         UI.aviso('Ave guardada en Nuestros paseos.');
         alGuardar && alGuardar();
       } }]);
    $('.f-foto', capa).onchange = e => { foto = e.target.files[0] || null; if (foto) $('.f-estado', capa).textContent = 'Foto preparada: ' + foto.name; };
    $('.f-audio', capa).onchange = e => { audioBlob = e.target.files[0] || null; if (audioBlob) $('.f-estado', capa).textContent = 'Audio preparado: ' + audioBlob.name; };
    const btnGrab = $('.f-grabar', capa);
    btnGrab.onclick = async () => {
      if (grabador && grabador.state === 'recording') { grabador.stop(); btnGrab.textContent = 'Grabar canto'; return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        trozos = [];
        grabador = new MediaRecorder(stream);
        grabador.ondataavailable = ev => { if (ev.data.size) trozos.push(ev.data); };
        grabador.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          audioBlob = new Blob(trozos, { type: grabador.mimeType || 'audio/webm' });
          $('.f-estado', capa).textContent = 'Canto grabado y listo para guardar.';
        };
        grabador.start();
        btnGrab.textContent = 'Detener grabación';
        $('.f-estado', capa).textContent = 'Grabando sonido ambiente… pulse de nuevo para detener.';
      } catch (e) { UI.aviso('No se pudo acceder al micrófono.'); }
    };
  }

  function jugar(modo, ctx) {
    return ronda({ tipo: modo === 'aves_coro' ? 'coro' : 'normal', ...ctx });
  }

  return { portada, jugar, porId, todas, selladas };
})();
