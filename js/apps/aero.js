/* =====================================================================
   SUB-APP · AULA AERO (marca: aero)
   Actualización respetuosa de Ingeniería Aeronáutica (de 1975 al Grado
   en Ingeniería Aeroespacial actual), organizada en 6 asignaturas.
   Flujo por lección:
     1. Lectura comparativa («En los años 70» vs. «En el grado hoy») + voz
     2. Pequeña pregunta de repaso (3 opciones, cero penalizaciones,
        con botón «Releer lección» siempre disponible)
   ===================================================================== */
window.Aero = (() => {
  const APP = 'aero';
  const vista = (h, c) => UI.vista(h, c, 'aero');
  const { $, esc, barajar } = UI;
  let ultimaId = null;

  const porId = id => LECCIONES_AERO.find(l => l.id === id) || null;
  const deAsignatura = k => LECCIONES_AERO.filter(l => l.asignatura === k);

  /* Ilustración SVG de respaldo si faltase alguna fotografía */
  function dibujoAsig(k) {
    const col = (ASIGNATURAS_AERO[k] && ASIGNATURAS_AERO[k].color) || '#1a3d6e';
    return `<svg viewBox="0 0 160 110" aria-hidden="true">
      <rect width="160" height="110" fill="#e6eef7"/>
      <path d="M16 74c34-18 76-26 128-32" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="6 6" opacity=".45"/>
      <path d="M40 66l42-16 32-24 10 4-18 28 24 12-8 6-26-6-22 14-6-4 10-16-24-4z" fill="${col}"/>
    </svg>`;
  }

  function fotoAsig(k) {
    const loc = window.MEDIOS_LOCALES && window.MEDIOS_LOCALES['aero:' + k + ':foto'];
    if (loc && loc.url) {
      return `<img src="${loc.url}" alt="${esc(ASIGNATURAS_AERO[k]?.nombre || k)}">${loc.autor ? `<span class="credito">${esc(loc.autor)}${loc.licencia ? ' · ' + esc(loc.licencia) : ''}</span>` : ''}`;
    }
    return dibujoAsig(k);
  }

  async function repasadas(asig) {
    const lista = asig ? deAsignatura(asig) : LECCIONES_AERO;
    let n = 0;
    for (const l of lista) if ((await Adapt.item(APP, l.id)).limpias >= 1) n++;
    return n;
  }

  /* =================== PORTADA: 6 ASIGNATURAS =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const repTot = await repasadas();
    const progAsig = {};
    for (const k of Object.keys(ASIGNATURAS_AERO)) progAsig[k] = await repasadas(k);

    const m = vista(`${UI.cab({ etiqueta: `Aeronáutica: de 1975 a hoy · ${repTot} de ${LECCIONES_AERO.length} lecciones repasadas`, titulo: 'Aula Aero', boton: 'Inicio' })}
      <div class="zona rejilla-aero">
        ${Object.entries(ASIGNATURAS_AERO).map(([k, a]) => {
          const tot = deAsignatura(k).length, rep = progAsig[k];
          return `<button class="tile bloque tile-aero" type="button" data-a="${k}" style="--bloque:${a.color}">
            <span class="foto-caja aero-thumb">${fotoAsig(k)}</span>
            <span class="aero-card-txt">
              <span class="ac-t">${esc(a.nombre)}</span>
              <span class="ac-s">${esc(a.desc)}</span>
              <span class="aero-prog">${rep} de ${tot} lecciones repasadas</span>
            </span>
          </button>`;
        }).join('')}
      </div>`);
    $('.salir', m).onclick = App.inicio;
    m.querySelectorAll('[data-a]').forEach(b => b.onclick = () => asignatura(b.dataset.a));
  }

  /* =================== TEMARIO DE UNA ASIGNATURA =================== */
  async function asignatura(k) {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const a = ASIGNATURAS_AERO[k] || ASIGNATURAS_AERO.aerodinamica;
    const lista = deAsignatura(k);
    const estados = {};
    for (const l of lista) estados[l.id] = await Adapt.item(APP, l.id);

    const m = vista(`${UI.cab({ etiqueta: 'Aula Aero · Asignatura', titulo: a.nombre, color: a.color, boton: 'Asignaturas' })}
      <div class="zona rejilla-2x2">
        ${lista.map((l, idx) => {
          const st = estados[l.id];
          const marca = st.limpias >= Adapt.SELLO ? '<span class="mini-sello">Dominada</span>'
            : st.limpias >= 1 ? '<span class="aero-hecha">Repasada</span>'
            : `<span class="etiqueta">Lección ${idx + 1} de ${lista.length}</span>`;
          return `<button class="tile bloque leccion-tile" type="button" data-id="${l.id}" style="--bloque:${a.color}">
            <span class="leccion-cab"><span class="leccion-num">Tema ${idx + 1}</span>${marca}</span>
            <span class="ac-t">${esc(l.titulo)}</span>
            <span class="ac-s">${esc(l.clave)}</span>
          </button>`;
        }).join('')}
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-id]').forEach(b => b.onclick = () => abrirLeccion(porId(b.dataset.id), {}));
  }

  /* =================== LECCIÓN (1975 -> HOY) + PREGUNTA =================== */
  async function abrirLeccion(lec, ctx = {}) {
    if (!lec) return portada();
    UI.pantallaEncendida(true);
    ultimaId = lec.id;
    const a = ASIGNATURAS_AERO[lec.asignatura] || ASIGNATURAS_AERO.aerodinamica;
    const prev = await Adapt.item(APP, lec.id);
    const r = Tracker.iniciar({
      app: APP, bloque: lec.asignatura, modo: 'aero_leccion', item_id: lec.id,
      dominio: 'memoria_semantica', dificultad: 1, n_opciones: lec.opciones.length,
      exposiciones_previas: prev.vistas
    });

    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Aula Aero · ' + a.corto;
    const salir = async () => {
      await r.terminar({ abandonada: true });
      UI.pantallaEncendida(false);
      ctx.enSesion ? ctx.alSalir() : asignatura(lec.asignatura);
    };

    /* PASO 1: LA LECCIÓN */
    function pasoLectura(volverAPregunta = false) {
      const m = vista(`${UI.cab({ etiqueta: etq + ' · Lección', titulo: lec.titulo, color: a.color, boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona aero-leccion">
          <div class="aero-col-izq">
            <div class="foto-caja aero-foto-lec">${fotoAsig(lec.asignatura)}</div>
            <div class="aero-comp">
              <div class="comp-caja comp-70"><span class="comp-etq">En los años 70</span><p>${esc(lec.antes)}</p></div>
              <div class="comp-caja comp-hoy"><span class="comp-etq">En el grado hoy</span><p>${esc(lec.ahora)}</p></div>
            </div>
          </div>
          <div class="aero-col-der">
            <p class="aero-exp">${esc(lec.explicacion)}</p>
            <div class="aero-clave"><span class="comp-etq">Idea clave</span><p>${esc(lec.clave)}</p></div>
            <div class="aero-acciones">
              <span class="ia-hueco"></span>
              <button class="boton grande ir-preg" type="button">${volverAPregunta ? 'Volver a la pregunta' : 'Pasar a la pregunta'}</button>
            </div>
          </div>
        </div>`, 'tarea');
      const consultaCfg = {
        tema: 'Aula Aero · ' + a.nombre,
        titulo: lec.titulo,
        contexto: `Asignatura: ${a.nombre}. Lección: ${lec.titulo}. En los años 70: ${lec.antes} En el grado hoy: ${lec.ahora} Explicación: ${lec.explicacion} Idea clave: ${lec.clave}`,
        sugerencias: [
          'Explíquemelo con un ejemplo práctico',
          '¿Qué cambió exactamente respecto a 1975?',
          'Profundice un poco más en el aspecto técnico'
        ]
      };
      const textoVoz = `${lec.titulo}. En los años 70: ${lec.antes} En el grado hoy: ${lec.ahora} ${lec.explicacion} Idea clave: ${lec.clave}`;
      UI.consigna(m, 'Lea con calma esta puesta al día o pulse Escuchar. Cuando quiera, pase a la pregunta.');
      /* Conectar el botón Escuchar de la consigna al texto completo de la lección */
      const btnVoz = $('.consigna .altavoz', m);
      if (btnVoz) btnVoz.replaceWith(Voz.boton(textoVoz));
      if (window.IA) $('.ia-hueco', m).replaceWith(IA.boton(consultaCfg, 'Ampliar tema'));
      $('.ahora-no', m).onclick = salir;
      $('.ir-preg', m).onclick = pasoPregunta;
    }

    /* PASO 2: PEQUEÑA PREGUNTA DE REPASO */
    function pasoPregunta() {
      const ops = barajar(lec.opciones);
      const m = vista(`${UI.cab({ etiqueta: etq + ' · Pregunta de repaso', titulo: lec.titulo, color: a.color, boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona aero-preg">
          <div class="aero-enunciado"><p>${esc(lec.pregunta)}</p></div>
          <div class="opciones">
            ${ops.map((o, idx) => `<button class="carta" type="button" data-i="${idx}" data-ok="${o.ok ? '1' : '0'}">${esc(o.t)}</button>`).join('')}
          </div>
        </div>`, 'tarea');
      const cons = UI.consigna(m, 'Elija la respuesta correcta. Si desea repasar algún dato, pulse «Releer lección».', { t: 'Releer lección', fn: () => { r.ayuda(); pasoLectura(true); } });
      const btnVozP = $('.consigna .altavoz', m);
      if (btnVozP) btnVozP.replaceWith(Voz.boton(lec.pregunta));
      $('.ahora-no', m).onclick = salir;
      if (!r.t0) r.vista();

      let resuelta = false;
      m.querySelectorAll('.opciones .carta').forEach(b => b.onclick = async () => {
        if (resuelta) return;
        const idx = b.dataset.i;
        if (b.classList.contains('atenuada')) { r.toqueAtenuada(idx); return; }
        if (b.dataset.ok === '1') {
          resuelta = true;
          b.classList.add('correcta');
          r.acierto();
          const reg = await r.terminar();
          const prog = await Adapt.registrar(APP, lec.id, reg);
          UI.pantallaEncendida(false);
          const lista = deAsignatura(lec.asignatura);
          const pos = lista.findIndex(x => x.id === lec.id);
          const sig = lista[(pos + 1) % lista.length];
          setTimeout(() => UI.refuerzo({
            titulo: prog.selloNuevo ? 'Tema dominado' : 'Correcto',
            texto: lec.clave,
            dato: lec.dato,
            sello: prog.selloNuevo,
            consultar: {
              tema: 'Aula Aero · ' + a.nombre, titulo: lec.titulo,
              contexto: `Asignatura: ${a.nombre}. Lección: ${lec.titulo}. Antes (1975): ${lec.antes} Hoy: ${lec.ahora} ${lec.explicacion}`,
              sugerencias: ['Explíquemelo con un ejemplo práctico', '¿Qué libros o conceptos modernos se estudian sobre esto?', 'Cuénteme una curiosidad aeronáutica más']
            },
            acciones: ctx.enSesion
              ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
              : [{ t: 'Volver a la asignatura', clase: 'suave', fn: () => asignatura(lec.asignatura) },
                 { t: 'Siguiente lección', fn: () => abrirLeccion(sig, {}) }]
          }), 420);
        } else {
          r.error(idx, 'comprension');
          b.classList.add('atenuada');
          b.setAttribute('aria-disabled', 'true');
          cons.poner('Esa opción no encaja con lo que hemos visto. Puede probar otra o releer la lección.', 'aviso');
        }
      });
    }

    pasoLectura(false);
  }

  async function jugar(ctx = {}) {
    const lec = await Adapt.elegir(APP, LECCIONES_AERO, ultimaId);
    return abrirLeccion(lec, ctx);
  }

  return { portada, asignatura, abrirLeccion, jugar, porId, repasadas };
})();
