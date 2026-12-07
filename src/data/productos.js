// Productos de la tienda (/tienda). Los componentes NO leen este archivo: todo pasa por
// src/services/productos.js, así más adelante se cambia a Supabase sin tocar la web.
//
// Cada producto:
// - slug: parte final de la URL (/producto/<slug>). Único, en minúsculas, sin tildes ni espacios.
// - nombre: como se muestra en la tienda y en el pedido de WhatsApp.
// - categoria: nombre de la categoría tal cual se muestra ("Fragancias masculinas"). Las pastillas de la
//   tienda se arman solas con las categorías de los productos con stock, en el orden en que aparecen en
//   este archivo (por eso las categorías van en bloque y en el orden de la tienda).
// - linea (opcional): subcategoría dentro de la categoría ("Inspiraciones", "Premium"). Al elegir una
//   categoría aparecen pastillas con sus líneas, y en la tarjeta va como etiqueta chica.
// - etiqueta (opcional): badge sobre la foto en la tarjeta y en la página del producto, ej. 'Promo'.
// - precio: número sin puntos ni signo (15000 se muestra "$ 15.000"). Es de referencia.
//   Con null se muestra "Consultar precio": el botón pasa a "Consultar por WhatsApp" y no va al carrito.
// - presentacion (opcional): tamaño o formato, ej. '50 ml', '100 g', '30 cápsulas'. Con null no se muestra.
// - familia (opcional): familia olfativa, ej. 'Amaderada especiada'.
// - inspiradaEn (opcional): perfume de referencia, ej. '9PM de Afnan'.
// - descripcion: texto de la página del producto.
// - destacados (opcional): chips en la página del producto, ingredientes o atributos (ej. ['Árnica', 'Romero']).
//   No confundir con "destacado" (sin s, más abajo).
// - notas (opcional): { salida, corazon, fondo }, cada una como texto ('bergamota, manzana, lavanda').
//   Sin notas, la página no muestra la pirámide.
// - componentes (opcional): [{ nombre, descripcion }], bloque "Componentes" en la página del producto
//   (ej. { nombre: 'Selenio', descripcion: 'Mineral antioxidante que…' }). Sin componentes no se muestra.
// - imagen: foto grande en public/img/productos/, en .webp (ej. '/img/productos/noche-brava.webp').
//   Con null se muestra un dibujo en su lugar.
// - imagenChica: la misma foto en chico para la tarjeta y el carrito (ej. '/img/productos/noche-brava-chica.webp').
// - variantes: opciones a elegir, mismo precio (ej. ['Rosa', 'Nude']). Vacío = sin opciones. Una variante
//   con foto propia va como { nombre: 'Celeste', imagen, imagenChica }: al elegirla cambia la foto.
// - stock: con false no aparece en /tienda y su página dice "Sin stock por ahora".
// - destacado: con true va primero en la tienda, con la etiqueta "Destacado".
// - ejemplo: con true es un producto de muestra: se ve con `npm run dev`, nunca en el sitio publicado.
//   Los productos reales no llevan este campo.
//
// Fotos: fondo blanco y el producto centrado ocupando el 86 % del cuadrado, en 1000 px (imagen) y 600 px
// (imagenChica). Las fotos de ambiente (fondo de color) van enteras. Los originales quedan en referencias/
// (no se publica).
//
// Datos que faltan: marcados con // TODO en el mismo dato.

const FRAGANCIAS_FEMENINAS = 'Fragancias femeninas'
const FRAGANCIAS_MASCULINAS = 'Fragancias masculinas'
const ORIGENES = 'Orígenes'
const VERANO = 'Verano'

// Rutas de la foto grande y la chica de un producto
const fotos = (slug) => ({
  imagen: `/img/productos/${slug}.webp`,
  imagenChica: `/img/productos/${slug}-chica.webp`,
})

// Diva Heaven y su promo comparten las notas
const NOTAS_DIVA_HEAVEN = {
  salida: 'mandarina, bergamota, melocotón blanco',
  corazon: 'lirio blanco, muguete, jazmín',
  fondo: 'vainilla, vetiver, ámbar, musk',
}

