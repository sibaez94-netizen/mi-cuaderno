/* =====================================================================
   SUB-APP · OFICIO, CAMPO Y CASA  (funciones ejecutivas y secuenciación)
   Modos:
     ordenar     tocar los pasos en un orden que respete los requisitos
     detectar    localizar el paso cambiado de sitio en un expediente
     imprevisto  elegir qué hacer ante una incidencia a mitad de tarea
   ===================================================================== */
window.Oficio = (() => {
  const APP = 'oficio_campo_casa', DOMINIO = 'funciones_ejecutivas';
  const vista = (h, c) => UI.vista(h, c, 'paso');
  const { $, esc, barajar } = UI;
  const MODOS = {
    ordenar:    { nombre: 'Ordenar el protocolo', desc: 'Toque los pasos en el orden en que los haría.' },
    detectar:   { nombre: 'Encontrar el fallo',   desc: 'Un expediente con dos pasos cambiados de sitio.' },
    imprevisto: { nombre: 'Imprevisto',           desc: 'Algo se tuerce a mitad de tarea: ¿qué hace?' }
  };
  let ultimoId = null;
  const MODO_ILU = {
    ordenar: '<svg viewBox="0 0 80 60" aria-hidden="true"><g font-family="Fraunces,Georgia,serif" font-weight="700" font-size="13" fill="currentColor"><text x="6" y="17">1</text><text x="6" y="35">2</text><text x="6" y="53">3</text></g><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".55"><path d="M22 13h50M22 31h40M22 49h46"/></g></svg>',
    detectar: '<svg viewBox="0 0 80 60" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".45"><path d="M8 12h44M8 28h38M8 44h30"/></g><circle cx="56" cy="34" r="13" fill="none" stroke="currentColor" stroke-width="5"/><path d="M65 43l10 10" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>',
    imprevisto: '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M40 6l32 50H8z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M40 24v14" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="47" r="3.6" fill="currentColor"/></svg>'
  };

  /* ---------- utilidades de protocolo ---------- */
  const porId = id => PROTOCOLOS.find(p => p.id === id);
  const deBloque = b => PROTOCOLOS.filter(p => !b || p.bloque === b);

  // Reduce a n pasos quitando pasos "hoja" (que nadie necesita): el resto sigue siendo coherente
  function recortar(proto, n) {
    let pasos = proto.pasos.map(p => ({ ...p, req: [...p.req] }));
    while (pasos.length > n) {
      const hojas = pasos.filter(p => !pasos.some(q => q.req.includes(p.id)));
      const quitar = hojas[Math.floor(Math.random() * hojas.length)];
      pasos = pasos.filter(p => p !== quitar);
    }
    return pasos;
  }

  async function nPasos(modo, proto, referencia) {
    if (referencia) return proto.pasos.length;
    const nv = await Adapt.nivel('oficio:' + modo, 1, 1, 3);
    return Math.min(proto.pasos.length, 5 + nv.n);        // nivel 1→6, 2→7, 3→8 pasos
  }

  function cabecera(proto, modo, ctx) {
    const b = BLOQUES[proto.bloque];
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + b.corto + ' · ' + MODOS[modo].nombre;
    return UI.cab({ etiqueta: etq, titulo: proto.titulo, color: b.color, boton: 'Ahora no', claseBoton: 'ahora-no' }) + '<div class="consigna"></div>';
  }

  /* ---------- MODO ORDENAR ---------- */
  async function ordenar(proto, ctx) {
    const n = await nPasos('ordenar', proto, ctx.referencia);
    const pasos = recortar(proto, n);
    const ids = new Set(pasos.map(p => p.id));
    pasos.forEach(p => p.req = p.req.filter(r => ids.has(r)));
    const prog = await Adapt.item(APP, proto.id);
    const r = Tracker.iniciar({ app: APP, bloque: proto.bloque, modo: 'ordenar', item_id: proto.id, dominio: DOMINIO,
      dificultad: n, n_opciones: n, referencia: !!ctx.referencia, exposiciones_previas: prog.vistas });

    const m = vista(`${cabecera(proto, 'ordenar', ctx)}
      <div class="zona ordenar encaja" style="--n:${n}">
        <ol class="expediente" aria-label="Su expediente">${pasos.map((_, i) => `<li class="hueco"><span class="num">${i + 1}</span><span class="txt"></span></li>`).join('')}</ol>
        <div class="cartas"></div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, proto.intro + ' Toque el primer paso.', { t: 'Una pista', fn: pista });

    const colocados = [];
    const cartas = $('.cartas', m), huecos = m.querySelectorAll('.hueco');
    barajar(pasos).forEach(p => {
      const b = document.createElement('button');
      b.className = 'carta'; b.type = 'button'; b.dataset.id = p.id; b.textContent = p.t;
      b.onclick = () => tocar(b, p);
      cartas.appendChild(b);
    });

    const valido = p => p.req.every(x => colocados.includes(x));
    const libres = () => [...cartas.querySelectorAll('.carta:not(.usada)')];
    function limpiarAtenuadas() { cartas.querySelectorAll('.atenuada').forEach(c => { c.classList.remove('atenuada'); c.removeAttribute('aria-disabled'); }); }

    function tocar(b, p) {
      if (b.classList.contains('usada')) return;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(p.id); return; }
      if (valido(p)) {
        r.acierto();
        const h = huecos[colocados.length];
        colocados.push(p.id);
        h.className = 'colocado'; $('.txt', h).textContent = p.t;
        b.classList.add('usada'); b.disabled = true;   // la carta deja su hueco: nada se mueve de sitio
        limpiarAtenuadas();
        cartas.querySelectorAll('.resaltada').forEach(c => c.classList.remove('resaltada'));
        if (colocados.length === pasos.length) { cons.poner('Protocolo completo.', 'bien'); return fin(); }
        cons.poner(`Bien. ¿Qué va en ${UI.ordinal(colocados.length + 1)} lugar? (${colocados.length} de ${pasos.length} colocados)`);
      } else {
        r.error(p.id, 'paso_adelantado:' + p.id);
        b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner(p.porque, 'aviso');
      }
    }

    function pista() {
      const libre = libres().find(c => !c.classList.contains('atenuada') && valido(pasos.find(p => p.id === c.dataset.id)));
      if (!libre) return;
      r.ayuda(); libre.classList.add('resaltada');
      cons.poner('Le marco en dorado un paso que ya puede ir.');
    }

    $('.ahora-no', m).onclick = () => salir(r, ctx);
    r.vista(); UI.encajar(m);

    async function fin() {
      const reg = await r.terminar();
      await cerrarRonda(proto, reg, ctx, reg.errores_totales === 0 ? 'Ordenado a la primera.' : 'Protocolo completo y bien ordenado.');
    }
  }

  /* ---------- MODO DETECTAR EL FALLO ---------- */
  async function detectar(proto, ctx) {
    const n = await nPasos('detectar', proto, false);
    let pasos = recortar(proto, n);
    const ids = new Set(pasos.map(p => p.id));
    pasos.forEach(p => p.req = p.req.filter(x => ids.has(x)));
    // Mantener el orden del protocolo original (válido) y buscar un par a cambiar
    pasos.sort((a, b) => proto.pasos.findIndex(x => x.id === a.id) - proto.pasos.findIndex(x => x.id === b.id));
    const pares = [];
    for (let j = 1; j < pasos.length; j++)
      for (let i = Math.max(0, j - 3); i < j; i++)
        if (pasos[j].req.includes(pasos[i].id)) {
          // Solo cambios "limpios": que no descoloquen ningún otro paso intermedio
          const medio = pasos.slice(i + 1, j);
          if (!medio.some(k => k.req.includes(pasos[i].id)) && !medio.some(k => pasos[j].req.includes(k.id))) pares.push([i, j]);
        }
    const [i, j] = pares[Math.floor(Math.random() * pares.length)];
    const antes = pasos[i], despues = pasos[j];
    const mostrado = [...pasos]; mostrado[i] = despues; mostrado[j] = antes;

    const prog = await Adapt.item(APP, proto.id);
    const r = Tracker.iniciar({ app: APP, bloque: proto.bloque, modo: 'detectar', item_id: proto.id, dominio: DOMINIO,
      dificultad: n, n_opciones: n, referencia: false, exposiciones_previas: prog.vistas,
      distractores: [despues.id + '>' + antes.id] });

    const m = vista(`${cabecera(proto, 'detectar', ctx)}
      <div class="zona encaja">
        <ol class="lista-fallo" style="--n:${n}">${mostrado.map((p, k) => `<li><button class="carta" type="button" data-id="${esc(p.id)}"><span class="num">${k + 1}</span><span class="txt">${esc(p.t)}</span></button></li>`).join('')}</ol>
      </div>`, 'tarea');
    const cons = UI.consigna(m, 'En este expediente hay dos pasos cambiados de sitio. Toque uno de los dos.');
    $('.ahora-no', m).onclick = () => salir(r, ctx);

    m.querySelectorAll('.lista-fallo .carta').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(b.dataset.id); return; }
      if (b.dataset.id === antes.id || b.dataset.id === despues.id) {
        r.acierto();
        m.querySelectorAll('.lista-fallo .carta').forEach(c => c.disabled = true);
        m.querySelectorAll(`[data-id="${antes.id}"],[data-id="${despues.id}"]`).forEach(c => c.classList.add('correcta'));
        cons.poner('Encontrado.', 'bien');
        const reg = await r.terminar();
        await cerrarRonda(proto, reg, ctx, `«${despues.t}» no puede ir antes de «${antes.t}». ${despues.porque}`);
      } else {
        r.error(b.dataset.id, 'fallo_mal_localizado:' + b.dataset.id);
        b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Ese paso está bien colocado. Busque otro.', 'aviso');
      }
    });
    r.vista(); UI.encajar(m);
  }

  /* ---------- MODO IMPREVISTO ---------- */
  async function imprevisto(proto, ctx) {
    const im = proto.imprevisto;
    const hasta = proto.pasos.findIndex(p => p.id === im.tras);
    const hechos = proto.pasos.slice(0, hasta + 1);
    const ops = barajar(im.opciones);
    const prog = await Adapt.item(APP, proto.id);
    const r = Tracker.iniciar({ app: APP, bloque: proto.bloque, modo: 'imprevisto', item_id: proto.id, dominio: DOMINIO,
      dificultad: hechos.length, n_opciones: ops.length, referencia: false, exposiciones_previas: prog.vistas });

    const m = vista(`${cabecera(proto, 'imprevisto', ctx)}
      <div class="zona imprevisto encaja">
        <div class="hechos-caja">
          <p class="etiqueta">Hecho hasta ahora</p>
          <ol class="hechos">${hechos.map(p => `<li>${esc(p.t)}</li>`).join('')}</ol>
        </div>
        <div class="opciones">${ops.map((o, k) => `<button class="carta" type="button" data-k="${k}">${esc(o.t)}</button>`).join('')}</div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, im.texto + ' ¿Qué hace?');
    $('.consigna', m).classList.add('incidencia');
    $('.ahora-no', m).onclick = () => salir(r, ctx);

    m.querySelectorAll('.opciones .carta').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      const o = ops[+b.dataset.k];
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(b.dataset.k); return; }
      if (o.ok) {
        r.acierto(); b.classList.add('correcta');
        m.querySelectorAll('.opciones .carta').forEach(c => c.disabled = true);
        const reg = await r.terminar();
        await cerrarRonda(proto, reg, ctx, o.porque);
      } else {
        r.error(b.dataset.k, 'decision_imprevisto');
        b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Hay una opción más segura. ' + im.texto, 'aviso');
      }
    });
    r.vista(); UI.encajar(m);
  }

  /* ---------- cierre común ---------- */
  async function cerrarRonda(proto, reg, ctx, texto) {
    const p = await Adapt.registrar(APP, proto.id, reg);
    await Adapt.ajustarNivel('oficio:' + reg.modo, reg, 1, 1, 3);
    ultimoId = proto.id;
    const titulo = p.selloNuevo ? 'Expediente archivado' : (proto.bloque === 'notaria' ? 'Expediente resuelto' : 'Trabajo bien hecho');
    setTimeout(() => UI.refuerzo({
      titulo, texto, dato: proto.dato, sello: p.selloNuevo,
      consultar: {
        tema: 'Paso a Paso · ' + (BLOQUES[proto.bloque]?.nombre || ''),
        titulo: proto.titulo,
        etiqueta: 'Ampliar información',
        contexto: `Tema: ${BLOQUES[proto.bloque]?.nombre || ''}. Procedimiento: ${proto.titulo}. Pasos: ${proto.pasos.map(x => x.t).join(' → ')}. Dato: ${proto.dato}`,
        sugerencias: proto.bloque === 'notaria'
          ? ['¿Qué documentos o detalles conviene vigilar hoy en este trámite?', '¿Ha cambiado algo en los últimos años respecto a este expediente?', 'Explíqueme algún paso con un ejemplo práctico']
          : ['¿Qué detalle práctico conviene vigilar más?', '¿Cuál es el fallo más habitual al hacerlo?', 'Amplíeme algún consejo útil sobre esta tarea']
      },
      acciones: ctx.enSesion
        ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
        : [{ t: 'Terminar', clase: 'suave', fn: () => menuModos(ctx.bloque) }, { t: 'Otro expediente', fn: () => jugar(ctx.bloque, reg.modo) }]
    }), 600);
  }

  async function salir(r, ctx) {
    await r.terminar({ abandonada: true });
    if (ctx.enSesion) ctx.alSalir(); else menuModos(ctx.bloque);
  }

  /* ---------- entrada pública ---------- */
  async function jugar(bloque, modo, opciones = {}) {
    const ctx = { bloque, ...opciones };
    let proto = opciones.protocolo ? porId(opciones.protocolo) : await Adapt.elegir(APP, deBloque(bloque), ultimoId);
    UI.pantallaEncendida(true);
    if (modo === 'ordenar') return ordenar(proto, ctx);
    if (modo === 'detectar') return detectar(proto, ctx);
    return imprevisto(proto, ctx);
  }

  function menu() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const fotoBloque = k => {
      const loc = window.MEDIOS_LOCALES && window.MEDIOS_LOCALES['bloque:' + k + ':foto'];
      return loc ? `<span class="tile-foto"><img src="${loc.url}" alt="${esc(BLOQUES[k].nombre)}"></span>` : `<span class="tile-ilu">${Marca.BLOQUE[k]}</span>`;
    };
    const m = vista(`${UI.cab({ etiqueta: 'Oficio, campo y casa · ' + PROTOCOLOS.length + ' expedientes', titulo: 'Paso a Paso', boton: 'Inicio' })}
      <div class="zona rejilla-temas">${Object.entries(BLOQUES).map(([k, b]) =>
        `<button class="tile bloque tile-con-foto" type="button" data-b="${k}" style="--bloque:${b.color}">${fotoBloque(k)}<span class="tile-txt"><span class="ac-t">${esc(b.nombre)}</span><span class="ac-s">${deBloque(k).length} expedientes</span></span></button>`).join('')}
        <button class="tile archivo-tile" type="button"><span class="tile-ilu">${Marca.BLOQUE.archivo}</span><span class="tile-txt"><span class="ac-t">Su archivo</span><span class="ac-s">Los expedientes que ha resuelto y sus sellos</span></span></button>
      </div>`);
    $('.salir', m).onclick = App.inicio;
    $('.archivo-tile', m).onclick = () => archivo('notaria');
    m.querySelectorAll('.bloque').forEach(b => b.onclick = () => menuModos(b.dataset.b));
  }

  function menuModos(bloque) {
    UI.pantallaEncendida(false);
    const b = BLOQUES[bloque];
    const m = vista(`${UI.cab({ etiqueta: 'Paso a Paso · ' + b.nombre, titulo: 'Elija el tipo de reto', color: b.color, boton: 'Otro tema' })}
      <div class="zona modos">${Object.entries(MODOS).map(([k, md]) =>
        `<button class="modo" type="button" data-m="${k}" style="--bloque:${b.color}"><span class="m-ilu">${MODO_ILU[k]}</span><span class="m-nombre">${esc(md.nombre)}</span><span class="m-desc">${esc(md.desc)}</span></button>`).join('')}
      </div>`);
    $('.salir', m).onclick = menu;
    m.querySelectorAll('.modo').forEach(x => x.onclick = () => jugar(bloque, x.dataset.m));
  }

  /* Archivo: lo que ha resuelto (solo crece), con pestañas por tema para que todo quepa holgado */
  async function archivo(tema = 'notaria') {
    App.salirDeInicio();
    const b = BLOQUES[tema] || BLOQUES.notaria;
    const items = [];
    for (const p of deBloque(tema)) {
      const pr = await Adapt.item(APP, p.id);
      const pts = Math.min(pr.limpias, Adapt.SELLO);
      items.push(`<li class="archivo-fila ${pts >= Adapt.SELLO ? 'archivado' : ''}">
        <span class="a-titulo">${esc(p.titulo)}</span>
        ${pts >= Adapt.SELLO ? '<span class="mini-sello">Archivado</span>' : `<span class="a-marcas" aria-label="${pts} de ${Adapt.SELLO}">${[0, 1, 2].map(i => `<i class="${i < pts ? 'on' : ''}"></i>`).join('')}</span>`}</li>`);
    }
    const totArch = await archivados();
    const m = vista(`${UI.cab({ etiqueta: `Paso a Paso · ${totArch} de ${PROTOCOLOS.length} expedientes archivados`, titulo: 'Su archivo', boton: 'Volver' })}
      <div class="barra-filtros">
        <div class="filtros-scroll">${Object.entries(BLOQUES).map(([k, bl]) =>
          `<button class="boton suave chip-sm${k === tema ? ' on' : ''}" type="button" data-t="${k}">${esc(bl.nombre)}</button>`).join('')}</div>
      </div>
      <div class="zona archivo-panel" style="--bloque:${b.color}">
        <ul class="archivo-lista">${items.join('')}</ul>
      </div>`);
    $('.salir', m).onclick = menu;
    m.querySelectorAll('[data-t]').forEach(x => x.onclick = () => archivo(x.dataset.t));
  }

  async function archivados() {
    let n = 0;
    for (const p of PROTOCOLOS) if ((await Adapt.item(APP, p.id)).limpias >= Adapt.SELLO) n++;
    return n;
  }

  return { APP, menu, jugar, archivo, archivados, porId };
})();
