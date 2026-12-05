/* =====================================================================
   SUB-APP · RAZAS DE PERROS (marca: perros)
   Tres apartados:
     1. Reconocer la raza (3 fases: estudio -> foto incógnita -> elección)
     2. ¿Qué raza soy? (pista de carácter, historia o aptitud)
     3. Enciclopedia y «Nuestros perros» (consulta, fotos propias y Gemini)
   ===================================================================== */
window.Perros = (() => {
  const APP = 'perros';
  const vista = (h, c) => UI.vista(h, c, 'perros');
  const { $, esc, barajar } = UI;
  let ultimaId = null;

  function dibujoPerro(p) {
    const col = (GRUPOS_PERROS[p.grupo] && GRUPOS_PERROS[p.grupo].color) || '#7c5326';
    return `<svg viewBox="0 0 160 120" aria-hidden="true">
      <rect width="160" height="120" fill="#f5efe6"/>
      <ellipse cx="80" cy="78" rx="34" ry="20" fill="${col}" opacity=".22"/>
      <circle cx="80" cy="54" r="24" fill="${col}"/>
      <ellipse cx="56" cy="54" rx="10" ry="18" fill="${col}" transform="rotate(14 56 54)"/>
      <ellipse cx="104" cy="54" rx="10" ry="18" fill="${col}" transform="rotate(-14 104 54)"/>
      <ellipse cx="80" cy="63" rx="12" ry="9" fill="#f7efe2"/>
      <circle cx="80" cy="60" r="4" fill="#231c16"/>
      <circle cx="71" cy="49" r="3" fill="#fff"/><circle cx="89" cy="49" r="3" fill="#fff"/>
      <circle cx="71.5" cy="49" r="1.6" fill="#181410"/><circle cx="89.5" cy="49" r="1.6" fill="#181410"/>
    </svg>`;
  }

  async function todas() {
    const propios = await DB.get('perros:propios', []);
    return [...PERROS, ...propios];
  }

  async function porId(id) {
    return (await todas()).find(p => p.id === id) || null;
  }

  async function renderFoto(el, perro) {
    const m = await Medios.obtener(`perro:${perro.id}:foto`);
    if (m && m.url) {
      el.innerHTML = `<img src="${m.url}" alt="${esc(perro.nombre)}">${m.autor ? `<span class="credito">${esc(m.autor)}${m.licencia ? ' · ' + esc(m.licencia) : ''}</span>` : ''}`;
      return m;
    }
    el.innerHTML = dibujoPerro(perro);
    return null;
  }

  async function selladas() {
    let n = 0;
    for (const p of await todas()) if ((await Adapt.item(APP, p.id)).limpias >= Adapt.SELLO) n++;
    return n;
  }

  function consultaCfg(p) {
    return {
      tema: 'Razas de Perros',
      titulo: p.nombre,
      contexto: `Raza: ${p.nombre}. Grupo: ${GRUPOS_PERROS[p.grupo]?.nombre || ''}. Origen: ${p.origen}. Tamaño: ${p.tamano}. Descripción: ${p.descripcion} Curiosidad: ${p.curiosidad}`,
      sugerencias: [
        '¿Qué carácter tiene esta raza en casa?',
        '¿Qué cuidados y paseos necesita?',
        'Cuénteme alguna curiosidad sobre su historia'
      ]
    };
  }

  /* =================== PORTADA =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const lista = await todas();
    const s = await selladas();
    const nNuestros = lista.filter(p => p.grupo === 'nuestros').length;

    const m = vista(`${UI.cab({ etiqueta: `Razas de Perros · ${s} de ${lista.length} con sello`, titulo: 'Razas de Perros', boton: 'Inicio' })}
      <div class="zona modos">
        <button class="modo" type="button" data-m="visual" style="--bloque:#7c5326">
          <span class="m-ilu">${Marca.ESCENA.perro_visual}</span>
          <span class="m-nombre">Reconocer la raza</span>
          <span class="m-desc">Observe varias razas, mire una fotografía incógnita y acierte cuál es.</span>
        </button>
        <button class="modo" type="button" data-m="pista" style="--bloque:#3b6446">
          <span class="m-ilu">${Marca.ESCENA.perro_pista}</span>
          <span class="m-nombre">¿Qué raza soy?</span>
          <span class="m-desc">Reconozca cada perro por su carácter, origen o historia en el campo y el hogar.</span>
        </button>
        <button class="modo" type="button" data-m="enciclopedia" style="--bloque:#9c6828">
          <span class="m-ilu">${Marca.ESCENA.perro_album}</span>
          <span class="m-nombre">Razas y Nuestros perros</span>
          <span class="m-desc">Explore las ${lista.length} fichas${nNuestros ? ` (${nNuestros} de casa)` : ''} o guarde fotos de nuestros perros.</span>
        </button>
      </div>`);
    $('.salir', m).onclick = App.inicio;
    $('[data-m="visual"]', m).onclick = () => configurarVisual();
    $('[data-m="pista"]', m).onclick = () => modoPista({});
    $('[data-m="enciclopedia"]', m).onclick = () => enciclopedia('todos', 0);
  }

  async function configurarVisual() {
    const lista = await todas();
    let n = await DB.get('perros:tam', 3);
    let grp = await DB.get('perros:grp', 'todos');
    const grps = [['todos', 'Todos'], ...Object.entries(GRUPOS_PERROS).filter(([k]) => lista.some(p => p.grupo === k)).map(([k, v]) => [k, v.nombre])];
    const m = vista(`${UI.cab({ etiqueta: 'Razas de Perros · Reconocer la raza', titulo: 'Prepare la ronda', boton: 'Volver' })}
      <div class="zona config-ronda">
        <section class="cfg-bloque">
          <h2>¿Cuántas razas por ronda?</h2>
          <div class="cfg-chips">${[3, 4, 5].map(k => `<button class="boton suave chip${n === k ? ' on' : ''}" type="button" data-n="${k}">${k} razas</button>`).join('')}</div>
        </section>
        <section class="cfg-bloque">
          <h2>Grupo</h2>
          <div class="cfg-chips">${grps.map(([k, nom]) => `<button class="boton suave chip${grp === k ? ' on' : ''}" type="button" data-g="${k}">${esc(nom)}</button>`).join('')}</div>
        </section>
        <div class="cfg-pie"><button class="boton grande empezar" type="button">Empezar ronda</button></div>
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; DB.set('perros:tam', n); m.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('on', x === b)); });
    m.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { grp = b.dataset.g; DB.set('perros:grp', grp); m.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('on', x === b)); });
    $('.empezar', m).onclick = () => modoVisual({ n, grp });
  }

  /* =================== MODO 1: RECONOCER LA RAZA =================== */
  async function modoVisual(ctx = {}) {
    UI.pantallaEncendida(true);
    const lista = await todas();
    const nv = await Adapt.nivel('perros:visual', 3, 3, 5);
    const n = ctx.n || nv.n;
    let pool = ctx.grp && ctx.grp !== 'todos' ? lista.filter(p => p.grupo === ctx.grp) : lista;
    if (pool.length < n) pool = lista;

    const objetivo = await Adapt.elegir(APP, pool, ultimaId);
    ultimaId = objetivo.id;
    const distractores = barajar(pool.filter(p => p.id !== objetivo.id)).slice(0, n - 1);
    const grupo = barajar([objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);
    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.grupo, modo: 'perros_visual', item_id: objetivo.id,
      distractores: distractores.map(d => d.id), dominio: 'visoespacial', dificultad: n,
      n_opciones: n, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Razas de Perros';
    const salir = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };

    /* Paso 1: Estudio */
    const m1 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 1 de 2', titulo: 'Fíjese en estas razas', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona rejilla-estudio" style="--cols:${n <= 3 ? 3 : n}">
        ${grupo.map(p => `<article class="ficha-estudio">
          <div class="foto-caja" data-foto="${p.id}"></div>
          <div class="ficha-body">
            <h3>${esc(p.nombre)}</h3>
            <p class="etiqueta">${esc(p.origen)} · ${esc(p.tamano)}</p>
            <p class="ficha-desc">${esc(p.descripcion)}</p>
          </div>
        </article>`).join('')}
      </div>`, 'tarea');
    UI.consigna(m1, 'Observe sus orejas, pelaje y porte. Cuando esté listo, pasaremos a la fotografía incógnita.', { t: 'Ver pregunta', fn: fase2 });
    $('.ahora-no', m1).onclick = salir;
    for (const p of grupo) renderFoto(m1.querySelector(`[data-foto="${p.id}"]`), p);

    /* Paso 2: Foto incógnita + elegir nombre */
    function fase2() {
      const m2 = vista(`${UI.cab({ etiqueta: etq + ' · Paso 2 de 2', titulo: '¿Qué raza aparece en la foto?', boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona detalle-zona">
          <div class="foto-caja" style="border-radius:20px;border:3px solid var(--linea)" data-obj="1"></div>
          <div class="opciones" style="grid-template-rows:repeat(${grupo.length}, minmax(0, 1fr))">
            ${grupo.map(p => `<button class="carta" type="button" data-id="${p.id}" style="justify-content:center;font-family:var(--fuente-tit);font-size:1.15em">${esc(p.nombre)}</button>`).join('')}
          </div>
        </div>`, 'tarea');
      const cons = UI.consigna(m2, 'Toque el nombre de la raza que aparece en la fotografía.', {
        t: 'Una pista', fn: () => { r.ayuda(); cons.poner(`Origen: ${objetivo.origen} (${objetivo.tamano}). ${objetivo.pista}`); }
      });
      $('.ahora-no', m2).onclick = salir;
      renderFoto($('[data-obj]', m2), objetivo);
      r.vista();
      let resuelta = false;
      m2.querySelectorAll('.opciones .carta').forEach(b => b.onclick = async () => {
        if (resuelta) return;
        const id = b.dataset.id;
        if (b.classList.contains('atenuada')) { r.toqueAtenuada(id); return; }
        if (id === objetivo.id) {
          resuelta = true; b.classList.add('correcta'); r.acierto();
          const reg = await r.terminar();
          const prog = await Adapt.registrar(APP, objetivo.id, reg);
          await Adapt.ajustarNivel('perros:visual', reg, 3, 3, 5);
          UI.pantallaEncendida(false);
          setTimeout(() => UI.refuerzo({
            titulo: prog.selloNuevo ? 'Raza con sello' : 'Correcto: ' + objetivo.nombre,
            texto: `${objetivo.nombre} (${objetivo.origen} · ${objetivo.tamano}).`,
            dato: objetivo.curiosidad, sello: prog.selloNuevo,
            consultar: consultaCfg(objetivo),
            acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
              : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otra raza', fn: () => modoVisual(ctx) }]
          }), 420);
        } else {
          r.error(id, 'visual'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
          cons.poner('Esa no es la raza de la fotografía. Pruebe otra.', 'aviso');
        }
      });
    }
  }

  /* =================== MODO 2: ¿QUÉ RAZA SOY? =================== */
  async function modoPista(ctx = {}) {
    UI.pantallaEncendida(true);
    const lista = await todas();
    const nv = await Adapt.nivel('perros:pista', 3, 3, 4);
    const objetivo = await Adapt.elegir(APP, lista, ultimaId);
    ultimaId = objetivo.id;
    const distractores = barajar(lista.filter(p => p.id !== objetivo.id)).slice(0, nv.n - 1);
    const opciones = barajar([objetivo, ...distractores]);
    const prev = await Adapt.item(APP, objetivo.id);
    const r = Tracker.iniciar({
      app: APP, bloque: objetivo.grupo, modo: 'perros_pista', item_id: objetivo.id,
      distractores: distractores.map(d => d.id), dominio: 'memoria_semantica', dificultad: nv.n,
      n_opciones: nv.n, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Razas de Perros';
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: '¿Qué raza soy?', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona planta-pregunta">
        <div class="pista-grande"><p>${esc(objetivo.pista)}</p><p class="etiqueta">Origen: ${esc(objetivo.origen)} · Tamaño: ${esc(objetivo.tamano)}</p></div>
        <div class="rejilla-eleccion" style="--cols:${nv.n}">
          ${opciones.map(p => `<button class="carta carta-visual" type="button" data-id="${p.id}">
            <span class="foto-caja" data-foto="${p.id}"></span>
            <span class="cv-nombre">${esc(p.nombre)}</span>
          </button>`).join('')}
        </div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, objetivo.pista, {
      t: 'Una pista', fn: () => { r.ayuda(); cons.poner(`Grupo: ${GRUPOS_PERROS[objetivo.grupo]?.nombre || ''}. ${objetivo.descripcion}`); }
    });
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };
    for (const p of opciones) renderFoto(m.querySelector(`[data-foto="${p.id}"]`), p);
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
        await Adapt.ajustarNivel('perros:pista', reg, 3, 3, 4);
        UI.pantallaEncendida(false);
        setTimeout(() => UI.refuerzo({
          titulo: prog.selloNuevo ? 'Raza con sello' : objetivo.nombre,
          texto: objetivo.pista, dato: objetivo.curiosidad, sello: prog.selloNuevo,
          consultar: consultaCfg(objetivo),
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
            : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Siguiente', fn: () => modoPista(ctx) }]
        }), 420);
      } else {
        r.error(id, 'semantica'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Esa raza tiene otras características. Pruebe otra.', 'aviso');
      }
    });
  }

  /* =================== MODO 3: ENCICLOPEDIA Y NUESTROS PERROS =================== */
  async function enciclopedia(grp = 'todos', pag = 0) {
    const lista = await todas();
    const filtrada = grp === 'todos' ? lista : lista.filter(p => p.grupo === grp);
    const POR_PAG = 6;
    const totalPags = Math.max(1, Math.ceil(filtrada.length / POR_PAG));
    const pActual = Math.max(0, Math.min(totalPags - 1, pag));
    const trozo = filtrada.slice(pActual * POR_PAG, (pActual + 1) * POR_PAG);
    const estados = {};
    for (const p of trozo) estados[p.id] = await Adapt.item(APP, p.id);

    const m = vista(`${UI.cab({ etiqueta: `Enciclopedia · ${filtrada.length} razas`, titulo: 'Razas y Nuestros perros', boton: 'Volver' })}
      <div class="barra-filtros">
        <div class="filtros-scroll">
          ${[['todos', 'Todas'], ...Object.entries(GRUPOS_PERROS).map(([k, v]) => [k, v.nombre.split(' ')[0]])].map(([k, nom]) =>
            `<button class="boton suave chip-sm${grp === k ? ' on' : ''}" type="button" data-g="${k}">${esc(nom)}</button>`).join('')}
        </div>
        <button class="boton anadir-perro" type="button">Añadir nuestro</button>
      </div>
      <div class="zona herbario-zona">
        ${trozo.length ? `<div class="rejilla-herbario">${trozo.map(p => {
          const st = estados[p.id];
          return `<button class="carta ficha-herb" type="button" data-id="${p.id}">
            <span class="foto-caja" data-foto="${p.id}"></span>
            <span class="fh-txt"><strong>${esc(p.nombre)}</strong><span class="etiqueta">${esc(p.origen)}</span>
            <span class="a-marcas">${st.limpias >= Adapt.SELLO ? '<span class="mini-sello">Sello</span>' : [0, 1, 2].map(i => `<i class="${i < st.limpias ? 'on' : ''}"></i>`).join('')}</span></span>
          </button>`;
        }).join('')}</div>` : '<p class="nota">Aún no ha guardado ningún perro en «Nuestros perros». Pulse «Añadir nuestro» para guardar una foto y sus recuerdos.</p>'}
        ${totalPags > 1 ? `<div class="paginador">
          <button class="boton suave ant" type="button" ${pActual === 0 ? 'disabled' : ''}>Anterior</button>
          <span>Página ${pActual + 1} de ${totalPags}</span>
          <button class="boton suave sig" type="button" ${pActual >= totalPags - 1 ? 'disabled' : ''}>Siguiente</button>
        </div>` : ''}
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-g]').forEach(b => b.onclick = () => enciclopedia(b.dataset.g, 0));
    $('.anadir-perro', m).onclick = () => formularioPerro(() => enciclopedia('nuestros', 0));
    for (const p of trozo) renderFoto(m.querySelector(`[data-foto="${p.id}"]`), p);
    m.querySelectorAll('.ficha-herb').forEach(b => b.onclick = async () => {
      const p = await porId(b.dataset.id);
      if (p) abrirFicha(p, () => enciclopedia(grp, pActual));
    });
    if ($('.ant', m)) $('.ant', m).onclick = () => enciclopedia(grp, pActual - 1);
    if ($('.sig', m)) $('.sig', m).onclick = () => enciclopedia(grp, pActual + 1);
  }

  function abrirFicha(p, alCerrar) {
    const capa = UI.ventana(`
      <div class="v-cab"><div><p class="etiqueta">${esc(GRUPOS_PERROS[p.grupo]?.nombre || '')} · ${esc(p.origen)} · ${esc(p.tamano)}</p><h2>${esc(p.nombre)}</h2></div></div>
      <div class="ficha-modal">
        <div class="foto-caja modal-foto" data-mf="1"></div>
        <div class="ficha-modal-txt">
          <p>${esc(p.descripcion)}</p>
          <p class="dato"><span class="dato-t">Carácter e historia:</span> ${esc(p.curiosidad)}</p>
        </div>
      </div>
      <div class="v-voz"></div>`, [{ t: 'Cerrar', fn: alCerrar }]);
    renderFoto($('[data-mf]', capa), p);
    const vz = $('.v-voz', capa);
    vz.appendChild(Voz.boton(`${p.nombre}. ${p.descripcion} ${p.curiosidad}`));
    if (window.IA) vz.appendChild(IA.boton(consultaCfg(p), 'Consultar duda'));
  }

  function formularioPerro(alGuardar) {
    let foto = null;
    const capa = UI.ventana(`
      <h2>Añadir a «Nuestros perros»</h2>
      <div class="form-familiar">
        <label>Nombre del perro<input type="text" class="f-nombre" placeholder="Ej.: Toby (nuestro bretón)"></label>
        <label>Raza o cruce<input type="text" class="f-raza" placeholder="Ej.: Epagneul Bretón"></label>
        <label>Recuerdo o carácter<input type="text" class="f-desc" placeholder="Ej.: Era incansable en el campo y dormía a los pies del sofá"></label>
        <div class="fila-botones">
          <label class="boton suave">Elegir o hacer foto<input type="file" accept="image/*" capture="environment" class="f-foto" hidden></label>
        </div>
        <p class="nota f-estado">La foto se guarda únicamente dentro de esta tablet.</p>
      </div>`,
      [{ t: 'Cancelar', clase: 'suave' }, { t: 'Guardar perro', fn: async () => {
        const nombre = $('.f-nombre', capa).value.trim();
        if (!nombre) { UI.aviso('Escriba el nombre del perro.'); return; }
        const id = 'nuestro_' + Date.now();
        const raza = $('.f-raza', capa).value.trim() || 'De nuestra familia';
        const desc = $('.f-desc', capa).value.trim() || 'Compañero inolvidable de nuestra familia.';
        if (foto) await Medios.guardarFoto(`perro:${id}:foto`, foto, { autor: 'Nuestros perros' });
        const propios = await DB.get('perros:propios', []);
        propios.push({
          id, nombre, grupo: 'nuestros', origen: raza, tamano: 'De casa',
          descripcion: desc, pista: desc, curiosidad: desc
        });
        await DB.set('perros:propios', propios);
        UI.aviso('Guardado en Nuestros perros.');
        alGuardar && alGuardar();
      } }]);
    $('.f-foto', capa).onchange = e => { foto = e.target.files[0] || null; if (foto) $('.f-estado', capa).textContent = 'Foto preparada: ' + foto.name; };
  }

  function jugar(modo, ctx) {
    if (modo === 'perros_pista') return modoPista(ctx);
    return modoVisual(ctx);
  }

  return { portada, jugar, porId, todas, selladas };
})();
