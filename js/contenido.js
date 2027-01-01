/* =====================================================================
   INSTAFOLIO — CONTENIDO EDITABLE
   ---------------------------------------------------------------------
   Aquí cambias todos los textos, imágenes y enlaces del portafolio.
   No necesitas tocar los otros archivos.

   • Todo texto escrito entre corchetes, por ejemplo '[Tu texto aquí]',
     se muestra resaltado en amarillo como CONTENIDO PROVISIONAL.
     Cuando escribas el texto real, quita los corchetes.
   • Para agregar una marca nueva: copia un bloque de "marcas", pégalo
     al final de la lista y cambia sus datos (el "id" no debe repetirse).
   • Imágenes: guárdalas en la carpeta images/ y escribe su ruta.
   ===================================================================== */

window.INSTAFOLIO = {

  /* ---------- PERFIL ---------- */
  perfil: {
    usuario: 'natashaseixas',
    nombre: 'Natasha Seixas',
    cargo: 'Content Manager y Copywriter',
    foto: 'images/img_001.jpg',
    bio: 'Estrategia, guiones, edición y curaduría de contenido para marcas en 5 países.',
    ubicacion: 'Guayaquil, Ecuador',
    indicadores: {
      marcas: 'auto',        // 'auto' = cuenta las marcas del feed; o escribe un número
      anios: '3+'            // años de experiencia
    },
    cv: '',                  // ruta de tu CV, por ejemplo 'cv/natasha-seixas-cv.pdf'
    correo: 'natashaseixas25@gmail.com',
    celular: '0979-608-968',
    whatsapp: 'https://wa.me/593979608968'
  },

  /* ---------- HISTORIAS DESTACADAS ----------
     Para esconder una historia completa: oculta: true
     Tipos de diapositiva:
       { tipo: 'subtitulos', src, frases: ['texto normal *texto destacado*'], ubicacion }
       { tipo: 'frase',      texto, palabras: ['...'], tema: 'oscuro' | 'claro' | 'violeta' }
       { tipo: 'reacciones', texto, palabras: ['likes', 'chat', 'logos de tus marcas'], chat: ['...', '...'] }
       { tipo: 'chat',       mensajes: ['...', '...'] }
       { tipo: 'tablero',    titulo, paises: [{ pais: 'ec|co|pe|br|do', nombre (hasta 13 letras), src }] }
       { tipo: 'empresas',   titulo, items: [{ marca: 'id de marcas.js' } o { nombre, logo, color, conNombre }], cada una acepta cargo: '...' }
       { tipo: 'mural',      texto, recortes: [{ src } o { medio: 'id de marcas.js', titular }] }   hasta 6 recortes
       { tipo: 'pregunta',   titulo, fondo: ['...'], opciones: [{ texto, ir: 'guiones' | 'edicion' | 'carruseles' | 'landing' }] }
       { tipo: 'etiquetas',  tema, grupos: [{ titulo, items: ['...'] }] }
       { tipo: 'hoja' | 'voz' | 'diario' | 'muro' | 'calendario' | 'apps' }   las de Skills: cada una se ve como lo que describe
       { tipo: 'contacto',   mensajes: ['...'] }
       { tipo: 'texto',      titulo, texto, tema }
       { tipo: 'imagen',     src, titulo, texto }
       { tipo: 'lista',      titulo, items: ['...', { titulo, detalle }], tema }
       { tipo: 'video',      src: 'videos/archivo.mp4', poster, titulo }
     Cualquier diapositiva acepta: duracion: segundos  */
  historias: [
    {
      id: 'sobre-mi', titulo: 'Sobre mí', portada: 'images/img_001.jpg',
      diapositivas: [
        { tipo: 'subtitulos', src: 'images/img_001.jpg', duracion: 9, frases: [
          'Hola, soy *Natasha*',
          'Me encanta contar historias que *enganchan*',
          'y darle voz a *las marcas*'
        ] },
        { tipo: 'reacciones', duracion: 10, texto: 'Creo que el contenido no es solo información', palabras: ['Es emoción,', 'conexión', 'y comunidad.'], chat: ['¿A ti también te pasa?', '¡Siempre!'] },
        { tipo: 'chat', mensajes: ['Mientras más humanizada sea una marca,', 'más conecta.'] }
      ]
    },
    {
      id: 'experiencia', titulo: 'Experiencia', icono: 'maletin',
      diapositivas: [
        { tipo: 'tablero', duracion: 11, titulo: '5 países', paises: [
          { pais: 'ec', nombre: 'Ecuador', src: 'images/ec_reel_arancel.jpg' },
          { pais: 'co', nombre: 'Colombia', src: 'images/co_reel_macbook.jpg' },
          { pais: 'pe', nombre: 'Perú', src: 'images/pe_reel_pagarmas.jpg' },
          { pais: 'br', nombre: 'Brasil', src: 'images/br_reel_lanzamiento.jpg' },
          { pais: 'do', nombre: 'R. Dominicana', src: 'images/rd_reel_mamajevi.jpg' }
        ] },
        // cuando tengas tus cargos, agrégalos así: { marca: 'upper', cargo: 'Tu cargo, 2024 a hoy' }
        { tipo: 'empresas', titulo: 'Dónde he trabajado', items: [
          { marca: 'upper' },
          { nombre: 'Agencia La Destilería Creativa', logo: 'images/logos/destileria.png', color: '#000000', conNombre: true },
          { marca: 'ecuavisa' },
          { marca: 'vistazo' }
        ] },
        { tipo: 'mural', duracion: 10, texto: 'Ecuavisa y Revista Vistazo me dieron el rigor periodístico que hoy aplico al marketing digital.', recortes: [
          { src: 'images/img_043.jpg' },
          { medio: 'vistazo', titular: 'Empresas apuestan por energía sostenible' },
          { medio: 'ecuavisa', titular: 'Empleadores con deudas al IESS tendrán hasta 6 años para pagar' },
          { src: 'images/img_045.jpg' },
          { medio: 'ecuavisa', titular: 'El curioso reencuentro de Jennifer Aniston y David Schwimmer' },
          { medio: 'vistazo', titular: 'Planteles seguros y vigilados' }
        ] }
      ]
    },
    {
      id: 'skills', titulo: 'Skills', icono: 'chispa',
      diapositivas: [
        { tipo: 'pregunta', duracion: 14, titulo: '¿Qué necesitas para tu marca?', opciones: [
          { texto: 'Guiones', ir: 'guiones' },
          { texto: 'Edición de reels', ir: 'edicion' },
          { texto: 'Carruseles', ir: 'carruseles' },
          { texto: 'Landing page', ir: 'landing' }
        ], fondo: ['images/ec_zapatos.jpg', 'images/jbg_educacion.jpg', 'images/lg_wrapped.jpg', 'images/ecuasuiza_robots.jpg', 'images/ec_octubre.jpg', 'images/jbg_deportes.jpg', 'images/lg_todaexcusa.jpg', 'images/ec_cosascaras.jpg', 'images/ecuasuiza_feriado.jpg', 'images/ec_newbalance.jpg', 'images/jbg_hogares.jpg', 'images/ec_blackfriday.jpg', 'images/lg_credito.jpg', 'images/ecuasuiza_ia.jpg', 'images/ec_besar.jpg', 'images/jbg_inclusion.jpg', 'images/ecuasuiza_hogar.jpg', 'images/ec_taxista.jpg', 'images/jbg_jovenes.jpg', 'images/ecuasuiza_nazca.jpg', 'images/ec_reunion.jpg'] },
        { tipo: 'hoja', duracion: 7, titulo: 'Redacción creativa', items: ['Copywriting', 'Storytelling', 'Guiones', 'Landing pages', 'Cuñas'] },
        // barras: fila de la semana (0 a 4), desde qué día (0 = lunes) y cuántos días ocupa
        { tipo: 'calendario', duracion: 8, titulo: 'Estrategia de contenido', barras: [
          { texto: 'Calendarios editoriales', fila: 0, desde: 0, dias: 5, color: '#6A2BE0' },
          { texto: 'Estrategia de marca', fila: 1, desde: 2, dias: 5, color: '#C9245C' },
          { texto: 'SEO', fila: 2, desde: 0, dias: 2, color: '#0B7A55' },
          { texto: 'Campañas', fila: 3, desde: 3, dias: 4, color: '#C2410C' }
        ], piezas: { 2: 'images/ec_zapatos.jpg', 4: 'images/lg_wrapped.jpg', 8: 'images/jbg_educacion.jpg', 11: 'images/ec_octubre.jpg', 13: 'images/ecuasuiza_hogar.jpg', 15: 'images/ec_newbalance.jpg', 19: 'images/lg_todaexcusa.jpg', 22: 'images/ecuasuiza_feriado.jpg', 24: 'images/ec_blackfriday.jpg', 27: 'images/jbg_deportes.jpg', 29: 'images/ec_cosascaras.jpg', 32: 'images/lg_credito.jpg' } },
        // columnas: las piezas de cada columna del muro
        { tipo: 'muro', duracion: 8, titulo: 'Redes sociales', texto: 'Instagram, TikTok, captions, trends y análisis de métricas', columnas: [
          ['images/lg_wrapped.jpg', 'images/ec_zapatos.jpg', 'images/jbg_hogares.jpg', 'images/ecuasuiza_feriado.jpg', 'images/ec_octubre.jpg'],
          ['images/ec_cosascaras.jpg', 'images/ecuasuiza_hogar.jpg', 'images/lg_todaexcusa.jpg', 'images/ec_newbalance.jpg', 'images/jbg_deportes.jpg'],
          ['images/jbg_educacion.jpg', 'images/ec_blackfriday.jpg', 'images/lg_credito.jpg', 'images/ecuasuiza_robots.jpg', 'images/lg_debiaprovechar.jpg']
        ] },
        { tipo: 'voz', duracion: 7, titulo: 'Producción audiovisual', items: ['CapCut,', 'Canva,', 'Premiere,', 'Photoshop', 'y locución.'] },
        { tipo: 'diario', duracion: 7, titulo: 'Periodismo', foto: 'images/skill_prensa.jpg', items: ['Reportería', 'Entrevistas', 'Cobertura', 'Artículos', 'Presentación'] },
        // icono: imagen en images/apps/ (lleno: true si ya trae su fondo). Sin icono: letras: 'AB', color: '#...'
        { tipo: 'apps', duracion: 8, titulo: 'Herramientas que uso', items: [
          { nombre: 'Claude', icono: 'images/apps/claude.png' },
          { nombre: 'Claude Code', icono: 'images/apps/claude_code.svg', color: '#1c1b1a' },
          { nombre: 'ChatGPT', icono: 'images/apps/chatgpt.svg' },
          { nombre: 'Codex', icono: 'images/apps/codex.svg', lleno: true },
          { nombre: 'Higgsfield', icono: 'images/apps/higgsfield.png', lleno: true },
          { nombre: 'Google Flow', icono: 'images/apps/google_flow.png', lleno: true },
          { nombre: 'Nano Banana', icono: 'images/apps/nano_banana.svg' },
          { nombre: 'CapCut', icono: 'images/apps/capcut.png' },
          { nombre: 'ElevenLabs', icono: 'images/apps/elevenlabs.svg' },
          { nombre: 'Metricool', icono: 'images/apps/metricool.svg', lleno: true },
          { nombre: 'Meta Business Suite', icono: 'images/apps/meta.svg' },
          { nombre: 'Google Workspace', icono: 'images/apps/google.svg' },
          { nombre: 'Office', carpeta: ['images/apps/microsoft_word.png', 'images/apps/microsoft_excel.png', 'images/apps/microsoft_powerpoint.png'] }
        ] }
      ]
    },
    {
      // escondida hasta tener los textos: complétalos y borra "oculta: true"
      id: 'proceso', titulo: 'Mi proceso', icono: 'lapiz', oculta: true,
      diapositivas: [
        { tipo: 'texto', tema: 'violeta', titulo: 'Mi proceso creativo', texto: '[Cuenta en una frase cómo abordas un proyecto]' },
        { tipo: 'lista', tema: 'claro', titulo: '[Paso a paso]', items: [
          { titulo: '[Paso 1]', detalle: '[Qué haces en este paso]' },
          { titulo: '[Paso 2]', detalle: '[Qué haces en este paso]' },
          { titulo: '[Paso 3]', detalle: '[Qué haces en este paso]' }
        ] }
      ]
    },
    {
      // escondida hasta tener los textos: complétalos y borra "oculta: true"
      id: 'formacion', titulo: 'Formación', icono: 'birrete', oculta: true,
      diapositivas: [
        { tipo: 'texto', tema: 'oscuro', titulo: 'Licenciada en Comunicación', texto: '[Universidad y año]' },
        { tipo: 'lista', tema: 'claro', titulo: 'Cursos y certificaciones', items: ['[Curso o certificación]', '[Curso o certificación]'] }
      ]
    },
    {
      id: 'contacto', titulo: 'Contacto', icono: 'avion',
      diapositivas: [
        { tipo: 'contacto', mensajes: ['¿Trabajamos juntos?', 'Siempre estoy abierta a nuevos proyectos y oportunidades.'] }
      ]
    }
  ],

  /* MARCAS: ahora están en js/marcas.js (se pueden editar desde editor.html) */

  /* ---------- EDICIÓN ----------
     Videos editados, agrupados por cliente. La pestaña Edición los muestra todos juntos.
     Los videos de marcas.js cuyo tipo diga "Edición" o "Guion y edición" se suman solos. */
  edicion: [
    {
      id: 'sebastian-de-los-rios',
      nombre: 'Sebastián de los Ríos',
      logo: '',
      color: '#2B2350',
      herramientas: ['Adobe Premiere Pro', 'CapCut'],
      proyectos: [
        { tipo: 'Edición', titulo: 'En qué sí vale la pena invertir', url: 'https://www.instagram.com/reel/De0R4TMkiFK/', portada: 'images/ed_invertir.jpg', descripcion: 'Los productos en los que sí conviene invertir para crear una marca propia.', metricas: { likes: 632, comentarios: 47 } },
        { tipo: 'Edición', titulo: 'Tu marca desde cero con IA', url: 'https://www.instagram.com/reel/DYpaMahE1k9/', portada: 'images/ed_marca_ia.jpg', descripcion: 'Una herramienta de inteligencia artificial que ayuda a construir desde cero una marca de productos.', metricas: { likes: 108, comentarios: 100 } },
        { tipo: 'Edición', titulo: 'Marca blanca vs. marca propia', url: 'https://www.instagram.com/reel/DZ5VvjTCfji/', portada: 'images/ed_marca_propia.jpg', descripcion: 'Por qué cambia el precio al crear un producto de marca blanca frente a uno de marca propia.', metricas: { likes: 440, comentarios: 14 } },
        { tipo: 'Edición', titulo: 'La primera fórmula lo cambia todo', url: 'https://www.instagram.com/reel/DeFxZU3FfXl/', portada: 'images/ed_formula.jpg', descripcion: 'Por qué conviene tener una fórmula propia al desarrollar un producto.', metricas: { likes: 69, comentarios: 33 } },
        { tipo: 'Edición', titulo: 'Fenty Beauty: 100 millones en 40 días', url: 'https://www.instagram.com/reel/DagmqB7ANzk/', portada: 'images/ed_fenty.jpg', descripcion: 'Las cuatro decisiones detrás del lanzamiento de la marca de Rihanna.', metricas: { likes: 44 } },
        { tipo: 'Edición', titulo: 'El prompt para desarrollar un producto', url: 'https://www.instagram.com/reel/DdhuMBljtpV/', portada: 'images/ed_prompt.jpg', descripcion: 'Un prompt para estructurar desde cero el desarrollo de un cosmético o suplemento.', metricas: { likes: 27, comentarios: 50 } }
      ]
    },
    {
      id: 'construnarve',
      nombre: 'Construnarve',
      logo: '',
      color: '#5A4632',
      herramientas: ['Adobe Premiere Pro', 'CapCut'],
      proyectos: [
        { tipo: 'Edición', titulo: 'Planificar antes de construir', url: 'https://www.instagram.com/reel/DfaZo_Fz77l/', portada: 'images/ed_construnarve.jpg', descripcion: 'Un reel que concientiza sobre la importancia de planificar bien un proyecto antes de empezar la obra.', metricas: { likes: 40 } },
        { tipo: 'Edición', titulo: '¿Por qué demolimos los andenes de esta bodega?', url: 'https://www.instagram.com/reel/DhahLEGBUKO/', portada: 'images/ed_andenes.jpg', descripcion: 'Cómo se rediseñó el acceso de una bodega para que entren los camiones de grano.', metricas: { likes: 56 } },
        { tipo: 'Edición', titulo: 'Si llenas esta bodega de granos', url: 'https://www.instagram.com/reel/DhOFMCgyyLd/', portada: 'images/ed_granos.jpg', descripcion: 'Por qué una bodega necesita un estudio estructural antes de almacenar grano.', metricas: { likes: 48 } },
        { tipo: 'Edición', titulo: 'Qué revisar después de un sismo', url: 'https://www.instagram.com/reel/DfzsPvEObQy/', portada: 'images/ed_sismo.jpg', descripcion: 'Los puntos críticos que hay que revisar en una bodega después de un sismo.', metricas: { likes: 27 } }
      ]
    }
  ]
};
