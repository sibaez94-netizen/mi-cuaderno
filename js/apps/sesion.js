/* =====================================================================
   SESIÓN DEL DÍA · «Mi rato de hoy»
   1. Calentamiento (calibración motora: 5 toques simples)
   2. Ronda de referencia (fija, para tendencias)
   3. Dos rondas variadas (adaptativas)
   4. Cierre amable con un refrán
   Cuando haya más sub-apps, aquí se mezclarán dominios.
   ===================================================================== */
window.Sesion = (() => {
  const vista = (h, c) => UI.vista(h, c, 'cuaderno');
  const { $, esc } = UI;
  const hoy = () => new Date().toISOString().slice(0, 10);

  /* ---------- Calentamiento: latencia motora ---------- */
  function calibrar() {
    return new Promise(resolve => {
      const TOTAL = 5, tiempos = [];
      const m = vista(`${UI.cab({ etiqueta: 'Mi rato de hoy · Calentamiento', titulo: 'Toque el círculo en cuanto aparezca', boton: 'Saltar', claseBoton: 'saltar' })}
        <div class="zona campo-toque"><p class="cuenta">Preparado…</p></div>`, 'tarea');
      const campo = $('.campo-toque', m), cuenta = $('.cuenta', m);
      let tAparece = 0, punto = null, tm = null;

      function siguiente() {
        if (tiempos.length >= TOTAL) return terminar();
        cuenta.textContent = `${tiempos.length} de ${TOTAL} toques`;
        tm = setTimeout(() => {
          punto = document.createElement('button');
          punto.className = 'diana'; punto.type = 'button'; punto.setAttribute('aria-label', 'Tocar');
          const D = Math.min(120, Math.max(84, campo.clientHeight / 4));
          punto.style.width = punto.style.height = D + 'px';
          const W = campo.clientWidth - D - 40, H = campo.clientHeight - D - 40;
          punto.style.left = (20 + Math.random() * Math.max(W, 0)) + 'px';
          punto.style.top = (20 + Math.random() * Math.max(H, 0)) + 'px';
          punto.addEventListener('pointerdown', e => {
            e.preventDefault();
            tiempos.push(performance.now() - tAparece);
            punto.remove(); punto = null; siguiente();
          }, { once: true });
          campo.appendChild(punto);
          tAparece = performance.now();
        }, 900 + Math.random() * 1300);
      }

      async function terminar() {
        const med = Tracker.mediana(tiempos.map(Math.round));
        Tracker.fijarLatencia(med);
        const r = Tracker.iniciar({ app: 'calibracion', bloque: 'toque_simple', modo: 'calibracion', item_id: 'toque_simple',
          dominio: 'velocidad_procesamiento', dificultad: 1, n_opciones: 1, referencia: true });
        r.t0 = 0; r.intervalos = tiempos; r.primerToque = tiempos[0];
        await r.terminar();
        resolve(med);
      }

      $('.saltar', m).onclick = () => { clearTimeout(tm); resolve(null); };
      siguiente();
    });
  }

  /* ---------- Ronda de referencia: rota por bloques, protocolo fijo ---------- */
  async function siguienteReferencia() {
    const refs = PROTOCOLOS.filter(p => p.referencia);
    const i = await DB.get('ref:oficio:idx', 0);
    await DB.set('ref:oficio:idx', (i + 1) % refs.length);
    return refs[i % refs.length];
  }

  async function empezar() {
    App.salirDeInicio();
    const num = (await DB.get('sesiones:' + hoy(), 0)) + 1;
    await DB.set('sesiones:' + hoy(), num);
    Tracker.fijarSesion(`${hoy()}-${num}`);

    await calibrar();

    const ref = await siguienteReferencia();
    // Reto variable: rota entre Chispa, La Cesta, Paso a Paso, Plantas, Aves, Refranero y Sonidos de Época
    const ROTA = [
      'calculo', 'aero_leccion', 'cuentas', 'plantas_uso', 'perros_pista', 'colores', 'aves_normal',
      'imprevisto', 'refranero_completar', 'numeros', 'plantas_detalle', 'perros_visual', 'unir',
      'epoca_sonido', 'detectar', 'refranero_intrusa', 'reloj'
    ];
    const ir = await DB.get('sesion:rota', 0);
    await DB.set('sesion:rota', (ir + 1) % ROTA.length);
    const variable = ROTA[ir % ROTA.length];
    const otros = Object.keys(BLOQUES).filter(b => b !== ref.bloque);
    const plan = [
      { palabras: 'aprender' },                                                       // memoria: se recuerdan al final
      { bloque: ref.bloque, modo: 'ordenar', protocolo: ref.id, referencia: true },  // secuenciación (referencia fija)
      variable === 'cuentas' ? { lista: true, tipo: num % 2 ? 'estimacion' : 'vuelta' }
        : ['imprevisto', 'detectar'].includes(variable) ? { bloque: otros[Math.floor(Math.random() * otros.length)], modo: variable }
        : variable === 'aero_leccion' ? { aero: true }
        : variable.startsWith('perros_') ? { perros: variable }
        : variable.startsWith('plantas_') ? { plantas: variable }
        : variable.startsWith('aves_') ? { aves: variable }
        : variable.startsWith('refranero_') ? { refranero: variable }
        : variable.startsWith('epoca_') ? { epoca: variable }
        : { gim: variable },
      { palabras: 'recordar' }                                                        // recuerdo diferido
    ];
    plan.forEach((p, i) => p.progreso = `Reto ${i + 1} de ${plan.length}`);

    let k = 0;
    const alSalir = () => cierre(true);
    const paso = () => {
      if (k >= plan.length) return cierre(false);
      const p = plan[k++];
      const ctx = { progreso: p.progreso, enSesion: true, alTerminar: paso, alSalir };
      if (p.lista) return Lista.practicar(ctx, p.tipo);
      if (p.gim) return Gimnasio.jugar(p.gim, ctx);
      if (p.aero) return Aero.jugar(ctx);
      if (p.perros) return Perros.jugar(p.perros, ctx);
      if (p.plantas) return Plantas.jugar(p.plantas, ctx);
      if (p.aves) return Aves.jugar(p.aves, ctx);
      if (p.refranero) return Refranero.jugar(p.refranero, ctx);
      if (p.epoca) return Epoca.jugar(p.epoca, ctx);
      if (p.palabras === 'aprender') return Gimnasio.palabrasAprenderSesion(ctx);
      if (p.palabras === 'recordar') return Gimnasio.palabrasRecordarSesion(ctx);
      Oficio.jugar(p.bloque, p.modo, { protocolo: p.protocolo, referencia: p.referencia, ...ctx });
    };
    paso();
  }

  async function cierre(antes) {
    UI.pantallaEncendida(false);
    Tracker.fijarSesion(null);
    await DB.set('ultima_sesion', hoy());
    const refran = REFRANES[Math.floor(Math.random() * REFRANES.length)];
    const n = await Oficio.archivados();
    const m = vista(`
      <div class="zona cierre">
        <p class="etiqueta">${antes ? 'Lo dejamos aquí' : 'Por hoy, terminado'}</p>
        <h1>${antes ? 'Cuando quiera, seguimos.' : 'Buen trabajo.'}</h1>
        <p class="refran">«${esc(refran)}»</p>
        <p class="c-archivados">Expedientes archivados: <strong>${n}</strong> de ${PROTOCOLOS.length}</p>
        <div class="fila-botones"><span class="voz-hueco"></span><button class="boton grande volver" type="button">Volver al inicio</button></div>
      </div>`);
    $('.voz-hueco', m).replaceWith(Voz.boton(refran));
    $('.volver', m).onclick = App.inicio;
  }

  return { empezar, calibrar };
})();
