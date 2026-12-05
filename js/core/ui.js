/* =====================================================================
   UI · utilidades comunes
   Toda vista sigue la misma estructura, pensada para caber entera en
   la pantalla sin desplazarse:
     <header class="cab">     título a la izquierda, UN botón de salida a la derecha
     <div class="consigna">   qué hacer ahora + Escuchar (+ Una pista); aquí
                              aparecen también los avisos, siempre en el mismo sitio
     <div class="zona">       el contenido, que se reparte el alto disponible
   Nunca hay «X» para cerrar: cada ventana se cierra con un botón grande
   con palabras, siempre visible abajo.
   ===================================================================== */
window.UI = (() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const barajar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* Pinta una vista en el escenario principal */
  function vista(html, clase = '', tema = 'cuaderno') {
    Voz.parar();
    if (window.Medios && Medios.Audio) Medios.Audio.parar();
    document.documentElement.dataset.tema = tema;
    const m = $('#escena');
    m.className = clase;
    m.innerHTML = html;
    const c = $('.cab', m);
    if (c && !c.classList.contains('sin-logo') && !$('.logo', c)) c.insertAdjacentHTML('afterbegin', Marca.logo(tema, 'cab-logo'));
    return m;
  }

  /* Cabecera común: etiqueta pequeña + título + un único botón a la derecha */
  function cab({ etiqueta = '', titulo, color, boton = 'Volver', claseBoton = 'salir' }) {
    return `<header class="cab"${color ? ` style="--bloque:${color}"` : ''}>
      <div class="cab-txt">${etiqueta ? `<p class="etiqueta">${esc(etiqueta)}</p>` : ''}<h1>${esc(titulo)}</h1></div>
      ${boton ? `<button class="boton suave ${claseBoton}" type="button">${esc(boton)}</button>` : ''}
    </header>`;
  }

  /* Línea de consigna: texto + Escuchar (+ botón extra). Devuelve un control
     para cambiar el texto; tipo 'aviso' la pinta en tono cálido. */
  function consigna(m, texto, extra) {
    const c = $('.consigna', m);
    c.innerHTML = '<p class="c-texto" aria-live="polite"></p><div class="c-botones"></div>';
    const p = $('.c-texto', c), bs = $('.c-botones', c);
    bs.appendChild(Voz.boton(() => p.textContent));
    if (extra) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'boton suave c-extra'; b.textContent = extra.t;
      b.onclick = extra.fn; bs.appendChild(b);
    }
    const ctl = {
      poner(t, tipo) {
        c.classList.toggle('aviso-c', tipo === 'aviso');
        c.classList.toggle('bien-c', tipo === 'bien');
        p.innerHTML = '';
        if (tipo === 'aviso') { const s = document.createElement('strong'); s.textContent = 'Todavía no. '; p.appendChild(s); }
        p.appendChild(document.createTextNode(t));
        c.classList.remove('latido'); void c.offsetWidth; c.classList.add('latido');
        requestAnimationFrame(() => encajar(m));
      }
    };
    ctl.poner(texto);
    return ctl;
  }

  /* Encaja el texto de las fichas para que todo quepa sin desplazarse:
     prueba de mayor a menor tamaño hasta que ninguna ficha ni la zona se desborden. */
  function encajar(m = $('#escena')) {
    const z = $('.zona.encaja', m);
    if (!z) return;
    const fichas = z.querySelectorAll('.carta:not(.usada), .expediente li');
    const desborda = () => z.scrollHeight > z.clientHeight + 1 || [...fichas].some(f => f.scrollHeight > f.clientHeight + 1);
    let fs = +z.dataset.max || Math.min(24, parseFloat(getComputedStyle(document.body).fontSize));
    z.style.setProperty('--fs-carta', fs + 'px');
    while (fs > 13 && desborda()) { fs -= 1; z.style.setProperty('--fs-carta', fs + 'px'); }
  }
  let tmEncajar = null;
  window.addEventListener('resize', () => { clearTimeout(tmEncajar); tmEncajar = setTimeout(() => encajar(), 120); });

  /* Texto con botón de altavoz al lado */
  function conVoz(el, texto) { el.appendChild(Voz.boton(texto || el.textContent)); return el; }

  /* Ventana: siempre cabe en pantalla y sus botones están siempre abajo, a la vista */
  function ventana(html, acciones, clase = '') {
    const capa = document.createElement('div');
    capa.className = 'capa';
    capa.innerHTML = `<div class="ventana ${clase}" role="dialog" aria-modal="true">
      <div class="v-cuerpo">${html}</div><div class="v-acciones"></div></div>`;
    const cont = $('.v-acciones', capa);
    acciones.forEach(a => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'boton ' + (a.clase || '');
      b.textContent = a.t;
      b.onclick = () => { Voz.parar(); capa.remove(); a.fn && a.fn(); };
      cont.appendChild(b);
    });
    document.body.appendChild(capa);
    return capa;
  }

  /* Refuerzo positivo al terminar una ronda */
  function refuerzo({ titulo, texto, dato, sello, acciones, consultar }) {
    const capa = ventana(`
      <div class="v-cab">${sello ? '<div class="sello" aria-hidden="true">Archivado</div>' : ''}<h2>${esc(titulo)}</h2></div>
      ${texto ? `<p class="ref-texto">${esc(texto)}</p>` : ''}
      ${dato ? `<p class="dato"><span class="dato-t">Sabía que…</span> ${esc(dato)}</p>` : ''}
      <div class="v-voz"></div>`, acciones, 'refuerzo');
    const vz = $('.v-voz', capa);
    vz.appendChild(Voz.boton([texto, dato].filter(Boolean).join('. ')));
    if (consultar && window.IA) vz.appendChild(IA.boton(consultar, consultar.etiqueta || 'Consultar duda'));
  }

  /* Diálogo de sí / no */
  function preguntar(texto, si, no = 'Cancelar') {
    return new Promise(res => ventana(`<p class="ref-texto">${esc(texto)}</p>`,
      [{ t: no, clase: 'suave', fn: () => res(false) }, { t: si, fn: () => res(true) }]));
  }

  function aviso(texto) {
    const t = document.createElement('div');
    t.className = 'aviso'; t.textContent = texto;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

  /* Mantener la pantalla encendida durante una ronda */
  let wake = null;
  async function pantallaEncendida(si) {
    try {
      if (si && 'wakeLock' in navigator && !wake) wake = await navigator.wakeLock.request('screen');
      if (!si && wake) { await wake.release(); wake = null; }
    } catch (e) { wake = null; }
  }

  const fechaLarga = d => d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  const ordinal = n => n + '.º';

  return { $, esc, barajar, vista, cab, consigna, encajar, conVoz, ventana, refuerzo, preguntar, aviso, pantallaEncendida, fechaLarga, ordinal };
})();
