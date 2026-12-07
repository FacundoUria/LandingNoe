// Textos de la landing. Editá acá para cambiarlos sin tocar los componentes.

export const NAV = {
  evento: 'Evento',
  quienesSomos: 'Quiénes somos',
  preguntasFrecuentes: 'Preguntas frecuentes',
  // Tienda propia (/tienda)
  tienda: 'Tienda',
  inicio: 'Inicio',
}

export const HERO = {
  badge: 'Emprendimiento de venta directa',
  // Lo que va entre **dobles asteriscos** lleva el subrayado dibujado a mano
  titulo: 'Multiplicá **tus ingresos** con Arbell Bellissima',
  texto:
    'Convertite en Experta en Belleza de la mano del equipo líder de Distribuidora Bellissima. Capacitación, soporte y un negocio a tu medida.',
  // Firma de la nota, en letra manuscrita
  firma: '— Mary y Noe ♡',
  // Dos datos debajo de la nota
  datos: [
    { titulo: 'Ganancias y premios', texto: 'Crecen a medida que avanzás' },
    { titulo: 'Tus horarios', texto: 'Flexibilidad total' },
  ],
  botonPrincipal: 'Quiero sumarme',
  imagenAlt: 'Mary y Noe, del equipo de Distribuidora Bellissima',
}

export const FORMULARIO = {
  // Panel azul (en mobile, franja arriba de la card)
  equipo: 'Te contactamos nosotras',
  titulo: 'Comenzá en 1 minuto',
  bajada: 'Completá tus datos para recibir asesoramiento personalizado.',
  ventajas: ['Respuesta por WhatsApp', 'Sin costo de inscripción', 'Sin compromiso'],
  progreso: 'Datos completos',
  servicioTitulo: 'Servicio de interés *',
  servicios: ['Emprender / Venta de productos', 'Asesoramiento personal', 'Comprar productos', 'Consulta general'],
  notaAgregar: '+ Agregar una nota (opcional)',
  notaOcultar: '− Ocultar nota',
  notaLabel: 'Nota',
  notaPlaceholder: 'Ej: Puedo recibir llamadas solo por la tarde',
  boton: 'Quiero unirme al equipo',
  botonEnviando: 'Abriendo WhatsApp...',
  aviso: 'Tus datos solo se usan para contactarte.',
  // Mensajes debajo de cada campo cuando falta o no es válido
  errores: {
    fullName: 'Ingresá tu nombre completo.',
    dni: 'Ingresá un DNI válido (7 u 8 números).',
    phone: 'Ingresá un teléfono válido, con código de área.',
    email: 'Ingresá un email válido, por ejemplo nombre@email.com.',
    address: 'Ingresá tu dirección.',
  },
}

export const POR_QUE_ELEGIRNOS = {
  titulo: '¿Por qué elegir Bellissima?',
  bajada: 'Mucho más que una distribuidora.',
  // Temas del selector. corto: nombre de la pestaña (una línea); frase: lo grande del panel;
  // texto: el detalle; ilustracion: tipo de mini ilustración (posteos, chat, camino o rutina,
  // dibujadas en WhyChooseUs.jsx) y sus textos. titulo queda como nombre completo del tema.
  beneficios: [
    {
      titulo: 'Estrategias y materiales de venta listos para usar',
      corto: 'Materiales listos',
      frase: 'Contenido para publicar desde el primer día.',
      ilustracion: { tipo: 'posteos' },
      texto:
        'No te dejamos sola pensando qué publicar. Te brindamos recursos gráficos, ideas para redes sociales y estrategias probadas para que impulses tus ventas desde el primer día.',
    },
    {
      titulo: 'Acompañamiento 1 a 1',
      corto: 'Acompañamiento 1 a 1',
      frase: 'Nunca sos un número.',
      ilustracion: { tipo: 'chat', textos: ['¿Cómo arranco?', 'Te ayudamos a armar tu plan 😊'] },
      texto:
        'En nuestro equipo no sos un número de cuenta. Contás con la atención directa y personalizada de nosotras. Evaluamos tu punto de partida, escuchamos tus objetivos y diseñamos un plan a tu medida.',
    },
    {
      titulo: 'Capacitación comercial continua',
      corto: 'Capacitación',
      frase: 'Te formamos para vender y liderar.',
      ilustracion: { tipo: 'camino', textos: ['Ventas', 'Atención al cliente', 'Liderazgo'] },
      texto:
        'Te formamos no solo en el conocimiento de las líneas de producto, sino en técnicas de venta, atención al cliente y desarrollo de liderazgo para que construyas una carrera sólida en Arbell.',
    },
    {
      titulo: 'Asesoramiento técnico para compradores',
      corto: 'Asesoramiento',
      frase: 'Armamos la rutina ideal para vos.',
      ilustracion: { tipo: 'rutina', textos: ['Limpieza', 'Tratamiento', 'Hidratación'] },
      texto:
        'Si buscás productos para tu consumo, te brindamos una consultoría personalizada para responder todas tus dudas y armar la rutina perfecta para vos y tu familia.',
    },
  ],
}

