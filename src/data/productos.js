// Productos de la tienda (/tienda). Los componentes NO leen este archivo: todo pasa por
// src/services/productos.js, así más adelante se cambia a Supabase sin tocar la web.
//
// Cada producto:
// - slug: parte final de la URL (/producto/<slug>). Único, en minúsculas, sin tildes ni espacios.
// - nombre: como se muestra en la tienda y en el pedido de WhatsApp.
// - categoria: nombre de la categoría tal cual se muestra ("Fragancias masculinas"). Las pastillas de la
//   tienda se arman solas con las categorías de los productos con stock.
// - linea (opcional): subcategoría dentro de la categoría ("Inspiraciones", "Premium"). Al elegir una
//   categoría aparecen pastillas con sus líneas, y en la tarjeta va como etiqueta chica.
// - precio: número sin puntos ni signo (15000 se muestra "$ 15.000"). Es de referencia.
//   Con null se muestra "Consultar precio": el botón pasa a "Consultar por WhatsApp" y no va al carrito.
// - contenido (opcional): tamaño, ej. '50 ml'.
// - familia (opcional): familia olfativa, ej. 'Amaderada especiada'.
// - inspiradaEn (opcional): perfume de referencia, ej. '9PM de Afnan'.
// - descripcion: texto de la página del producto.
// - notas (opcional): { salida, corazon, fondo }, cada una como texto ('bergamota, manzana, lavanda').
// - imagen: foto grande en public/img/productos/, en .webp (ej. '/img/productos/noche-brava.webp').
//   Con null se muestra un dibujo en su lugar.
// - imagenChica: la misma foto en chico para la tarjeta y el carrito (ej. '/img/productos/noche-brava-chica.webp').
// - variantes: opciones a elegir, mismo precio (ej. ['Rosa', 'Nude']). Vacío = sin opciones.
// - stock: con false no aparece en /tienda y su página dice "Sin stock por ahora".
// - destacado: con true va primero en la tienda, con la etiqueta "Destacado".
// - ejemplo: con true es un producto de muestra: se ve con `npm run dev`, nunca en el sitio publicado.
//   Los productos reales no llevan este campo.
//
// Fotos: fondo blanco y el producto centrado ocupando el 86 % del cuadrado, en 1000 px (imagen) y 600 px
// (imagenChica). Los originales quedan en referencias/ (no se publica).

const FRAGANCIAS_MASCULINAS = 'Fragancias masculinas'

// Rutas de la foto grande y la chica de un producto
const fotos = (slug) => ({
  imagen: `/img/productos/${slug}.webp`,
  imagenChica: `/img/productos/${slug}-chica.webp`,
})

