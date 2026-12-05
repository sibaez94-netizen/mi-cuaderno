/* =====================================================================
   MEDIOS · gestión de fotos, cantos reales y audio offline
   - Almacena y sirve imágenes/audios de IndexedDB (descargados desde
     Wikimedia Commons y xeno-canto, o capturados por la familia).
   - Incluye motor Web Audio API con AnalyserNode para dibujar la onda
     sonora en tiempo real tanto con grabaciones reales como con síntesis
     de respaldo (marcando esReal = false -> medio_provisional: true).
   ===================================================================== */
window.Medios = (() => {
  const cacheUrl = new Map();
  let abortarDescarga = false;

  async function obtener(clave) {
    if (!clave) return null;
    if (cacheUrl.has(clave)) return cacheUrl.get(clave);
    const m = await DB.getMedio(clave);
    if (m && m.blob) {
      const info = {
        url: URL.createObjectURL(m.blob),
        autor: m.autor || '',
        licencia: m.licencia || '',
        fuente: m.fuente || '',
        mime: m.mime || m.blob.type || ''
      };
      cacheUrl.set(clave, info);
      return info;
    }
    const loc = window.MEDIOS_LOCALES && window.MEDIOS_LOCALES[clave];
    if (loc && loc.url) {
      const info = { url: loc.url, autor: loc.autor || '', licencia: loc.licencia || '', fuente: loc.fuente || 'Incluido en la app', local: true };
      cacheUrl.set(clave, info);
      return info;
    }
    return null;
  }

  async function tiene(clave) {
    if (!clave) return false;
    if (await DB.getMedio(clave)) return true;
    return !!(window.MEDIOS_LOCALES && window.MEDIOS_LOCALES[clave]);
  }

  function locales() {
    const ml = window.MEDIOS_LOCALES || {};
    return Object.entries(ml).map(([clave, v]) => ({ clave, fuente: v.fuente || 'Incluido', autor: v.autor || '', licencia: v.licencia || '', local: true, bytes: 0 }));
  }

  function invalidar(clave) {
    const prev = cacheUrl.get(clave);
    if (prev && prev.url) try { URL.revokeObjectURL(prev.url); } catch (e) {}
    cacheUrl.delete(clave);
  }

  /* Redimensiona fotos de cámara/galería para que ocupen poco y carguen al instante */
  function reducirImagen(file, maxLado = 960) {
    return new Promise((res, rej) => {
      const img = new Image();
      const tmp = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(tmp);
        const escala = Math.min(1, maxLado / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * escala));
        const h = Math.max(1, Math.round(img.height * escala));
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        cv.toBlob(b => b ? res(b) : rej(new Error('No se pudo procesar la foto')), 'image/jpeg', 0.84);
      };
      img.onerror = () => { URL.revokeObjectURL(tmp); rej(new Error('Imagen no válida')); };
      img.src = tmp;
    });
  }

  async function guardarFoto(clave, file, meta = {}) {
    const blob = await reducirImagen(file, meta.maxLado || 960);
    invalidar(clave);
    await DB.setMedio(clave, {
      blob, mime: 'image/jpeg',
      autor: meta.autor || 'Foto familiar',
      licencia: meta.licencia || 'Uso privado',
      fuente: meta.fuente || 'Dispositivo',
      fecha: new Date().toISOString()
    });
    return obtener(clave);
  }

  async function guardarAudio(clave, blob, meta = {}) {
    invalidar(clave);
    await DB.setMedio(clave, {
      blob, mime: blob.type || 'audio/webm',
      autor: meta.autor || 'Grabación propia',
      licencia: meta.licencia || 'Uso privado',
      fuente: meta.fuente || 'Dispositivo',
      fecha: new Date().toISOString()
    });
    return obtener(clave);
  }

  /* ---------- Descarga desde Wikimedia Commons (solo con wifi desde el panel) ---------- */
  function limpiarHtml(s) {
    return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  async function descargarWikimedia(busqueda, clave) {
    if (await DB.getMedio(clave)) return { estado: 'ya' };
    const q = encodeURIComponent(busqueda);
    const api = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=800&format=json&origin=*`;
    const r = await fetch(api);
    if (!r.ok) throw new Error('Error de red en Wikimedia');
    const data = await r.json();
    const pages = Object.values((data.query && data.query.pages) || {});
    const candidata = pages.find(p => {
      const ii = p.imageinfo && p.imageinfo[0];
      if (!ii || !ii.thumburl) return false;
      if (!/^image\/(jpeg|png|webp)$/i.test(ii.mime || '')) return false;
      const t = (p.title || '').toLowerCase();
      return !/(map|mapa|range|distribution|svg|icon|logo|stamp|coat)/i.test(t);
    });
    if (!candidata) return { estado: 'sin_resultado' };
    const ii = candidata.imageinfo[0];
    const ext = ii.extmetadata || {};
    const imgResp = await fetch(ii.thumburl);
    if (!imgResp.ok) throw new Error('No se pudo bajar la imagen');
    const blob = await imgResp.blob();
    invalidar(clave);
    await DB.setMedio(clave, {
      blob, mime: blob.type || ii.mime || 'image/jpeg',
      autor: limpiarHtml(ext.Artist && ext.Artist.value) || 'Wikimedia Commons',
      licencia: limpiarHtml(ext.LicenseShortName && ext.LicenseShortName.value) || 'CC',
      fuente: 'Wikimedia Commons',
      origen_url: ii.descriptionurl || ii.thumburl,
      fecha: new Date().toISOString()
    });
    return { estado: 'descargado' };
  }

  /* ---------- Descarga desde xeno-canto (cantos reales de 8-15 s) ---------- */
  function duracionSeg(s) {
    const p = String(s || '').split(':').map(Number);
    if (p.length === 2 && !isNaN(p[0]) && !isNaN(p[1])) return p[0] * 60 + p[1];
    return 0;
  }

  async function descargarXenoCanto(cientifico, clave) {
    if (await DB.getMedio(clave)) return { estado: 'ya' };
    const q = encodeURIComponent(`${cientifico} q:A`);
    let r = await fetch(`https://xeno-canto.org/api/2/recordings?query=${q}`);
    let data = r.ok ? await r.json() : null;
    let lista = (data && data.recordings) || [];
    if (!lista.length) {
      r = await fetch(`https://xeno-canto.org/api/2/recordings?query=${encodeURIComponent(cientifico)}`);
      data = r.ok ? await r.json() : null;
      lista = (data && data.recordings) || [];
    }
    if (!lista.length) return { estado: 'sin_resultado' };
    /* Preferir grabaciones cortas y limpias (6 a 18 segundos) */
    const orden = [...lista].sort((a, b) => {
      const da = duracionSeg(a.length), db = duracionSeg(b.length);
      const pa = Math.abs((da || 30) - 10), pb = Math.abs((db || 30) - 10);
      return pa - pb;
    });
    const elegida = orden.find(x => x.file) || orden[0];
    const urlAudio = elegida.file.startsWith('//') ? 'https:' + elegida.file : elegida.file;
    const resp = await fetch(urlAudio);
    if (!resp.ok) throw new Error('No se pudo bajar el canto');
    const blob = await resp.blob();
    invalidar(clave);
    await DB.setMedio(clave, {
      blob, mime: blob.type || 'audio/mpeg',
      autor: elegida.rec || 'xeno-canto',
      licencia: elegida.lic ? elegida.lic.replace(/^\/\//, 'https://') : 'CC',
      fuente: 'xeno-canto',
      origen_url: elegida.url ? (elegida.url.startsWith('//') ? 'https:' + elegida.url : elegida.url) : '',
      fecha: new Date().toISOString()
    });
    return { estado: 'descargado' };
  }

  function cancelarDescarga() { abortarDescarga = true; }

  async function descargarLote(tipo, onProgreso) {
    abortarDescarga = false;
    const tareas = [];
    if ((tipo === 'plantas' || tipo === 'todo') && window.PLANTAS) {
      for (const p of PLANTAS) {
        tareas.push({ etiqueta: p.nombre, fn: () => descargarWikimedia(p.wiki || p.cientifico, `planta:${p.id}:full`) });
        tareas.push({ etiqueta: p.nombre + ' (detalle)', fn: () => descargarWikimedia(p.wiki_detalle || `${p.cientifico} leaf flower`, `planta:${p.id}:detail`) });
      }
    }
    if ((tipo === 'aves_fotos' || tipo === 'todo') && window.AVES) {
      for (const a of AVES) {
        tareas.push({ etiqueta: a.nombre, fn: () => descargarWikimedia(a.cientifico, `ave:${a.id}:foto`) });
      }
    }
    if ((tipo === 'aves_cantos' || tipo === 'todo') && window.AVES) {
      for (const a of AVES) {
        tareas.push({ etiqueta: 'Canto: ' + a.nombre, fn: () => descargarXenoCanto(a.cientifico, `ave:${a.id}:audio`) });
      }
    }
    let ok = 0, ya = 0, fallos = 0;
    for (let i = 0; i < tareas.length; i++) {
      if (abortarDescarga) break;
      const t = tareas[i];
      onProgreso && onProgreso({ actual: i + 1, total: tareas.length, etiqueta: t.etiqueta, ok, ya, fallos });
      try {
        const res = await t.fn();
        if (res.estado === 'descargado') ok++;
        else if (res.estado === 'ya') ya++;
        else fallos++;
      } catch (e) { fallos++; }
      await new Promise(r => setTimeout(r, 180));
    }
    return { ok, ya, fallos, cancelado: abortarDescarga, total: tareas.length };
  }

  /* ===================================================================
     MOTOR DE AUDIO + ONDA EN TIEMPO REAL (AnalyserNode)
     =================================================================== */
  const Audio = (() => {
    let ctx = null, analyser = null, animId = null, nodos = [], audios = [], timers = [];

    function contexto() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        analyser.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function parar() {
      timers.forEach(clearTimeout); timers = [];
      nodos.forEach(n => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (e) {} });
      nodos = [];
      audios.forEach(a => { try { a.pause(); a.src = ''; } catch (e) {} });
      audios = [];
      if (animId) { cancelAnimationFrame(animId); animId = null; }
    }

    function dibujarOnda(canvas, color = '#24577a') {
      if (!canvas) return;
      const g = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || 300, h = canvas.clientHeight || 72;
      if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const buf = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;

      function frame() {
        g.clearRect(0, 0, w, h);
        g.strokeStyle = 'rgba(36, 87, 122, 0.14)'; g.lineWidth = 1.5; g.setLineDash([4, 6]);
        g.beginPath(); g.moveTo(8, h / 2); g.lineTo(w - 8, h / 2); g.stroke();
        g.setLineDash([]);
        const grad = g.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, color);
        grad.addColorStop(0.5, '#d4892a');
        grad.addColorStop(1, color);
        g.strokeStyle = grad; g.lineWidth = 3.4; g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath();
        if (buf && analyser) {
          analyser.getByteTimeDomainData(buf);
          const paso = w / buf.length;
          for (let i = 0; i < buf.length; i++) {
            const v = (buf[i] - 128) / 128;
            const y = h / 2 + v * (h * 0.44);
            if (i === 0) g.moveTo(0, y); else g.lineTo(i * paso, y);
          }
        } else {
          g.moveTo(0, h / 2); g.lineTo(w, h / 2);
        }
        g.stroke();
        animId = requestAnimationFrame(frame);
      }
      if (animId) cancelAnimationFrame(animId);
      frame();
    }

    function dibujarReposo(canvas, color = '#9ab0bf') {
      if (!canvas) return;
      const g = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || 300, h = canvas.clientHeight || 72;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      g.strokeStyle = color; g.lineWidth = 2.5; g.setLineDash([6, 6]);
      g.beginPath(); g.moveTo(10, h / 2); g.lineTo(w - 10, h / 2); g.stroke();
    }

    /* Sintetiza un canto de ave distintivo a partir de su perfil acústico */
    function programarAve(ac, destino, cfg, offset = 0) {
      const p = cfg || { base: 2400, notas: [1, 1.15, 0.92, 1.25], dur: 0.16, pausa: 0.08, tipo: 'sine', vib: 14, rep: 3 };
      const tInicio = ac.currentTime + 0.05 + offset;
      let t = tInicio;
      const repeticiones = p.rep || 3;
      for (let r = 0; r < repeticiones; r++) {
        for (let i = 0; i < p.notas.length; i++) {
          const n = p.notas[i];
          const f1 = p.base * (Array.isArray(n) ? n[0] : n);
          const f2 = p.base * (Array.isArray(n) ? n[1] : n * (p.desliza || 1));
          const d = p.dur || 0.14;
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = p.tipo || 'sine';
          osc.frequency.setValueAtTime(f1, t);
          osc.frequency.exponentialRampToValueAtTime(Math.max(80, f2), t + d);
          if (p.vib) {
            const lfo = ac.createOscillator(), lg = ac.createGain();
            lfo.frequency.value = p.vib;
            lg.gain.value = f1 * 0.06;
            lfo.connect(lg); lg.connect(osc.frequency);
            lfo.start(t); lfo.stop(t + d + 0.02);
            nodos.push(lfo, lg);
          }
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.22, t + Math.min(0.025, d * 0.25));
          gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
          osc.connect(gain); gain.connect(destino);
          osc.start(t); osc.stop(t + d + 0.02);
          nodos.push(osc, gain);
          t += d + (p.pausa || 0.06);
        }
        t += p.pausaFrase || 0.34;
      }
      return Math.max(1.6, t - tInicio);
    }

    /* Sintetiza sonidos cotidianos/históricos reconocibles para «Sonidos de Época» */
    function programarEpoca(ac, destino, tipo) {
      const t0 = ac.currentTime + 0.05;
      let durTotal = 2.6;
      const tono = (f1, f2, ini, dur, wave = 'sine', vol = 0.22) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = wave;
        o.frequency.setValueAtTime(f1, t0 + ini);
        if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(50, f2), t0 + ini + dur);
        g.gain.setValueAtTime(0.0001, t0 + ini);
        g.gain.linearRampToValueAtTime(vol, t0 + ini + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + ini + dur);
        o.connect(g); g.connect(destino);
        o.start(t0 + ini); o.stop(t0 + ini + dur + 0.02);
        nodos.push(o, g);
      };
      const ruido = (ini, dur, freq, q = 3, vol = 0.16) => {
        const buf = ac.createBuffer(1, Math.max(1, Math.floor(ac.sampleRate * dur)), ac.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
        const src = ac.createBufferSource(); src.buffer = buf;
        const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0 + ini);
        g.gain.linearRampToValueAtTime(vol, t0 + ini + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + ini + dur);
        src.connect(f); f.connect(g); g.connect(destino);
        src.start(t0 + ini); src.stop(t0 + ini + dur + 0.02);
        nodos.push(src, f, g);
      };

      switch (tipo) {
        case 'afilador':
          [523, 587, 659, 784, 880, 1046, 880, 784, 659, 587, 523].forEach((f, i) => tono(f, f * 1.01, i * 0.14, 0.18, 'triangle', 0.24));
          durTotal = 2.0; break;
        case 'bici':
          for (let i = 0; i < 6; i++) { tono(2100, 2060, i * 0.08, 0.18, 'sine', 0.18); tono(3150, 3100, i * 0.08, 0.16, 'triangle', 0.12); }
          for (let i = 0; i < 6; i++) { tono(2100, 2060, 0.9 + i * 0.08, 0.18, 'sine', 0.18); tono(3150, 3100, 0.9 + i * 0.08, 0.16, 'triangle', 0.12); }
          durTotal = 1.9; break;
        case 'maquina':
          for (let i = 0; i < 12; i++) ruido(i * 0.13 + (i % 3) * 0.02, 0.035, 2400, 2, 0.22);
          tono(2600, 2550, 1.85, 0.45, 'sine', 0.2);
          durTotal = 2.4; break;
        case 'campanas':
          [0, 1.1].forEach(d => { tono(330, 328, d, 1.1, 'sine', 0.22); tono(660, 656, d, 0.8, 'triangle', 0.12); tono(990, 980, d, 0.4, 'sine', 0.07); });
          durTotal = 2.4; break;
        case 'tren':
          for (let i = 0; i < 8; i++) ruido(i * 0.24, 0.12, 520, 1.2, 0.18);
          tono(440, 430, 1.3, 0.9, 'sawtooth', 0.12); tono(554, 540, 1.3, 0.9, 'triangle', 0.12);
          durTotal = 2.4; break;
        case 'telefono':
          for (let b = 0; b < 2; b++) for (let i = 0; i < 8; i++) { tono(1350, 1320, b * 1.1 + i * 0.07, 0.06, 'sine', 0.16); tono(1780, 1750, b * 1.1 + i * 0.07, 0.06, 'triangle', 0.12); }
          durTotal = 2.1; break;
        case 'olla':
          for (let i = 0; i < 7; i++) { ruido(i * 0.3, 0.18, 3600, 4, 0.18); tono(2800, 2600, i * 0.3, 0.16, 'sine', 0.06); }
          durTotal = 2.3; break;
        case 'despertador':
          for (let i = 0; i < 16; i++) { tono(2400, 2380, i * 0.09, 0.08, 'square', 0.09); tono(3600, 3560, i * 0.09, 0.07, 'sine', 0.12); }
          durTotal = 1.8; break;
        case 'reloj_pared':
          for (let i = 0; i < 4; i++) { ruido(i * 0.45, 0.03, i % 2 ? 1200 : 1700, 4, 0.22); }
          tono(392, 390, 1.9, 0.8, 'sine', 0.22); tono(523, 520, 1.9, 0.7, 'triangle', 0.12);
          durTotal = 2.8; break;
        case 'radio':
          [523, 659, 784, 1046].forEach((f, i) => tono(f, f, i * 0.26, 0.28, 'sine', 0.2));
          ruido(0, 1.6, 1500, 0.8, 0.04);
          durTotal = 1.8; break;
        case 'cuco':
          [0, 1.0].forEach(d => { tono(698, 690, d, 0.2, 'sine', 0.25); tono(554, 548, d + 0.26, 0.28, 'sine', 0.25); });
          durTotal = 1.9; break;
        case 'lluvia':
          ruido(0, 2.3, 1800, 0.6, 0.16);
          for (let i = 0; i < 10; i++) tono(900 + (i % 4) * 240, 700, i * 0.21, 0.05, 'sine', 0.06);
          durTotal = 2.4; break;
        case 'cigarras':
          for (let i = 0; i < 12; i++) { ruido(i * 0.18, 0.14, 5200, 5, 0.18); tono(4600, 4900, i * 0.18, 0.13, 'sawtooth', 0.05); }
          durTotal = 2.3; break;
        case 'mortero':
          for (let i = 0; i < 6; i++) { tono(420, 260, i * 0.34, 0.12, 'triangle', 0.22); ruido(i * 0.34, 0.06, 1300, 2, 0.16); }
          durTotal = 2.2; break;
        case 'tijeras':
          for (let i = 0; i < 4; i++) { ruido(i * 0.5, 0.08, 3200, 3, 0.22); tono(1800, 900, i * 0.5, 0.07, 'triangle', 0.12); }
          durTotal = 2.2; break;
        case 'molinillo':
          for (let i = 0; i < 10; i++) { ruido(i * 0.2, 0.16, 850 + (i % 2) * 200, 1.8, 0.2); tono(180, 150, i * 0.2, 0.14, 'sawtooth', 0.07); }
          durTotal = 2.2; break;
        case 'fuente':
          ruido(0, 2.3, 1100, 0.9, 0.15);
          for (let i = 0; i < 8; i++) tono(600 + (i % 3) * 180, 950, i * 0.26, 0.08, 'sine', 0.07);
          durTotal = 2.4; break;
        case 'coser':
          for (let i = 0; i < 16; i++) { ruido(i * 0.12, 0.05, 1600, 2.5, 0.18); tono(240, 220, i * 0.12, 0.06, 'triangle', 0.08); }
          durTotal = 2.1; break;
        case 'baraja':
          for (let i = 0; i < 14; i++) ruido(i * 0.07, 0.03, 2800 - i * 40, 2, 0.2);
          for (let i = 0; i < 10; i++) ruido(1.25 + i * 0.07, 0.03, 2500, 2, 0.18);
          durTotal = 2.1; break;
        case 'cerilla':
          ruido(0.1, 0.25, 3400, 1.5, 0.22); ruido(0.35, 1.4, 900, 1.2, 0.12);
          durTotal = 1.9; break;
        case 'corneta':
          [392, 523, 659, 784, 659, 784].forEach((f, i) => tono(f, f * 1.005, i * 0.24, 0.26, 'sawtooth', 0.14));
          durTotal = 1.8; break;
        case 'mar':
          ruido(0, 1.2, 420, 0.8, 0.18); ruido(1.1, 1.3, 680, 0.7, 0.14);
          durTotal = 2.4; break;
        case 'gallo':
          tono(700, 980, 0.05, 0.18, 'sawtooth', 0.14); tono(980, 820, 0.26, 0.14, 'sawtooth', 0.14);
          tono(880, 1180, 0.44, 0.18, 'sawtooth', 0.16); tono(1180, 620, 0.66, 0.65, 'sawtooth', 0.16);
          durTotal = 1.6; break;
        default:
          [440, 554, 659].forEach((f, i) => tono(f, f, i * 0.3, 0.35, 'triangle', 0.2));
          durTotal = 1.5;
      }
      return durTotal;
    }

    async function reproducirReal(url, canvas, color, alAcabar, maxSeg = 12) {
      const ac = contexto();
      const el = new window.Audio();
      el.crossOrigin = 'anonymous';
      el.src = url;
      audios.push(el);
      if (ac && analyser) {
        try {
          const src = ac.createMediaElementSource(el);
          src.connect(analyser);
          nodos.push(src);
        } catch (e) {}
      }
      dibujarOnda(canvas, color);
      let acabado = false;
      const fin = () => {
        if (acabado) return;
        acabado = true;
        try { el.pause(); } catch (e) {}
        if (animId) { cancelAnimationFrame(animId); animId = null; }
        dibujarReposo(canvas);
        alAcabar && alAcabar();
      };
      el.onended = fin;
      el.onerror = fin;
      timers.push(setTimeout(fin, maxSeg * 1000));
      try { await el.play(); } catch (e) { fin(); }
    }

    /* Reproduce un ave: si tiene audio real en IndexedDB lo usa (esReal: true);
       si no, sintetiza su canto (esReal: false -> medio_provisional: true). */
    async function reproducirAve(ave, canvas, color, alAcabar) {
      parar();
      const guardado = await obtener(`ave:${ave.id}:audio`);
      if (guardado && guardado.url) {
        reproducirReal(guardado.url, canvas, color, alAcabar, 11);
        return { esReal: true, meta: guardado };
      }
      const ac = contexto();
      if (!ac) { alAcabar && alAcabar(); return { esReal: false }; }
      dibujarOnda(canvas, color);
      const dur = programarAve(ac, analyser, ave.cantoSynth, 0);
      timers.push(setTimeout(() => {
        if (animId) { cancelAnimationFrame(animId); animId = null; }
        dibujarReposo(canvas);
        alAcabar && alAcabar();
      }, Math.round(dur * 1000) + 120));
      return { esReal: false };
    }

    /* Reproduce dos aves simultáneamente (Coro del bosque) */
    async function reproducirCoro(ave1, ave2, canvas, color, alAcabar) {
      parar();
      const g1 = await obtener(`ave:${ave1.id}:audio`);
      const g2 = await obtener(`ave:${ave2.id}:audio`);
      const ac = contexto();
      if (!ac) { alAcabar && alAcabar(); return { esReal: false }; }
      dibujarOnda(canvas, color);
      let maxDur = 3.2;
      const esReal = !!(g1 && g2);
      if (g1 && g1.url) {
        const a1 = new window.Audio(g1.url); audios.push(a1);
        try { const s1 = ac.createMediaElementSource(a1); s1.connect(analyser); nodos.push(s1); } catch (e) {}
        a1.play().catch(() => {});
        maxDur = 10;
      } else {
        maxDur = Math.max(maxDur, programarAve(ac, analyser, ave1.cantoSynth, 0));
      }
      if (g2 && g2.url) {
        const a2 = new window.Audio(g2.url); audios.push(a2);
        try { const s2 = ac.createMediaElementSource(a2); s2.connect(analyser); nodos.push(s2); } catch (e) {}
        timers.push(setTimeout(() => a2.play().catch(() => {}), 350));
        maxDur = 10;
      } else {
        maxDur = Math.max(maxDur, programarAve(ac, analyser, ave2.cantoSynth, 0.25) + 0.25);
      }
      timers.push(setTimeout(() => {
        parar();
        dibujarReposo(canvas);
        alAcabar && alAcabar();
      }, Math.round(maxDur * 1000) + 150));
      return { esReal };
    }

    /* Reproduce un sonido de época */
    async function reproducirEpoca(item, canvas, color, alAcabar) {
      parar();
      const guardado = await obtener(`epoca:${item.id}:audio`);
      if (guardado && guardado.url) {
        reproducirReal(guardado.url, canvas, color, alAcabar, 10);
        return { esReal: true, meta: guardado };
      }
      const ac = contexto();
      if (!ac) { alAcabar && alAcabar(); return { esReal: false }; }
      dibujarOnda(canvas, color);
      const dur = programarEpoca(ac, analyser, item.synth);
      timers.push(setTimeout(() => {
        if (animId) { cancelAnimationFrame(animId); animId = null; }
        dibujarReposo(canvas);
        alAcabar && alAcabar();
      }, Math.round(dur * 1000) + 120));
      return { esReal: false };
    }

    return { parar, dibujarReposo, reproducirAve, reproducirCoro, reproducirEpoca };
  })();

  return { obtener, tiene, locales, invalidar, guardarFoto, guardarAudio, descargarWikimedia, descargarXenoCanto, descargarLote, cancelarDescarga, Audio };
})();
