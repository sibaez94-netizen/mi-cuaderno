/* =====================================================================
   TRACKER · telemetría cognitiva común (esquema v2)
   Uso desde una sub-app:
     const r = Tracker.iniciar({ app, bloque, modo, item_id, dominio,
                                 dificultad, n_opciones, referencia,
                                 exposiciones_previas, distractores });
     r.vista()            -> la tarea ya está en pantalla (arranca reloj)
     r.acierto()          -> elección correcta (cierra un intervalo)
     r.error(opcionId, tipo)   -> elección incorrecta
     r.toqueAtenuada(opcionId) -> toque sobre una opción ya atenuada
     r.ayuda() / Tracker.uso('voz_usada') / r.repeticionAudio()
     await r.terminar({ abandonada })  -> guarda y devuelve el registro
   ===================================================================== */
window.Tracker = (() => {
  let activa = null;
  let sesionId = null;
  let latencia = null;

  const hoy = () => new Date().toISOString().slice(0, 10);
  const mediana = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };

  async function cargarLatencia() {
    const l = await DB.get('latencia');
    if (l && l.fecha === hoy()) latencia = l.ms;
  }
  DB.listo.then(cargarLatencia);

  function fijarLatencia(ms) { latencia = ms; DB.set('latencia', { fecha: hoy(), ms }); }
  function fijarSesion(id) { sesionId = id; }

  function iniciar(meta) {
    const r = {
      meta, t0: null, tUlt: null, intervalos: [], primerToque: null,
      errores: 0, persev: 0, atenuadas: 0, ayudas: 0, voz: 0, rep: 0,
      fallados: new Set(), errorTipos: [], hayProgresoDesdeError: true,
      vista() { this.t0 = this.tUlt = performance.now(); },
      _toque() { const t = performance.now(); if (this.primerToque === null) this.primerToque = t - this.t0; return t; },
      acierto() {
        const t = this._toque();
        this.intervalos.push(t - this.tUlt); this.tUlt = t;
        this.hayProgresoDesdeError = true;
      },
      error(opcionId, tipo) {
        this._toque();
        this.errores++;
        if (this.fallados.has(opcionId) && !this.hayProgresoDesdeError) this.persev++;
        this.fallados.add(opcionId);
        this.hayProgresoDesdeError = false;
        if (tipo) this.errorTipos.push(tipo);
      },
      toqueAtenuada() { this._toque(); this.atenuadas++; this.persev++; },
      ayuda() { this.ayudas++; },
      repeticionAudio() { this.rep++; },
      async terminar(extra = {}) {
        const ahora = new Date();
        const reg = {
          v: 2,
          sesion_id: sesionId || hoy() + '-libre',
          fecha: ahora.toISOString(),
          hora_local: ahora.getHours(),
          app: meta.app,
          bloque: meta.bloque,
          modo: meta.modo,
          item_id: meta.item_id,
          distractores: meta.distractores || [],
          dominio: meta.dominio,
          dificultad: meta.dificultad,
          referencia: !!meta.referencia,
          n_opciones: meta.n_opciones,
          exposiciones_previas: meta.exposiciones_previas || 0,
          acierto_primera: this.errores === 0,
          errores_totales: this.errores,
          error_tipo: this.errorTipos,
          perseveraciones: this.persev,
          toques_atenuadas: this.atenuadas,
          tiempo_lectura_ms: this.primerToque === null ? null : Math.round(this.primerToque),
          tiempo_decision_ms: mediana(this.intervalos.map(Math.round)),
          latencia_motora_ms: latencia,
          ayudas_usadas: this.ayudas,
          voz_usada: this.voz,
          repeticiones_audio: this.rep,
          demora_min: meta.demora_min ?? null,
          medio_provisional: !!meta.medio_provisional,
          abandonada: !!extra.abandonada,
          detalle: meta.detalle || null
        };
        activa = null;
        await DB.guardarEvento(reg);
        return reg;
      }
    };
    activa = r;
    return r;
  }

  function uso(campo) {
    if (!activa) return;
    if (campo === 'voz_usada') activa.voz++;
  }

  function abandonarActiva() { if (activa && activa.t0) return activa.terminar({ abandonada: true }); }

  return { iniciar, uso, fijarLatencia, fijarSesion, abandonarActiva, mediana, latencia: () => latencia };
})();