export const PRODUCTOS = [
  // ══ FRAGANCIAS FEMENINAS ═══════════════════════════════════════════════════════════════════════

  // ── Línea Premium ──────────────────────────────────────────────────────────────────────────────
  {
    slug: 'aura-pearl-eau-de-parfum',
    nombre: 'Aura Pearl Eau de Parfum',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 21900,
    presentacion: '30 ml',
    familia: 'Ámbar floral',
    descripcion:
      'La expresión de su calma. Aura Pearl representa a la mamá serena, elegante y equilibrada, que transmite paz, armonía y confianza incluso en los momentos más intensos. Su personalidad suave, cremosa y refinada combina frutas luminosas, flores delicadas y notas cálidas que envuelven la piel con una sensación de confort.',
    notas: {
      salida: 'frambuesa, pera, bergamota, limón',
      corazon: 'jazmín, rosa, crema de vainilla, leche de coco',
      fondo: 'vainilla, almizcle, sándalo',
    },
    ...fotos('aura-pearl-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'aura-sun-eau-de-parfum',
    nombre: 'Aura Sun Eau de Parfum',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 21900,
    presentacion: '30 ml',
    familia: 'Aromática',
    descripcion:
      'La expresión de su fuerza. Aura Sun representa a la mamá alegre, positiva, activa y luminosa, que impulsa, motiva y contagia energía. Combina la frescura de las notas cítricas con matices aromáticos y especiados, un corazón floral y cremoso, y un fondo cálido y envolvente.',
    notas: {
      salida: 'notas cítricas, cardamomo, coco, lavanda, cacao, jengibre',
      corazon: 'damasco, muguet, vainilla',
      fondo: 'vainilla, almizcle, sándalo, notas balsámicas',
    },
    ...fotos('aura-sun-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'aura-rose-eau-de-parfum',
    nombre: 'Aura Rose Eau de Parfum',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 21900,
    presentacion: '30 ml',
    familia: 'Chipre floral',
    descripcion:
      'Una fragancia floral con una salida fresca y frutal, un corazón de flores blancas y un fondo amaderado que aporta profundidad y personalidad.',
    notas: {
      salida: 'frutos rojos, bergamota',
      corazon: 'flor de azahar, flores blancas, notas verdes',
      fondo: 'patchouli, madera de oud, roble',
    },
    ...fotos('aura-rose-eau-de-parfum'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'love-belle',
    nombre: 'Love Belle',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 22900,
    presentacion: '50 ml',
    familia: 'Chipre floral',
    descripcion:
      'Dulce y romántica, con un toque floral y frutal. Ideal para mujeres que buscan un aroma suave y delicado que resalte su feminidad.',
    notas: {
      salida: 'cassis, limón, bergamota y pera',
      corazon: 'rosa turca, jazmín de la India y geranio',
      fondo: 'musk y vainilla',
    },
    ...fotos('love-belle'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'woman',
    nombre: 'Woman',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 22900,
    presentacion: null, // TODO presentación
    familia: 'Floral',
    descripcion:
      'Aroma clásico y femenino, ideal para mujeres seguras y elegantes. Perfecta para cualquier ocasión, resaltando la feminidad con su toque floral y delicado.',
    notas: {
      salida: 'bergamota, mandarina, flor del durazno, ylang ylang',
      corazon: 'rosa, jazmín, tuberosa, flor del naranjo',
      fondo: 'vainilla, cedro, sándalo y musk',
    },
    ...fotos('woman'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'diva-heaven',
    nombre: 'Diva Heaven',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 19900,
    presentacion: '65 ml',
    familia: 'Floral ambarado',
    descripcion: 'Evoca una sensación de libertad y frescura con cada nota.',
    notas: NOTAS_DIVA_HEAVEN,
    ...fotos('diva-heaven'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'intense',
    nombre: 'Intense',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 44900,
    presentacion: '65 ml',
    familia: 'Ámbar floral',
    descripcion:
      'Una fragancia poderosa y seductora, con notas orientales y florales. Ideal para mujeres que buscan un perfume duradero y envolvente para ocasiones especiales.',
    notas: {
      salida: 'bergamota, naranja tangerina y pera',
      corazon: 'flor de azahar del naranjo, neroli, jazmín sambac',
      fondo: 'vainilla bourbon, almizcle blanco, ámbar, benjuí',
    },
    ...fotos('intense'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'promo-diva-heaven-fragancia-deo',
    nombre: 'Promo Diva Heaven Fragancia + Deo',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    etiqueta: 'Promo',
    precio: 29900,
    familia: 'Floral ambarado',
    descripcion:
      'Fragancia Diva Heaven + spray corporal deo. Evoca una sensación de libertad y frescura con cada nota.',
    notas: NOTAS_DIVA_HEAVEN,
    ...fotos('promo-diva-heaven-celeste'),
    // TODO confirmar las fotos: el deo de la foto "Dorada" dice "Diva Gold Deo", no "Diva Heaven"
    variantes: [
      { nombre: 'Celeste', ...fotos('promo-diva-heaven-celeste') },
      { nombre: 'Dorada', ...fotos('promo-diva-heaven-dorada') },
    ],
    stock: true,
  },
  {
    slug: 'pandora',
    nombre: 'Pandora',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Premium',
    precio: 44900,
    presentacion: '90 ml',
    familia: 'Ámbar floral',
    descripcion:
      'Desde su primer acorde, Pandora despierta los sentidos con un fulgor inesperado de naranjas y especias. En su corazón revela una feminidad intensa y moderna, cargada de flores y matices. Su estela perdura como un embrujo suave y adictivo, imposible de olvidar.',
    notas: {
      salida: 'naranja sanguínea, jengibre, azafrán, notas cremosas',
      corazon: 'jazmín, hoja del pimiento, tuberosa',
      fondo: 'vetiver, musgo, sándalo, cedro, ámbar gris',
    },
    ...fotos('pandora'),
    variantes: [],
    stock: true,
  },

  // ── Línea Inspiraciones (50 ml) ──────────────────────────────────────────────────────────────────
  {
    slug: 'arabe-vainilla-crazy',
    nombre: 'Árabe Vainilla Crazy',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    familia: 'Gourmand',
    inspiradaEn: 'Vanilla Freak de Lattafa',
    descripcion:
      'Fragancia femenina con un perfil intensamente gourmand, donde la vainilla se combina con acordes dulces, cremosos y especiados.',
    notas: {
      salida: 'acorde de pastelito',
      corazon: 'azúcar, azúcar glaseado, almendra, canela',
      fondo: 'mantequilla, vainilla, almizcle',
    },
    ...fotos('arabe-vainilla-crazy'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'noche-brava-femenina',
    nombre: 'Noche Brava Femenina',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    familia: 'Floral frutal',
    inspiradaEn: 'Club de Nuit Woman de Armaf',
    descripcion:
      'Femenina, vibrante y seductora. Combina notas luminosas y dulces con un fondo intenso y elegante, logrando un aroma sofisticado y moderno.',
    notas: {
      salida: 'frutas cítricas y frutos rojos',
      corazon: 'rosa, jazmín y flores blancas',
      fondo: 'vainilla, almizcle y patchouli',
    },
    ...fotos('noche-brava-femenina'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-venus',
    nombre: 'Símil Venus',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    descripcion:
      'Una fragancia que no seduce a otros: te seduce a vos. Magnolia, vainilla y patchouli blanco. Belleza que se siente y se lleva.',
    ...fotos('simil-venus'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-la-bomba',
    nombre: 'Símil La Bomba',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    descripcion:
      'Una fragancia vital y espontánea. Su primera impresión es luminosa y exótica: fresca, vibrante, inesperada. En el corazón aparece su faceta más cautivante, expresiva, sensual y segura. Su carácter surge de la calidez de la vainilla y la profundidad del pachulí: decisión y una presencia que permanece.',
    notas: {
      salida: 'pitahaya',
      corazon: 'frangipani, peonía roja',
      fondo: 'vainilla, pachulí',
    },
    ...fotos('simil-la-bomba'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-ch-212-sex',
    nombre: 'Símil CH 212 Sex',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    descripcion:
      'Un aroma moderno y vibrante, con una mezcla de notas florales y afrutadas. Perfecto para la mujer joven y urbana que quiere un perfume fresco y atractivo para cualquier ocasión.',
    ...fotos('simil-ch-212-sex'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-fame',
    nombre: 'Símil Fame',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    descripcion:
      'Captura el irresistible espíritu parisino de la mujer, rindiendo homenaje a una nueva era de feminidad.', // TODO completar
    ...fotos('simil-fame'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-angel-o-demonio',
    nombre: 'Símil Ángel o Demonio',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    descripcion:
      'Misteriosa y seductora, combina notas dulces y especiadas para un aroma irresistible. Perfecta para la mujer que busca un perfume intrigante y memorable.',
    ...fotos('simil-angel-o-demonio'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-flores-de-kanzai',
    nombre: 'Símil Flores de Kanzai',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    familia: '', // TODO familia
    inspiradaEn: 'Kenzo',
    descripcion: 'Fragancia floral.',
    notas: null, // TODO notas
    ...fotos('simil-flores-de-kanzai'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-tom-girl',
    nombre: 'Símil Tom Girl',
    categoria: FRAGANCIAS_FEMENINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    descripcion:
      'Aroma fresco y juvenil, perfecto para mujeres que buscan un perfume ligero y vibrante. Con notas cítricas y florales, ideal para el día a día, aportando frescura y energía.',
    ...fotos('simil-tom-girl'),
    variantes: [],
    stock: true,
  },

  // ══ FRAGANCIAS MASCULINAS ══════════════════════════════════════════════════════════════════════

  // ── Línea Inspiraciones (50 ml) ──────────────────────────────────────────────────────────────────
  {
    slug: 'simil-invicto',
    nombre: 'Fragancia Masculina Símil Invicto',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    slug: 'noche-brava-masculina',
    nombre: 'Noche Brava Masculina',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
    familia: 'Amaderada especiada',
    inspiradaEn: 'Club de Nuit Intense Man de Armaf',
    descripcion:
      'Intensa, elegante y con carácter. Combina frescura cítrica, especias y maderas profundas en un aroma moderno, sofisticado y altamente masculino.',
    notas: {
      salida: 'limón, bergamota y ananá',
      corazon: 'abedul, jazmín y especias',
      fondo: 'almizcle, ámbar y patchouli',
    },
    ...fotos('noche-brava-masculina'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'simil-dg-devotion-men',
    nombre: 'Símil D&G Devotion Men',
    categoria: FRAGANCIAS_MASCULINAS,
    linea: 'Inspiraciones',
    precio: 16900,
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    precio: 16900,
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    presentacion: '100 ml',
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
    presentacion: '100 ml',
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
    presentacion: '150 ml',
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
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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
    presentacion: '50 ml',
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

  // ══ ORÍGENES ═══════════════════════════════════════════════════════════════════════════════════
  {
    slug: 'oleo-33',
    nombre: 'Óleo 33',
    categoria: ORIGENES,
    precio: 21900,
    presentacion: '20 ml',
    descripcion: 'Aceite esencial de 33 hierbas.', // TODO ampliar
    ...fotos('oleo-33'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'crema-reparadora-tea-tree',
    nombre: 'Crema Reparadora Reconfortante Tea Tree',
    categoria: ORIGENES,
    precio: 11900,
    presentacion: '100 g',
    descripcion:
      'Aporta nutrición, confort y sensación calmante, ayudando a proteger y revitalizar la piel sin dejar sensación grasosa.',
    destacados: ['Tea tree', 'Jojoba', 'Almendras', 'Alantoína'],
    ...fotos('crema-reparadora-tea-tree'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'balsamo-spray-de-arnica',
    nombre: 'Bálsamo Spray de Árnica',
    categoria: ORIGENES,
    precio: 11900,
    presentacion: '120 ml',
    descripcion:
      'Tricomplejo botánico reconfortante con árnica, harpagofito y romero, ingredientes tradicionalmente utilizados para brindar sensación de alivio y relajación en zonas cansadas o sobreexigidas.',
    destacados: ['Árnica', 'Harpagofito', 'Romero', 'Hamamelis', 'Manzanilla', 'Caléndula', 'Aloe vera', 'Salvia', 'Jengibre'],
    ...fotos('balsamo-spray-de-arnica'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'gel-roll-on-con-arnica',
    nombre: 'Gel Roll On con Árnica',
    categoria: ORIGENES,
    precio: 9900,
    presentacion: '60 g',
    descripcion:
      'Gel de efecto frío para masajear zonas con tensión o molestias musculares después del esfuerzo, el deporte o un mal movimiento. Refresca y reconforta la piel. El formato roll on permite aplicarlo puntualmente donde lo necesitás.',
    destacados: ['Efecto frío', 'Mentol', 'Árnica', 'Salicilato de metilo'],
    ...fotos('gel-roll-on-con-arnica'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'roll-on-alivia-sienes',
    nombre: 'Roll On Alivia Sienes',
    categoria: ORIGENES,
    precio: 11000,
    presentacion: '10 ml',
    descripcion:
      'Para momentos de tensión y cansancio. Su aplicación localizada y su aroma envolvente ayudan a relajarte y recuperar el bienestar.',
    ...fotos('roll-on-alivia-sienes'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'spray-eucalivia',
    nombre: 'Spray Eucalivia',
    categoria: ORIGENES,
    precio: 24900,
    presentacion: '60 ml',
    descripcion:
      'Combina eucalipto, mentol y alcanfor para una sensación refrescante que ayuda a respirar mejor. Ideal para momentos de malestar o para purificar el ambiente.',
    destacados: ['Eucalipto', 'Mentol', 'Alcanfor'],
    ...fotos('spray-eucalivia'),
    variantes: [],
    stock: true,
  },

  // ══ VERANO ══════════════════════════════════════════════════════════════════════════════════════
  {
    slug: 'sun-autobronceante-progresivo',
    nombre: 'Sun Autobronceante Progresivo',
    categoria: VERANO,
    precio: 19900,
    presentacion: '100 g',
    descripcion:
      'Autobronceante corporal que aporta un tono dorado de manera gradual, sin necesidad de exponerse al sol. Su efecto progresivo permite construir la intensidad del color con aplicaciones sucesivas, para un resultado natural, luminoso y uniforme. Ideal para preparar la piel antes del verano, mantener el tono después de las vacaciones o lucir bronceada en cualquier época del año.',
    destacados: ['Efecto progresivo', 'Sin sol', 'Resultado natural'],
    ...fotos('sun-autobronceante-progresivo'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'sun-protector-solar-fps-30',
    nombre: 'Sun Protector Solar FPS 30',
    categoria: VERANO,
    precio: 29900,
    presentacion: '150 g',
    descripcion:
      'Protección y luminosidad para disfrutar el verano. Ayuda a proteger la piel frente a la radiación UVA y UVB, a prevenir las quemaduras solares y el fotoenvejecimiento. Textura liviana que no deja sensación grasosa y se distribuye fácilmente sobre el cuerpo. Ideal para actividades al aire libre y para incorporar a la rutina diaria todo el año.',
    destacados: ['FPS 30', 'UVA/UVB', 'Textura liviana', 'No grasa'],
    ...fotos('sun-protector-solar-fps-30'),
    variantes: [],
    stock: true,
  },
  {
    slug: 'bixa-orellana',
    nombre: 'Bixa Orellana',
    categoria: VERANO,
    linea: 'Vitabell',
    precio: 19900,
    presentacion: '30 cápsulas',
    descripcion:
      'Suplemento dietario que prepara la piel desde el interior para lograr un bronceado más dorado, uniforme y duradero. Su combinación de bixa orellana, betacaroteno, vitamina C, selenio y cobre acompaña el proceso natural de bronceado y aporta antioxidantes.', // TODO texto oficial
    destacados: ['Bixa orellana', 'Betacaroteno', 'Vitamina C', 'Selenio', 'Cobre', 'Suplemento dietario'],
    componentes: [
      {
        nombre: 'Vitamina C',
        descripcion: 'Antioxidante que ayuda a neutralizar los radicales libres generados por la exposición solar.',
      },
      {
        nombre: 'Selenio',
        descripcion: 'Mineral antioxidante que contribuye a proteger las células frente al daño oxidativo.',
      },
      {
        nombre: 'Cobre',
        descripcion:
          'Participa en los procesos relacionados con la pigmentación natural de la piel, ayudando a fijar y mantener el bronceado.',
      },
    ],
    ...fotos('bixa-orellana'),
    variantes: [],
    stock: true,
  },
]
