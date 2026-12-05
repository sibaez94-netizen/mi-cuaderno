/* =====================================================================
   APP · lanzador
   ===================================================================== */
window.App = (() => {
  const { $, esc } = UI;

  function saludo() {
    const h = new Date().getHours();
    return h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches';
  }

  async function inicio() {
    UI.pantallaEncendida(false);
    Tracker.fijarSesion(null);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const hecha = (await DB.get('ultima_sesion')) === new Date().toISOString().slice(0, 10);
    const nombre = await DB.get('nombre', '');
    const fecha = UI.fechaLarga(new Date());
    const evs = await DB.eventos();
    const mesActual = new Date().toISOString().slice(0, 7);
    const diasMes = new Set(evs.filter(e => e.fecha && e.fecha.startsWith(mesActual)).map(e => e.fecha.slice(0, 10))).size;

    const apps = [
      { k: 'paso',      clase: 'oficio',      desc: 'Notaría, caza y casa',     meta: PROTOCOLOS.length + ' temas' },
      { k: 'aero',      clase: 'aero-btn',    desc: 'Aeronáutica 1975 → hoy',   meta: LECCIONES_AERO.length + ' lecciones' },
      { k: 'chispa',    clase: 'gim-btn',     desc: 'Retos cortos mentales',    meta: '6 juegos' },
      { k: 'cesta',     clase: 'lista-btn',   desc: 'Fruta del domingo',        meta: FRUTAS.length + ' frutas' },
      { k: 'plantas',   clase: 'plantas-btn', desc: 'Flora, lupa y jardín',     meta: PLANTAS.length + ' plantas' },
      { k: 'aves',      clase: 'aves-btn',    desc: 'Cantos reales y paseos',   meta: AVES.length + ' aves' },
      { k: 'perros',    clase: 'perros-btn',  desc: 'Razas y nuestros perros',  meta: PERROS.length + ' razas' },
      { k: 'refranero', clase: 'refran-btn',  desc: 'Refranes e intrusa',       meta: REFRANERO.length + ' refranes' },
      { k: 'epoca',     clase: 'epoca-btn',   desc: 'Sonidos y álbum familiar', meta: SONIDOS_EPOCA.length + ' recuerdos' }
    ];
    const flecha = '<svg class="ico-flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const m = UI.vista(`
      <header class="cab inicio-cab sin-logo">
        ${Marca.logo('cuaderno', 'logo-grande')}
        <div class="cab-txt"><h1 class="titulo-app" id="titulo-app">Mi cuaderno</h1>
        <p class="fecha">${esc(saludo())}${nombre ? ', ' + esc(nombre) : ''}. Hoy es ${esc(fecha)}.</p></div>
        ${diasMes ? `<span class="insignia-dias">${diasMes} ${diasMes === 1 ? 'día este mes' : 'días este mes'}</span>` : ''}
      </header>
      <div class="zona inicio">
        <button class="rato ${hecha ? 'rato-hecha' : ''}" type="button">
          <span class="rato-badge">${hecha ? 'Completado hoy' : 'Sesión diaria · 10 min'}</span>
          <span class="rato-ilu">${Marca.ESCENA.rato}</span>
          <span class="rato-txt">
            <span class="rato-t">Mi rato de hoy</span>
            <span class="rato-s">${hecha ? 'Hoy ya lo ha hecho. Si le apetece, puede hacer otro.' : 'Calentamiento suave y cuatro retos variados.'}</span>
            <span class="rato-btn">${hecha ? 'Otro rato' : 'Empezar'} ${flecha}</span>
          </span>
        </button>
        <div class="apps-grid">
          ${apps.map((a, idx) => `<button class="app-card marca-${a.k} ${a.clase}" style="--i:${idx}" type="button">${Marca.logo(a.k, 'app-logo')}
            <span class="app-txt"><span class="app-cab-fila"><span class="app-nombre">${Marca.MARCAS[a.k].nombre}</span><span class="app-meta">${esc(a.meta)}</span></span><span class="app-desc">${a.desc}</span></span></button>`).join('')}
        </div>
      </div>`, 'portada');

    $('.rato', m).onclick = () => Sesion.empezar();
    $('.oficio', m).onclick = () => Oficio.menu();
    $('.aero-btn', m).onclick = () => Aero.portada();
    $('.lista-btn', m).onclick = () => Lista.portada();
    $('.gim-btn', m).onclick = () => Gimnasio.portada();
    $('.plantas-btn', m).onclick = () => Plantas.portada();
    $('.aves-btn', m).onclick = () => Aves.portada();
    $('.perros-btn', m).onclick = () => Perros.portada();
    $('.refran-btn', m).onclick = () => Refranero.portada();
    $('.epoca-btn', m).onclick = () => Epoca.portada();
    Panel.vigilarTitulo($('#titulo-app', m));
  }

  /* El botón «atrás» de Android vuelve al inicio en lugar de cerrar la app */
  function salirDeInicio() { if (!location.hash) history.pushState(null, '', '#tarea'); }
  window.addEventListener('popstate', async () => { await Tracker.abandonarActiva(); document.querySelectorAll('.capa').forEach(c => c.remove()); inicio(); });

  /* Service Worker (solo funciona servido por HTTPS, p. ej. GitHub Pages) */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  DB.listo.then(inicio);
  return { inicio, salirDeInicio };
})();
