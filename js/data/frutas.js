/* =====================================================================
   LA LISTA DEL DOMINGO · catálogo de frutería
   id, nombre (plural, como se dice en el puesto), unidad: 'kg' | 'ud'
   (por pieza o bandeja), precio orientativo en €, meses de temporada
   (1 = enero) y color para el dibujo.
   Los precios se pueden cambiar desde la app: la tablet recuerda el
   último precio que él apunte para cada fruta.
   ===================================================================== */
window.FRUTAS = [
  { id: 'naranja',     nombre: 'Naranjas',      unidad: 'kg', precio: 1.60, meses: [10,11,12,1,2,3,4,5], color: '#f08a1c' },
  { id: 'mandarina',   nombre: 'Mandarinas',    unidad: 'kg', precio: 2.20, meses: [10,11,12,1,2],        color: '#f5a524' },
  { id: 'limon',       nombre: 'Limones',       unidad: 'kg', precio: 1.90, meses: 'todo',                color: '#f2d43a' },
  { id: 'manzana',     nombre: 'Manzanas',      unidad: 'kg', precio: 2.20, meses: 'todo',                color: '#c8322b' },
  { id: 'pera',        nombre: 'Peras',         unidad: 'kg', precio: 2.40, meses: 'todo',                color: '#b5c23a' },
  { id: 'platano',     nombre: 'Plátanos',      unidad: 'kg', precio: 2.10, meses: 'todo',                color: '#f3cf3b' },
  { id: 'kiwi',        nombre: 'Kiwis',         unidad: 'kg', precio: 3.50, meses: [10,11,12,1,2,3,4,5],  color: '#7a6a3a' },
  { id: 'uva',         nombre: 'Uvas',          unidad: 'kg', precio: 2.80, meses: [8,9,10,11],           color: '#6d3a74' },
  { id: 'caqui',       nombre: 'Caquis',        unidad: 'kg', precio: 2.20, meses: [10,11,12],            color: '#e8681f' },
  { id: 'granada',     nombre: 'Granadas',      unidad: 'kg', precio: 2.50, meses: [9,10,11,12],          color: '#a3242f' },
  { id: 'chirimoya',   nombre: 'Chirimoyas',    unidad: 'kg', precio: 3.90, meses: [10,11,12,1,2],        color: '#8fae5a' },
  { id: 'aguacate',    nombre: 'Aguacates',     unidad: 'kg', precio: 4.50, meses: 'todo',                color: '#3e5d2a' },
  { id: 'pina',        nombre: 'Piña',          unidad: 'ud', precio: 2.50, meses: 'todo',                color: '#d9a21b' },
  { id: 'fresa',       nombre: 'Fresas (bandeja)', unidad: 'ud', precio: 2.50, meses: [2,3,4,5,6],        color: '#d72d3c' },
  { id: 'nispero',     nombre: 'Nísperos',      unidad: 'kg', precio: 3.50, meses: [4,5,6],               color: '#f0a43a' },
  { id: 'cereza',      nombre: 'Cerezas',       unidad: 'kg', precio: 6.00, meses: [5,6,7],               color: '#8e1527' },
  { id: 'albaricoque', nombre: 'Albaricoques',  unidad: 'kg', precio: 3.20, meses: [5,6,7],               color: '#f29a3a' },
  { id: 'melocoton',   nombre: 'Melocotones',   unidad: 'kg', precio: 2.80, meses: [6,7,8,9],             color: '#f07c4a' },
  { id: 'paraguayo',   nombre: 'Paraguayos',    unidad: 'kg', precio: 3.00, meses: [6,7,8,9],             color: '#e89160' },
  { id: 'ciruela',     nombre: 'Ciruelas',      unidad: 'kg', precio: 2.90, meses: [6,7,8,9],             color: '#5b2a5e' },
  { id: 'sandia',      nombre: 'Sandía',        unidad: 'kg', precio: 1.20, meses: [6,7,8,9],             color: '#3b7a3a' },
  { id: 'melon',       nombre: 'Melón',         unidad: 'kg', precio: 1.60, meses: [6,7,8,9],             color: '#c9c76a' },
  { id: 'higo',        nombre: 'Higos',         unidad: 'kg', precio: 4.50, meses: [8,9,10],              color: '#5e3b4e' }
];

/* Monedas y billetes de euro que se pueden tocar para dar la vuelta (en céntimos) */
window.PIEZAS_EURO = [2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
