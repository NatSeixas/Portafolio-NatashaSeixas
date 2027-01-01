/* =====================================================================
   INSTAFOLIO — MARCAS
   Este archivo se puede editar a mano o desde editor.html
   (el editor descarga una versión nueva de este mismo archivo).
   ===================================================================== */

/* Cada marca abre su "universo": un arco con sus proyectos y, en el centro,
   el resumen de lo que hiciste con ella.

   Campos de la marca:
     nombre, color, categoria, especialidades, resumen (texto del centro),
     logo: 'images/logos/upper.png'  → se ve en el feed, centrado sobre el color de la marca
     fondo: '#ffffff'                → (opcional) fondo de la tarjeta del feed
     y los datos del caso completo: descripcion, contexto, reto,
     participacion, proceso, solucion, resultados, herramientas, enlaces.

   Cada proyecto (tarjeta del arco):
     { tipo, titulo, descripcion,
       portada: 'images/x.jpg',                   → imagen de la tarjeta
       piezas: ['images/a.png', 'images/b.png'],  → imágenes que se pasan en carrusel
       url: 'https://www.instagram.com/reel/…',   → se previsualiza solo (Instagram, TikTok o YouTube)
       embed: '…',                                → (opcional) dirección de previsualización
       enlace: { texto, url },                    → botón extra
       canal: 'whatsapp',                         → muestra las piezas en su contexto: whatsapp, inapp, mailing o rollup
       pais: 'ec',                                → bandera: ec, co, do, pe o br
       sinVistaPrevia: true,                      → si la cuenta no deja incrustar el post: muestra la portada con el link
       portadaDetalle: 'images/x.jpg',            → (opcional) portada vertical para ese caso
       resultado: 'texto libre de resultado',
       metricas: { vistas, likes, comentarios, compartidos, guardados } → se ven en la tarjeta y en el detalle
       transcripcion: 'texto…'                    → para cuñas, menciones o guiones (una línea por renglón;
                                                    lo que va entre paréntesis sale como acotación)
       notificaciones: [{ titulo, texto }] }       → para proyectos tipo Push  */

