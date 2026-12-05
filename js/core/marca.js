/* =====================================================================
   MARCA · logotipos, ilustraciones e iconos (todo SVG propio, sin conexión)
   Marcas:
     cuaderno  «Mi cuaderno»   paraguas: cuaderno con pestañas de colores
     paso      «Paso a Paso»   oficio, campo y casa: hoja numerada con lacre
     cesta     «La Cesta»      del domingo: cesta de mimbre con fruta
     chispa    «Chispa»        gimnasio de la mente: destello
   ===================================================================== */
window.Marca = (() => {
  const MARCAS = {
    cuaderno:  { nombre: 'Mi cuaderno',         lema: 'Un rato cada día' },
    paso:      { nombre: 'Paso a Paso',         lema: 'Oficio, campo y casa' },
    cesta:     { nombre: 'La Cesta',            lema: 'La fruta del domingo' },
    chispa:    { nombre: 'Chispa',              lema: 'Gimnasio de la mente' },
    plantas:   { nombre: 'Cuaderno de Plantas', lema: 'Flora del Mediterráneo y el jardín' },
    aves:      { nombre: 'Cantos de Aves',      lema: 'Pájaros del campo y la costa' },
    refranero: { nombre: 'Refranero',           lema: 'Sabiduría y palabras de la tierra' },
    epoca:     { nombre: 'Sonidos de Época',    lema: 'Recuerdos y álbum familiar' },
    aero:      { nombre: 'Aula Aero',           lema: 'Aeronáutica: de 1975 a hoy' },
    perros:    { nombre: 'Razas de Perros',     lema: 'Razas, carácter y nuestros perros' }
  };

  /* ---------------- LOGOTIPOS ---------------- */
  const LOGOS = {
    cuaderno: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="10" y="6" width="40" height="52" rx="5" fill="#23303d"/>
      <rect x="49" y="12" width="9" height="10" rx="2.5" fill="#8a1c2b"/>
      <rect x="49" y="25" width="9" height="10" rx="2.5" fill="#1e6a43"/>
      <rect x="49" y="38" width="9" height="10" rx="2.5" fill="#0c5560"/>
      <rect x="10" y="6" width="8" height="52" rx="4" fill="#17212b"/>
      <rect x="40" y="6" width="3.5" height="52" fill="#f0a92e"/>
      <rect x="22" y="18" width="14" height="3" rx="1.5" fill="#f4f3ef" opacity=".85"/>
      <rect x="22" y="24" width="10" height="3" rx="1.5" fill="#f4f3ef" opacity=".55"/></svg>`,
    paso: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 6h30l10 10v42H12z" fill="#fbf8f1" stroke="#8a1c2b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M42 6v10h10" fill="#ead9bd" stroke="#8a1c2b" stroke-width="3" stroke-linejoin="round"/>
      <g font-family="Fraunces,Georgia,serif" font-weight="700" font-size="9" fill="#8a1c2b"><text x="17" y="27">1</text><text x="17" y="38">2</text><text x="17" y="49">3</text></g>
      <g stroke="#7a6a55" stroke-width="2.4" stroke-linecap="round"><path d="M25 24h18M25 35h14M25 46h8"/></g>
      <circle cx="46" cy="48" r="10" fill="#b3202f"/><circle cx="46" cy="48" r="6.5" fill="none" stroke="#e7a0a6" stroke-width="1.6"/>
      <path d="M43 48l2.2 2.4L49.5 45" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    cesta: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 30c0-12 28-12 28 0" fill="none" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="26" cy="29" r="9" fill="#f07c1c"/><circle cx="23.5" cy="26.5" r="2.6" fill="#fff" opacity=".35"/>
      <circle cx="39" cy="28" r="8" fill="#c8322b"/><circle cx="36.5" cy="25.5" r="2.3" fill="#fff" opacity=".35"/>
      <path d="M33 20c3-5 9-6 12-4-3 4-8 5-12 4z" fill="#3f8a3a"/>
      <path d="M8 33h48l-6 23a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3z" fill="#b97a3c"/>
      <g stroke="#8a5a2b" stroke-width="2.2"><path d="M11 40h42M13 47h38M15 54h34"/></g>
      <g stroke="#d9a466" stroke-width="2" opacity=".8"><path d="M20 34l3 24M30 34l1 24M40 34l-1 24M50 34l-4 22"/></g>
      <rect x="6" y="31" width="52" height="5" rx="2.5" fill="#8a5a2b"/></svg>`,
    chispa: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#0c5560"/>
      <path d="M32 9c2.4 13 9 19.6 22 23-13 2.4-19.6 9-22 22-2.4-13-9-19.6-22-22 13-3.4 19.6-10 22-23z" fill="#f0a92e"/>
      <path d="M32 20c1.2 6.5 4.5 9.8 11 12-6.5 1.2-9.8 4.5-11 11-1.2-6.5-4.5-9.8-11-11 6.5-2.2 9.8-5.5 11-12z" fill="#ffe7a8"/>
      <circle cx="50" cy="15" r="3" fill="#ffe7a8"/><circle cx="15" cy="49" r="2.2" fill="#ffe7a8"/></svg>`,
    panel: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="10" fill="#3b4a5a"/>
      <path d="M16 44l10-12 9 7 13-17" fill="none" stroke="#bcd3ea" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="48" cy="22" r="4" fill="#fff"/></svg>`,
    plantas: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="6" width="48" height="52" rx="10" fill="#f3f3ea" stroke="#3f6230" stroke-width="3"/>
      <path d="M22 50c6-16 14-26 24-34" fill="none" stroke="#3f6230" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="26" cy="34" rx="10" ry="5.5" fill="#52823d" transform="rotate(-35 26 34)"/>
      <ellipse cx="40" cy="32" rx="10" ry="5.5" fill="#3f6230" transform="rotate(20 40 32)"/>
      <ellipse cx="32" cy="22" rx="8.5" ry="4.5" fill="#6a9a4e" transform="rotate(-48 32 22)"/>
      <circle cx="45" cy="18" r="5" fill="#c26a2e"/></svg>`,
    aves: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#24577a"/>
      <path d="M14 40c6-10 16-14 26-10l8-6-2 10c-4 10-14 14-24 12l-10 4z" fill="#eef3f7"/>
      <path d="M46 27l8 2-7 4z" fill="#d4892a"/>
      <circle cx="42" cy="28" r="2" fill="#182c3a"/>
      <path d="M48 16c4 4 4 10 0 14M53 12c6 6 6 16 0 22" fill="none" stroke="#f0b65a" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    refranero: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="10" fill="#8a4b1f"/>
      <path d="M16 44V20c6-3 12-3 16 1 4-4 10-4 16-1v24c-6-3-12-3-16 1-4-4-10-4-16-1z" fill="#fbf5e8"/>
      <path d="M32 21v24" stroke="#c8942a" stroke-width="2.4"/>
      <g stroke="#b8986c" stroke-width="2" stroke-linecap="round"><path d="M20 27h8M20 33h8M36 27h8M36 33h8"/></g></svg>`,
    epoca: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="6" y="14" width="52" height="38" rx="9" fill="#5d3a5c"/>
      <rect x="13" y="21" width="26" height="24" rx="4" fill="#ecd6a4"/>
      <g stroke="#5d3a5c" stroke-width="2.2"><path d="M16 27h20M16 33h20M16 39h20"/></g>
      <circle cx="48" cy="28" r="5" fill="#c58c38"/><circle cx="48" cy="40" r="4" fill="#ecd6a4"/>
      <path d="M22 14l14-8" stroke="#c58c38" stroke-width="3" stroke-linecap="round"/></svg>`,
    aero: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#1a3d6e"/>
      <path d="M10 44c14-10 30-16 44-20" fill="none" stroke="#6ec6eb" stroke-width="2.4" stroke-dasharray="4 4" opacity=".75"/>
      <path d="M15 39l19-6 13-15 5 2-7 15 11 5-4 4-12-2-10 10-4-2 4-10-12-1z" fill="#ffffff"/>
      <circle cx="48" cy="18" r="3" fill="#6ec6eb"/></svg>`,
    perros: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="14" fill="#f6f2ea" stroke="#7c5326" stroke-width="3"/>
      <ellipse cx="20" cy="35" rx="6" ry="12" fill="#5e3c18" transform="rotate(14 20 35)"/>
      <ellipse cx="44" cy="35" rx="6" ry="12" fill="#5e3c18" transform="rotate(-14 44 35)"/>
      <circle cx="32" cy="34" r="14" fill="#9c6a34"/>
      <ellipse cx="32" cy="40" rx="8" ry="6" fill="#f3e5cf"/>
      <circle cx="32" cy="38" r="3" fill="#2b1e12"/>
      <circle cx="27" cy="31" r="2" fill="#2b1e12"/><circle cx="37" cy="31" r="2" fill="#2b1e12"/></svg>`
  };
  const logo = (k, clase = '') => `<span class="logo ${clase}">${LOGOS[k] || ''}</span>`;

  /* ---------------- ILUSTRACIONES DE BLOQUES (Paso a Paso) ---------------- */
  const BLOQUE = {
    notaria: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="18" y="10" width="62" height="74" rx="4" fill="#fbf8f1" stroke="#c9b99c" stroke-width="2"/>
      <g stroke="#b5a68b" stroke-width="3" stroke-linecap="round"><path d="M28 26h40M28 36h42M28 46h34M28 56h38"/></g>
      <path d="M30 70c6-6 10 4 16-2s8 2 12-2" fill="none" stroke="#23303d" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="80" cy="66" r="15" fill="#b3202f"/><circle cx="80" cy="66" r="10" fill="none" stroke="#e7a0a6" stroke-width="2"/>
      <path d="M96 14l12 12-34 34-14 3 3-14z" fill="#23303d"/><path d="M96 14l12 12-5 5-12-12z" fill="#b07d2a"/>
      <path d="M63 63l3-14 11 11z" fill="#c9b99c"/></svg>`,
    caza: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M8 80c20-8 40-6 58-2s34 2 46-4v12H8z" fill="#c9b27a"/>
      <g stroke="#8c7a46" stroke-width="2" stroke-linecap="round"><path d="M20 78l-3-10M26 77l1-11M88 76l-2-9M95 75l3-8"/></g>
      <ellipse cx="58" cy="52" rx="27" ry="19" fill="#9c8a74"/>
      <path d="M34 54c8 10 30 14 46 4-8 12-34 14-46-4z" fill="#c9b8a1"/>
      <g fill="none" stroke="#4a3b2c" stroke-width="2.4" stroke-linecap="round"><path d="M50 44l4 8M58 42l4 9M66 42l3 8"/></g>
      <path d="M31 48c-8-2-14 2-16 8 6-2 12-2 18 0z" fill="#7a6a56"/>
      <circle cx="80" cy="32" r="11" fill="#9c8a74"/>
      <path d="M80 40c-2 5 0 10 6 12" fill="none" stroke="#fff" stroke-width="3"/>
      <circle cx="83" cy="30" r="3.6" fill="#d62c2c"/><circle cx="83.5" cy="30" r="1.6" fill="#1b1a18"/>
      <path d="M90 32l8 2-8 3z" fill="#d62c2c"/>
      <path d="M52 70l-2 10M64 70l2 10" stroke="#d62c2c" stroke-width="3" stroke-linecap="round"/></svg>`,
    poda: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M20 82h80" stroke="#7a5a3a" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 82V44" stroke="#5b8a3a" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 58c-16-2-24-12-24-24 14 0 22 8 24 24z" fill="#5b9a40"/>
      <path d="M60 50c14-4 22-14 22-26-14 2-20 10-22 26z" fill="#79b552"/>
      <g transform="rotate(-30 92 52)"><path d="M84 30l10 22 8-20" fill="none" stroke="#9aa3ab" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M94 52l-8 26M94 52l10 24" stroke="#c0392b" stroke-width="7" stroke-linecap="round"/><circle cx="94" cy="52" r="3.4" fill="#4a4f55"/></g></svg>`,
    casa: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M14 44L44 18l30 26" fill="#8a3b2b"/><path d="M10 46L44 16l34 30" fill="none" stroke="#6e2c20" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="20" y="44" width="48" height="36" fill="#f2e6cf"/>
      <rect x="38" y="58" width="12" height="22" rx="1.5" fill="#6e4a2f"/>
      <rect x="26" y="52" width="9" height="9" fill="#9fc6dd"/><rect x="54" y="52" width="9" height="9" fill="#9fc6dd"/>
      <rect x="66" y="66" width="46" height="16" rx="8" fill="#3d8fc2"/>
      <path d="M72 74c4-3 6 3 10 0s6 3 10 0 6 3 10 0" fill="none" stroke="#d8eef9" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    archivo: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="16" y="24" width="88" height="58" rx="5" fill="#6e4a2f"/>
      <rect x="22" y="12" width="76" height="40" rx="3" fill="#fbf8f1" stroke="#c9b99c" stroke-width="2" transform="rotate(-4 60 32)"/>
      <rect x="26" y="18" width="70" height="38" rx="3" fill="#f4ecdc" stroke="#c9b99c" stroke-width="2"/>
      <path d="M12 40h96l-6 42H18z" fill="#8a5a3a"/>
      <rect x="48" y="52" width="24" height="7" rx="3.5" fill="#d6b98c"/>
      <circle cx="90" cy="30" r="10" fill="#b07d2a"/><circle cx="90" cy="30" r="6.5" fill="none" stroke="#f3e2b8" stroke-width="1.8"/></svg>`
  };

  /* ---------------- ILUSTRACIONES DE APARTADOS ---------------- */
  const ESCENA = {
    rato: `<svg viewBox="0 0 220 170" aria-hidden="true">
      <circle cx="176" cy="40" r="22" fill="#f0a92e"/><g stroke="#f0a92e" stroke-width="4" stroke-linecap="round">
      <path d="M176 6v8M176 66v8M142 40h8M202 40h8M152 16l6 6M194 58l6 6M200 16l-6 6M158 58l-6 6"/></g>
      <rect x="24" y="44" width="120" height="112" rx="10" fill="#23303d"/>
      <rect x="24" y="44" width="18" height="112" rx="9" fill="#17212b"/>
      <rect x="142" y="56" width="18" height="20" rx="5" fill="#8a1c2b"/>
      <rect x="142" y="82" width="18" height="20" rx="5" fill="#1e6a43"/>
      <rect x="142" y="108" width="18" height="20" rx="5" fill="#0c5560"/>
      <rect x="120" y="44" width="7" height="112" fill="#f0a92e"/>
      <rect x="56" y="70" width="46" height="7" rx="3.5" fill="#f4f3ef"/>
      <rect x="56" y="84" width="32" height="7" rx="3.5" fill="#f4f3ef" opacity=".55"/>
      <path d="M60 128l8 8 18-20" fill="none" stroke="#f0a92e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    lista: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="30" y="8" width="60" height="78" rx="4" fill="#fffdf6" stroke="#cfd8c8" stroke-width="2"/>
      <rect x="44" y="4" width="32" height="10" rx="4" fill="#1e6a43"/>
      <g stroke-width="3" stroke-linecap="round"><path d="M40 30l4 4 7-8" stroke="#1e6a43" fill="none"/><path d="M56 31h24" stroke="#9aa892"/>
      <path d="M40 48l4 4 7-8" stroke="#1e6a43" fill="none"/><path d="M56 49h20" stroke="#9aa892"/>
      <rect x="40" y="62" width="10" height="10" rx="2" fill="none" stroke="#9aa892"/><path d="M56 67h22" stroke="#9aa892"/></g>
      <circle cx="96" cy="70" r="14" fill="#f07c1c"/><circle cx="92" cy="66" r="4" fill="#fff" opacity=".35"/><path d="M96 56c2-6 8-7 12-5-3 4-8 6-12 5z" fill="#3f8a3a"/></svg>`,
    cuentas: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="10" y="30" width="62" height="34" rx="5" fill="#4f73b0" transform="rotate(-8 41 47)"/>
      <rect x="16" y="36" width="50" height="22" rx="3" fill="none" stroke="#c9d7ef" stroke-width="2" transform="rotate(-8 41 47)"/>
      <text x="41" y="53" text-anchor="middle" font-family="Bree Serif,Georgia,serif" font-size="14" fill="#fff" transform="rotate(-8 41 47)">20 €</text>
      <circle cx="82" cy="58" r="20" fill="#c9c9c9"/><circle cx="82" cy="58" r="13" fill="#d4a93b"/><text x="82" y="64" text-anchor="middle" font-family="Bree Serif,serif" font-size="15" fill="#3a2c12">2€</text>
      <circle cx="98" cy="28" r="13" fill="#d4a93b"/><circle cx="98" cy="28" r="9" fill="none" stroke="#a37d22" stroke-width="1.5"/><text x="98" y="33" text-anchor="middle" font-family="Bree Serif,serif" font-size="11" fill="#3a2c12">50</text></svg>`,
    gastado: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="14" y="16" width="92" height="64" rx="6" fill="#fffdf6" stroke="#cfd8c8" stroke-width="2"/>
      <rect x="14" y="16" width="92" height="16" rx="6" fill="#1e6a43"/>
      <g fill="#e8642a"><rect x="28" y="56" width="10" height="16" rx="2"/><rect x="44" y="46" width="10" height="26" rx="2"/><rect x="60" y="52" width="10" height="20" rx="2"/><rect x="76" y="40" width="10" height="32" rx="2"/></g>
      <path d="M24 72h72" stroke="#9aa892" stroke-width="2"/></svg>`,
    planta_detalle: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M24 72C32 34 62 18 96 22c-6 36-34 54-72 50z" fill="#4f7c3c"/>
      <path d="M26 70L88 26" stroke="#e4eed6" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="76" cy="52" r="20" fill="#fff" fill-opacity=".85" stroke="#c26a2e" stroke-width="4"/>
      <path d="M90 66l14 14" stroke="#c26a2e" stroke-width="6" stroke-linecap="round"/>
      <path d="M68 56l14-10" stroke="#3f6230" stroke-width="3" stroke-linecap="round"/></svg>`,
    planta_uso: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M28 46h52v14a22 22 0 0 1-22 22H50a22 22 0 0 1-22-22z" fill="#f7f2e6" stroke="#8a6c4e" stroke-width="3"/>
      <path d="M80 50h8a8 8 0 0 1 0 16h-8" fill="none" stroke="#8a6c4e" stroke-width="3"/>
      <path d="M44 38c0-8 6-10 6-18M58 38c0-8 6-10 6-18" fill="none" stroke="#c26a2e" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="92" cy="30" rx="14" ry="7" fill="#3f6230" transform="rotate(-30 92 30)"/></svg>`,
    planta_estacion: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="38" cy="46" r="24" fill="#f7d8e0"/><circle cx="38" cy="46" r="8" fill="#e5b838"/>
      <path d="M58 46h12" stroke="#7a6a55" stroke-width="3" stroke-linecap="round"/>
      <circle cx="88" cy="48" r="20" fill="#eb7d1c"/><path d="M88 28c4-6 10-8 14-5-3 4-9 6-14 5z" fill="#3f6230"/></svg>`,
    planta_herbario: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="22" y="10" width="76" height="72" rx="6" fill="#fbf7eb" stroke="#7a5230" stroke-width="3"/>
      <rect x="22" y="10" width="12" height="72" rx="4" fill="#7a5230"/>
      <path d="M52 68c4-18 12-30 24-40" fill="none" stroke="#3f6230" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="58" cy="46" rx="10" ry="5" fill="#52823d" transform="rotate(-30 58 46)"/>
      <ellipse cx="72" cy="44" rx="10" ry="5" fill="#3f6230" transform="rotate(24 72 44)"/></svg>`,
    ave_normal: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="52" cy="54" rx="22" ry="15" fill="#24577a"/><circle cx="72" cy="38" r="10" fill="#24577a"/>
      <path d="M81 36l10 3-10 4z" fill="#d4892a"/><circle cx="75" cy="36" r="2" fill="#fff"/>
      <path d="M94 26c6 6 6 16 0 22M102 20c9 10 9 24 0 34" fill="none" stroke="#d4892a" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    ave_coro: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="38" cy="58" rx="16" ry="11" fill="#24577a"/><circle cx="52" cy="46" r="8" fill="#24577a"/><path d="M59 45l7 2-7 3z" fill="#d4892a"/>
      <ellipse cx="82" cy="42" rx="16" ry="11" fill="#d4892a"/><circle cx="68" cy="30" r="8" fill="#d4892a"/><path d="M61 29l-7 2 7 3z" fill="#24577a"/>
      <path d="M22 76h76" stroke="#8a7254" stroke-width="4" stroke-linecap="round"/></svg>`,
    ave_cuaderno: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="20" y="12" width="80" height="68" rx="6" fill="#f7fafc" stroke="#24577a" stroke-width="3"/>
      <circle cx="54" cy="46" r="14" fill="#d8e6f0"/><path d="M44 50c6-8 14-10 22-6l6-4-2 8c-4 6-12 8-18 6z" fill="#24577a"/>
      <circle cx="84" cy="28" r="9" fill="#d4892a"/></svg>`,
    refran_completar: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="14" y="16" width="92" height="58" rx="8" fill="#fbf5e8" stroke="#8a4b1f" stroke-width="3"/>
      <text x="26" y="46" font-family="Bree Serif,Georgia,serif" font-size="24" fill="#8a4b1f">«…</text>
      <path d="M58 42h36M26 58h48" stroke="#c8942a" stroke-width="4" stroke-linecap="round"/></svg>`,
    refran_intrusa: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="16" y="16" width="38" height="24" rx="6" fill="#8a4b1f"/><rect x="64" y="16" width="38" height="24" rx="6" fill="#8a4b1f"/>
      <rect x="16" y="50" width="38" height="24" rx="6" fill="#8a4b1f"/><rect x="64" y="50" width="38" height="24" rx="6" fill="#c8942a" stroke="#5a3210" stroke-width="2.5"/></svg>`,
    refran_coleccion: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="20" y="14" width="80" height="64" rx="6" fill="#8a4b1f"/>
      <path d="M30 68V24c10-4 20-4 30 2 10-6 20-6 30-2v44c-10-4-20-4-30 2-10-6-20-6-30-2z" fill="#fbf5e8"/>
      <path d="M60 26v44" stroke="#c8942a" stroke-width="3"/></svg>`,
    epoca_sonido: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="18" y="20" width="84" height="54" rx="10" fill="#5d3a5c"/>
      <rect x="28" y="30" width="40" height="34" rx="5" fill="#ecd6a4"/>
      <g stroke="#5d3a5c" stroke-width="2.6"><path d="M33 39h30M33 47h30M33 55h30"/></g>
      <circle cx="84" cy="40" r="8" fill="#c58c38"/><circle cx="84" cy="56" r="6" fill="#ecd6a4"/></svg>`,
    epoca_escena: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="18" y="14" width="84" height="62" rx="6" fill="#fffdf6" stroke="#5d3a5c" stroke-width="3"/>
      <circle cx="46" cy="38" r="10" fill="#c58c38"/><path d="M24 68l22-20 18 14 14-12 18 18z" fill="#8a6c88"/></svg>`,
    epoca_album: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="22" y="12" width="76" height="66" rx="6" fill="#7a4c2e"/>
      <rect x="34" y="22" width="52" height="36" rx="3" fill="#fbf5e8"/>
      <circle cx="52" cy="38" r="7" fill="#c58c38"/><path d="M40 54c4-8 20-8 24 0" fill="#5d3a5c"/>
      <path d="M34 66h52" stroke="#ecd6a4" stroke-width="4" stroke-linecap="round"/></svg>`,
    perro_visual: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="16" y="14" width="88" height="62" rx="10" fill="#fbf6ec" stroke="#7c5326" stroke-width="3"/>
      <ellipse cx="44" cy="48" rx="8" ry="16" fill="#5e3c18" transform="rotate(14 44 48)"/>
      <ellipse cx="76" cy="48" rx="8" ry="16" fill="#5e3c18" transform="rotate(-14 76 48)"/>
      <circle cx="60" cy="46" r="18" fill="#9c6a34"/><ellipse cx="60" cy="54" rx="10" ry="7" fill="#f5ead6"/>
      <circle cx="60" cy="51" r="3.5" fill="#2b1e12"/><circle cx="53" cy="42" r="2.5" fill="#2b1e12"/><circle cx="67" cy="42" r="2.5" fill="#2b1e12"/></svg>`,
    perro_pista: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="60" cy="54" r="16" fill="#3b6446"/>
      <circle cx="38" cy="36" r="8" fill="#3b6446"/><circle cx="53" cy="24" r="8" fill="#3b6446"/>
      <circle cx="67" cy="24" r="8" fill="#3b6446"/><circle cx="82" cy="36" r="8" fill="#3b6446"/></svg>`,
    perro_album: `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="20" y="12" width="80" height="66" rx="6" fill="#7c5326"/>
      <rect x="30" y="20" width="60" height="50" rx="4" fill="#fbf6ec"/>
      <circle cx="60" cy="45" r="12" fill="#c8892e"/><circle cx="48" cy="33" r="5" fill="#c8892e"/>
      <circle cx="60" cy="28" r="5" fill="#c8892e"/><circle cx="72" cy="33" r="5" fill="#c8892e"/></svg>`
  };

  /* ---------------- ICONOS DE JUEGOS (Chispa) ---------------- */
  const JUEGO = {
    calculo: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="8" y="8" width="64" height="64" rx="14" fill="#0c5560"/>
      <g stroke="#f0a92e" stroke-width="6" stroke-linecap="round"><path d="M22 28h14M29 21v14M46 28h14M22 54l12-12M34 54L22 42"/></g>
      <g stroke="#ffe7a8" stroke-width="6" stroke-linecap="round"><path d="M46 46h14M46 56h14"/></g></svg>`,
    colores: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="8" y="8" width="64" height="64" rx="14" fill="#0c5560"/>
      <circle cx="32" cy="32" r="13" fill="#c62828"/><circle cx="48" cy="32" r="13" fill="#1556a8" opacity=".9"/><circle cx="40" cy="47" r="13" fill="#2e9d47" opacity=".9"/></svg>`,
    numeros: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="8" y="8" width="64" height="64" rx="14" fill="#0c5560"/>
      <g font-family="Sora,sans-serif" font-weight="700" text-anchor="middle"><text x="24" y="48" font-size="22" fill="#ffe7a8">3</text><text x="40" y="52" font-size="30" fill="#f0a92e">7</text><text x="57" y="48" font-size="22" fill="#ffe7a8">1</text></g>
      <path d="M18 60h44" stroke="#ffe7a8" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/></svg>`,
    unir: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="8" y="8" width="64" height="64" rx="14" fill="#0c5560"/>
      <path d="M24 54L40 26l16 26" fill="none" stroke="#f0a92e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g font-family="Sora,sans-serif" font-weight="700" font-size="11" text-anchor="middle" fill="#0c5560">
      <circle cx="24" cy="54" r="9" fill="#ffe7a8"/><text x="24" y="58">1</text><circle cx="40" cy="26" r="9" fill="#ffe7a8"/><text x="40" y="30">2</text><circle cx="56" cy="52" r="9" fill="#ffe7a8"/><text x="56" y="56">3</text></g></svg>`,
    palabras: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="8" y="8" width="64" height="64" rx="14" fill="#0c5560"/>
      <text x="22" y="44" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="26" fill="#f0a92e">Aa</text>
      <g stroke="#ffe7a8" stroke-width="4" stroke-linecap="round"><path d="M22 54h36M22 62h24"/></g></svg>`,
    reloj: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect x="8" y="8" width="64" height="64" rx="14" fill="#0c5560"/>
      <circle cx="40" cy="40" r="22" fill="#ffe7a8"/><circle cx="40" cy="40" r="22" fill="none" stroke="#f0a92e" stroke-width="4"/>
      <path d="M40 40V26M40 40l10 6" stroke="#0c5560" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="40" r="3" fill="#0c5560"/></svg>`
  };

  /* ---------------- FRUTAS ---------------- */
  const brillo = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="#fff" opacity=".35" transform="rotate(-30 ${x} ${y})"/>`;
  const hoja = (x, y, rot = 0, c = '#4c8a32') => `<path d="M${x} ${y}c4-7 12-8 16-5-4 6-11 8-16 5z" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`;
  const sombra = `<ellipse cx="32" cy="58" rx="18" ry="3.2" fill="#000" opacity=".1"/>`;
  const redonda = (c, extra = '', r = 19, cy = 35) => `${sombra}<circle cx="32" cy="${cy}" r="${r}" fill="${c}"/>${extra}${brillo(25, cy - 7, 5)}`;
  const FRUTA = {
    naranja: f => redonda(f.color, `<g fill="#c9670f" opacity=".35"><circle cx="38" cy="40" r="1"/><circle cx="26" cy="44" r="1"/><circle cx="40" cy="30" r="1"/><circle cx="30" cy="36" r="1"/></g><circle cx="32" cy="17.5" r="2" fill="#6b8a2a"/>${hoja(33, 17, -20)}`),
    mandarina: f => `${sombra}<ellipse cx="32" cy="37" rx="20" ry="16" fill="${f.color}"/><path d="M20 30c4 2 20 2 24 0" stroke="#d27f0f" stroke-width="1.4" fill="none" opacity=".6"/><circle cx="32" cy="21.5" r="2" fill="#6b8a2a"/>${hoja(33, 21, -15)}${brillo(24, 31, 4.5)}`,
    limon: f => `${sombra}<path d="M10 36c4-12 18-18 30-14 6 2 10 2 14-2 0 6 0 8 2 12-2 12-16 20-30 16-6-2-10-2-14 2-2-6-2-10-2-14z" fill="${f.color}"/>${brillo(26, 30, 5)}`,
    manzana: f => `${sombra}<path d="M32 22c-6-6-22-4-22 12 0 14 10 24 16 24 4 0 4-2 6-2s2 2 6 2c6 0 16-10 16-24 0-16-16-18-22-12z" fill="${f.color}"/><path d="M32 22c0-5 1-8 3-10" stroke="#5a4030" stroke-width="2.6" stroke-linecap="round" fill="none"/>${hoja(34, 15, -10)}${brillo(22, 31, 5)}`,
    pera: f => `${sombra}<path d="M32 12c-5 0-7 6-7 12 0 6-11 10-11 21 0 9 8 14 18 14s18-5 18-14c0-11-11-15-11-21 0-6-2-12-7-12z" fill="${f.color}"/><path d="M32 12c0-4 1-6 3-8" stroke="#5a4030" stroke-width="2.4" stroke-linecap="round"/>${hoja(33, 7, 0)}${brillo(24, 38, 4.5)}`,
    platano: f => `${sombra}<path d="M8 22c4 22 24 34 48 26-2 6-8 10-14 11-20 2-36-14-38-34z" fill="#e2b51f"/><path d="M10 18c6 22 24 30 46 22-2 6-8 8-14 9-20 2-32-12-34-30z" fill="${f.color}"/><path d="M8 16l3-3 3 3" stroke="#5a4a20" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="56" cy="41" r="1.8" fill="#5a4a20"/>`,
    kiwi: f => `${sombra}<ellipse cx="24" cy="36" rx="15" ry="19" fill="${f.color}"/><circle cx="42" cy="38" r="15" fill="#7a6a3a"/><circle cx="42" cy="38" r="13" fill="#8cc63f"/><circle cx="42" cy="38" r="5" fill="#eef5c9"/><g fill="#1b1a18">${Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5; return `<ellipse cx="${(42 + 8 * Math.cos(a)).toFixed(1)}" cy="${(38 + 8 * Math.sin(a)).toFixed(1)}" rx=".9" ry="1.6" transform="rotate(${k * 36 + 90} ${(42 + 8 * Math.cos(a)).toFixed(1)} ${(38 + 8 * Math.sin(a)).toFixed(1)})"/>`; }).join('')}</g>`,
    uva: f => `${sombra}<path d="M32 8v8" stroke="#5a4030" stroke-width="2.6" stroke-linecap="round"/>${hoja(32, 12, -20, '#6a9a3a')}${[[22, 22], [32, 21], [42, 22], [27, 31], [37, 31], [22, 40], [32, 40], [42, 40], [27, 49], [37, 49], [32, 57]].map(([x, y]) => `<circle cx="${x}" cy="${y - 2}" r="6.2" fill="${f.color}" stroke="#4a2550" stroke-width=".8"/><circle cx="${x - 2}" cy="${y - 4}" r="1.6" fill="#fff" opacity=".35"/>`).join('')}`,
    caqui: f => redonda(f.color, `<path d="M20 18c6 4 18 4 24 0-2 6-6 6-6 6l-6-3-6 3s-4 0-6-6z" fill="#3f6a2a"/><circle cx="32" cy="18" r="2.5" fill="#5a4030"/>`, 20, 37),
    granada: f => redonda(f.color, `<path d="M26 18l-2-7 5 4 3-6 3 6 5-4-2 7z" fill="#8a1c24"/><circle cx="40" cy="44" r="1.2" fill="#fff" opacity=".4"/>`, 20, 38),
    chirimoya: f => `${sombra}<path d="M32 12c14 0 22 10 22 22S44 58 32 58 10 46 10 34s8-22 22-22z" fill="${f.color}"/><g fill="none" stroke="#5d7a34" stroke-width="1.4">${[[24, 24], [34, 22], [42, 30], [20, 34], [30, 33], [40, 41], [24, 44], [33, 48]].map(([x, y]) => `<path d="M${x - 4} ${y}q4-5 8 0"/>`).join('')}</g><path d="M32 12V6" stroke="#5a4030" stroke-width="2.4" stroke-linecap="round"/>`,
    aguacate: f => `${sombra}<path d="M22 10c-5 0-7 6-7 12-1 8-7 12-7 22 0 9 7 14 15 14s15-5 15-14c0-10-6-14-7-22 0-6-4-12-9-12z" fill="${f.color}"/><path d="M42 16c-4 0-6 5-6 10 0 6-5 10-5 18 0 8 6 12 12 12s12-4 12-12c0-8-5-12-5-18 0-5-3-10-8-10z" fill="#3e5d2a"/><path d="M42 19c-3 0-4 4-4 8 0 5-4 9-4 15 0 6 4 10 9 10s9-4 9-10c0-6-4-10-4-15 0-4-2-8-6-8z" fill="#d7e39a"/><circle cx="43" cy="43" r="6.5" fill="#8a5a2b"/>`,
    pina: f => `${sombra}<g fill="#3f8a3a"><path d="M32 22L24 4l8 10 8-10z"/><path d="M32 22l-14-12 13 8z"/><path d="M32 22l14-12-13 8z"/></g><ellipse cx="32" cy="40" rx="15" ry="19" fill="${f.color}"/><g stroke="#a87512" stroke-width="1.4" opacity=".8"><path d="M20 28l24 24M18 38l18 18M26 22l22 22M44 28L20 52M46 38L28 56M38 22L18 42"/></g>`,
    fresa: f => `${sombra}<path d="M14 24c4-6 32-6 36 0 4 8-6 30-18 34-12-4-22-26-18-34z" fill="${f.color}"/><g fill="#f7e27a">${[[22, 30], [32, 28], [42, 30], [26, 38], [38, 38], [32, 46], [26, 46], [38, 46]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1" ry="1.6"/>`).join('')}</g><path d="M18 22l6 3 3-6 5 5 5-5 3 6 6-3-6 6H24z" fill="#3f8a3a"/>`,
    nispero: f => `${sombra}<ellipse cx="24" cy="38" rx="11" ry="14" fill="${f.color}"/><ellipse cx="41" cy="36" rx="11" ry="14" fill="#f3b04a"/><circle cx="24" cy="51" r="1.8" fill="#6a4020"/><circle cx="41" cy="49" r="1.8" fill="#6a4020"/>${hoja(36, 22, -40, '#3f6a2a')}${brillo(20, 32, 3)}${brillo(37, 30, 3)}`,
    cereza: f => `${sombra}<path d="M32 8c-2 10-10 20-12 30M32 8c4 10 10 18 12 28" stroke="#5a7a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${hoja(32, 9, -10)}<circle cx="20" cy="44" r="11" fill="${f.color}"/><circle cx="44" cy="42" r="11" fill="#a31d33"/>${brillo(16, 40, 3)}${brillo(40, 38, 3)}`,
    albaricoque: f => redonda(f.color, `<path d="M32 17c-4 10-4 26 0 36" stroke="#d27a2a" stroke-width="1.6" fill="none" opacity=".7"/><circle cx="40" cy="40" r="8" fill="#e85a2a" opacity=".35"/>${hoja(33, 17, -20)}`),
    melocoton: f => redonda(f.color, `<path d="M32 16c-5 10-5 28 0 38" stroke="#c0502a" stroke-width="1.8" fill="none" opacity=".6"/><circle cx="40" cy="32" r="10" fill="#d63a2a" opacity=".35"/>${hoja(33, 16, -25)}`, 20, 36),
    paraguayo: f => `${sombra}<ellipse cx="32" cy="38" rx="24" ry="15" fill="${f.color}"/><ellipse cx="38" cy="34" rx="12" ry="7" fill="#d63a2a" opacity=".3"/><ellipse cx="32" cy="36" rx="4" ry="2.5" fill="#b8613a"/>${brillo(20, 32, 4)}`,
    ciruela: f => `${sombra}<ellipse cx="32" cy="37" rx="17" ry="20" fill="${f.color}"/><path d="M32 18c-4 10-4 28 0 38" stroke="#3a1a3c" stroke-width="1.6" fill="none" opacity=".6"/><ellipse cx="26" cy="30" rx="5" ry="8" fill="#b9a6c9" opacity=".35"/><path d="M32 17v-6" stroke="#5a4030" stroke-width="2.4" stroke-linecap="round"/>`,
    sandia: f => `${sombra}<path d="M6 26a26 26 0 0 0 52 0z" fill="${f.color}"/><path d="M10 26a22 22 0 0 0 44 0z" fill="#f4f1d0"/><path d="M13 26a19 19 0 0 0 38 0z" fill="#e63946"/><g fill="#1b1a18">${[[22, 32], [32, 38], [42, 32], [27, 40], [37, 40], [32, 30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.3" ry="2.2"/>`).join('')}</g>`,
    melon: f => `${sombra}<ellipse cx="32" cy="36" rx="24" ry="18" fill="${f.color}"/><g stroke="#6a8a3a" stroke-width="2" fill="none" opacity=".7"><path d="M14 30c10-6 26-6 36 0M12 38c12 4 28 4 40 0M18 46c8 4 20 4 28 0"/></g><path d="M56 34l4-3" stroke="#5a4030" stroke-width="2.4" stroke-linecap="round"/>${brillo(22, 28, 4)}`,
    higo: f => `${sombra}<path d="M32 10c4 0 4 6 6 10 6 8 14 12 14 22 0 10-9 16-20 16S12 52 12 42c0-10 8-14 14-22 2-4 2-10 6-10z" fill="${f.color}"/><path d="M32 10V5" stroke="#5a4030" stroke-width="2.4" stroke-linecap="round"/><g stroke="#8a6a7a" stroke-width="1.2" opacity=".6" fill="none"><path d="M24 30c-4 8-4 20 2 26M40 30c4 8 4 20-2 26"/></g>${brillo(24, 34, 4)}`
  };
  const fruta = (f, clase = 'fruta-svg') => `<svg class="${clase}" viewBox="0 0 64 64" aria-hidden="true">${(FRUTA[f.id] || (x => redonda(x.color)))(f)}</svg>`;

  /* ---------------- MONEDAS Y BILLETES ---------------- */
  function pieza(c) {
    const txt = c >= 100 ? (c / 100) + ' €' : c + ' cts';
    if (c >= 500) {
      const [col, osc] = { 500: ['#8f9e8d', '#5f6e5d'], 1000: ['#cf5f52', '#8f3328'], 2000: ['#4f78b8', '#2c4f86'], 5000: ['#e08a4a', '#a3561f'] }[c] || ['#8f9e8d', '#5f6e5d'];
      return `<svg class="pieza-svg billete" viewBox="0 0 120 64" aria-hidden="true"><rect x="2" y="2" width="116" height="60" rx="6" fill="${col}"/>
        <path d="M2 44c30-14 60 14 116-6v18a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill="${osc}" opacity=".45"/>
        <circle cx="92" cy="26" r="15" fill="#fff" opacity=".22"/><rect x="8" y="8" width="104" height="48" rx="4" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>
        <text x="44" y="40" text-anchor="middle" font-family="Bree Serif,Georgia,serif" font-size="25" fill="#fff">${txt}</text></svg>`;
    }
    const bi = c >= 100;
    const r = bi ? 30 : c >= 10 ? 21 + Math.log10(c) * 4 : 17 + c * 1.2;
    const cobre = c < 10, oro = c >= 10 && c < 100;
    const borde = cobre ? '#8e5426' : oro ? '#a37d22' : c === 200 ? '#9a9a9a' : '#a37d22';
    const fondo = cobre ? '#c47e3e' : oro ? '#ddb444' : c === 200 ? '#d6d6d6' : '#ddb444';
    const centro = c === 100 ? '#d6d6d6' : c === 200 ? '#ddb444' : fondo;
    return `<svg class="pieza-svg moneda" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="33" r="${r}" fill="#000" opacity=".12"/>
      <circle cx="32" cy="32" r="${r}" fill="${fondo}" stroke="${borde}" stroke-width="2"/>
      ${bi ? `<circle cx="32" cy="32" r="${r * 0.66}" fill="${centro}" stroke="${borde}" stroke-width="1.2"/>` : `<circle cx="32" cy="32" r="${r - 4}" fill="none" stroke="${borde}" stroke-width="1" opacity=".6"/>`}
      <text x="32" y="${bi ? 38 : 37}" text-anchor="middle" font-family="Bree Serif,Georgia,serif" font-size="${bi ? 16 : 13}" fill="#2b2216">${bi ? c / 100 + '€' : c}</text></svg>`;
  }

  return { MARCAS, logo, LOGOS, BLOQUE, ESCENA, JUEGO, fruta, pieza };
})();