export const QUIENES_SOMOS = {
  etiqueta: 'Quiénes somos',
  // Lo que va entre ** lleva el subrayado a mano
  titulo: 'Somos **Mary y Noe**',
  // Va debajo del título, con un sello dibujado a mano
  subtitulo: 'Distribuidora Oficial Arbell en Mendoza',
  imagenAlt: 'Noe y Mary, líderes de Distribuidora Bellissima',
  // A la vista, al lado de la foto: la cita grande y el texto corto
  cita: 'Pasión por la belleza, el bienestar integral y el crecimiento personal.',
  resumen: 'Acercamos los productos Arbell a cada hogar y acompañamos a quienes quieren emprender.',
  botonHistoria: 'Conocé nuestra historia',
  botonHistoriaCerrar: 'Mostrar menos',
  historiaTitulo: 'Nuestra historia',
  // Se despliegan con el botón "Conocé nuestra historia". Lo que va entre **dobles asteriscos** se resalta en negrita.
  parrafos: [
    'En Bellissima creemos que **el cuidado personal y el éxito profesional van de la mano**. Como Distribuidora Oficial Arbell, nos dedicamos a acercar productos de belleza, salud y nutrición de máxima calidad a cada hogar, al mismo tiempo que abrimos puertas a personas que buscan transformar su realidad económica.',
    'Liderado por Mary y Noe, nuestro equipo combina experiencia, calidez y un acompañamiento constante para guiar a cada persona en su camino: ya sea eligiendo el mejor tratamiento para su bienestar o **construyendo un negocio propio, rentable y sin límites**.',
  ],
  porQue: {
    titulo: '¿Por qué Bellissima?',
    firma: '— Mary y Noe',
    texto:
      'En Bellissima elegimos ir un paso más allá. No somos solo una distribuidora que entrega productos: somos tus socias estratégicas, tus mentoras y tu red de soporte diario.',
  },
  // Cierre personal al final de la sección
  cierre: {
    frase: 'Nos encantaría acompañarte en este camino.',
    firma: 'Mary y Noe',
    link: 'Quiero sumarme',
  },
}

