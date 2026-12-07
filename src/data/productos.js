// Productos de la tienda (/tienda). Los componentes NO leen este archivo: todo pasa por
// src/services/productos.js, así más adelante se cambia a Supabase sin tocar la web.
//
// Cada producto:
// - slug: parte final de la URL (/producto/<slug>). Único, en minúsculas, sin tildes ni espacios.
// - nombre: como se muestra en la tienda y en el pedido de WhatsApp.
// - categoria: nombre de la categoría tal cual se muestra ("Maquillaje"). Las pastillas de la tienda
//   se arman solas con las categorías de los productos con stock.
// - precio: número sin puntos ni signo (15000 se muestra "$ 15.000"). Es de referencia.
// - descripcion: texto de la página del producto.
// - imagen: foto en public/img/productos/, en .webp (ej. '/img/productos/labial-rosa.webp').
//   Con null se muestra un dibujo en su lugar.
// - variantes: opciones a elegir, mismo precio (ej. ['Rosa', 'Nude']). Vacío = sin opciones.
// - stock: con false no aparece en /tienda y su página dice "Sin stock por ahora".
// - destacado: con true va primero en la tienda, con la etiqueta "Destacado".
// - ejemplo: con true es un producto de muestra: se ve con `npm run dev`, nunca en el sitio publicado.
//   Los productos reales no llevan este campo.

// EJEMPLO: los 3 productos de abajo son de muestra (nombres, precios y fotos inventados).
// Borralos cuando estén los productos reales.
export const PRODUCTOS = [
  {
    slug: 'ejemplo-fragancia',
    nombre: 'EJEMPLO · Fragancia floral',
    categoria: 'Fragancias',
    precio: 15000,
    descripcion:
      'Producto de muestra para ver cómo queda la tienda. Acá va la descripción real: aroma, tamaño, modo de uso y lo que quieras contar.',
    imagen: '/img/productos/ejemplo-fragancia.webp',
    variantes: [],
    stock: true,
    destacado: true,
    ejemplo: true,
  },
  {
    slug: 'ejemplo-labial',
    nombre: 'EJEMPLO · Labial cremoso',
    categoria: 'Maquillaje',
    precio: 8500,
    descripcion:
      'Producto de muestra con variantes: para agregarlo al carrito hay que elegir un tono. Reemplazalo por un producto real.',
    imagen: '/img/productos/ejemplo-labial.webp',
    variantes: ['Rosa', 'Nude', 'Rojo'],
    stock: true,
    destacado: false,
    ejemplo: true,
  },
  {
    slug: 'ejemplo-mascara',
    nombre: 'EJEMPLO · Máscara de pestañas',
    categoria: 'Maquillaje',
    precio: 9900,
    descripcion: 'Producto de muestra sin variantes. Reemplazalo por un producto real.',
    imagen: '/img/productos/ejemplo-mascara.webp',
    variantes: [],
    stock: true,
    destacado: false,
    ejemplo: true,
  },
]
