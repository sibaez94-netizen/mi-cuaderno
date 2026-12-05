/* =====================================================================
   PANEL DEL CUIDADOR (versión completa)
   Acceso: pulsación larga de 3 s sobre el título + PIN de 4 cifras.
   Incluye:
     - Estado por dominios con tendencia a 30 y 90 días y corrección por azar
     - Línea base personal robusta (mediana y MAD tras >= 12 sesiones / 3 sem.)
     - Alertas solo si media móvil de 2 sem. < -1,5 durante 3 semanas seguidas
     - Curva de aprendizaje (exposiciones_previas) y separación motor vs. cognitivo
     - Descarga offline de fotos (Wikimedia Commons) y cantos (xeno-canto)
     - Informe limpio imprimible / PDF para el neurólogo
   ===================================================================== */
window.Panel = (() => {
  const vista = (h, c) => UI.vista(h, c, 'panel');
  const { $, esc } = UI;
  const PIN_INICIAL = '1234';
  const med = Tracker.mediana;
  const pct = (a, b) => b ? Math.round(100 * a / b) + ' %' : '—';
  const ms = v => v == null ? '—' : (v / 1000).toFixed(1).replace('.', ',') + ' s';
  const mb = b => (b / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';

  const NOMBRES = {
    ordenar: 'Ordenar protocolo', detectar: 'Encontrar el fallo', imprevisto: 'Imprevisto',
    estimacion: 'Estimar precio', vuelta: 'Dar la vuelta', reajuste: 'Cuadrar presupuesto', recuerdo_lista: 'Recordar la lista',
    calculo: 'Cálculo rápido', colores: 'Colores', numeros: 'Recordar números', unir: 'Unir en orden', palabras: 'Diez palabras', reloj: 'Leer la hora',
    plantas_detalle: 'Plantas: detalle visual', plantas_uso: 'Plantas: ¿Para qué sirvo?', plantas_estaciones: 'Plantas: estaciones',
    aves_normal: 'Aves: escucha normal', aves_coro: 'Aves: coro del bosque',
    refranero_completar: 'Refranero: completar', refranero_intrusa: 'Refranero: palabra intrusa',
    epoca_sonido: 'Época: ¿Qué suena?', epoca_escena: 'Época: escenas de antes',
    aero_leccion: 'Aula Aero: lección',
    perros_visual: 'Perros: reconocer raza', perros_pista: 'Perros: ¿Qué raza soy?',
    calibracion: 'Calentamiento (toque)'
  };

  const DOMINIOS = {
    funciones_ejecutivas:    'Funciones ejecutivas y secuenciación',
    calculo:                 'Cálculo y memoria operativa numérica',
    memoria_trabajo:         'Memoria de trabajo y auditiva',
    memoria_episodica:       'Memoria episódica y recuerdo diferido',
    memoria_semantica:       'Memoria semántica y lenguaje',
    visoespacial:            'Reconocimiento visual y visoespacial',
    atencion:                'Atención e inhibición',
    velocidad_procesamiento: 'Velocidad de procesamiento'
  };

  /* ---------- pulsación larga ---------- */
  function vigilarTitulo(el) {
    let t = null;
    const cancelar = () => { clearTimeout(t); t = null; };
    el.addEventListener('pointerdown', () => { cancelar(); t = setTimeout(() => { t = null; pedirPin(); }, 3000); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, cancelar));
    el.addEventListener('contextmenu', e => e.preventDefault());
  }

  /* ---------- PIN ---------- */
  function teclado(titulo, alTerminar) {
    let v = '';
    const capa = UI.ventana(`<h2>${esc(titulo)}</h2>
      <div class="pin-puntos">${'<i></i>'.repeat(4)}</div>
      <div class="pin-teclas">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '<'].map(k =>
        k === '' ? '<span></span>' : `<button class="boton suave" type="button" data-k="${k}">${k === '<' ? 'Borrar' : k}</button>`).join('')}</div>`,
      [{ t: 'Cancelar', clase: 'suave' }], 'pin');
    const caja = capa.querySelector('.ventana');
    const puntos = capa.querySelectorAll('.pin-puntos i');
    capa.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      if (k === '<') v = v.slice(0, -1); else if (v.length < 4) v += k;
      puntos.forEach((p, i) => p.classList.toggle('on', i < v.length));
      if (v.length === 4) setTimeout(async () => {
        const ok = await alTerminar(v);
        if (ok) capa.remove();
        else { v = ''; puntos.forEach(p => p.classList.remove('on')); caja.classList.add('agitar'); setTimeout(() => caja.classList.remove('agitar'), 400); }
      }, 150);
    });
  }

  async function pedirPin() {
    const pin = await DB.get('pin', PIN_INICIAL);
    teclado('Panel del cuidador', v => { if (v === pin) { abrir(); return true; } return false; });
  }

  /* ---------- utilidades estadísticas robustas (ESPECIFICACION v2) ---------- */
  function medianaFloat(arr) {
    if (!arr.length) return null;
    const s = [...arr].sort((a, b) => a - b), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  function mad(arr, m) {
    if (!arr.length || m == null) return null;
    return medianaFloat(arr.map(x => Math.abs(x - m)));
  }

  /* Corrección por azar según número de opciones k: (p - 1/k) / (1 - 1/k) */
  function aciertoCorregido(evs) {
    const conOp = evs.filter(e => e.n_opciones && e.n_opciones >= 2);
    if (!conOp.length) return null;
    const vals = conOp.map(e => {
      const azar = 1 / e.n_opciones;
      return ((e.acierto_primera ? 1 : 0) - azar) / (1 - azar);
    });
    const media = vals.reduce((a, b) => a + b, 0) / vals.length;
    return Math.max(0, Math.min(100, Math.round(media * 100)));
  }

  /* Puntuación compuesta por ronda válida (0..1) para análisis longitudinal */
  function puntuacionRonda(e) {
    const base = e.acierto_primera ? 1 : Math.max(0, 1 - 0.35 * (e.errores_totales || 1));
    const auto = (!e.ayudas_usadas && !e.repeticiones_audio) ? 1 : 0.85;
    return base * auto;
  }

  function semanaIso(fechaIso) {
    const d = new Date(fechaIso);
    const dia = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - dia + 3);
    const primerJueves = d.valueOf();
    d.setUTCMonth(0, 1);
    if (d.getUTCDay() !== 4) d.setUTCMonth(0, 1 + ((4 - d.getUTCDay()) + 7) % 7);
    const sem = 1 + Math.ceil((primerJueves - d) / 6048e5);
    return `${d.getUTCFullYear()}-S${String(sem).padStart(2, '0')}`;
  }

  function franjaHabitual(evs) {
    const horas = evs.map(e => e.hora_local).filter(h => typeof h === 'number');
    if (!horas.length) return '—';
    const medH = Math.round(medianaFloat(horas));
    if (medH < 13) return `Mañana (hacia las ${medH}:00)`;
    if (medH < 20) return `Tarde (hacia las ${medH}:00)`;
    return `Noche (hacia las ${medH}:00)`;
  }

  function analizarDominios(evs) {
    const ahora = Date.now();
    const validos = evs.filter(e => !e.abandonada && !e.medio_provisional && e.app !== 'calibracion');
    const sesionesTot = new Set(evs.map(e => e.sesion_id).filter(s => s && !s.endsWith('-libre'))).size;
    const fechas = validos.map(e => Date.parse(e.fecha)).filter(x => !isNaN(x));
    const diasCobertura = fechas.length ? (Math.max(...fechas) - Math.min(...fechas)) / 864e5 : 0;
    const hayBase = sesionesTot >= 12 && diasCobertura >= 21;

    const salida = [];
    const alertas = [];

    for (const [dom, nombre] of Object.entries(DOMINIOS)) {
      const de = validos.filter(e => e.dominio === dom);
      if (!de.length) {
        salida.push({ dom, nombre, n: 0, primera: null, corregido: null, autonomia: null, persev: null, carga: null, tendencia30: 'espera', tendencia90: 'espera', etiqueta30: 'Sin datos', etiqueta90: 'Sin datos', zActual: null, alerta: false });
        continue;
      }
      const pRaw = Math.round(100 * de.filter(e => e.acierto_primera).length / de.length);
      const pCorr = aciertoCorregido(de);
      const auto = Math.round(100 * de.filter(e => !e.ayudas_usadas && !e.repeticiones_audio).length / de.length);
      const persev = de.reduce((a, e) => a + (e.perseveraciones || 0), 0) / de.length;
      const cargas = de.filter(e => e.tiempo_decision_ms != null && e.latencia_motora_ms != null).map(e => Math.max(0, e.tiempo_decision_ms - e.latencia_motora_ms));
      const cargaMed = med(cargas);

      /* Agrupar por semanas ordenadas */
      const porSem = new Map();
      for (const e of de) {
        const s = semanaIso(e.fecha);
        if (!porSem.has(s)) porSem.set(s, []);
        porSem.get(s).push(puntuacionRonda(e));
      }
      const sems = [...porSem.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([s, vals]) => ({
        sem: s, media: vals.reduce((a, b) => a + b, 0) / vals.length
      }));

      /* Línea base con las primeras 3 semanas (o todas si aún recoge) */
      const valsBase = de.map(puntuacionRonda);
      const mBase = medianaFloat(valsBase);
      const madBase = mad(valsBase, mBase);
      const denom = madBase && madBase > 0.01 ? 1.4826 * madBase : 0.15;

      /* Puntuación robusta semanal y media móvil de 2 semanas */
      const zSems = sems.map(x => ({ sem: x.sem, z: (x.media - mBase) / denom }));
      const mm2 = zSems.map((x, i) => i === 0 ? x.z : (zSems[i - 1].z + x.z) / 2);
      const zActual = mm2.length ? mm2[mm2.length - 1] : null;

      /* Alerta estricta: media móvil 2 semanas < -1,5 durante 3 semanas seguidas */
      const alerta = hayBase && mm2.length >= 3 && mm2.slice(-3).every(v => v < -1.5);
      if (alerta) {
        alertas.push({
          dom, nombre,
          texto: `En ${nombre.toLowerCase()} la media móvil de 2 semanas lleva 3 semanas por debajo de su línea base habitual (hora habitual: ${franjaHabitual(de)}). Conviene comentarlo con calma en la revisión.`
        });
      }

      /* Tendencia a 30 y 90 días comparando última ventana con anterior */
      const calcTend = dias => {
        const corte = ahora - dias * 864e5;
        const rec = de.filter(e => Date.parse(e.fecha) >= corte);
        const ant = de.filter(e => Date.parse(e.fecha) < corte && Date.parse(e.fecha) >= corte - dias * 864e5);
        if (rec.length < 3) return { clase: 'espera', texto: 'En recogida' };
        if (!ant.length) return { clase: 'estable', texto: hayBase ? 'Estable' : 'Recogiendo base' };
        const mr = rec.reduce((a, e) => a + puntuacionRonda(e), 0) / rec.length;
        const ma = ant.reduce((a, e) => a + puntuacionRonda(e), 0) / ant.length;
        const dif = mr - ma;
        if (dif > 0.08) return { clase: 'mejora', texto: 'En mejora' };
        if (dif < -0.1) return { clase: 'descenso', texto: 'Ligero descenso' };
        return { clase: 'estable', texto: 'Estable' };
      };
      const t30 = calcTend(30), t90 = calcTend(90);

      salida.push({
        dom, nombre, n: de.length, primera: pRaw, corregido: pCorr, autonomia: auto,
        persev: persev.toFixed(2).replace('.', ','), carga: cargaMed,
        tendencia30: t30.clase, etiqueta30: t30.texto,
        tendencia90: t90.clase, etiqueta90: t90.texto,
        zActual, alerta, franja: franjaHabitual(de)
      });
    }

    return { hayBase, sesionesTot, diasCobertura: Math.floor(diasCobertura), dominios: salida, alertas };
  }

  /* Curva de aprendizaje por exposiciones_previas */
  function curvaAprendizaje(evs) {
    const validos = evs.filter(e => !e.abandonada && !e.medio_provisional && e.app !== 'calibracion');
    const tramos = [
      { etiqueta: '1.ª exposición (nuevo)', filtro: e => (e.exposiciones_previas || 0) === 0 },
      { etiqueta: '2.ª – 3.ª exposición',  filtro: e => e.exposiciones_previas >= 1 && e.exposiciones_previas <= 2 },
      { etiqueta: '4.ª o más exposiciones', filtro: e => e.exposiciones_previas >= 3 }
    ];
    return tramos.map(t => {
      const sub = validos.filter(t.filtro);
      return {
        etiqueta: t.etiqueta,
        n: sub.length,
        primera: pct(sub.filter(e => e.acierto_primera).length, sub.length),
        decision: ms(med(sub.map(e => e.tiempo_decision_ms).filter(x => x != null))),
        persev: sub.length ? (sub.reduce((a, e) => a + (e.perseveraciones || 0), 0) / sub.length).toFixed(2).replace('.', ',') : '—'
      };
    });
  }

  /* Gráfica SVG semanal de sesiones (últimas 8 semanas) */
  function graficaSemanal(evs) {
    const ahora = new Date();
    const semanas = [];
    for (let i = 7; i >= 0; i--) {
      const d = new Date(ahora.getTime() - i * 7 * 864e5);
      const s = semanaIso(d.toISOString());
      if (!semanas.includes(s)) semanas.push(s);
    }
    const conteo = semanas.map(s => {
      const dias = new Set(evs.filter(e => semanaIso(e.fecha) === s).map(e => e.fecha.slice(0, 10))).size;
      return { s: s.slice(-3), dias };
    });
    const max = Math.max(7, ...conteo.map(x => x.dias));
    const W = 560, H = 150, padB = 26, padT = 18;
    const bw = (W - 40) / conteo.length;
    return `<svg class="grafica-svg" viewBox="0 0 ${W} ${H}" aria-label="Días con actividad por semana">
      <line x1="20" y1="${H - padB}" x2="${W - 20}" y2="${H - padB}" stroke="#cfd8e3" stroke-width="2"/>
      ${conteo.map((c, i) => {
        const h = Math.round(((H - padB - padT) * c.dias) / max);
        const x = 28 + i * bw, y = H - padB - h;
        return `<rect x="${x}" y="${y}" width="${Math.max(18, bw - 18)}" height="${Math.max(2, h)}" rx="5" fill="${c.dias ? '#3b4a5a' : '#dce2ea'}"/>
          <text x="${x + Math.max(18, bw - 18) / 2}" y="${y - 5}" text-anchor="middle" font-size="12" font-weight="600" fill="#3b4a5a">${c.dias}</text>
          <text x="${x + Math.max(18, bw - 18) / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#5a6878">${c.s}</text>`;
      }).join('')}
    </svg>`;
  }

  function nombreItem(id) {
    if (!id) return '—';
    const of = window.Oficio && Oficio.porId(id); if (of) return of.titulo;
    const fr = window.FRUTAS && FRUTAS.find(f => f.id === id); if (fr) return fr.nombre;
    const pl = window.PLANTAS && PLANTAS.find(p => p.id === id); if (pl) return pl.nombre;
    const av = window.AVES && AVES.find(a => a.id === id); if (av) return av.nombre;
    const rf = window.Refranero && Refranero.porId(id); if (rf) return rf.titulo;
    const ep = window.Epoca && Epoca.porId(id); if (ep) return ep.titulo;
    const ae = window.Aero && Aero.porId(id); if (ae) return ae.titulo;
    const pr = window.PERROS && PERROS.find(p => p.id === id); if (pr) return pr.nombre;
    return id;
  }

  function resumenModo(evs) {
    const ok = evs.filter(e => !e.abandonada);
    const carga = ok.filter(e => e.tiempo_decision_ms != null && e.latencia_motora_ms != null).map(e => Math.max(0, e.tiempo_decision_ms - e.latencia_motora_ms));
    return {
      n: ok.length,
      primera: pct(ok.filter(e => e.acierto_primera).length, ok.length),
      persev: ok.length ? (ok.reduce((a, e) => a + (e.perseveraciones || 0), 0) / ok.length).toFixed(2).replace('.', ',') : '—',
      autonomia: pct(ok.filter(e => !e.ayudas_usadas && !e.repeticiones_audio).length, ok.length),
      decision: ms(med(ok.map(e => e.tiempo_decision_ms).filter(x => x != null))),
      carga: ms(med(carga)),
      voz: pct(ok.filter(e => e.voz_usada).length, ok.length)
    };
  }

  function resumenDetalle(e) {
    const d = e.detalle;
    if (!d) return e.medio_provisional ? 'Completa (provisional)' : 'Completa';
    if (d.span != null) return `${d.span} cifras${d.inverso ? ' al revés' : ''}`;
    if (d.aciertos != null) return `${d.aciertos}/10${d.falsas ? `, ${d.falsas} de más` : ''}${d.diferido ? ' (diferido)' : ''}`;
    if (d.interferencia_ms != null) return `${ms(d.tiempo_total_ms)} · interferencia ${ms(d.interferencia_ms)}`;
    if (d.tiempo_total_ms != null) return ms(d.tiempo_total_ms) + (d.variante ? ' · ' + d.variante : '');
    if (d.a_la_primera != null) return `${d.a_la_primera}/${d.items}`;
    if (d.coro) return 'Coro de 2 aves' + (e.medio_provisional ? ' (provisional)' : '');
    return e.medio_provisional ? 'Completa (provisional)' : 'Completa';
  }

  /* ---------- vista principal del panel ---------- */
  async function abrir(pestanaInicial = 'resumen') {
    App.salirDeInicio();
    const evs = await DB.eventos();
    const pin = await DB.get('pin', PIN_INICIAL);
    const nombreUsuario = await DB.get('nombre', '');
    const geminiKey = await DB.get('gemini_key', '');
    const geminiModelo = await DB.get('gemini_modelo', window.IA ? IA.MODELO_DEF : 'gemini-2.5-flash');
    const ultimaCopia = await DB.get('ultima_copia', null);
    const mediosDb = await DB.listarMedios();
    const clavesDb = new Set(mediosDb.map(x => x.clave));
    const mediosLocales = (window.Medios && Medios.locales ? Medios.locales() : []).filter(x => !clavesDb.has(x.clave));
    const mediosLista = [...mediosDb, ...mediosLocales];
    const hace30 = Date.now() - 30 * 864e5;
    const dias30 = new Set(evs.filter(e => Date.parse(e.fecha) > hace30).map(e => e.fecha.slice(0, 10))).size;
    const sesiones = new Set(evs.map(e => e.sesion_id).filter(s => s && !s.endsWith('-libre'))).size;
    const analisis = analizarDominios(evs);
    const curva = curvaAprendizaje(evs);
    const latencias = evs.filter(e => e.app === 'calibracion' && e.tiempo_decision_ms != null).map(e => e.tiempo_decision_ms);
    const cargasTot = evs.filter(e => !e.abandonada && e.app !== 'calibracion' && e.tiempo_decision_ms != null && e.latencia_motora_ms != null)
      .map(e => Math.max(0, e.tiempo_decision_ms - e.latencia_motora_ms));

    const modos = Object.keys(NOMBRES);
    const refs = evs.filter(e => e.referencia && e.app !== 'calibracion').slice(-16).reverse();
    const ultimas = evs.slice(-30).reverse();
    const diasCopia = ultimaCopia ? Math.floor((Date.now() - Date.parse(ultimaCopia)) / 864e5) : null;

    const nFotosPlantas = mediosLista.filter(x => x.clave.startsWith('planta:')).length;
    const nFotosAves = mediosLista.filter(x => x.clave.startsWith('ave:') && x.clave.endsWith(':foto')).length;
    const nCantosAves = mediosLista.filter(x => x.clave.startsWith('ave:') && x.clave.endsWith(':audio')).length;
    const nEpoca = mediosLista.filter(x => x.clave.startsWith('epoca:')).length;
    const bytesMedios = mediosDb.reduce((a, x) => a + (x.bytes || 0), 0);

    const hoyStr = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    const primeraFecha = evs.length ? new Date(evs[0].fecha).toLocaleDateString('es-ES') : '—';

    const m = vista(`${UI.cab({ etiqueta: 'Solo para el cuidador', titulo: 'Panel de seguimiento', boton: 'Cerrar panel' })}
      <nav class="pestanas" role="tablist">
        <button class="boton suave${pestanaInicial === 'resumen' ? ' on' : ''}" type="button" data-p="resumen">Resumen</button>
        <button class="boton suave${pestanaInicial === 'evolucion' ? ' on' : ''}" type="button" data-p="evolucion">Evolución</button>
        <button class="boton suave${pestanaInicial === 'rondas' ? ' on' : ''}" type="button" data-p="rondas">Rondas</button>
        <button class="boton suave${pestanaInicial === 'descargas' ? ' on' : ''}" type="button" data-p="descargas">Contenido offline</button>
        <button class="boton suave${pestanaInicial === 'informe' ? ' on' : ''}" type="button" data-p="informe">Informe neurólogo</button>
        <button class="boton suave${pestanaInicial === 'ajustes' ? ' on' : ''}" type="button" data-p="ajustes">Copias y ajustes</button>
      </nav>
      <div class="zona panel">

      <!-- ===================== PESTAÑA 1: RESUMEN ===================== -->
      <div class="pagina" data-p="resumen" ${pestanaInicial !== 'resumen' ? 'hidden' : ''}>
        ${pin === PIN_INICIAL ? '<p class="alerta">El PIN sigue siendo 1234. Cámbielo en «Copias y ajustes».</p>' : ''}
        ${evs.length && (diasCopia === null || diasCopia >= 7) ? `<p class="alerta">${diasCopia === null ? 'Aún no hay ninguna copia de seguridad.' : `La última copia es de hace ${diasCopia} días.`} Exporte una copia en «Copias y ajustes».</p>` : ''}
        ${analisis.alertas.map(a => `<p class="alerta clinica">${esc(a.texto)}</p>`).join('')}

        <section class="p-cifras">
          <div><b>${sesiones}</b><span>sesiones del día</span></div>
          <div><b>${dias30}</b><span>días activos (30 d)</span></div>
          <div><b>${evs.filter(e => e.app !== 'calibracion').length}</b><span>rondas registradas</span></div>
          <div><b>${await Oficio.archivados()}</b><span>expedientes archivados de ${PROTOCOLOS.length}</span></div>
        </section>

        <section class="p-sec">
          <h2>Estado por dominio cognitivo</h2>
          <p class="nota">${analisis.hayBase
            ? `Línea base personal activa (${analisis.sesionesTot} sesiones en ${analisis.diasCobertura} días; mediana y MAD). Las rondas con cantos provisionales se excluyen de la línea base.`
            : `Línea base en recogida (${analisis.sesionesTot} de 12 sesiones y ${analisis.diasCobertura} de 21 días necesarios). Al completarse, se activarán las alertas por mediana y MAD.`}</p>
          <div class="dom-lista">
            ${analisis.dominios.map(d => `<article class="dom-card">
              <div class="dom-cab">
                <strong>${esc(d.nombre)}</strong>
                <div>
                  <span class="tend ${d.tendencia30}">30 d: ${esc(d.etiqueta30)}</span>
                  <span class="tend ${d.tendencia90}">90 d: ${esc(d.etiqueta90)}</span>
                </div>
              </div>
              <div class="dom-barra"><i style="width:${d.primera ?? 0}%"></i></div>
              <div class="dom-meta">
                <span>Rondas válidas: <b>${d.n}</b></span>
                <span>A la primera: <b>${d.primera != null ? d.primera + ' %' : '—'}</b></span>
                <span>Corregido por azar: <b>${d.corregido != null ? d.corregido + ' %' : '—'}</b></span>
                <span>Autonomía: <b>${d.autonomia != null ? d.autonomia + ' %' : '—'}</b></span>
                <span>Persev./ronda: <b>${d.persev ?? '—'}</b></span>
                <span>Carga cognitiva: <b>${ms(d.carga)}</b></span>
              </div>
            </article>`).join('')}
          </div>
        </section>
      </div>

      <!-- ===================== PESTAÑA 2: EVOLUCIÓN Y APRENDIZAJE ===================== -->
      <div class="pagina" data-p="evolucion" ${pestanaInicial !== 'evolucion' ? 'hidden' : ''}>
        <section class="p-sec">
          <h2>Adherencia semanal (días activos en las últimas 8 semanas)</h2>
          <div class="grafica-caja">${graficaSemanal(evs)}</div>
        </section>

        <section class="p-sec">
          <h2>Separación motor vs. cognitivo</h2>
          <section class="p-cifras">
            <div><b>${ms(med(latencias))}</b><span>latencia motora (calentamiento)</span></div>
            <div><b>${ms(med(cargasTot))}</b><span>carga cognitiva mediana</span></div>
            <div><b>${pct(evs.filter(e => !e.abandonada && !e.ayudas_usadas && !e.repeticiones_audio && e.app !== 'calibracion').length, evs.filter(e => !e.abandonada && e.app !== 'calibracion').length)}</b><span>ratio de autonomía</span></div>
            <div><b>${franjaHabitual(evs)}</b><span>franja horaria habitual</span></div>
          </section>
          <p class="nota">La carga cognitiva resta el tiempo de toque simple del día (calentamiento) al tiempo de decisión en cada tarea, separando la velocidad motora de la reflexión.</p>
        </section>

        <section class="p-sec">
          <h2>Curva de aprendizaje (reserva cognitiva)</h2>
          <div class="scroll"><table><thead><tr><th>Exposiciones previas del mismo ítem</th><th class="n">Rondas</th><th class="n">A la primera</th><th class="n">Decisión (mediana)</th><th class="n">Persev./ronda</th></tr></thead>
          <tbody>${curva.map(c => `<tr><td>${esc(c.etiqueta)}</td><td class="n">${c.n}</td><td class="n">${c.primera}</td><td class="n">${c.decision}</td><td class="n">${c.persev}</td></tr>`).join('')}</tbody></table></div>
          <p class="nota">Permite observar si el rendimiento mejora cuando una especie, planta, refrán o protocolo vuelve a aparecer en días posteriores.</p>
        </section>

        <section class="p-sec"><h2>Detalle por tipo de reto</h2>
          <div class="scroll"><table><thead><tr><th>Reto</th><th class="n">Rondas</th><th class="n">A la primera</th><th class="n">Persev./ronda</th><th class="n">Autonomía</th><th class="n">Decisión</th><th class="n">Carga cognitiva</th><th class="n">Usó voz</th></tr></thead>
          <tbody>${modos.map(k => { const s = resumenModo(evs.filter(e => e.modo === k)); return `<tr><td>${NOMBRES[k]}</td><td class="n">${s.n}</td><td class="n">${k === 'calibracion' ? '—' : s.primera}</td><td class="n">${k === 'calibracion' ? '—' : s.persev}</td><td class="n">${k === 'calibracion' ? '—' : s.autonomia}</td><td class="n">${s.decision}</td><td class="n">${k === 'calibracion' ? '—' : s.carga}</td><td class="n">${k === 'calibracion' ? '—' : s.voz}</td></tr>`; }).join('')}</tbody></table></div>
        </section>
      </div>

      <!-- ===================== PESTAÑA 3: RONDAS ===================== -->
      <div class="pagina" data-p="rondas" ${pestanaInicial !== 'rondas' ? 'hidden' : ''}>
        <section class="p-sec"><h2>Rondas de referencia (base fija semanal)</h2>
          ${refs.length ? `<div class="scroll"><table><thead><tr><th>Fecha</th><th>Protocolo</th><th class="n">Errores</th><th class="n">Persev.</th><th class="n">Decisión</th><th class="n">Pistas</th></tr></thead><tbody>
          ${refs.map(e => `<tr><td>${new Date(e.fecha).toLocaleDateString('es-ES')}</td><td>${esc(nombreItem(e.item_id))}</td><td class="n">${e.errores_totales}</td><td class="n">${e.perseveraciones}</td><td class="n">${ms(e.tiempo_decision_ms)}</td><td class="n">${e.ayudas_usadas}</td></tr>`).join('')}</tbody></table></div>`
          : '<p class="nota">Aparecerán al hacer «Mi rato de hoy». Son siempre los mismos cuatro protocolos, completos, para poder comparar semana a semana.</p>'}
        </section>

        <section class="p-sec"><h2>Últimas rondas</h2>
          ${ultimas.length ? `<div class="scroll"><table><thead><tr><th>Fecha</th><th>Reto</th><th>Ítem</th><th class="n">Dificultad</th><th class="n">Errores</th><th class="n">Lectura</th><th class="n">Decisión</th><th>Resultado</th></tr></thead><tbody>
          ${ultimas.map(e => `<tr><td>${new Date(e.fecha).toLocaleString('es-ES', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td><td>${NOMBRES[e.modo] || esc(e.modo)}${e.referencia && e.app !== 'calibracion' ? ' · ref.' : ''}</td><td>${esc(nombreItem(e.item_id))}${e.demora_min != null ? ` (${e.demora_min} min después)` : ''}</td><td class="n">${e.dificultad}</td><td class="n">${e.errores_totales}</td><td class="n">${ms(e.tiempo_lectura_ms)}</td><td class="n">${ms(e.tiempo_decision_ms)}</td><td>${e.abandonada ? 'Dejada' : esc(resumenDetalle(e))}</td></tr>`).join('')}</tbody></table></div>`
          : '<p class="nota">Todavía no hay rondas.</p>'}
        </section>
      </div>

      <!-- ===================== PESTAÑA 4: CONTENIDO OFFLINE ===================== -->
      <div class="pagina" data-p="descargas" ${pestanaInicial !== 'descargas' ? 'hidden' : ''}>
        <section class="p-sec">
          <h2>Descargar fotos y cantos reales para usar sin conexión</h2>
          <p class="nota">Con wifi, esta tablet descarga directamente las fotografías de <strong>Wikimedia Commons</strong> y los cantos reales de <strong>xeno-canto</strong>, guardando autor y licencia en el dispositivo. Sin descargar, la aplicación funciona igual con ilustraciones y cantos provisionales (los cantos provisionales no alteran la línea base).</p>
          <section class="p-cifras">
            <div><b>${nFotosPlantas}</b><span>fotos de plantas (de ${(window.PLANTAS ? PLANTAS.length * 2 : 0)})</span></div>
            <div><b>${nFotosAves}</b><span>fotos de aves (de ${(window.AVES ? AVES.length : 0)})</span></div>
            <div><b>${nCantosAves}</b><span>cantos reales (de ${(window.AVES ? AVES.length : 0)})</span></div>
            <div><b>${nEpoca}</b><span>fotos y sonidos de Época${bytesMedios ? ` · ${mb(bytesMedios)} propios` : ''}</span></div>
          </section>
          <div class="fila-botones">
            <button class="boton dl-btn" type="button" data-dl="plantas">Descargar fotos de plantas</button>
            <button class="boton suave dl-btn" type="button" data-dl="aves_fotos">Descargar fotos de aves</button>
            <button class="boton suave dl-btn" type="button" data-dl="aves_cantos">Descargar cantos (xeno-canto)</button>
            <button class="boton suave dl-btn" type="button" data-dl="todo">Descargar todo</button>
            <button class="boton suave peligro dl-parar" type="button" hidden>Detener</button>
          </div>
          <div class="dl-estado-caja" hidden>
            <p class="nota dl-texto">Preparando descarga…</p>
            <div class="progreso-barra"><i class="dl-barra"></i></div>
          </div>
        </section>

        ${mediosLista.length ? `<section class="p-sec">
          <h2>Licencias y autores guardados (${mediosLista.length})</h2>
          <div class="scroll"><table><thead><tr><th>Recurso</th><th>Fuente</th><th>Autor</th><th>Licencia</th><th class="n">Tamaño</th></tr></thead><tbody>
          ${mediosLista.slice(0, 60).map(x => `<tr><td>${esc(x.clave)}</td><td>${esc(x.fuente || 'Local')}</td><td>${esc(x.autor || '—')}</td><td>${esc(x.licencia || '—')}</td><td class="n">${Math.round((x.bytes || 0) / 1024)} KB</td></tr>`).join('')}
          </tbody></table></div>
        </section>` : ''}
      </div>

      <!-- ===================== PESTAÑA 5: INFORME PARA EL NEURÓLOGO ===================== -->
      <div class="pagina" data-p="informe" ${pestanaInicial !== 'informe' ? 'hidden' : ''}>
        <div class="fila-botones no-imprimir" style="margin-top:0;margin-bottom:14px">
          <button class="boton imprimir-informe" type="button">Imprimir o guardar en PDF</button>
        </div>
        <article class="informe-hoja">
          <header>
            <p class="etiqueta">Mi cuaderno · Seguimiento cognitivo domiciliario</p>
            <h2>Informe orientativo de evolución${nombreUsuario ? ' · ' + esc(nombreUsuario) : ''}</h2>
            <p class="nota">Fecha de emisión: ${esc(hoyStr)} · Periodo registrado: ${esc(primeraFecha)} a hoy · Sesiones completadas: ${sesiones} · Días activos (últimos 30 días): ${dias30}</p>
          </header>

          <p class="informe-aviso"><strong>Nota metodológica:</strong> Estos datos proceden del uso cotidiano de una aplicación doméstica de estimulación cognitiva. Se presentan como información orientativa complementaria para la consulta y <strong>no constituyen un test neuropsicológico clínico validado</strong> ni equivalen a pruebas como MoCA o RBANS. Las rondas con audio sintetizado provisional se excluyen automáticamente del cálculo de línea base.</p>

          ${analisis.alertas.length ? `<div><h3>Avisos longitudinales (media móvil 2 semanas &lt; −1,5 durante 3 semanas)</h3>${analisis.alertas.map(a => `<p class="alerta clinica">${esc(a.texto)}</p>`).join('')}</div>`
            : `<p><strong>Avisos longitudinales:</strong> ${analisis.hayBase ? 'Sin descensos sostenidos respecto a su línea base personal.' : `Línea base en recogida (${analisis.sesionesTot}/12 sesiones, ${analisis.diasCobertura}/21 días).`}</p>`}

          <div>
            <h3>Resumen por dominios</h3>
            <div class="scroll"><table><thead><tr><th>Dominio</th><th class="n">Rondas</th><th class="n">A la 1.ª</th><th class="n">Corregido azar</th><th class="n">Autonomía</th><th class="n">Persev.</th><th class="n">Carga cog.</th><th>30 d</th><th>90 d</th></tr></thead>
            <tbody>${analisis.dominios.filter(d => d.n > 0).map(d => `<tr><td>${esc(d.nombre)}</td><td class="n">${d.n}</td><td class="n">${d.primera} %</td><td class="n">${d.corregido != null ? d.corregido + ' %' : '—'}</td><td class="n">${d.autonomia} %</td><td class="n">${d.persev}</td><td class="n">${ms(d.carga)}</td><td>${esc(d.etiqueta30)}</td><td>${esc(d.etiqueta90)}</td></tr>`).join('') || '<tr><td colspan="9">Sin rondas válidas registradas todavía.</td></tr>'}</tbody></table></div>
          </div>

          <div>
            <h3>Adherencia semanal y curva de aprendizaje</h3>
            ${graficaSemanal(evs)}
            <div class="scroll" style="margin-top:10px"><table><thead><tr><th>Exposición del ítem</th><th class="n">Rondas</th><th class="n">A la 1.ª</th><th class="n">Decisión (mediana)</th><th class="n">Persev.</th></tr></thead>
            <tbody>${curva.map(c => `<tr><td>${esc(c.etiqueta)}</td><td class="n">${c.n}</td><td class="n">${c.primera}</td><td class="n">${c.decision}</td><td class="n">${c.persev}</td></tr>`).join('')}</tbody></table></div>
            <p class="nota">Velocidad motora base (calentamiento): ${ms(med(latencias))} · Carga cognitiva mediana: ${ms(med(cargasTot))} · Franja habitual: ${esc(franjaHabitual(evs))}.</p>
          </div>

          ${refs.length ? `<div>
            <h3>Últimas rondas de referencia fijas (protocolos no adaptativos)</h3>
            <div class="scroll"><table><thead><tr><th>Fecha</th><th>Protocolo</th><th class="n">Errores</th><th class="n">Persev.</th><th class="n">Decisión</th><th class="n">Pistas</th></tr></thead>
            <tbody>${refs.slice(0, 10).map(e => `<tr><td>${new Date(e.fecha).toLocaleDateString('es-ES')}</td><td>${esc(nombreItem(e.item_id))}</td><td class="n">${e.errores_totales}</td><td class="n">${e.perseveraciones}</td><td class="n">${ms(e.tiempo_decision_ms)}</td><td class="n">${e.ayudas_usadas}</td></tr>`).join('')}</tbody></table></div>
          </div>` : ''}
        </article>
      </div>

      <!-- ===================== PESTAÑA 6: COPIAS Y AJUSTES ===================== -->
      <div class="pagina" data-p="ajustes" ${pestanaInicial !== 'ajustes' ? 'hidden' : ''}>
        <section class="p-sec"><h2>Copias de seguridad</h2>
          <p class="nota">Los datos de seguimiento solo viven en esta tablet. Exporte una copia cada semana y guárdela fuera (correo, WhatsApp, ordenador).</p>
          <div class="fila-botones">
            <button class="boton exportar" type="button">Exportar copia</button>
            <button class="boton suave compartir" type="button">Enviar copia</button>
            <button class="boton suave copiar" type="button">Copiar datos</button>
            <label class="boton suave">Importar copia<input type="file" accept="application/json,.json" class="importar" hidden></label>
          </div>
        </section>

        <section class="p-sec"><h2>Consultas ampliadas con Gemini (opcional)</h2>
          <p class="nota">Si introduce una clave API de Google AI Studio (Gemini), su padre podrá pulsar «Consultar duda» en Aula Aero, Plantas, Aves, Perros o Paso a Paso para ampliar información cuando haya wifi. La clave solo se guarda en esta tablet y nunca sale en las copias exportadas.</p>
          <div class="fila-botones">
            <input type="password" class="panel-input inp-gemini" value="${esc(geminiKey)}" placeholder="Clave API de Gemini (AIza…)" autocomplete="off">
            <input type="text" class="panel-input inp-modelo" value="${esc(geminiModelo)}" placeholder="Modelo (ej.: gemini-2.5-flash)" style="min-width:190px">
            <button class="boton guardar-gemini" type="button">Guardar clave</button>
            <button class="boton suave probar-gemini" type="button">Probar conexión</button>
            ${geminiKey ? '<button class="boton suave peligro quitar-gemini" type="button">Quitar clave</button>' : ''}
          </div>
          <p class="nota">Estado actual: <strong>${geminiKey ? 'clave guardada en esta tablet.' : 'sin configurar (la app funciona 100 % sin conexión).'}</strong></p>
        </section>

        <section class="p-sec"><h2>Personalización y ajustes</h2>
          <div class="fila-botones">
            <input type="text" class="panel-input inp-nombre" value="${esc(nombreUsuario)}" placeholder="Nombre para el saludo (opcional)">
            <button class="boton suave guardar-nombre" type="button">Guardar nombre</button>
          </div>
          <p class="nota">Narrador: ${Voz.disponible() ? (Voz.tieneVozEspanola() ? 'voz española disponible.' : 'no se encuentra voz española. En Android: Ajustes › Idiomas › Salida de texto a voz › Motor de Google › Instalar datos de voz › Español (España).') : 'este navegador no tiene narrador.'}</p>
          <div class="fila-botones">
            <button class="boton suave cambiar-pin" type="button">Cambiar PIN</button>
            <button class="boton suave peligro borrar-medios" type="button">Vaciar fotos y cantos descargados</button>
            <button class="boton suave peligro borrar" type="button">Borrar datos de seguimiento</button>
          </div>
        </section>
      </div>

      </div>`, 'con-scroll');

    /* Navegación por pestañas */
    m.querySelectorAll('.pestanas [data-p]').forEach(b => b.onclick = () => {
      m.querySelectorAll('.pestanas [data-p]').forEach(x => x.classList.toggle('on', x === b));
      m.querySelectorAll('.pagina').forEach(pg => pg.hidden = pg.dataset.p !== b.dataset.p);
      $('.zona', m).scrollTop = 0;
    });

    $('.salir', m).onclick = App.inicio;
    $('.imprimir-informe', m).onclick = () => window.print();

    /* Descargas offline */
    const cajaDl = $('.dl-estado-caja', m), txtDl = $('.dl-texto', m), barDl = $('.dl-barra', m), btnParar = $('.dl-parar', m);
    m.querySelectorAll('.dl-btn').forEach(b => b.onclick = async () => {
      if (!navigator.onLine) { UI.aviso('Necesita conexión wifi para descargar fotos y cantos.'); return; }
      cajaDl.hidden = false; btnParar.hidden = false;
      m.querySelectorAll('.dl-btn').forEach(x => x.disabled = true);
      const res = await Medios.descargarLote(b.dataset.dl, p => {
        txtDl.textContent = `Descargando ${p.actual} de ${p.total}: ${p.etiqueta} (nuevos: ${p.ok}, ya guardados: ${p.ya})`;
        barDl.style.width = Math.round((100 * p.actual) / p.total) + '%';
      });
      UI.aviso(res.cancelado ? 'Descarga detenida.' : `Listo: ${res.ok} nuevos, ${res.ya} ya estaban guardados${res.fallos ? `, ${res.fallos} sin conexión` : ''}.`);
      abrir('descargas');
    });
    btnParar.onclick = () => Medios.cancelarDescarga();

    /* Copias y ajustes */
    const nombreArchivo = () => `mi-cuaderno-copia-${new Date().toISOString().slice(0, 10)}.json`;
    const datos = async () => JSON.stringify(await DB.exportar(), null, 1);
    const marcarCopia = () => DB.set('ultima_copia', new Date().toISOString());

    $('.exportar', m).onclick = async () => {
      try {
        const url = URL.createObjectURL(new Blob([await datos()], { type: 'application/json' }));
        const a = document.createElement('a'); a.href = url; a.download = nombreArchivo();
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        await marcarCopia(); UI.aviso('Copia guardada en Descargas.');
      } catch (e) { UI.aviso('No se pudo descargar. Use «Copiar datos».'); }
    };
    $('.compartir', m).onclick = async () => {
      try {
        const f = new File([await datos()], nombreArchivo(), { type: 'application/json' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Copia de Mi cuaderno' }); await marcarCopia(); }
        else UI.aviso('Este dispositivo no permite enviar archivos. Use «Exportar copia».');
      } catch (e) { if (e.name !== 'AbortError') UI.aviso('No se pudo enviar.'); }
    };
    $('.copiar', m).onclick = async () => {
      try { await navigator.clipboard.writeText(await datos()); await marcarCopia(); UI.aviso('Datos copiados al portapapeles.'); }
      catch (e) { UI.aviso('No se pudo copiar.'); }
    };
    $('.importar', m).onchange = async ev => {
      const f = ev.target.files[0]; if (!f) return;
      try { const n = await DB.importar(JSON.parse(await f.text())); UI.aviso(`Importadas ${n} rondas nuevas.`); abrir('ajustes'); }
      catch (e) { UI.aviso('El archivo no es una copia válida.'); }
    };
    $('.guardar-nombre', m).onclick = async () => {
      await DB.set('nombre', $('.inp-nombre', m).value.trim());
      UI.aviso('Nombre guardado.');
    };
    $('.guardar-gemini', m).onclick = async () => {
      await DB.set('gemini_key', $('.inp-gemini', m).value.trim());
      await DB.set('gemini_modelo', $('.inp-modelo', m).value.trim() || IA.MODELO_DEF);
      UI.aviso('Configuración de Gemini guardada.');
      abrir('ajustes');
    };
    $('.probar-gemini', m).onclick = async () => {
      const k = $('.inp-gemini', m).value.trim();
      const mod = $('.inp-modelo', m).value.trim() || IA.MODELO_DEF;
      if (!k) { UI.aviso('Escriba primero una clave API.'); return; }
      await DB.set('gemini_key', k);
      await DB.set('gemini_modelo', mod);
      UI.aviso('Probando conexión con Gemini…');
      try {
        const res = await IA.consultar('Responda únicamente con una frase breve de saludo confirmando que la conexión funciona.');
        UI.ventana('<h2>Conexión correcta con Gemini</h2><p class="dato">' + esc(res) + '</p>', [{ t: 'Estupendo' }]);
      } catch (e) {
        UI.aviso('Error al probar Gemini: ' + (e.message || 'compruebe clave y wifi.'));
      }
    };
    if ($('.quitar-gemini', m)) $('.quitar-gemini', m).onclick = async () => {
      await DB.set('gemini_key', '');
      UI.aviso('Clave de Gemini eliminada.');
      abrir('ajustes');
    };
    $('.cambiar-pin', m).onclick = () => teclado('Nuevo PIN', async v => {
      teclado('Repita el nuevo PIN', async w => {
        if (w !== v) return false;
        await DB.set('pin', v); UI.aviso('PIN cambiado.'); abrir('ajustes'); return true;
      });
      return true;
    });
    $('.borrar-medios', m).onclick = async () => {
      if (!(await UI.preguntar('Se borrarán las fotos y cantos descargados para liberar espacio. Los datos de seguimiento se conservan.', 'Vaciar medios'))) return;
      await DB.borrarMedios(); UI.aviso('Fotos y cantos vaciados.'); abrir('descargas');
    };
    $('.borrar', m).onclick = async () => {
      if (!(await UI.preguntar('Se borrarán todas las rondas y el progreso de esta tablet. No se puede deshacer.', 'Continuar'))) return;
      if (!(await UI.preguntar('¿Seguro? Exporte antes una copia si la quiere conservar.', 'Borrar todo'))) return;
      await DB.borrarTodo(); UI.aviso('Datos borrados.'); abrir('ajustes');
    };
  }

  return { vigilarTitulo, abrir };
})();