export const PREGUNTAS_FRECUENTES = {
  etiqueta: 'Preguntas frecuentes',
  titulo: 'Todo lo que querés saber antes de empezar',
  bajada: 'Tocá una pregunta y te respondemos',
  // Junto a la flecha a mano que apunta al chat (solo desktop)
  probar: '¡Probá!',
  otraDuda: '¿Otra duda?',
  otraDudaLink: 'Escribinos por WhatsApp',
  // Por pregunta: corta (botón de respuesta rápida), rapida (respuesta corta en negrita) y
  // pregunta/respuesta completas (texto del chat, lista "Ver todas" y datos para Google).
  preguntas: [
    {
      corta: '¿Hay pedido mínimo?',
      rapida: 'Sin mínimo',
      pregunta: '¿Tengo que hacer un pedido mínimo para vender?',
      respuesta:
        'No, en Arbell no tenés ningún tipo de pedido mínimo obligatorio. Podés encargar desde un solo producto hasta la cantidad que tus clientes te pidan, vendiendo a tu propio ritmo y sin presiones.',
    },
    {
      corta: '¿Cuánto gano?',
      rapida: '30% a 60%',
      pregunta: '¿Cuál es el porcentaje de ganancia?',
      respuesta:
        'Empezás como Experta con entre un 30% y un 60% de ganancia sobre tus ventas. Además, a medida que avanzás en la carrera comercial (como Líder de Grupo o Distribuidora), tus ganancias y beneficios aumentan.',
    },
    {
      corta: '¿Cuándo pago?',
      rapida: 'Al retirar',
      pregunta: '¿Cómo y cuándo se pagan los pedidos?',
      respuesta:
        'Los pedidos no se abonan por adelantado: se pagan directamente al momento de retirarlos por la distribuidora. De esta forma gestionás tus entregas de manera cómoda y segura.',
    },
    {
      corta: '¿Cuesta sumarme?',
      rapida: '$0',
      pregunta: '¿Tiene algún costo sumarme o inscribirme?',
      respuesta:
        'No, registrarte para recibir asesoramiento e iniciar tu emprendimiento es totalmente gratuito. Te acompañamos para que puedas empezar con inversión cero y sin riesgos.',
    },
    {
      corta: '¿Necesito experiencia?',
      rapida: 'No hace falta',
      pregunta: '¿Necesito tener experiencia previa en ventas?',
      respuesta:
        'Para nada. Te brindamos capacitación constante y el acompañamiento personalizado de nuestras líderes de equipo para que aprendas a tu ritmo y conozcas las mejores estrategias comerciales.',
    },
    {
      corta: '¿Cómo muestro?',
      rapida: 'Catálogo digital gratis',
      pregunta: '¿Cómo muestro los productos a mis clientes?',
      respuesta:
        'Contás con el catálogo digital y la tienda virtual gratis para compartir fácil y rápido por WhatsApp y redes sociales, además del catálogo impreso para vender de manera presencial.',
    },
    {
      corta: '¿Tengo horarios?',
      rapida: 'Vos los elegís',
      pregunta: '¿Tengo horarios fijos o compromisos de tiempo?',
      respuesta:
        'No, contás con flexibilidad horaria total. Vos manejás tus propios tiempos desde el celular y decidís cuánto tiempo dedicarle a tu negocio.',
    },
    {
      corta: '¿Y después?',
      rapida: 'Te escribimos',
      pregunta: '¿Qué pasa después de completar el formulario?',
      respuesta:
        'Una vez que dejes tus datos, una de nuestras líderes de Distribuidora Bellissima te va a contactar por teléfono o WhatsApp para darte la bienvenida, resolver tus dudas y explicarte cómo hacer tu primer encargo.',
    },
  ],
  chat: {
    nombre: 'Mary y Noe',
    estado: 'en línea',
    saludo: '¡Hola! Somos Mary y Noe 👋 Elegí una pregunta y te respondemos.',
    escribiendo: 'Escribiendo…',
    // Llega después de responder 3 preguntas
    cierre: '¿Querés que te contactemos? Completá el formulario y te escribimos 😊',
    cierreBoton: 'Ir al formulario',
    preguntasLabel: 'Preguntas',
    // Barra de "escribir mensaje" decorativa (no se puede escribir)
    placeholder: 'Elegí una pregunta 👇',
  },
  verTodas: 'Ver todas las respuestas',
  ocultarTodas: 'Ocultar las respuestas',
}

export const COMO_EMPEZAR = {
  // Lo que va entre ** lleva el subrayado a mano
  titulo: '¿Cómo **empezar**?',
  bajada: 'En 3 pasos simples.',
  pasos: [
    { titulo: 'Completá el formulario', texto: 'Dejanos tus datos: te lleva menos de un minuto.' },
    { titulo: 'Te contactamos por WhatsApp', texto: 'Una de nuestras líderes te contacta por WhatsApp para darte la bienvenida.' },
    { titulo: 'Hacés tu primer encargo', texto: 'Sin pedido mínimo ni inversión inicial.' },
  ],
  boton: 'Quiero empezar',
}

export const REDES = {
  titulo: '¡Conectemos!',
}

