/* =====================================================================
   SUB-APP · GIMNASIO DE LA MENTE  (ejercicios cortos tipo «entrenamiento mental»)
   Seis juegos de 1–3 minutos, todos con un solo toque:
     calculo   Cálculo rápido          cálculo y velocidad
     colores   Colores (tipo Stroop)   atención e inhibición
     numeros   Recordar números        memoria de trabajo (en orden / al revés)
     unir      Unir en orden (tipo Trail Making A/B)  velocidad y flexibilidad
     palabras  Diez palabras           memoria (también en diferido dentro de la sesión)
     reloj     Leer la hora            visoespacial
   No hay «edad cerebral» ni puntuaciones que bajen: solo «su mejor marca»
   y un sello por cada día entrenado.
   ===================================================================== */
window.Gimnasio = (() => {
  const APP = 'gimnasio';
  const vista = (h, c) => UI.vista(h, c, 'chispa');
  const { $, esc, barajar } = UI;
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const seg = ms => (ms / 1000).toFixed(0) + ' s';

  const JUEGOS = {
    calculo:  { nombre: 'Cálculo rápido',   desc: 'Quince cuentas, lo más rápido que pueda.', dominio: 'calculo',            mejor: 'menos' },
    colores:  { nombre: 'Colores',          desc: 'Toque el color de la tinta, no lo que pone.', dominio: 'atencion',        mejor: 'menos' },
    numeros:  { nombre: 'Recordar números', desc: 'Memorice una serie de cifras y repítala.', dominio: 'memoria_trabajo',    mejor: 'mas' },
    unir:     { nombre: 'Unir en orden',    desc: 'Toque los círculos en orden: 1, 2, 3…', dominio: 'velocidad_procesamiento', mejor: 'menos' },
    palabras: { nombre: 'Diez palabras',    desc: 'Lea diez palabras y luego reconózcalas.', dominio: 'memoria_episodica',  mejor: 'mas' },
    reloj:    { nombre: 'Leer la hora',     desc: '¿Qué hora marca el reloj?', dominio: 'visoespacial',               mejor: 'mas' }
  };
  const ORDEN_DIA = ['calculo', 'colores', 'numeros', 'unir', 'reloj'];

  /* ---------- marcas y días entrenados (solo crecen) ---------- */
  async function marca(j) { return DB.get('gim:mejor:' + j, null); }
  async function marcarDia() {
    const dias = await DB.get('gim:dias', []);
    const hoy = new Date().toISOString().slice(0, 10);
    if (!dias.includes(hoy)) { dias.push(hoy); await DB.set('gim:dias', dias.slice(-400)); }
  }
  /* Guarda la marca si mejora. Devuelve true solo si supera una marca anterior. */
  async function registrarMarca(j, valor, texto, sentido) {
    await marcarDia();
    const m = await marca(j);
    const menos = (sentido || JUEGOS[j]?.mejor) === 'menos';
    const mejora = !m || (menos ? valor < m.valor : valor > m.valor);
    if (mejora) await DB.set('gim:mejor:' + j, { valor, texto, fecha: new Date().toISOString() });
    return mejora && !!m;
  }

  function cerrar(ctx, j, reg, texto, nuevaMarca, repetir) {
    UI.pantallaEncendida(false);
    setTimeout(() => UI.refuerzo({
      titulo: nuevaMarca ? 'Nueva mejor marca' : 'Bien hecho', texto, sello: nuevaMarca,
      dato: REFRANES[Math.floor(Math.random() * REFRANES.length)],
      acciones: ctx.enSesion ? [{ t: 'Seguir', fn: () => ctx.alTerminar(reg) }]
        : [{ t: 'Terminar', clase: 'suave', fn: portada }, { t: 'Otra vez', fn: repetir }]
    }), 500);
  }

  const etiqueta = (ctx, j) => (ctx.progreso ? ctx.progreso + ' · ' : '') + 'Chispa';
  async function salir(r, ctx) { if (r) await r.terminar({ abandonada: true }); UI.pantallaEncendida(false); ctx.enSesion ? ctx.alSalir() : portada(); }

  /* =================== PORTADA =================== */
  async function portada() {
    App.salirDeInicio();
    UI.pantallaEncendida(false);
    const dias = await DB.get('gim:dias', []);
    const mes = new Date().toISOString().slice(0, 7);
    const esteMes = dias.filter(d => d.startsWith(mes)).length;
    const marcas = {};
    for (const j of Object.keys(JUEGOS)) marcas[j] = await marca(j);
    const extra = { numeros: await marca('numeros_reves'), unir: await marca('unir_b') };
    const textoMarca = k => [marcas[k] && marcas[k].texto, extra[k] && (k === 'unir' ? 'alternando ' + extra[k].texto : extra[k].texto)].filter(Boolean).join(' · ');
    const m = vista(`${UI.cab({ etiqueta: `Gimnasio de la mente · ${esteMes ? `${esteMes} ${esteMes === 1 ? 'día entrenado' : 'días entrenados'} este mes` : 'Empiece cuando quiera'}`, titulo: 'Chispa', boton: 'Inicio' })}
      <div class="zona rejilla-gim">${Object.entries(JUEGOS).map(([k, g]) => `
        <button class="juego" type="button" data-j="${k}"><span class="j-ico">${Marca.JUEGO[k]}</span><span class="j-nombre">${esc(g.nombre)}</span>
          <span class="j-desc">${esc(g.desc)}</span>
          <span class="j-marca">${textoMarca(k) ? 'Su mejor marca: ' + esc(textoMarca(k)) : 'Aún sin marca'}</span></button>`).join('')}
      </div>`);
    $('.salir', m).onclick = App.inicio;
    m.querySelectorAll('.juego').forEach(b => b.onclick = () => jugar(b.dataset.j, {}));
  }

  function jugar(j, ctx) {
    UI.pantallaEncendida(true);
    return ({ calculo, colores, numeros, unir, palabras: palabrasCompleto, reloj })[j](ctx);
  }

  /* =================== CÁLCULO RÁPIDO =================== */
  function cuenta(nivel) {
    const t = nivel === 1 ? barajar(['+', '-'])[0] : nivel === 2 ? barajar(['+', '-', '×'])[0] : barajar(['+', '-', '×', '×'])[0];
    let a, b;
    if (t === '+') { [a, b] = nivel === 1 ? [azar(2, 12), azar(2, 9)] : nivel === 2 ? [azar(12, 79), azar(3, 9)] : [azar(15, 69), azar(12, 29)]; return { txt: `${a} + ${b}`, r: a + b }; }
    if (t === '-') { [a, b] = nivel === 1 ? [azar(10, 20), azar(2, 9)] : nivel === 2 ? [azar(20, 99), azar(3, 9)] : [azar(40, 99), azar(12, 39)]; return { txt: `${a} − ${b}`, r: a - b }; }
    [a, b] = nivel === 2 ? [azar(2, 5), azar(2, 9)] : [azar(3, 9), azar(3, 9)];
    return { txt: `${a} × ${b}`, r: a * b };
  }
  function opcionesNum(r) {
    const set = new Set([r]);
    for (const d of barajar([1, 2, 10, -1, -2, -10, 3, -3])) { if (set.size >= 3) break; if (r + d > 0) set.add(r + d); }
    return barajar([...set]);
  }

  async function calculo(ctx) {
    const N = 15;
    const nv = await Adapt.nivel('gim:calculo', 1, 1, 3);
    const r = Tracker.iniciar({ app: APP, bloque: 'calculo', modo: 'calculo', item_id: 'calculo_n' + nv.n, dominio: 'calculo',
      dificultad: nv.n, n_opciones: 3, detalle: {} });
    let i = 0, primera = 0, fallosItem = 0;
    const m = vista(`${UI.cab({ etiqueta: etiqueta(ctx), titulo: 'Cálculo rápido', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona calc-zona"><p class="calc-op"></p><div class="calc-ops"></div></div>`, 'tarea');
    const cons = UI.consigna(m, 'Toque el resultado. Vaya a su ritmo, sin prisa pero sin pausa.');
    $('.ahora-no', m).onclick = () => salir(r, ctx);
    const op = $('.calc-op', m), ops = $('.calc-ops', m);
    const t0 = performance.now();
    function siguiente() {
      if (i >= N) return fin();
      const c = cuenta(nv.n); fallosItem = 0;
      op.textContent = c.txt + ' = ?';
      cons.poner(`Cuenta ${i + 1} de ${N}`);
      ops.innerHTML = opcionesNum(c.r).map(v => `<button class="carta num-op" type="button" data-v="${v}">${v}</button>`).join('');
      ops.querySelectorAll('.num-op').forEach(b => b.onclick = () => {
        if (b.classList.contains('atenuada')) { r.toqueAtenuada(c.txt); return; }
        if (+b.dataset.v === c.r) { r.acierto(); if (!fallosItem) primera++; i++; siguiente(); }
        else { fallosItem++; r.error(c.txt, 'calculo'); b.classList.add('atenuada'); }
      });
    }
    async function fin() {
      const total = performance.now() - t0;
      r.meta.detalle = { items: N, a_la_primera: primera, tiempo_total_ms: Math.round(total) };
      const reg = await r.terminar();
      await Adapt.ajustarNivel('gim:calculo', reg, 1, 1, 3);
      const nueva = primera >= N - 2 ? await registrarMarca('calculo', total - nv.n * 1e6, `${seg(total)} (nivel ${nv.n})`) : (await marcarDia(), false);
      cerrar(ctx, 'calculo', reg, `${N} cuentas en ${seg(total)}, ${primera} a la primera.`, nueva, () => calculo(ctx));
    }
    r.vista(); siguiente();
  }

  /* =================== COLORES (tipo Stroop) =================== */
  const COLORES = [
    { n: 'ROJO', c: '#c62828' }, { n: 'AZUL', c: '#1556a8' }, { n: 'VERDE', c: '#2e7d32' }, { n: 'NEGRO', c: '#1b1a18' }
  ];
  async function colores(ctx) {
    const N = 20;
    const nv = await Adapt.nivel('gim:colores', 1, 1, 3);
    const pIncong = [0.35, 0.6, 0.8][nv.n - 1];
    const r = Tracker.iniciar({ app: APP, bloque: 'colores', modo: 'colores', item_id: 'stroop_n' + nv.n, dominio: 'atencion',
      dificultad: nv.n, n_opciones: 4, detalle: {} });
    let i = 0, fallos = 0, tItem = 0;
    const tiempos = { cong: [], incong: [] };
    const m = vista(`${UI.cab({ etiqueta: etiqueta(ctx), titulo: 'Colores', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona stroop-zona"><p class="stroop-palabra"></p>
        <div class="stroop-ops">${COLORES.map(c => `<button class="carta color-op" type="button" data-n="${c.n}"><i style="background:${c.c}"></i><span>${c.n.toLowerCase()}</span></button>`).join('')}</div></div>`, 'tarea');
    const cons = UI.consigna(m, 'Toque el color de la TINTA, no lo que pone la palabra.');
    $('.ahora-no', m).onclick = () => salir(r, ctx);
    const pal = $('.stroop-palabra', m);
    let actual = null;
    const t0 = performance.now();
    function siguiente() {
      if (i >= N) return fin();
      const tinta = barajar(COLORES)[0];
      const incong = Math.random() < pIncong;
      const palabra = incong ? barajar(COLORES.filter(c => c !== tinta))[0] : tinta;
      actual = { tinta, incong, fallo: false };
      pal.textContent = palabra.n; pal.style.color = tinta.c;
      m.querySelectorAll('.color-op').forEach(b => b.classList.remove('atenuada'));
      tItem = performance.now();
    }
    m.querySelectorAll('.color-op').forEach(b => b.onclick = () => {
      if (b.classList.contains('atenuada')) { r.toqueAtenuada(b.dataset.n); return; }
      if (b.dataset.n === actual.tinta.n) {
        r.acierto();
        if (!actual.fallo) tiempos[actual.incong ? 'incong' : 'cong'].push(performance.now() - tItem);
        i++; cons.poner(`${i} de ${N}`); siguiente();
      } else {
        fallos++; actual.fallo = true;
        r.error(b.dataset.n, actual.incong ? 'leyo_palabra' : 'color');
        b.classList.add('atenuada');
      }
    });
    async function fin() {
      const total = performance.now() - t0;
      const med = a => Tracker.mediana(a.map(Math.round));
      const interf = tiempos.incong.length && tiempos.cong.length ? med(tiempos.incong) - med(tiempos.cong) : null;
      r.meta.detalle = { items: N, tiempo_total_ms: Math.round(total), interferencia_ms: interf, fallos };
      const reg = await r.terminar();
      await Adapt.ajustarNivel('gim:colores', reg, 1, 1, 3);
      const nueva = fallos <= 2 ? await registrarMarca('colores', total - nv.n * 1e6, `${seg(total)} (nivel ${nv.n})`) : (await marcarDia(), false);
      cerrar(ctx, 'colores', reg, `${N} colores en ${seg(total)}${fallos ? `, con ${fallos} despistes` : ', sin un solo despiste'}.`, nueva, () => colores(ctx));
    }
    r.vista(); siguiente();
  }

  /* =================== RECORDAR NÚMEROS =================== */
  async function numeros(ctx, reves) {
    if (reves === undefined && !ctx.enSesion) return elegirSentido(ctx);
    reves = !!reves;
    let largo = reves ? 3 : 4, fallosLargo = 0, maximo = 0, intentos = 0;
    const r = Tracker.iniciar({ app: APP, bloque: 'numeros', modo: 'numeros', item_id: reves ? 'span_inverso' : 'span_directo', dominio: 'memoria_trabajo',
      dificultad: largo, n_opciones: 10, detalle: {} });
    const m = vista(`${UI.cab({ etiqueta: etiqueta(ctx), titulo: reves ? 'Números al revés' : 'Recordar números', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona num-zona"><div class="num-pantalla"></div><div class="num-teclado" hidden>${['1', '2', '3', '4', '5', '6', '7', '8', '9', '<', '0', 'ok'].map(k =>
        `<button class="boton suave" type="button" data-k="${k}">${k === '<' ? 'Borrar' : k === 'ok' ? 'Listo' : k}</button>`).join('')}</div></div>`, 'tarea');
    const cons = UI.consigna(m, reves ? 'Verá unas cifras de una en una. Después escríbalas AL REVÉS, de la última a la primera.' : 'Verá unas cifras de una en una. Después escríbalas en el mismo orden.');
    $('.ahora-no', m).onclick = () => salir(r, ctx);
    const pant = $('.num-pantalla', m), tec = $('.num-teclado', m);
    let serie = [], escrito = '';
    const pinta = () => pant.innerHTML = serie.map((_, k) => `<span class="hueco-num">${escrito[k] || ''}</span>`).join('');
    async function mostrar() {
      serie = Array.from({ length: largo }, () => azar(0, 9));
      for (let k = 1; k < serie.length; k++) while (serie[k] === serie[k - 1]) serie[k] = azar(0, 9);
      escrito = ''; tec.hidden = true;
      cons.poner(`Atento: ${largo} cifras.`);
      await new Promise(res => setTimeout(res, 900));
      for (const d of serie) {
        pant.innerHTML = `<span class="cifra-grande">${d}</span>`;
        await new Promise(res => setTimeout(res, 1000));
        pant.innerHTML = ''; await new Promise(res => setTimeout(res, 250));
      }
      cons.poner(reves ? 'Ahora escríbalas al revés.' : 'Ahora escríbalas en el mismo orden.');
      tec.hidden = false; pinta();
    }
    tec.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
      const k = b.dataset.k;
      if (k === '<') { escrito = escrito.slice(0, -1); return pinta(); }
      if (k !== 'ok') { if (escrito.length < serie.length) escrito += k; return pinta(); }
      if (escrito.length < serie.length) return cons.poner(`Faltan cifras: son ${serie.length}.`);
      intentos++;
      const bueno = (reves ? [...serie].reverse() : serie).join('');
      if (escrito === bueno) {
        r.acierto(); maximo = Math.max(maximo, largo); largo++; fallosLargo = 0;
        cons.poner('Correcto. Una cifra más.', 'bien');
        if (largo > 10) return fin();
      } else {
        r.error(largo, 'span_' + largo); fallosLargo++;
        cons.poner(`Era ${bueno.split('').join(' ')}. ${fallosLargo < 2 ? 'Probemos otra con las mismas cifras.' : ''}`);
        if (fallosLargo >= 2) return setTimeout(fin, 1800);
      }
      tec.hidden = true; setTimeout(mostrar, 1600);
    });
    async function fin() {
      r.meta.detalle = { span: maximo, intentos, inverso: reves };
      r.meta.dificultad = maximo;
      const reg = await r.terminar();
      const nueva = maximo ? await registrarMarca(reves ? 'numeros_reves' : 'numeros', maximo, `${maximo} cifras${reves ? ' al revés' : ''}`, 'mas') : (await marcarDia(), false);
      cerrar(ctx, 'numeros', reg, `Recordó series de hasta ${maximo} cifras${reves ? ' al revés' : ''}.`, nueva, () => numeros(ctx, reves));
    }
    r.vista(); mostrar();
  }
  function elegirSentido(ctx) {
    UI.ventana('<h2>Recordar números</h2><p class="ref-texto">¿Cómo quiere repetirlos?</p>', [
      { t: 'En el mismo orden', clase: 'suave', fn: () => numeros(ctx, false) },
      { t: 'Al revés', fn: () => numeros(ctx, true) }
    ]);
  }

  /* =================== UNIR EN ORDEN (tipo Trail Making) =================== */
  async function unir(ctx, variante) {
    const nv = await Adapt.nivel('gim:unir', 1, 1, 2);
    variante = variante || (nv.n >= 2 && Math.random() < 0.5 ? 'B' : 'A');
    const LET = 'ABCDEFGH';
    const etiquetas = variante === 'A' ? Array.from({ length: 15 }, (_, k) => String(k + 1))
      : Array.from({ length: 16 }, (_, k) => k % 2 ? LET[(k - 1) / 2] : String(k / 2 + 1));
    const r = Tracker.iniciar({ app: APP, bloque: 'unir', modo: 'unir', item_id: 'trail_' + variante, dominio: variante === 'A' ? 'velocidad_procesamiento' : 'funciones_ejecutivas',
      dificultad: variante === 'A' ? 1 : 2, n_opciones: etiquetas.length, detalle: {} });
    const m = vista(`${UI.cab({ etiqueta: etiqueta(ctx), titulo: variante === 'A' ? 'Unir en orden' : 'Unir alternando', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona unir-zona"><svg class="unir-lineas"></svg></div>`, 'tarea');
    const cons = UI.consigna(m, variante === 'A' ? 'Toque los círculos en orden: 1, 2, 3… hasta el 15.' : 'Alterne número y letra: 1, A, 2, B, 3, C… hasta la H.');
    $('.ahora-no', m).onclick = () => salir(r, ctx);
    const z = $('.unir-zona', m), svg = $('.unir-lineas', m);
    // Colocar los círculos en celdas de una rejilla, con un poco de desorden
    const W = z.clientWidth, H = z.clientHeight;
    const cols = W > H ? 6 : 4, filas = Math.ceil(24 / cols);
    const cw = W / cols, ch = H / filas, D = Math.max(50, Math.min(cw, ch) * 0.62);
    const celdas = barajar(Array.from({ length: cols * filas }, (_, k) => k)).slice(0, etiquetas.length);
    const pos = celdas.map(c => ({ x: (c % cols) * cw + cw / 2 + (Math.random() - .5) * (cw - D) * .7, y: Math.floor(c / cols) * ch + ch / 2 + (Math.random() - .5) * (ch - D) * .7 }));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    let k = 0, t0 = null;
    etiquetas.forEach((et, n) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'circulo'; b.textContent = et;
      Object.assign(b.style, { width: D + 'px', height: D + 'px', left: pos[n].x - D / 2 + 'px', top: pos[n].y - D / 2 + 'px' });
      b.onclick = () => {
        if (b.classList.contains('hecho')) return;
        if (t0 === null) t0 = performance.now();
        if (n === k) {
          r.acierto(); b.classList.add('hecho');
          if (k > 0) svg.insertAdjacentHTML('beforeend', `<line x1="${pos[k - 1].x}" y1="${pos[k - 1].y}" x2="${pos[k].x}" y2="${pos[k].y}"/>`);
          k++;
          if (k === etiquetas.length) return fin();
          cons.poner(`Siguiente: el ${etiquetas[k]}.`);
        } else {
          r.error(et, variante === 'B' && isNaN(+et) !== isNaN(+etiquetas[k]) ? 'cambio_de_serie' : 'orden');
          b.classList.remove('sacude'); void b.offsetWidth; b.classList.add('sacude');
          cons.poner(`Busque el ${etiquetas[k]}.`, 'aviso');
        }
      };
      z.appendChild(b);
    });
    async function fin() {
      const total = performance.now() - t0;
      r.meta.detalle = { variante, tiempo_total_ms: Math.round(total), items: etiquetas.length };
      const reg = await r.terminar();
      await Adapt.ajustarNivel('gim:unir', reg, 1, 1, 2);
      const nueva = variante === 'A' ? await registrarMarca('unir', total, seg(total)) : await registrarMarca('unir_b', total, seg(total), 'menos');
      cerrar(ctx, 'unir', reg, `Todo unido en ${seg(total)}.`, nueva, () => unir(ctx));
    }
    r.vista();
  }

  /* =================== DIEZ PALABRAS =================== */
  const PALABRAS = {
    notaria: ['testamento', 'escritura', 'registro', 'herencia', 'hipoteca', 'firma', 'catastro', 'notario', 'sello', 'poder', 'expediente', 'partición'],
    campo:   ['perdiz', 'escopeta', 'reclamo', 'coto', 'perro', 'zurrón', 'cartucho', 'liebre', 'veda', 'tollo', 'conejo', 'canana'],
    huerto:  ['azada', 'tomate', 'habas', 'injerto', 'acequia', 'olivo', 'almendro', 'tijeras', 'esqueje', 'abono', 'limonero', 'pimiento'],
    casa:    ['piscina', 'lona', 'grifo', 'enchufe', 'tejado', 'persiana', 'caldera', 'escalera', 'martillo', 'bombilla', 'cisterna', 'buzón']
  };
  function sortearPalabras() {
    const grupos = Object.values(PALABRAS).map(g => barajar(g));
    const estudio = [], distr = [];
    grupos.forEach((g, i) => { estudio.push(...g.slice(0, i < 2 ? 3 : 2)); distr.push(...g.slice(4, i < 2 ? 7 : 6)); });
    return { estudio: barajar(estudio), distractoras: barajar(distr) };
  }

  /* Fase de estudio: hasta 60 s, o antes si pulsa «Ya las tengo» */
  function aprenderPalabras(ctx, lista, alAcabar) {
    const m = vista(`${UI.cab({ etiqueta: etiqueta(ctx), titulo: 'Diez palabras', boton: 'Ya las tengo', claseBoton: 'ya' })}
      <div class="consigna"></div>
      <div class="zona pal-zona"><div class="pal-estudio">${lista.map(p => `<span>${esc(p)}</span>`).join('')}</div>
        <div class="pal-tiempo"><i></i></div></div>`, 'tarea');
    UI.consigna(m, ctx.enSesion ? 'Lea estas diez palabras con calma. Se las preguntaré al final del rato de hoy.' : 'Lea estas diez palabras con calma. Luego tendrá que reconocerlas.');
    const barra = $('.pal-tiempo i', m);
    barra.style.animation = 'vacia 60s linear forwards';
    const tm = setTimeout(acabar, 60000);
    function acabar() { clearTimeout(tm); alAcabar(); }
    $('.ya', m).onclick = acabar;
  }

  /* Fase de reconocimiento: 20 palabras, tocar las que estaban */
  function reconocerPalabras(ctx, datos, diferido) {
    return new Promise(async resolve => {
      const rejilla = barajar([...datos.estudio, ...datos.distractoras]);
      const r = Tracker.iniciar({ app: APP, bloque: 'palabras', modo: 'palabras', item_id: diferido ? 'palabras_diferido' : 'palabras_inmediato', dominio: 'memoria_episodica',
        dificultad: 10, n_opciones: rejilla.length, demora_min: datos.t ? Math.round((Date.now() - datos.t) / 60000) : null, detalle: {} });
      const marcadas = new Set();
      const m = vista(`${UI.cab({ etiqueta: etiqueta(ctx), titulo: diferido ? 'Las palabras del principio' : 'Diez palabras', boton: 'Ahora no', claseBoton: 'ahora-no' })}
        <div class="consigna"></div>
        <div class="zona pal-rejilla">${rejilla.map(p => `<button class="carta pal" type="button" data-p="${esc(p)}" aria-pressed="false">${esc(p)}</button>`).join('')}</div>`, 'tarea');
      UI.consigna(m, `${diferido ? '¿Recuerda las palabras que leyó al empezar?' : '¿Qué palabras había?'} Toque las que estaban (eran 10) y luego «Ya está».`, { t: 'Ya está', fn: comprobar });
      $('.ahora-no', m).onclick = async () => { await r.terminar({ abandonada: true }); resolve(null); salir(null, ctx); };
      m.querySelectorAll('.pal').forEach(b => b.onclick = () => {
        if (b.disabled) return;
        const p = b.dataset.p;
        marcadas.has(p) ? marcadas.delete(p) : marcadas.add(p);
        b.classList.toggle('marcada', marcadas.has(p)); b.setAttribute('aria-pressed', marcadas.has(p)); r.acierto();
      });
      r.vista();
      async function comprobar() {
        const aciertos = datos.estudio.filter(p => marcadas.has(p)).length;
        const falsas = [...marcadas].filter(p => !datos.estudio.includes(p)).length;
        r.errores = (10 - aciertos) + falsas;
        r.meta.detalle = { aciertos, falsas, diferido: !!diferido };
        const reg = await r.terminar();
        m.querySelectorAll('.pal').forEach(b => {
          b.disabled = true;
          const est = datos.estudio.includes(b.dataset.p);
          if (est) b.classList.add(marcadas.has(b.dataset.p) ? 'correcta' : 'faltaba'); else if (!marcadas.has(b.dataset.p)) b.classList.add('atenuada');
        });
        const nueva = await registrarMarca('palabras', aciertos - falsas, `${aciertos} de 10`);
        const texto = `Reconoció ${aciertos} de 10${falsas ? ` (y marcó ${falsas} que no estaban)` : ''}.`;
        UI.consigna(m, texto + ' Las que faltaban, en dorado.');
        $('.consigna', m).classList.add('bien-c');
        setTimeout(() => { cerrar(ctx, 'palabras', reg, texto, nueva, () => palabrasCompleto(ctx)); resolve(reg); }, 2200);
      }
    });
  }

  function palabrasCompleto(ctx) {
    const d = sortearPalabras(); d.t = Date.now();
    aprenderPalabras(ctx, d.estudio, () => reconocerPalabras(ctx, d, false));
  }

  /* Para la sesión del día: aprender al principio y reconocer al final */
  function palabrasAprenderSesion(ctx) {
    const d = sortearPalabras(); d.t = Date.now();
    DB.set('sesion:palabras', d);
    aprenderPalabras(ctx, d.estudio, () => ctx.alTerminar(null));
  }
  async function palabrasRecordarSesion(ctx) {
    const d = await DB.get('sesion:palabras', null);
    if (!d) return ctx.alTerminar(null);
    await DB.set('sesion:palabras', null);
    reconocerPalabras(ctx, d, true);
  }

  /* =================== LEER LA HORA =================== */
  const HORAS = ['doce', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once'];
  const MINS = { 5: 'cinco', 10: 'diez', 15: 'cuarto', 20: 'veinte', 25: 'veinticinco', 30: 'media' };
  function enPalabras(h, mn) {
    h = ((h % 12) + 12) % 12;
    let hh = h, txt;
    if (mn === 0) txt = 'en punto';
    else if (mn <= 30) txt = 'y ' + MINS[mn];
    else { hh = (h + 1) % 12; txt = 'menos ' + MINS[60 - mn]; }
    const art = hh === 1 ? 'La una' : 'Las ' + HORAS[hh];
    return `${art} ${txt}`;
  }
  function relojSVG(h, mn) {
    const ang = { h: ((h % 12) + mn / 60) * 30, m: mn * 6 };
    const marcas = Array.from({ length: 60 }, (_, k) => `<line x1="100" y1="${k % 5 ? 12 : 10}" x2="100" y2="${k % 5 ? 16 : 20}" transform="rotate(${k * 6} 100 100)" stroke="#1b1a18" stroke-width="${k % 5 ? 1.5 : 3.5}"/>`).join('');
    const nums = Array.from({ length: 12 }, (_, k) => { const n = k || 12, a = k * Math.PI / 6; return `<text x="${(100 + 68 * Math.sin(a)).toFixed(1)}" y="${(100 - 68 * Math.cos(a) + 8).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="${k % 3 ? 18 : 24}" font-weight="700" fill="#1b1a18">${n}</text>`; }).join('');
    return `<svg class="reloj-svg" viewBox="0 0 200 200" aria-label="Reloj"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#7a1f2b" stroke-width="7"/>${marcas}${nums}
      <line x1="100" y1="100" x2="100" y2="56" stroke="#1b1a18" stroke-width="9" stroke-linecap="round" transform="rotate(${ang.h} 100 100)"/>
      <line x1="100" y1="100" x2="100" y2="24" stroke="#7a1f2b" stroke-width="5" stroke-linecap="round" transform="rotate(${ang.m} 100 100)"/>
      <circle cx="100" cy="100" r="7" fill="#1b1a18"/></svg>`;
  }
  async function reloj(ctx) {
    const N = 8;
    const nv = await Adapt.nivel('gim:reloj', 1, 1, 3);
    const mins = nv.n === 1 ? [0, 30] : nv.n === 2 ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    const r = Tracker.iniciar({ app: APP, bloque: 'reloj', modo: 'reloj', item_id: 'reloj_n' + nv.n, dominio: 'visoespacial', dificultad: nv.n, n_opciones: 3, detalle: {} });
    let i = 0, primera = 0, falloItem = false;
    const m = vista(`${UI.cab({ etiqueta: etiqueta(ctx), titulo: 'Leer la hora', boton: 'Ahora no', claseBoton: 'ahora-no' })}
      <div class="consigna"></div>
      <div class="zona reloj-zona"><div class="reloj-caja"></div><div class="opciones"></div></div>`, 'tarea');
    const cons = UI.consigna(m, '¿Qué hora marca el reloj? La aguja corta es la de las horas.');
    $('.ahora-no', m).onclick = () => salir(r, ctx);
    function siguiente() {
      if (i >= N) return fin();
      const h = azar(1, 12), mn = barajar(mins)[0];
      const buena = enPalabras(h, mn);
      const malas = new Set();
      const cand = barajar([
        mn % 5 === 0 && h <= 11 ? enPalabras(Math.round(mn / 5) || 12, h * 5 % 60) : null,   // agujas cambiadas
        enPalabras(h + 1, mn), enPalabras(h - 1, mn), enPalabras(h, (mn + 30) % 60), enPalabras(h, (mn + 15) % 60)
      ].filter(x => x && x !== buena));
      for (const c of cand) { if (malas.size < 2) malas.add(c); }
      const ops = barajar([buena, ...malas]);
      falloItem = false;
      $('.reloj-caja', m).innerHTML = relojSVG(h, mn);
      $('.opciones', m).innerHTML = ops.map(o => `<button class="carta" type="button">${esc(o)}</button>`).join('');
      m.querySelectorAll('.opciones .carta').forEach(b => b.onclick = () => {
        if (b.classList.contains('atenuada')) { r.toqueAtenuada(b.textContent); return; }
        if (b.textContent === buena) { r.acierto(); if (!falloItem) primera++; i++; cons.poner(`${i} de ${N}`); siguiente(); }
        else { falloItem = true; r.error(b.textContent, 'hora'); b.classList.add('atenuada'); }
      });
    }
    async function fin() {
      r.meta.detalle = { items: N, a_la_primera: primera };
      const reg = await r.terminar();
      await Adapt.ajustarNivel('gim:reloj', reg, 1, 1, 3);
      const nueva = await registrarMarca('reloj', primera + nv.n * 10, `${primera} de ${N} (nivel ${nv.n})`);
      cerrar(ctx, 'reloj', reg, `${primera} de ${N} horas a la primera.`, nueva, () => reloj(ctx));
    }
    r.vista(); siguiente();
  }

  /* Juego del día para la sesión (rota) */
  async function juegoDelDia() {
    const i = await DB.get('gim:rota', 0);
    await DB.set('gim:rota', (i + 1) % ORDEN_DIA.length);
    return ORDEN_DIA[i % ORDEN_DIA.length];
  }

  return { JUEGOS, portada, jugar, juegoDelDia, palabrasAprenderSesion, palabrasRecordarSesion, numeros };
})();
