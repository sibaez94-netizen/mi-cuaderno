/* =====================================================================
   VOZ · narrador (Web Speech API, es-ES, rate 0.95)
   Cada uso se anota en la ronda activa como "voz_usada" (neutral:
   no resta autonomía).
   ===================================================================== */
window.Voz = (() => {
  let voz = null;
  const ok = 'speechSynthesis' in window;

  function elegir() {
    if (!ok) return;
    const vs = speechSynthesis.getVoices();
    voz = vs.find(v => v.lang === 'es-ES' && /google/i.test(v.name))
       || vs.find(v => v.lang === 'es-ES')
       || vs.find(v => v.lang && v.lang.startsWith('es')) || null;
  }
  if (ok) { elegir(); speechSynthesis.onvoiceschanged = elegir; }

  function decir(texto) {
    if (!ok || !texto) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'es-ES'; u.rate = 0.95;
    if (voz) u.voice = voz;
    speechSynthesis.speak(u);
    if (window.Tracker) Tracker.uso('voz_usada');
  }

  function parar() { if (ok) speechSynthesis.cancel(); }

  /* Botón de altavoz listo para insertar junto a un texto */
  function boton(texto) {
    const b = document.createElement('button');
    b.className = 'altavoz';
    b.type = 'button';
    b.setAttribute('aria-label', 'Escuchar');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg><span>Escuchar</span>';
    b.addEventListener('click', e => { e.stopPropagation(); decir(typeof texto === 'function' ? texto() : texto); });
    return b;
  }

  return { decir, parar, boton, disponible: () => ok, tieneVozEspanola: () => !!voz };
})();