// Tienda (/tienda, /producto/:slug y el carrito). Los productos están en src/data/productos.js.
export const TIENDA = {
  // Pestaña del navegador y Google. Al título se le suma " | Distribuidora Bellissima".
  seo: {
    titulo: 'Tienda',
    descripcion:
      'Tienda online de Distribuidora Bellissima, Distribuidora Oficial Arbell. Elegí tus productos, armá tu pedido y coordinamos pago y entrega por WhatsApp.',
  },
  badge: 'Tienda online',
  // Lo que va entre ** lleva el subrayado a mano
  titulo: 'Nuestra **tienda**',
  bajada: 'Elegí tus productos, armá tu pedido y lo coordinamos por WhatsApp.',
  firma: '— Mary y Noe ♡',
  buscador: 'Buscá un producto',
  todas: 'Todas',
  // Primera pastilla de las líneas de una categoría
  todasLineas: 'Todas las líneas',
  limpiar: 'Limpiar filtros',
  // Debajo de cada precio (tarjetas, página del producto y carrito)
  notaPrecio: 'Precio de referencia · se confirma por WhatsApp',
  // Productos sin precio cargado: en lugar del precio y del botón de agregar
  consultarPrecio: 'Consultar precio',
  consultarWhatsapp: 'Consultar por WhatsApp',
  destacado: 'Destacado',
  agregar: 'Agregar',
  agregado: '¡Agregado!',
  // Botón de la tarjeta cuando el producto tiene variantes (se eligen en su página)
  elegirOpcion: 'Elegir opción',
  sinResultados: {
    titulo: 'No encontramos productos',
    texto: 'Probá con otra palabra o mirá todas las categorías.',
    boton: 'Ver todos los productos',
  },
  // Al final de la grilla y cuando la búsqueda no encuentra nada (catálogo de Mi Arbell y WhatsApp)
  masProductos: {
    pregunta: '¿No encontrás lo que buscás?',
    catalogo: 'Mirá el catálogo completo',
    o: 'o',
    whatsapp: 'consultanos por WhatsApp',
  },
  // Sin ningún producto con stock
  vacia: {
    titulo: 'Estamos renovando la tienda',
    texto: 'Mientras tanto, mirá el catálogo completo de Arbell o consultanos por WhatsApp.',
    catalogo: 'Ver el catálogo completo',
  },
  producto: {
    // Datos debajo del nombre (se muestran los que el producto tenga)
    familia: 'Familia olfativa',
    inspiradaEn: 'Inspirada en',
    presentacion: 'Presentación',
    // Lista de chips (ingredientes o atributos), para lectores de pantalla
    destacados: 'Destacados del producto',
    // Pirámide olfativa: cada nivel con su aclaración debajo
    notas: 'Pirámide olfativa',
    salida: 'Salida',
    salidaAyuda: 'Lo primero que se siente',
    corazon: 'Corazón',
    corazonAyuda: 'El alma del perfume',
    fondo: 'Fondo',
    fondoAyuda: 'Lo que perdura en la piel',
    // Bloque de componentes (suplementos): nombre y para qué sirve cada uno
    componentes: 'Componentes',
    elegirOpcion: 'Elegí una opción',
    faltaOpcion: 'Elegí una opción para agregarlo al carrito.',
    cantidad: 'Cantidad',
    agregar: 'Agregar al carrito',
    consulta: '¿Dudas? Consultanos por WhatsApp',
    relacionados: 'También en',
    sinStock: 'Sin stock por ahora',
    sinStockTexto: 'Este producto se agotó. Escribinos y te contamos las opciones.',
    sinStockBoton: 'Consultar por WhatsApp',
  },
  carrito: {
    titulo: 'Tu pedido',
    vacio: 'Tu carrito está vacío',
    vacioTexto: 'Elegí tus productos en la tienda y armá tu pedido.',
    verTienda: 'Ver la tienda',
    pedir: 'Hacer pedido por WhatsApp',
    coordinamos: 'Coordinamos pago y entrega por WhatsApp',
    seguir: 'Seguir comprando',
    vaciar: 'Vaciar carrito',
    sinStock: 'Sin stock por ahora · no va en el pedido',
    total: 'Total',
  },
  // Mensaje de WhatsApp con el pedido (lo arma src/lib/pedido.js)
  mensaje: {
    saludo: '¡Hola! Quiero hacer este pedido desde la tienda web:',
    variante: 'Variante',
    cantidad: 'Cantidad',
    subtotal: 'Subtotal',
    total: 'Total',
    cierre: 'Sé que los precios son de referencia. ¿Me confirman y coordinamos pago y entrega?',
  },
  noEncontrado: {
    pagina: 'No encontramos esta página',
    producto: 'No encontramos este producto',
    texto: 'Puede que el link esté mal escrito o que el producto ya no esté en la tienda.',
    tienda: 'Ir a la tienda',
    inicio: 'Volver al inicio',
  },
  error: {
    titulo: 'No pudimos cargar la tienda',
    texto: 'Revisá tu conexión y probá de nuevo.',
    boton: 'Reintentar',
  },
}

export const FOOTER = {
  bajada: 'Belleza y bienestar • Arbell',
  links: {
    tienda: 'Tienda',
    catalogoArbell: 'Catálogo completo Arbell',
    catalogo: 'Catálogo vigente',
    contacto: 'Contacto',
  },
  copyright: 'Distribuidora Bellissima · Distribuidora Oficial de Arbell',
}
