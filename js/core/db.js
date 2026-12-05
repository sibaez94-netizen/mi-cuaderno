/* =====================================================================
   DB · almacenamiento local
   IndexedDB "micuaderno": almacenes "eventos" (telemetría) y "kv"
   (progreso, ajustes, PIN). Si IndexedDB no está disponible, se usa
   memoria + localStorage. Cada evento se replica también en
   localStorage["perfil_cognitivo_v1"] (compatibilidad con la spec v1).
   ===================================================================== */
window.DB = (() => {
  const NOMBRE = 'micuaderno', VERSION = 2, CLAVE_V1 = 'perfil_cognitivo_v1', MAX_ESPEJO = 4000;
  let db = null, memoria = { eventos: [], kv: {}, medios: {} };

  function abrir() {
    return new Promise(res => {
      try {
        const r = indexedDB.open(NOMBRE, VERSION);
        r.onupgradeneeded = () => {
          const d = r.result;
          if (!d.objectStoreNames.contains('eventos')) d.createObjectStore('eventos', { autoIncrement: true });
          if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
          if (!d.objectStoreNames.contains('medios')) d.createObjectStore('medios');
        };
        r.onsuccess = () => { db = r.result; res(); };
        r.onerror = () => res();
      } catch (e) { res(); }
    });
  }

  function tx(store, modo, fn) {
    return new Promise((res, rej) => {
      const t = db.transaction(store, modo), s = t.objectStore(store);
      const out = fn(s);
      t.oncomplete = () => res(out && out.result !== undefined ? out.result : undefined);
      t.onerror = () => rej(t.error);
    });
  }

  function espejo(ev) {
    try {
      const arr = JSON.parse(localStorage.getItem(CLAVE_V1) || '[]');
      arr.push(ev);
      while (arr.length > MAX_ESPEJO) arr.shift();
      localStorage.setItem(CLAVE_V1, JSON.stringify(arr));
    } catch (e) { /* cuota llena o sin acceso: IndexedDB es la fuente principal */ }
  }

  async function guardarEvento(ev) {
    espejo(ev);
    if (!db) { memoria.eventos.push(ev); return; }
    try { await tx('eventos', 'readwrite', s => s.add(ev)); } catch (e) { memoria.eventos.push(ev); }
  }

  async function eventos() {
    if (!db) return memoria.eventos.slice();
    try { return await tx('eventos', 'readonly', s => s.getAll()); } catch (e) { return memoria.eventos.slice(); }
  }

  async function get(k, def) {
    if (!db) return k in memoria.kv ? memoria.kv[k] : def;
    try { const v = await tx('kv', 'readonly', s => s.get(k)); return v === undefined ? def : v; }
    catch (e) { return def; }
  }

  async function set(k, v) {
    memoria.kv[k] = v;
    if (!db) return;
    try { await tx('kv', 'readwrite', s => s.put(v, k)); } catch (e) {}
  }

  /* Almacén binario local (fotos de Wikimedia / cámara, cantos de xeno-canto / micrófono) */
  async function getMedio(k) {
    if (!db) return memoria.medios[k] || null;
    try { const v = await tx('medios', 'readonly', s => s.get(k)); return v || null; }
    catch (e) { return memoria.medios[k] || null; }
  }

  async function setMedio(k, obj) {
    memoria.medios[k] = obj;
    if (!db) return;
    try { await tx('medios', 'readwrite', s => s.put(obj, k)); } catch (e) {}
  }

  async function delMedio(k) {
    delete memoria.medios[k];
    if (!db) return;
    try { await tx('medios', 'readwrite', s => s.delete(k)); } catch (e) {}
  }

  async function listarMedios() {
    const out = [];
    if (db) {
      await new Promise(res => {
        try {
          const t = db.transaction('medios', 'readonly'), s = t.objectStore('medios'), c = s.openCursor();
          c.onsuccess = () => {
            const cur = c.result;
            if (cur) {
              const v = cur.value || {};
              out.push({ clave: cur.key, mime: v.mime || '', bytes: v.blob ? v.blob.size : 0, autor: v.autor || '', licencia: v.licencia || '', fuente: v.fuente || '', fecha: v.fecha || '' });
              cur.continue();
            } else res();
          };
          c.onerror = () => res();
        } catch (e) { res(); }
      });
    } else {
      for (const [clave, v] of Object.entries(memoria.medios)) {
        out.push({ clave, mime: v.mime || '', bytes: v.blob ? v.blob.size : 0, autor: v.autor || '', licencia: v.licencia || '', fuente: v.fuente || '', fecha: v.fecha || '' });
      }
    }
    return out;
  }

  async function exportar() {
    const kv = {};
    if (db) {
      await new Promise(res => {
        const t = db.transaction('kv', 'readonly'), s = t.objectStore('kv'), c = s.openCursor();
        c.onsuccess = () => { const cur = c.result; if (cur) { kv[cur.key] = cur.value; cur.continue(); } else res(); };
        c.onerror = () => res();
      });
    } else Object.assign(kv, memoria.kv);
    delete kv.pin;
    delete kv.gemini_key;
    return { app: 'Mi cuaderno', version_datos: 2, exportado: new Date().toISOString(), eventos: await eventos(), kv };
  }

  async function importar(obj) {
    if (!obj || !Array.isArray(obj.eventos)) throw new Error('Archivo no válido');
    const actuales = await eventos();
    const vistos = new Set(actuales.map(e => e.fecha + e.item_id + e.modo));
    let n = 0;
    for (const ev of obj.eventos) {
      if (vistos.has(ev.fecha + ev.item_id + ev.modo)) continue;
      if (db) await tx('eventos', 'readwrite', s => s.add(ev)); else memoria.eventos.push(ev);
      n++;
    }
    for (const [k, v] of Object.entries(obj.kv || {})) if (!(await get(k))) await set(k, v);
    return n;
  }

  async function borrarTodo() {
    memoria = { eventos: [], kv: {}, medios: {} };
    try { localStorage.removeItem(CLAVE_V1); } catch (e) {}
    if (!db) return;
    await tx('eventos', 'readwrite', s => s.clear());
    const pin = await get('pin');
    await tx('kv', 'readwrite', s => s.clear());
    if (pin) await set('pin', pin);
  }

  async function borrarMedios() {
    memoria.medios = {};
    if (!db) return;
    try { await tx('medios', 'readwrite', s => s.clear()); } catch (e) {}
  }

  const listo = abrir().then(() => {
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
  });

  return { listo, guardarEvento, eventos, get, set, getMedio, setMedio, delMedio, listarMedios, borrarMedios, exportar, importar, borrarTodo };
})();
