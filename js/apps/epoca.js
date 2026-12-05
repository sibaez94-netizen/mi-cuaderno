/* =====================================================================
   SUB-APP · SONIDOS DE ÉPOCA Y NUESTRO ÁLBUM (marca: epoca)
   Tres apartados:
     1. ¿Qué suena? (escuchar un sonido cotidiano/histórico y reconocerlo)
     2. Escenas de antes (leer/escuchar una escena evocadora y asociarla)
     3. Nuestro álbum (fotos y recuerdos familiares propios con narrador)
   ===================================================================== */
window.Epoca = (() => {
  const APP = 'epoca';
  const vista = (h, c) => UI.vista(h, c, 'epoca');
  const { $, esc, barajar } = UI;
  const MAX_ESCUCHAS = 3;
  let ultimoId = null;

  /* Ilustración SVG evocadora por tipo de recuerdo */
  function dibujoEpoca(item) {
    const t = item.synth;
    let d = '';
    if (t === 'afilador') d = '<g fill="#c58c38"><rect x="44" y="28" width="12" height="58" rx="4"/><rect x="59" y="34" width="12" height="52" rx="4"/><rect x="74" y="40" width="12" height="46" rx="4"/><rect x="89" y="46" width="12" height="40" rx="4"/><rect x="104" y="52" width="12" height="34" rx="4"/></g><rect x="40" y="60" width="80" height="8" rx="3" fill="#5d3a5c"/>';
    else if (t === 'bici') d = '<circle cx="80" cy="64" r="32" fill="#c58c38"/><circle cx="80" cy="64" r="24" fill="#e6c478"/><circle cx="80" cy="64" r="6" fill="#5d3a5c"/><path d="M108 42l14-8" stroke="#5d3a5c" stroke-width="6" stroke-linecap="round"/>';
    else if (t === 'maquina') d = '<rect x="34" y="52" width="92" height="46" rx="8" fill="#5d3a5c"/><rect x="52" y="20" width="56" height="36" rx="3" fill="#fffdf6" stroke="#c8bfd0" stroke-width="2"/><path d="M60 32h40M60 42h28" stroke="#8a7a90" stroke-width="3" stroke-linecap="round"/><g fill="#f4eff4"><circle cx="52" cy="70" r="5"/><circle cx="68" cy="70" r="5"/><circle cx="84" cy="70" r="5"/><circle cx="100" cy="70" r="5"/><rect x="56" y="82" width="48" height="8" rx="4"/></g>';
    else if (t === 'campanas') d = '<path d="M80 22c-18 0-28 16-30 46l-8 14h76l-8-14c-2-30-12-46-30-46z" fill="#c58c38"/><circle cx="80" cy="88" r="9" fill="#5d3a5c"/>';
    else if (t === 'telefono') d = '<rect x="44" y="48" width="72" height="48" rx="10" fill="#2c2630"/><circle cx="80" cy="72" r="16" fill="#f4eff4"/><circle cx="80" cy="72" r="6" fill="#5d3a5c"/><path d="M36 42c12-16 76-16 88 0l-6 12c-8-8-68-8-76 0z" fill="#2c2630"/>';
    else if (t === 'radio') d = '<rect x="28" y="30" width="104" height="68" rx="12" fill="#7a4c2e"/><rect x="38" y="42" width="54" height="44" rx="6" fill="#e6cfa0"/><g stroke="#7a4c2e" stroke-width="2.5"><path d="M44 52h42M44 62h42M44 72h42"/></g><circle cx="110" cy="54" r="9" fill="#c58c38"/><circle cx="110" cy="76" r="9" fill="#c58c38"/>';
    else if (t === 'reloj_pared' || t === 'despertador' || t === 'cuco') d = '<circle cx="80" cy="60" r="32" fill="#fffdf6" stroke="#5d3a5c" stroke-width="6"/><path d="M80 60V38M80 60l14 8" stroke="#5d3a5c" stroke-width="4.5" stroke-linecap="round"/><circle cx="80" cy="60" r="4" fill="#c58c38"/>';
    else if (t === 'lluvia' || t === 'mar' || t === 'fuente') d = '<path d="M34 54a20 20 0 0 1 36-12 22 22 0 0 1 40 6 16 16 0 0 1 6 30H42a16 16 0 0 1-8-24z" fill="#6f8da8"/><g stroke="#3d6b94" stroke-width="3.5" stroke-linecap="round"><path d="M54 88l-4 14M74 88l-4 14M94 88l-4 14M112 88l-4 14"/></g>';
    else d = '<circle cx="80" cy="60" r="34" fill="#5d3a5c" opacity=".14"/><circle cx="80" cy="60" r="22" fill="#5d3a5c"/><path d="M72 50l20 10-20 10z" fill="#f4d89a"/><path d="M108 44c8 10 8 22 0 32M118 36c12 14 12 34 0 48" fill="none" stroke="#c58c38" stroke-width="4" stroke-linecap="round"/>';
    return `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#f4eff4"/>${d}</svg>`;
  }

  function porId(id) {
    const s = SONIDOS_EPOCA.find(x => x.id === id);
    return s ? { titulo: s.nombre } : null;
  }

  async function sellados() {
    let n = 0;
    for (const s of SONIDOS_EPOCA) if ((await Adapt.item(APP, s.id)).limpias >= Adapt.SELLO) n++;
    return n;
  }

  /* =================== PORTADA =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const s = await sellados();
    const album = await DB.get('epoca:album', []);
    const m = vista(`${UI.cab({ etiqueta: `Sonidos de Época · ${s} de ${SONIDOS_EPOCA.length} con sello`, titulo: 'Sonidos de Época', boton: 'Inicio' })}
      <div class="zona modos">
        <button class="modo" type="button" data-m="sonido" style="--bloque:#5d3a5c">
          <span class="m-ilu">${Marca.ESCENA.epoca_sonido}</span>
          <span class="m-nombre">¿Qué suena?</span>
          <span class="m-desc">Escuche un sonido de antes y reconozca qué objeto o momento es.</span>
        </button>
        <button class="modo" type="button" data-m="escenas" style="--bloque:#c58c38">
          <span class="m-ilu">${Marca.ESCENA.epoca_escena}</span>
          <span class="m-nombre">Escenas de antes</span>
          <span class="m-desc">Lea o escuche una escena cotidiana de siempre y acierte a qué corresponde.</span>
        </button>
        <button class="modo" type="button" data-m="album" style="--bloque:#7a4c2e">
          <span class="m-ilu">${Marca.ESCENA.epoca_album}</span>
          <span class="m-nombre">Nuestro álbum</span>
          <span class="m-desc">${album.length ? `${album.length} recuerdos familiares guardados. Verlos o añadir uno nuevo.` : 'Guarde fotos y recuerdos de la familia para repasarlos juntos.'}</span>
        </button>
      </div>`);
    $('.salir', m).onclick = App.inicio;
    $('[data-m="sonido"]', m).onclick = () => modoSonido({});
    $('[data-m="escenas"]', m).onclick = () => modoEscenas({});
    $('[data-m="album"]', m).onclick = () => verAlbum(0);
  }

  async function renderFoto(el, item) {
    const m = await Medios.obtener(`epoca:${item.id}:foto`);
    if (m && m.url) {
      el.innerHTML = `<img src="${m.url}" alt="${esc(item.nombre)}">${m.autor ? `<span class="credito">${esc(m.autor)}${m.licencia ? ' · ' + esc(m.licencia) : ''}</span>` : ''}`;
      return m;
    }
    el.innerHTML = dibujoEpoca(item);
    return null;
  }

  /* =================== MODO 1: ¿QUÉ SUENA? =================== */
  async function modoSonido(ctx = {}) {
    UI.pantallaEncendida(true);
    const nv = await Adapt.nivel('epoca:sonido', 3, 3, 4);
    const objetivo = await Adapt.elegir(APP, SONIDOS_EPOCA, ultimoId);
    ultimoId = objetivo.id;
    const distractores = barajar(SONIDOS_EPOCA.filter(x => x.id !== objetivo.id)).slice(0, nv.n - 1);
    const opciones = barajar([objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);
    const esReal = await Medios.tiene(`epoca:${objetivo.id}:audio`);

    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.categoria, modo: 'epoca_sonido', item_id: objetivo.id,
      distractores: distractores.map(d => d.id), dominio: 'memoria_episodica',
      dificultad: nv.n, n_opciones: nv.n, exposiciones_previas: prev.vistas, medio_provisional: !esReal
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Sonidos de Época';
    let quedan = MAX_ESCUCHAS, oido = false;
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: '¿Qué suena?', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona epoca-zona">
        <div class="epoca-repro">
          <canvas class="onda-cv" aria-hidden="true"></canvas>
          <button class="boton btn-sonar" type="button">Escuchar sonido</button>
          <span class="puntos-oir">${'<i></i>'.repeat(MAX_ESCUCHAS)}</span>
        </div>
        <div class="rejilla-eleccion" style="--cols:${nv.n}">
          ${opciones.map(it => `<button class="carta carta-visual" type="button" data-id="${it.id}">
            <span class="foto-caja" data-efoto="${it.id}"></span>
            <span class="cv-nombre">${esc(it.nombre)}</span>
          </button>`).join('')}
        </div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, 'Escuche el sonido y toque la tarjeta que corresponde.', {
      t: 'Una pista', fn: () => { r.ayuda(); cons.poner(objetivo.escena); }
    });
    $('.ahora-no', m).onclick = async () => { Medios.Audio.parar(); await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };
    for (const it of opciones) renderFoto(m.querySelector(`[data-efoto="${it.id}"]`), it);
    const cv = $('.onda-cv', m);
    const btnSonar = $('.btn-sonar', m);
    Medios.Audio.dibujarReposo(cv);

    const tocar = async () => {
      if (quedan <= 0) return;
      if (oido) r.repeticionAudio();
      oido = true; quedan--;
      m.querySelectorAll('.puntos-oir i').forEach((p, idx) => p.classList.toggle('gastado', idx >= quedan));
      if (quedan <= 0) { btnSonar.classList.add('atenuada'); btnSonar.setAttribute('aria-disabled', 'true'); btnSonar.textContent = 'Escuchado'; }
      await Medios.Audio.reproducirEpoca(objetivo, cv, '#5d3a5c');
    };
    btnSonar.onclick = tocar;
    setTimeout(tocar, 350);
    r.vista();

    let fin = false;
    m.querySelectorAll('.carta-visual').forEach(b => b.onclick = async () => {
      if (fin) return;
      const id = b.dataset.id;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(id); return; }
      if (id === objetivo.id) {
        fin = true; Medios.Audio.parar(); b.classList.add('correcta'); r.acierto();
        const reg = await r.terminar();
        const prog = await Adapt.registrar(APP, objetivo.id, reg);
        await Adapt.ajustarNivel('epoca:sonido', reg, 3, 3, 4);
        UI.pantallaEncendida(false);
        setTimeout(() => UI.refuerzo({
          titulo: prog.selloNuevo ? 'Recuerdo con sello' : objetivo.nombre,
          texto: objetivo.escena, dato: objetivo.recuerdo, sello: prog.selloNuevo,
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
            : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otro sonido', fn: () => modoSonido(ctx) }]
        }), 420);
      } else {
        r.error(id, 'sonido'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Ese sonido es distinto. Pruebe con otro.', 'aviso');
      }
    });
  }

  /* =================== MODO 2: ESCENAS DE ANTES =================== */
  async function modoEscenas(ctx = {}) {
    UI.pantallaEncendida(true);
    const nv = await Adapt.nivel('epoca:escenas', 3, 3, 4);
    const objetivo = await Adapt.elegir(APP, SONIDOS_EPOCA, ultimoId);
    ultimoId = objetivo.id;
    const distractores = barajar(SONIDOS_EPOCA.filter(x => x.id !== objetivo.id)).slice(0, nv.n - 1);
    const opciones = barajar([objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);
    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.categoria, modo: 'epoca_escena', item_id: objetivo.id,
      distractores: distractores.map(d => d.id), dominio: 'memoria_semantica',
      dificultad: nv.n, n_opciones: nv.n, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Sonidos de Época';
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: 'Escenas de antes', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona planta-pregunta">
        <div class="pista-grande"><p>${esc(objetivo.escena)}</p></div>
        <div class="rejilla-eleccion" style="--cols:${nv.n}">
          ${opciones.map(it => `<button class="carta carta-visual" type="button" data-id="${it.id}">
            <span class="foto-caja" data-efoto="${it.id}"></span>
            <span class="cv-nombre">${esc(it.nombre)}</span>
          </button>`).join('')}
        </div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, objetivo.escena);
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };
    for (const it of opciones) renderFoto(m.querySelector(`[data-efoto="${it.id}"]`), it);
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
        await Adapt.ajustarNivel('epoca:escenas', reg, 3, 3, 4);
        UI.pantallaEncendida(false);
        setTimeout(() => UI.refuerzo({
          titulo: prog.selloNuevo ? 'Recuerdo con sello' : objetivo.nombre,
          texto: objetivo.escena, dato: objetivo.recuerdo, sello: prog.selloNuevo,
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
            : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otra escena', fn: () => modoEscenas(ctx) }]
        }), 420);
      } else {
        r.error(id, 'escena'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Esa no corresponde a la escena. Pruebe otra.', 'aviso');
      }
    });
  }

  /* =================== MODO 3: NUESTRO ÁLBUM FAMILIAR =================== */
  async function verAlbum(pag = 0) {
    const album = await DB.get('epoca:album', []);
    const POR_PAG = 4;
    const totalPags = Math.max(1, Math.ceil(album.length / POR_PAG));
    const pActual = Math.max(0, Math.min(totalPags - 1, pag));
    const trozo = album.slice(pActual * POR_PAG, (pActual + 1) * POR_PAG);

    const m = vista(`${UI.cab({ etiqueta: `Nuestro álbum · ${album.length} recuerdos`, titulo: 'Nuestro álbum familiar', boton: 'Volver' })}
      <div class="barra-filtros">
        <p class="etiqueta">Fotos y recuerdos de la familia guardados solo en esta tablet.</p>
        <button class="boton anadir-recuerdo" type="button">Añadir recuerdo</button>
      </div>
      <div class="zona herbario-zona">
        ${trozo.length ? `<div class="rejilla-album">${trozo.map(r => `<button class="carta ficha-herb" type="button" data-id="${r.id}">
          <span class="foto-caja" data-alb="${r.id}"></span>
          <span class="fh-txt"><strong>${esc(r.titulo)}</strong><span class="etiqueta">${esc(r.cuando || 'Recuerdo familiar')}</span></span>
        </button>`).join('')}</div>`
        : '<div class="album-vacio"><p class="ref-texto">Aquí puede guardar fotos de la familia, de viajes o de casa con un título y una pequeña historia para verlos y escucharlos cuando apetezca.</p><button class="boton grande anadir-recuerdo2" type="button">Añadir el primer recuerdo</button></div>'}
        ${totalPags > 1 ? `<div class="paginador">
          <button class="boton suave ant" type="button" ${pActual === 0 ? 'disabled' : ''}>Anterior</button>
          <span>Página ${pActual + 1} de ${totalPags}</span>
          <button class="boton suave sig" type="button" ${pActual >= totalPags - 1 ? 'disabled' : ''}>Siguiente</button>
        </div>` : ''}
      </div>`);
    $('.salir', m).onclick = portada;
    $('.anadir-recuerdo', m).onclick = () => formularioAlbum(() => verAlbum(0));
    if ($('.anadir-recuerdo2', m)) $('.anadir-recuerdo2', m).onclick = () => formularioAlbum(() => verAlbum(0));
    for (const r of trozo) {
      const box = m.querySelector(`[data-alb="${r.id}"]`);
      const med = await Medios.obtener(`album:${r.id}:foto`);
      box.innerHTML = med && med.url ? `<img src="${med.url}" alt="${esc(r.titulo)}">` : dibujoEpoca({ synth: 'radio' });
    }
    m.querySelectorAll('.ficha-herb').forEach(b => b.onclick = async () => {
      const rec = album.find(x => x.id === b.dataset.id);
      if (!rec) return;
      const med = await Medios.obtener(`album:${rec.id}:foto`);
      const capa = UI.ventana(`
        <p class="etiqueta">${esc(rec.cuando || 'Nuestro álbum')}</p>
        <h2>${esc(rec.titulo)}</h2>
        ${med && med.url ? `<div class="foto-caja modal-foto"><img src="${med.url}" alt="${esc(rec.titulo)}"></div>` : ''}
        <p class="dato">${esc(rec.historia)}</p>
        <div class="v-voz"></div>`, [{ t: 'Cerrar' }]);
      $('.v-voz', capa).appendChild(Voz.boton(`${rec.titulo}. ${rec.cuando ? rec.cuando + '. ' : ''}${rec.historia}`));
    });
    if ($('.ant', m)) $('.ant', m).onclick = () => verAlbum(pActual - 1);
    if ($('.sig', m)) $('.sig', m).onclick = () => verAlbum(pActual + 1);
  }

  function formularioAlbum(alGuardar) {
    let foto = null;
    const capa = UI.ventana(`
      <h2>Añadir a «Nuestro álbum»</h2>
      <div class="form-familiar">
        <label>Título del recuerdo<input type="text" class="f-tit" placeholder="Ej.: Comida de domingo en el campo"></label>
        <label>Año o lugar (opcional)<input type="text" class="f-cuando" placeholder="Ej.: Verano de 1998 · Alicante"></label>
        <label>Historia o detalle<input type="text" class="f-hist" placeholder="Ej.: Estábamos toda la familia bajo la parra"></label>
        <div class="fila-botones">
          <label class="boton suave">Elegir o hacer foto<input type="file" accept="image/*" capture="environment" class="f-foto" hidden></label>
        </div>
        <p class="nota f-estado">La foto se guarda únicamente dentro de esta tablet.</p>
      </div>`,
      [{ t: 'Cancelar', clase: 'suave' }, { t: 'Guardar recuerdo', fn: async () => {
        const titulo = $('.f-tit', capa).value.trim();
        if (!titulo) { UI.aviso('Escriba un título para el recuerdo.'); return; }
        const id = 'alb_' + Date.now();
        const cuando = $('.f-cuando', capa).value.trim();
        const historia = $('.f-hist', capa).value.trim() || 'Recuerdo guardado en Nuestro álbum.';
        if (foto) await Medios.guardarFoto(`album:${id}:foto`, foto, { autor: 'Nuestro álbum' });
        const album = await DB.get('epoca:album', []);
        album.unshift({ id, titulo, cuando, historia, fecha: new Date().toISOString() });
        await DB.set('epoca:album', album);
        UI.aviso('Recuerdo guardado en Nuestro álbum.');
        alGuardar && alGuardar();
      } }]);
    $('.f-foto', capa).onchange = e => { foto = e.target.files[0] || null; if (foto) $('.f-estado', capa).textContent = 'Foto lista: ' + foto.name; };
  }

  function jugar(modo, ctx) {
    if (modo === 'epoca_escena') return modoEscenas(ctx);
    return modoSonido(ctx);
  }

  return { portada, jugar, porId, sellados };
})();