(window.INSTAFOLIO = window.INSTAFOLIO || {}).marcas = [
  {
    id: 'upper',
    nombre: 'Upper',
    logo: 'images/logos/upper-oscuro.png',
    color: '#CDF5A3',
    categoria: 'Copywriting',
    especialidades: ['Redacción', 'Guiones', 'Social media', 'Notificaciones push'],
    portada: 'images/img_017.png',
    resumen: 'Carruseles, guiones, landing pages, mailing, banners y notificaciones push para Ecuador, Colombia, República Dominicana, Perú y Brasil.',
    descripcion: 'Servicio de courier que ofrece casilleros en Miami y Madrid, facilitando las compras en tiendas del extranjero y su entrega en Ecuador, Colombia, República Dominicana, Perú y Brasil.',
    contexto: 'En un inicio, la marca carecía de una personalidad definida y una voz propia en redes sociales. Su contenido estaba enfocado principalmente en la venta, dejando en segundo plano la generación de valor para su comunidad. Además, existía una necesidad de educar y orientar a los usuarios, ya que muchos tenían dudas sobre el servicio y percibían la importación como un proceso complejo, especialmente quienes compraban en el extranjero por primera vez.',
    reto: '',
    cargo: 'Redactora creativa',
    periodo: 'Febrero de 2025 a la actualidad',
    participacion: [
      'Investigación de tendencias, elaboración de reportes y análisis de métricas para la optimización de la estrategia de contenidos.',
      'Conceptualización y redacción de carruseles educativos y de humor, adaptados a los mercados de Ecuador, Colombia y República Dominicana.',
      'Redacción de guiones audiovisuales para comunicar ofertas, novedades del servicio y tutoriales que faciliten la experiencia del usuario.',
      'Creación y actualización de landing pages para la difusión de ofertas y eventos comerciales.',
      'Redacción de notificaciones push in-app para campañas estacionales, como Navidad y Carnaval, así como alertas de vuelos y recordatorios relacionados con el servicio.',
      'Desarrollo de guiones para colaboraciones con influencers y creadores de contenido, alineados con los objetivos de comunicación, la personalidad de la marca y el estilo de cada creador.',
      'Redacción de mailing, mensajes de WhatsApp, banners y pop-ups in-app.',
      'Desarrollo de campañas creativas para fechas clave, como el Día de la Madre, Black Friday y Navidad, en coordinación con los equipos de diseño y producción.'
    ],
    proceso: '[Proceso creativo: cómo llegaste a las ideas]',
    solucion: '[Solución desarrollada: qué propusiste y por qué funcionó]',
    resultados: [
      { valor: '399', etiqueta: 'likes en el post de Amazon Tax Free' },
      { valor: '173', etiqueta: 'veces compartido ese mismo post' },
      { valor: '422', etiqueta: 'vistas orgánicas en Upper Tips Colombia' },
      { valor: '98', etiqueta: 'likes en la guía con el Michiprofesor' }
    ],
    herramientas: ['Claude', 'Canva'],
    enlaces: [{ texto: 'Instagram Upper Ecuador', url: 'https://www.instagram.com/upper.ec' }],
    proyectos: [
      {
        tipo: 'Carrusel',
        titulo: 'Nuestra bodega en Miami ahora es Amazon Tax Free',
        portada: 'images/img_017.png',
        piezas: ['images/img_017.png', 'images/img_018.png', 'images/img_019.png'],
        descripcion: 'Carrusel de lanzamiento de un nuevo beneficio: la bodega Amazon Tax Free en Miami. Copy persuasivo con la comparativa "Con Tax vs Sin Tax".',
        enlace: { texto: 'Ver la cuenta', url: 'https://www.instagram.com/upper.ec' },
        metricas: { likes: 399, comentarios: 35, compartidos: 173 },
        pais: 'ec'
      },
      {
        tipo: 'Carrusel',
        titulo: 'Guía rápida para comprar afuera',
        portada: 'images/img_002.png',
        piezas: [
          'images/img_002.png',
          'images/img_003.png',
          'images/img_004.png',
          'images/img_005.png',
          'images/img_006.png',
          'images/img_007.png',
          'images/img_008.png',
          'images/img_009.png'
        ],
        descripcion: 'Carrusel educativo de 8 slides con el personaje "Michiprofesor": información técnica del proceso de compra internacional convertida en contenido entretenido y en formato meme.',
        enlace: { texto: 'Ver la cuenta', url: 'https://www.instagram.com/upper.ec' },
        metricas: { likes: 98 },
        pais: 'ec'
      },
      {
        tipo: 'Carrusel',
        titulo: '¿Quién sufre más? Amazon Prime Day',
        portada: 'images/img_010.png',
        piezas: [
          'images/img_010.png',
          'images/img_011.png',
          'images/img_012.png',
          'images/img_013.png',
          'images/img_014.png',
          'images/img_015.png',
          'images/img_016.png'
        ],
        descripcion: 'Carrusel de 7 slides con humor y memes virales para comunicar tips de compra durante Amazon Prime Day.',
        enlace: { texto: 'Ver la cuenta', url: 'https://www.instagram.com/upper.ec' },
        metricas: { likes: 65 },
        pais: 'ec'
      },
      {
        tipo: 'Carrusel',
        titulo: 'Cosas que parecen caras, pero cuestan menos de lo que crees',
        portada: 'images/ec_cosascaras.jpg',
        url: 'https://www.instagram.com/p/De-WPmekUzf/',
        descripcion: 'Carrusel con productos que se ven lujosos y se consiguen a buen precio en Estados Unidos para traerlos con el casillero de Upper.',
        pais: 'ec',
        metricas: { likes: 122, comentarios: 285 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Eso si ke no: tarifas Upper RD',
        portada: 'images/img_020.png',
        piezas: ['images/img_020.png', 'images/img_021.png', 'images/img_022.png', 'images/img_023.png'],
        descripcion: 'Carrusel de 4 slides adaptado al mercado dominicano, con el meme del axolote, para comunicar las tarifas de Upper RD desde USA y España de forma divertida y directa.',
        enlace: { texto: 'Ver la cuenta', url: 'https://www.instagram.com/upper_do' },
        pais: 'do',
        metricas: { likes: 8 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Compra tenis originales más baratos',
        portada: 'images/img_024.png',
        piezas: [
          'images/img_024.png',
          'images/img_025.png',
          'images/img_026.png',
          'images/img_027.png',
          'images/img_028.png'
        ],
        descripcion: 'Carrusel de 5 slides para Upper Tips Colombia con tips para comprar tenis originales hasta un 70% más baratos desde el extranjero.',
        enlace: { texto: 'Ver la cuenta', url: 'https://www.instagram.com/upper_co' },
        metricas: { vistas: 422, likes: 7, comentarios: 2 },
        pais: 'co'
      },
      {
        tipo: 'Landing',
        titulo: 'Sorprende a Papá con un regalo inesperado',
        portada: '',
        descripcion: 'Landing page para el Día del Padre 2025 con 5 perfiles de papá (tecnológico, manualidades, futbolero, fashionista y coleccionista) y descuentos reales de hasta 80% en Amazon, Nordstrom Rack y tiendas internacionales. Copy persuasivo con CTA integrados y links directos a las tiendas.',
        enlace: {
          texto: 'Ver la landing en vivo',
          url: 'https://upper.com.ec/info/sorprende-a-papa-con-un-regalo-inesperado'
        },
        pais: 'ec'
      },
      {
        tipo: 'Push',
        titulo: 'Notificaciones in-app',
        portada: '',
        descripcion: 'Notificaciones para la app de Upper adaptadas a fechas clave: Navidad, Carnaval, alertas de vuelo y recordatorios de acción. Copy breve, directo y con emojis estratégicos para aumentar la tasa de apertura.',
        notificaciones: [
          {
            titulo: '¡Embarca antes del viernes y ten tus compras para Navidad! 🎄',
            texto: 'Asegura que lleguen a tiempo para las fiestas embarcando ahora en la app.'
          },
          {
            titulo: 'Completa tus datos y recibe tus compras a tiempo 📦',
            texto: 'Actualiza tu información de identidad en la app y recibe tus pedidos sin demoras.'
          },
          {
            titulo: 'La aerolínea modificó tu vuelo ✈️',
            texto: 'Revisa aquí los detalles actualizados de tu embarque.'
          },
          {
            titulo: 'La Navidad viene con descuentazos 🎄✨',
            texto: 'Después de cenar caza las mejores ofertas navideñas. Encuéntralas aquí 👆👀'
          },
          {
            titulo: '¡Trajes de baño y accesorios desde $5! 👙☀️',
            texto: 'Aprovecha las ofertas, y envíalas a tu casillero para ahorrar más en este carnaval. 📦'
          }
        ]
      },
      {
        tipo: 'WhatsApp',
        titulo: 'Banners para mensajes de WhatsApp',
        portada: 'images/up_p_whatsapp.jpg',
        canal: 'whatsapp',
        piezas: ['images/up_wa_2libras.jpg', 'images/up_wa_primerenvio.jpg', 'images/up_wa_abandono.jpg'],
        descripcion: 'Banners que acompañan los mensajes de WhatsApp: libras de regalo, primer envío gratis y recordatorio de pago para evitar el abandono del paquete.'
      },
      {
        tipo: 'In-app',
        titulo: 'Banners dentro de la app',
        portada: 'images/up_p_inapp.jpg',
        canal: 'inapp',
        piezas: ['images/up_inapp_ofertones.jpg', 'images/up_inapp_bigdeal.jpg'],
        descripcion: 'Banners para la app de Upper: selección de ofertas y preparación para los Amazon Prime Big Deal Days.'
      },
      {
        tipo: 'Mailing',
        titulo: 'Descuentos por el fin de temporada',
        portada: 'images/up_p_mailing.jpg',
        canal: 'mailing',
        piezas: ['images/up_mailing.jpg'],
        descripcion: 'Correo con las rebajas de fin de temporada en Estados Unidos: productos seleccionados por tienda, datos del casillero en Miami y beneficios de traer las compras con Upper.'
      },
      {
        tipo: 'Roll up',
        titulo: 'Trae tus compras del extranjero con Upper',
        portada: 'images/up_p_rollup.jpg',
        canal: 'rollup',
        piezas: ['images/up_rollup.jpg'],
        descripcion: 'Roll up con el código UPPER10, que da 10 USD gratis en el primer pedido, y un QR para descargar la app.',
        pais: 'ec'
      },
      {
        tipo: 'Guion',
        titulo: 'No le tengas miedo al arancel',
        portada: 'images/ec_reel_arancel.jpg',
        url: 'https://www.instagram.com/reel/DdZ9J5Pujxu/',
        descripcion: 'Guion educativo con humor y un truquito para el arancel.',
        pais: 'ec',
        metricas: { likes: 357, comentarios: 158 }
      },
      {
        tipo: 'Guion',
        titulo: 'Chisme es chisme: Día del Padre',
        portada: 'images/ec_reel_diadelpadre.jpg',
        url: 'https://www.instagram.com/reel/DY3B_mPOY6L/',
        descripcion: 'Guion en formato chisme para impulsar las compras por el Día del Padre.',
        pais: 'ec',
        metricas: { likes: 165, comentarios: 10 }
      },
      {
        tipo: 'Guion',
        titulo: 'Camarón que se duerme… AirPods 5',
        portada: 'images/ec_reel_airpods.jpg',
        url: 'https://www.instagram.com/reel/DdcHIDDy1WQ/',
        descripcion: 'Guion de lanzamiento que usa un dicho popular para vender los AirPods 5.',
        pais: 'ec',
        metricas: { likes: 79 }
      },
      {
        tipo: 'Guion',
        titulo: 'Dónde conseguir zapatos de marca desde $21',
        portada: 'images/ec_zapatos.jpg',
        url: 'https://www.instagram.com/reel/DfYJHWtSP3e/',
        descripcion: 'Guion con datos para comprar zapatos de marca en oferta, con opciones para toda la familia.',
        pais: 'ec',
        metricas: { likes: 947, comentarios: 381 }
      },
      {
        tipo: 'Guion',
        titulo: 'Ahorra hasta $600 en Black Friday con este truco',
        portada: 'images/ec_blackfriday.jpg',
        url: 'https://www.instagram.com/reel/DficSnKOEwN/',
        descripcion: 'Guion para preparar las compras de Black Friday e invitar a crear el casillero en Miami.',
        pais: 'ec',
        metricas: { likes: 362, comentarios: 186 }
      },
      {
        tipo: 'Guion',
        titulo: 'Octubre es el mejor mes para comprar',
        portada: 'images/ec_octubre.jpg',
        url: 'https://www.instagram.com/reel/DeiDN8ERlpc/',
        descripcion: 'Guion informativo sobre las ofertas de octubre para comprar en Estados Unidos.',
        pais: 'ec',
        metricas: { likes: 303, comentarios: 398 }
      },
      {
        tipo: 'Guion',
        titulo: 'New Balance originales por menos de $50',
        portada: 'images/ec_newbalance.jpg',
        url: 'https://www.instagram.com/reel/DgdpdybxlRe/',
        descripcion: 'Guion que cuenta dónde encontrar New Balance al mejor precio durante el Cyber Week.',
        pais: 'ec',
        metricas: { likes: 156, comentarios: 73 }
      },
      {
        tipo: 'Guion',
        titulo: 'La atraparon haciendo compras en medio de la reunión',
        portada: 'images/ec_reunion.jpg',
        url: 'https://www.tiktok.com/@upper_ec/video/7715216023078735122',
        descripcion: 'Guion de humor para TikTok sobre comprar en línea durante una reunión de trabajo.',
        sinVistaPrevia: true,
        portadaDetalle: 'images/ec_reunion_vertical.jpg',
        pais: 'ec',
        metricas: { vistas: 33500, likes: 259, comentarios: 14, compartidos: 99, guardados: 16 }
      },
      {
        tipo: 'Guion',
        titulo: 'Podría besar a la persona que me enseñó esto',
        portada: 'images/ec_besar.jpg',
        url: 'https://www.tiktok.com/@upper_ec/video/7706368467162696978',
        descripcion: 'Guion para TikTok sobre las compras de Black Friday.',
        sinVistaPrevia: true,
        portadaDetalle: 'images/ec_besar_vertical.jpg',
        pais: 'ec',
        metricas: { vistas: 14900, likes: 365, comentarios: 16, compartidos: 88, guardados: 318 }
      },
      {
        tipo: 'Guion',
        titulo: 'El taxista que me preguntó dónde comprar unos zapatos',
        portada: 'images/ec_taxista.jpg',
        url: 'https://www.tiktok.com/@upper_ec/video/7704826691822177588',
        descripcion: 'Guion para TikTok que parte de una anécdota: un taxista pregunta dónde comprar unos zapatos para su hija.',
        sinVistaPrevia: true,
        portadaDetalle: 'images/ec_taxista_vertical.jpg',
        pais: 'ec',
        metricas: { vistas: 9378, likes: 281, comentarios: 2, compartidos: 7, guardados: 36 }
      },
      {
        tipo: 'Guion',
        titulo: 'La mamá más jevi',
        portada: 'images/rd_reel_mamajevi.jpg',
        url: 'https://www.instagram.com/reel/DXfhNd6DM7r/',
        descripcion: 'Guion de humor en colaboración con la creadora dominicana @mashaperoyeloso.',
        pais: 'do',
        metricas: { likes: 62197, comentarios: 84 }
      },
      {
        tipo: 'Guion',
        titulo: 'Black Friday: New Balance 530',
        portada: 'images/img_040.png',
        url: 'https://www.tiktok.com/@upper_do/video/7577937914789760268',
        sinVistaPrevia: true,
        portadaDetalle: 'images/rd_blackfriday_vertical.jpg',
        descripcion: 'Guion para influencer femenina sobre compras internacionales.',
        pais: 'do',
        metricas: { vistas: 12400, likes: 166, comentarios: 13, compartidos: 6, guardados: 16 }
      },
      {
        tipo: 'Guion',
        titulo: '$5+IVA por libra',
        portada: 'images/img_041.png',
        url: 'https://www.instagram.com/reel/DT1KXSkCdZ5/',
        descripcion: 'Guion informativo con vocero para explicar las tarifas.',
        pais: 'co',
        metricas: { likes: 21 },
        sinVistaPrevia: true
      },
      {
        tipo: 'Guion',
        titulo: '¿Todavía no tienes la MacBook Neo?',
        portada: 'images/co_reel_macbook.jpg',
        url: 'https://www.instagram.com/reel/DdKqnr9JwJY/',
        descripcion: 'Guion de tecnología: dónde conseguir la MacBook Neo al mejor precio y traerla con Upper.',
        pais: 'co',
        metricas: { likes: 804, comentarios: 259 },
        sinVistaPrevia: true
      },
      {
        tipo: 'Guion',
        titulo: 'Upper llega a Brasil',
        portada: 'images/br_reel_lanzamiento.jpg',
        url: 'https://www.instagram.com/reel/DbHHL3GCqvL/',
        descripcion: 'Guion para anunciar el lanzamiento de Upper en Brasil, explicando de forma clara, sencilla y concreta qué es Upper, cómo funciona y cómo facilita las compras internacionales.',
        pais: 'br',
        metricas: { likes: 427, comentarios: 18 }
      },
      {
        tipo: 'Guion',
        titulo: 'Unboxing',
        portada: 'images/br_reel_unboxing.jpg',
        url: 'https://www.instagram.com/reel/DdH78flCpek/',
        descripcion: 'Guion que muestra los productos que se pueden traer con Upper, con una comparativa de precios entre Estados Unidos y Brasil para evidenciar el ahorro.',
        pais: 'br',
        metricas: { likes: 148 }
      },
      {
        tipo: 'Guion',
        titulo: '¿Pagar más por lo mismo?',
        portada: 'images/pe_reel_pagarmas.jpg',
        url: 'https://www.instagram.com/reel/Db9KTFrirnD/',
        descripcion: 'Guion que evidencia la diferencia de precios entre Perú y el extranjero, y cómo el casillero de Upper en Miami permite ahorrar y recibir las compras en menos de 10 días.',
        pais: 'pe',
        metricas: { likes: 27, comentarios: 4 },
        sinVistaPrevia: true
      },
      {
        tipo: 'Guion',
        titulo: '¡No pagues el doble en Perú!',
        portada: 'images/pe_reel_eldoble.jpg',
        url: 'https://www.instagram.com/reel/DbtukLUvNUa/',
        descripcion: 'Guion que invita a dejar de pagar el doble en Perú, explicando cómo comprar en tiendas extranjeras y traer los productos con Upper en un máximo de 10 días.',
        pais: 'pe',
        metricas: { likes: 27, comentarios: 4 },
        sinVistaPrevia: true
      }
    ]
  },
  {
    id: 'la-ganga',
    nombre: 'La Ganga',
    logo: 'images/logos/la-ganga.png',
    color: '#0046BF',
    categoria: 'Campañas y redacción creativa',
    especialidades: ['Copywriting', 'Social media', 'Vallas', 'Radio'],
    portada: 'images/img_029.jpg',
    resumen: 'Copys para redes, vallas y cuñas de radio en campañas como Black Days, "Toda excusa es válida" y la Navidad.',
    descripcion: 'La Ganga es una cadena de retail ecuatoriana especializada en la comercialización de electrodomésticos, tecnología, muebles y artículos para el hogar, con presencia física y digital a nivel nacional.',
    contexto: '',
    reto: '[Reto creativo]',
    participacion: [
      'Conceptualización y desarrollo creativo de campañas publicitarias.',
      'Redacción de copys para redes sociales, con especial énfasis en carruseles.',
      'Redacción de textos publicitarios para vallas, banners y otros formatos de comunicación visual.',
      'Redacción de guiones para cuñas radiales y menciones publicitarias en radio.'
    ],
    proceso: '[Proceso creativo]',
    solucion: '[Solución desarrollada]',
    resultados: [],
    herramientas: ['[Confirmar herramientas]'],
    enlaces: [{ texto: 'Instagram La Ganga', url: 'https://www.instagram.com/lagangaec' }],
    proyectos: [
      {
        tipo: 'Carrusel',
        titulo: '2024 Wrapped',
        portada: 'images/lg_wrapped.jpg',
        url: 'https://www.instagram.com/p/DEGa4IUphOK/',
        descripcion: 'Carrusel de cierre de año al estilo "Wrapped": 65.472 minutos respondiendo "¿precio?" en publicaciones donde el precio ya estaba visible, 2.135 posteos sobre cómo sacar la Crediganga y el mensaje favorito del año, "¿Qué viene con música?". Cierra invitando al GangaTon.',
        metricas: { likes: 93, comentarios: 10, compartidos: 21 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Debí aprovechar más promos',
        portada: 'images/lg_debiaprovechar.jpg',
        url: 'https://www.instagram.com/p/DElJ5PGJBm6/',
        descripcion: 'Copys creativos con storytelling de humor y referencias culturales como Bad Bunny para conectar con la audiencia.',
        metricas: { likes: 1044, comentarios: 30, compartidos: 160 },
        enlace: { texto: 'Ver la cuenta', url: 'https://www.instagram.com/lagangaec' }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Black Days: "Toda excusa es válida"',
        portada: 'images/lg_todaexcusa.jpg',
        url: 'https://www.instagram.com/p/DCNSvcWp6tV/',
        descripcion: 'Carrusel de Black Days donde cada producto trae su excusa para estrenar: "Esta refri sí madura bien los aguacates", "Esta cocina sí le da envidia a las visitas" y "Con esta moto sí llego puntual".',
        metricas: { likes: 22 }
      },
      {
        tipo: 'Copys',
        titulo: 'Ganga Semanal',
        portada: 'images/lg_gangasemanal.jpg',
        url: 'https://www.instagram.com/p/DE8SxTHpJ3z/',
        descripcion: 'Post de la Ganga Semanal con el copy "Mándale este post a tu tía que siempre manda cosas de Piolín, para que no se olvide de aprovechar la Ganga Semanal."',
        metricas: { likes: 23 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Crediganga en pocos pasos',
        portada: 'images/lg_crediganga.jpg',
        url: 'https://www.instagram.com/p/DAeU-WTJXAx/',
        descripcion: 'Carrusel que explica cómo sacar la Crediganga para llevarse un generador "sin que tu billetera sufra", paso a paso y "sin drama ni letras chiquitas".',
        metricas: { likes: 27 }
      },
      {
        tipo: 'Carrusel',
        titulo: '3 consejos para cuidar tus electrodomésticos ante los apagones',
        portada: 'images/lg_apagones.jpg',
        url: 'https://www.instagram.com/p/DARNQcRpH3I/',
        descripcion: 'Carrusel de Ganga Tips con consejos para proteger los electrodomésticos durante los apagones y prolongar su vida útil.',
        metricas: { likes: 22 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Cuando te ponen muchos peros',
        portada: 'images/lg_credito.jpg',
        url: 'https://www.instagram.com/p/C9nt7huJfSj/',
        descripcion: 'Carrusel en formato meme: "cuando solicitas un crédito en otro almacén y te ponen muchos peros", para mostrar lo fácil que es el crédito en La Ganga.',
        metricas: { likes: 21 }
      },
      {
        tipo: 'Valla',
        titulo: 'En la cena imperfecta',
        portada: 'images/lg_vallas.jpg',
        piezas: ['images/lg_vallas.jpg', 'images/lg_valla_hambre.jpg', 'images/lg_valla_pavo.jpg'],
        descripcion: 'Copys para vallas de la campaña navideña: mensajes cortos, impactantes y adaptados al formato exterior.'
      },
      {
        tipo: 'Cuña',
        titulo: 'Cuña: "Toda excusa es válida"',
        portada: '',
        descripcion: 'Cuña radial para la campaña Black Days "Toda excusa es válida", con storytelling de humor y una llamada a la acción clara.',
        transcripcion: '(Sonido de olla de presión)\nSi hace que tu olla grite de estrés\nSi hace que el arroz te quede sopudo\nSi no te gusta como hace que se vea tu reflejo en el horno o si te da malas vibras\n¡Cámbiala! Con La ganga, toda excusa es válida para cambiar tu cocina ¡Comprobado!'
      },
      {
        tipo: 'Mención',
        titulo: 'Mención: "Toda excusa es válida"',
        portada: '',
        descripcion: 'Mención radial para la campaña Black Days "Toda excusa es válida".',
        transcripcion: 'Si tu televisor hace que pasen muchos comerciales. Cámbialo por una Tv Nanocell LG de 86 pulgadas en Los Ganga Black Days a $1987. Solo en La ganga ¡Comprobado!'
      }
    ]
  },
  {
    id: 'junta-beneficencia',
    nombre: 'Junta de Beneficencia de Guayaquil',
    logo: 'images/logos/junta-beneficencia.png',
    color: '#015488',
    categoria: 'Guiones y carruseles',
    especialidades: ['Guiones', 'Redacción', 'Social media', 'Divulgación'],
    portada: 'images/jbg_escuchados.jpg',
    resumen: 'Guiones y carruseles para la Junta de Beneficencia de Guayaquil sobre salud, educación, deporte, hogares e inclusión.',
    descripcion: 'Organización ecuatoriana sin fines de lucro que nació en Guayaquil en 1888. Ofrece programas de salud, educación, inclusión y protección social en todo el país.',
    contexto: 'Contenido para el Instagram de la Junta de Beneficencia de Guayaquil, sobre sus hospitales, instituciones educativas, hogares y programas sociales.',
    reto: 'Convertir información sobre salud, educación e inclusión en contenido accesible y dinámico para redes sociales.',
    participacion: [
      'Guiones de videos sobre salud mental, desnutrición crónica infantil, deporte y el Día Internacional de la Beneficencia.',
      'Carruseles y publicaciones sobre salud, educación, deporte, hogares e inclusión.'
    ],
    proceso: '[Proceso creativo]',
    solucion: '[Solución desarrollada]',
    resultados: [],
    herramientas: ['[Confirmar herramientas]'],
    enlaces: [
      {
        texto: 'Instagram Junta de Beneficencia',
        url: 'https://www.instagram.com/juntadebeneficencia.ec'
      }
    ],
    proyectos: [
      {
        tipo: 'Post',
        titulo: 'Ayudar a que se sientan escuchados es la gran obra',
        portada: 'images/jbg_escuchados.jpg',
        url: 'https://www.instagram.com/p/DG_-TBRMGRM/',
        descripcion: 'Publicación sobre los Chalecos Azules, que recorren el país para identificar necesidades y llevar soluciones en salud, alimentación e inclusión social.',
        metricas: { likes: 49 }
      },
      {
        tipo: 'Carrusel',
        titulo: '¡Creemos en el potencial de nuestros jóvenes!',
        portada: 'images/jbg_jovenes.jpg',
        url: 'https://www.instagram.com/p/DFQaCRypky9/',
        descripcion: 'Carrusel sobre el deporte como oportunidad para jóvenes de sectores vulnerables.',
        metricas: { likes: 84 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Conoce cómo transformamos vidas en el sector Hogares',
        portada: 'images/jbg_hogares.jpg',
        url: 'https://www.instagram.com/p/DDzyX8-SvDh/',
        descripcion: 'Carrusel sobre los hogares de la Junta: un entorno seguro y de respeto, con cuidado y atención para cada persona.',
        metricas: { likes: 30 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Descubre el impacto de nuestro programa Juntando Sueños',
        portada: 'images/jbg_juntandosuenos.jpg',
        url: 'https://www.instagram.com/p/DCKXjOgyRfF/',
        descripcion: 'Carrusel sobre el programa que lleva atención integral a niños y adolescentes en 85 casas de acogida del país.',
        metricas: { likes: 63 }
      },
      {
        tipo: 'Guion',
        titulo: 'Instituto de Neurociencias: Día de la Salud Mental',
        portada: 'images/jbg_neurociencias.jpg',
        url: 'https://www.instagram.com/reel/DA842O_uQwH/',
        descripcion: 'Guion del video sobre la atención especializada en salud mental del Instituto de Neurociencias.',
        metricas: { likes: 197 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'El 31% de personas con discapacidad registradas en el CONADIS viven en la pobreza',
        portada: 'images/jbg_inclusion.jpg',
        url: 'https://www.instagram.com/p/DAHJho7yXSz/',
        descripcion: 'Carrusel que parte de un dato del CONADIS para hablar de inclusión y de las herramientas que entrega la Junta.',
        metricas: { likes: 35 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'En enero de 2024, la tasa de desempleo juvenil en Ecuador fue del 9,0%',
        portada: 'images/jbg_educacion.jpg',
        url: 'https://www.instagram.com/p/C_oimhwyYT7/',
        descripcion: 'Carrusel que parte de un dato del INEC para contar cómo las instituciones educativas de la Junta preparan a los jóvenes para el mundo laboral.',
        metricas: { likes: 254, comentarios: 8 }
      },
      {
        tipo: 'Carrusel',
        titulo: '3 razones por las que el Hospital Alfredo G. Paulson es el más completo del país',
        portada: 'images/jbg_paulson.jpg',
        url: 'https://www.instagram.com/p/C_B6O4_y51v/',
        descripcion: 'Carrusel sobre el Hospital de Especialidades Alfredo G. Paulson.',
        metricas: { likes: 83 }
      },
      {
        tipo: 'Guion',
        titulo: 'Los sueños de nuestros niños y jóvenes no conocen límites',
        portada: 'images/jbg_deportes.jpg',
        url: 'https://www.instagram.com/reel/C-syn0_PonI/',
        descripcion: 'Guion del video sobre los niños y jóvenes del área de deportes de la Junta.',
        metricas: { likes: 1038, comentarios: 2 }
      },
      {
        tipo: 'Guion',
        titulo: 'Brigadas contra la desnutrición crónica infantil',
        portada: 'images/jbg_desnutricion.jpg',
        url: 'https://www.instagram.com/reel/C9x_zaSyGgy/',
        descripcion: 'Guion del video sobre las brigadas que llegan cada mes a Sinchal, Barcelona y Loma Alta.',
        metricas: { likes: 91 }
      },
      {
        tipo: 'Guion',
        titulo: 'Día Internacional de la Beneficencia',
        portada: 'images/jbg_beneficencia.jpg',
        url: 'https://www.instagram.com/reel/C_ig5s9OryW/',
        descripcion: 'Guion del video por el Día Internacional de la Beneficencia, sobre el legado de más de un siglo de la Junta.',
        metricas: { likes: 161 }
      }
    ]
  },
  {
    id: 'ecuasuiza',
    nombre: 'EcuaSuiza Seguros',
    logo: 'images/logos/ecuasuiza.png',
    color: '#01A453',
    categoria: 'Landing page y contenido para redes',
    especialidades: ['Copywriting', 'Landing page', 'Guiones', 'Social media', 'Publicidad'],
    portada: 'images/ecuasuiza_landing_portada.jpg',
    resumen: 'Copy de la landing de seguros hipotecarios con BIESS y contenido para redes sobre seguros, asistencia vehicular, seguridad laboral y tecnología.',
    descripcion: 'Compañía de Seguros Ecuatoriano Suiza, aseguradora con sede en Guayaquil. En 2025 se integró con Seguros Equinoccial para formar Equisuiza.',
    contexto: 'Landing page de seguros hipotecarios en alianza con BIESS.',
    reto: '[Reto creativo]',
    participacion: [
      'Copy completo de la landing de seguros hipotecarios, con estructura orientada a conversión y lenguaje cercano.',
      'Guiones de videos sobre tecnología, inteligencia artificial y tendencias del sector asegurador.',
      'Carruseles y publicaciones sobre seguros, asistencia vehicular, seguridad laboral y energías limpias.'
    ],
    proceso: '[Proceso creativo]',
    solucion: '[Solución desarrollada]',
    resultados: [],
    herramientas: ['[Confirmar herramientas]'],
    enlaces: [],
    proyectos: [
      {
        tipo: 'Landing',
        titulo: 'Seguros hipotecarios con BIESS',
        portada: 'images/ecuasuiza_landing_portada.jpg',
        piezas: ['images/ecuasuiza_landing.jpg'],
        descripcion: 'Copy completo para la landing de seguros hipotecarios, con estructura orientada a conversión y lenguaje cercano al usuario.'
      },
      {
        tipo: 'Carrusel',
        titulo: 'Solo el 40% de las empresas ecuatorianas tiene un programa integral de seguridad y salud ocupacional',
        portada: 'images/ecuasuiza_seguridad.jpg',
        url: 'https://www.instagram.com/p/DGRMQJyRRPc/',
        descripcion: 'Carrusel que parte de un dato del IESS para hablar de seguridad laboral en Ecuador.',
        metricas: { likes: 7 }
      },
      {
        tipo: 'Carrusel',
        titulo: '¿Cuánto falta para llegar?',
        portada: 'images/ecuasuiza_feriado.jpg',
        url: 'https://www.instagram.com/p/DGvuChgRdxY/',
        descripcion: 'Carrusel para el feriado de Carnaval sobre Suiza Móvil Plus y su asistencia vial y legal en viajes.',
        metricas: { likes: 21 }
      },
      {
        tipo: 'Guion',
        titulo: '2025: el año cuántico',
        portada: 'images/ecuasuiza_cuantico.jpg',
        url: 'https://www.instagram.com/reel/DGg5HIkMMJG/',
        descripcion: 'Guion del video sobre la computación cuántica y sus avances en sectores como la banca, la energía y la medicina.',
        metricas: { likes: 2 }
      },
      {
        tipo: 'Guion',
        titulo: '3 herramientas gratuitas de inteligencia artificial',
        portada: 'images/ecuasuiza_ia.jpg',
        url: 'https://www.instagram.com/reel/DDiFJjKxHhJ/',
        descripcion: 'Guion del video con tres herramientas gratuitas de inteligencia artificial para analizar los datos de una empresa.',
        metricas: { likes: 10 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Con Suiza Móvil Plus, las 24 horas del día puedes acceder a asistencia vehicular',
        portada: 'images/ecuasuiza_suizamovil.jpg',
        url: 'https://www.instagram.com/p/DAWSVa7x3uo/',
        descripcion: 'Carrusel sobre la asistencia para vehículos de Suiza Móvil Plus, disponible las 24 horas.',
        metricas: { likes: 9 }
      },
      {
        tipo: 'Guion',
        titulo: 'Tendencias clave para el sector asegurador en 2025',
        portada: 'images/ecuasuiza_tendencias.jpg',
        url: 'https://www.instagram.com/reel/DEqaiHuxyv6/',
        descripcion: 'Guion del video sobre los retos y oportunidades del sector asegurador en 2025, de la inteligencia artificial al blockchain.'
      },
      {
        tipo: 'Post',
        titulo: '¡Asegura tu hogar hoy mismo!',
        portada: 'images/ecuasuiza_hogar.jpg',
        url: 'https://www.instagram.com/p/DGdd0myMMjg/',
        descripcion: 'Publicación sobre cómo vincular el préstamo hipotecario del BIESS a EcuaSuiza.',
        metricas: { likes: 8 }
      },
      {
        tipo: 'Carrusel',
        titulo: 'Empresas ecuatorianas que optan por energías limpias frente a los desafíos energéticos',
        portada: 'images/ecuasuiza_energias.jpg',
        url: 'https://www.instagram.com/p/DFX5kL2xJ_z/',
        descripcion: 'Carrusel sobre empresas ecuatorianas que eligen soluciones sostenibles.',
        metricas: { likes: 4 }
      },
      {
        tipo: 'Guion',
        titulo: '303 geoglifos inéditos en Nazca, revelados por inteligencia artificial',
        portada: 'images/ecuasuiza_nazca.jpg',
        url: 'https://www.instagram.com/reel/DFx-fCONV5k/',
        descripcion: 'Guion del video sobre el descubrimiento de 303 geoglifos en Nazca, Perú, con ayuda de la inteligencia artificial.',
        metricas: { likes: 4 }
      },
      {
        tipo: 'Guion',
        titulo: 'Pekín organizará la primera media maratón para robots humanoides',
        portada: 'images/ecuasuiza_robots.jpg',
        url: 'https://www.instagram.com/reel/DHzDE45RQeC/',
        descripcion: 'Guion del video sobre la primera media maratón para robots humanoides, en Pekín.',
        metricas: { likes: 3 }
      }
    ]
  },
  {
    id: 'jucy',
    nombre: 'Jucy by HealthyDrinks',
    logo: 'images/logos/jucy.png',
    color: '#006A24',
    categoria: 'Guiones y copys para redes',
    especialidades: ['Guiones', 'Copywriting', 'Social media'],
    portada: 'images/jucy_naranja.jpg',
    resumen: 'Guiones de reels y copys de Instagram sobre los sabores, los beneficios y los puntos de venta de Jucy.',
    descripcion: 'Marca de jugos y néctares naturales de HealthyDrinks.',
    contexto: '[Contexto del proyecto]',
    reto: '[Reto creativo]',
    participacion: [
      'Guiones de reels sobre los sabores y beneficios de los jugos.',
      'Copys de las publicaciones de Instagram.'
    ],
    proceso: '[Proceso creativo]',
    solucion: '[Solución desarrollada]',
    resultados: [],
    herramientas: ['[Herramientas]'],
    enlaces: [],
    proyectos: [
      {
        tipo: 'Post',
        titulo: 'Jucy llegó a tu pastelería favorita',
        portada: 'images/jucy_adriana.jpg',
        url: 'https://www.instagram.com/p/C_OKk4yxFlC/',
        descripcion: 'Copy de la publicación que anuncia la llegada de Jucy a las pastelerías Adriana.',
        metricas: { likes: 17 }
      },
      {
        tipo: 'Guion',
        titulo: 'Limonada con hierbabuena',
        portada: 'images/jucy_limonada.jpg',
        url: 'https://www.instagram.com/reel/C-x0do_Rxbh/',
        descripcion: 'Guion del reel sobre la limonada con hierbabuena, una versión herbal del limón de siempre.',
        metricas: { likes: 8 }
      },
      {
        tipo: 'Guion',
        titulo: '¡Así de fácil llenas tu día de sabor!',
        portada: 'images/jucy_carrito.jpg',
        url: 'https://www.instagram.com/reel/DBPPB7qR5b6/',
        descripcion: 'Guion del reel con un carrito de compras lleno de néctares de mango, durazno y naranjilla.',
        metricas: { likes: 6 }
      },
      {
        tipo: 'Guion',
        titulo: 'Jugo de coco: refrescante y diferente',
        portada: 'images/jucy_coco.jpg',
        url: 'https://www.instagram.com/reel/DBU2bjJsLb9/',
        descripcion: 'Guion del reel sobre el jugo de coco y sus beneficios, sin azúcares añadidos.',
        metricas: { likes: 12 }
      },
      {
        tipo: 'Guion',
        titulo: 'Lo mejor de la naturaleza en cada gota',
        portada: 'images/jucy_mandarina.jpg',
        url: 'https://www.instagram.com/reel/DBwX9hTRKXz/',
        descripcion: 'Guion del reel del jugo de mandarina, con el mensaje de que es 100% natural.',
        metricas: { likes: 11 }
      },
      {
        tipo: 'Guion',
        titulo: 'Un Jucy con hierbabuena para el calor',
        portada: 'images/jucy_hierbabuena.jpg',
        url: 'https://www.instagram.com/reel/DBo4B0dxlws/',
        descripcion: 'Guion del reel que muestra los ingredientes y beneficios de la limonada con hierbabuena.',
        metricas: { likes: 5 }
      },
      {
        tipo: 'Post',
        titulo: 'Jugos 100% naturales y deliciosos',
        portada: 'images/jucy_naranja.jpg',
        url: 'https://www.instagram.com/p/C84z8VyPzio/',
        descripcion: 'Copy de la publicación del jugo de naranja: sin saborizantes, sin azúcar y sin aditivos.',
        metricas: { likes: 14 }
      }
    ]
  },
  {
    id: 'ecuavisa',
    nombre: 'Ecuavisa',
    logo: 'images/logos/ecuavisa.png',
    color: '#022BD1',
    categoria: 'Periodismo y presentación',
    especialidades: ['Reportería', 'Redacción', 'SEO', 'Presentación'],
    portada: '',
    resumen: 'Artículos de economía, televisión e internacional para ecuavisa.com, y presentación de programas y reportajes.',
    descripcion: 'Canal de televisión abierta de Ecuador que nació en Guayaquil y transmite desde 1967. También publica noticias en ecuavisa.com.',
    contexto: '[Contexto: tu rol en Ecuavisa]',
    reto: '[Reto]',
    cargo: 'Redactora periodística, pasantías',
    periodo: 'Octubre de 2023 a abril de 2024',
    participacion: [
      'Redacción de artículos para ecuavisa.com en las áreas de entretenimiento, estilo y noticias.',
      'Optimización SEO para mejorar la visibilidad y el alcance de los contenidos.',
      'Investigación y selección de temas de actualidad y en tendencia.',
      'Adaptación de contenido periodístico para redes sociales, ajustando formato, tono y lenguaje a cada plataforma.',
      'Presentación de programas y reportajes.'
    ],
    proceso: '[Proceso]',
    solucion: '[Aprendizajes o logros]',
    resultados: [],
    herramientas: ['[Herramientas]'],
    enlaces: [{ texto: 'Más presentaciones', url: 'https://bit.ly/3WukeoK' }],
    proyectos: [
      {
        tipo: 'Presentación',
        titulo: 'Presentación de programas y reportajes',
        portada: 'images/ev_presentacion.jpg',
        url: 'https://www.youtube.com/watch?v=u59GSxWWzH0',
        descripcion: 'Presentación de programas y reportajes.',
        enlace: { texto: 'Más presentaciones', url: 'https://bit.ly/3WukeoK' }
      },
      {
        tipo: 'Artículo',
        titulo: 'Empleadores con deudas al IESS tendrán hasta 6 años para pagar',
        portada: 'images/ev_p_iess.jpg',
        canal: 'articulo',
        piezas: ['images/ev_iess.jpg'],
        descripcion: 'Artículo de economía para ecuavisa.com.',
        enlace: {
          texto: 'Leer el artículo',
          url: 'https://www.ecuavisa.com/economia/los-empleadores-con-deudas-pendientes-tendran-un-maximo-de-seis-anos-para-pagarle-al-iess-20240430-0025.html'
        }
      },
      {
        tipo: 'Artículo',
        titulo: 'El curioso reencuentro de Jennifer Aniston y David Schwimmer',
        portada: 'images/ev_p_aniston.jpg',
        canal: 'articulo',
        piezas: ['images/ev_aniston.jpg'],
        descripcion: 'Artículo de televisión para ecuavisa.com.',
        enlace: {
          texto: 'Leer el artículo',
          url: 'https://www.ecuavisa.com/television/el-curioso-reencuentro-de-jennifer-aniston-y-david-schwimmer-en-un-anuncio-del-super-bowl-20240207-0069.html'
        }
      },
      {
        tipo: 'Artículo',
        titulo: 'AstraZeneca admitió que su vacuna puede provocar efectos secundarios',
        portada: 'images/ev_p_astrazeneca.jpg',
        canal: 'articulo',
        piezas: ['images/ev_astrazeneca.jpg'],
        descripcion: 'Artículo internacional para ecuavisa.com.',
        enlace: {
          texto: 'Leer el artículo',
          url: 'https://www.ecuavisa.com/mundo/astrazeneca-admitio-en-un-documento-legal-que-su-vacuna-contra-el-covid-19-puede-provocar-efectos-secundarios-20240430-0010.html'
        }
      }
    ]
  },
  {
    id: 'vistazo',
    nombre: 'Revista Vistazo',
    logo: 'images/logos/vistazo.png',
    color: '#141414',
    categoria: 'Periodismo',
    especialidades: ['Reportería', 'Artículos', 'Entrevistas'],
    portada: 'images/img_043.jpg',
    resumen: 'Artículos y reportajes para la revista y para vistazo.com.',
    descripcion: 'Revista ecuatoriana fundada en 1957. Publica investigación, análisis y actualidad en su edición impresa y en vistazo.com.',
    contexto: '[Contexto: tu rol en Vistazo]',
    reto: '[Reto]',
    cargo: 'Redactora periodística temporal',
    periodo: 'Abril a noviembre de 2022',
    participacion: [
      'Redacción de artículos especializados para la página web, con enfoque en temas productivos y tecnológicos.',
      'Cobertura de eventos, con toma de notas y entrevistas.',
      'Recopilación de información y redacción de artículos para la edición de las 500 mayores empresas del Ecuador.',
      'Redacción para el suplemento impreso "Calidad educativa Costa", sobre la educación en la región.'
    ],
    proceso: '[Proceso]',
    solucion: '[Aprendizajes o logros]',
    resultados: [],
    herramientas: ['[Herramientas]'],
    enlaces: [
      {
        texto: 'Ver todos mis artículos en Vistazo',
        url: 'https://www.vistazo.com/periodistas/-/meta/natasha-seixas-proano'
      }
    ],
    proyectos: [
      {
        tipo: 'Reportaje',
        titulo: '500 Mayores Empresas del Ecuador',
        portada: 'images/img_043.jpg',
        piezas: ['images/img_043.jpg'],
        descripcion: 'Contenido para la edición 500 Mayores Empresas del Ecuador.',
        enlace: { texto: 'Ver en Vistazo', url: 'https://www.vistazo.com/portafolio/500-mayores-empresas' }
      },
      {
        tipo: 'Reportaje',
        titulo: 'Planteles seguros y vigilados',
        portada: 'images/img_044.jpg',
        piezas: ['images/img_044.jpg'],
        descripcion: '[Descripción del reportaje]'
      },
      {
        tipo: 'Reportaje',
        titulo: 'La adopción de la lectura como hábito',
        portada: 'images/img_045.jpg',
        piezas: ['images/img_045.jpg'],
        descripcion: '[Descripción del reportaje]'
      },
      {
        tipo: 'Artículo',
        titulo: 'Nuevas técnicas agrícolas en feria maicera',
        portada: 'images/vz_maiz.jpg',
        descripcion: 'Artículo para vistazo.com.',
        enlace: {
          texto: 'Leer el artículo',
          url: 'https://www.vistazo.com/enfoque/nuevas-tecnicas-y-tecnologias-agricolas-se-presentaron-en-feria-maicera-FC3774777'
        }
      },
      {
        tipo: 'Artículo',
        titulo: 'Empresas apuestan por energía sostenible',
        portada: 'images/vz_energia.jpg',
        descripcion: 'Artículo para vistazo.com.',
        enlace: {
          texto: 'Leer el artículo',
          url: 'https://www.vistazo.com/enfoque/empresas-apuestan-por-un-uso-sostenible-de-la-energia-y-del-agua-FC3477799'
        }
      },
      {
        tipo: 'Artículo',
        titulo: 'Guayaquil vivirá congreso de experiencias tecnológicas',
        portada: 'images/vz_innovat.jpg',
        descripcion: 'Artículo para vistazo.com.',
        enlace: {
          texto: 'Leer el artículo',
          url: 'https://www.vistazo.com/enfoque/guayaquil-vivira-un-congreso-que-reunira-innovadoras-experiencias-tecnologicas-DA3147500'
        }
      }
    ]
  }
];
