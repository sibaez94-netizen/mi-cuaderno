/* =====================================================================
   SUB-APP · LA LISTA DEL DOMINGO
   Herramienta real para la compra de fruta del domingo, con ejercicios
   integrados que nunca bloquean su uso:
     1. Presupuesto            (botones grandes o importe libre)
     2. Llenar la cesta        estimación «¿cuánto es, más o menos?» (cálculo)
                               reajuste si se pasa del presupuesto (f. ejecutivas)
     3. «Ya estoy en el puesto» recuerdo de la lista (memoria diferida) y lista gigante para tachar
     4. La vuelta              reunir el cambio exacto con monedas y billetes (cálculo)
   Además: «Practicar cuentas» (sin compra real) y «Lo gastado» (historial).
   ===================================================================== */
window.Lista = (() => {
  const APP = 'lista_domingo';
  const vista = (h, c) => UI.vista(h, c, 'cesta');
  const { $, esc, barajar } = UI;
  const eur = n => (Math.round(n * 100) / 100).toFixed(2).replace('.', ',') + ' €';
  const cant = (q, u) => u === 'kg' ? String(q).replace('.', ',') + ' kg' : q + (q === 1 ? ' unidad' : ' unidades');
  const mesActual = () => new Date().getMonth() + 1;
  const deTemporada = f => f.meses === 'todo' || f.meses.includes(mesActual());
  const porId = id => FRUTAS.find(f => f.id === id);

  const dibujo = f => {
    const loc = window.MEDIOS_LOCALES && window.MEDIOS_LOCALES['fruta:' + f.id + ':foto'];
    return loc ? `<span class="fruta-foto"><img src="${loc.url}" alt="${esc(f.nombre)}"></span>` : Marca.fruta(f);
  };
  const pieza = c => Marca.pieza(c);

  /* ---------- almacenamiento ---------- */
  const lista = () => DB.get('lista:actual', null);
  const guardar = l => DB.set('lista:actual', l);
  async function precio(f) { const p = await DB.get('lista:precios', {}); return p[f.id] ?? f.precio; }
  async function fijarPrecio(f, v) { const p = await DB.get('lista:precios', {}); p[f.id] = v; await DB.set('lista:precios', p); }
  const coste = it => Math.round(it.cant * it.precio * 100) / 100;
  const total = l => Math.round(l.items.reduce((a, it) => a + coste(it), 0) * 100) / 100;

  /* ---------- ventanas propias (no se cierran solas) ---------- */
  function capa(html, clase = '') {
    const c = document.createElement('div');
    c.className = 'capa';
    c.innerHTML = `<div class="ventana ${clase}" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(c);
    return c;
  }

  /* Teclado de importes: devuelve un número o null */
  function pedirImporte(titulo, inicial) {
    return new Promise(res => {
      let v = inicial ? String(inicial.toFixed(2)).replace('.', ',') : '';
      const c = capa(`<div class="v-cuerpo"><h2>${esc(titulo)}</h2><p class="importe-vista"></p>
        <div class="pin-teclas">${['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '<'].map(k =>
          `<button class="boton suave" type="button" data-k="${k}">${k === '<' ? 'Borrar' : k}</button>`).join('')}</div></div>
        <div class="v-acciones"><button class="boton suave no" type="button">Cancelar</button><button class="boton si" type="button">Aceptar</button></div>`, 'pin');
      const vista = $('.importe-vista', c);
      const pinta = () => vista.textContent = (v || '0') + ' €';
      pinta();
      c.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const k = b.dataset.k;
        if (k === '<') v = v.slice(0, -1);
        else if (k === ',') { if (!v.includes(',')) v = (v || '0') + ','; }
        else if (!(v.includes(',') && v.split(',')[1].length >= 2) && v.length < 6) v += k;
        pinta();
      });
      $('.no', c).onclick = () => { c.remove(); res(null); };
      $('.si', c).onclick = () => { const n = parseFloat((v || '0').replace(',', '.')); c.remove(); res(n > 0 ? n : null); };
    });
  }

  /* Opciones de estimación: la buena redondeada a 10 céntimos y dos distractoras claramente distintas */
  function opcionesEstimacion(exacto) {
    const r = x => Math.max(0.1, Math.round(x * 10) / 10);
    const buena = r(exacto);
    const f = barajar([[0.62, 1.4], [0.7, 1.55], [0.55, 1.35], [1.35, 1.75], [0.5, 0.72]])[0];
    let malas = f.map(k => r(exacto * k)).filter(x => Math.abs(x - buena) / buena >= 0.15);
    malas = [...new Set(malas)].slice(0, 2);
    while (malas.length < 2) malas.push(r(buena * (malas.length ? 1.8 : 0.5)));
    return barajar([{ v: buena, ok: true }, ...malas.map(v => ({ v, ok: false }))]);
  }

  /* =================== PORTADA DE LA APP =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const l = await lista();
    const hist = await DB.get('lista:historial', []);
    let estado = 'Empezar la lista de este domingo';
    if (l && !l.comprada) estado = l.apuntada ? `Lista preparada: ${l.items.length} frutas, ${eur(total(l))}` : `Lista a medias: ${l.items.length} frutas apuntadas`;
    const m = vista(`${UI.cab({ etiqueta: 'La fruta del domingo', titulo: 'La Cesta', boton: 'Inicio' })}
      <div class="zona lista-portada">
        <button class="tile grande-acc mi-lista" type="button"><span class="tile-ilu">${Marca.ESCENA.lista}</span><span class="tile-txt"><span class="ac-t">Mi lista del domingo</span><span class="ac-s">${esc(estado)}</span></span></button>
        <button class="tile practicar" type="button"><span class="tile-ilu">${Marca.ESCENA.cuentas}</span><span class="tile-txt"><span class="ac-t">Practicar cuentas</span><span class="ac-s">Precios y vueltas, sin comprar</span></span></button>
        <button class="tile gastado" type="button"><span class="tile-ilu">${Marca.ESCENA.gastado}</span><span class="tile-txt"><span class="ac-t">Lo gastado</span><span class="ac-s">${hist.length ? `${hist.length} compras apuntadas` : 'Aún no hay compras'}</span></span></button>
      </div>`);
    $('.salir', m).onclick = App.inicio;
    $('.mi-lista', m).onclick = miLista;
    $('.practicar', m).onclick = () => practicar({});
    $('.gastado', m).onclick = gastado;
  }

  async function miLista() {
    const l = await lista();
    if (!l || l.comprada) return presupuesto();
    if (!l.apuntada) return cesta();
    return preparada();
  }

  /* =================== 1. PRESUPUESTO =================== */
  function presupuesto() {
    const m = vista(`${UI.cab({ etiqueta: 'La Cesta · Paso 1 de 4', titulo: 'El presupuesto', boton: 'Volver' })}
      <div class="consigna"></div>
      <div class="zona botonera">${[10, 15, 20, 25, 30].map(v => `<button class="boton suave importe" type="button" data-v="${v}">${v} €</button>`).join('')}
        <button class="boton suave importe otra" type="button">Otra cantidad</button></div>`);
    UI.consigna(m, '¿Cuánto quiere gastar este domingo en la frutería?');
    $('.salir', m).onclick = portada;
    const empezar = async v => { await guardar({ presupuesto: v, items: [], creada: new Date().toISOString(), apuntada: null, tachados: [], comprada: false }); cesta(); };
    m.querySelectorAll('.importe[data-v]').forEach(b => b.onclick = () => empezar(+b.dataset.v));
    $('.otra', m).onclick = async () => { const v = await pedirImporte('¿Cuánto quiere gastar?'); if (v) empezar(v); };
  }

  /* =================== 2. LA CESTA =================== */
  async function cesta() {
    const l = await lista();
    const catalogo = FRUTAS.filter(deTemporada);
    const gastado = total(l), queda = l.presupuesto - gastado;
    const pct = Math.min(100, 100 * gastado / l.presupuesto);
    const m = vista(`${UI.cab({ etiqueta: 'La Cesta · Paso 2 de 4', titulo: 'Llenar la cesta', boton: 'Volver' })}
      <div class="consigna"></div>
      <div class="zona cesta-zona">
        <div class="catalogo" style="--k:${catalogo.length}">${catalogo.map(f => `<button class="fruta ${l.items.some(i => i.id === f.id) ? 'en-cesta' : ''}" type="button" data-id="${f.id}">${dibujo(f)}<span>${esc(f.nombre)}</span></button>`).join('')}</div>
        <aside class="cesta-lado">
          <div class="monedero">
            <div class="mon-cifras"><span>Presupuesto <b>${eur(l.presupuesto)}</b></span><span>Le quedan <b>${eur(queda)}</b></span></div>
            <div class="mon-barra"><i style="width:${pct}%"></i></div>
          </div>
          <ul class="cesta-items">${l.items.length ? l.items.map((it, k) => `<li><button class="item" type="button" data-k="${k}"><span>${esc(porId(it.id).nombre)}</span><span>${cant(it.cant, porId(it.id).unidad)}</span><b>${eur(coste(it))}</b></button></li>`).join('') : '<li class="vacia">La cesta está vacía. Toque una fruta para apuntarla.</li>'}</ul>
          <button class="boton terminada" type="button" ${l.items.length ? '' : 'disabled'}>Lista terminada</button>
        </aside>
      </div>`, 'tarea');
    UI.consigna(m, l.items.length ? 'Toque otra fruta para añadirla, o una de la cesta para quitarla.' : 'Toque la fruta que quiere comprar.');
    $('.salir', m).onclick = portada;
    m.querySelectorAll('.fruta').forEach(b => b.onclick = () => elegirCantidad(porId(b.dataset.id)));
    m.querySelectorAll('.item').forEach(b => b.onclick = async () => {
      const it = l.items[+b.dataset.k];
      if (await UI.preguntar(`¿Quitar ${porId(it.id).nombre.toLowerCase()} de la lista?`, 'Quitar', 'Dejarlo')) {
        l.items.splice(+b.dataset.k, 1); await guardar(l); cesta();
      }
    });
    $('.terminada', m).onclick = async () => { l.apuntada = new Date().toISOString(); await guardar(l); preparada(); };
  }

  /* Elegir cantidad + estimación, en una sola ventana */
  async function elegirCantidad(f) {
    const l = await lista();
    let p = await precio(f);
    const previo = l.items.find(i => i.id === f.id);
    const cantidades = f.unidad === 'kg' ? [0.5, 1, 1.5, 2, 2.5, 3] : [1, 2, 3, 4];
    const c = capa(`<div class="v-cuerpo">
        <div class="v-cab"><h2>${esc(f.nombre)}</h2>${dibujo(f)}</div>
        <p class="ref-texto precio-linea"></p>
        <p class="etiqueta">${previo ? `Ya lleva ${cant(previo.cant, f.unidad)}. ¿Cuánto quiere en total?` : '¿Cuánto quiere?'}</p>
        <div class="cantidades">${cantidades.map(q => `<button class="boton suave" type="button" data-q="${q}">${cant(q, f.unidad)}</button>`).join('')}</div>
      </div>
      <div class="v-acciones"><button class="boton suave cancelar" type="button">Cancelar</button><button class="boton suave cambiar-precio" type="button">Cambiar precio</button></div>`);
    const linea = $('.precio-linea', c);
    const pintaPrecio = () => linea.textContent = `${eur(p)} ${f.unidad === 'kg' ? 'el kilo' : 'la unidad'}`;
    pintaPrecio();
    $('.cancelar', c).onclick = () => c.remove();
    $('.cambiar-precio', c).onclick = async () => { const v = await pedirImporte(`Precio de ${f.nombre.toLowerCase()}`, p); if (v) { p = v; await fijarPrecio(f, v); pintaPrecio(); } };
    c.querySelectorAll('[data-q]').forEach(b => b.onclick = () => estimar(c, f, +b.dataset.q, p, previo));
  }

  /* Micro-ejercicio de estimación antes de sumar */
  async function estimar(c, f, q, p, previo) {
    const exacto = q * p;
    const ops = opcionesEstimacion(exacto);
    const prog = await Adapt.item(APP, 'est:' + f.id);
    const r = Tracker.iniciar({ app: APP, bloque: 'cesta', modo: 'estimacion', item_id: f.id, dominio: 'calculo',
      dificultad: q % 1 ? 2 : 1, n_opciones: 3, exposiciones_previas: prog.vistas });
    const preg = `${cant(q, f.unidad)} a ${eur(p)} ${f.unidad === 'kg' ? 'el kilo' : 'la unidad'}. ¿Cuánto es, más o menos?`;
    $('.ventana', c).innerHTML = `<div class="v-cuerpo"><div class="v-cab"><h2>${esc(f.nombre)}</h2>${dibujo(f)}</div>
        <p class="ref-texto pregunta">${esc(preg)}</p>
        <div class="estimaciones">${ops.map((o, k) => `<button class="carta est" type="button" data-k="${k}">${eur(o.v)}</button>`).join('')}</div>
        <p class="nota aviso-est" hidden></p></div>
      <div class="v-acciones"><span class="voz-hueco"></span><button class="boton suave sin-calcular" type="button">Apuntar sin calcular</button></div>`;
    $('.voz-hueco', c).replaceWith(Voz.boton(preg));
    r.vista();
    const anotar = async () => {
      c.remove();
      const l = await lista();
      const it = { id: f.id, cant: q, precio: p };
      if (previo) l.items[l.items.findIndex(i => i.id === f.id)] = it; else l.items.push(it);
      await guardar(l);
      if (total(l) > l.presupuesto + 0.001) return reajuste(l, it); else cesta();
    };
    $('.sin-calcular', c).onclick = async () => { await r.terminar({ abandonada: true }); anotar(); };
    c.querySelectorAll('.est').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(b.dataset.k); return; }
      const o = ops[+b.dataset.k];
      if (o.ok) {
        r.acierto(); b.classList.add('correcta');
        c.querySelectorAll('.est').forEach(x => x.disabled = true);
        const av = $('.aviso-est', c); av.hidden = false; av.textContent = `Exactamente, ${eur(exacto)}. Lo apunto.`;
        const reg = await r.terminar(); await Adapt.registrar(APP, 'est:' + f.id, reg);
        setTimeout(anotar, 1300);
      } else {
        r.error(b.dataset.k, o.v > exacto ? 'estimacion_alta' : 'estimacion_baja');
        b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        const av = $('.aviso-est', c); av.hidden = false;
        av.textContent = o.v > exacto ? 'Es menos que eso. Pruebe otra.' : 'Es más que eso. Pruebe otra.';
      }
    });
  }

  /* Se pasa del presupuesto: elegir cómo cuadrarlo (flexibilidad ejecutiva) */
  async function reajuste(l, nuevo) {
    const f = porId(nuevo.id);
    const tot = total(l), exceso = tot - l.presupuesto;
    const otros = l.items.filter(i => i !== nuevo);
    const base = tot - coste(nuevo);
    const ops = [];
    const pasos = f.unidad === 'kg' ? [0.5, 1, 1.5, 2, 2.5] : [1, 2, 3];
    const caben = pasos.filter(q => q < nuevo.cant && base + q * nuevo.precio <= l.presupuesto + 0.001);
    if (caben.length) {
      const q = caben[caben.length - 1];
      ops.push({ t: `Llevar ${cant(q, f.unidad)} de ${f.nombre.toLowerCase()} en vez de ${cant(nuevo.cant, f.unidad)}`, ok: true, hacer: () => { nuevo.cant = q; } });
    }
    const noCaben = pasos.filter(q => q < nuevo.cant && base + q * nuevo.precio > l.presupuesto + 0.001);
    if (noCaben.length) {
      const q = noCaben[noCaben.length - 1];
      ops.push({ t: `Llevar ${cant(q, f.unidad)} de ${f.nombre.toLowerCase()} en vez de ${cant(nuevo.cant, f.unidad)}`, ok: false, falta: base + q * nuevo.precio - l.presupuesto });
    }
    otros.forEach(o => {
      const fo = porId(o.id), sin = tot - coste(o);
      ops.push({ t: `Quitar ${fo.nombre.toLowerCase()} de la lista`, ok: sin <= l.presupuesto + 0.001, falta: sin - l.presupuesto, hacer: () => l.items.splice(l.items.indexOf(o), 1) });
    });
    ops.push({ t: `No llevar ${f.nombre.toLowerCase()}`, ok: true, hacer: () => l.items.splice(l.items.indexOf(nuevo), 1) });
    const nuevoPres = Math.ceil(tot / 5) * 5;
    const elegidas = barajar([...barajar(ops.filter(o => !o.ok)).slice(0, 2), ...barajar(ops.filter(o => o.ok)).slice(0, 2)]);
    elegidas.push({ t: `Subir el presupuesto a ${eur(nuevoPres)}`, ok: true, sube: true, hacer: () => { l.presupuesto = nuevoPres; } });

    const r = Tracker.iniciar({ app: APP, bloque: 'cesta', modo: 'reajuste', item_id: 'reajuste', dominio: 'funciones_ejecutivas',
      dificultad: elegidas.length, n_opciones: elegidas.length });
    const texto = `Con ${f.nombre.toLowerCase()} se pasa del presupuesto por ${eur(exceso)}. ¿Cómo lo cuadra?`;
    const c = capa(`<div class="v-cuerpo"><h2>Se pasa del presupuesto</h2><p class="ref-texto pregunta">${esc(texto)}</p>
      <div class="reajustes">${elegidas.map((o, k) => `<button class="carta" type="button" data-k="${k}">${esc(o.t)}</button>`).join('')}</div>
      <p class="nota aviso-est" hidden></p></div><div class="v-acciones"><span class="voz-hueco"></span></div>`);
    $('.voz-hueco', c).replaceWith(Voz.boton(texto));
    r.vista();
    c.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(b.dataset.k); return; }
      const o = elegidas[+b.dataset.k];
      if (o.ok) {
        r.acierto(); o.hacer();
        if (o.sube) r.errorTipos.push('subio_presupuesto');
        await r.terminar(); await guardar(l); c.remove(); cesta();
      } else {
        r.error(b.dataset.k, 'reajuste_insuficiente');
        b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        const av = $('.aviso-est', c); av.hidden = false; av.textContent = `Así todavía se pasaría ${eur(o.falta)}. Pruebe otra.`;
      }
    });
  }

  /* =================== LISTA PREPARADA =================== */
  async function preparada() {
    const l = await lista();
    const m = vista(`${UI.cab({ etiqueta: 'La Cesta', titulo: 'Su lista está preparada', boton: 'Volver' })}
      <div class="consigna"></div>
      <div class="zona lista-portada">
        <button class="acceso grande-acc puesto" type="button"><span class="ac-t">Ya estoy en el puesto</span><span class="ac-s">Abrir la lista para ir comprando</span></button>
        <button class="acceso cambiar" type="button"><span class="ac-t">Cambiar la lista</span><span class="ac-s">${l.items.length} frutas · ${eur(total(l))} de ${eur(l.presupuesto)}</span></button>
        <button class="acceso otra" type="button"><span class="ac-t">Empezar otra lista</span><span class="ac-s">Borra esta y empieza de cero</span></button>
      </div>`);
    UI.consigna(m, 'Cuando llegue a la frutería, toque «Ya estoy en el puesto».');
    $('.salir', m).onclick = portada;
    $('.puesto', m).onclick = recuerdo;
    $('.cambiar', m).onclick = async () => { l.apuntada = null; await guardar(l); cesta(); };
    $('.otra', m).onclick = async () => { if (await UI.preguntar('¿Borrar esta lista y empezar otra?', 'Empezar otra', 'Mantenerla')) presupuesto(); };
  }

  /* =================== 3. EN EL PUESTO: recuerdo diferido =================== */
  async function recuerdo() {
    const l = await lista();
    const suyas = l.items.map(i => i.id);
    if (suyas.length < 2) return ir();
    const otras = barajar(FRUTAS.filter(f => !suyas.includes(f.id) && deTemporada(f))).concat(barajar(FRUTAS.filter(f => !suyas.includes(f.id) && !deTemporada(f))));
    const rejilla = barajar([...suyas, ...otras.slice(0, Math.max(0, 12 - suyas.length)).map(f => f.id)]);
    const demora = Math.round((Date.now() - Date.parse(l.apuntada || l.creada)) / 60000);
    const r = Tracker.iniciar({ app: APP, bloque: 'puesto', modo: 'recuerdo_lista', item_id: 'lista_' + suyas.length, dominio: 'memoria_episodica',
      dificultad: suyas.length, n_opciones: rejilla.length, demora_min: demora, distractores: rejilla.filter(x => !suyas.includes(x)) });
    const elegidas = new Set();
    const m = vista(`${UI.cab({ etiqueta: 'La Cesta · Paso 3 de 4', titulo: '¿Qué frutas apuntó?', boton: 'Ver mi lista' })}
      <div class="consigna"></div>
      <div class="zona rejilla-recuerdo">${rejilla.map(id => `<button class="fruta" type="button" data-id="${id}" aria-pressed="false">${dibujo(porId(id))}<span>${esc(porId(id).nombre)}</span></button>`).join('')}</div>`, 'tarea');
    UI.consigna(m, `Antes de abrir la lista: toque las ${suyas.length} frutas que recuerde haber apuntado y después «Ya está».`, { t: 'Ya está', fn: comprobar });
    $('.salir', m).onclick = async () => { await r.terminar({ abandonada: true }); ir(); };
    m.querySelectorAll('.rejilla-recuerdo .fruta').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      const id = b.dataset.id;
      if (elegidas.has(id)) elegidas.delete(id); else elegidas.add(id);
      b.classList.toggle('marcada', elegidas.has(id)); b.setAttribute('aria-pressed', elegidas.has(id));
      r.acierto();
    });
    r.vista();
    async function comprobar() {
      const aciertos = suyas.filter(x => elegidas.has(x)).length;
      const falsas = [...elegidas].filter(x => !suyas.includes(x));
      const olvidos = suyas.filter(x => !elegidas.has(x));
      r.errores = olvidos.length + falsas.length;
      olvidos.forEach(x => r.errorTipos.push('olvido:' + x));
      falsas.forEach(x => r.errorTipos.push('falsa:' + x));
      await r.terminar();
      m.querySelectorAll('.rejilla-recuerdo .fruta').forEach(b => {
        b.disabled = true;
        const id = b.dataset.id;
        if (suyas.includes(id)) b.classList.add(elegidas.has(id) ? 'correcta' : 'faltaba');
        else b.classList.add('atenuada');
      });
      const msg = aciertos === suyas.length && !falsas.length ? `¡Las ${suyas.length}, sin fallar una!`
        : `Recordó ${aciertos} de ${suyas.length}.${olvidos.length ? ' Las que faltaban están marcadas en dorado.' : ''}`;
      const cons = UI.consigna(m, msg, { t: 'Abrir mi lista', fn: ir });
      $('.consigna', m).classList.add('bien-c');
      $('.salir', m).hidden = true;
      cons.poner(msg, 'bien');
    }
  }

  /* Lista en letra grande para ir tachando */
  async function ir() {
    const l = await lista();
    const m = vista(`${UI.cab({ etiqueta: 'La Cesta · En el puesto', titulo: 'Mi lista', boton: 'He terminado' })}
      <div class="consigna"></div>
      <div class="zona lista-grande encaja" data-max="46" style="--n:${Math.max(l.items.length, 3)}">${l.items.map((it, k) => {
        const f = porId(it.id);
        return `<button class="carta tachable ${l.tachados.includes(it.id) ? 'tachada' : ''}" type="button" data-id="${it.id}">${dibujo(f)}<span class="txt">${esc(f.nombre)}</span><span class="q">${cant(it.cant, f.unidad)}</span></button>`;
      }).join('')}</div>`, 'tarea');
    UI.consigna(m, `Toque cada fruta cuando la tenga. Presupuesto: ${eur(l.presupuesto)}.`);
    m.querySelectorAll('.tachable').forEach(b => b.onclick = async () => {
      const id = b.dataset.id;
      l.tachados = l.tachados.includes(id) ? l.tachados.filter(x => x !== id) : [...l.tachados, id];
      b.classList.toggle('tachada'); await guardar(l);
    });
    $('.salir', m).onclick = () => pagar(l);
    UI.encajar(m);
  }

  /* =================== 4. LA VUELTA =================== */
  function pagar(l) {
    let tot = total(l);
    const billetes = () => [5, 10, 20, 50].filter(b => b > tot).slice(0, 3);
    const pinta = () => {
      const m = vista(`${UI.cab({ etiqueta: 'La Cesta · Paso 4 de 4', titulo: 'A pagar', boton: 'Saltar' })}
        <div class="consigna"></div>
        <div class="zona botonera">${billetes().map(b => `<button class="boton suave importe pago" type="button" data-b="${b}">${pieza(b * 100)}<span>Pago con ${b} €</span></button>`).join('')}
          <button class="boton suave importe distinto" type="button">El total fue distinto</button></div>`);
      UI.consigna(m, `La compra son ${eur(tot)}. ¿Con qué billete paga?`);
      $('.salir', m).onclick = () => cerrarCompra(l, tot);
      m.querySelectorAll('.pago').forEach(b => b.onclick = () => vuelta({ total: tot, pago: +b.dataset.b, alFin: () => cerrarCompra(l, tot), real: true }));
      $('.distinto', m).onclick = async () => { const v = await pedirImporte('¿Cuánto fue el total?', tot); if (v) { tot = v; pinta(); } };
    };
    pinta();
  }

  async function cerrarCompra(l, tot) {
    const hist = await DB.get('lista:historial', []);
    hist.push({ fecha: new Date().toISOString(), total: tot, presupuesto: l.presupuesto, frutas: l.items.map(i => i.id) });
    await DB.set('lista:historial', hist.slice(-104));
    l.comprada = true; await guardar(l);
    UI.refuerzo({ titulo: 'Compra hecha', texto: `Gastó ${eur(tot)} de ${eur(l.presupuesto)}.`, dato: REFRANES[Math.floor(Math.random() * REFRANES.length)],
      acciones: [{ t: 'Volver al inicio', fn: App.inicio }] });
  }

  /* Reunir la vuelta tocando monedas y billetes */
  function vuelta({ total: tot, pago, alFin, ctx = {}, real = false }) {
    const objetivo = Math.round((pago - tot) * 100);
    const piezas = PIEZAS_EURO.filter(c => c <= Math.max(objetivo, 1));
    const bandeja = [];
    const r = Tracker.iniciar({ app: APP, bloque: real ? 'puesto' : 'practica', modo: 'vuelta', item_id: 'vuelta_' + pago, dominio: 'calculo',
      dificultad: objetivo % 100 ? 2 : 1, n_opciones: piezas.length });
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + (real ? 'La Cesta' : 'La Cesta · Cuentas');
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: 'La vuelta', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona vuelta-zona">
        <div class="piezas">${piezas.map(c => `<button class="pieza" type="button" data-c="${c}">${pieza(c)}</button>`).join('')}</div>
        <aside class="bandeja-lado"><p class="etiqueta">Le devuelven</p><div class="bandeja"></div><p class="suma">0,00 €</p>
          <button class="boton comprobar" type="button">Comprobar</button></aside>
      </div>`, 'tarea');
    const cons = UI.consigna(m, `La compra son ${eur(tot)} y paga con ${pago} €. Toque las monedas y billetes que le tienen que devolver.`, { t: 'Una pista', fn: () => { r.ayuda(); cons.poner(`Le tienen que devolver ${eur(objetivo / 100)}.`); } });
    const band = $('.bandeja', m), suma = $('.suma', m);
    const repinta = () => {
      band.innerHTML = bandeja.map((c, k) => `<button class="pieza mini" type="button" data-k="${k}" aria-label="Quitar">${pieza(c)}</button>`).join('') || '<span class="nota">Toque para quitar una pieza</span>';
      suma.textContent = eur(bandeja.reduce((a, b) => a + b, 0) / 100);
      band.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { bandeja.splice(+b.dataset.k, 1); repinta(); });
    };
    repinta();
    m.querySelectorAll('.piezas .pieza').forEach(b => b.onclick = () => { if (bandeja.length < 14) { bandeja.push(+b.dataset.c); repinta(); } });
    $('.comprobar', m).onclick = async () => {
      const s = bandeja.reduce((a, b) => a + b, 0);
      if (s === objetivo) {
        r.acierto(); cons.poner(`Exacto: ${eur(objetivo / 100)} de vuelta.`, 'bien');
        const reg = await r.terminar(); await Adapt.registrar(APP, 'vuelta', reg);
        setTimeout(() => UI.refuerzo({ titulo: 'Cuentas claras', texto: `${pago} € menos ${eur(tot)} son ${eur(objetivo / 100)}.`, dato: 'Cuentas claras, amistades largas.',
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }] : [{ t: real ? 'Terminar la compra' : 'Seguir', fn: alFin }] }), 500);
      } else {
        r.error('suma_' + s, s > objetivo ? 'vuelta_de_mas' : 'vuelta_de_menos');
        cons.poner('Todavía no cuadra. Vuelva a contar.', 'aviso');
      }
    };
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); ctx.enSesion ? ctx.alSalir() : alFin(); };
    r.vista();
  }

  /* =================== PRACTICAR CUENTAS =================== */
  function practicar(ctx, tipo) {
    tipo = tipo || (Math.random() < 0.5 ? 'estimacion' : 'vuelta');
    UI.pantallaEncendida(true);
    if (tipo === 'vuelta') {
      const tot = (300 + Math.floor(Math.random() * 1500 / 5) * 5) / 100;     // entre 3,00 y 18,00 €
      const pago = [5, 10, 20].find(b => b > tot) || 20;
      return vuelta({ total: tot, pago, ctx, alFin: portada });
    }
    return estimacionSuelta(ctx);
  }

  async function estimacionSuelta(ctx) {
    const f = barajar(FRUTAS.filter(deTemporada))[0];
    const p = await precio(f);
    const q = f.unidad === 'kg' ? barajar([1.5, 2, 2.5, 3, 0.5])[0] : barajar([2, 3, 4])[0];
    const exacto = q * p, ops = opcionesEstimacion(exacto);
    const prog = await Adapt.item(APP, 'est:' + f.id);
    const r = Tracker.iniciar({ app: APP, bloque: 'practica', modo: 'estimacion', item_id: f.id, dominio: 'calculo',
      dificultad: q % 1 ? 2 : 1, n_opciones: 3, exposiciones_previas: prog.vistas });
    const preg = `Pide ${cant(q, f.unidad)} de ${f.nombre.toLowerCase()} a ${eur(p)} ${f.unidad === 'kg' ? 'el kilo' : 'la unidad'}. ¿Cuánto es, más o menos?`;
    const etq = (ctx.progreso ? ctx.progreso + ' · ' : '') + 'La Cesta · Cuentas';
    const m = vista(`${UI.cab({ etiqueta: etq, titulo: 'En la frutería', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona est-zona"><div class="est-fruta">${dibujo(f)}<span>${esc(f.nombre)}</span></div>
        <div class="opciones">${ops.map((o, k) => `<button class="carta est" type="button" data-k="${k}">${eur(o.v)}</button>`).join('')}</div></div>`, 'tarea');
    const cons = UI.consigna(m, preg);
    $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); ctx.enSesion ? ctx.alSalir() : portada(); };
    m.querySelectorAll('.est').forEach(b => b.onclick = async () => {
      if (b.disabled) return;
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(b.dataset.k); return; }
      const o = ops[+b.dataset.k];
      if (o.ok) {
        r.acierto(); b.classList.add('correcta'); m.querySelectorAll('.est').forEach(x => x.disabled = true);
        const reg = await r.terminar(); await Adapt.registrar(APP, 'est:' + f.id, reg);
        setTimeout(() => UI.refuerzo({ titulo: 'Buen cálculo', texto: `Exactamente, ${eur(exacto)}.`, dato: 'Truco de frutero: medio kilo es la mitad del precio del kilo, y kilo y medio, un kilo más esa mitad.',
          acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }] : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otra cuenta', fn: () => practicar({}) }] }), 500);
      } else {
        r.error(b.dataset.k, o.v > exacto ? 'estimacion_alta' : 'estimacion_baja');
        b.classList.add('atenuada'); b.setAttribute('aria-disabled', 'true');
        cons.poner(o.v > exacto ? 'Es menos que eso. Pruebe otra.' : 'Es más que eso. Pruebe otra.', 'aviso');
      }
    });
    r.vista();
  }

  /* =================== LO GASTADO =================== */
  async function gastado() {
    const hist = (await DB.get('lista:historial', [])).slice().reverse();
    const media = hist.length ? hist.reduce((a, h) => a + h.total, 0) / hist.length : 0;
    const m = vista(`${UI.cab({ etiqueta: 'La Cesta', titulo: 'Lo gastado', boton: 'Volver' })}
      <div class="consigna"></div>
      <div class="zona historial">${hist.length ? `<ul>${hist.slice(0, 12).map(h => `<li><span>${new Date(h.fecha).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</span><span>${h.frutas.length} frutas</span><b>${eur(h.total)}</b></li>`).join('')}</ul>` : '<p class="nota">Cuando termine su primera compra, aparecerá aquí.</p>'}</div>`);
    UI.consigna(m, hist.length ? `Gasta de media ${eur(media)} cada domingo.` : 'Aún no hay compras apuntadas.');
    $('.salir', m).onclick = portada;
  }

  return { portada, practicar };
})();
