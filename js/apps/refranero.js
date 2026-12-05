/* =====================================================================
   SUB-APP · REFRANERO Y PALABRAS DE LA TIERRA (marca: refranero)
   Tres apartados:
     1. Completar el refrán (memoria semántica)
     2. La palabra intrusa (funciones ejecutivas / categorización)
     3. Colección de refranes (consulta libre con sellos)
   ===================================================================== */
window.Refranero = (() => {
  const APP = 'refranero';
  const vista = (h, c) => UI.vista(h, c, 'refranero');
  const { $, esc, barajar } = UI;
  let ultimoRef = null, ultimaInt = null;

  async function sellados() {
    let n = 0;
    for (const r of REFRANERO) if ((await Adapt.item(APP, r.id)).limpias >= Adapt.SELLO) n++;
    return n;
  }

  function porId(id) {
    const r = REFRANERO.find(x => x.id === id);
    if (r) return { titulo: r.inicio + ' ' + r.fin };
    const i = INTRUSAS.find(x => x.id === id);
    if (i) return { titulo: i.tema };
    return null;
  }

  /* =================== PORTADA =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const s = await sellados();
    const m = vista(`${UI.cab({ etiqueta: `Refranero y Palabras de la Tierra · ${s} de ${REFRANERO.length} con sello`, titulo: 'Refranero', boton: 'Inicio' })}
      <div class="zona modos">
        <button class="modo" type="button" data-m="completar" style="--bloque:#8a4b1f">
          <span class="m-ilu">${Marca.ESCENA.refran_completar}</span>
          <span class="m-nombre">Completar el refrán</span>
          <span class="m-desc">Lea el comienzo de un refrán español y elija cómo termina.</span>
        </button>
        <button class="modo" type="button" data-m="intrusa" style="--bloque:#b57420">
          <span class="m-ilu">${Marca.ESCENA.refran_intrusa}</span>
          <span class="m-nombre">La palabra intrusa</span>
          <span class="m-desc">Cuatro palabras en pantalla: toque la que no pertenece al grupo.</span>
        </button>
        <button class="modo" type="button" data-m="coleccion" style="--bloque:#6e5034">
          <span class="m-ilu">${Marca.ESCENA.refran_coleccion}</span>
          <span class="m-nombre">Colección de refranes</span>
          <span class="m-desc">Repase los ${REFRANERO.length} refranes con su significado y sus sellos.</span>
        </button>
      </div>`);
    $('.salir', m).onclick = App.inicio;
    $('[data-m="completar"]', m).onclick = () => completar({});
    $('[data-m="intrusa"]', m).onclick = () => intrusa({});
    $('[data-m="coleccion"]', m).onclick = () => coleccion('todos', 0);
  }

  /* =================== MODO 1: COMPLETAR EL REFRÁN =================== */
  async function completar(ctx = {}) {
    UI.pantallaEncendida(true);
    const item = await Adapt.elegir(APP, REFRANERO, ultimoRef);
    ultimoRef = item.id;
    const prev = await Adapt.item(APP, item.id);
    const opciones = barajar([item.fin, ...item.distractores]);
    const r = Tracker.iniciar({
      app: APP, bloque: item.bloque, modo: 'refranero_completar', item_id: item.id,
      distractores: item.distractores, dominio: 'memoria_semantica', dificultad: 1,
      n_opciones: opciones.length, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Refranero';
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: 'Complete el refrán', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona refran-zona">
        <div class="refran-marco">
          <p class="etiqueta">${esc(BLOQUES_REFRAN[item.bloque] || '')}</p>
          <p class="refran-inicio">«${esc(item.inicio)} …»</p>
        </div>
        <div class="opciones">
          ${opciones.map(op => `<button class="carta refran-op" type="button" data-op="${esc(op)}">${esc(op)}</button>`).join('')}
        </div>
      </div>`, 'tarea');
    const cons = UI.consigna(m, `${item.inicio} ¿Cómo sigue este refrán?`, {
      t: 'Una pista', fn: () => { r.ayuda(); cons.poner('Significado: ' + item.significado); }
    });
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };
    r.vista();
    let resuelta = false;
    m.querySelectorAll('.refran-op').forEach(b => b.onclick = async () => {
      if (resuelta) return;
      const op = b.dataset.op;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(op); return; }
      if (op === item.fin) {
        resuelta = true; b.classList.add('correcta'); r.acierto();
        const reg = await r.terminar();
        const prog = await Adapt.registrar(APP, item.id, reg);
        UI.pantallaEncendida(false);
        setTimeout(() => UI.refuerzo({
          titulo: prog.selloNuevo ? 'Refrán con sello' : 'Así se dice',
          texto: `«${item.inicio} ${item.fin}»`, dato: item.significado, sello: prog.selloNuevo,
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
            : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otro refrán', fn: () => completar(ctx) }]
        }), 420);
      } else {
        r.error(op, 'refran'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner('Ese final no encaja con el dicho tradicional. Pruebe otro.', 'aviso');
      }
    });
  }

  /* =================== MODO 2: LA PALABRA INTRUSA =================== */
  async function intrusa(ctx = {}) {
    UI.pantallaEncendida(true);
    const item = await Adapt.elegir(APP, INTRUSAS, ultimaInt);
    ultimaInt = item.id;
    const prev = await Adapt.item(APP, item.id);
    const pals = barajar(item.palabras);
    const r = Tracker.iniciar({
      app: APP, bloque: 'intrusa', modo: 'refranero_intrusa', item_id: item.id,
      distractores: item.palabras.filter(x => x !== item.intrusa), dominio: 'funciones_ejecutivas',
      dificultad: 1, n_opciones: pals.length, exposiciones_previas: prev.vistas
    });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Refranero';
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: 'La palabra intrusa', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona rejilla-2x2">
        ${pals.map(w => `<button class="carta intrusa-op" type="button" data-w="${esc(w)}">${esc(w)}</button>`).join('')}
      </div>`, 'tarea');
    const cons = UI.consigna(m, 'Tres de estas palabras pertenecen al mismo tema y una sobra. Toque la intrusa.', {
      t: 'Una pista', fn: () => { r.ayuda(); cons.poner(`Tres de ellas tienen que ver con: ${item.tema.toLowerCase()}.`); }
    });
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); };
    r.vista();
    let resuelta = false;
    m.querySelectorAll('.intrusa-op').forEach(b => b.onclick = async () => {
      if (resuelta) return;
      const w = b.dataset.w;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(w); return; }
      if (w === item.intrusa) {
        resuelta = true; b.classList.add('correcta'); r.acierto();
        const reg = await r.terminar();
        const prog = await Adapt.registrar(APP, item.id, reg);
        UI.pantallaEncendida(false);
        setTimeout(() => UI.refuerzo({
          titulo: prog.selloNuevo ? 'Grupo dominado' : 'Exacto: ' + item.intrusa,
          texto: `Tema del grupo: ${item.tema}.`, dato: item.motivo, sello: prog.selloNuevo,
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
            : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otro grupo', fn: () => intrusa(ctx) }]
        }), 420);
      } else {
        r.error(w, 'categorizacion'); b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner(`«${w}» sí forma parte del grupo. Busque la que desentona.`, 'aviso');
      }
    });
  }

  /* =================== MODO 3: COLECCIÓN =================== */
  async function coleccion(bloque = 'todos', pag = 0) {
    const lista = bloque === 'todos' ? REFRANERO : REFRANERO.filter(x => x.bloque === bloque);
    const POR_PAG = 6;
    const totalPags = Math.max(1, Math.ceil(lista.length / POR_PAG));
    const pActual = Math.max(0, Math.min(totalPags - 1, pag));
    const trozo = lista.slice(pActual * POR_PAG, (pActual + 1) * POR_PAG);
    const estados = {};
    for (const x of trozo) estados[x.id] = await Adapt.item(APP, x.id);

    const m = vista(`${UI.cab({ etiqueta: `Colección · ${lista.length} refranes`, titulo: 'Colección de refranes', boton: 'Volver' })}
      <div class="barra-filtros">
        <div class="filtros-scroll">
          ${[['todos', 'Todos'], ...Object.entries(BLOQUES_REFRAN)].map(([k, nom]) =>
            `<button class="boton suave chip-sm${bloque === k ? ' on' : ''}" type="button" data-b="${k}">${esc(nom)}</button>`).join('')}
        </div>
      </div>
      <div class="zona herbario-zona">
        <div class="rejilla-refranes">${trozo.map(x => {
          const st = estados[x.id];
          return `<button class="carta card-refran" type="button" data-id="${x.id}">
            <span class="cr-dicho">«${esc(x.inicio)} ${esc(x.fin)}»</span>
            <span class="cr-pie"><span class="etiqueta">${esc(BLOQUES_REFRAN[x.bloque] || '')}</span>
            <span class="a-marcas">${st.limpias >= Adapt.SELLO ? '<span class="mini-sello">Sello</span>' : [0, 1, 2].map(i => `<i class="${i < st.limpias ? 'on' : ''}"></i>`).join('')}</span></span>
          </button>`;
        }).join('')}</div>
        ${totalPags > 1 ? `<div class="paginador">
          <button class="boton suave ant" type="button" ${pActual === 0 ? 'disabled' : ''}>Anterior</button>
          <span>Página ${pActual + 1} de ${totalPags}</span>
          <button class="boton suave sig" type="button" ${pActual >= totalPags - 1 ? 'disabled' : ''}>Siguiente</button>
        </div>` : ''}
      </div>`);
    $('.salir', m).onclick = portada;
    m.querySelectorAll('[data-b]').forEach(b => b.onclick = () => coleccion(b.dataset.b, 0));
    m.querySelectorAll('.card-refran').forEach(b => b.onclick = () => {
      const x = REFRANERO.find(r => r.id === b.dataset.id);
      if (!x) return;
      const capa = UI.ventana(`<p class="etiqueta">${esc(BLOQUES_REFRAN[x.bloque] || '')}</p>
        <h2>«${esc(x.inicio)} ${esc(x.fin)}»</h2>
        <p class="dato">${esc(x.significado)}</p><div class="v-voz"></div>`, [{ t: 'Cerrar' }]);
      $('.v-voz', capa).appendChild(Voz.boton(`${x.inicio} ${x.fin}. ${x.significado}`));
    });
    if ($('.ant', m)) $('.ant', m).onclick = () => coleccion(bloque, pActual - 1);
    if ($('.sig', m)) $('.sig', m).onclick = () => coleccion(bloque, pActual + 1);
  }

  function jugar(modo, ctx) {
    if (modo === 'refranero_intrusa') return intrusa(ctx);
    return completar(ctx);
  }

  return { portada, jugar, porId, sellados };
})();
