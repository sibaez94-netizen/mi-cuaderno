/* =====================================================================
   IA · consulta opcional a Gemini con clave API del cuidador
   - La clave se guarda solo en local (IndexedDB kv["gemini_key"]) y nunca
     se incluye en las copias JSON exportadas.
   - Si no hay wifi o no hay clave configurada, informa con serenidad y
     todo el resto de «Mi cuaderno» sigue funcionando 100 % sin conexión.
   - Incluye preguntas rápidas de un toque, entrada de texto, dictado por
     voz (es-ES) y lectura en voz alta de la respuesta.
   ===================================================================== */
window.IA = (() => {
  const { $, esc } = UI;
  const MODELO_DEF = 'gemini-2.5-flash';
  const ICONO_IA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.1 6.3L20 10.5l-5.9 2.2L12 19l-2.1-6.3L4 10.5l5.9-2.2z" fill="currentColor"/><circle cx="19" cy="5" r="1.6" fill="currentColor"/></svg>';

  const SISTEMA = [
    'Eres un asistente culto, cercano y paciente dentro de la aplicación «Mi cuaderno».',
    'Hablas con un hombre mayor español con deterioro cognitivo muy leve pero con un gran nivel intelectual previo (estudió Ingeniería Aeronáutica en 1975 y trabajó toda su vida en una notaría; le apasionan los pájaros, las plantas, los perros, la poda, la caza de perdiz y el mantenimiento de la casa).',
    'Responde siempre en español de España, tratándole de «usted» con naturalidad y respeto, jamás en tono infantil.',
    'Da respuestas claras, verificables y amenas de 1 a 3 párrafos cortos (máximo unas 140 palabras salvo que pida profundizar mucho).',
    'Escribe en texto limpio sin asteriscos, sin almohadillas ni formato Markdown, para que se lea muy bien en pantalla y suene natural al leerlo en voz alta.'
  ].join(' ');

  async function clave() {
    return (await DB.get('gemini_key', '') || '').trim();
  }

  async function modelo() {
    return (await DB.get('gemini_modelo', MODELO_DEF) || MODELO_DEF).trim();
  }

  function limpiarTexto(s) {
    return String(s || '')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/^#+\s*/gm, '')
      .replace(/^[-*]\s+/gm, '• ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  async function consultar(pregunta, contexto = '') {
    const key = await clave();
    if (!key) throw new Error('SIN_CLAVE');
    if (!navigator.onLine) throw new Error('SIN_RED');
    const mod = await modelo();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mod)}:generateContent?key=${encodeURIComponent(key)}`;
    const cuerpo = {
      system_instruction: { parts: [{ text: SISTEMA }] },
      contents: [{
        role: 'user',
        parts: [{ text: (contexto ? `Contexto actual en la aplicación:\n${contexto}\n\n` : '') + `Pregunta del usuario:\n${pregunta}` }]
      }],
      generationConfig: { temperature: 0.4, maxOutputTokens: 450 }
    };
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo)
    });
    if (!resp.ok) {
      let msg = `Error ${resp.status}`;
      try { const j = await resp.json(); if (j.error && j.error.message) msg = j.error.message; } catch (e) {}
      throw new Error(msg);
    }
    const data = await resp.json();
    const partes = data.candidates?.[0]?.content?.parts || [];
    const texto = limpiarTexto(partes.map(p => p.text || '').join('\n'));
    if (!texto) throw new Error('No llegó texto en la respuesta.');
    return texto;
  }

  /* Crea un botón compacto y coherente para colocar en fichas, lecciones o ventanas de refuerzo */
  function boton(cfg, etiqueta = 'Consultar duda') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'boton suave ia-btn';
    b.innerHTML = `${ICONO_IA}<span>${esc(etiqueta)}</span>`;
    b.onclick = () => abrir(cfg);
    return b;
  }

  /* Abre la ventana de consulta sobre el elemento actual */
  async function abrir({ tema = '', titulo = '', contexto = '', sugerencias = [] } = {}) {
    const tieneClave = !!(await clave());
    const sugs = sugerencias.length ? sugerencias : [
      'Amplíeme un poco más esta información',
      'Cuénteme una curiosidad interesante sobre esto',
      'Explíquemelo con un ejemplo práctico'
    ];
    const soportaDictado = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

    const capa = UI.ventana(`
      <div class="v-cab">
        <div>
          <p class="etiqueta">${esc(tema ? tema + ' · Consulta ampliada' : 'Consulta ampliada')}</p>
          <h2>${esc(titulo || 'Preguntar una duda')}</h2>
        </div>
      </div>
      ${!tieneClave ? '<p class="alerta">Para usar las consultas hace falta introducir una clave API de Gemini en el Panel del cuidador (Copias y ajustes). El resto de la aplicación funciona siempre sin conexión.</p>' : ''}
      <div class="ia-sugs">
        ${sugs.map(s => `<button class="boton suave chip-sm ia-sug" type="button" data-q="${esc(s)}">${esc(s)}</button>`).join('')}
      </div>
      <div class="ia-form">
        <input type="text" class="ia-inp" placeholder="Escriba su pregunta aquí…" aria-label="Escriba su pregunta">
        ${soportaDictado ? '<button class="boton suave ia-mic" type="button">Dictar</button>' : ''}
        <button class="boton ia-enviar" type="button">Preguntar</button>
      </div>
      <div class="ia-resp" aria-live="polite">
        <p class="nota">Toque cualquiera de las sugerencias de arriba o escriba su propia pregunta.</p>
      </div>
      <div class="ia-voz"></div>`,
      [{ t: 'Cerrar', clase: 'suave' }], 'ia-ventana');

    const inp = $('.ia-inp', capa);
    const box = $('.ia-resp', capa);
    const vozBox = $('.ia-voz', capa);
    const btnEnv = $('.ia-enviar', capa);

    async function lanzar(q) {
      const preg = (q || inp.value || '').trim();
      if (!preg) { UI.aviso('Escriba o elija una pregunta.'); return; }
      inp.value = preg;
      btnEnv.disabled = true;
      vozBox.innerHTML = '';
      box.innerHTML = '<p class="ia-cargando">Consultando… un momento, por favor.</p>';
      try {
        const res = await consultar(preg, contexto);
        box.innerHTML = res.split(/\n+/).map(p => `<p>${esc(p)}</p>`).join('');
        vozBox.innerHTML = '';
        vozBox.appendChild(Voz.boton(res));
      } catch (e) {
        let aviso = 'No se pudo completar la consulta en este momento.';
        if (e.message === 'SIN_CLAVE') aviso = 'Aún no hay clave API de Gemini configurada. Puede añadirla en el Panel del cuidador › Copias y ajustes.';
        else if (e.message === 'SIN_RED') aviso = 'Ahora mismo no hay conexión wifi. Las consultas ampliadas necesitan internet, pero toda la aplicación sigue funcionando sin conexión.';
        else if (e.message) aviso = 'No se pudo obtener respuesta: ' + e.message;
        box.innerHTML = `<p class="alerta">${esc(aviso)}</p>`;
      } finally {
        btnEnv.disabled = false;
      }
    }

    capa.querySelectorAll('.ia-sug').forEach(b => b.onclick = () => lanzar(b.dataset.q));
    btnEnv.onclick = () => lanzar();
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') lanzar(); });

    const btnMic = $('.ia-mic', capa);
    if (btnMic) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      let rec = null;
      btnMic.onclick = () => {
        if (rec) { try { rec.stop(); } catch (e) {} rec = null; btnMic.textContent = 'Dictar'; return; }
        try {
          rec = new SR();
          rec.lang = 'es-ES'; rec.interimResults = false; rec.maxAlternatives = 1;
          btnMic.textContent = 'Escuchando…';
          rec.onresult = ev => {
            const txt = ev.results?.[0]?.[0]?.transcript || '';
            if (txt) { inp.value = txt; lanzar(txt); }
          };
          rec.onerror = () => UI.aviso('No se pudo oír el dictado.');
          rec.onend = () => { rec = null; btnMic.textContent = 'Dictar'; };
          rec.start();
        } catch (e) { UI.aviso('Dictado no disponible en este navegador.'); }
      };
    }
  }

  return { clave, modelo, consultar, boton, abrir, MODELO_DEF };
})();
