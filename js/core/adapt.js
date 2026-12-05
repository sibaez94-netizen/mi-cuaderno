/* =====================================================================
   ADAPT · repetición inteligente y dificultad en zona cómoda
   - Progreso por ítem: vistas, rondas limpias, fallos, última vez.
     Sello dorado = 3 rondas limpias (sin errores ni pistas).
   - Elección de ítem: prioriza lo fallado y lo que hace más días que
     no sale, mezclado con lo dominado; nunca repite el último.
   - Nivel por modo: sube tras 3 rondas limpias seguidas, baja tras 2
     rondas seguidas con más de un error. Nunca se muestra al usuario.
   ===================================================================== */
window.Adapt = (() => {
  const SELLO = 3;
  const clave = (app, id) => `prog:${app}:${id}`;

  async function item(app, id) {
    return await DB.get(clave(app, id), { vistas: 0, limpias: 0, fallos: 0, ultima: 0 });
  }

  async function registrar(app, id, reg) {
    const p = await item(app, id);
    const limpia = reg.errores_totales === 0 && reg.ayudas_usadas === 0 && !reg.abandonada;
    p.vistas++; p.ultima = Date.now();
    if (limpia) p.limpias++; else if (!reg.abandonada) p.fallos++;
    await DB.set(clave(app, id), p);
    return { ...p, selloNuevo: limpia && p.limpias === SELLO };
  }

  async function elegir(app, candidatos, ultimoId) {
    const pool = candidatos.length > 1 ? candidatos.filter(c => c.id !== ultimoId) : candidatos;
    const pesos = [];
    for (const c of pool) {
      const p = await item(app, c.id);
      const dias = p.ultima ? (Date.now() - p.ultima) / 864e5 : 30;
      let w = 1 + Math.min(dias, 30) / 3;          // lo que hace tiempo que no sale
      if (p.vistas === 0) w += 4;                   // lo nuevo
      w += 3 * Math.max(0, p.fallos - p.limpias);   // lo que cuesta
      if (p.limpias >= SELLO) w *= 0.6;             // lo dominado sale menos, pero sale
      pesos.push(w);
    }
    let r = Math.random() * pesos.reduce((a, b) => a + b, 0);
    for (let i = 0; i < pool.length; i++) { r -= pesos[i]; if (r <= 0) return pool[i]; }
    return pool[pool.length - 1];
  }

  async function nivel(k, def, min, max) {
    const n = await DB.get('nivel:' + k, { n: def, racha: 0, malas: 0 });
    n.n = Math.max(min, Math.min(max, n.n));
    return n;
  }

  async function ajustarNivel(k, reg, def, min, max) {
    if (reg.referencia || reg.abandonada) return;   // las rondas de referencia no mueven el nivel
    const n = await nivel(k, def, min, max);
    if (reg.errores_totales === 0 && reg.ayudas_usadas === 0) { n.racha++; n.malas = 0; }
    else if (reg.errores_totales > 1) { n.malas++; n.racha = 0; }
    else { n.racha = 0; n.malas = 0; }
    if (n.racha >= 3 && n.n < max) { n.n++; n.racha = 0; }
    if (n.malas >= 2 && n.n > min) { n.n--; n.malas = 0; }
    await DB.set('nivel:' + k, n);
  }

  return { SELLO, item, registrar, elegir, nivel, ajustarNivel };
})();