export const PRODUCTOS = [
  // ── Línea Inspiraciones (50 ml) ──────────────────────────────────────────────────────────────────
  {
    slug: 'simil-invicto',
    nombre: 'Fragancia Masculina Símil Invicto',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    descripcion: '', // TODO descripción
    notas: {
      salida: 'pomelo, notas marinas y mandarina',
      corazon: 'hoja de laurel y jazmín',
      fondo: 'madera de gaiac, musgo de roble, pachulí y ámbar gris',
    },
    ...fotos('simil-invicto'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'arabe-9-night',
    nombre: 'Árabe 9 Night',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    familia: 'Ámbar aromático amaderado',
    inspiradaEn: '9PM de Afnan',
    descripcion:
      'Fragancia masculina de la línea Inspiraciones, con una composición envolvente que combina notas frutales y avainilladas.',
    notas: {
      salida: 'bergamota, manzana, lavanda',
      corazon: 'canela, flor de azahar',
      fondo: 'vainilla, ámbar, maderas sensuales',
    },
    ...fotos('arabe-9-night'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'noche-brava',
    nombre: 'Noche Brava',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    familia: 'Amaderada especiada',
    inspiradaEn: 'Club de Nuit Intense Man de Armaf',
    descripcion:
      'Intensa, elegante y con carácter. Combina frescura cítrica, especias y maderas profundas en un aroma moderno, sofisticado y altamente masculino.',
    notas: {
      salida: 'limón, bergamota y ananá',
      corazon: 'abedul, jazmín y especias',
      fondo: 'almizcle, ámbar y patchouli',
    },
    ...fotos('noche-brava'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-dg-devotion-men',
    nombre: 'Símil D&G Devotion Men',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: null,
    contenido: '50 ml',
    descripcion:
      'El perfume del hombre que vive desde el corazón. Fuerza, pasión, autenticidad: así huele la lealtad. No deja huella en la piel, la deja en los demás. Luz, café y maderas: un carácter que no se explica, se siente.',
    ...fotos('simil-dg-devotion-men'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-salvaje',
    nombre: 'Símil Salvaje',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    familia: 'Amaderada especiada',
    descripcion:
      'Una fragancia intensa y especiada que evoca libertad y fuerza. Ideal para el hombre aventurero y decidido, con una mezcla amaderada que deja una estela inolvidable. Perfecta para usar tanto de día como de noche.',
    ...fotos('simil-salvaje'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-ck-one',
    nombre: 'Símil CK One',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: null,
    contenido: '50 ml',
    familia: 'Cítrico aromático',
    descripcion:
      'Una fragancia que combina frescura y sensualidad en un solo aroma. Ideal para quienes buscan un perfume ligero y refrescante, con notas cítricas y florales que se adaptan a cualquier momento del día.',
    ...fotos('simil-ck-one'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-gentlemen-club',
    nombre: 'Símil Gentlemen Club',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    familia: 'Amaderada oriental',
    descripcion:
      'Una apertura vigorosa, fresca y estimulante que transmite claridad mental, decisión y energía. En el corazón, una masculinidad matizada con profundidad que invita a descubrir un poquito más. Cierra con una estela rica, sensual y persistente.',
    notas: {
      salida: 'salvia esclarea, bayas de enebro, nuez moscada',
      corazon: 'narciso, vetiver, sándalo',
      fondo: 'tabaco, bálsamo del Perú, vainilla',
    },
    ...fotos('simil-gentlemen-club'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'sangre-romana',
    nombre: 'Sangre Romana',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    familia: 'Amaderada especiada',
    descripcion:
      'Una fragancia que transmite elegancia, seguridad y una masculinidad sofisticada con un toque actual y magnético. La frescura aromática y las especias cálidas se combinan con maderas intensas para crear un aroma moderno, seductor y con mucha presencia.',
    notas: {
      salida: 'hojas de violeta y notas minerales',
      corazon: 'salvia y jengibre',
      fondo: 'vetiver ahumado y maderas intensas',
    },
    ...fotos('sangre-romana'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'assad',
    nombre: 'Assad',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    familia: 'Oriental especiada',
    inspiradaEn: 'Asad de Lattafa',
    descripcion:
      'Un perfume sumamente intenso y especiado. Abre profundo y brillante, con un corazón de café cálido y aterciopelado, y termina en una base suave y exótica.',
    notas: {
      salida: 'pimienta negra, piña, tabaco ahumado',
      corazon: 'café, pachulí, iris',
      fondo: 'ámbar, vainilla, maderas secas',
    },
    ...fotos('assad'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-dg-king',
    nombre: 'Símil D&G King',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    descripcion: '',
    notas: {
      salida: 'limón siciliano, naranja sanguina, bayas de enebro, cítricos',
      corazon: 'pimentón rojo, lavanda esclarea, geranio',
      fondo: 'vetiver, cedro, pachulí',
    },
    // La caja dice "KIM" con corona: confirmado que es este producto
    ...fotos('simil-dg-king'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-one-million-lingote',
    nombre: 'Símil One Million Lingote',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    contenido: '50 ml',
    descripcion: '',
    notas: {
      salida: 'toronja, menta y mandarina roja',
      corazon: 'rosa, canela y notas especiadas',
      fondo: 'cuero, notas amaderadas, ámbar y pachulí hindú',
    },
    ...fotos('simil-one-million-lingote'),
    variantes: [],
    stock: true,
  },

  // ── Línea Premium ──────────────────────────────────────────────────────────────────────────────
  {
    slug: 'zenith-eau-de-parfum',
    nombre: 'Zenith Eau de Parfum',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Premium',
    precio: 49900,
    contenido: '100 ml',
    familia: 'Oriental vainilla',
    descripcion:
      'Una fragancia envolvente que combina elegancia y profundidad. Sofisticada, moderna y de gran duración, perfecta para marcar presencia en cada momento.',
    ...fotos('zenith-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'messi-eau-de-parfum',
    nombre: 'Messi Eau de Parfum',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Premium',
    precio: 99900,
    contenido: '100 ml',
    familia: 'Ámbar fougère',
    descripcion: 'Una fragancia que combina frescura, elegancia y calidez en una composición moderna y sofisticada.',
    notas: {
      salida: 'cardamomo, manzana, ciprés',
      corazon: 'cuero, lirio, lavanda',
      fondo: 'vainilla, patchouli',
    },
    ...fotos('messi-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'messi-body-spray',
    nombre: 'Messi The Fragrance Body Spray',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Premium',
    precio: 24900,
    contenido: '150 ml',
    familia: 'Ámbar fougère',
    descripcion:
      'Inspirado en la fragancia de Leo Messi, combina frescura, elegancia y confianza en una esencia que te acompaña todo el día.',
    notas: {
      salida: 'cardamomo, hoja de manzana, ciprés',
      corazon: 'cuero, raíz de iris francés, lavanda',
      fondo: 'cedro de Virginia, vainilla, patchouli',
    },
    ...fotos('messi-body-spray'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'signature-forest-eau-de-parfum',
    nombre: 'Signature Forest Eau de Parfum',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Premium',
    precio: 29900,
    contenido: '50 ml',
    familia: 'Aromática fougère',
    descripcion:
      'Un aroma masculino que remite a zonas boscosas y agrestes. Un escape personal que transporta a momentos de aventura, calma y claridad.',
    notas: {
      salida: 'albahaca, menta y pomelo',
      corazon: 'esclarea, hojas de violeta y tomillo',
      fondo: 'ambroxan, pachulí y vetiver',
    },
    ...fotos('signature-forest-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'signature-eau-de-parfum',
    nombre: 'Signature Eau de Parfum',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Premium',
    precio: 29900,
    contenido: '50 ml',
    familia: 'Amaderada',
    descripcion:
      'Una combinación única de notas que evocan masculinidad y encanto seductor. Los cítricos despiertan los sentidos, el abeto y el petit grain aportan un toque estimulante, y el romero y la salvia suman una nota fresca y enérgica.',
    notas: {
      salida: 'limón, naranja, abeto, petit grain, notas marinas, cardamomo',
      corazon: 'muguete, rosa, jazmín, romero, salvia',
      fondo: 'vetiver, palo de rosa, musgo de roble, sándalo, almizcle',
    },
    ...fotos('signature-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'quantum-eau-de-parfum',
    nombre: 'Quantum Eau de Parfum',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Premium',
    precio: 29900,
    contenido: '50 ml',
    descripcion:
      'Pensado para el hombre que busca equilibrio: sofisticado sin esfuerzo, ambicioso y auténtico. Combina notas frutales y amaderadas con acentos ahumados y terrosos; abre con acordes jugosos y se asienta en una base rica, fresca y cálida a la vez.',
    ...fotos('quantum-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'absolute-night',
    nombre: 'Absolute Night',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Premium',
    precio: 29900,
    contenido: '50 ml',
    familia: 'Oriental especiada',
    descripcion: 'Una expresión de individualidad y audacia, diseñada para hombres que buscan destacarse.',
    notas: {
      salida: 'frutos rojos y bergamota',
      corazon: 'canela y ananá',
      fondo: 'patchouli y haba tonka',
    },
    ...fotos('absolute-night'),
    variantes: [],
    stock: true,
  },
]
