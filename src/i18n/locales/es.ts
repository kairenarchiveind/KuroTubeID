import type { en } from './en';

export const es: typeof en = {
  common: {
    appName: 'Tubo Negro',
    tagline: 'Plataforma moderna de transmisión de videos',
    searchPlaceholder: 'Buscar en Tubo Negro',
    upload: 'Subir',
    notifications: 'Notificaciones',
    profile: 'Perfil',
    login: 'Iniciar sesión',
    logout: 'Cerrar sesión',
    guest: 'Invitado',
    settings: 'Ajustes',
    language: 'Idioma',
    theme: 'Tema',
    dark: 'Oscuro',
    light: 'Claro',
    close: 'Cerrar',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    retry: 'Intentar de nuevo',
    loading: 'Cargando...',
    empty: 'Aún no hay contenido',
    errorTitle: 'Algo salió mal',
    errorDesc: 'Lo sentimos, ocurrió un error del sistema. Inténtalo de nuevo más tarde.',
    backToHome: 'Volver al inicio',
    pageNotFound: 'Página no encontrada',
    pageNotFoundDesc: 'Kuro buscó en todas las profundidades del océano pero no pudo encontrar esta página :(',
    viewAll: 'Ver todo',
  },
  nav: {
    home: 'Inicio',
    shorts: 'Shorts',
    subscriptions: 'Seguir',
    profile: 'Tú',
    history: 'Historial',
    playlists: 'Listas de reproducción',
    watchLater: 'Ver más tarde',
    likedVideos: 'Videos que me gustan',
    wallet: 'Cartera de monedas virtuales',
    rewards: 'Recompensa de Kuro',
    shop: 'Tienda Negra',
    helpCenter: 'Centro de ayuda',
    styleGuide: 'Guía de estilo (Desarrollo)',
  },
  kuroCoin: {
    title: 'Monedas virtuales de Tubo Negro',
    totalCoins: 'Saldo de monedas virtuales',
    coinRate: 'Solo virtual • Sin valor en dinero real',
    withdrawal: 'Tienda Negra',
    withdrawableBalance: 'Ganado en total',
    balanceUnderReview: 'Gastado en total',
    monthlyDetails: 'Libro mayor mensual de monedas y EXP',
    income: 'Ganado',
    expenditure: 'Gastado',
    viewAllMonths: 'Ver todos los meses',
    noRecords: 'Aún no se ha registrado actividad de monedas ni EXP en este período.',
    buyCoins: 'Registro diario y misiones',
    topUp: 'Ganar monedas',
    exchangeRateNote: 'Las Moneda Negra son 100% virtuales. Gánalas con tiempo de visualización, comentarios, registros diarios, misiones e interacción con creadores; sin pagos en dinero real ni retiros en efectivo.',
    withdrawalNotice: 'Gasta monedas virtuales en la Tienda Negra en marcos de avatar, estilos de danmaku, paquetes de pegatinas y trajes de la mascota Kuro.',
  },
  header: {
    searchAria: 'Barra de búsqueda',
    uploadTooltip: 'Subir video nuevo',
    notificationsTooltip: 'Notificaciones de actividad',
    mascotTooltip: '¡Hola! Soy Kuro, la mascota oficial de Tubo Negro!',
    mascotAnimationToggle: 'Animación de la mascota',
    voiceListening: 'Escuchando...',
    voiceListeningPlaceholder: 'Escuchando... habla ahora',
    voiceSearchStart: 'Iniciar búsqueda por voz',
    voiceSearchStop: 'Detener búsqueda por voz',
    voiceSearchNoMatch: 'No se pudo reconocer el habla. Inténtalo de nuevo.',
    voiceSearchPermissionDenied: 'Se requiere permiso de micrófono para la búsqueda por voz.',
    voiceSearchUnavailable: 'La búsqueda por voz no está disponible en este dispositivo.',
  },
  home: {
    heroTitle: '¡Bienvenido a Tubo Negro!',
    heroSubtitle: 'Una plataforma gratuita para subir videos. Mira videos originales con una calidad impresionante de hasta 240 FPS con un tema visual moderno.',
    exploreBtn: 'Explorar contenido',
    featuredTitle: 'Videos destacados',
    latestUploads: 'Últimas subidas',
    categoryAll: 'Todo',
    categoryAnime: 'MV de anime',
    categoryGaming: 'Juegos y guías',
    categoryMusic: 'Cover y remix',
    categoryTutorial: 'Tutorial de animación',
    categoryVlog: 'Vlog otaku',
  },
  stages: {
    stage1: 'Etapa 1: Fundación y sistema de diseño (activa)',
    stage2: 'Etapa 2: Reproductor de video y página de visualización',
    stage3: 'Etapa 3: Búsqueda avanzada y filtrado',
    stage4: 'Etapa 4: Shorts Negros verticales a 60 FPS',
    stage5: 'Etapa 5: Historial, listas de reproducción y colecciones',
    stage6: 'Etapa 6: Seguir y canales',
    stage7: 'Etapa 7: Autenticación y cuentas de usuario',
    stage8: 'Etapa 8: Estudio del creador y gestión de videos',
    stage9: 'Etapa 9: Subida de videos y canal de procesamiento',
    stage10: 'Etapa 10: Comentarios, danmaku e interacciones',
    stage11: 'Etapa 11: Subtítulos inteligentes automáticos con IA',
    stage12: 'Etapa 12: Monedas del creador y propinas',
    stage13: 'Etapa 13: Caché sin conexión y modo de sincronización',
  },
  styleguide: {
    title: 'Sistema de diseño de Tubo Negro y muestra de tokens',
    subtitle: 'Muestra completa de tokens de diseño, tipografía, conjunto personalizado de iconos SVG y componentes de interfaz base.',
    colorsSection: '1. Paleta de colores y tokens de tema',
    typographySection: '2. Tipografía y KuroFont',
    mascotSection: '3. Mascota Kuro (pulpo azul chibi) 6 expresiones',
    iconsSection: '4. Conjunto personalizado de iconos SVG (26 iconos con microanimaciones)',
    componentsSection: '5. Componentes reutilizables de interfaz base',
  },
};

export const enNative = {
  appName: "Tubo Negro",
  mascotLogoDesc: "Logotipo de Tubo Negro",
  errorLoadTitle: "No se pudo cargar la página",
  errorLoadFallback: "Tubo Negro encontró un error al cargar la interfaz. Toca el botón de abajo para intentarlo de nuevo.",
  actionRetry: "Volver a cargar",
  bootFailedTitle: "No se pudo iniciar Tubo Negro",
  bootReload: "Volver a cargar",
  shareTitle: "Compartir",
  voicePermissionDenied: "Permiso de micrófono denegado",
  voiceNoMatch: "Sin coincidencia de voz",
  voiceTimeout: "Tiempo de espera de voz agotado",
  voiceAudioError: "Error de grabación de audio",
  voiceNetworkError: "Error de red",
  voiceUnknownError: "Error de voz {error}",
  voiceRecognizerUnavailable: "Reconocimiento de voz no disponible",
  voiceStartFailed: "No se pudo iniciar el reconocedor de voz",
  chooserAll: "Seleccionar archivo (video, foto, audio, documento)",
  chooserVideoOrImage: "Seleccionar video o imagen",
  chooserVideo: "Seleccionar video",
  chooserAudio: "Seleccionar archivo de audio",
  chooserSubtitle: "Seleccionar archivo de subtítulos",
  chooserImage: "Seleccionar imagen / GIF",
  chooserFile: "Seleccionar archivo",
  assetMissingError: "No se encontró index.html incluido en los recursos.",
  appLoadErrorPrefix: "No se pudo cargar la aplicación: {detail}",
  appUnresponsiveError: "El contenido de la aplicación no responde.",
  rendererStoppedError: "El renderizador WebView se detuvo inesperadamente.",
} as const;


export interface EnHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface EnHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: EnHelpStepSeed[];
}

export const enVideos = {
  "items": {
    "v1": {
      "title": "Big Buck Bunny 4K 60FPS — Muestra de película abierta de Blender [Ultra HD]",
      "timestamp": "hace 2 horas"
    },
    "v2": {
      "title": "Prueba de movimiento rápido 240 FPS nativo — Prueba de claridad de alta velocidad de fotogramas",
      "timestamp": "hace 5 horas"
    },
    "v3": {
      "title": "Sintel 4K Master — Cortometraje de fantasía abierto [60FPS]",
      "timestamp": "hace 1 día"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Animación cómica de la Patagonia [1080p]",
      "timestamp": "hace 2 días"
    },
    "v5": {
      "title": "Sinfonía de orquesta clásica — Concierto sinfónico de estudio en HD",
      "timestamp": "hace 3 días"
    },
    "v6": {
      "title": "Océanos (muestra de Video.js) — Exploración de la vida marina en alta mar en HD",
      "timestamp": "hace 4 días"
    },
    "v7": {
      "title": "Spring — Cortometraje animado de fantasía montañosa [4K]",
      "timestamp": "hace 5 días"
    },
    "v8": {
      "title": "Recorrido por la Estación Espacial ISS en Ultra HD [4K 50FPS NASA]",
      "timestamp": "hace 1 semana"
    },
    "v9": {
      "title": "Tears of Steel 4K — Producción cinematográfica de ciencia ficción con VFX [60FPS]",
      "timestamp": "hace 1 semana"
    },
    "h1": {
      "title": "Sintel 4K Master — Largometraje de animación abierta y escenas clave",
      "timestamp": "hace 2 días",
      "description": "Película animada de fantasía de código abierto presentada en 4K con soporte de subtítulos en varios idiomas.",
      "likesFormatted": "28,4 mil"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Edición especial de Renderworks Estudio",
      "timestamp": "Ayer",
      "description": "Cortometraje animado de código abierto en 4K 60FPS para pruebas de reproducción en Tubo Negro.",
      "likesFormatted": "42,1 mil"
    },
    "h3": {
      "title": "Spring — Prólogo montañoso e iluminación volumétrica",
      "timestamp": "hace 4 días",
      "description": "Poético cortometraje animado ambientado en montañas brumosas con iluminación volumétrica cinematográfica.",
      "likesFormatted": "9,8 mil"
    },
    "h4": {
      "title": "Prueba de movimiento rápido 240 FPS nativo — Muestra de alta velocidad de fotogramas",
      "timestamp": "hace 2 horas",
      "description": "Prueba técnica de movimiento en 240 FPS nativos para comprobar la fluidez de fotogramas y la capacidad de respuesta del reproductor.",
      "likesFormatted": "31,2 mil"
    },
    "bv1": {
      "title": "Original de Estudio Tubo Negro — Big Buck Bunny 4K 60FPS",
      "timestamp": "hace 22 horas",
      "description": "Muestra animada de código abierto en 4K 60FPS.",
      "likesFormatted": "24,6 mil"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Concierto sinfónico maestro de estudio en HD",
      "timestamp": "hace 7 días",
      "description": "Interpretación de música orquestal con audio de estudio cristalino.",
      "likesFormatted": "41,0 mil"
    },
    "bv3": {
      "title": "Detrás de cámaras: rigging y flujo de trabajo de animación de Caminandes",
      "timestamp": "10-28",
      "description": "Desglose de rigging de personajes 3D abierto, iluminación y composición.",
      "likesFormatted": "8,2 mil"
    },
    "bv4": {
      "title": "Vibraciones del atardecer y sesión de relax acústica en estudio",
      "timestamp": "10-20",
      "description": "Música acústica relajante para estudiar y trabajar con audio nítido.",
      "likesFormatted": "53,9 mil"
    },
    "bv5": {
      "title": "Tears of Steel 4K — Desglose de ciencia ficción y composición de VFX",
      "timestamp": "10-12",
      "description": "Muestra de producción de película de ciencia ficción abierta con VFX en resolución 4K.",
      "likesFormatted": "14,1 mil"
    },
    "bv6": {
      "title": "Archivo de cine abierto: Elephants Dream 1080p remasterizado",
      "timestamp": "09-30",
      "description": "Clásico proyecto de película de código abierto de Blender Foundation en resolución HD.",
      "likesFormatted": "4,7 mil"
    },
    "bv7": {
      "title": "Recorrido por la Estación Espacial ISS en Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Metraje documental oficial de la NASA en 4K 50FPS desde la órbita terrestre.",
      "likesFormatted": "67,3 mil"
    },
    "bv8": {
      "title": "Delfines y arrecifes de coral — Documental pelágico",
      "timestamp": "Ayer",
      "description": "Metraje de vida marina en nítida calidad HD.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Expedición al glaciar polar y paisajes de hielo",
      "timestamp": "08-20",
      "description": "Documental de paisajes glaciares y dinámica climática polar.",
      "likesFormatted": "1,9 mil"
    },
    "bv10": {
      "title": "Océanos y costas del atardecer — Recopilación visual de relajación",
      "timestamp": "06-10",
      "description": "Olas del océano y serenos paisajes costeros en resolución HD.",
      "likesFormatted": "38,5 mil"
    },
    "cv1": {
      "title": "Colección de animación abierta n.º 1 — Big Buck Bunny 4K",
      "timestamp": "hace 1 año",
      "description": "Archivo de animación 4K 60FPS con licencia abierta.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Colección de animación abierta n.º 2 — Sintel 4K fantasía",
      "timestamp": "hace 1 año",
      "description": "Edición subtitulada en indonesio y japonés de Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Colección de animación abierta n.º 3 — Caminandes Llamigos",
      "timestamp": "hace 11 meses",
      "description": "Animación cómica alegre apta para todas las edades.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Colección de animación abierta n.º 4 — Preludio montañoso de Spring",
      "timestamp": "hace 9 meses",
      "description": "Historia de una pastora y espíritus del bosque en montañas brumosas.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Prueba vertical de movimiento rápido 240 FPS — Precisión de alta velocidad de fotogramas",
      "timestamp": "hace 1 día",
      "description": "Prueba de 240 FPS de alta velocidad de fotogramas en formato vertical de Shorts.",
      "likesFormatted": "5,4 mil"
    },
    "cs2": {
      "title": "Acción extrema 120 FPS — Claridad en cámara lenta",
      "timestamp": "hace 3 días",
      "description": "Clip vertical de acción rápida en 120 FPS nativos para pruebas de claridad vertical.",
      "likesFormatted": "3,9 mil"
    },
    "cs3": {
      "title": "Olas oceánicas verticales — Paisaje de playa tropical en HD",
      "timestamp": "hace 6 días",
      "description": "Metraje costero vertical de alta resolución con licencia abierta.",
      "likesFormatted": "2,1 mil"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Presentado en alta calidad en Tubo Negro. Tu última posición de reproducción se guarda automáticamente para que puedas continuar en cualquier momento.",
    "feedLikesFormatted": "24,8 mil",
    "latestReleaseTitle": "Último video publicado en Tubo Negro [Muestra de estudio]",
    "streamTitle": "Transmisión de Tubo Negro — Video #{id}",
    "justNowTimestamp": "Ahora mismo",
    "defaultDescription": "Transmisión oficial de Tubo Negro con seguimiento automático de la posición de reproducción en almacenamiento local.",
    "defaultLikesFormatted": "12,4 mil"
  }
};

export const enLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "Términos de servicio de Tubo Negro",
    "subtitle": "Reglas que rigen el uso de la plataforma de transmisión Tubo Negro, las recompensas virtuales y las herramientas para creadores.",
    "sections": {
      "acceptance": {
        "heading": "1. Aceptación y elegibilidad",
        "paragraphs": [
          "Al acceder o usar Tubo Negro, aceptas cumplir estos Términos de servicio y todas las leyes locales aplicables.",
          "Debes tener al menos 13 años (o la edad mínima de consentimiento digital en tu jurisdicción) o usar un perfil infantil supervisado gestionado por un padre, madre o tutor."
        ]
      },
      "user-content": {
        "heading": "2. Contenido del creador y propiedad intelectual",
        "paragraphs": [
          "Los creadores conservan la propiedad de las animaciones de anime originales, covers, vlogs, subtítulos y comentarios que suben a Tubo Negro.",
          "Concedes a Tubo Negro una licencia no exclusiva para alojar, transcodificar, subtitular, marcar con marca de agua (cuando lo actives) y distribuir tus videos publicados en feeds y embebidos.",
          "No subas episodios con derechos de autor no autorizados, malware ni metadatos engañosos."
        ]
      },
      "virtual-coins": {
        "heading": "3. Moneda Negra virtuales y recompensas",
        "paragraphs": [
          "Las Moneda Negra y la EXP de tiempo de visualización son puntos 100% virtuales obtenidos mediante la participación en la comunidad y la actividad de visualización. No tienen ningún valor monetario en dinero real y no se pueden comprar, vender, transferir externamente ni canjear por efectivo."
        ]
      },
      "conduct": {
        "heading": "4. Antiacoso y moderación",
        "paragraphs": [
          "Las cuentas que infrinjan nuestras Normas de la comunidad o eludan las preferencias antiacoso del destinatario pueden enfrentar eliminación de contenido, restricción de comentarios, suspensión temporal o prohibición permanente, sujetas a nuestro proceso de apelaciones dentro de la app."
        ]
      },
      "contact": {
        "heading": "5. Contacto legal y de soporte",
        "paragraphs": [
          "Para consultas sobre los términos o avisos, contacta a support@kurotube.app o envía un informe dentro de la app en Ajustes -> Ayuda y políticas -> Enviar comentarios."
        ]
      }
    }
  },
  "privacy": {
    "title": "Política de privacidad de Tubo Negro",
    "subtitle": "Divulgación transparente de cómo Tubo Negro maneja perfiles de cuenta, preferencias, almacenamiento local y datos de seguridad.",
    "sections": {
      "data-collected": {
        "heading": "1. Información que proporcionas y almacenamiento local primero",
        "paragraphs": [
          "Tubo Negro guarda tu perfil de cuenta (apodo, avatar, género, fecha de nacimiento, biografía, UID), los ajustes de las 12 categorías principales y pestañas avanzadas, el historial de visualización, las listas de reproducción y las descargas sin conexión localmente en tu dispositivo usando IndexedDB y localStorage.",
          "Los ajustes vinculados al dispositivo (selección de tarjeta SD y marcas de tiempo de limpieza de caché local) permanecen estrictamente en este dispositivo y nunca sobrescriben otros dispositivos."
        ]
      },
      "privacy-controls": {
        "heading": "2. Tus controles de privacidad y seguridad",
        "paragraphs": [
          "Controlas la visibilidad de suscripciones, videos que te gustan y listas de reproducción, el modo incógnito de navegación, las ventanas de eliminación automática del historial (7/30/90 días), el bloqueo con PIN de la bóveda privada, los filtros inteligentes de MD, las listas de bloqueo por palabras clave y las restricciones antiacoso.",
          "Las notificaciones de seguridad de la cuenta permanecen activadas por defecto y aún pueden avisarte durante No molestar para que ninguna actividad no autorizada quede oculta."
        ]
      },
      "export-deletion": {
        "heading": "3. Exportación, retención y eliminación de datos",
        "paragraphs": [
          "Puedes exportar una copia de seguridad JSON completa o un archivo OPML de suscripciones en cualquier momento en Ajustes -> Avanzado -> Datos y almacenamiento, o borrar el espacio de caché de la app sin afectar los videos sin conexión.",
          "Las preguntas sobre privacidad y protección de datos pueden enviarse a privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "Normas de la comunidad de Tubo Negro",
    "subtitle": "Mantener Tubo Negro acogedor, libre de spoilers y respetuoso para fans del anime y creadores.",
    "sections": {
      "respect": {
        "heading": "1. Sé respetuoso y cero acoso",
        "paragraphs": [
          "Sin discurso de odio, doxxing, acoso dirigido ni MD explícitos no deseados. Los creadores pueden restringir comentarios, opiniones y mensajes privados a cuentas seguidas o bloquear a usuarios abusivos."
        ]
      },
      "spoilers": {
        "heading": "2. Etiqueta los spoilers de anime y manga",
        "paragraphs": [
          "Activa siempre la etiqueta de spoiler en comentarios, danmaku o publicaciones de la comunidad que contengan giros recientes de la trama de episodios para que la protección contra spoilers pueda proteger a otros fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Denuncias y apelaciones",
        "paragraphs": [
          "Denuncia las infracciones directamente desde cualquier video, comentario o chat, o contacta a safety@kurotube.app. Las advertencias de aplicación y las eliminaciones se pueden apelar limpiamente dentro de Estudio del creador."
        ]
      }
    }
  }
};

export const enZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Series de anime de temporada, AMV, desgloses de sakuga y reseñas de episodios recientes.",
      "tagline": "Sakuga, AMV y temporada",
      "subCategories": {
        "seasonal-series": "Series de temporada",
        "anime-mv": "MV de anime / AMV",
        "sakuga": "Sakuga y análisis",
        "anime-recommendations": "Recomendaciones"
      }
    },
    "animation": {
      "name": "Animación",
      "description": "Animación original 2D/3D, CGI, rigging de personajes y muestras de animadores independientes.",
      "tagline": "2D, 3D CGI e indie",
      "subCategories": {
        "animation-2d": "Animación 2D",
        "animation-3d": "3D y CGI",
        "motion-graphics": "Gráficos en movimiento",
        "indie-short": "Cortos indie"
      }
    },
    "music": {
      "name": "Música",
      "description": "Covers de J-pop, bandas sonoras orquestales, lo-fi relajante, guitarra acústica y arreglos originales.",
      "tagline": "OST, lo-fi y covers",
      "subCategories": {
        "cover-acoustic": "Cover y acústico",
        "ost-orchestra": "OST y orquesta",
        "lofi-chill": "Lo-fi y relax",
        "synth-electronic": "Synth y electrónica"
      }
    },
    "dance": {
      "name": "Baile",
      "description": "Covers de baile idol, danzas tradicionales de Nusantara y freestyle callejero moderno.",
      "tagline": "Coreografía y escenario",
      "subCategories": {
        "dance-cover": "Cover de baile",
        "traditional-dance": "Baile tradicional",
        "freestyle": "Freestyle y callejero"
      }
    },
    "games": {
      "name": "Juegos",
      "description": "Gameplay emocionante, guías de jefes, análisis de lore y momentos destacados de esports.",
      "tagline": "Esports, lore y juego",
      "subCategories": {
        "walkthrough": "Gameplay y guías",
        "esports": "Esports",
        "game-reviews": "Reseñas",
        "lore-secrets": "Lore y secretos"
      }
    },
    "knowledge": {
      "name": "Conocimiento",
      "description": "Ciencia popular, astronomía, historia cultural, idioma japonés y lógica.",
      "tagline": "Ciencia, historia e idioma",
      "subCategories": {
        "science-space": "Ciencia y espacio",
        "history-culture": "Historia y cultura",
        "language": "Aprendizaje de idiomas"
      }
    },
    "technology": {
      "name": "Tecnología",
      "description": "Programación web y Android, tutoriales creativos, reseñas de gadgets e IA práctica.",
      "tagline": "Programación, gadgets e IA",
      "subCategories": {
        "coding-ai": "Programación e IA",
        "gadget-reviews": "Reseñas de gadgets",
        "uiux-creative": "Diseño y creatividad"
      }
    },
    "lifestyle": {
      "name": "Estilo de vida",
      "description": "Vlogs diarios, escritorios estéticos, rutinas de productividad y viajes.",
      "tagline": "Vlog, setup y viajes",
      "subCategories": {
        "daily-vlog": "Vlog diario",
        "productivity": "Productividad",
        "travel": "Viajes"
      }
    },
    "food": {
      "name": "Comida",
      "description": "Recetas caseras de ramen, comida callejera, postres japoneses y artesanía del matcha.",
      "tagline": "Ramen, recetas y café",
      "subCategories": {
        "home-recipes": "Recetas caseras",
        "japanese-asian-food": "Comida japonesa y asiática",
        "cafe-drinks": "Café y bebidas"
      }
    },
    "animals": {
      "name": "Animales",
      "description": "Momentos lindos de gatos, acuarios de océano y pulpos, y educación sobre vida silvestre.",
      "tagline": "Mascotas, vida marina y vida silvestre",
      "subCategories": {
        "cats-dogs": "Mascotas",
        "marine-life": "Vida marina",
        "wildlife-education": "Vida silvestre"
      }
    },
    "sports": {
      "name": "Deportes",
      "description": "Entrenamientos fitness, bádminton, carreras matutinas y análisis de partidos.",
      "tagline": "Arena, raqueta y fitness",
      "subCategories": {
        "workout": "Entrenamiento",
        "badminton-football": "Bádminton y fútbol"
      }
    },
    "film": {
      "name": "Cine",
      "description": "Cortometrajes indie, desgloses de cinematografía y gradación de color cinematográfica.",
      "tagline": "Cine, estudio e indie",
      "subCategories": {
        "short-film": "Cortometraje",
        "cinematography": "Cinematografía"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Todo",
    "anime": "Anime",
    "animation": "Animación",
    "music": "Música",
    "games": "Juegos",
    "knowledge": "Ciencia",
    "technology": "Tecnología",
    "food": "Comida",
    "film": "Cine",
    "new_creators": "Creadores nuevos"
  }
};

export const enSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Perfil de cuenta",
    "time-management": "Gestión del tiempo",
    "notification": "Notificación",
    "message-settings": "Ajustes de mensajes",
    "other-settings": "Otros ajustes",
    "quality": "Calidad",
    "playback": "Reproducción",
    "data-saving": "Ahorro de datos",
    "downloads": "Descargas",
    "livestream": "Transmisión en vivo",
    "accessibility": "Accesibilidad",
    "help-and-policy": "Ayuda y políticas"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Subir, recortar en cuadrado o eliminar imagen de perfil (máx. 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Apodo",
      "description": "De 2 a 24 caracteres, con filtro de groserías, enfriamiento de 7 días entre cambios."
    },
    "S01-03": {
      "label": "Género",
      "description": "Elige Masculino, Femenino, No binario o Prefiero no decirlo."
    },
    "S01-04": {
      "label": "Fecha de nacimiento",
      "description": "Selector de fecha accesible; sin fechas futuras; pide confirmación al cambiar."
    },
    "S01-05": {
      "label": "Firma personal",
      "description": "Biografía multilínea de hasta 120 caracteres con contador en vivo."
    },
    "S01-06": {
      "label": "UID (Identificación única)",
      "description": "Identificador de cuenta de solo lectura con botón de copiar con un toque."
    },
    "S01-07": {
      "label": "Código QR de perfil",
      "description": "Código QR de perfil que funciona sin conexión, con guardar, compartir y copiar enlace."
    },
    "S02-01": {
      "label": "Estadística gráfica",
      "description": "Gráfico de tiempo de visualización diario, semanal y mensual con desglose por categoría y tabla de datos accesible."
    },
    "S02-02": {
      "label": "Recuérdame cuando sea hora de dormir",
      "description": "Aviso suave de relajación durante tu ventana de sueño con posponer 10 min y descartar."
    },
    "S02-03": {
      "label": "Recuérdame tomar un descanso",
      "description": "Pausa la reproducción activa en el intervalo elegido (15–90 min) con Reanudar o Descartar."
    },
    "S02-04": {
      "label": "Límite del feed de Shorts",
      "description": "Muestra la tarjeta de parada de Tako cuando el tiempo diario de visualización de Shorts alcanza el límite."
    },
    "S03-01": {
      "label": "Interruptor principal",
      "description": "Abre los ajustes de permiso de notificaciones del sistema operativo del dispositivo o del navegador."
    },
    "S03-02": {
      "label": "No molestar",
      "description": "Silencia las notificaciones no críticas manteniendo activas las alertas de seguridad de la cuenta."
    },
    "S03-03": {
      "label": "Notificación de interacción [me gusta, comentario, @]",
      "description": "Recibe notificaciones cuando los usuarios dan me gusta, comentan o te mencionan con @ en tu contenido."
    },
    "S03-04": {
      "label": "Resumen programado",
      "description": "Agrupa las actualizaciones en un resumen de notificaciones programado."
    },
    "S03-05": {
      "label": "Suscripciones",
      "description": "Avisar cuando los creadores suscritos suban videos nuevos o estrenos."
    },
    "S03-06": {
      "label": "Recordatorios de actualizaciones de anime/drama",
      "description": "Avisar cuando se publiquen actualizaciones de anime o drama que sigues."
    },
    "S03-07": {
      "label": "Recordatorios de actualizaciones de series",
      "description": "Avisar sobre episodios o temporadas nuevas de series seguidas."
    },
    "S03-08": {
      "label": "Recordatorios de actualizaciones de contenido buscado",
      "description": "Alertas para temas de búsqueda guardados y subidas nuevas que coincidan."
    },
    "S03-09": {
      "label": "Otros recordatorios de suscripción/programados",
      "description": "Recordatorios adicionales de canales seguidos y estrenos."
    },
    "S03-10": {
      "label": "Videos recomendados",
      "description": "Recomendaciones de videos seleccionadas según tus intereses."
    },
    "S03-11": {
      "label": "Formas recomendadas de crear",
      "description": "Inspiración para creadores, plantillas en tendencia y retos de remix."
    },
    "S03-12": {
      "label": "Actividad en mi canal",
      "description": "Hitos de suscriptores, interacción comunitaria y menciones del canal."
    },
    "S03-13": {
      "label": "Actividad en mis comentarios",
      "description": "Respuestas, corazones de creadores y me gusta en comentarios que publicaste."
    },
    "S03-14": {
      "label": "Contenido promocional y ofertas",
      "description": "Solo con suscripción voluntaria: anuncios de eventos de temporada y campañas destacadas."
    },
    "S03-15": {
      "label": "Menciones",
      "description": "Avisar cuando otro creador o usuario mencione tu identificador con @."
    },
    "S03-16": {
      "label": "Actualizaciones del producto",
      "description": "Lanzamientos de funciones, mejoras y anuncios de la plataforma."
    },
    "S03-17": {
      "label": "Ver en TV",
      "description": "Notificaciones al transmitir o emparejar con dispositivos Smart TV."
    },
    "S03-18": {
      "label": "Desactivar sonidos y vibraciones",
      "description": "Mostrar notificaciones silenciosas sin sonidos de notificación ni vibración háptica."
    },
    "S03-19": {
      "label": "Reproduciendo ahora",
      "description": "Mostrar notificación persistente de control multimedia durante la reproducción en segundo plano."
    },
    "S03-20": {
      "label": "Otros que reutilizan mi contenido",
      "description": "Avisar cuando los espectadores creen clips, reacciones o duetos a partir de tus videos."
    },
    "S03-21": {
      "label": "Notificaciones del servicio de subida",
      "description": "Alertas de finalización de subida, preparación de codificación y resultados de QA previo."
    },
    "S03-22": {
      "label": "Notificaciones de servicios de valor agregado",
      "description": "Insignias de creador, recompensas de misiones de temporada y actualizaciones de monedas virtuales."
    },
    "S03-23": {
      "label": "Notificación de seguridad de la cuenta",
      "description": "Alertas críticas por inicios de sesión en dispositivos nuevos, cambios de contraseña/PIN y MFA."
    },
    "S03-24": {
      "label": "Recordatorio en banner superior dentro de la app",
      "description": "Mostrar banners de notificación superiores no bloqueantes mientras navegas dentro de Tubo Negro."
    },
    "S04-01": {
      "label": "Notificación",
      "description": "Activar o silenciar notificaciones de mensajes directos y salas de chat entrantes."
    },
    "S04-02": {
      "label": "Filtro inteligente de mensajes directos",
      "description": "Filtrar automáticamente spam, enlaces sospechosos y ráfagas de remitentes desconocidos."
    },
    "S04-03": {
      "label": "Gestionar palabras clave de la lista de bloqueo predeterminada de mensajes",
      "description": "Agregar, activar, eliminar o restablecer palabras clave que ocultan automáticamente los mensajes coincidentes."
    },
    "S04-04": {
      "label": "Respuestas y @",
      "description": "Elige quién puede notificarte o contactarte mediante respuestas y menciones con @."
    },
    "S04-05": {
      "label": "Me gusta",
      "description": "Elige de quién son los me gusta que activan notificaciones en tus videos y comentarios."
    },
    "S04-06": {
      "label": "Nuevos seguidores",
      "description": "Notificación reciente, Nunca o resumen Recuérdame para nuevos seguidores."
    },
    "S04-07": {
      "label": "Contraer mensajes de usuarios mencionados",
      "description": "Contraer mensajes de hilos con varias menciones en vistas previas compactas expandibles."
    },
    "S04-08": {
      "label": "Gestión de la lista de bloqueo",
      "description": "Ver y desbloquear usuarios bloqueados; sincronizado directamente con los usuarios bloqueados de Privacidad."
    },
    "S04-09": {
      "label": "Notificación antiacoso",
      "description": "Restringir por separado quién puede publicar comentarios, opiniones o enviar mensajes privados."
    },
    "S05-01": {
      "label": "Liberar espacio de almacenamiento",
      "description": "Recuperar miniaturas en caché y datos temporales sin eliminar descargas ni la cuenta."
    },
    "S05-02": {
      "label": "Ajustes de marca de agua en imágenes",
      "description": "Elige Desactivado, Centro de la imagen o Inferior derecho para imágenes exportadas/compartidas."
    },
    "S05-03": {
      "label": "Preparar automáticamente paquetes de instalación con Wi-Fi",
      "description": "Prepara actualizaciones del shell de la app solo cuando estés conectado a Wi-Fi sin medidor."
    },
    "S05-04": {
      "label": "Salto automático desde el portapapeles",
      "description": "Ofrecer un aviso explícito en banner cuando pegues/enfoques con un enlace de Tubo Negro."
    },
    "S05-05": {
      "label": "Compartir rápido de capturas de pantalla",
      "description": "Botón de compartir rápido después de capturar un fotograma del reproductor (respeta las reglas de Bóveda/Incógnito)."
    },
    "S05-06": {
      "label": "Temporizador",
      "description": "Pausar automáticamente la reproducción después de Desactivado, 15, 30, 60, 120 min o duración personalizada."
    },
    "S06-01": {
      "label": "Calidad de video en redes móviles",
      "description": "Automático (recomendado), Mayor calidad de imagen o Ahorro de datos con datos móviles."
    },
    "S06-02": {
      "label": "Calidad de video con Wi-Fi",
      "description": "Radio de submenú: Automático (recomendado), Mayor calidad de imagen o Ahorro de datos."
    },
    "S06-03": {
      "label": "Calidad de audio",
      "description": "Selecciona la preferencia de transmisión de audio de Mayor calidad de audio o Normal."
    },
    "S07-01": {
      "label": "Reproducir automáticamente el siguiente video",
      "description": "Avanzar automáticamente al siguiente video o episodio cuando termine la reproducción."
    },
    "S07-02": {
      "label": "Doble toque para buscar",
      "description": "Intervalo de búsqueda de 5 a 60 segundos (paso de 5 s), usado para doble toque y teclas de flecha."
    },
    "S07-03": {
      "label": "Zoom para ajustar a la pantalla",
      "description": "El modo de aspecto predeterminado del video llena la ventana sin barras negras de letterbox."
    },
    "S07-04": {
      "label": "Picture-in-Picture",
      "description": "Permitir reproducción flotante Picture-in-Picture donde lo admita tu navegador/dispositivo."
    },
    "S08-01": {
      "label": "Modo de ahorro de datos",
      "description": "Interruptor principal que aplica límites conscientes de datos en transmisión y descargas."
    },
    "S08-02": {
      "label": "Reducir la calidad de descarga inteligente",
      "description": "Limitar las descargas inteligentes recomendadas en segundo plano a 360p."
    },
    "S08-03": {
      "label": "Reducir la calidad de descarga",
      "description": "Limitar automáticamente las descargas sin conexión a 480p o menos."
    },
    "S08-04": {
      "label": "Descargar solo con Wi-Fi o datos sin restricción",
      "description": "Pausar descargas en redes móviles con medidor a menos que se anule explícitamente."
    },
    "S08-05": {
      "label": "Subir solo con Wi-Fi",
      "description": "Poner en cola las subidas de videos del creador en redes móviles hasta que haya Wi-Fi disponible."
    },
    "S08-06": {
      "label": "Reproducción silenciada si los feeds solo con Wi-Fi",
      "description": "Desactivar vistas previas animadas al pasar el cursor/en línea con datos móviles; cargar solo con Wi-Fi."
    },
    "S08-07": {
      "label": "Seleccionar calidad para cada video",
      "description": "Solicitar elección de calidad en reproducción con datos móviles en lugar de usar el automático predeterminado."
    },
    "S08-08": {
      "label": "Recordatorio de uso de datos móviles",
      "description": "Avisar cuando la transmisión de alta tasa de bits use datos móviles significativos."
    },
    "S08-09": {
      "label": "Reducir la calidad de video",
      "description": "Limitar dinámicamente la tasa de bits/resolución de reproducción para conservar ancho de banda."
    },
    "S09-01": {
      "label": "Calidad de descarga",
      "description": "Resolución sin conexión predeterminada: 144p, 240p, 360p, 480p, 720p, 1080p o 1440p."
    },
    "S09-02": {
      "label": "Descargar solo con Wi-Fi",
      "description": "Requerir conexión Wi-Fi antes de iniciar nuevas descargas de videos."
    },
    "S09-03": {
      "label": "Descargas recomendadas",
      "description": "Permitir que Tubo Negro sugiera o ponga en cola selecciones inteligentes sin conexión con Wi-Fi."
    },
    "S09-04": {
      "label": "Usar tarjeta SD",
      "description": "Guardar videos sin conexión en almacenamiento SD extraíble cuando esté disponible en Android."
    },
    "S09-05": {
      "label": "Eliminar todas las descargas",
      "description": "Eliminar todos los videos sin conexión con aviso de confirmación que muestra cantidad y tamaño liberado."
    },
    "S09-06": {
      "label": "Almacenamiento disponible",
      "description": "Barra visual de Almacenamiento interno (y Tarjeta SD si está presente) usando la cuota real de almacenamiento."
    },
    "S10-01": {
      "label": "Retener para revisión",
      "description": "Retener automáticamente mensajes de chat en vivo marcados o potencialmente inapropiados."
    },
    "S10-02": {
      "label": "Fans destacados (tabla de líderes)",
      "description": "Mostrar la tabla de líderes Fans destacados durante transmisiones en vivo y estrenos del canal."
    },
    "S10-03": {
      "label": "EXP por tiempo de visualización",
      "description": "Ganar y otorgar EXP de tiempo de visualización en vivo hacia insignias de temporada."
    },
    "S10-04": {
      "label": "Celebraciones de superchat y pegatinas",
      "description": "Mostrar animaciones de celebración para pegatinas de superchat virtual en el chat en vivo."
    },
    "S11-01": {
      "label": "Reproductor accesible",
      "description": "Mantener visibles los controles del reproductor más tiempo con controles de omitir/subtítulos claros y enfocables."
    },
    "S12-01": {
      "label": "Ayuda",
      "description": "Abrir el Centro de ayuda FAQ con búsqueda instantánea y guías por tema."
    },
    "S12-02": {
      "label": "Política de privacidad de Tubo Negro",
      "description": "Lee cómo Tubo Negro protege tu cuenta, datos locales y controles de privacidad.",
      "submenuGroupLabel": "Centro de información"
    },
    "S12-03": {
      "label": "Términos de servicio de Tubo Negro",
      "description": "Revisa las reglas de uso, la propiedad del creador y las pautas de monedas virtuales.",
      "submenuGroupLabel": "Centro de información"
    },
    "S12-04": {
      "label": "Enviar comentarios",
      "description": "Envía informes de errores o sugerencias directamente a la base de datos para revisión del administrador.",
      "submenuGroupLabel": "Centro de información"
    },
    "S12-05": {
      "label": "Acerca de Tubo Negro",
      "description": "Versión de la app, hash de compilación, licencias de código abierto, instalación PWA y Normas de la comunidad.",
      "submenuGroupLabel": "Centro de información"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Cuenta",
      "description": "Subperfiles, identidad conectada y estado de eliminación"
    },
    "adv-appearance": {
      "title": "Apariencia",
      "description": "Oscuro, Claro, AMOLED, Alto contraste, Estudio de temas y movimiento"
    },
    "adv-language-region": {
      "title": "Idioma",
      "description": "Idioma de la app y traducción de publicaciones con IA"
    },
    "adv-player": {
      "title": "Reproductor",
      "description": "Velocidad, bucle, atajos de teclado reasignables y gestos"
    },
    "adv-audio": {
      "title": "Audio",
      "description": "SFX, preajustes de ecualizador, normalización de volumen y pistas de audio"
    },
    "adv-subtitles": {
      "title": "Subtítulos",
      "description": "Tamaño de subtítulos, opacidad de fondo, bilingüe, SDH, AD y Lengua de signos"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Densidad, opacidad, velocidad de danmaku y enlace a la protección contra spoilers"
    },
    "adv-background-playback": {
      "title": "Reproducción en segundo plano",
      "description": "Modo solo audio y controles de reproducción en segundo plano"
    },
    "adv-data-storage": {
      "title": "Datos y almacenamiento",
      "description": "Eliminación automática del historial, limpieza de caché, nivel de rendimiento, exportar/importar"
    },
    "adv-notifications": {
      "title": "Notificaciones",
      "description": "Horas silenciosas, zona horaria, límites de frecuencia y Resumen inteligente"
    },
    "adv-privacy": {
      "title": "Privacidad",
      "description": "Incógnito, Bóveda privada, suscripciones, me gusta y lista de bloqueo"
    },
    "adv-security": {
      "title": "Seguridad",
      "description": "Contraseña, 2FA/TOTP, Passkeys, PIN de bloqueo de la app, sesiones activas y registro de auditoría"
    },
    "adv-parental-controls": {
      "title": "Controles parentales",
      "description": "Modo niños, informe semanal para niños y bloqueo con PIN de Shorts/tiempo"
    },
    "adv-about": {
      "title": "Acerca de",
      "description": "Términos, Política de privacidad, Normas de la comunidad, Comentarios, Licencias"
    }
  },
  "validation": {
    "nicknameLength": "El apodo debe tener de 2 a 24 caracteres",
    "nicknameProhibited": "El apodo contiene una palabra reservada o prohibida",
    "payloadObject": "La carga de ajustes debe ser un objeto",
    "invalidGender": "Selección de género no válida",
    "futureDob": "La fecha de nacimiento no puede ser futura",
    "signatureMax": "La longitud máxima de la firma personal es de 120 caracteres",
    "invalidCertification": "Estado de certificación no válido",
    "breakIntervalRange": "El intervalo de descanso debe estar entre 5 y 240 minutos",
    "shortsLimitRange": "El límite de Shorts debe estar entre 5 y 360 minutos",
    "invalidRepliesAudience": "Opción de audiencia de Respuestas y @ no válida",
    "invalidLikesAudience": "Opción de audiencia de Me gusta no válida",
    "invalidFollowersOption": "Opción de Nuevos seguidores no válida",
    "invalidFieldAudience": "Valor de audiencia de {field} no válido",
    "invalidBlocklistArray": "Matriz de palabras clave de lista de bloqueo no válida",
    "invalidWatermark": "Colocación de marca de agua no válida",
    "invalidDefaultImageQuality": "Calidad de imagen predeterminada no válida",
    "invalidTimerOption": "Opción de temporizador no válida",
    "customTimerRange": "Los minutos del temporizador personalizado deben estar entre 1 y 600",
    "invalidSleepReminder": "Opción de recordatorio de sueño no válida",
    "invalidMobileQuality": "Calidad de red móvil no válida",
    "invalidWifiQuality": "Calidad de Wi-Fi no válida",
    "invalidAudioQuality": "Calidad de audio no válida",
    "doubleTapRange": "La búsqueda con doble toque debe ser de 5 a 60 segundos (paso de 5)",
    "invalidSingleColAutoplay": "Opción de reproducción automática de una columna no válida",
    "invalidHomepageAutoplay": "Opción de reproducción automática de la página principal no válida",
    "invalidPipSize": "Opción de tamaño PiP no válida",
    "invalidAudioDynamic": "Modo dinámico de audio no válido",
    "invalidColorFilter": "Modo de filtro de color no válido",
    "invalidDownloadRes": "Resolución de descarga no válida",
    "invalidHideControlsDelay": "Retraso para ocultar controles del reproductor no válido",
    "invalidThemeMode": "Modo de tema no válido",
    "invalidMotionMode": "Modo de movimiento no válido",
    "invalidLanguage": "Selección de idioma no válida",
    "invalidAiTranslation": "Ajuste de traducción con IA no válido",
    "fontScaleRange": "La escala de fuente debe estar entre 85% y 200%",
    "unknownGroup": "Grupo de ajustes desconocido: {groupId}"
  }
};

export const enHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-akun-1": {
    "title": "Cómo registrar una cuenta nueva y autenticarte en Tubo Negro",
    "summary": "Tubo Negro ofrece una incorporación flexible para nuevos espectadores. Puedes registrar una cuenta oficial usando el inicio de sesión verificado de Google o explorar contenido inmediatamente mediante el Modo invitado sin registrarte por adelantado.",
    "prerequisites": "Una conexión a internet activa y una cuenta de Google activa si quieres sincronizar datos entre dispositivos.",
    "notes": "Para usuarios del Modo invitado, todos los datos se guardan localmente en tu dispositivo. Puedes vincular una cuenta oficial de Google en cualquier momento en Ajustes de cuenta sin perder el historial de visualización local.",
    "steps": [
      {
        "title": "Abrir el menú de navegación del usuario",
        "description": "En la página principal de Tubo Negro, toca el icono de perfil de usuario en la esquina superior derecha o desliza desde el borde izquierdo para abrir el cajón de navegación.",
        "keywords": [
          "Perfil de usuario",
          "Menú lateral",
          "Tubo Negro"
        ]
      },
      {
        "title": "Elegir tu método de autenticación",
        "description": "Toca Iniciar sesión con Google para sincronización automática mediante el Administrador de credenciales de Google, o toca Explorar como invitado si quieres empezar a ver videos inmediatamente sin credenciales.",
        "keywords": [
          "Iniciar sesión con Google",
          "Administrador de credenciales",
          "Modo invitado"
        ]
      },
      {
        "title": "Confirmar consentimiento y autorización de la cuenta",
        "description": "Sigue el aviso de autorización de Inicio de sesión con un toque. Una vez completada la verificación, tu perfil queda activo con acceso al historial y las listas de reproducción.",
        "keywords": [
          "Inicio de sesión con un toque",
          "Autorización de la cuenta",
          "Perfil de usuario"
        ]
      }
    ]
  },
  "art-akun-2": {
    "title": "Guía para actualizar el nombre para mostrar, el identificador de usuario y la foto de avatar del canal",
    "summary": "Cada creador y fan del anime en Tubo Negro puede personalizar su identidad de canal para construir una presencia distinta y reconocible en la comunidad.",
    "prerequisites": "Cuenta de usuario iniciada con una imagen 1:1 JPG, PNG o WebP para el avatar.",
    "notes": "Los cambios de identificador del canal están limitados a dos veces cada 14 días para mantener consistentes los enlaces de tu canal.",
    "steps": [
      {
        "title": "Abrir tu página de canal",
        "description": "Toca la pestaña Perfil en la barra de navegación inferior y luego selecciona Tu canal.",
        "keywords": [
          "Perfil",
          "Tu canal",
          "Identidad"
        ]
      },
      {
        "title": "Abrir el formulario de edición de identidad",
        "description": "Toca Editar perfil debajo de la tarjeta del nombre de tu canal para abrir el editor de perfil.",
        "keywords": [
          "Editar perfil",
          "Formulario"
        ]
      },
      {
        "title": "Actualizar detalles y subir un avatar nuevo",
        "description": "Introduce un Nombre para mostrar nuevo y un Identificador de canal único (formato @nombredeusuario). Toca el icono de cámara en tu foto de perfil para elegir un avatar nuevo desde tu dispositivo.",
        "keywords": [
          "Nombre para mostrar",
          "Identificador de canal",
          "Avatar"
        ]
      },
      {
        "title": "Guardar tus cambios",
        "description": "Revisa el texto de tu biografía y la foto seleccionada, luego toca Guardar cambios. Las actualizaciones se aplican inmediatamente en todo Tubo Negro.",
        "keywords": [
          "Guardar cambios",
          "Red de Tubo Negro"
        ]
      }
    ]
  },
  "art-akun-3": {
    "title": "Procedimiento de recuperación de contraseña y manejo de cuentas bloqueadas",
    "summary": "Si olvidas tu contraseña o tu cuenta queda bloqueada temporalmente por seguridad, Tubo Negro ofrece recuperación de autoservicio basada en correo electrónico cifrado.",
    "prerequisites": "Acceso a la bandeja de entrada de la dirección de correo electrónico registrada en tu cuenta de Tubo Negro.",
    "notes": "Si el correo de recuperación no está en tu bandeja principal, revisa tu carpeta de Spam o Promociones.",
    "steps": [
      {
        "title": "Abrir la recuperación de cuenta",
        "description": "En el diálogo de inicio de sesión, toca el enlace ¿Olvidaste tu contraseña? debajo del campo de entrada.",
        "keywords": [
          "¿Olvidaste tu contraseña?",
          "Recuperación de cuenta"
        ]
      },
      {
        "title": "Enviar una solicitud de enlace de restablecimiento",
        "description": "Introduce tu dirección de correo electrónico registrada y toca Enviar enlace de recuperación.",
        "keywords": [
          "Correo electrónico registrado",
          "Enviar enlace de recuperación"
        ]
      },
      {
        "title": "Verificar usando el enlace de seguridad",
        "description": "Abre tu app de correo, localiza el mensaje oficial de Seguridad de KuroTeam y haz clic en el enlace de verificación dentro de su ventana de validez de 15 minutos.",
        "keywords": [
          "Seguridad de KuroTeam",
          "Enlace de verificación",
          "Vencimiento en 15 minutos"
        ]
      },
      {
        "title": "Crear una contraseña nueva y segura",
        "description": "Elige una contraseña nueva con al menos 8 caracteres que combine mayúsculas, números y símbolos especiales.",
        "keywords": [
          "Contraseña segura",
          "8 caracteres",
          "Símbolos especiales"
        ]
      }
    ]
  },
  "art-akun-4": {
    "title": "Gestionar varias cuentas y cambiar de perfil de canal de creador",
    "summary": "Los usuarios que gestionan varios canales de anime (como canales de curación musical y de juegos) pueden cambiar de perfil sin problemas sin cerrar e iniciar sesión repetidamente.",
    "notes": "Las preferencias de notificación se gestionan de forma independiente para cada perfil de canal.",
    "steps": [
      {
        "title": "Abrir el selector de cuentas",
        "description": "Abre el cajón de navegación y luego toca la flecha pequeña junto a tu nombre de perfil principal.",
        "keywords": [
          "Cajón",
          "Selector de cuentas",
          "Perfil principal"
        ]
      },
      {
        "title": "Seleccionar una cuenta o agregar una nueva",
        "description": "Toca otro perfil de canal guardado de la lista, o toca Agregar cuenta para vincular una cuenta adicional.",
        "keywords": [
          "Agregar cuenta",
          "Lista de canales"
        ]
      },
      {
        "title": "Confirmar cambio de sesión",
        "description": "Tubo Negro carga inmediatamente la configuración, el historial y los permisos del canal elegido.",
        "keywords": [
          "Cambio de sesión",
          "Permisos"
        ]
      }
    ]
  },
  "art-akun-5": {
    "title": "Cómo verificar una dirección de correo electrónico nueva después del registro",
    "summary": "Verificar tu correo te permite recuperar tu cuenta, recibir alertas de seguridad y desbloquear todas las funciones de subida y comentarios en Tubo Negro.",
    "notes": "Los enlaces de verificación siguen siendo válidos durante 24 horas y se pueden reenviar desde Ajustes de cuenta.",
    "steps": [
      {
        "title": "Revisar la bandeja de entrada de tu correo registrado",
        "description": "Abre la bandeja de entrada de tu correo registrado y busca el mensaje oficial de Confirmación de correo de Tubo Negro.",
        "keywords": [
          "Verificación de correo",
          "Bandeja de entrada"
        ]
      },
      {
        "title": "Haz clic en Confirmar o introduce el código",
        "description": "Toca Verificar ahora dentro del correo o introduce el código de confirmación de 6 dígitos en el diálogo de verificación de la app.",
        "keywords": [
          "Código de confirmación",
          "Verificar ahora"
        ]
      }
    ]
  },
  "art-akun-6": {
    "title": "Reglas para elegir un identificador @nombredeusuario único y un enlace de canal personalizado",
    "summary": "Los identificadores de canal permiten a los espectadores encontrar tu canal directamente con un prefijo @ y te dan una URL corta personalizada y limpia.",
    "notes": "Los identificadores usados anteriormente se liberan después de un período de enfriamiento de 14 días.",
    "steps": [
      {
        "title": "Abrir Ajustes de identificador en Editar perfil",
        "description": "Ve a Perfil > Editar perfil y localiza el campo Identificador de canal.",
        "keywords": [
          "Identificador de canal",
          "URL corta"
        ]
      },
      {
        "title": "Usar caracteres permitidos por el sistema",
        "description": "Usa de 3 a 30 caracteres con letras minúsculas, números, puntos, guiones bajos o guiones, sin espacios.",
        "keywords": [
          "Caracteres permitidos",
          "Nombre de usuario único"
        ]
      }
    ]
  },
  "art-akun-7": {
    "title": "Subir y personalizar el banner de encabezado de tu canal de creador",
    "summary": "Un banner de canal ofrece una marca visual amplia en la parte superior de tu página de canal en teléfonos y tabletas.",
    "prerequisites": "Prepara una imagen de al menos 2048x1152 píxeles con el texto importante centrado en el área segura.",
    "steps": [
      {
        "title": "Abrir Gestionar canal",
        "description": "Ve a Tu canal y toca Editar perfil o el icono de lápiz en el área del banner.",
        "keywords": [
          "Banner de canal",
          "Editar perfil"
        ]
      },
      {
        "title": "Seleccionar y recortar la imagen del banner",
        "description": "Elige una imagen de tu galería, ajusta el recorte para que la obra principal quepa en vistas móviles y toca Guardar.",
        "keywords": [
          "Recortar banner",
          "Área segura"
        ]
      }
    ]
  },
  "art-akun-8": {
    "title": "Agregar descripciones de biografía, horarios de publicación y enlaces de redes sociales",
    "summary": "Completar la sección Acerca de ayuda a los nuevos espectadores a entender el enfoque de contenido de anime de tu canal y encontrar tus enlaces comunitarios oficiales.",
    "steps": [
      {
        "title": "Abrir el campo Acerca de en Editar perfil",
        "description": "Ve a Perfil > Editar perfil y desplázate hasta Descripción del canal.",
        "keywords": [
          "Biografía del canal",
          "Acerca del canal"
        ]
      },
      {
        "title": "Agregar enlaces oficiales y guardar",
        "description": "Escribe el resumen de tu canal y agrega hasta 5 enlaces externos verificados como X, Discord o tu sitio de creador.",
        "keywords": [
          "Enlaces sociales",
          "Horario de publicación"
        ]
      }
    ]
  },
  "art-akun-9": {
    "title": "Elegibilidad y solicitud de la insignia de canal verificado",
    "summary": "La marca de verificación confirma la autenticidad de estudios oficiales, VTubers, músicos de anisong o creadores populares en Tubo Negro.",
    "prerequisites": "Al menos 10.000 suscriptores activos, un perfil completo y subidas originales consistentes.",
    "steps": [
      {
        "title": "Comprobar elegibilidad en Estudio del creador",
        "description": "Abre Perfil > Estudio del creador > Estado de verificación para comprobar los criterios automáticos de elegibilidad.",
        "keywords": [
          "Insignia verificada",
          "Estado de verificación"
        ]
      },
      {
        "title": "Enviar el formulario de revisión de autenticidad",
        "description": "Adjunta prueba de identidad de marca o enlaces de portafolio oficial, y espera de 5 a 7 días hábiles para la revisión de KuroTeam.",
        "keywords": [
          "Revisión de autenticidad",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-akun-10": {
    "title": "Diferencias de funciones entre el Modo invitado y las cuentas registradas",
    "summary": "Entiende las diferencias entre navegar como invitado e iniciar sesión con una cuenta oficial para elegir lo que se adapte a tus necesidades.",
    "steps": [
      {
        "title": "Comprobar capacidades del Modo invitado",
        "description": "En Modo invitado, puedes ver libremente videos en 60FPS, buscar contenido y mantener el historial local en un dispositivo.",
        "keywords": [
          "Modo invitado",
          "Historial local"
        ]
      },
      {
        "title": "Desbloquear todas las funciones al iniciar sesión",
        "description": "Inicia sesión para suscribirte a canales, publicar danmaku, usar Moneda Negra y sincronizar listas de reproducción en la nube.",
        "keywords": [
          "Cuenta oficial",
          "Sincronización en la nube"
        ]
      }
    ]
  },
  "art-akun-11": {
    "title": "Migrar el historial del Modo invitado y las listas guardadas a una cuenta nueva",
    "summary": "Cuando actualizas del Modo invitado a una cuenta oficial, tu historial local reciente de visualización y tus listas guardadas se fusionan limpiamente.",
    "steps": [
      {
        "title": "Iniciar sesión desde una sesión de invitado activa",
        "description": "Abre el Cajón o Perfil mientras estás en una sesión de invitado, luego toca Iniciar sesión o Registrarte.",
        "keywords": [
          "Migración de datos",
          "Sesión de invitado"
        ]
      },
      {
        "title": "Aprobar la fusión de datos locales",
        "description": "Cuando se te pida, selecciona Fusionar historial local para transferir Ver más tarde y el historial del dispositivo a tu cuenta.",
        "keywords": [
          "Fusionar historial",
          "Ver más tarde"
        ]
      }
    ]
  },
  "art-akun-12": {
    "title": "Cambiar el idioma de la interfaz de la app entre indonesio e inglés",
    "summary": "Tubo Negro admite cambio instantáneo de idioma en vivo en toda la interfaz sin reiniciar la app.",
    "steps": [
      {
        "title": "Abrir Ajustes de pantalla",
        "description": "Abre Ajustes desde la barra lateral o el menú de perfil, luego selecciona Pantalla y app.",
        "keywords": [
          "Ajustes de idioma",
          "Pantalla y app"
        ]
      },
      {
        "title": "Seleccionar tu idioma preferido",
        "description": "Elige inglés o bahasa Indonesia en el selector de idioma. Todas las etiquetas de navegación y menús se actualizan inmediatamente.",
        "keywords": [
          "Indonesio",
          "Inglés"
        ]
      }
    ]
  },
  "art-akun-13": {
    "title": "Cómo solicitar la eliminación permanente de la cuenta y el período de gracia de 14 días",
    "summary": "Los usuarios pueden eliminar permanentemente su cuenta y datos personales con un período de gracia de 14 días que protege contra eliminaciones accidentales.",
    "notes": "Durante el período de gracia de 14 días, puedes cancelar la eliminación en cualquier momento volviendo a iniciar sesión.",
    "steps": [
      {
        "title": "Acceder a las opciones de eliminación en Ajustes",
        "description": "Ve a Ajustes > Cuenta y seguridad y desplázate hasta la Zona de peligro en la parte inferior.",
        "keywords": [
          "Eliminar cuenta",
          "Zona de peligro"
        ]
      },
      {
        "title": "Confirmar el programa de eliminación",
        "description": "Toca Solicitar eliminación de cuenta y completa la verificación. La cuenta entra en una retención de 14 días antes de la eliminación permanente.",
        "keywords": [
          "Período de gracia de 14 días",
          "Eliminación permanente"
        ]
      }
    ]
  },
  "art-akun-14": {
    "title": "Cancelar una solicitud de eliminación de cuenta antes de la fecha límite",
    "summary": "Si cambias de opinión después de programar el cierre de la cuenta, puedes restaurar tu cuenta con un toque.",
    "steps": [
      {
        "title": "Volver a iniciar sesión en la cuenta programada",
        "description": "Inicia sesión usando tu correo y contraseña antes de la fecha programada de eliminación.",
        "keywords": [
          "Cancelar eliminación de cuenta",
          "Reactivación"
        ]
      },
      {
        "title": "Toca Cancelar eliminación",
        "description": "Abre Ajustes > Cuenta y seguridad y toca Cancelar eliminación de cuenta para restaurar todos los servicios.",
        "keywords": [
          "Recuperación de cuenta",
          "Reactivación"
        ]
      }
    ]
  },
  "art-akun-15": {
    "title": "Descargar una copia de tus datos personales y archivo de actividad",
    "summary": "La exportación de datos te permite respaldar el historial de visualización, comentarios y metadatos de videos en formato JSON o CSV.",
    "steps": [
      {
        "title": "Abrir Ajustes de privacidad y datos",
        "description": "Navega a Ajustes > Privacidad y datos y elige Exportar mis datos.",
        "keywords": [
          "Exportar datos",
          "Archivo personal"
        ]
      },
      {
        "title": "Elegir categorías y descargar archivo",
        "description": "Marca las categorías de datos a incluir y toca Crear archivo. Se envía un enlace de descarga a tu correo verificado.",
        "keywords": [
          "JSON",
          "CSV",
          "Descargar archivo"
        ]
      }
    ]
  },
  "art-akun-16": {
    "title": "Vincular y cambiar la dirección de correo electrónico principal en Tubo Negro",
    "summary": "Actualizar tu correo principal garantiza que las alertas de seguridad y notificaciones sigan llegando si tu bandeja antigua se retira.",
    "steps": [
      {
        "title": "Ir a Ajustes de cuenta y seguridad",
        "description": "Abre Ajustes y selecciona Correo electrónico registrado en la parte superior de la pestaña Cuenta y seguridad.",
        "keywords": [
          "Cambiar correo",
          "Correo principal"
        ]
      },
      {
        "title": "Verificar la propiedad de los correos antiguo y nuevo",
        "description": "Confirma mediante el OTP enviado a tu correo antiguo, luego haz clic en el enlace de activación en tu bandeja nueva.",
        "keywords": [
          "Verificar correo nuevo",
          "OTP"
        ]
      }
    ]
  },
  "art-akun-17": {
    "title": "Gestionar el estado en línea del perfil y la disponibilidad en la comunidad",
    "summary": "Puedes controlar si el punto verde de indicador en línea en tu avatar es visible para creadores y amigos.",
    "steps": [
      {
        "title": "Abrir Ajustes de privacidad del perfil",
        "description": "Ve a Perfil > Ajustes > Privacidad y datos.",
        "keywords": [
          "Estado en línea",
          "Privacidad del perfil"
        ]
      },
      {
        "title": "Activar o desactivar el indicador de presencia",
        "description": "Activa o desactiva Mostrar estado en línea según tu preferencia de privacidad.",
        "keywords": [
          "Punto verde",
          "Privacidad"
        ]
      }
    ]
  },
  "art-akun-18": {
    "title": "Sincronizar perfil y preferencias entre teléfono y tableta",
    "summary": "Las listas de reproducción, el progreso de reproducción y las preferencias de pantalla se sincronizan automáticamente cuando inicias sesión en otro dispositivo.",
    "steps": [
      {
        "title": "Usar la misma cuenta de Google o correo",
        "description": "Verifica que ambos dispositivos hayan iniciado sesión en el mismo ID de cuenta de Tubo Negro.",
        "keywords": [
          "Sincronizar",
          "Varios dispositivos"
        ]
      },
      {
        "title": "Deslizar hacia abajo para actualizar datos",
        "description": "Desliza hacia abajo para actualizar en Perfil o Inicio para cargar inmediatamente tu progreso de visualización más reciente.",
        "keywords": [
          "Deslizar para actualizar",
          "Progreso de visualización"
        ]
      }
    ]
  },
  "art-akun-19": {
    "title": "Cambiar tu contraseña de cuenta periódicamente en Ajustes de seguridad",
    "summary": "Actualizar tu contraseña regularmente ayuda a proteger las cuentas de creadores contra filtraciones de credenciales en servicios de terceros.",
    "steps": [
      {
        "title": "Abrir el formulario Cambiar contraseña",
        "description": "Ve a Ajustes > Cuenta y seguridad y encuentra el panel Cambiar contraseña.",
        "keywords": [
          "Cambiar contraseña",
          "Seguridad de la cuenta"
        ]
      },
      {
        "title": "Introducir contraseñas actual y nueva",
        "description": "Introduce tu contraseña actual, escribe una contraseña nueva de al menos 8 caracteres y confírmala, luego toca Guardar.",
        "keywords": [
          "Contraseña actual",
          "Contraseña nueva"
        ]
      }
    ]
  },
  "art-akun-20": {
    "title": "Configurar tarjetas de perfil público en tu página de canal",
    "summary": "Tu tarjeta de perfil público muestra el recuento de suscriptores, el total de videos y un resumen corto visible para los visitantes.",
    "steps": [
      {
        "title": "Obtener vista previa de tu canal público",
        "description": "Abre Perfil y toca Ver canal para inspeccionar cómo los visitantes ven tu canal.",
        "keywords": [
          "Ver canal",
          "Tarjeta de perfil"
        ]
      },
      {
        "title": "Ajustar diseño y visibilidad",
        "description": "Usa los interruptores de privacidad para decidir si tu lista de suscripciones y videos que te gustan aparecen en pestañas públicas.",
        "keywords": [
          "Pestañas públicas",
          "Visibilidad"
        ]
      }
    ]
  },
  "art-akun-21": {
    "title": "Agregar un número de teléfono de respaldo para recuperación de emergencia",
    "summary": "Un número de teléfono móvil activo sirve como respaldo rápido si pierdes el acceso a tu bandeja de correo principal.",
    "steps": [
      {
        "title": "Abrir Ajustes de seguridad de la cuenta",
        "description": "Navega a Ajustes > Cuenta y seguridad y elige Teléfono de recuperación.",
        "keywords": [
          "Número de teléfono",
          "Recuperación de emergencia"
        ]
      },
      {
        "title": "Verificar el código SMS de 6 dígitos",
        "description": "Introduce tu número de teléfono con código de país (p. ej. +62) y envía el código SMS de 6 dígitos.",
        "keywords": [
          "Código SMS",
          "Código de país"
        ]
      }
    ]
  },
  "art-akun-22": {
    "title": "Manejar avisos de suspensión temporal de cuenta",
    "summary": "Entiende las razones de suspensión temporal y cómo enviar una apelación oficial si una restricción se activó por error.",
    "steps": [
      {
        "title": "Leer la razón del aviso",
        "description": "Revisa los detalles de la restricción enviados a tu correo registrado o mostrados en el banner de inicio de sesión.",
        "keywords": [
          "Cuenta suspendida",
          "Infracción de políticas"
        ]
      },
      {
        "title": "Enviar una apelación mediante el formulario de soporte",
        "description": "Toca Enviar apelación y explica claramente el contexto para que los moderadores puedan revisar el estado de tu cuenta.",
        "keywords": [
          "Enviar apelación",
          "Moderadores"
        ]
      }
    ]
  },
  "art-akun-23": {
    "title": "Configurar preferencias de zona horaria y formatos de fecha de estreno",
    "summary": "Los ajustes de zona horaria garantizan que las cuentas atrás de Estreno de anime y los horarios de publicación de episodios nuevos reflejen tu hora local con precisión.",
    "steps": [
      {
        "title": "Abrir Ajustes de pantalla y app",
        "description": "Ve a Ajustes > Pantalla y app y localiza Zona horaria.",
        "keywords": [
          "Zona horaria",
          "Hora local"
        ]
      },
      {
        "title": "Activar detección automática del dispositivo",
        "description": "Elige Seguir zona horaria del sistema o selecciona manualmente una zona como Asia/Yakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Horario de estreno"
        ]
      }
    ]
  },
  "art-akun-24": {
    "title": "Gestionar cuentas de marca de empresas, agencias VTuber y sellos musicales",
    "summary": "Las cuentas de marca permiten que varios gestores operen un canal oficial sin compartir la contraseña del propietario principal.",
    "steps": [
      {
        "title": "Convertir a canal de marca en Estudio",
        "description": "Abre Estudio del creador > Ajustes del canal > Permisos del equipo.",
        "keywords": [
          "Cuenta de marca",
          "Agencia VTuber"
        ]
      },
      {
        "title": "Invitar a gestores o editores de confianza",
        "description": "Introduce correos de miembros del equipo y asígnales roles como Gestor, Editor o Visor de analíticas.",
        "keywords": [
          "Roles de equipo",
          "Editor de canal"
        ]
      }
    ]
  },
  "art-akun-25": {
    "title": "Solucionar fallos de inicio de sesión con un toque de Google en Android",
    "summary": "Si el aviso de inicio de sesión de Google no aparece o no carga tu cuenta, sigue estos pasos de solución de problemas del Administrador de credenciales.",
    "steps": [
      {
        "title": "Asegurarte de que Servicios de Google Play esté instalado y activo",
        "description": "Busca actualizaciones de Servicios de Google Play en tu dispositivo Android y verifica que al menos una cuenta de Google haya iniciado sesión.",
        "keywords": [
          "Servicios de Google Play",
          "Un toque"
        ]
      },
      {
        "title": "Usar inicio de sesión alternativo con correo",
        "description": "Si los problemas persisten en dispositivos sin GMS, usa Iniciar sesión con correo y contraseña en la pantalla de inicio de sesión.",
        "keywords": [
          "Inicio de sesión alternativo",
          "Correo y contraseña"
        ]
      }
    ]
  },
  "art-akun-26": {
    "title": "Cerrar sesión de forma segura en dispositivos compartidos",
    "summary": "Cierra siempre sesión después de usar un teléfono o tableta prestados para que tu historial de visualización y saldo de Moneda Negra permanezcan protegidos.",
    "steps": [
      {
        "title": "Abrir el menú de cuenta en la esquina superior derecha",
        "description": "Toca tu avatar de perfil en el encabezado o abre la pestaña Perfil en la barra de navegación inferior.",
        "keywords": [
          "Cerrar sesión",
          "Dispositivo compartido"
        ]
      },
      {
        "title": "Seleccionar Cerrar sesión y borrar caché de sesión",
        "description": "Toca Cerrar sesión. La app borra tu token de sesión activo y vuelve de forma segura al Modo invitado.",
        "keywords": [
          "Cerrar sesión",
          "Token de sesión"
        ]
      }
    ]
  },
  "art-nonton-1": {
    "title": "Guía para ver anime en Ultra HD a 60FPS y ajustes de resolución",
    "summary": "Tubo Negro está diseñado para reproducir anime y animación de acción a 60FPS nativos de alta velocidad de fotogramas, ofreciendo coreografías de lucha y efectos visuales notablemente más fluidos que los reproductores estándar.",
    "prerequisites": "Velocidad mínima de conexión a internet de 10 Mbps para 1080p 60FPS y 25 Mbps para 4K UHD.",
    "notes": "Si tu velocidad de internet fluctúa, Tubo Negro activa inteligentemente la transmisión de tasa de bits adaptativa para mantener la reproducción fluida.",
    "steps": [
      {
        "title": "Abrir Ajustes del reproductor de video",
        "description": "Mientras se reproduce un video, toca la pantalla para mostrar los controles del reproductor, luego toca el icono de Engranaje (Ajustes) en la esquina superior derecha.",
        "keywords": [
          "Controles del reproductor",
          "Icono de engranaje",
          "Ajustes"
        ]
      },
      {
        "title": "Seleccionar el menú Calidad de video",
        "description": "En el menú emergente, selecciona Calidad de video. Verás una lista de resoluciones disponibles etiquetadas con 60FPS.",
        "keywords": [
          "Calidad de video",
          "Resolución 60FPS",
          "1080p60"
        ]
      },
      {
        "title": "Aplicar la resolución preferida",
        "description": "Selecciona 1080p 60FPS o 4K 60FPS. El reproductor cambia sin problemas sin interrumpir la reproducción de audio.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Almacenamiento en búfer sin interrupciones"
        ]
      }
    ]
  },
  "art-nonton-2": {
    "title": "Cómo usar Picture-in-Picture (PiP) y el mini reproductor",
    "summary": "Picture-in-Picture (PiP) te permite ver episodios de anime en una ventana flotante mini mientras usas otras apps o navegas por Tubo Negro.",
    "prerequisites": "El permiso Picture-in-Picture (PiP) está activado en los ajustes del sistema de tu dispositivo Android.",
    "notes": "Para cerrar la ventana PiP, simplemente arrástrala hacia la X de descarte en la parte inferior de tu pantalla.",
    "steps": [
      {
        "title": "Reproducir video en vista estándar o pantalla completa",
        "description": "Empieza a reproducir tu video de anime elegido, luego toca la pantalla para mostrar la barra de control del reproductor.",
        "keywords": [
          "Barra de control",
          "Video de anime"
        ]
      },
      {
        "title": "Tocar el icono Picture-in-Picture",
        "description": "Toca el botón PiP (pantalla dual) en los controles inferiores del reproductor, o pulsa el botón Inicio/gesto de Android mientras la reproducción está activa.",
        "keywords": [
          "Icono PiP",
          "Pantalla dual",
          "Botón Inicio"
        ]
      },
      {
        "title": "Mover y cambiar el tamaño de la mini ventana",
        "description": "Arrastra la ventana flotante a cualquier esquina de tu pantalla o cambia su tamaño con un gesto de pellizcar con dos dedos.",
        "keywords": [
          "Ventana flotante",
          "Pellizcar para zoom"
        ]
      }
    ]
  },
  "art-nonton-3": {
    "title": "Modo teatro y ajustes de rotación automática de pantalla",
    "summary": "El Modo teatro ofrece un marco de visualización cinematográfico al ampliar el reproductor en la ventana sin ocultar comentarios ni descripciones.",
    "notes": "Puedes bloquear la orientación de la pantalla para evitar rotaciones accidentales usando el interruptor Bloqueo de rotación en el menú rápido del reproductor.",
    "steps": [
      {
        "title": "Abrir controles de pantalla de video",
        "description": "Toca la pantalla del video en reproducción y localiza el icono de Modo teatro en el lado derecho de la barra de control.",
        "keywords": [
          "Modo teatro",
          "Controles de video"
        ]
      },
      {
        "title": "Cambiar a orientación cinematográfica de pantalla completa",
        "description": "Toca el botón de Pantalla completa o gira tu teléfono a orientación horizontal si la Rotación automática del sistema está activada.",
        "keywords": [
          "Pantalla completa",
          "Rotación automática",
          "Horizontal"
        ]
      }
    ]
  },
  "art-nonton-4": {
    "title": "Configurar subtítulos, sincronización de tiempo y estilo de texto",
    "summary": "Tubo Negro admite subtítulos oficiales y comunitarios en varios idiomas con tipografía nítida y personalizable adaptada a pantallas de smartphone.",
    "notes": "Si los subtítulos van por detrás del diálogo de los personajes por unos milisegundos, usa el control deslizante de Sincronización de subtítulos en el menú avanzado.",
    "steps": [
      {
        "title": "Activar los subtítulos",
        "description": "Toca el icono CC en la barra del reproductor para activar los subtítulos inmediatamente.",
        "keywords": [
          "Icono CC",
          "Subtítulos",
          "Subtítulos"
        ]
      },
      {
        "title": "Elegir idioma disponible",
        "description": "Selecciona tu idioma preferido, como bahasa Indonesia o inglés, de la lista de idiomas de subtítulos.",
        "keywords": [
          "Indonesio",
          "Inglés",
          "Subtítulos oficiales"
        ]
      },
      {
        "title": "Ajustar tamaño de texto y contraste de fondo",
        "description": "Ve a Ajustes del reproductor > Estilo de subtítulos para ajustar el tamaño de fuente (Pequeño, Mediano, Grande) y el contraste de sombra paralela.",
        "keywords": [
          "Estilo de subtítulos",
          "Tamaño de fuente",
          "Sombra paralela"
        ]
      }
    ]
  },
  "art-nonton-5": {
    "title": "Seleccionar pistas de audio duales (Seiyuu original vs. doblaje en indonesio)",
    "summary": "Títulos de anime seleccionados en Tubo Negro incluyen audio multipista, permitiéndote cambiar entre la actuación de voz original japonesa y el doblaje oficial en indonesio.",
    "notes": "La disponibilidad de audio dual depende de los términos de licencia de cada distribuidor de anime en la plataforma.",
    "steps": [
      {
        "title": "Abrir el menú Pista de audio",
        "description": "Toca el icono de Engranaje en los controles del reproductor y elige Pista de audio.",
        "keywords": [
          "Icono de engranaje",
          "Pista de audio"
        ]
      },
      {
        "title": "Seleccionar idioma de voz de personajes",
        "description": "Elige Japonés (Original) o Indonesio (Doblaje). El audio cambia instantáneamente sin reiniciar la reproducción desde el principio.",
        "keywords": [
          "Audio japonés",
          "Doblaje",
          "Seiyuu original"
        ]
      }
    ]
  },
  "art-nonton-6": {
    "title": "Ahorrar datos móviles y optimizar el uso de la red",
    "summary": "Para reducir el uso de datos móviles mientras viajas o en redes con medidor, Tubo Negro ofrece un modo inteligente de Ahorro de datos.",
    "notes": "Una vez que tu dispositivo se reconecte a Wi-Fi, la calidad del video vuelve automáticamente a tu preferencia más alta.",
    "steps": [
      {
        "title": "Abrir Ajustes de la app",
        "description": "Abre Ajustes desde la barra lateral de navegación o tu icono de perfil.",
        "keywords": [
          "Ajustes",
          "Ahorro de datos"
        ]
      },
      {
        "title": "Activar el modo Ahorro de datos",
        "description": "Activa el interruptor Ahorro de datos. Esto limita automáticamente la resolución de transmisión a 480p cada vez que se detecta una red móvil.",
        "keywords": [
          "Ahorro de datos",
          "Límite de 480p",
          "Red móvil"
        ]
      }
    ]
  },
  "art-nonton-7": {
    "title": "Cómo descargar videos y ver sin conexión",
    "summary": "Puedes guardar videos de anime en el almacenamiento local de la app para verlos en cualquier momento en vuelos o en zonas sin recepción móvil.",
    "prerequisites": "Al menos 500 MB de espacio libre de almacenamiento interno en tu dispositivo.",
    "notes": "Los videos descargados están cifrados por el sistema y se guardan de forma segura dentro del directorio interno de la app de Tubo Negro.",
    "steps": [
      {
        "title": "Seleccionar un video para descargar",
        "description": "Abre la página de visualización del video de anime que quieres guardar localmente.",
        "keywords": [
          "Almacenamiento local",
          "Descargar video"
        ]
      },
      {
        "title": "Tocar el botón Descargar",
        "description": "En la barra de acciones debajo del título del video, toca Descargar (Sin conexión). Elige tu calidad de descarga preferida (Estándar 480p o HD 720p).",
        "keywords": [
          "Descargar",
          "Guardado sin conexión",
          "Calidad de descarga"
        ]
      },
      {
        "title": "Acceder a videos guardados en la biblioteca sin conexión",
        "description": "Una vez guardados, los videos se pueden reproducir en cualquier momento desde Descargas sin conexión en la pestaña Perfil sin requerir datos móviles.",
        "keywords": [
          "Descargas sin conexión",
          "Cero datos"
        ]
      }
    ]
  },
  "art-nonton-8": {
    "title": "Cambiar la velocidad de reproducción de video de 0.25x a 2.0x",
    "summary": "Ajusta la velocidad de reproducción para desglosar fotogramas de animación sakuga en cámara lenta o acelerar resúmenes de episodios.",
    "steps": [
      {
        "title": "Abrir el menú Velocidad de reproducción",
        "description": "Toca el icono de Engranaje en el reproductor y selecciona Velocidad de reproducción.",
        "keywords": [
          "Velocidad de reproducción",
          "Cámara lenta"
        ]
      },
      {
        "title": "Seleccionar el multiplicador de velocidad deseado",
        "description": "Elige 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x o 2.0x. El tono de audio se conserva automáticamente para que las voces suenen naturales.",
        "keywords": [
          "2.0x",
          "Corrección de tono"
        ]
      }
    ]
  },
  "art-nonton-9": {
    "title": "Usar gestos de doble toque para avanzar y retroceder rápidamente",
    "summary": "Salta escenas o repite líneas clave de diálogo instantáneamente sin arrastrar manualmente la barra de progreso.",
    "steps": [
      {
        "title": "Doble toque en el lado derecho o izquierdo",
        "description": "Doble toque en el lado derecho del reproductor para avanzar 10 segundos, o en el lado izquierdo para retroceder 10 segundos.",
        "keywords": [
          "Doble toque",
          "Buscar 10 s"
        ]
      },
      {
        "title": "Personalizar la duración del paso de búsqueda",
        "description": "Puedes personalizar el intervalo de salto (5, 10, 15 o 30 segundos) dentro de Ajustes del reproductor.",
        "keywords": [
          "Intervalo de búsqueda",
          "Gestos del reproductor"
        ]
      }
    ]
  },
  "art-nonton-10": {
    "title": "Ajustar brillo de pantalla y volumen con gestos de deslizamiento",
    "summary": "En modo pantalla completa, los deslizamientos verticales en cada lado ajustan el brillo y el volumen de audio sin abrir paneles del sistema.",
    "steps": [
      {
        "title": "Deslizar el lado izquierdo para brillo",
        "description": "En modo pantalla completa, desliza hacia arriba o abajo en la mitad izquierda de la pantalla para ajustar el brillo de pantalla.",
        "keywords": [
          "Brillo de pantalla",
          "Gesto de deslizamiento"
        ]
      },
      {
        "title": "Deslizar el lado derecho para volumen multimedia",
        "description": "Desliza hacia arriba o abajo en la mitad derecha de la pantalla para subir o bajar suavemente el volumen multimedia de Android.",
        "keywords": [
          "Volumen multimedia",
          "Sincronización de audio"
        ]
      }
    ]
  },
  "art-nonton-11": {
    "title": "Activar botones Omitir intro y Omitir outro",
    "summary": "Durante maratones de varios episodios, el botón automático Omitir intro te lleva directamente a la historia principal.",
    "steps": [
      {
        "title": "Activar marcadores de intro en Ajustes del reproductor",
        "description": "Ve a Ajustes > Reproducción y activa Mostrar botones Omitir intro y Outro.",
        "keywords": [
          "Omitir intro",
          "Outro",
          "Maratón"
        ]
      },
      {
        "title": "Tocar Omitir cuando empiece el tema de apertura",
        "description": "Un botón flotante Omitir intro aparece durante 8 segundos al comienzo de la secuencia de apertura.",
        "keywords": [
          "Botón Omitir",
          "Secuencia de apertura"
        ]
      }
    ]
  },
  "art-nonton-12": {
    "title": "Navegar por capítulos de video y marcas de tiempo de segmentos",
    "summary": "Videos largos como reseñas de anime o recopilaciones de OST cuentan con marcadores de capítulo para que puedas saltar directamente a segmentos específicos.",
    "steps": [
      {
        "title": "Ver segmentos en la barra de progreso",
        "description": "Observa las marcas divisorias a lo largo de la barra de progreso debajo del reproductor que marcan los límites entre capítulos.",
        "keywords": [
          "Capítulos de video",
          "Segmentos de progreso"
        ]
      },
      {
        "title": "Abrir la lista completa de capítulos",
        "description": "Toca la etiqueta del capítulo junto al temporizador para ver la lista completa de capítulos con miniaturas de vista previa.",
        "keywords": [
          "Lista de capítulos",
          "Marcas de tiempo"
        ]
      }
    ]
  },
  "art-nonton-13": {
    "title": "Activar el modo bucle automático para videos musicales",
    "summary": "Escucha tu opening de anime, OST o remix favorito en repetición continua activando el modo Bucle.",
    "steps": [
      {
        "title": "Abrir Opciones adicionales del reproductor",
        "description": "Toca el icono de Engranaje mientras reproduces un video musical o cualquier clip.",
        "keywords": [
          "Video en bucle",
          "Reproducción repetida"
        ]
      },
      {
        "title": "Activar el interruptor Bucle",
        "description": "Activa Bucle. El video se reiniciará sin problemas desde 0:00 tan pronto como termine.",
        "keywords": [
          "Música de anime",
          "Repetir"
        ]
      }
    ]
  },
  "art-nonton-14": {
    "title": "Configurar la reproducción automática del siguiente episodio",
    "summary": "La reproducción automática pone automáticamente en cola y reproduce el siguiente episodio o video relacionado después de una cuenta atrás de 5 segundos al final.",
    "steps": [
      {
        "title": "Localizar el interruptor de reproducción automática encima del reproductor",
        "description": "En la superposición superior del reproductor o encima de la lista A continuación, localiza el interruptor de Reproducción automática.",
        "keywords": [
          "Reproducción automática",
          "Siguiente episodio"
        ]
      },
      {
        "title": "Activar o desactivar según se desee",
        "description": "Actívalo para reproducción continua, o desactívalo si quieres que la reproducción se detenga después de un solo video.",
        "keywords": [
          "Interruptor de reproducción automática",
          "Parada automática"
        ]
      }
    ]
  },
  "art-nonton-15": {
    "title": "Usar el bloqueo de pantalla para evitar toques accidentales",
    "summary": "El bloqueo táctil desactiva todos los botones y gestos del reproductor mientras sostienes tu teléfono cómodamente.",
    "steps": [
      {
        "title": "Tocar el icono de bloqueo en pantalla completa",
        "description": "Entra en modo pantalla completa y toca el icono de Candado (Bloqueo de pantalla) en la barra de control inferior.",
        "keywords": [
          "Bloqueo de pantalla",
          "Bloqueo táctil"
        ]
      },
      {
        "title": "Desbloquear con tocar y mantener",
        "description": "Para restaurar los controles del reproductor, toca la pantalla una vez y mantén pulsado el botón Desbloquear durante 1 segundo.",
        "keywords": [
          "Desbloquear",
          "Protección contra toques accidentales"
        ]
      }
    ]
  },
  "art-nonton-16": {
    "title": "Reproducir audio de video en segundo plano con la pantalla apagada",
    "summary": "Sigue escuchando podcasts otaku, pistas de anisong y debates de anime en segundo plano incluso al cambiar de app o bloquear tu pantalla.",
    "steps": [
      {
        "title": "Activar Reproducción en segundo plano",
        "description": "Ve a Ajustes > Reproducción y activa Reproducir audio en segundo plano.",
        "keywords": [
          "Reproducción en segundo plano",
          "Pantalla apagada"
        ]
      },
      {
        "title": "Controlar mediante la notificación multimedia de Android",
        "description": "Cuando la app está minimizada, pausa o salta pistas directamente desde la bandeja de notificación multimedia de Android.",
        "keywords": [
          "Notificación multimedia",
          "Audio de anisong"
        ]
      }
    ]
  },
  "art-nonton-17": {
    "title": "Gestionar la cola A continuación sin interrumpir la reproducción",
    "summary": "Construye una cola secuencial de videos para tu sesión de visualización mientras el video actual sigue reproduciéndose sin problemas.",
    "steps": [
      {
        "title": "Tocar el menú de tres puntos en un video recomendado",
        "description": "Mientras exploras videos sugeridos debajo del reproductor, toca el menú de tres puntos en cualquier tarjeta de video.",
        "keywords": [
          "Cola de reproducción",
          "A continuación"
        ]
      },
      {
        "title": "Seleccionar Agregar a la cola",
        "description": "Elige Agregar a la cola para añadir al final, o Reproducir siguiente para colocarlo inmediatamente siguiente en la fila.",
        "keywords": [
          "Reproducir siguiente",
          "Gestionar cola"
        ]
      }
    ]
  },
  "art-nonton-18": {
    "title": "Expandir el video para llenar toda la pantalla del teléfono (Zoom para llenar)",
    "summary": "Elimina las barras negras tipo pillarbox en pantallas altas de smartphones (20:9 o 21:9) con un gesto de pellizcar hacia afuera.",
    "steps": [
      {
        "title": "Entrar en modo horizontal completo",
        "description": "Entra primero en modo pantalla completa para que el lienzo completo de la pantalla esté activo.",
        "keywords": [
          "Zoom para llenar",
          "Relación de aspecto 20:9"
        ]
      },
      {
        "title": "Realizar un pellizco de dos dedos hacia afuera",
        "description": "Separa dos dedos sobre el video para expandir hasta los bordes del bisel, y pellizca hacia adentro para volver a 16:9 nativo.",
        "keywords": [
          "Zoom de pellizco",
          "Relación original"
        ]
      }
    ]
  },
  "art-nonton-19": {
    "title": "Ver videos HDR y ajustes de alto rango dinámico",
    "summary": "En pantallas OLED modernas, los videos etiquetados HDR ofrecen colores más ricos y contraste luminoso durante efectos de batalla de anime.",
    "prerequisites": "El dispositivo cuenta con un panel de pantalla con capacidad HDR10 u OLED.",
    "steps": [
      {
        "title": "Comprobar la insignia HDR en el menú Calidad",
        "description": "Toca Icono de engranaje > Calidad de video y elige una resolución que muestre la insignia HDR (p. ej., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "Pantalla OLED"
        ]
      },
      {
        "title": "Permitir brillo máximo automático",
        "description": "El reproductor aumenta automáticamente el brillo máximo temporal para que los detalles de escenas oscuras permanezcan claros.",
        "keywords": [
          "Brillo máximo",
          "Contraste"
        ]
      }
    ]
  },
  "art-nonton-20": {
    "title": "Transmitir videos de Tubo Negro a TV mediante Chromecast y Cast",
    "summary": "Disfruta del anime en tu Smart TV con tu familia usando transmisión inalámbrica sobre la misma red Wi-Fi.",
    "prerequisites": "Tanto tu teléfono como tu Smart TV están conectados a la misma red Wi-Fi.",
    "steps": [
      {
        "title": "Tocar el icono Cast en la esquina del reproductor",
        "description": "Toca el reproductor de video y pulsa el icono Cast (pantalla con Wi-Fi) en la parte superior.",
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": "Elegir dispositivo de destino",
        "description": "Selecciona tu Smart TV o Chromecast de la lista. Tu teléfono actúa entonces como mando de reproducción.",
        "keywords": [
          "Mando a distancia",
          "Transmisión inalámbrica"
        ]
      }
    ]
  },
  "art-nonton-21": {
    "title": "Mostrar diagnósticos técnicos del reproductor (Estadísticas para nerds)",
    "summary": "Supervisa telemetría en tiempo real como resolución activa, fotogramas perdidos, códec de video y salud del búfer de red.",
    "steps": [
      {
        "title": "Activar diagnósticos en Ajustes",
        "description": "Ve a Ajustes > Reproducción > Estadísticas para nerds y activa el interruptor.",
        "keywords": [
          "Estadísticas para nerds",
          "Fotogramas perdidos"
        ]
      },
      {
        "title": "Abrir superposición de estadísticas durante la reproducción",
        "description": "Toca el menú de tres puntos en el reproductor y selecciona Mostrar estadísticas para nerds para supervisar la tasa de bits y la salud de la red.",
        "keywords": [
          "Códec AV1",
          "Tasa de bits de red"
        ]
      }
    ]
  },
  "art-nonton-22": {
    "title": "Activar el modo ambiental cinematográfico alrededor del reproductor",
    "summary": "El Modo ambiental proyecta un brillo sutil debajo del marco del video que coincide dinámicamente con la paleta de colores de la escena de anime.",
    "steps": [
      {
        "title": "Abrir Ajustes de pantalla del reproductor",
        "description": "Mientras ves en vista vertical estándar, toca el icono de Engranaje en los controles del reproductor.",
        "keywords": [
          "Modo ambiental",
          "Paleta de colores"
        ]
      },
      {
        "title": "Activar Modo ambiental",
        "description": "Activa Modo ambiental para suavizar la transición entre el marco del video y el fondo OLED oscuro.",
        "keywords": [
          "Fondo oscuro",
          "Brillo cinematográfico"
        ]
      }
    ]
  },
  "art-nonton-23": {
    "title": "Usar vistas previas en miniatura al desplazarte por la línea de tiempo",
    "summary": "Ve miniaturas de fotogramas en vivo justo encima de tu dedo mientras arrastras la línea de tiempo para localizar la escena exacta que quieres.",
    "steps": [
      {
        "title": "Tocar y mantener el pulgar del depurador",
        "description": "Coloca tu dedo en el punto del depurador de reproducción y desliza suavemente hacia la izquierda o derecha.",
        "keywords": [
          "Desplazamiento por la línea de tiempo",
          "Vista previa de escena"
        ]
      },
      {
        "title": "Deslizar hacia arriba para búsqueda de precisión fina",
        "description": "Arrastra tu dedo ligeramente hacia arriba mientras te desplazas para acercarte a la precisión de búsqueda de un solo segundo.",
        "keywords": [
          "Precisión fina",
          "Guion gráfico"
        ]
      }
    ]
  },
  "art-nonton-24": {
    "title": "Reproducir audio de alta resolución para conciertos y videos musicales",
    "summary": "Los videos etiquetados Música / MV ofrecen transmisiones de audio de alta tasa de bits para preservar la claridad de instrumentos y matices vocales.",
    "steps": [
      {
        "title": "Seleccionar calidad de video HD o superior",
        "description": "Asegúrate de que el modo Ahorro de datos o la resolución baja de 240p no esté activo.",
        "keywords": [
          "Audio de alta resolución",
          "MV de anime"
        ]
      },
      {
        "title": "Activar prioridad de audio de alta calidad en Ajustes",
        "description": "En Ajustes > Reproducción, activa Prioridad de audio de alta calidad para transmisión Opus/AAC de tasa de bits completa.",
        "keywords": [
          "Códec Opus",
          "Tasa de bits AAC"
        ]
      }
    ]
  },
  "art-nonton-25": {
    "title": "Activar volumen estable para evitar saltos repentinos de volumen",
    "summary": "Equilibra los niveles de volumen entre escenas de diálogo tranquilas y secuencias de acción explosivas para escuchar cómodamente con auriculares.",
    "steps": [
      {
        "title": "Abrir Ajustes del reproductor de video",
        "description": "Toca el icono de Engranaje en el video en reproducción y localiza Ajustes adicionales.",
        "keywords": [
          "Volumen estable",
          "Normalización de audio"
        ]
      },
      {
        "title": "Activar Volumen estable",
        "description": "Activa Volumen estable para que las diferencias de rango dinámico se nivelen automáticamente en tiempo real.",
        "keywords": [
          "Rango dinámico",
          "Auriculares"
        ]
      }
    ]
  },
  "art-nonton-26": {
    "title": "Configurar un temporizador de sueño para ver de noche",
    "summary": "Programa una pausa automática de reproducción para que los videos no sigan reproduciéndose toda la noche si te duermes.",
    "steps": [
      {
        "title": "Abrir el menú Temporizador de sueño",
        "description": "Toca el icono de Engranaje en el reproductor y elige Temporizador de sueño.",
        "keywords": [
          "Temporizador de sueño",
          "Pausa automática"
        ]
      },
      {
        "title": "Elegir duración de la cuenta atrás",
        "description": "Selecciona 15 minutos, 30 minutos, 60 minutos o Fin del video. La reproducción se pausa automáticamente cuando expira el temporizador.",
        "keywords": [
          "Cuenta atrás",
          "Fin del video"
        ]
      }
    ]
  },
  "art-nonton-27": {
    "title": "Configurar vistas previas automáticas de videos del feed principal (Vista previa en línea)",
    "summary": "Mientras te desplazas por el feed de Inicio, las tarjetas pueden reproducir silenciosamente una vista previa en movimiento con subtítulos para que puedas probar contenido antes de abrir.",
    "steps": [
      {
        "title": "Abrir Ajustes de reproducción del feed de Inicio",
        "description": "Ve a Ajustes > Apariencia y app > Reproducción en feeds.",
        "keywords": [
          "Vista previa en línea",
          "Feed de Inicio"
        ]
      },
      {
        "title": "Seleccionar modo de activación de vista previa",
        "description": "Elige Siempre activado, Solo Wi-Fi para ahorrar datos móviles, o Desactivado.",
        "keywords": [
          "Solo Wi-Fi",
          "Ahorrar datos"
        ]
      }
    ]
  },
  "art-nonton-28": {
    "title": "Unirte a estrenos programados en tiempo real",
    "summary": "Los Estrenos permiten a los fans ver un episodio o video musical nuevo juntos exactamente en el mismo segundo junto al creador.",
    "steps": [
      {
        "title": "Tocar Avísame en la tarjeta de estreno",
        "description": "En una tarjeta de Estreno con cuenta atrás, toca Avísame para recibir una alerta 5 minutos antes de que comience la transmisión.",
        "keywords": [
          "Estreno",
          "Avísame"
        ]
      },
      {
        "title": "Unirte a la sala de espera y chat en vivo",
        "description": "Abre la página de visualización antes de que termine la cuenta atrás para chatear en vivo con otros fans y el creador.",
        "keywords": [
          "Sala de espera",
          "Chat en vivo"
        ]
      }
    ]
  },
  "art-nonton-29": {
    "title": "Activar subtítulos traducidos automáticamente con IA cuando falta tu idioma",
    "summary": "Usa traducción inteligente de subtítulos con IA para convertir subtítulos japoneses o ingleses a tu idioma preferido sobre la marcha.",
    "steps": [
      {
        "title": "Activar subtítulos primero",
        "description": "Toca el icono CC y abre Ajustes del reproductor > Subtítulos.",
        "keywords": [
          "Traducción automática",
          "Subtítulos con IA"
        ]
      },
      {
        "title": "Seleccionar Traducción automática a tu idioma",
        "description": "Toca Traducción automática y elige tu idioma de destino deseado de la lista.",
        "keywords": [
          "Idioma de destino",
          "Traducción con IA"
        ]
      }
    ]
  },
  "art-nonton-30": {
    "title": "Configurar calidad de video predeterminada separada para Wi-Fi y datos móviles",
    "summary": "Configura perfiles automáticos de calidad para que el reproductor use por defecto 1080p60 con Wi-Fi y resolución de ahorro de datos en redes móviles.",
    "steps": [
      {
        "title": "Abrir Preferencias de calidad de video",
        "description": "Navega a Ajustes > Reproducción > Preferencias de calidad.",
        "keywords": [
          "Preferencias de calidad",
          "Wi-Fi vs. móvil"
        ]
      },
      {
        "title": "Asignar perfiles para cada tipo de red",
        "description": "Elige Mayor calidad de imagen para Wi-Fi y Ahorro de datos para Redes móviles.",
        "keywords": [
          "Perfil de red",
          "Automático"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Cómo explorar el feed vertical a 60FPS en Shorts Negros",
    "summary": "Shorts Negros ofrece clips verticales ágiles a 60FPS por los que puedes deslizarte suavemente hacia arriba o abajo.",
    "steps": [
      {
        "title": "Abrir la pestaña Shorts en la navegación",
        "description": "Toca el icono de Shorts Negros en la barra de navegación inferior en teléfonos o en la barra lateral izquierda en tabletas.",
        "keywords": [
          "Pestaña Shorts",
          "Navegación vertical"
        ]
      },
      {
        "title": "Deslizar verticalmente entre clips",
        "description": "Desliza hacia arriba para avanzar al siguiente clip o hacia abajo para volver al anterior.",
        "keywords": [
          "Deslizamiento vertical",
          "Clips a 60FPS"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reutilizar audio y música en tendencia de otro Short negro",
    "summary": "Muestra pistas de anisong virales o clips de sonido de Shorts existentes directamente en tu propia creación vertical.",
    "steps": [
      {
        "title": "Tocar el disco de audio giratorio abajo a la derecha",
        "description": "Mientras ves un Short, toca el icono de disco musical giratorio en la esquina inferior derecha.",
        "keywords": [
          "Disco de audio",
          "Sonido en tendencia"
        ]
      },
      {
        "title": "Seleccionar Usar este sonido",
        "description": "En la página de detalles del sonido, toca Usar este sonido para abrir la cámara de Shorts precargada con la pista.",
        "keywords": [
          "Usar este sonido",
          "Cámara de Shorts"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Agregar superposiciones de texto temporizado en el editor de Shorts Negros",
    "summary": "Agrega subtítulos de diálogo o superposiciones de remate que aparecen y desaparecen en momentos exactos en tu Short.",
    "steps": [
      {
        "title": "Abrir la pantalla de edición de Shorts",
        "description": "Después de seleccionar o grabar tu clip vertical, toca la herramienta Texto (Aa).",
        "keywords": [
          "Texto temporizado",
          "Editor de Shorts"
        ]
      },
      {
        "title": "Ajustar la duración de visualización del texto",
        "description": "Escribe tu texto, toca la burbuja de texto y elige Temporización para arrastrar puntos de inicio y fin a lo largo de la línea de tiempo.",
        "keywords": [
          "Línea de tiempo",
          "Temporización de texto"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Vincular un video largo relacionado dentro de un Short negro",
    "summary": "Envía a los espectadores de Shorts directamente a tu episodio completo o MV de anime largo usando un enlace clicable de Video relacionado.",
    "steps": [
      {
        "title": "Abrir detalles de subida de Shorts",
        "description": "En la pantalla de detalles de subida antes de publicar tu Short, toca Video relacionado.",
        "keywords": [
          "Video relacionado",
          "Enlace de Shorts"
        ]
      },
      {
        "title": "Seleccionar un video completo de tu canal",
        "description": "Elige un video de larga duración relevante. Aparece un chip de enlace clicable justo encima del título del Short.",
        "keywords": [
          "Enlace de Shorts",
          "Promoción de video"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Aplicar filtros de color y efectos de anime en el grabador de Shorts",
    "summary": "Mejora tu metraje con preajustes de gradación de color como neón cyberpunk, pastel sakura o contraste cinematográfico de anime.",
    "steps": [
      {
        "title": "Abrir el panel de filtros en la cámara de Shorts",
        "description": "Toca el icono Filtros en la barra de herramientas derecha de la interfaz de cámara de Shorts.",
        "keywords": [
          "Filtros de anime",
          "Neón cyberpunk"
        ]
      },
      {
        "title": "Vista previa y selección de tu preajuste",
        "description": "Desliza por los preajustes en vivo y toca tu apariencia favorita antes de grabar.",
        "keywords": [
          "Pastel sakura",
          "Gradación de color"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Usar pantalla verde con fondos de anime personalizados",
    "summary": "Reemplaza tu fondo físico con fotos o clips de tu galería mientras filmas reacciones de anime.",
    "steps": [
      {
        "title": "Elegir Pantalla verde en la cámara de Shorts",
        "description": "Toca el icono Pantalla verde en la barra lateral de la cámara de Shorts.",
        "keywords": [
          "Pantalla verde",
          "Fondo"
        ]
      },
      {
        "title": "Elegir medio de fondo y ajustar posición",
        "description": "Selecciona un fondo desde tu dispositivo, luego pellizca y arrastra para cambiar tu tamaño o reposicionarte.",
        "keywords": [
          "Reacción de anime",
          "Fondo"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Equilibrar audio original y volumen de música de fondo en Shorts",
    "summary": "Asegúrate de que tu voz de comentario se mantenga nítida e inteligible sobre pistas de fondo de anisong enérgicas.",
    "steps": [
      {
        "title": "Abrir Mezclador de volumen en el editor de Shorts",
        "description": "Mientras editas tu clip, toca el icono de control deslizante Mezclador de audio.",
        "keywords": [
          "Mezclador de audio",
          "Volumen de narración"
        ]
      },
      {
        "title": "Equilibrar controles de Sonido original y Pista musical",
        "description": "Establece Sonido original en 85–100% y baja Volumen de pista musical a alrededor de 20–35%.",
        "keywords": [
          "Pista musical",
          "Sonido original"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remezclar videos largos de Tubo Negro en clips de Shorts",
    "summary": "Convierte momentos icónicos de formato largo en clips de Shorts Negros con atribución automática al creador original.",
    "steps": [
      {
        "title": "Tocar Remix debajo del video fuente",
        "description": "Cuando veas un video con remix activado, toca Remix y selecciona Cortar en un Short.",
        "keywords": [
          "Remix de Shorts",
          "Atribución automática"
        ]
      },
      {
        "title": "Seleccionar hasta un segmento de 60 segundos",
        "description": "Arrastra el cuadro selector para capturar hasta 60 segundos, luego continúa al editor.",
        "keywords": [
          "Recortar clip",
          "60 segundos"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Seleccionar un fotograma de portada personalizado para tu Short negro",
    "summary": "Elige el fotograma más nítido de tu video vertical para representarlo en la cuadrícula de tu canal y búsqueda.",
    "steps": [
      {
        "title": "Tocar el icono de lápiz en la vista previa de portada",
        "description": "En la pantalla de detalles de subida de Shorts, toca el icono de lápiz sobre la vista previa de miniatura de portada.",
        "keywords": [
          "Fotograma de portada",
          "Miniatura de Shorts"
        ]
      },
      {
        "title": "Deslizar hasta tu fotograma ideal y confirmar",
        "description": "Desliza el depurador hasta el fotograma más claro y toca Listo.",
        "keywords": [
          "Selector de fotogramas",
          "Perfil de canal"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausar, desplazarse y ver comentarios en el reproductor de Shorts",
    "summary": "Aprende controles rápidos en el reproductor vertical de Shorts, incluyendo leer respuestas y desplazarte a momentos.",
    "steps": [
      {
        "title": "Tocar una vez para pausar y reanudar",
        "description": "Toca el centro de la pantalla para pausar la reproducción y mostrar el depurador de línea de tiempo inferior.",
        "keywords": [
          "Pausar Shorts",
          "Barra de búsqueda"
        ]
      },
      {
        "title": "Tocar Comentarios en la columna de acción derecha",
        "description": "Toca la burbuja de comentarios en el lado derecho para abrir la hoja de comentarios mientras la reproducción continúa.",
        "keywords": [
          "Comentarios de Shorts",
          "Hoja de comentarios"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Guardar sonidos favoritos para próximos proyectos de Shorts",
    "summary": "Marca música popular o clips de diálogo en tu colección personal para que estén listos cuando filmes.",
    "steps": [
      {
        "title": "Abrir la página de detalles de audio de Shorts",
        "description": "Toca el título de la canción o nombre del sonido en la parte inferior del reproductor de Shorts.",
        "keywords": [
          "Guardar sonido",
          "Colección de música"
        ]
      },
      {
        "title": "Tocar Agregar a favoritos",
        "description": "Toca el icono de Marcador para guardar la pista en la pestaña Guardados en tu selector de sonidos.",
        "keywords": [
          "Marcar audio",
          "Pestaña guardados"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Usar temporizadores de grabación con cuenta atrás manos libres",
    "summary": "El temporizador de cuenta atrás de 3 s o 10 s permite a cosplayers y creadores de covers de baile ponerse en posición sin manos.",
    "steps": [
      {
        "title": "Tocar el icono de cronómetro en la cámara de Shorts",
        "description": "En la barra de herramientas derecha de la cámara, toca Temporizador antes de comenzar tu toma.",
        "keywords": [
          "Temporizador de cámara",
          "Cover de cosplay"
        ]
      },
      {
        "title": "Elegir retraso de cuenta atrás y punto de parada",
        "description": "Elige un retraso de 3 s o 10 s y arrastra el marcador para establecer dónde se detiene automáticamente la grabación.",
        "keywords": [
          "Cuenta atrás",
          "Parada automática"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Grabar Shorts de varios segmentos y deshacer el último clip",
    "summary": "Filma varias tomas en un Short y deshaz tu última toma sin perder clips anteriores.",
    "steps": [
      {
        "title": "Tocar o mantener Grabar para cada segmento",
        "description": "Graba el primer segmento, pausa, cambia el ángulo de cámara y graba tu siguiente segmento.",
        "keywords": [
          "Varios segmentos",
          "Transición de clips"
        ]
      },
      {
        "title": "Usar Deshacer si una toma sale mal",
        "description": "Toca la flecha curvada Deshacer junto al botón de grabar para descartar solo el segmento más reciente.",
        "keywords": [
          "Deshacer clip",
          "Clip anterior"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Usar la herramienta Alinear para transiciones de cosplay sin interrupciones",
    "summary": "La superposición Alinear muestra un fantasma tenue del último fotograma de tu clip anterior para que los cambios de atuendo se alineen sin problemas.",
    "steps": [
      {
        "title": "Grabar primero tu toma de apertura",
        "description": "Filma tu toma inicial en posición, luego pausa la grabación.",
        "keywords": [
          "Herramienta Alinear",
          "Transición de cosplay"
        ]
      },
      {
        "title": "Activar la superposición fantasma Alinear",
        "description": "Toca el icono Alinear en la barra de herramientas de la cámara para que tu pose coincida con el fotograma anterior.",
        "keywords": [
          "Superposición fantasma",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Agregar una voz en off después de editar tus clips de Shorts",
    "summary": "Graba comentarios o narración sobre cortes de sakuga una vez que tu línea de tiempo visual esté montada.",
    "steps": [
      {
        "title": "Abrir la pantalla de edición posterior a la captura",
        "description": "Confirma la captura en la pantalla de cámara y toca el icono Micrófono (Voz en off) en la parte inferior.",
        "keywords": [
          "Voz en off",
          "Narración"
        ]
      },
      {
        "title": "Grabar voz en off a lo largo de la línea de tiempo",
        "description": "Mueve el cabezal de reproducción donde quieres hablar y mantén pulsado el botón de micrófono para grabar.",
        "keywords": [
          "Línea de tiempo",
          "Grabación de voz"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Leer analíticas de rendimiento y retención para Shorts Negros",
    "summary": "Rastrea las métricas Visto vs. Deslizado en Estudio para medir qué tan efectivamente tus primeros 3 segundos enganchan a los espectadores.",
    "steps": [
      {
        "title": "Abrir la pestaña de contenido de Shorts en Estudio del creador",
        "description": "Ve a Estudio del creador > Contenido > Shorts y selecciona un clip.",
        "keywords": [
          "Analíticas de Shorts",
          "Visto vs. deslizado"
        ]
      },
      {
        "title": "Evaluar retención y tasa de bucle",
        "description": "Revisa el porcentaje de espectadores que terminan el Short y las repeticiones promedio en bucle.",
        "keywords": [
          "Retención de audiencia",
          "Tasa de bucle"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Dar comentarios cuando las recomendaciones de Shorts no se ajustan a tus intereses",
    "summary": "Ayuda al feed de Shorts Negros a filtrar clips fuera de tema para que las recomendaciones se centren en tus géneros de anime favoritos.",
    "steps": [
      {
        "title": "Abrir Tres puntos en el Short",
        "description": "Toca el icono de menú de tres puntos mientras ves el Short.",
        "keywords": [
          "No me interesa",
          "Personalización de Shorts"
        ]
      },
      {
        "title": "Seleccionar No me interesa o No recomendar canal",
        "description": "El reproductor salta el clip y ajusta inmediatamente tu perfil de gusto de Shorts.",
        "keywords": [
          "No recomendar",
          "Algoritmo del feed"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Activar subtítulos automáticos para reproducción de Shorts Negros",
    "summary": "Sigue los Shorts hablados con subtítulos automáticos incluso mientras ves en silencio en público.",
    "steps": [
      {
        "title": "Tocar Tres puntos en la pantalla de Shorts",
        "description": "Dentro del reproductor de Shorts, toca tres puntos y selecciona Subtítulos.",
        "keywords": [
          "Subtítulos de Shorts",
          "Modo silenciado"
        ]
      },
      {
        "title": "Seleccionar un idioma de subtítulos disponible",
        "description": "Selecciona inglés o bahasa Indonesia para mostrar subtítulos sincronizados encima del área del título.",
        "keywords": [
          "Transcripción",
          "Accesibilidad"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Agregar pegatinas de encuesta interactivas dentro de Shorts Negros",
    "summary": "Pide a los espectadores votar por personajes favoritos o ideas de próximo episodio directamente mediante pegatinas de encuesta interactivas en Shorts.",
    "steps": [
      {
        "title": "Elegir pegatina de Encuesta o Preguntas y respuestas en el editor",
        "description": "Toca el icono Pegatinas en la pantalla de edición de Shorts después de grabar.",
        "keywords": [
          "Pegatina de encuesta",
          "Interacción del espectador"
        ]
      },
      {
        "title": "Completar tu pregunta y opciones de respuesta",
        "description": "Introduce un aviso corto con 2 a 4 opciones y colócalo dentro del área segura de la pantalla.",
        "keywords": [
          "Encuesta rápida",
          "Área segura"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Compartir clips de Shorts Negros en apps de mensajería o redes sociales",
    "summary": "Comparte enlaces directos o exporta clips verticales con la marca de agua de tu canal para promoción multiplataforma.",
    "steps": [
      {
        "title": "Tocar la flecha Compartir en la pantalla de Shorts",
        "description": "Toca la flecha Compartir en la columna de acción derecha.",
        "keywords": [
          "Compartir Shorts",
          "Copiar enlace"
        ]
      },
      {
        "title": "Elegir una app de destino o copiar el enlace del Short",
        "description": "Elige cualquier app social instalada o toca Copiar enlace.",
        "keywords": [
          "URL de Short",
          "Promoción cruzada"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Sincronizar cortes de clips automáticamente con los beats musicales",
    "summary": "La sincronización automática con el beat recorta una secuencia de fotos o cortes de anime automáticamente para coincidir con el tempo de tu pista elegida.",
    "steps": [
      {
        "title": "Seleccionar varios clips de galería para Shorts",
        "description": "Toca Galería en la cámara de Shorts y elige de 3 a 10 clips o fotos.",
        "keywords": [
          "Sincronización automática con el beat",
          "Shorts AMV"
        ]
      },
      {
        "title": "Activar Sincronización automática con el beat",
        "description": "Elige primero tu pista musical, luego activa Sincronizar con el beat para que los cortes encajen limpiamente con el ritmo.",
        "keywords": [
          "Beat de la canción",
          "Transiciones automáticas"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Corregir la calidad borrosa de Shorts Negros después de la subida",
    "summary": "Evita la recompresión excesiva y espera a que la codificación HD/60FPS del lado del servidor termine limpiamente.",
    "steps": [
      {
        "title": "Exportar en 1080x1920 con tasa de bits suficiente",
        "description": "Exporta en 12–18 Mbps a 60FPS usando MP4 H.264 antes de subir a Shorts.",
        "keywords": [
          "Video borroso",
          "Tasa de bits de 18 Mbps"
        ]
      },
      {
        "title": "Esperar a que termine el procesamiento HD antes de publicar",
        "description": "Mantén tu subida No listado durante 5–10 minutos hasta que termine la transcodificación HD 60FPS antes de cambiar a Público.",
        "keywords": [
          "Procesamiento HD",
          "Visibilidad pública"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Formatos de archivo de video admitidos y estándares de especificación en Estudio Tubo Negro",
    "summary": "Estudio Tubo Negro admite una variedad de formatos de archivo de video modernos con alta eficiencia de compresión para ofrecer la mejor calidad visual para la comunidad.",
    "notes": "El tamaño máximo de archivo por video subido mediante Estudio de KuroCreator es de 10 GB por video.",
    "steps": [
      {
        "title": "Asegurar formato de contenedor compatible",
        "description": "El sistema admite contenedores de archivo MP4, WebM y MKV. Recomendamos encarecidamente usar códecs de video H.264, H.265 (HEVC) o AV1 para máxima eficiencia de transmisión.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "Códec AV1",
          "H.264"
        ]
      },
      {
        "title": "Comprobar relación de aspecto y resolución",
        "description": "Usa una relación de aspecto 16:9 (horizontal) para videos estándar con una resolución mínima de 1280x720 (720p) hasta 3840x2160 (4K).",
        "keywords": [
          "Relación 16:9",
          "Resolución 1080p",
          "Resolución 4K"
        ]
      },
      {
        "title": "Ajustar velocidad de fotogramas y ajustes de audio",
        "description": "Tubo Negro admite velocidades de fotogramas constantes de hasta 60 FPS. Para pistas de audio, usa códecs AAC Estéreo u Opus con una tasa de bits mínima de 192 kbps.",
        "keywords": [
          "60 FPS constantes",
          "AAC Estéreo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Guía para producir y subir videos verticales de Shorts Negros",
    "summary": "Shorts Negros es una forma poderosa para que los creadores compartan clips de sakuga de anime, recopilaciones de memes o fragmentos musicales de hasta 60 segundos en formato vertical.",
    "notes": "Shorts Negros admite automáticamente reproducción en bucle sin interrupciones con sincronización musical sin brechas.",
    "steps": [
      {
        "title": "Preparar un video vertical",
        "description": "Asegúrate de que tu video tenga una relación de aspecto vertical 9:16 (resolución 1080x1920) y una duración que no exceda 60 segundos.",
        "keywords": [
          "Formato vertical 9:16",
          "1080x1920",
          "Límite de 60 segundos"
        ]
      },
      {
        "title": "Subir mediante el menú Crear Shorts",
        "description": "Toca el botón Agregar (+) en la barra de navegación principal, luego selecciona Crear Shorts Negros.",
        "keywords": [
          "Botón Agregar (+)",
          "Shorts Negros"
        ]
      },
      {
        "title": "Incluir hashtags relevantes",
        "description": "Incluye el hashtag #KuroShorts y la categoría de anime en la descripción para que tu video sea recomendado en los feeds de Shorts de los espectadores.",
        "keywords": [
          "#KuroShorts",
          "Feed de Shorts",
          "Categoría de anime"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Guía para crear y establecer miniaturas de anime llamativas",
    "summary": "La miniatura es el primer elemento que los posibles espectadores ven en el feed de inicio. Las miniaturas de alta calidad están comprobadas para aumentar la tasa de clics (CTR) de tu video.",
    "notes": "Evita imágenes de baja resolución o texto demasiado pequeño para que las miniaturas permanezcan nítidas y legibles en pantallas de smartphone.",
    "steps": [
      {
        "title": "Preparar un archivo de imagen de alta calidad",
        "description": "Crea una imagen de 1280x720 píxeles (relación de aspecto 16:9) de menos de 5 MB en formato PNG o WebP.",
        "keywords": [
          "1280x720",
          "Relación 16:9",
          "Formato PNG"
        ]
      },
      {
        "title": "Subir la imagen en el formulario de Estudio",
        "description": "En el paso de detalles de subida de video, toca el área Subir miniatura personalizada y elige la imagen desde el almacenamiento de tu dispositivo.",
        "keywords": [
          "Miniatura personalizada",
          "Formulario de Estudio"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Estrategia de optimización para títulos de videos de anime, etiquetas de categoría y descripciones",
    "summary": "Usar palabras clave precisas de anime en títulos y etiquetas ayuda al algoritmo de Tubo Negro a recomendar tu trabajo a la audiencia adecuada.",
    "notes": "Usa la descripción para listar enlaces sociales del creador, créditos de música de fondo y marcas de tiempo de capítulos.",
    "steps": [
      {
        "title": "Escribir un título informativo",
        "description": "Incluye el título del anime, el número de episodio o tema del video, y etiquetas de calidad visual como [60FPS] o [MV de anime].",
        "keywords": [
          "Título informativo",
          "[60FPS]",
          "[MV de anime]"
        ]
      },
      {
        "title": "Seleccionar una categoría relevante",
        "description": "Selecciona la categoría principal apropiada (Música, MV de anime, Juegos, Tutorial o Exploración) desde el menú desplegable de categorías.",
        "keywords": [
          "Categoría principal",
          "MV de anime",
          "Música"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Reglas de derechos de autor de anime, licencias de música de fondo y el sistema ContentID",
    "summary": "Tubo Negro defiende la protección de la propiedad intelectual para licenciantes de estudios de anime y compositores de música en todo el mundo.",
    "notes": "Una reclamación de derechos de autor ContentID no restringirá la reproducción de tu video a menos que el titular de derechos envíe una solicitud específica de eliminación.",
    "steps": [
      {
        "title": "Entender la política de uso razonable",
        "description": "Los AMV (videos musicales de anime), reseñas y análisis visuales están permitidos siempre que contengan transformación creativa y no vuelvan a subir episodios completos de anime sin permiso.",
        "keywords": [
          "Uso razonable",
          "Transformación creativa",
          "Derechos de autor"
        ]
      },
      {
        "title": "Escaneo automatizado ContentID",
        "description": "Cuando se sube un video, el escáner ContentID de Tubo Negro compara el audio con nuestra base de datos de licencias. Si se detecta música con licencia oficial, se comparte una reclamación automática de derechos de autor con el titular de derechos.",
        "keywords": [
          "ContentID",
          "Reclamación de derechos de autor",
          "Licencia musical"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Programar automáticamente fechas y horas de publicación de videos",
    "summary": "Sube varios videos durante el fin de semana y establece horarios de publicación automatizados para que tu canal se mantenga consistente cada día.",
    "steps": [
      {
        "title": "Abrir el paso Visibilidad mientras subes",
        "description": "En el formulario Subir video de Estudio, continúa hasta la etapa final de Visibilidad.",
        "keywords": [
          "Horario de publicación",
          "Visibilidad"
        ]
      },
      {
        "title": "Establecer fecha, hora y zona horaria",
        "description": "Elige la opción Programar, establece la fecha y hora óptima de publicación para tu audiencia, luego toca Guardar horario.",
        "keywords": [
          "Publicación automática",
          "Calendario de Estudio"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Configurar un Estreno para lanzamientos de videos musicales o episodios especiales",
    "summary": "El Estreno combina el lanzamiento de un video nuevo con chat en vivo y una cuenta atrás cinematográfica, convirtiendo la publicación en un evento de teatro compartido con tu comunidad.",
    "steps": [
      {
        "title": "Programar el video y marcar Establecer como Estreno",
        "description": "En el menú Visibilidad de subida, selecciona Programar y marca la casilla Establecer como Estreno.",
        "keywords": [
          "Establecer Estreno",
          "Cuenta atrás"
        ]
      },
      {
        "title": "Elegir un tema de cuenta atrás y compartir el enlace",
        "description": "Elige un tema de cuenta atrás visual de 2 minutos y comparte el enlace de la página de visualización antes de que comience el evento.",
        "keywords": [
          "Tema de cuenta atrás",
          "Página de visualización"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Subir archivos de subtítulos multilingües en formato SRT, VTT o ASS",
    "summary": "Apoya a audiencias internacionales adjuntando varios archivos de subtítulos traducidos a diferentes idiomas.",
    "steps": [
      {
        "title": "Abrir el menú Subtítulos en Detalles del video de Estudio",
        "description": "Ve a Estudio del creador > Contenido, selecciona el video deseado y toca la pestaña Subtítulos.",
        "keywords": [
          "Subir SRT",
          "Subtítulo ASS",
          "VTT"
        ]
      },
      {
        "title": "Agregar idioma y subir archivo de texto",
        "description": "Toca Agregar idioma, selecciona el idioma de destino y sube el archivo .srt o .vtt sincronizado en tiempo.",
        "keywords": [
          "Multilingüe",
          "Sincronización de tiempo"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Agregar capítulos de video (marcas de tiempo) en descripciones para navegación fácil",
    "summary": "Agregar marcas de tiempo secuenciales en la descripción del video divide automáticamente el depurador del reproductor en segmentos de capítulo limpios.",
    "steps": [
      {
        "title": "Comenzar la lista de marcas de tiempo en 00:00",
        "description": "En el cuadro de descripción del video de Estudio, comienza la primera línea de la lista con 00:00 seguido del título del capítulo de apertura.",
        "keywords": [
          "00:00",
          "Capítulos de video"
        ]
      },
      {
        "title": "Incluir al menos tres marcas de tiempo secuenciales",
        "description": "Asegúrate de que cada capítulo dure al menos 10 segundos y esté listado en orden cronológico ascendente (p. ej. 00:00, 01:25, 04:10).",
        "keywords": [
          "Orden de capítulos",
          "Descripción del video"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configurar pantallas finales para recomendar los siguientes videos",
    "summary": "Usa los últimos 5 a 20 segundos de un video para mostrar un botón Suscribirse junto con enlaces a tus otras listas de reproducción o videos.",
    "steps": [
      {
        "title": "Abrir el editor de Pantalla final en Estudio",
        "description": "Selecciona un video de al menos 25 segundos en Estudio del creador, luego abre Editor > Pantalla final.",
        "keywords": [
          "Pantalla final",
          "Tarjetas de outro"
        ]
      },
      {
        "title": "Agregar elementos de video, lista de reproducción o suscripción",
        "description": "Elige un diseño de plantilla disponible, ajusta las posiciones de las tarjetas y toca Guardar.",
        "keywords": [
          "Elemento de suscripción",
          "Plantillas de tarjetas"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Establecer un tráiler de canal para nuevos visitantes",
    "summary": "Muestra automáticamente un video de introducción o tu mejor trabajo en la parte superior de tu página de canal.",
    "steps": [
      {
        "title": "Abrir Personalización del canal en Estudio",
        "description": "Ve a Estudio del creador > Personalización > Diseño.",
        "keywords": [
          "Tráiler de canal",
          "Diseño de canal"
        ]
      },
      {
        "title": "Elegir tráiler y video destacado para suscriptores",
        "description": "Asigna un video para visitantes no suscritos y un video destacado reciente para suscriptores que regresan.",
        "keywords": [
          "Nuevos visitantes",
          "Suscriptores que regresan"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Gestionar borradores de subida de video pendientes o incompletos",
    "summary": "Los videos que aún se están subiendo o a los que les faltan metadatos requeridos se guardan automáticamente como Borradores hasta que estés listo para publicarlos.",
    "steps": [
      {
        "title": "Acceder al filtro Borradores en Contenido",
        "description": "Abre Estudio del creador > Contenido y filtra el estado de visibilidad a Borradores.",
        "keywords": [
          "Borradores de subida",
          "Estado del contenido"
        ]
      },
      {
        "title": "Reanudar edición o eliminar borradores",
        "description": "Toca el título del borrador para terminar de completar la descripción, miniatura y horario de publicación.",
        "keywords": [
          "Completar metadatos",
          "Eliminar borrador"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Actualizar títulos, descripciones y miniaturas después de publicar",
    "summary": "Optimiza metadatos o prueba miniaturas actualizadas cuando la tasa de clics de un video publicado tenga margen de crecimiento.",
    "steps": [
      {
        "title": "Seleccionar el video de la lista de contenido de Estudio",
        "description": "Abre Estudio del creador > Contenido y toca el icono Editar (lápiz) en el video objetivo.",
        "keywords": [
          "Editar video",
          "Optimización de CTR"
        ]
      },
      {
        "title": "Actualizar metadatos y tocar Guardar",
        "description": "Cambia la imagen de miniatura o mejora el título, luego toca Guardar en la esquina superior derecha. Los cambios se aplican sin restablecer los recuentos de vistas.",
        "keywords": [
          "Cambiar miniatura",
          "Guardar cambios"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Recortar segmentos de video de inicio, medio o fin mediante el editor de Estudio",
    "summary": "Elimina pantallas de espera demasiado largas o errores posteriores a la transmisión en vivo sin tener que eliminar y volver a subir tu video.",
    "steps": [
      {
        "title": "Abrir herramienta Recortar y cortar en Estudio",
        "description": "Ve a detalles del video en Estudio del creador y elige Editor > Recortar y cortar.",
        "keywords": [
          "Recortar y cortar",
          "Editor de video"
        ]
      },
      {
        "title": "Marcar rangos a eliminar y procesar",
        "description": "Arrastra los controles azules de recorte o crea divisiones medias, previsualiza el resultado y haz clic en Guardar para reprocesar en el servidor.",
        "keywords": [
          "Corte medio",
          "Procesamiento del servidor"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Aplicar restricciones de edad (18+) y etiquetado de audiencia",
    "summary": "Asegúrate de que anime de temática madura, horror intenso o escenas de acción gráfica estén etiquetados con precisión para cumplimiento comunitario.",
    "steps": [
      {
        "title": "Abrir la sección Audiencia en detalles de subida",
        "description": "En el formulario de subida/edición de Estudio, desplázate hasta la sección Audiencia y restricción de edad.",
        "keywords": [
          "Restricción de edad",
          "Contenido 18+"
        ]
      },
      {
        "title": "Seleccionar Solo audiencia madura",
        "description": "Activa la opción para restringir tu video a espectadores de 18 años o más cuando sea apropiado.",
        "keywords": [
          "Cumplimiento comunitario",
          "Filtro de edad"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Agregar etiquetas de divulgación de promoción pagada y patrocinio",
    "summary": "La transparencia con el espectador es requerida siempre que tu video incluya reseñas de productos pagadas, patrocinios de juegos o respaldos.",
    "steps": [
      {
        "title": "Abrir Opciones avanzadas en Detalles del video",
        "description": "Abre la página Editar video en Estudio y toca Mostrar más.",
        "keywords": [
          "Promoción pagada",
          "Patrocinio"
        ]
      },
      {
        "title": "Marcar Mi video contiene promoción pagada",
        "description": "Activa la casilla de divulgación para que aparezca un breve banner de aviso al inicio de la reproducción.",
        "keywords": [
          "Divulgación de patrocinador",
          "Transparencia"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Entender el panel de analíticas de vistas, tiempo de visualización y crecimiento de suscriptores",
    "summary": "Rastrea el crecimiento de tu canal en tiempo real mediante gráficos de métricas clave en el panel de Estudio del creador.",
    "steps": [
      {
        "title": "Abrir la pestaña Analíticas en Estudio del creador",
        "description": "Toca el menú Analíticas en tu canal para ver un resumen de rendimiento de 28 días.",
        "keywords": [
          "Analíticas del canal",
          "Horas de visualización"
        ]
      },
      {
        "title": "Comparar rangos de 7, 28 o 90 días",
        "description": "Usa el selector de rango de fechas en la esquina superior derecha para evaluar cómo cada subida impulsa picos de suscriptores.",
        "keywords": [
          "Métricas clave",
          "Crecimiento de suscriptores"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Leer gráficos de retención de audiencia y puntos de abandono",
    "summary": "La curva de retención resalta los segundos exactos donde los espectadores saltan adelante, repiten o abandonan tu video.",
    "steps": [
      {
        "title": "Seleccionar un video específico en Analíticas",
        "description": "Abre Analíticas > Contenido y elige un video de larga duración para inspeccionar detalles de retención.",
        "keywords": [
          "Gráfico de retención",
          "Abandono"
        ]
      },
      {
        "title": "Identificar picos y valles en el gráfico",
        "description": "Toca puntos de pico para detectar las escenas más repetidas y mejorar secciones donde los espectadores comúnmente abandonan.",
        "keywords": [
          "Momentos pico",
          "Revisión de contenido"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analizar demografía de audiencia y horas activas de espectadores",
    "summary": "Conoce rangos de edad, regiones geográficas y las horas pico cuando tus suscriptores están más activos en Tubo Negro.",
    "steps": [
      {
        "title": "Abrir la subpestaña Audiencia en Analíticas",
        "description": "En la página Analíticas de Estudio del creador, cambia la pestaña superior a Audiencia.",
        "keywords": [
          "Demografía de audiencia",
          "Horas activas"
        ]
      },
      {
        "title": "Revisar el mapa de calor de horas activas de espectadores",
        "description": "Mira las barras moradas más oscuras en el gráfico \"Cuando tus espectadores están en Tubo Negro\" para elegir horarios óptimos de subida.",
        "keywords": [
          "Mapa de calor",
          "Horario óptimo de subida"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exportar informes de analíticas del canal como CSV y hojas de cálculo",
    "summary": "Descarga tablas completas de rendimiento de video para presentaciones de patrocinadores o archivos del equipo de producción.",
    "steps": [
      {
        "title": "Entrar en Modo avanzado de Analíticas de Estudio",
        "description": "Abre Analíticas en Estudio del creador y selecciona Ver más / Modo avanzado.",
        "keywords": [
          "Exportación CSV",
          "Informe para patrocinador"
        ]
      },
      {
        "title": "Tocar el icono Exportar en la parte superior derecha",
        "description": "Selecciona formato CSV (.csv) para descargar desgloses de métricas por video para tu rango de fechas seleccionado.",
        "keywords": [
          "Métricas de video",
          "Descargar informe"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Iniciar una transmisión en vivo para sesiones de gameplay o dibujo",
    "summary": "Interactúa en vivo con la comunidad de fans del anime mediante transmisiones en vivo de hasta 1080p 60FPS.",
    "prerequisites": "Cuenta verificada sin strikes activos de pautas en los últimos 90 días.",
    "steps": [
      {
        "title": "Abrir Transmitir en vivo desde el botón Crear (+)",
        "description": "Toca el botón Agregar (+) y elige Transmitir en vivo, o configura tu Clave de transmisión desde el panel de Estudio.",
        "keywords": [
          "Transmisión en vivo",
          "Clave de transmisión"
        ]
      },
      {
        "title": "Configurar título, categoría y software RTMP",
        "description": "Copia la URL del servidor y la Clave de transmisión en Software de Transmisión Abierta Estudio o selecciona tu cámara móvil para transmitir en vivo inmediatamente.",
        "keywords": [
          "Software de Transmisión Abierta Estudio",
          "Protocolo de Mensajería en Tiempo Real",
          "En vivo 60FPS"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configurar latencia ultrabaja para transmisión en vivo",
    "summary": "Minimiza el retraso entre tu audio de micrófono y las respuestas de espectadores en el Chat en vivo a menos de 2 segundos.",
    "steps": [
      {
        "title": "Abrir la Sala de control en vivo en Estudio",
        "description": "Antes de pulsar Transmitir en vivo, desplázate hasta Ajustes de transmisión en la Sala de control en vivo.",
        "keywords": [
          "Latencia ultrabaja",
          "Sala de control en vivo"
        ]
      },
      {
        "title": "Seleccionar la opción Latencia ultrabaja",
        "description": "Elige Latencia ultrabaja para interacción de chat en tiempo real ágil, o Latencia normal si priorizas nitidez visual 4K.",
        "keywords": [
          "Respuesta rápida",
          "Chat en vivo"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Gestionar archivos VOD automáticos después de que termine una transmisión en vivo",
    "summary": "Guarda grabaciones de transmisiones en vivo como videos VOD para que los espectadores que se perdieron la transmisión puedan ver bajo demanda.",
    "steps": [
      {
        "title": "Establecer archivo posterior a la transmisión como Público o No listado",
        "description": "En la Sala de control en vivo, establece la visibilidad posterior a la transmisión como No listado si planeas recortar la intro antes de hacerlo público.",
        "keywords": [
          "Archivo VOD",
          "Posterior a en vivo"
        ]
      },
      {
        "title": "Esperar al procesamiento de repetición de chat",
        "description": "Los registros de chat en vivo se sincronizan automáticamente con la repetición VOD dentro de unos minutos después de que termine la transmisión.",
        "keywords": [
          "Repetición de chat",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputar una reclamación de derechos de autor ContentID errónea",
    "summary": "Si tu video usa audio libre de regalías o con licencia adecuada pero recibe una reclamación inexacta, envía una disputa directamente en Estudio.",
    "steps": [
      {
        "title": "Abrir detalles de reclamación en el video afectado",
        "description": "En Estudio del creador > Contenido, toca la insignia Reclamación de derechos de autor en la columna Restricciones y elige Ver detalles.",
        "keywords": [
          "Disputa ContentID",
          "Apelación de reclamación"
        ]
      },
      {
        "title": "Elegir razón de disputa y adjuntar licencia",
        "description": "Selecciona \"Tengo una licencia oficial\" u \"Obra original\", adjunta tu código de prueba de licencia y envía.",
        "keywords": [
          "Prueba de licencia",
          "Libre de regalías"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Entender strikes de derechos de autor vs. reclamaciones estándar",
    "summary": "Entiende las implicaciones legales y pasos de recuperación si tu canal recibe un strike formal de eliminación por derechos de autor.",
    "steps": [
      {
        "title": "Revisar el panel de Strikes en el panel de Estudio",
        "description": "Abre el Panel de Estudio del creador para comprobar strikes activos y sus fechas de vencimiento.",
        "keywords": [
          "Strike de derechos de autor",
          "Strike activo"
        ]
      },
      {
        "title": "Completar Escuela de derechos de autor o solicitar retracción",
        "description": "Los strikes duran 90 días o pueden borrarse antes si el reclamante retira el aviso o se confirma una apelación.",
        "keywords": [
          "90 días",
          "Retracción de reclamación"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Usar la Biblioteca de audio libre de regalías de Tubo Negro (Biblioteca KuroAudio)",
    "summary": "Descarga cientos de instrumentales lo-fi gratuitos, pistas orquestales de anime y efectos de sonido sin preocupaciones de reclamación de derechos de autor.",
    "steps": [
      {
        "title": "Abrir Biblioteca de audio en Estudio del creador",
        "description": "Abre Estudio del creador y selecciona el icono de nota musical (Biblioteca de audio) desde el menú de navegación.",
        "keywords": [
          "Biblioteca KuroAudio",
          "Libre de regalías"
        ]
      },
      {
        "title": "Filtrar por estado de ánimo y descargar pistas",
        "description": "Filtra por género, tempo o estado de ánimo, previsualiza la pista y descarga archivos de audio WAV o MP3 de alta calidad.",
        "keywords": [
          "Lo-fi de anime",
          "Efectos de sonido"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Usar plantillas de descripción predeterminadas para acelerar subidas",
    "summary": "Establece texto predeterminado como enlaces de donación, créditos de equipo y hashtags estándar para prellenar en cada subida de video nueva.",
    "steps": [
      {
        "title": "Ir a Ajustes de Estudio > Valores predeterminados de subida",
        "description": "Abre Estudio del creador > Ajustes (icono de engranaje) y elige la pestaña Valores predeterminados de subida.",
        "keywords": [
          "Valores predeterminados de subida",
          "Plantilla de descripción"
        ]
      },
      {
        "title": "Guardar descripción predeterminada y visibilidad",
        "description": "Completa tu texto estándar de descripción, selecciona tu categoría e idioma predeterminados, luego toca Guardar.",
        "keywords": [
          "Hashtags predeterminados",
          "Automatización"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Agregar tarjetas de información durante la reproducción de video",
    "summary": "Muestra un enlace flotante sutil en la esquina superior derecha del video siempre que hagas referencia a un episodio anterior o lista de reproducción relacionada.",
    "steps": [
      {
        "title": "Seleccionar Tarjetas en el Editor de video de Estudio",
        "description": "Abre detalles del video > Editor > Tarjetas de información.",
        "keywords": [
          "Tarjetas de información",
          "Enlaces flotantes"
        ]
      },
      {
        "title": "Establecer marca de tiempo de aparición y contenido vinculado",
        "description": "Mueve el cabezal de reproducción al momento exacto en que mencionas la referencia, elige un Video o Lista de reproducción y guarda.",
        "keywords": [
          "Marca de tiempo de activación",
          "Referencia de video"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Crear secciones de canal para organizar el inicio de tu canal",
    "summary": "Mantén la página principal de tu canal ordenada con estantes dedicados para MV de anime, Shorts Negros, Series populares y Últimas subidas.",
    "steps": [
      {
        "title": "Abrir Personalización de diseño en Estudio",
        "description": "Navega a Estudio del creador > Personalización > Diseño > Secciones destacadas.",
        "keywords": [
          "Secciones",
          "Inicio del canal"
        ]
      },
      {
        "title": "Agregar y reordenar estantes de contenido",
        "description": "Toca Agregar sección, elige una categoría o lista de reproducción, luego arrastra el control para reordenar el orden de filas.",
        "keywords": [
          "Reordenar filas",
          "Listas de reproducción destacadas"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Gestionar visibilidad de video: Público, No listado y Privado",
    "summary": "Sabe cuándo usar No listado para vistas previas solo por enlace versus Privado para archivos internos del canal.",
    "steps": [
      {
        "title": "Elegir estado de visibilidad al subir o editar",
        "description": "Abre el menú desplegable Visibilidad en la página de detalles del video dentro de Estudio del creador.",
        "keywords": [
          "Público",
          "No listado",
          "Privado"
        ]
      },
      {
        "title": "Aplicar la visibilidad que se ajuste a tus necesidades",
        "description": "Elige Público para descubrimiento en búsqueda, No listado para vistas previas compartidas por enlace con clientes, o Privado para que solo tu cuenta pueda verlo.",
        "keywords": [
          "No listado",
          "Vista previa para cliente"
        ]
      }
    ]
  },
  "art-komentar-1": {
    "title": "Guía para usar Danmaku (comentarios flotantes en pantalla en tiempo real)",
    "summary": "Danmaku permite que los comentarios de espectadores se deslicen directamente por el marco del video en marcas de tiempo exactas, creando una atmósfera emocionante de fiesta de visualización compartida.",
    "notes": "Los comentarios danmaku se moderan automáticamente para evitar que groserías o spam obstruyan el video.",
    "steps": [
      {
        "title": "Activar superposición de pantalla Danmaku",
        "description": "Toca el icono de burbuja de diálogo Danmaku en la barra inferior del reproductor para mostrar u ocultar comentarios flotantes.",
        "keywords": [
          "Interruptor Danmaku",
          "Comentarios flotantes",
          "Barra del reproductor"
        ]
      },
      {
        "title": "Enviar tu comentario Danmaku",
        "description": "Escribe tu mensaje o reacción en el campo de entrada Danmaku debajo del video y toca Enviar. Tu comentario se desplaza en esa marca de tiempo exacta.",
        "keywords": [
          "Entrada Danmaku",
          "Reacción en tiempo real",
          "Marca de tiempo del video"
        ]
      },
      {
        "title": "Personalizar densidad y velocidad de Danmaku",
        "description": "Ve a Ajustes > Ajustes de Danmaku para configurar opacidad de texto, velocidad de desplazamiento y máximo de filas visibles.",
        "keywords": [
          "Opacidad de texto",
          "Velocidad de desplazamiento",
          "Máx. filas"
        ]
      }
    ]
  },
  "art-komentar-2": {
    "title": "Moderación de comentarios, etiquetas de spoiler y filtrado de groserías",
    "summary": "Los creadores tienen control total para mantener las secciones de comentarios limpias, acogedoras y libres de spoilers de anime no deseados.",
    "notes": "Los espectadores también pueden ocultar comentarios etiquetados con [SPOILER] activando la protección anti-spoiler en sus ajustes de perfil.",
    "steps": [
      {
        "title": "Abrir Ajustes de comunidad del creador",
        "description": "Ve a Estudio de KuroCreator > Ajustes > Filtros de comunidad.",
        "keywords": [
          "Estudio de KuroCreator",
          "Filtros de comunidad"
        ]
      },
      {
        "title": "Agregar palabras bloqueadas",
        "description": "Agrega palabras clave de spoiler de personajes o términos inapropiados a la lista de bloqueo automática.",
        "keywords": [
          "Palabras bloqueadas",
          "Filtro de spoiler",
          "Lista de bloqueo"
        ]
      }
    ]
  },
  "art-komentar-3": {
    "title": "Denunciar comentarios negativos, discurso de odio y spam",
    "summary": "Tubo Negro se basa en el respeto mutuo. Los usuarios pueden denunciar acoso, estafas o discurso de odio para moderación rápida.",
    "notes": "Las identidades de denunciantes permanecen estrictamente confidenciales y nunca se revelan a la cuenta denunciada.",
    "steps": [
      {
        "title": "Abrir el menú en el comentario objetivo",
        "description": "Toca el icono vertical de tres puntos junto al comentario que quieres denunciar.",
        "keywords": [
          "Tres puntos",
          "Menú de comentarios"
        ]
      },
      {
        "title": "Seleccionar una razón de denuncia",
        "description": "Elige una categoría de infracción: Spam o estafa, Discurso de odio, Spoiler sin marcar o Acoso.",
        "keywords": [
          "Razón de denuncia",
          "Spam",
          "Discurso de odio"
        ]
      },
      {
        "title": "Enviar denuncia a moderadores",
        "description": "Toca Enviar denuncia. Los moderadores de Tubo Negro revisan y actúan dentro de 24 horas.",
        "keywords": [
          "Enviar denuncia",
          "Moderación de KuroTeam"
        ]
      }
    ]
  },
  "art-komentar-4": {
    "title": "Fijar un comentario destacado en tu video de canal",
    "summary": "Los creadores pueden fijar un comentario importante en la parte superior del hilo para correcciones, enlaces de crédito o anuncios.",
    "steps": [
      {
        "title": "Localizar el comentario a fijar",
        "description": "Abre el hilo de comentarios en tu video de canal y toca el icono de tres puntos junto al comentario.",
        "keywords": [
          "Fijar comentario",
          "Comentario destacado"
        ]
      },
      {
        "title": "Seleccionar Fijar",
        "description": "Confirma fijar. Solo un comentario puede fijarse por video a la vez.",
        "keywords": [
          "Comentario destacado",
          "Confirmar"
        ]
      }
    ]
  },
  "art-komentar-5": {
    "title": "Dar un corazón de creador y responder a espectadores",
    "summary": "Destaca grandes comentarios de espectadores usando la insignia Corazón de creador con el avatar de tu canal.",
    "steps": [
      {
        "title": "Tocar el icono Corazón debajo de un comentario de espectador",
        "description": "Mientras inicias sesión como propietario del canal, toca el icono de corazón junto al botón de pulgar arriba.",
        "keywords": [
          "Corazón de creador",
          "Aprecio"
        ]
      },
      {
        "title": "Notificación automática al espectador",
        "description": "El comentarista recibe una notificación mostrando que su comentario fue marcado con corazón por el creador.",
        "keywords": [
          "Notificación de corazón",
          "Interacción"
        ]
      }
    ]
  },
  "art-komentar-6": {
    "title": "Crear publicaciones de texto, imagen y GIF en la pestaña Comunidad de tu canal",
    "summary": "Comparte actualizaciones detrás de cámaras, bocetos de arte o memes con suscriptores sin subir un video completo.",
    "steps": [
      {
        "title": "Abrir la pestaña Comunidad en tu canal",
        "description": "Abre Tu canal, cambia a la pestaña Comunidad y toca Crear publicación.",
        "keywords": [
          "Pestaña Comunidad",
          "Publicaciones GIF"
        ]
      },
      {
        "title": "Adjuntar imágenes o GIF y publicar",
        "description": "Escribe tu actualización, adjunta hasta 5 imágenes o GIF animados y toca Publicar.",
        "keywords": [
          "Imágenes de comunidad",
          "Actualizaciones del canal"
        ]
      }
    ]
  },
  "art-komentar-7": {
    "title": "Realizar encuestas de texto e imagen en la pestaña Comunidad",
    "summary": "Deja que tu audiencia vote qué título de anime deberías reseñar a continuación con encuestas instantáneas.",
    "steps": [
      {
        "title": "Elegir modo Encuesta en el compositor de Comunidad",
        "description": "En la pestaña Comunidad de tu canal, toca el icono Encuesta en la barra inferior.",
        "keywords": [
          "Encuesta de comunidad",
          "Votación"
        ]
      },
      {
        "title": "Agregar 2 a 5 opciones y publicar",
        "description": "Introduce tu pregunta y hasta 5 opciones (con imágenes opcionales), luego toca Publicar.",
        "keywords": [
          "Encuesta con imágenes",
          "Opciones de respuesta"
        ]
      }
    ]
  },
  "art-komentar-8": {
    "title": "Activar el modo lento en el chat en vivo",
    "summary": "Evita la inundación de chat cuando miles de espectadores hablan simultáneamente agregando un enfriamiento entre mensajes.",
    "steps": [
      {
        "title": "Abrir Ajustes de chat en la Sala de control en vivo",
        "description": "En controles de Transmisión en vivo o Estreno, toca el icono de engranaje dentro del panel de Chat en vivo.",
        "keywords": [
          "Modo lento",
          "Chat en vivo"
        ]
      },
      {
        "title": "Seleccionar el intervalo de enfriamiento en segundos",
        "description": "Activa el Modo lento y elige 5 s, 15 s, 30 s o 60 s entre mensajes.",
        "keywords": [
          "Intervalo de mensajes",
          "Moderación en vivo"
        ]
      }
    ]
  },
  "art-komentar-9": {
    "title": "Activar chat en vivo solo para suscriptores",
    "summary": "Mantén las conversaciones en vivo enfocadas y protegidas de bots de spam restringiendo el chat a suscriptores del canal.",
    "steps": [
      {
        "title": "Abrir Ajustes de participantes del chat en vivo",
        "description": "Toca el menú de tres puntos en la parte superior del cuadro de chat en vivo durante una transmisión.",
        "keywords": [
          "Solo suscriptores",
          "Anti-bot"
        ]
      },
      {
        "title": "Activar modo Solo suscriptores y duración mínima",
        "description": "Selecciona Solo suscriptores y establece la antigüedad mínima de suscripción (como 10 minutos o 1 día).",
        "keywords": [
          "Requisito de suscripción",
          "Chat gestionado"
        ]
      }
    ]
  },
  "art-komentar-10": {
    "title": "Asignar moderadores de comunidad para supervisar el chat en vivo",
    "summary": "Concede a miembros de confianza de la comunidad permiso para eliminar mensajes que infrinjan reglas o pausar a spammers.",
    "steps": [
      {
        "title": "Agregar un identificador de usuario a la lista de moderadores",
        "description": "Ve a Estudio del creador > Ajustes > Comunidad > Moderadores.",
        "keywords": [
          "Moderador de chat",
          "Icono de llave inglesa"
        ]
      },
      {
        "title": "Elegir moderador estándar o gestor",
        "description": "Pega su URL de canal o @identificador. Los moderadores muestran una insignia azul especial junto a su nombre en el chat en vivo.",
        "keywords": [
          "Insignia de moderador",
          "Tiempo fuera"
        ]
      }
    ]
  },
  "art-komentar-11": {
    "title": "Usar etiquetas [SPOILER] y etiqueta de debate de episodios",
    "summary": "Protege a espectadores que aún no han visto el episodio más reciente marcando detalles de la trama con etiquetas de spoiler.",
    "steps": [
      {
        "title": "Comenzar comentarios con la etiqueta [SPOILER]",
        "description": "Escribe [SPOILER] al comienzo de tu comentario antes de escribir detalles recientes de trama de anime o manga.",
        "keywords": [
          "Etiqueta de spoiler",
          "Etiqueta comunitaria"
        ]
      },
      {
        "title": "El texto se difumina automáticamente hasta tocar",
        "description": "Tu comentario se muestra detrás de una superposición de tocar para revelar para que los espectadores no se spoileen accidentalmente.",
        "keywords": [
          "Superposición difuminada",
          "Tocar para revelar"
        ]
      }
    ]
  },
  "art-komentar-12": {
    "title": "Activar protección personal anti-spoiler en comentarios y Danmaku",
    "summary": "Oculta automáticamente comentarios etiquetados con spoiler y palabras clave bloqueadas mientras te pones al día con series de anime en curso.",
    "steps": [
      {
        "title": "Abrir Ajustes de privacidad y comunidad",
        "description": "Ve a Ajustes > Privacidad y datos > Filtro anti-spoiler.",
        "keywords": [
          "Anti-spoiler",
          "Protección del espectador"
        ]
      },
      {
        "title": "Activar el modo libre de spoilers",
        "description": "Activa Ocultar comentarios con spoiler para que comentarios riesgosos permanezcan contraídos a menos que elijas revelarlos.",
        "keywords": [
          "Ocultar spoilers",
          "Comentarios contraídos"
        ]
      }
    ]
  },
  "art-komentar-13": {
    "title": "Agregar marcas de tiempo interactivas dentro de comentarios",
    "summary": "Vincula tiempos exactos de escena en tus comentarios para que los lectores puedan saltar directamente a ese momento con un toque.",
    "steps": [
      {
        "title": "Escribir formato de hora MM:SS en tu comentario",
        "description": "Escribe marcas de tiempo como 03:45 o 12:08 dentro de tu texto de comentario.",
        "keywords": [
          "Marca de tiempo de comentario",
          "Formato 03:45"
        ]
      },
      {
        "title": "Publicar para convertir en enlaces azules clicables",
        "description": "Tubo Negro convierte las marcas de tiempo en enlaces azules clicables de búsqueda para el reproductor de video.",
        "keywords": [
          "Enlace azul",
          "Saltar a escena"
        ]
      }
    ]
  },
  "art-komentar-14": {
    "title": "Formatear texto en negrita, cursiva y tachado en comentarios",
    "summary": "Resalta puntos clave en reseñas de anime o citas de diálogo usando sintaxis simple de formato de texto.",
    "steps": [
      {
        "title": "Envolver palabras con símbolos de formato",
        "description": "Envuelve texto con asteriscos (*negrita*), guiones bajos (_cursiva_) o guiones (-tachado-).",
        "keywords": [
          "Formato de texto",
          "Negrita cursiva"
        ]
      },
      {
        "title": "Publicar y verificar el estilo renderizado",
        "description": "Una vez publicado, tu comentario se muestra con el formato aplicado.",
        "keywords": [
          "Estilo de comentario",
          "Revisión"
        ]
      }
    ]
  },
  "art-komentar-15": {
    "title": "Pausar y ocultar usuarios de tu canal",
    "summary": "Mantén debates pacíficos ocultando usuarios disruptivos para que sus comentarios ya no aparezcan en tus videos.",
    "steps": [
      {
        "title": "Tocar Tres puntos en el comentario disruptivo",
        "description": "Abre las opciones junto al usuario que envía spam o insultos.",
        "keywords": [
          "Bloquear usuario",
          "Ocultar usuario"
        ]
      },
      {
        "title": "Elegir Ocultar usuario del canal",
        "description": "Selecciona Ocultar usuario del canal. Sus futuros comentarios permanecen invisibles para otros espectadores en tus videos.",
        "keywords": [
          "Ocultar en canal",
          "Seguridad comunitaria"
        ]
      }
    ]
  },
  "art-komentar-16": {
    "title": "Enviar pegatinas de expresión de la mascota Tako en chat en vivo y comentarios",
    "summary": "Muestra tu entusiasmo usando pegatinas animadas oficiales de Tako, la linda mascota azul, con 12 expresiones.",
    "steps": [
      {
        "title": "Tocar el icono Pegatina en el cuadro de entrada de mensaje",
        "description": "Dentro de la barra de comentarios o Chat en vivo, toca el icono de pegatina en el lado derecho.",
        "keywords": [
          "Pegatinas Tako",
          "Expresiones de mascota"
        ]
      },
      {
        "title": "Elegir una pegatina Tako y enviar",
        "description": "Elige expresiones como Amor, Emoción, Pulgar arriba o Sorpresa para soltarlas en el chat.",
        "keywords": [
          "Tako chibi",
          "Chat en vivo"
        ]
      }
    ]
  },
  "art-komentar-17": {
    "title": "Mencionar creadores o usuarios con etiquetas @identificador",
    "summary": "Etiqueta amigos o creadores en debates para que reciban notificaciones directas de respuesta.",
    "steps": [
      {
        "title": "Escribir @ seguido del nombre del identificador",
        "description": "Mientras redactas un comentario o respuesta, escribe @ seguido de las primeras letras del nombre de usuario.",
        "keywords": [
          "Mención",
          "@identificador"
        ]
      },
      {
        "title": "Seleccionar la cuenta desde Autocompletar",
        "description": "Toca la cuenta coincidente en la lista emergente para vincular correctamente la notificación de mención.",
        "keywords": [
          "Autocompletar",
          "Notificación de etiqueta"
        ]
      }
    ]
  },
  "art-komentar-18": {
    "title": "Personalizar colores de Danmaku y posición de pantalla (Superior/Inferior)",
    "summary": "Estiliza tu mensaje Danmaku como subtítulos fijados superior/inferior para notas de traducción o reacciones especiales.",
    "steps": [
      {
        "title": "Tocar el icono Paleta junto a la entrada Danmaku",
        "description": "Cuando escribas un comentario Danmaku debajo del reproductor, toca el icono de paleta de colores.",
        "keywords": [
          "Colores Danmaku",
          "Posición de texto"
        ]
      },
      {
        "title": "Elegir color y modo de visualización",
        "description": "Elige un color de texto (blanco, cian, sakura, dorado) y elige modo Desplazamiento, Fijo superior o Fijo inferior.",
        "keywords": [
          "Cian",
          "Sakura",
          "Modo de visualización"
        ]
      }
    ]
  },
  "art-komentar-19": {
    "title": "Revisar comentarios retenidos para revisión en Estudio del creador",
    "summary": "Los comentarios que contienen enlaces sospechosos o términos sensibles se retienen hasta que los apruebes o elimines.",
    "steps": [
      {
        "title": "Abrir Comentarios en Estudio del creador",
        "description": "Ve a Estudio del creador > Comunidad > pestaña Retenidos para revisión.",
        "keywords": [
          "Retenidos para revisión",
          "Cola de moderación"
        ]
      },
      {
        "title": "Aprobar, eliminar o marcar como spam",
        "description": "Toca la marca de verificación para publicar el comentario o el icono de papelera para eliminarlo permanentemente.",
        "keywords": [
          "Aprobar comentario",
          "Eliminar spam"
        ]
      }
    ]
  },
  "art-komentar-20": {
    "title": "Activar o desactivar comentarios en videos específicos",
    "summary": "Los creadores pueden pausar comentarios en un video individual o requerir aprobación antes de publicar.",
    "steps": [
      {
        "title": "Abrir detalles del video en Estudio",
        "description": "Selecciona el video objetivo en Estudio del creador > Contenido y abre Comentarios y calificaciones.",
        "keywords": [
          "Desactivar comentarios",
          "Moderación estricta"
        ]
      },
      {
        "title": "Seleccionar política de visibilidad de comentarios",
        "description": "Elige Permitir todo, Retener comentarios potencialmente inapropiados, Retener todo o Desactivar comentarios.",
        "keywords": [
          "Retener todo",
          "Ajustes de video"
        ]
      }
    ]
  },
  "art-komentar-21": {
    "title": "Ordenar comentarios por Destacados o Más recientes primero",
    "summary": "Cambia la ordenación de comentarios para leer debates más votados o supervisar las reacciones en vivo más frescas cronológicamente.",
    "steps": [
      {
        "title": "Tocar Ordenar por en el encabezado de comentarios",
        "description": "Debajo del reproductor de video, toca el icono Ordenar junto al encabezado Comentarios.",
        "keywords": [
          "Ordenar comentarios",
          "Destacados vs. más recientes"
        ]
      },
      {
        "title": "Elegir Comentarios destacados o Más recientes primero",
        "description": "Selecciona Más recientes primero para ver comentarios entrantes en orden cronológico inverso.",
        "keywords": [
          "Cronológico",
          "Debates destacados"
        ]
      }
    ]
  },
  "art-komentar-22": {
    "title": "Crear y compartir clips de video de 5–60 segundos",
    "summary": "Convierte momentos divertidos o escenas épicas de anime en clips compartibles en bucle de 5–60 segundos.",
    "steps": [
      {
        "title": "Tocar el botón Tijeras (Clip) debajo del reproductor",
        "description": "Mientras ves un video, desplaza la fila de acciones debajo del título y toca Crear clip.",
        "keywords": [
          "Crear clip",
          "Momento épico"
        ]
      },
      {
        "title": "Seleccionar rango de tiempo, agregar título y compartir",
        "description": "Establece una duración entre 5 y 60 segundos, titula tu clip y toca Compartir clip.",
        "keywords": [
          "Enlace de clip",
          "Rango de 60 segundos"
        ]
      }
    ]
  },
  "art-komentar-23": {
    "title": "Cómo Me gusta y No me gusta afectan las recomendaciones",
    "summary": "Las señales Me gusta y No me gusta ajustan tus recomendaciones de Inicio mientras proporcionan comentarios privados al creador.",
    "steps": [
      {
        "title": "Tocar Pulgar arriba para guardar en Videos que me gustan",
        "description": "Los videos que te gustan se guardan automáticamente en tu lista de reproducción Videos que me gustan en Biblioteca.",
        "keywords": [
          "Videos que me gustan",
          "Botón Me gusta"
        ]
      },
      {
        "title": "Los recuentos de No me gusta permanecen privados",
        "description": "Los recuentos de No me gusta permanecen privados para evaluación del creador en Estudio y están ocultos públicamente.",
        "keywords": [
          "Comentarios privados",
          "No me gusta"
        ]
      }
    ]
  },
  "art-komentar-24": {
    "title": "Gestionar notificaciones de respuestas a comentarios y actividad comunitaria",
    "summary": "Elige si recibir alertas por respuestas, menciones o encuestas comunitarias de canales suscritos.",
    "steps": [
      {
        "title": "Abrir Ajustes de notificaciones de la app",
        "description": "Toca el icono de campana, luego toca el icono de engranaje en la página Notificaciones.",
        "keywords": [
          "Alertas de respuesta",
          "Campana de notificaciones"
        ]
      },
      {
        "title": "Activar categorías de notificaciones",
        "description": "Activa Respuestas a mis comentarios, Menciones y Publicaciones de comunidad según se desee.",
        "keywords": [
          "Menciones",
          "Publicaciones de comunidad"
        ]
      }
    ]
  },
  "art-komentar-25": {
    "title": "Agregar palabras bloqueadas personalizadas para moderación de chat en vivo",
    "summary": "Filtra automáticamente enlaces externos, spam de apuestas y groserías usando listas de bloqueo de todo el canal.",
    "steps": [
      {
        "title": "Abrir Palabras bloqueadas en Ajustes de comunidad",
        "description": "Ve a Estudio del creador > Ajustes > Comunidad > Filtros automatizados.",
        "keywords": [
          "Palabras bloqueadas",
          "Filtros automatizados"
        ]
      },
      {
        "title": "Separar palabras clave por comas y activar Bloquear enlaces",
        "description": "Introduce términos bloqueados separados por comas y activa Bloquear URL en comentarios nuevos.",
        "keywords": [
          "Bloquear URL",
          "Anti-spam"
        ]
      }
    ]
  },
  "art-komentar-26": {
    "title": "Solicitar una revisión si tu comentario fue eliminado por error",
    "summary": "Si un comentario respetuoso de anime fue retenido debido a coincidencia de palabras clave de falso positivo, puedes enviarlo para revisión.",
    "steps": [
      {
        "title": "Revisar el aviso de eliminación de comentario",
        "description": "Abre el aviso del sistema sobre el comentario retenido o eliminado y revisa la parte marcada.",
        "keywords": [
          "Revisión de comentario",
          "Filtro con IA"
        ]
      },
      {
        "title": "Enviar una apelación de texto a Soporte comunitario",
        "description": "Usa el formulario de contacto del Centro de ayuda en Comentarios y Danmaku con un fragmento de tu mensaje.",
        "keywords": [
          "Apelación de comentario",
          "Centro de ayuda"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Entender mi moneda digital Moneda Negra y tipo de cambio",
    "summary": "Moneda Negra es la moneda digital oficial de Tubo Negro, fijada en 1 Moneda Negra = Rp 1.000 (o $0.10) para transacciones de apoyo a creadores.",
    "steps": [
      {
        "title": "Abrir Mi cartera de Moneda Negra",
        "description": "Abre el Cajón de navegación o Barra lateral y selecciona Mi Moneda Negra.",
        "keywords": [
          "Mi Moneda Negra",
          "Tipo de cambio"
        ]
      },
      {
        "title": "Supervisar saldo activo e historial mensual",
        "description": "En el panel de cartera, ve Total de Moneda Negra, Saldo retirable y Saldo bajo revisión.",
        "keywords": [
          "Total de Moneda Negra",
          "Saldo retirable"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Cómo recargar paquetes de Moneda Negra desde la página de cartera",
    "summary": "Recarga tu saldo de Moneda Negra con paquetes por niveles que incluyen monedas de bonificación para enviar regalos y suscribirte a canales VIP.",
    "steps": [
      {
        "title": "Tocar Comprar monedas en la cartera",
        "description": "Abre la página Mi Moneda Negra y toca el botón Comprar monedas.",
        "keywords": [
          "Recargar",
          "Comprar monedas"
        ]
      },
      {
        "title": "Elegir paquete de monedas y método de pago",
        "description": "Selecciona tu paquete deseado, elige QRIS o un método de pago de cartera electrónica y confirma.",
        "keywords": [
          "Paquete de monedas",
          "Moneda Negra de bonificación"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Guía para pagos de recarga usando códigos QRIS dinámicos",
    "summary": "El sistema QRIS dinámico de Tubo Negro genera un código QR único por transacción compatible con apps bancarias indonesias y carteras electrónicas.",
    "steps": [
      {
        "title": "Elegir QRIS en el pago",
        "description": "En el modal de pago de Recarga, selecciona QRIS para generar un código QR dinámico con el monto exacto a pagar.",
        "keywords": [
          "QRIS dinámico",
          "Escanear QR"
        ]
      },
      {
        "title": "Escanear o guardar la imagen QR antes del vencimiento",
        "description": "Escanea el código QR usando tu app de banca móvil o cartera electrónica dentro de la cuenta atrás de pago mostrada.",
        "keywords": [
          "Banca móvil",
          "Ventana de pago"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Cómo recargar usando la cartera digital GoPay",
    "summary": "Completa recargas de Moneda Negra rápidamente usando la cuenta GoPay vinculada en tu teléfono Android.",
    "steps": [
      {
        "title": "Seleccionar GoPay de los métodos de pago",
        "description": "En la pantalla de pago de Moneda Negra, elige GoPay y toca Continuar al pago.",
        "keywords": [
          "GoPay",
          "Pago instantáneo"
        ]
      },
      {
        "title": "Autorizar con tu PIN de Gojek",
        "description": "Confirma el desglose de la factura e introduce tu PIN de GoPay hasta que el estado de la transacción se actualice a Completado.",
        "keywords": [
          "PIN de GoPay",
          "Confirmar cargo"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Cómo recargar usando la cartera digital DANA",
    "summary": "Usa tu saldo DANA o tarjeta bancaria vinculada dentro de DANA para comprar paquetes de Moneda Negra sin cargos ocultos.",
    "steps": [
      {
        "title": "Elegir método de pago DANA",
        "description": "Toca DANA en el selector de pago de Mi Moneda Negra.",
        "keywords": [
          "DANA",
          "Pago"
        ]
      },
      {
        "title": "Verificar número de teléfono y PIN de DANA",
        "description": "Sigue la redirección segura al pago de DANA y confirma tu PIN para recibir monedas instantáneamente.",
        "keywords": [
          "PIN de DANA",
          "Monedas instantáneas"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Cómo recargar usando la cartera digital OVO",
    "summary": "Paga paquetes de Moneda Negra usando tu número de teléfono registrado en OVO mediante aprobación por notificación push de OVO.",
    "steps": [
      {
        "title": "Seleccionar OVO e introducir número de teléfono registrado",
        "description": "Selecciona OVO en la pantalla de pago e introduce el número móvil vinculado a tu cuenta OVO.",
        "keywords": [
          "OVO",
          "Notificación push"
        ]
      },
      {
        "title": "Aprobar pago en la app OVO dentro de 60 segundos",
        "description": "Abre la alerta push entrante de OVO en tu teléfono y toca Pagar antes de que expire el temporizador de 60 segundos.",
        "keywords": [
          "Confirmar OVO",
          "60 segundos"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Cómo recargar usando ShopeePay y LinkAja",
    "summary": "Apoya a tus creadores de anime favoritos sin problemas usando tu saldo de ShopeePay o LinkAja directamente desde la cartera.",
    "steps": [
      {
        "title": "Seleccionar logotipo de ShopeePay o LinkAja",
        "description": "En el formulario de recarga de Moneda Negra, toca ShopeePay o LinkAja y pulsa Pagar ahora.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Completar pago en la app de cartera vinculada",
        "description": "Introduce tu PIN de seguridad de cartera electrónica y vuelve a Tubo Negro para ver tu saldo actualizado.",
        "keywords": [
          "PIN de seguridad",
          "Actualización de saldo"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Enviar regalos animados y pegatinas de apoyo durante transmisiones en vivo",
    "summary": "Muestra aprecio directo a streamers y creadores de anime durante transmisiones en vivo con regalos animados de Moneda Negra.",
    "steps": [
      {
        "title": "Tocar el icono Caja de regalo en el chat en vivo",
        "description": "Mientras ves una Transmisión en vivo o Estreno, toca el icono de regalo junto a la entrada del chat en vivo.",
        "keywords": [
          "Regalo animado",
          "Chat en vivo"
        ]
      },
      {
        "title": "Elegir un regalo y confirmar envío",
        "description": "Selecciona un nivel de regalo en Moneda Negra y toca Enviar. Una animación especial se reproduce en pantalla para todos los que ven.",
        "keywords": [
          "Enviar regalo",
          "Apoyo al creador"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Enviar mensajes Super Danmaku destacados en videos y en vivo",
    "summary": "Super Danmaku fija tu pregunta o saludo en la parte superior del chat con un fondo destacado vibrante.",
    "steps": [
      {
        "title": "Elegir Mensaje destacado en el menú de apoyo",
        "description": "Toca el icono Moneda Negra en la barra de Chat en vivo y selecciona Super Danmaku / Mensaje destacado.",
        "keywords": [
          "Super Danmaku",
          "Mensaje destacado"
        ]
      },
      {
        "title": "Escribir mensaje, elegir nivel de color y enviar",
        "description": "Los niveles más altos de Moneda Negra mantienen tu mensaje destacado fijado en la parte superior del chat por más tiempo.",
        "keywords": [
          "Nivel de color",
          "Fijar mensaje"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Suscribirse a membresías de canal VIP",
    "summary": "Desbloquea videos solo para miembros, insignias de lealtad junto a tu nombre y paquetes de pegatinas exclusivos del creador mediante membresías mensuales.",
    "steps": [
      {
        "title": "Tocar el botón Unirse en una página de canal",
        "description": "Visita el canal de tu creador favorito y toca Unirse junto al botón Suscribirse.",
        "keywords": [
          "Membresía VIP",
          "Botón Unirse"
        ]
      },
      {
        "title": "Seleccionar nivel VIP y confirmar con Moneda Negra",
        "description": "Revisa las ventajas de cada Nivel y confirma la facturación mensual usando tu saldo de Moneda Negra.",
        "keywords": [
          "Nivel VIP",
          "Videos solo para miembros"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Requisitos de elegibilidad de monetización para creadores de Tubo Negro",
    "summary": "Conoce los umbrales de suscriptores, objetivos de horas de visualización y requisitos de políticas necesarios para activar la monetización con Moneda Negra.",
    "steps": [
      {
        "title": "Cumplir el umbral de 1.000 suscriptores y horas de visualización",
        "description": "Alcanza al menos 1.000 suscriptores junto con 4.000 horas regulares de visualización o 3 millones de vistas de Shorts Negros en 90 días.",
        "keywords": [
          "Requisitos de monetización",
          "4.000 horas de visualización"
        ]
      },
      {
        "title": "Solicitar revisión en la pestaña Ganar de Estudio",
        "description": "Activa 2FA, mantén cero strikes activos de políticas y toca Aplicar ahora en la pestaña Monetización de Estudio.",
        "keywords": [
          "Revisión de monetización",
          "Estudio del creador"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Saldo retirable vs. Saldo bajo revisión explicado",
    "summary": "Entiende por qué regalos o regalías recibidos recientemente aparecen temporalmente como Bajo revisión antes de pasar a Saldo retirable.",
    "steps": [
      {
        "title": "Revisar desglose de saldo en Mi Moneda Negra",
        "description": "Revisa las dos tarjetas principales de saldo: Moneda Negra retirable y Moneda Negra bajo revisión.",
        "keywords": [
          "Bajo revisión",
          "Compensación de seguridad"
        ]
      },
      {
        "title": "Esperar la ventana de compensación de seguridad de 72 horas",
        "description": "Las nuevas ganancias del creador pasan por verificación antifraude durante 1–3 días hábiles antes de compensar en Saldo retirable.",
        "keywords": [
          "Verificación de regalías",
          "Listo para retirar"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Retirar saldo de Moneda Negra a una cuenta bancaria local",
    "summary": "Retira tus ganancias de creador de Moneda Negra directamente a tu cuenta bancaria dentro de 1 día hábil.",
    "prerequisites": "El Saldo retirable cumple el umbral mínimo de pago y la verificación de identidad KYC está completa.",
    "steps": [
      {
        "title": "Tocar Retirar en Mi Moneda Negra",
        "description": "Abre Mi Moneda Negra y toca el botón Retirar.",
        "keywords": [
          "Retiro",
          "Retirar efectivo"
        ]
      },
      {
        "title": "Introducir monto de monedas y cuenta bancaria de destino",
        "description": "Selecciona tu banco (BCA, Mandiri, BRI, BNI, etc.), introduce una cuenta registrada a tu nombre y confirma.",
        "keywords": [
          "Cuenta bancaria",
          "Compensación de pago"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Retirar saldo de Moneda Negra a una cartera electrónica verificada",
    "summary": "Además de transferencias bancarias, los creadores pueden retirar ganancias directamente a GoPay, DANA o OVO.",
    "steps": [
      {
        "title": "Elegir Cartera electrónica en el formulario de retiro",
        "description": "En la pantalla de retiro de Mi Moneda Negra, cambia el método de pago a Cartera electrónica.",
        "keywords": [
          "Pago a cartera electrónica",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verificar número de teléfono del titular de la cuenta",
        "description": "Asegúrate de que tu cuenta de cartera electrónica esté completamente verificada/mejorada para que los límites de pago no sean rechazados.",
        "keywords": [
          "Cartera verificada",
          "Número de teléfono"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Verificación de identidad del creador (KYC) antes del primer pago",
    "summary": "La verificación de identidad protege las ganancias del creador contra retiros no autorizados y cumple con regulaciones financieras.",
    "steps": [
      {
        "title": "Abrir el formulario KYC en Ajustes de cartera",
        "description": "Ve a Mi Moneda Negra > Verificación de identidad del creador.",
        "keywords": [
          "KYC del creador",
          "Seguridad de fondos"
        ]
      },
      {
        "title": "Subir un ID emitido por el gobierno claro",
        "description": "Captura tu tarjeta de identificación o pasaporte con luz brillante junto con una rápida verificación de selfie. Las revisiones se completan dentro de 24 horas.",
        "keywords": [
          "Verificación de ID",
          "Verificación de selfie"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Ver historial de transacciones mensual y facturas oficiales",
    "summary": "Rastrea toda la actividad entrante y saliente de Moneda Negra por mes y abre facturas digitales completas con números de pedido.",
    "steps": [
      {
        "title": "Seleccionar un mes en Resumen mensual de Moneda Negra",
        "description": "En la página Mi Moneda Negra, toca el selector de mes o Ver todos los meses para inspeccionar tu libro mayor completo.",
        "keywords": [
          "Historial mensual",
          "Filtro de ingresos"
        ]
      },
      {
        "title": "Tocar cualquier fila de transacción para ver factura",
        "description": "Toca cualquier fila de transacción para abrir el modal Factura oficial de transacción con ID de pedido completo y estado.",
        "keywords": [
          "Factura oficial",
          "Número de pedido"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolver compras pendientes de Moneda Negra o saldo faltante",
    "summary": "Si tu banco o cartera electrónica fue debitado pero tu saldo de Moneda Negra aún no se ha actualizado, sigue estas comprobaciones de sincronización.",
    "steps": [
      {
        "title": "Esperar 5 minutos y actualizar la página de cartera",
        "description": "Vuelve a abrir Mi Moneda Negra y comprueba si el número de pedido aparece en tu historial de transacciones.",
        "keywords": [
          "Saldo faltante",
          "Pedido pendiente"
        ]
      },
      {
        "title": "Contactar a soporte con tu recibo de pago",
        "description": "Si las monedas no han llegado después de 15 minutos, envía el número de pedido y captura de pago mediante el Centro de ayuda.",
        "keywords": [
          "Recibo de pago",
          "Soporte de facturación"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Política de reembolso y disputas de transacciones no autorizadas",
    "summary": "Conoce qué compras de monedas califican para reembolsos y cómo denunciar cargos no autorizados en la cuenta.",
    "steps": [
      {
        "title": "Confirmar que las monedas permanezcan sin usar",
        "description": "Las solicitudes de reembolso pueden presentarse dentro de 48 horas de la compra siempre que el saldo de monedas permanezca intacto.",
        "keywords": [
          "Reembolso de Moneda Negra",
          "48 horas"
        ]
      },
      {
        "title": "Enviar un ticket de reembolso en el Centro de ayuda",
        "description": "Incluye el ID de transacción y la razón para que nuestro equipo de facturación pueda revisar la elegibilidad de reembolso.",
        "keywords": [
          "ID de transacción",
          "Equipo de facturación"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Entender pagos mínimos, tarifas de compensación e impuestos de retiro",
    "summary": "Revisa montos mínimos de retiro y desgloses transparentes de tarifas de compensación o bancarias antes de iniciar un pago.",
    "steps": [
      {
        "title": "Inspeccionar el resumen antes de confirmar retiro",
        "description": "El formulario Retirar desglosa claramente el monto bruto, tarifa de compensación y pago neto antes de la confirmación.",
        "keywords": [
          "Pago mínimo",
          "Tarifa de compensación"
        ]
      },
      {
        "title": "Cumplir el umbral mínimo de 50 Moneda Negra",
        "description": "Asegúrate de que tu Saldo retirable sea al menos 50 Moneda Negra (Rp 50.000 / $5.00) para activar la confirmación de pago.",
        "keywords": [
          "50 Moneda Negra",
          "Pago neto"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Activar un PIN de seguridad de transacción dedicado para Mi Moneda Negra",
    "summary": "Agrega un requisito de PIN de 6 dígitos antes de enviar regalos de alto valor, comprar monedas o retirar pagos del creador.",
    "steps": [
      {
        "title": "Abrir Ajustes de seguridad de cartera",
        "description": "Toca el icono de engranaje en Mi Moneda Negra y selecciona Establecer PIN de cartera.",
        "keywords": [
          "PIN de cartera",
          "Seguridad de transacción"
        ]
      },
      {
        "title": "Establecer un PIN único de 6 dígitos",
        "description": "Elige una combinación de 6 dígitos no obvia y evita fechas de nacimiento para mantener tu saldo protegido.",
        "keywords": [
          "PIN de 6 dígitos",
          "Protección de saldo"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Entender la participación en ingresos por anuncios y divisiones de apoyo de fans",
    "summary": "Tubo Negro ofrece a los creadores una participación competitiva en ingresos por anuncios de video, membresías VIP y regalos de Moneda Negra.",
    "steps": [
      {
        "title": "Revisar porcentajes de división de ingresos en Estudio",
        "description": "Abre Estudio del creador > Ganar para inspeccionar las proporciones exactas de división de ingresos netos para cada flujo de monetización.",
        "keywords": [
          "Participación en ingresos",
          "Regalías por anuncios"
        ]
      },
      {
        "title": "Supervisar estimaciones diarias de ingresos",
        "description": "Las regalías estimadas se actualizan cada 24 horas y se finalizan limpiamente al final de cada mes calendario.",
        "keywords": [
          "Conciliación mensual",
          "Ganancias netas"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Comprar y enviar paquetes de pegatinas de anime exclusivos desde la Tienda de la comunidad",
    "summary": "Gasta Moneda Negra para desbloquear paquetes de pegatinas de anime de edición limitada utilizables en hilos de comentarios y chats en vivo en Tubo Negro.",
    "steps": [
      {
        "title": "Abrir Catálogo de pegatinas desde el Selector de pegatinas",
        "description": "Toca el icono de pegatina en comentarios y pulsa el botón carrito (+) para explorar paquetes premium.",
        "keywords": [
          "Pegatinas exclusivas",
          "Tienda de la comunidad"
        ]
      },
      {
        "title": "Canjear con Moneda Negra y descargar paquete",
        "description": "Elige tu paquete de pegatinas favorito, confirma la compra con Moneda Negra y empieza a usarlas permanentemente.",
        "keywords": [
          "Paquete de pegatinas",
          "Canjear monedas"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Gestionar membresías VIP activas y cancelar renovación automática",
    "summary": "Revisa todas las membresías de canal activas y desactiva la renovación automática del próximo mes en cualquier momento sin penalización.",
    "steps": [
      {
        "title": "Abrir Membresías VIP en tu cartera",
        "description": "Ve a Mi Moneda Negra > Membresías activas o abre la pestaña Membresías en tu Perfil.",
        "keywords": [
          "Gestionar membresías",
          "Renovación automática"
        ]
      },
      {
        "title": "Seleccionar Cancelar renovación",
        "description": "Toca el canal y elige Desactivar renovación automática. Tus ventajas VIP permanecen activas hasta el final del ciclo de facturación actual.",
        "keywords": [
          "Cancelar VIP",
          "Ciclo de facturación"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Cambiar la moneda de visualización de cartera entre IDR y USD",
    "summary": "Los equivalentes en moneda fiduciaria estimados de Moneda Negra se adaptan automáticamente a tu idioma de app y preferencia de moneda.",
    "steps": [
      {
        "title": "Revisar información de tasa en Mi Moneda Negra",
        "description": "Toca el icono info (i) en el encabezado de Mi Moneda Negra para ver equivalentes fijos de Rp 1.000 y $0.10 por moneda.",
        "keywords": [
          "Conversión IDR USD",
          "Tasa fija"
        ]
      },
      {
        "title": "Cambiar idioma o preferencia de moneda en Ajustes",
        "description": "Cambia entre inglés e indonesio en Ajustes > Pantalla e idioma para actualizar la moneda principal de visualización.",
        "keywords": [
          "Formato de moneda",
          "Ajustes regionales"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Reclamar recompensas de eventos de temporada y vales de bonificación de Moneda Negra",
    "summary": "Canjea códigos promocionales oficiales de eventos comunitarios de KuroCon o sorteos de creadores para reclamar Moneda Negra de bonificación.",
    "steps": [
      {
        "title": "Abrir Canjear código en Mi Moneda Negra",
        "description": "Desplázate hacia abajo en Mi Moneda Negra y toca Canjear código de vale.",
        "keywords": [
          "Código de vale",
          "Bonificación de evento"
        ]
      },
      {
        "title": "Introducir código promocional oficial y reclamar",
        "description": "Introduce el código promocional en mayúsculas con precisión antes de que cierre la ventana del evento de temporada.",
        "keywords": [
          "KuroCon",
          "Reclamar bonificación"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Reconocer estafas de generadores gratuitos de Moneda Negra y enlaces de phishing",
    "summary": "Protege tu cuenta nunca introduciendo contraseñas o códigos OTP en sitios de terceros que prometan Moneda Negra gratis.",
    "steps": [
      {
        "title": "Ten cuidado con sitios generadores y MD sospechosos",
        "description": "KuroTeam nunca distribuye Moneda Negra mediante sitios web externos que pidan tus credenciales de inicio de sesión o depósitos de verificación.",
        "keywords": [
          "Anti-phishing",
          "Estafa de monedas"
        ]
      },
      {
        "title": "Denunciar cuentas de estafa a Seguridad",
        "description": "Denuncia inmediatamente comentarios de spam que promuevan generadores de monedas y cambia tu contraseña si abriste cualquier enlace sospechoso.",
        "keywords": [
          "Denuncia de phishing",
          "Seguridad de cartera"
        ]
      }
    ]
  },
  "art-koleksi-1": {
    "title": "Cómo crear una lista de reproducción de anime nueva y agregar videos",
    "summary": "Organiza temas de apertura, episodios favoritos o tutoriales de animación en listas de reproducción temáticas ordenadas.",
    "steps": [
      {
        "title": "Tocar Guardar en el reproductor o tarjeta de video",
        "description": "Elige el icono Guardar / Agregar a lista de reproducción debajo del reproductor o dentro del menú de tres puntos de una tarjeta de video.",
        "keywords": [
          "Crear lista de reproducción",
          "Guardar video"
        ]
      },
      {
        "title": "Tocar + Lista de reproducción nueva e introducir un título",
        "description": "Introduce un nombre de lista de reproducción, elige un nivel de privacidad (Público, No listado o Privado) y toca Crear.",
        "keywords": [
          "Lista de reproducción nueva",
          "Privacidad de lista de reproducción"
        ]
      }
    ]
  },
  "art-koleksi-2": {
    "title": "Reordenar videos de lista de reproducción y establecer una miniatura de portada personalizada",
    "summary": "Ordena episodios secuencialmente o establece tu mejor fotograma de video como miniatura de portada de lista de reproducción.",
    "steps": [
      {
        "title": "Abrir detalles de lista de reproducción en Biblioteca",
        "description": "Ve a Listas de reproducción desde la barra lateral y abre la lista de reproducción que deseas editar.",
        "keywords": [
          "Orden de videos",
          "Detalles de lista de reproducción"
        ]
      },
      {
        "title": "Arrastrar controles junto a videos para reordenar",
        "description": "Mantén y arrastra el control de dos líneas junto a cualquier elemento para reordenar, o selecciona Establecer como miniatura de lista de reproducción desde el menú de tres puntos.",
        "keywords": [
          "Arrastrar y soltar",
          "Miniatura de lista de reproducción"
        ]
      }
    ]
  },
  "art-koleksi-3": {
    "title": "Invitar a amigos a cogestionar una lista de reproducción colaborativa",
    "summary": "Las listas de reproducción colaborativas permiten a varios usuarios agregar videos musicales o recomendaciones de anime a la misma lista compartida.",
    "steps": [
      {
        "title": "Abrir Ajustes de Editar lista de reproducción y activar colaboración",
        "description": "Toca el icono de lápiz en tu lista de reproducción y abre Colaboradores.",
        "keywords": [
          "Lista de reproducción colaborativa",
          "Invitar amigos"
        ]
      },
      {
        "title": "Compartir el enlace de invitación de colaborador",
        "description": "Activa Colaboradores pueden agregar videos y copia el enlace de invitación para enviar a amigos.",
        "keywords": [
          "Enlace de invitación",
          "Colaboradores"
        ]
      }
    ]
  },
  "art-koleksi-4": {
    "title": "Usar Ver más tarde para guardar videos para tu cola",
    "summary": "Marca rápidamente videos interesantes en Inicio a Ver más tarde para no perderles la pista cuando estés ocupado.",
    "steps": [
      {
        "title": "Tocar el icono de reloj o menú de tres puntos",
        "description": "Abre el menú de tres puntos en cualquier tarjeta de video y elige Guardar en Ver más tarde.",
        "keywords": [
          "Ver más tarde",
          "Guardar cola"
        ]
      },
      {
        "title": "Borrar videos vistos",
        "description": "Abre Ver más tarde y selecciona Eliminar videos vistos para mantener tu cola ordenada.",
        "keywords": [
          "Eliminar vistos",
          "Cola de visualización"
        ]
      }
    ]
  },
  "art-koleksi-5": {
    "title": "Reanudar reproducción automáticamente desde donde lo dejaste",
    "summary": "Tubo Negro recuerda tu última marca de tiempo de reproducción para que los videos continúen justo donde lo dejaste al volver a abrirlos.",
    "steps": [
      {
        "title": "Revisar la barra de progreso en miniaturas de video",
        "description": "Los videos parcialmente vistos muestran una barra de progreso cian a lo largo del borde inferior de la miniatura.",
        "keywords": [
          "Reanudar reproducción",
          "Última posición"
        ]
      },
      {
        "title": "Tocar el video para reanudar automáticamente",
        "description": "Vuelve a abrir el video desde Inicio o Historial para continuar inmediatamente desde la marca de tiempo guardada.",
        "keywords": [
          "Barra de progreso",
          "Reanudar"
        ]
      }
    ]
  },
  "art-koleksi-6": {
    "title": "Gestionar tu lista de Videos que me gustan y filtrar por categoría",
    "summary": "Revive cada MV de anime, OST o reseña que te gustó en una página de biblioteca organizada.",
    "steps": [
      {
        "title": "Abrir Videos que me gustan en Biblioteca",
        "description": "Toca Videos que me gustan en la Barra lateral o Cajón de navegación.",
        "keywords": [
          "Videos que me gustan",
          "Biblioteca"
        ]
      },
      {
        "title": "Reproducir todo secuencialmente o aleatorio",
        "description": "Toca Reproducir todo o Aleatorio para reproducir tus favoritos continuamente.",
        "keywords": [
          "Reproducir todo",
          "Aleatorio"
        ]
      }
    ]
  },
  "art-koleksi-7": {
    "title": "Descargar una lista de reproducción completa sin conexión para viajes largos",
    "summary": "Ahorra tiempo antes de vuelos o viajes en tren descargando una lista de reproducción completa de episodios con un solo toque.",
    "steps": [
      {
        "title": "Abrir la lista de reproducción a descargar",
        "description": "Abre cualquier página de detalles de lista de reproducción que contenga videos elegibles sin conexión.",
        "keywords": [
          "Descargar lista de reproducción",
          "Viajar"
        ]
      },
      {
        "title": "Tocar Descargar en el encabezado de la lista de reproducción",
        "description": "Toca el icono de flecha hacia abajo en la parte superior de la lista de reproducción y elige tu resolución preferida.",
        "keywords": [
          "Resolución sin conexión",
          "Descarga por lotes"
        ]
      }
    ]
  },
  "art-koleksi-8": {
    "title": "Restringir descargas sin conexión a solo Wi-Fi",
    "summary": "Evita que descargas grandes de episodios agoten datos móviles limitando descargas a redes Wi-Fi.",
    "steps": [
      {
        "title": "Abrir Ajustes de descarga de la app",
        "description": "Ve a Perfil > Descargas y toca el icono de Engranaje en la parte superior derecha.",
        "keywords": [
          "Solo Wi-Fi",
          "Ajustes de descarga"
        ]
      },
      {
        "title": "Activar Descargar solo con Wi-Fi",
        "description": "Activa Descargar solo con Wi-Fi para que las colas se pausen automáticamente con datos móviles.",
        "keywords": [
          "Pausa automática",
          "Ahorrar datos"
        ]
      }
    ]
  },
  "art-koleksi-9": {
    "title": "Usar descargas inteligentes adaptadas a tus intereses",
    "summary": "Las Descargas inteligentes guardan automáticamente próximos episodios o selecciones curadas mientras se carga con Wi-Fi.",
    "steps": [
      {
        "title": "Activar Descargas inteligentes en Descargas",
        "description": "Abre Descargas > Ajustes y activa Descargas inteligentes.",
        "keywords": [
          "Descargas inteligentes",
          "Automático"
        ]
      },
      {
        "title": "Establecer un límite máximo de almacenamiento",
        "description": "Establece un límite de almacenamiento (como 2 GB o 5 GB) para que el almacenamiento de tu dispositivo nunca se llene inesperadamente.",
        "keywords": [
          "Límite de almacenamiento",
          "Almacenamiento del dispositivo"
        ]
      }
    ]
  },
  "art-koleksi-10": {
    "title": "Renovar licencias de video sin conexión después de 30 días",
    "summary": "Los videos guardados sin conexión requieren una breve comprobación de internet cada 30 días para verificar la validez de la licencia.",
    "steps": [
      {
        "title": "Conectar a una conexión a internet activa",
        "description": "Conecta tu teléfono a Wi-Fi o datos móviles durante unos segundos y abre Tubo Negro.",
        "keywords": [
          "Licencia sin conexión",
          "30 días"
        ]
      },
      {
        "title": "Abrir Descargas para renovación automática",
        "description": "Tu lista de descargas actualiza automáticamente los certificados de reproducción sin conexión por otros 30 días.",
        "keywords": [
          "Renovar certificado",
          "Descargas"
        ]
      }
    ]
  },
  "art-koleksi-11": {
    "title": "Eliminar videos descargados específicos o liberar almacenamiento sin conexión",
    "summary": "Libera espacio de almacenamiento Android eliminando videos descargados que ya terminaste de ver.",
    "steps": [
      {
        "title": "Abrir la página Descargas",
        "description": "Ve a Perfil > Descargas para ver el tamaño de archivo de cada video guardado.",
        "keywords": [
          "Eliminar descarga",
          "Liberar almacenamiento"
        ]
      },
      {
        "title": "Tocar Tres puntos y elegir Eliminar de descargas",
        "description": "También puedes tocar Eliminar todas las descargas en Ajustes de descarga para borrar todos los archivos guardados a la vez.",
        "keywords": [
          "Tamaño de archivo",
          "Eliminar todo"
        ]
      }
    ]
  },
  "art-koleksi-12": {
    "title": "Elegir calidad estándar vs. HD para descargas sin conexión",
    "summary": "Equilibra el tamaño de archivo de descarga contra el almacenamiento disponible del dispositivo antes de guardar videos sin conexión.",
    "steps": [
      {
        "title": "Abrir Ajustes de calidad de descarga",
        "description": "Ve a Descargas > Ajustes > Calidad de descarga.",
        "keywords": [
          "Calidad de descarga",
          "480p vs 720p"
        ]
      },
      {
        "title": "Seleccionar Preguntar cada vez o establecer una calidad predeterminada",
        "description": "Elige 480p para archivos compactos (~120 MB por episodio) o 720p/1080p para reproducción HD nítida.",
        "keywords": [
          "Tamaño compacto",
          "Preguntar cada vez"
        ]
      }
    ]
  },
  "art-koleksi-13": {
    "title": "Gestionar canales suscritos y notificaciones de campana de lanzamiento",
    "summary": "Gestiona los canales de anime que sigues y elige cuáles envían alertas instantáneas de campana al subir contenido nuevo.",
    "steps": [
      {
        "title": "Abrir Suscripciones y tocar Todo",
        "description": "Abre Suscripciones y toca Todo o Administrar en la parte superior derecha de tu fila de canal.",
        "keywords": [
          "Suscripciones",
          "Notificación de campana"
        ]
      },
      {
        "title": "Elegir Todo, Personalizado o Ninguno en el icono de campana",
        "description": "Toca el icono de campana junto a cada canal para personalizar las notificaciones instantáneas de subida.",
        "keywords": [
          "Todas las notificaciones",
          "Gestionar canales"
        ]
      }
    ]
  },
  "art-koleksi-14": {
    "title": "Filtrar el feed de Suscripciones por videos largos, Shorts o En vivo",
    "summary": "Usa los chips de filtro en Suscripciones para centrarte en episodios completos sin mezclar clips cortos.",
    "steps": [
      {
        "title": "Abrir la página de Suscripciones",
        "description": "Toca Suscripciones en la navegación principal.",
        "keywords": [
          "Filtro de suscripciones",
          "Videos largos"
        ]
      },
      {
        "title": "Tocar un chip de filtro encima del feed de videos",
        "description": "Elige Hoy, Seguir viendo, Sin ver, En vivo o Publicaciones.",
        "keywords": [
          "Sin ver",
          "Chips de filtro"
        ]
      }
    ]
  },
  "art-koleksi-15": {
    "title": "Eliminar un solo video del historial de visualización sin borrarlo todo",
    "summary": "Elimina videos en los que hiciste clic por accidente para que no influyan en tus recomendaciones de anime de Inicio.",
    "steps": [
      {
        "title": "Abrir el historial de visualización",
        "description": "Abre Perfil o la barra lateral y selecciona Historial.",
        "keywords": [
          "Eliminar historial",
          "Elemento único"
        ]
      },
      {
        "title": "Tocar los tres puntos y elegir Eliminar del historial de visualización",
        "description": "El video se elimina de inmediato de tu historial y se excluye de recomendaciones futuras.",
        "keywords": [
          "Recomendaciones limpias",
          "Menú de tres puntos"
        ]
      }
    ]
  },
  "art-koleksi-16": {
    "title": "Activar recordatorios de pausa para ver",
    "summary": "Protege tus ojos durante maratones de anime nocturnos con avisos automáticos de pausa en los intervalos elegidos.",
    "steps": [
      {
        "title": "Abrir los ajustes de Tiempo visto en Perfil",
        "description": "Ve a Ajustes > Pantalla y app > Recordarme que haga una pausa.",
        "keywords": [
          "Pausa para ver",
          "Salud ocular"
        ]
      },
      {
        "title": "Establecer la frecuencia del recordatorio de pausa",
        "description": "Elige cada 30, 60 o 90 minutos. La reproducción se pausa suavemente para mostrar un recordatorio de pausa.",
        "keywords": [
          "Intervalo de pausa",
          "Maratón saludable"
        ]
      }
    ]
  },
  "art-koleksi-17": {
    "title": "Programar un recordatorio de hora de dormir",
    "summary": "Establece las horas de inicio y fin de dormir para que Tubo Negro te recuerde terminar la visualización nocturna.",
    "steps": [
      {
        "title": "Abrir los ajustes del recordatorio de hora de dormir",
        "description": "Ve a Ajustes > Pantalla y app > Recordarme cuando sea hora de dormir.",
        "keywords": [
          "Recordatorio de hora de dormir",
          "Horario de sueño"
        ]
      },
      {
        "title": "Establecer la hora de inicio y esperar a que termine el video",
        "description": "Introduce tus horas de sueño y activa Esperar a que termine el video antes de mostrar el recordatorio.",
        "keywords": [
          "Esperar hasta terminar",
          "Horas de dormir"
        ]
      }
    ]
  },
  "art-koleksi-18": {
    "title": "Añadir un solo video a varias listas de reproducción a la vez",
    "summary": "Asigna un video a Música favorita y Referencias de animación a la vez desde un solo cuadro de diálogo.",
    "steps": [
      {
        "title": "Abrir el cuadro de diálogo Guardar en lista de reproducción",
        "description": "Toca Guardar debajo del reproductor o en el menú de una tarjeta de video.",
        "keywords": [
          "Varias listas de reproducción",
          "Casillas de verificación"
        ]
      },
      {
        "title": "Marcar todas las listas de reproducción de destino",
        "description": "Selecciona las casillas junto a cada lista de reproducción que quieras y cierra el modal.",
        "keywords": [
          "Seleccionar listas de reproducción",
          "Guardado rápido"
        ]
      }
    ]
  },
  "art-koleksi-19": {
    "title": "Buscar un video concreto dentro de un historial de visualización largo",
    "summary": "Encuentra videos que viste hace semanas sin desplazarte manualmente por cientos de entradas.",
    "steps": [
      {
        "title": "Abrir Historial y tocar la barra Buscar en el historial",
        "description": "Ve a Historial y toca Buscar en el historial de visualización en la parte superior.",
        "keywords": [
          "Buscar en el historial",
          "Filtro de fecha"
        ]
      },
      {
        "title": "Escribir el título de anime o palabras clave de creador",
        "description": "La lista se filtra dinámicamente para mostrar videos anteriores coincidentes.",
        "keywords": [
          "Palabras clave del historial",
          "Buscar video"
        ]
      }
    ]
  },
  "art-koleksi-20": {
    "title": "Compartir listas de reproducción públicas en comunidades y redes sociales",
    "summary": "Comparte tu lista seleccionada de los mejores temas de apertura de anime con amigos mediante un solo enlace limpio de lista de reproducción.",
    "steps": [
      {
        "title": "Establecer la privacidad de la lista de reproducción en Pública o No listada",
        "description": "Abre tu lista de reproducción y verifica que no esté configurada como Privada para que otros puedan verla.",
        "keywords": [
          "Compartir lista de reproducción",
          "Pública"
        ]
      },
      {
        "title": "Tocar Compartir en el encabezado de la lista de reproducción",
        "description": "Toca el icono Compartir y copia el enlace o envíalo directamente a apps de mensajería.",
        "keywords": [
          "Copiar enlace",
          "Selección de anime"
        ]
      }
    ]
  },
  "art-koleksi-21": {
    "title": "Guardar la lista de reproducción de otro creador en tu biblioteca",
    "summary": "Sigue listas de reproducción seleccionadas de otros canales para que los nuevos episodios aparezcan automáticamente en tu Biblioteca.",
    "steps": [
      {
        "title": "Abrir la lista de reproducción en el canal del creador",
        "description": "Selecciona la pestaña Listas de reproducción en cualquier página de canal y abre la lista de reproducción que quieras.",
        "keywords": [
          "Guardar lista de reproducción externa",
          "Biblioteca"
        ]
      },
      {
        "title": "Tocar Añadir (+) Guardar en la biblioteca",
        "description": "Toca Guardar lista de reproducción para que siga accesible en tu menú Biblioteca.",
        "keywords": [
          "Biblioteca",
          "Actualización automática"
        ]
      }
    ]
  },
  "art-koleksi-22": {
    "title": "Corregir descargas sin conexión atascadas al 0% o en pausa",
    "summary": "Si las colas de descarga se atascan pese a una conexión activa, actualiza la cola y revisa el almacenamiento del dispositivo y los ajustes de Wi-Fi.",
    "steps": [
      {
        "title": "Revisar ajustes Solo Wi-Fi y almacenamiento libre",
        "description": "Asegúrate de que Solo Wi-Fi no bloquee las descargas por datos móviles y verifica que haya al menos 500 MB libres.",
        "keywords": [
          "Cola atascada",
          "Descarga al 0%"
        ]
      },
      {
        "title": "Pausar y reanudar la cola de descarga",
        "description": "Toca el elemento atascado en Descargas, selecciona Pausar y luego Reanudar, o elimínalo y vuelve a descargarlo.",
        "keywords": [
          "Pausar y reanudar",
          "Volver a descargar"
        ]
      }
    ]
  },
  "art-koleksi-23": {
    "title": "Usar la tarjeta Tiempo visto para seguir tu actividad de visualización",
    "summary": "Consulta las métricas totales de duración de visualización diaria y semanal directamente desde tu menú Perfil.",
    "steps": [
      {
        "title": "Abrir Tiempo visto en la pestaña Perfil",
        "description": "Abre la pestaña Perfil y selecciona Tiempo visto.",
        "keywords": [
          "Tiempo visto",
          "Estadísticas diarias"
        ]
      },
      {
        "title": "Revisar el gráfico de los últimos 7 días",
        "description": "Consulta tus minutos medios de visualización diaria y ajusta los recordatorios de pausa desde la misma pantalla.",
        "keywords": [
          "Gráfico semanal",
          "Control de tiempo"
        ]
      }
    ]
  },
  "art-koleksi-24": {
    "title": "Acceder rápidamente a descargas locales estando totalmente sin conexión",
    "summary": "Usa accesos directos rápidos para llegar a tu página de Descargas aunque tu dispositivo no tenga conectividad de red.",
    "steps": [
      {
        "title": "Abrir Tubo Negro sin conexión",
        "description": "Al desconectarte, la app muestra un banner Sin conexión con un botón de acceso directo a Descargas.",
        "keywords": [
          "Modo avión",
          "Acceso directo sin conexión"
        ]
      },
      {
        "title": "Tocar Abrir Descargas",
        "description": "Elige cualquier video guardado para reproducirlo de inmediato con calidad HD y subtítulos locales.",
        "keywords": [
          "Reproducir sin conexión",
          "Subtítulos locales"
        ]
      }
    ]
  },
  "art-keamanan-1": {
    "title": "Cómo activar la verificación en dos pasos (2FA) con OTP",
    "summary": "La verificación en dos pasos protege tu cuenta de Tubo Negro del acceso no autorizado al exigir un código OTP cada vez que inicies sesión desde un dispositivo nuevo.",
    "prerequisites": "Una app autenticadora (Google Authenticator / Microsoft Authenticator) o un número de teléfono móvil activo.",
    "notes": "Guarda tus Códigos de respaldo de emergencia en un lugar seguro por si alguna vez pierdes el acceso a tu dispositivo.",
    "steps": [
      {
        "title": "Abrir el menú Privacidad y seguridad",
        "description": "Ve a Ajustes > Seguridad de la cuenta > Verificación en dos pasos.",
        "keywords": [
          "Ajustes",
          "Seguridad de la cuenta",
          "Verificación en 2 pasos"
        ]
      },
      {
        "title": "Vincular tu app autenticadora",
        "description": "Escanea el código QR secreto o introduce la clave de configuración en tu app autenticadora.",
        "keywords": [
          "Código QR secreto",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verificar tu primer código de 6 dígitos",
        "description": "Introduce el código de 6 dígitos que muestra tu app autenticadora para confirmar la activación de la protección de la cuenta.",
        "keywords": [
          "OTP de 6 dígitos",
          "Confirmar activación"
        ]
      }
    ]
  },
  "art-keamanan-2": {
    "title": "Gestionar el historial de visualización, el historial de búsqueda y la privacidad de listas de reproducción",
    "summary": "Tubo Negro te da control total sobre tus datos de historial de navegación para mantener privada tu actividad personal de visualización de anime.",
    "notes": "Borrar tu historial de visualización restablece las recomendaciones personalizadas de video en tu feed de Inicio.",
    "steps": [
      {
        "title": "Abrir los ajustes de Historial",
        "description": "Abre el Historial de visualización desde tu perfil y toca el botón Opciones en la esquina superior derecha.",
        "keywords": [
          "Historial de visualización",
          "Opciones"
        ]
      },
      {
        "title": "Pausar o borrar el historial",
        "description": "Selecciona Pausar historial de visualización para ver sin registrar entradas, o Borrar todo el historial para limpiar tu registro de visualización.",
        "keywords": [
          "Pausar historial",
          "Borrar todo el historial"
        ]
      }
    ]
  },
  "art-keamanan-3": {
    "title": "Gestionar permisos de dispositivo Android (cámara, micrófono y almacenamiento)",
    "summary": "Tubo Negro sigue el principio de mínimo privilegio y solo solicita los permisos estrictamente necesarios para funciones concretas del usuario.",
    "notes": "Puedes revocar los permisos opcionales en cualquier momento sin afectar la reproducción principal de videos de anime en Tubo Negro.",
    "steps": [
      {
        "title": "Abrir los ajustes de Permisos de la app",
        "description": "Ve a Ajustes > Permisos de la app dentro de Tubo Negro, o abre Ajustes del sistema Android > Apps > Tubo Negro > Permisos.",
        "keywords": [
          "Permisos de la app",
          "Ajustes del sistema"
        ]
      },
      {
        "title": "Gestionar el acceso a cámara y micrófono",
        "description": "Los permisos de Cámara y Micrófono solo se necesitan al grabar subidas en Estudio del creador, hacer una foto de perfil o usar la Búsqueda por voz.",
        "keywords": [
          "Permiso de cámara",
          "Permiso de micrófono",
          "Estudio del creador"
        ]
      },
      {
        "title": "Gestionar el acceso a medios y almacenamiento",
        "description": "El acceso al almacenamiento se usa solo para guardar descargas sin conexión y exportar capturas solicitadas por el usuario.",
        "keywords": [
          "Permiso de almacenamiento",
          "Descargas sin conexión"
        ]
      }
    ]
  },
  "art-keamanan-4": {
    "title": "Supervisar y cerrar sesiones de inicio de sesión activas en otros dispositivos",
    "summary": "Inspecciona cada teléfono, tableta o navegador que haya iniciado sesión en tu cuenta y revoca de inmediato los dispositivos desconocidos.",
    "steps": [
      {
        "title": "Abrir la lista de sesiones activas en Ajustes",
        "description": "Ve a Ajustes > Cuenta y seguridad y desplázate hasta el panel Dispositivos y sesiones activas.",
        "keywords": [
          "Sesiones activas",
          "Dispositivo desconocido"
        ]
      },
      {
        "title": "Tocar Cerrar sesión en cualquier dispositivo no reconocido",
        "description": "Toca el icono Cerrar sesión/Eliminar junto a cualquier dispositivo sospechoso y actualiza la contraseña de tu cuenta de inmediato.",
        "keywords": [
          "Terminar sesión",
          "Cambiar contraseña"
        ]
      }
    ]
  },
  "art-keamanan-5": {
    "title": "Usar códigos de respaldo de 2FA si pierdes tu teléfono",
    "summary": "Inicia sesión en tu cuenta aunque tu dispositivo autenticador se pierda o se rompa introduciendo un código de recuperación de respaldo de 8 dígitos de un solo uso.",
    "steps": [
      {
        "title": "Seleccionar Probar otra forma en la pantalla de OTP",
        "description": "Cuando se te pida un código 2FA de 6 dígitos, toca el enlace Usar código de respaldo de emergencia.",
        "keywords": [
          "Códigos de respaldo",
          "OTP perdido"
        ]
      },
      {
        "title": "Introducir uno de tus códigos de respaldo guardados",
        "description": "Introduce un código de respaldo sin usar y genera un conjunto nuevo dentro de los Ajustes de seguridad de inmediato.",
        "keywords": [
          "Código de emergencia",
          "Generar códigos nuevos"
        ]
      }
    ]
  },
  "art-keamanan-6": {
    "title": "Activar el modo incógnito mientras ves contenido",
    "summary": "Navega y mira videos sin dejar rastros en tu historial de visualización, historial de búsqueda o perfil de recomendaciones.",
    "steps": [
      {
        "title": "Abrir el menú de cuenta o la pestaña Perfil",
        "description": "Toca tu avatar de perfil y selecciona Activar modo incógnito.",
        "keywords": [
          "Modo incógnito",
          "Navegación privada"
        ]
      },
      {
        "title": "Desactivar el modo incógnito cuando termines",
        "description": "El icono de sombrero de incógnito permanece visible en la barra superior mientras está activo. Tócalo en cualquier momento para terminar la sesión privada.",
        "keywords": [
          "Sin rastro de historial",
          "Sesión privada"
        ]
      }
    ]
  },
  "art-keamanan-7": {
    "title": "Establecer la privacidad de suscripciones, videos que te gustan y listas de reproducción guardadas",
    "summary": "Oculta tus canales suscritos y listas de reproducción favoritas para que solo tú puedas verlos.",
    "steps": [
      {
        "title": "Abrir Privacidad y datos en Ajustes",
        "description": "Ve a Ajustes > Privacidad y datos y busca los interruptores de Visibilidad pública.",
        "keywords": [
          "Privacidad de suscripción",
          "Listas de reproducción privadas"
        ]
      },
      {
        "title": "Activar los interruptores Mantener mis listas privadas",
        "description": "Activa Mantener privadas todas mis suscripciones, Mantener privados los videos que me gustan y Mantener privadas las listas de reproducción guardadas.",
        "keywords": [
          "Interruptores de privacidad",
          "Ocultar listas"
        ]
      }
    ]
  },
  "art-keamanan-8": {
    "title": "Activar el modo restringido para ver en familia",
    "summary": "Filtra temas maduros, violencia intensa y comentarios sensibles cuando compartas tu dispositivo con niños o familia.",
    "steps": [
      {
        "title": "Ir a Ajustes > Privacidad y datos",
        "description": "Abre Ajustes y busca la opción Modo restringido.",
        "keywords": [
          "Modo restringido",
          "Seguro para la familia"
        ]
      },
      {
        "title": "Activar el modo restringido y bloquear con PIN",
        "description": "Activa el interruptor del modo restringido. También puedes bloquear este ajuste en el dispositivo para que no se pueda desactivar casualmente.",
        "keywords": [
          "Filtro de contenido",
          "Bloqueo con PIN"
        ]
      }
    ]
  },
  "art-keamanan-9": {
    "title": "Gestionar el permiso de micrófono exclusivamente para la búsqueda por voz",
    "summary": "Tubo Negro activa el micrófono solo cuando pulsas el botón de micrófono de Búsqueda por voz y nunca graba audio en segundo plano.",
    "steps": [
      {
        "title": "Conceder el permiso de micrófono cuando se te pida",
        "description": "La primera vez que toques el icono de micrófono en la barra de búsqueda, elige \"Mientras usas la app\" en el aviso de permiso de Android.",
        "keywords": [
          "Permiso de micrófono",
          "Búsqueda por voz"
        ]
      },
      {
        "title": "Revisar o revocar el permiso en cualquier momento",
        "description": "Si antes lo denegaste, toca Abrir ajustes de la app en el aviso o ve a Ajustes > Privacidad.",
        "keywords": [
          "Revocar permiso",
          "Permiso de Android"
        ]
      }
    ]
  },
  "art-keamanan-10": {
    "title": "Usar el selector de fotos de Android sin permisos amplios de almacenamiento",
    "summary": "Al elegir avatares de perfil o capturas adjuntas, Tubo Negro usa el selector de fotos integrado de Android para que la app solo acceda a la imagen que selecciones.",
    "steps": [
      {
        "title": "Tocar Subida de imagen en Perfil o en el Centro de ayuda",
        "description": "Toca tu avatar de perfil mientras editas o el cuadro de subida de captura en un ticket de soporte.",
        "keywords": [
          "Selector de fotos",
          "Privacidad de medios"
        ]
      },
      {
        "title": "Seleccionar una imagen en el selector del sistema Android",
        "description": "Solo la foto elegida se comparte con la app sin conceder acceso a toda tu galería.",
        "keywords": [
          "Mínimo privilegio",
          "Seguridad de la galería"
        ]
      }
    ]
  },
  "art-keamanan-11": {
    "title": "Gestionar alertas de inicio de sesión desde ubicaciones o dispositivos desconocidos",
    "summary": "Pasos de emergencia que debes dar de inmediato si recibes una alerta de seguridad sobre un inicio de sesión desde un dispositivo que no reconoces.",
    "steps": [
      {
        "title": "Hacer clic en No soy yo en el correo de alerta de seguridad",
        "description": "Abre el correo de alerta de Seguridad de KuroTeam y toca Proteger mi cuenta.",
        "keywords": [
          "Inicio de sesión sospechoso",
          "Proteger cuenta"
        ]
      },
      {
        "title": "Revocar todas las sesiones, cambiar la contraseña y verificar 2FA",
        "description": "Establece una contraseña nueva, termina todas las sesiones activas de dispositivos en Ajustes y revisa tu configuración de autenticador.",
        "keywords": [
          "Revocar sesiones",
          "Verificar 2FA"
        ]
      }
    ]
  },
  "art-keamanan-12": {
    "title": "Denunciar suplantación de canal o robo de identidad de creador",
    "summary": "Denuncia cuentas falsas que fingen usar tu nombre de canal, avatar y subidas para engañar a los espectadores.",
    "steps": [
      {
        "title": "Abrir el canal del suplantador y tocar los tres puntos",
        "description": "Ve al perfil del canal del suplantador y elige Denunciar usuario.",
        "keywords": [
          "Suplantación",
          "Cuenta falsa"
        ]
      },
      {
        "title": "Elegir Suplantación e incluir la URL del canal original",
        "description": "Incluye la URL de tu canal oficial para que los moderadores puedan verificar la propiedad y actuar contra la cuenta falsa.",
        "keywords": [
          "Verificar propiedad",
          "Denuncia de suplantación"
        ]
      }
    ]
  },
  "art-keamanan-13": {
    "title": "Solicitar la eliminación de un video por violaciones de privacidad o doxxing",
    "summary": "Si el video de alguien expone tus datos personales sensibles sin consentimiento (dirección de casa, número de teléfono o cara), presenta una solicitud de eliminación por privacidad.",
    "steps": [
      {
        "title": "Anotar la URL del video y las marcas de tiempo de la violación",
        "description": "Copia el enlace del video y el intervalo exacto de marcas de tiempo donde aparece tu información privada.",
        "keywords": [
          "Anti-doxxing",
          "Violación de privacidad"
        ]
      },
      {
        "title": "Enviar una reclamación de privacidad mediante el Centro de ayuda",
        "description": "Selecciona Seguridad y privacidad en el formulario Contáctanos y especifica qué segmentos deben difuminarse o eliminarse.",
        "keywords": [
          "Eliminar información personal",
          "Reclamación de privacidad"
        ]
      }
    ]
  },
  "art-keamanan-14": {
    "title": "Verificar correos oficiales auténticos de Seguridad de KuroTeam",
    "summary": "Confirma que los mensajes de restablecimiento de contraseña o avisos de cuenta provienen realmente del dominio oficial de Tubo Negro antes de hacer clic en ningún enlace.",
    "steps": [
      {
        "title": "Revisar la dirección completa del remitente y la verificación SPF/DKIM",
        "description": "Los correos oficiales de Tubo Negro siempre se envían desde dominios verificados y nunca te pedirán tu contraseña.",
        "keywords": [
          "Autenticidad del correo",
          "Dominio oficial"
        ]
      },
      {
        "title": "Revisar el Centro de seguridad en la app cuando no estés seguro",
        "description": "Evita hacer clic en enlaces sospechosos; abre Ajustes directamente dentro de la app para verificar el estado de la cuenta.",
        "keywords": [
          "Anti-phishing",
          "Estado de la cuenta"
        ]
      }
    ]
  },
  "art-keamanan-15": {
    "title": "Gestionar preferencias regionales opcionales de ubicación",
    "summary": "El permiso de ubicación es estrictamente opcional y solo se usa si activas el descubrimiento de tendencias regionales y los métodos de pago localizados.",
    "steps": [
      {
        "title": "Revisar la solicitud de ubicación en los ajustes de permisos",
        "description": "Ve a Ajustes > Privacidad y datos > Permisos de la app e inspecciona el estado de Ubicación.",
        "keywords": [
          "Permiso de ubicación",
          "Tendencias regionales"
        ]
      },
      {
        "title": "Seleccionar la región de contenido manualmente sin GPS",
        "description": "Siempre puedes seleccionar tu región de contenido manualmente en Ajustes sin conceder acceso al GPS del dispositivo.",
        "keywords": [
          "Región manual",
          "Sin GPS necesario"
        ]
      }
    ]
  },
  "art-keamanan-16": {
    "title": "Gestionar el almacenamiento local del dispositivo (LocalStorage y IndexedDB)",
    "summary": "Aprende qué datos se guardan localmente en tu dispositivo y cómo borrarlos en cualquier momento para una privacidad total.",
    "steps": [
      {
        "title": "Entender qué datos se guardan localmente",
        "description": "El almacenamiento local guarda preferencias de tema, marcas de tiempo de reanudación de reproducción y cachés de perfil para que la app se abra rápido sin conexión.",
        "keywords": [
          "IndexedDB",
          "Datos locales"
        ]
      },
      {
        "title": "Borrar datos de navegación locales en Ajustes",
        "description": "Abre Ajustes > Almacenamiento y datos y elige Borrar datos locales para restablecer el almacenamiento de sesión de WebView/navegador.",
        "keywords": [
          "Borrar datos",
          "WebView"
        ]
      }
    ]
  },
  "art-keamanan-17": {
    "title": "Proteger a los niños con controles parentales",
    "summary": "Combina el modo restringido, la pausa del historial y los bloqueos con PIN para que la visualización de anime apta para niños sea segura.",
    "steps": [
      {
        "title": "Activar el modo restringido y el bloqueo del dispositivo",
        "description": "Ve a Ajustes > Privacidad y datos, activa el modo restringido y bloquéalo con la verificación del dispositivo.",
        "keywords": [
          "Control parental",
          "Apto para niños"
        ]
      },
      {
        "title": "Desactivar la reproducción automática y establecer límites diarios de pantalla",
        "description": "Desactiva la reproducción automática y establece un recordatorio de pausa cada 30 minutos para gestionar el tiempo diario de pantalla.",
        "keywords": [
          "Tiempo de pantalla",
          "Límite diario"
        ]
      }
    ]
  },
  "art-keamanan-18": {
    "title": "Desactivar anuncios personalizados basados en el historial de visualización",
    "summary": "Configura tus ajustes de privacidad para que las recomendaciones promocionales nunca dependan de tu historial personal de búsqueda o visualización.",
    "steps": [
      {
        "title": "Abrir Ajustes > Privacidad y datos",
        "description": "Desplázate hasta la sección Personalización y análisis en la página Privacidad y datos.",
        "keywords": [
          "Personalización de anuncios",
          "Privacidad de datos"
        ]
      },
      {
        "title": "Desactivar la personalización promocional",
        "description": "Desactiva el interruptor para recibir solo promociones genéricas sin ningún seguimiento de intereses.",
        "keywords": [
          "Desactivar seguimiento",
          "Privacidad"
        ]
      }
    ]
  },
  "art-keamanan-19": {
    "title": "Evaluar la seguridad de enlaces externos en descripciones de videos de creadores",
    "summary": "Tubo Negro muestra una pantalla de advertencia intermedia cada vez que tocas enlaces externos potencialmente arriesgados en descripciones o comentarios.",
    "steps": [
      {
        "title": "Inspeccionar el dominio de destino en la pantalla de confirmación de enlace",
        "description": "Al tocar una URL externa, revisa el dominio de destino completo que se muestra en el aviso de redirección de Tubo Negro.",
        "keywords": [
          "Enlace externo",
          "Cuadro de diálogo de advertencia"
        ]
      },
      {
        "title": "Cancelar si el dominio parece desconocido o imita sitios oficiales",
        "description": "Toca Volver a Tubo Negro si el destino usa una ortografía parecida o una extensión de dominio sospechosa.",
        "keywords": [
          "Prevenir malware",
          "URL falsificada"
        ]
      }
    ]
  },
  "art-keamanan-20": {
    "title": "Revisar los registros de actividad de seguridad de la cuenta de los últimos 30 días",
    "summary": "Audita cambios de contraseña, actualizaciones de enlace de correo y eventos sensibles de inicio de sesión del último mes.",
    "steps": [
      {
        "title": "Ir a Ajustes > Cuenta y seguridad",
        "description": "Abre Actividad de seguridad reciente en la pestaña Cuenta y seguridad.",
        "keywords": [
          "Registro de seguridad",
          "Auditoría de cuenta"
        ]
      },
      {
        "title": "Revisar marca de tiempo, tipo de dispositivo y acción",
        "description": "Verifica que cada evento de seguridad registrado coincida con tus propias acciones.",
        "keywords": [
          "Eventos de seguridad",
          "Historial de inicio de sesión"
        ]
      }
    ]
  },
  "art-keamanan-21": {
    "title": "Enviar un aviso oficial de eliminación por derechos de autor (retirada DMCA)",
    "summary": "Los titulares de derechos pueden enviar un aviso formal de retirada si su obra de video original se volvió a subir completa sin autorización.",
    "steps": [
      {
        "title": "Preparar la prueba de propiedad original",
        "description": "Registra la URL de tu video original, la URL de la resubida infractora y la documentación de derechos de autor de respaldo.",
        "keywords": [
          "Retirada DMCA",
          "Derechos de autor"
        ]
      },
      {
        "title": "Enviar el formulario de infracción de derechos de autor",
        "description": "Usa Denunciar en el video > Vulnera mis derechos > Problema de derechos de autor para que nuestro equipo legal lo revise.",
        "keywords": [
          "Equipo legal",
          "Resubida"
        ]
      }
    ]
  },
  "art-keamanan-22": {
    "title": "Proteger cuentas de creadores contra secuestro",
    "summary": "Sigue esta lista de seguridad avanzada para canales con grandes bases de suscriptores y saldos activos de Luneda Negra.",
    "steps": [
      {
        "title": "Exigir 2FA basada en app en lugar de SMS",
        "description": "Las apps autenticadoras son mucho más resistentes a los ataques de intercambio de SIM que el OTP por SMS.",
        "keywords": [
          "Anti-secuestro",
          "App autenticadora"
        ]
      },
      {
        "title": "Usar un correo independiente dedicado para la gestión de Estudio",
        "description": "Nunca incluyas tu correo principal de inicio de sesión como tu correo público de consultas comerciales en tu página de canal.",
        "keywords": [
          "Correo comercial",
          "Seguridad de creador"
        ]
      }
    ]
  },
  "art-keamanan-23": {
    "title": "Borrar el historial de búsqueda automática y manualmente",
    "summary": "Elimina sugerencias de palabras clave anteriores que escribiste en la barra de búsqueda de Tubo Negro.",
    "steps": [
      {
        "title": "Tocar la barra de búsqueda para ver consultas recientes",
        "description": "Toca el cuadro de búsqueda en la parte superior de la pantalla y mantén pulsada cualquier palabra clave reciente para eliminarla individualmente.",
        "keywords": [
          "Historial de búsqueda",
          "Eliminar palabra clave"
        ]
      },
      {
        "title": "Borrar todo el historial de búsqueda en Ajustes",
        "description": "Ve a Ajustes > Privacidad y datos y toca Borrar historial de búsqueda para limpiar todo el registro al instante.",
        "keywords": [
          "Borrar búsqueda",
          "Registro de búsqueda"
        ]
      }
    ]
  },
  "art-keamanan-24": {
    "title": "Entender el cifrado de datos y la seguridad de conexión en Tubo Negro",
    "summary": "Todo el tráfico de autenticación, las transacciones de Luneda Negra y los mensajes de soporte se cifran con protocolos TLS modernos.",
    "steps": [
      {
        "title": "Sesiones de inicio de sesión y pago cifradas",
        "description": "Las credenciales de contraseña nunca se guardan en texto plano y todos los intercambios de tokens ocurren por canales cifrados.",
        "keywords": [
          "Cifrado TLS",
          "Hash de contraseña"
        ]
      },
      {
        "title": "Mantener la versión de la app actualizada",
        "description": "Mantén Tubo Negro actualizado para recibir las renovaciones de certificados de seguridad más recientes y los parches del sistema.",
        "keywords": [
          "Parche de seguridad",
          "Versión más reciente"
        ]
      }
    ]
  },
  "art-keamanan-25": {
    "title": "Gestionar notificaciones de la app Android y canales de alerta del sistema",
    "summary": "Configura POST_NOTIFICATIONS en Android 13+ para recibir solo los canales de notificación que te importan.",
    "steps": [
      {
        "title": "Abrir los ajustes de notificaciones de Android para Tubo Negro",
        "description": "Abre Ajustes del dispositivo > Apps > Tubo Negro > Notificaciones.",
        "keywords": [
          "Notificaciones de Android",
          "Canales de notificación"
        ]
      },
      {
        "title": "Desactivar canales innecesarios",
        "description": "Activa o desactiva canales como Subidas de suscripciones, Respuestas a comentarios o Alertas de seguridad de forma independiente.",
        "keywords": [
          "Categorías de notificación",
          "Android 13+"
        ]
      }
    ]
  },
  "art-keamanan-26": {
    "title": "Denunciar vulnerabilidades de seguridad técnica (divulgación responsable)",
    "summary": "Investigadores de seguridad o usuarios que descubran una brecha de privacidad o un error de seguridad pueden denunciarlo de forma responsable a KuroTeam.",
    "steps": [
      {
        "title": "Documentar los pasos de reproducción de forma segura",
        "description": "Registra los hallazgos técnicos sin acceder ni alterar los datos de otros usuarios ni ejecutar pruebas de carga agresivas.",
        "keywords": [
          "Recompensa por errores",
          "Vulnerabilidad de seguridad"
        ]
      },
      {
        "title": "Enviar la denuncia en Seguridad y privacidad",
        "description": "Envía todos los detalles mediante Centro de ayuda > Contáctanos para que nuestro equipo de seguridad pueda investigar con prontitud.",
        "keywords": [
          "Equipo de seguridad",
          "Divulgación responsable"
        ]
      }
    ]
  },
  "art-cari-1": {
    "title": "Consejos para encontrar títulos de anime, OST y creadores con palabras clave concretas",
    "summary": "Usa la barra de búsqueda inteligente de Tubo Negro para localizar videos por título de canción, nombre de personaje, actor de doblaje o canal de creador.",
    "steps": [
      {
        "title": "Tocar la lupa en el encabezado superior",
        "description": "Introduce un título de anime o nombre de creador en la barra de búsqueda de Tubo Negro y elige entre sugerencias instantáneas.",
        "keywords": [
          "Buscar en Tubo Negro",
          "Palabras clave"
        ]
      },
      {
        "title": "Usar comillas para la coincidencia exacta de frase",
        "description": "Encierra las frases entre comillas dobles (p. ej., \"Opening 60FPS\") para encontrar secuencias exactas de palabras.",
        "keywords": [
          "Frase exacta",
          "Operadores de búsqueda"
        ]
      }
    ]
  },
  "art-cari-2": {
    "title": "Usar la búsqueda por voz en inglés e indonesio",
    "summary": "Encuentra videos de anime favoritos sin usar las manos hablando títulos mediante el reconocimiento de voz integrado de Android.",
    "prerequisites": "Permiso de micrófono concedido y reconocimiento de voz de Google activado.",
    "steps": [
      {
        "title": "Tocar el icono de micrófono junto a la barra de búsqueda",
        "description": "Toca el icono de micrófono para lanzar el indicador de escucha de Tako.",
        "keywords": [
          "Búsqueda por voz",
          "Icono de micrófono"
        ]
      },
      {
        "title": "Decir tus palabras clave con claridad",
        "description": "Di en voz alta el título de anime o nombre de creador. La transcripción en vivo completa los resultados de búsqueda automáticamente.",
        "keywords": [
          "Transcripción de voz",
          "En tiempo real"
        ]
      }
    ]
  },
  "art-cari-3": {
    "title": "Filtrar resultados de búsqueda por categoría, duración y calidad 60FPS",
    "summary": "Reduce los resultados de búsqueda a videos de larga duración, clips de Shorts o subidas verificadas en 60FPS y 4K.",
    "steps": [
      {
        "title": "Abrir el panel de filtros en los resultados de búsqueda",
        "description": "Después de ejecutar una búsqueda, toca Filtro debajo de la barra de búsqueda.",
        "keywords": [
          "Filtros de búsqueda",
          "60FPS"
        ]
      },
      {
        "title": "Aplicar criterios combinados",
        "description": "Elige la fecha de subida (Esta semana/Este mes), el tipo (Video/Canal/Lista de reproducción) y las insignias HD/60FPS.",
        "keywords": [
          "Fecha de subida",
          "Criterios de filtro"
        ]
      }
    ]
  },
  "art-cari-4": {
    "title": "Encontrar canales directamente con la búsqueda por @handle",
    "summary": "Escribir @ seguido del identificador de un creador muestra su tarjeta de canal oficial justo en la parte superior.",
    "steps": [
      {
        "title": "Empezar tu búsqueda con @",
        "description": "Escribe por ejemplo @kuroteam o @creator_name en la barra de búsqueda.",
        "keywords": [
          "Búsqueda por @handle",
          "Canal oficial"
        ]
      },
      {
        "title": "Tocar la tarjeta de canal en la parte superior",
        "description": "La tarjeta de canal coincidente con el recuento de suscriptores y el botón Suscribirse aparece primero.",
        "keywords": [
          "Tarjeta de canal",
          "Primer resultado"
        ]
      }
    ]
  },
  "art-cari-5": {
    "title": "Explorar contenido por #hashtags de tendencia de la comunidad",
    "summary": "Toca los hashtags azules encima de los títulos o dentro de las descripciones para explorar feeds seleccionados de temas de anime coincidentes.",
    "steps": [
      {
        "title": "Tocar un hashtag en las páginas Ver o Buscar",
        "description": "Toca etiquetas como #AnimeMV, #Sakuga o #KuroShorts debajo del reproductor de video.",
        "keywords": [
          "#Etiqueta",
          "Hashtag"
        ]
      },
      {
        "title": "Explorar la página seleccionada de hashtag",
        "description": "La página de hashtag muestra las subidas más populares y más recientes que usan esa etiqueta.",
        "keywords": [
          "Selección de etiquetas",
          "Tendencia"
        ]
      }
    ]
  },
  "art-cari-6": {
    "title": "Conocer a Tako, la mascota interactiva, en los menús de la app",
    "summary": "Tako, el adorable pulpo azul chibi, es la mascota oficial de Tubo Negro con 12 expresiones animadas y efectos de sonido.",
    "steps": [
      {
        "title": "Tocar a Tako en el encabezado o en el cajón de navegación",
        "description": "Toca a Tako en la barra superior o dentro del escenario de mascota en el cajón de navegación.",
        "keywords": [
          "Mascota Tako",
          "12 expresiones"
        ]
      },
      {
        "title": "Ciclar expresiones y efectos de sonido divertidos",
        "description": "Cada toque cicla por reacciones animadas como Feliz, Guiño, Amor y Emocionado.",
        "keywords": [
          "Animación de Tako",
          "Efectos de sonido de mascota"
        ]
      }
    ]
  },
  "art-cari-7": {
    "title": "Activar o desactivar las animaciones de la mascota Tako para ahorrar batería",
    "summary": "Si prefieres una interfaz estática sin movimiento de mascota en los menús, desactiva las animaciones de Tako con un toque.",
    "steps": [
      {
        "title": "Abrir Ajustes > Pantalla y app",
        "description": "Abre Ajustes y ve a Pantalla y app.",
        "keywords": [
          "Animación de mascota",
          "Ahorrar batería"
        ]
      },
      {
        "title": "Activar o desactivar las animaciones de mascota",
        "description": "Activa o desactiva las Animaciones de mascota en cualquier momento según tu preferencia visual.",
        "keywords": [
          "Interruptor de animación",
          "Preferencia de pantalla"
        ]
      }
    ]
  },
  "art-cari-8": {
    "title": "Usar los chips de categoría de Inicio para cambiar de tema rápidamente",
    "summary": "La barra de categorías en la parte superior de Inicio te permite filtrar tu feed en MV de anime, Juegos, Covers de música o Vlogs al instante.",
    "steps": [
      {
        "title": "Desplazar la barra de categorías en la parte superior de Inicio",
        "description": "En Inicio, desliza horizontalmente por chips como Todo, MV de anime, Juegos, Covers de música y Tutoriales.",
        "keywords": [
          "Chips de categoría",
          "Feed de Inicio"
        ]
      },
      {
        "title": "Tocar la categoría deseada",
        "description": "El feed de videos se actualiza de inmediato; toca Todo para volver a tu feed de Inicio combinado.",
        "keywords": [
          "Filtro de Inicio",
          "MV de anime"
        ]
      }
    ]
  },
  "art-cari-9": {
    "title": "Ocultar videos no deseados con No me interesa",
    "summary": "Dile a las recomendaciones de Inicio cuando no te gusta un tema sugerido para que las sugerencias futuras sean más precisas.",
    "steps": [
      {
        "title": "Tocar los tres puntos en una tarjeta de video de Inicio",
        "description": "Abre el menú de tres puntos en cualquier tarjeta de video que quieras eliminar de Inicio.",
        "keywords": [
          "No me interesa",
          "Feed de Inicio"
        ]
      },
      {
        "title": "Elegir No me interesa y un motivo opcional",
        "description": "El video desaparece de inmediato y puedes dar comentarios como Ya lo vi o No es de mi interés.",
        "keywords": [
          "Motivo de recomendación",
          "Afinar feed"
        ]
      }
    ]
  },
  "art-cari-10": {
    "title": "Dejar de recibir recomendaciones de un canal concreto",
    "summary": "Si un canal al que no estás suscrito sigue apareciendo en tus sugerencias, silencia sus recomendaciones fácilmente.",
    "steps": [
      {
        "title": "Abrir los tres puntos en cualquier video de ese canal",
        "description": "Toca el icono de tres puntos en la tarjeta en Inicio o A continuación.",
        "keywords": [
          "No recomendar",
          "Silenciar canal"
        ]
      },
      {
        "title": "Seleccionar No recomendar canal",
        "description": "Los videos de ese canal dejan de aparecer en las sugerencias de Inicio a menos que los busques.",
        "keywords": [
          "Feed limpio",
          "Preferencias"
        ]
      }
    ]
  },
  "art-cari-11": {
    "title": "Cómo funcionan las recomendaciones de Inicio de Tubo Negro y cómo restablecerlas",
    "summary": "Aprende qué señales dan forma a tu feed de Inicio y cómo restablecer tu perfil de recomendaciones desde cero.",
    "steps": [
      {
        "title": "Entender las señales clave de recomendación",
        "description": "Las sugerencias reflejan el historial de visualización, los canales suscritos, la tasa de finalización de visualización y los videos que te gustan.",
        "keywords": [
          "Algoritmo de Inicio",
          "Señales de interés"
        ]
      },
      {
        "title": "Restablecer recomendaciones borrando el historial",
        "description": "Abre Ajustes > Privacidad y datos y borra el Historial de visualización y búsqueda para empezar de cero.",
        "keywords": [
          "Restablecer algoritmo",
          "Actualizar feed"
        ]
      }
    ]
  },
  "art-cari-12": {
    "title": "Activar y personalizar el tema oscuro OLED (#00040C)",
    "summary": "Tubo Negro tiene un tema oscuro OLED profundo con acentos cian (#2596be) para una visualización nocturna cómoda y ahorro de energía AMOLED.",
    "steps": [
      {
        "title": "Abrir Tema en los ajustes de pantalla",
        "description": "Ve a Ajustes > Pantalla y app > Tema de la app.",
        "keywords": [
          "Tema oscuro OLED",
          "AMOLED"
        ]
      },
      {
        "title": "Elegir Oscuro, Claro o Seguir sistema",
        "description": "Selecciona Modo oscuro para un contraste OLED ultra profundo #00040C en pantallas compatibles.",
        "keywords": [
          "Modo oscuro",
          "Contraste cómodo"
        ]
      }
    ]
  },
  "art-cari-13": {
    "title": "Usar Tubo Negro con el lector de pantalla TalkBack de Android",
    "summary": "Todos los elementos de navegación, iconos de acción y tarjetas de video incluyen etiquetas descriptivas para usuarios de lector de pantalla de Android.",
    "steps": [
      {
        "title": "Activar TalkBack en los ajustes de accesibilidad de Android",
        "description": "Activa el lector de pantalla de Android en los ajustes de accesibilidad del sistema de tu dispositivo.",
        "keywords": [
          "TalkBack",
          "Accesibilidad"
        ]
      },
      {
        "title": "Deslizar a izquierda o derecha para navegar por los controles interactivos",
        "description": "TalkBack anuncia títulos de videos, duraciones, nombres de canales y funciones de control del reproductor.",
        "keywords": [
          "Lector de pantalla",
          "Navegación hablada"
        ]
      }
    ]
  },
  "art-cari-14": {
    "title": "Ajustar la escala de fuente del sistema y en la app para leer más fácil",
    "summary": "Tubo Negro respeta la escala de fuente del sistema y ofrece tamaño de subtítulos dedicado para una legibilidad sin esfuerzo.",
    "steps": [
      {
        "title": "Ajustar el tamaño de fuente en los ajustes de pantalla del dispositivo",
        "description": "Abre Ajustes de Android > Pantalla > Tamaño y estilo de fuente para escalar el texto de la interfaz.",
        "keywords": [
          "Escala de fuente",
          "Legibilidad"
        ]
      },
      {
        "title": "Escalar los subtítulos del reproductor de forma independiente",
        "description": "Dentro del reproductor, toca Engranaje > Subtítulos > Tamaño de fuente para cambiar el tamaño de los subtítulos por separado.",
        "keywords": [
          "Tamaño de subtítulos",
          "Texto grande"
        ]
      }
    ]
  },
  "art-cari-15": {
    "title": "Reproducir canciones cover y OST de anime con el modo Música",
    "summary": "Los videos de Música y Cover llevan una insignia de nota y admiten listas de reproducción continuas y escucha en segundo plano.",
    "steps": [
      {
        "title": "Seleccionar Música / Cover y remix en Inicio",
        "description": "Toca el chip Cover y remix en la parte superior de Inicio o busca tu anisong favorito.",
        "keywords": [
          "Modo Música",
          "Cover y remix"
        ]
      },
      {
        "title": "Activar la reproducción en segundo plano o el bucle",
        "description": "Pon en cola videos de música en secuencia o activa el audio en segundo plano para escuchar mientras usas otras apps.",
        "keywords": [
          "Anisong",
          "Lista de reproducción de música"
        ]
      }
    ]
  },
  "art-cari-16": {
    "title": "Descubrir nuevos lanzamientos de anime mediante Destacados y Tendencias",
    "summary": "Mantente al día con cortes de sakuga frescos, los AMV semanales más destacados y las discusiones de tendencia en la comunidad.",
    "steps": [
      {
        "title": "Revisar los videos destacados en la parte superior de Inicio",
        "description": "Abre Inicio para explorar videos destacados seleccionados por calidad visual y participación creciente.",
        "keywords": [
          "Videos destacados",
          "Anime de tendencia"
        ]
      },
      {
        "title": "Explorar tendencias por categoría",
        "description": "Usa los chips de categoría para revisar selecciones de tendencia en Música, Juegos y MV de anime.",
        "keywords": [
          "Gráficos de tendencia",
          "Explorar"
        ]
      }
    ]
  },
  "art-cari-17": {
    "title": "Usar diseños de navegación adaptativos en tabletas y plegables",
    "summary": "En pantallas anchas, tabletas y plegables, Tubo Negro adapta automáticamente la navegación inferior a un carril de navegación lateral.",
    "steps": [
      {
        "title": "Girar la tableta o desplegar tu dispositivo plegable",
        "description": "Una vez que el ancho de pantalla supera el punto de interrupción de tableta, la navegación principal se mueve limpiamente al borde izquierdo.",
        "keywords": [
          "Diseño de tableta",
          "Plegable"
        ]
      },
      {
        "title": "Contraer o expandir la barra lateral para ajustarla",
        "description": "Toca el icono de menú superior izquierdo para expandir las etiquetas de la barra lateral o compactarlas a iconos.",
        "keywords": [
          "Barra lateral compacta",
          "Pantalla grande"
        ]
      }
    ]
  },
  "art-cari-18": {
    "title": "Configurar preferencias de idioma de contenido y recomendaciones regionales",
    "summary": "Ajusta tu región de contenido cuando quieras feeds de tendencia adaptados a creadores de Indonesia, Japón o globales.",
    "steps": [
      {
        "title": "Abrir Ajustes > Pantalla y app",
        "description": "Desplázate hasta Ubicación e idioma de contenido dentro de los ajustes de Pantalla y app.",
        "keywords": [
          "Región de contenido",
          "Creadores japoneses"
        ]
      },
      {
        "title": "Seleccionar tu región de tendencia preferida",
        "description": "Elige Indonesia, Japón o Global para que tu feed de Inicio refleje la región elegida.",
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-cari-19": {
    "title": "Usar sugerencias de búsqueda rápidas y palabras clave populares",
    "summary": "Mientras escribes solo una o dos palabras, el autocompletado sugiere series de anime coincidentes y temas de tendencia.",
    "steps": [
      {
        "title": "Empezar a escribir en la barra de búsqueda de Tubo Negro",
        "description": "Escribe las primeras letras de un título de anime antes de pulsar Buscar.",
        "keywords": [
          "Sugerencias de búsqueda",
          "Autocompletado"
        ]
      },
      {
        "title": "Tocar una sugerencia o usar la flecha de refinamiento",
        "description": "Toca cualquier sugerencia para buscar de inmediato, o toca el icono de flecha para refinarla más.",
        "keywords": [
          "Refinar consulta",
          "Búsqueda rápida"
        ]
      }
    ]
  },
  "art-cari-20": {
    "title": "Desactivar sugerencias de búsqueda basadas en el historial anterior",
    "summary": "Mantén tu barra de búsqueda limpia en pantallas compartidas pausando el almacenamiento del historial de palabras clave anteriores.",
    "steps": [
      {
        "title": "Ir a Ajustes > Privacidad y datos",
        "description": "Abre Privacidad y datos y desplázate hasta los ajustes de Historial de búsqueda.",
        "keywords": [
          "Pausar historial de búsqueda",
          "Barra de búsqueda limpia"
        ]
      },
      {
        "title": "Activar Pausar historial de búsqueda",
        "description": "Activa Pausar historial de búsqueda para que las consultas futuras no se guarden como sugerencias.",
        "keywords": [
          "Privacidad de búsqueda",
          "Pausar"
        ]
      }
    ]
  },
  "art-cari-21": {
    "title": "Activar el modo enfoque sin distracciones en la página Ver",
    "summary": "Oculta temporalmente las recomendaciones laterales y los comentarios mientras te sumerges en episodios dramáticos.",
    "steps": [
      {
        "title": "Seleccionar modo Teatro o Pantalla completa en el reproductor",
        "description": "Toca Modo Teatro para destacar el visor de video ancho.",
        "keywords": [
          "Modo enfoque",
          "Sin distracciones"
        ]
      },
      {
        "title": "Desactivar temporalmente Danmaku si es necesario",
        "description": "Toca el interruptor Danmaku para borrar el texto flotante durante escenas emocionales clave.",
        "keywords": [
          "Ocultar Danmaku",
          "Modo cinematográfico"
        ]
      }
    ]
  },
  "art-cari-22": {
    "title": "Entender insignias verificadas y etiquetas de música en tarjetas de video",
    "summary": "Aprende qué significan las marcas de verificación, las insignias de nota musical y las etiquetas 60FPS/EN VIVO en las tarjetas de video.",
    "steps": [
      {
        "title": "Identificar marcas azules y insignias de nota musical",
        "description": "Una marca azul señala un canal oficial verificado, mientras que una nota musical señala lanzamientos oficiales de artistas.",
        "keywords": [
          "Insignia verificada",
          "Etiqueta de música"
        ]
      },
      {
        "title": "Revisar insignias de resolución y duración en miniaturas",
        "description": "La esquina inferior derecha de la miniatura muestra la duración total, o EN VIVO en rojo cuando se transmite en vivo.",
        "keywords": [
          "Insignia EN VIVO",
          "Duración del video"
        ]
      }
    ]
  },
  "art-cari-23": {
    "title": "Usar acciones rápidas con pulsación larga en tarjetas de video",
    "summary": "Guarda en Ver más tarde o copia enlaces más rápido manteniendo pulsada cualquier tarjeta de video en Inicio.",
    "steps": [
      {
        "title": "Mantener pulsada cualquier tarjeta de video durante 1 segundo",
        "description": "En Inicio o en feeds de búsqueda, mantén pulsados el título o la miniatura.",
        "keywords": [
          "Pulsación larga",
          "Menú contextual"
        ]
      },
      {
        "title": "Elegir una acción rápida en el menú",
        "description": "Elige Guardar en Ver más tarde, Añadir a la cola, Guardar en lista de reproducción o Compartir.",
        "keywords": [
          "Acciones rápidas",
          "Cola"
        ]
      }
    ]
  },
  "art-cari-24": {
    "title": "Denunciar resultados de búsqueda inapropiados o predicciones de autocompletado",
    "summary": "Ayuda a mantener la búsqueda limpia denunciando predicciones de autocompletado engañosas o que vulneran la política.",
    "steps": [
      {
        "title": "Mantener pulsada la sugerencia de búsqueda problemática",
        "description": "Dentro de las sugerencias de autocompletado, mantén pulsada la fila de predicción inapropiada.",
        "keywords": [
          "Denunciar predicción",
          "Autocompletado"
        ]
      },
      {
        "title": "Seleccionar Denunciar predicción de búsqueda",
        "description": "Elige un motivo de denuncia y envíalo para que nuestro equipo de calidad de búsqueda pueda revisarlo y filtrarlo.",
        "keywords": [
          "Calidad de búsqueda",
          "Filtrar sugerencias"
        ]
      }
    ]
  },
  "art-teknis-1": {
    "title": "Solucionar el almacenamiento en búfer, tartamudeo o reproducción lenta del video",
    "summary": "El tartamudeo o el almacenamiento en búfer suele deberse a un ancho de banda de red fluctuante, caché de app acumulada o una resolución de video que supera la velocidad de tu conexión.",
    "notes": "Si el almacenamiento en búfer persiste en todos los videos, revisa si el modo Ahorro de batería de tu dispositivo está limitando el rendimiento de la GPU.",
    "steps": [
      {
        "title": "Revisar la estabilidad de la señal de red",
        "description": "Asegúrate de que tu señal Wi-Fi o 4G/5G sea estable. Puedes probar abriendo otra página para confirmar la disponibilidad activa de datos.",
        "keywords": [
          "Estabilidad de red",
          "Wi-Fi",
          "Señal 4G/5G"
        ]
      },
      {
        "title": "Bajar temporalmente la resolución del video",
        "description": "Toca el icono de engranaje en el reproductor y baja la resolución de 1080p 60FPS a 720p o 480p para aligerar la carga de datos.",
        "keywords": [
          "Icono de engranaje",
          "Resolución 720p",
          "Resolución 480p"
        ]
      },
      {
        "title": "Recargar la sesión del reproductor",
        "description": "Desliza hacia abajo en la pantalla para actualizar la página, o cierra el reproductor y vuelve a abrir el video.",
        "keywords": [
          "Actualizar la página",
          "Recargar"
        ]
      }
    ]
  },
  "art-teknis-2": {
    "title": "Corregir falta de sonido o audio y video fuera de sincronización",
    "summary": "La reproducción silenciosa o el audio que va unos segundos por detrás de la sincronización labial del personaje se puede resolver con unos pocos pasos rápidos de calibración de audio.",
    "notes": "La secuencia de apertura de Tubo Negro usa audio estéreo de alta definición integrado directamente con el hardware de audio de tu dispositivo.",
    "steps": [
      {
        "title": "Comprobar el nivel de volumen multimedia físico",
        "description": "Pulsa el botón físico de Subir volumen de tu teléfono. Asegúrate de que el control deslizante multimedia esté por encima del 50 % y no silenciado por No molestar.",
        "keywords": [
          "Subir volumen",
          "Control deslizante multimedia",
          "Modo silencioso"
        ]
      },
      {
        "title": "Comprobar la conexión del dispositivo de audio Bluetooth",
        "description": "Si usas auriculares o altavoces inalámbricos, asegúrate de que un códec de baja latencia (AAC/aptX) esté activado para minimizar el retraso de audio por Bluetooth.",
        "keywords": [
          "Auriculares Bluetooth",
          "Baja latencia",
          "Códec AAC"
        ]
      },
      {
        "title": "Resincronizar el reproductor de video",
        "description": "Retrocede 5 segundos tocando dos veces el lado izquierdo de la pantalla para realinear los decodificadores de audio y video.",
        "keywords": [
          "Rebobinar 5 Segundos",
          "Decodificador de audio"
        ]
      }
    ]
  },
  "art-teknis-3": {
    "title": "Cómo borrar la caché de la aplicación y actualizar tu versión de Tubo Negro",
    "summary": "Borrar periódicamente los archivos temporales de caché mantiene a Tubo Negro ligero, ágil y libre de fallos de interfaz.",
    "notes": "Borrar la caché nunca elimina tu cuenta ni tu cola de Ver más tarde.",
    "steps": [
      {
        "title": "Abrir los ajustes de Tubo Negro",
        "description": "Abre Ajustes desde la barra de navegación lateral de la aplicación.",
        "keywords": [
          "Ajustes",
          "Caché de la aplicación"
        ]
      },
      {
        "title": "Seleccionar la opción Borrar caché",
        "description": "Desplázate a Almacenamiento y datos y toca Borrar caché de la aplicación. Los archivos temporales y las miniaturas se eliminan sin borrar tus descargas sin conexión.",
        "keywords": [
          "Borrar caché",
          "Almacenamiento y datos",
          "Archivos temporales"
        ]
      },
      {
        "title": "Comprobar si hay actualizaciones de la versión más reciente",
        "description": "En Acerca de Tubo Negro, toca Buscar actualizaciones para verificar que estás usando las correcciones de errores más recientes y las mejoras de estabilidad a 60FPS.",
        "keywords": [
          "Acerca de Tubo Negro",
          "Buscar actualizaciones",
          "Estabilidad a 60FPS"
        ]
      }
    ]
  },
  "art-teknis-4": {
    "title": "Corregir la pantalla negra del video mientras el audio sigue reproduciéndose",
    "summary": "Una imagen negra con audio que funciona suele deberse a un problema de inicialización del decodificador de video por hardware o a una transición de ventana PiP.",
    "steps": [
      {
        "title": "Cambiar la resolución un paso para restablecer el decodificador",
        "description": "Toca el icono de engranaje > Calidad del video, selecciona una resolución diferente (por ejemplo, de 1080p a 720p) y luego vuelve a cambiarla.",
        "keywords": [
          "Pantalla negra",
          "Restablecer el decodificador"
        ]
      },
      {
        "title": "Actualizar WebView del sistema Android y reiniciar la aplicación",
        "description": "Asegúrate de que WebView del sistema Android esté actualizado, luego desliza Tubo Negro para cerrarlo desde Aplicaciones recientes y vuelve a abrirlo.",
        "keywords": [
          "WebView del sistema",
          "Reiniciar la aplicación"
        ]
      }
    ]
  },
  "art-teknis-5": {
    "title": "Manejar cierres inesperados de la aplicación (forzar cierre)",
    "summary": "Evita cierres repentinos liberando RAM en segundo plano y borrando archivos corruptos de caché de WebView.",
    "steps": [
      {
        "title": "Cerrar aplicaciones pesadas en segundo plano",
        "description": "Deja suficiente RAM libre y al menos 1 GB de almacenamiento interno libre antes de reproducir transmisiones en 4K 60FPS.",
        "keywords": [
          "Forzar cierre",
          "RAM del dispositivo"
        ]
      },
      {
        "title": "Borrar la caché de la aplicación en los ajustes de Android",
        "description": "Ve a Ajustes del dispositivo > Aplicaciones > Tubo Negro > Almacenamiento > Borrar caché (evita Borrar datos si tienes descargas sin conexión).",
        "keywords": [
          "Borrar caché en Android",
          "estabilidad"
        ]
      }
    ]
  },
  "art-teknis-6": {
    "title": "Corregir que la pantalla completa no gire automáticamente un horizontal",
    "summary": "Si al pulsar pantalla completa o inclinar tu teléfono no cambia la orientación, comprueba el bloqueo de rotación del sistema Android.",
    "steps": [
      {
        "title": "Comprobar el interruptor de girar automáticamente en los ajustes rápidos de Android",
        "description": "Desliza hacia abajo tu barra de estado y verifica que Girar automáticamente esté activado.",
        "keywords": [
          "Girar automáticamente",
          "Pantalla completa"
        ]
      },
      {
        "title": "Tocar manualmente el icono de marco de pantalla completa",
        "description": "Toca el icono de pantalla completa de corchetes de esquina en la esquina inferior derecha del reproductor para forzar la orientación horizontal sin depender del giroscopio.",
        "keywords": [
          "Orientación horizontal",
          "Sensor giroscopio"
        ]
      }
    ]
  },
  "art-teknis-7": {
    "title": "Sincronizar los botones físicos de volumen del teléfono con el control deslizante del reproductor de Tubo Negro",
    "summary": "Tubo Negro integra los eventos de AudioManager del hardware para que al pulsar las teclas laterales de volumen de tu teléfono sigan en sincronización con la barra de volumen del reproductor.",
    "steps": [
      {
        "title": "Asegurarse de que las teclas de volumen controlen la transmisión multimedia",
        "description": "Dentro del reproductor de Tubo Negro, las teclas de Subir/Bajar volumen controlan automáticamente la transmisión de audio multimedia de Android.",
        "keywords": [
          "Volumen físico",
          "Transmisión multimedia"
        ]
      },
      {
        "title": "Comprobar No molestar o límites de volumen seguro",
        "description": "Si el volumen deja de aumentar al pasar del 70 %, comprueba si aparece el aviso de límite de volumen seguro para auriculares de Android.",
        "keywords": [
          "Límite de volumen",
          "Sincronización"
        ]
      }
    ]
  },
  "art-teknis-8": {
    "title": "Manejar la animación de introducción de apertura de la aplicación atascada o lenta",
    "summary": "La introducción de lanzamiento KuropeningH/KuropeningV se adapta automáticamente a la orientación de la pantalla con un tiempo de seguridad de 7,5 segundos.",
    "steps": [
      {
        "title": "Esperar la transición automática a Inicio",
        "description": "Si la carga de CPU es alta al iniciar, la aplicación omite automáticamente la introducción después de unos segundos y va a Inicio.",
        "keywords": [
          "Introducción de la aplicación",
          "Transición a Inicio"
        ]
      },
      {
        "title": "Mantener estable la orientación del dispositivo durante los primeros 3 segundos",
        "description": "Evita girar tu dispositivo repetidamente durante la animación de apertura para que el reproductor nativo no recargue el recurso.",
        "keywords": [
          "Orientación inicial",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-teknis-9": {
    "title": "Resolver subidas de video atascadas en un porcentaje determinado",
    "summary": "Reanuda las subidas grandes de video interrumpidas por cambios de red o por el modo de suspensión del dispositivo.",
    "steps": [
      {
        "title": "Mantener temporalmente la pantalla encendida o quitar la restricción de batería mientras subes",
        "description": "Mantén la pantalla activa o exime a Tubo Negro de la limitación de batería en segundo plano cuando subas archivos de más de 1 GB.",
        "keywords": [
          "Subida atascada",
          "batería"
        ]
      },
      {
        "title": "Reanudar desde los borradores de Estudio del creador",
        "description": "Vuelve a seleccionar el mismo archivo de video en Estudio; las subidas se reanudan automáticamente desde el último fragmento completado cuando es compatible.",
        "keywords": [
          "Reanudar subida",
          "Borradores de Estudio"
        ]
      }
    ]
  },
  "art-teknis-10": {
    "title": "Corregir miniaturas y avatares de canal que no cargan en Inicio",
    "summary": "Corrige los cuadros grises de marcador de posición o los iconos de imagen rota comprobando los filtros DNS y actualizando la caché de imágenes.",
    "steps": [
      {
        "title": "Comprobar si el DNS privado o los bloqueadores de anuncios bloquean los recursos",
        "description": "Las reglas DNS agresivas pueden bloquear CDN de imágenes externas. Intenta desactivar temporalmente el DNS privado personalizado.",
        "keywords": [
          "Miniaturas faltantes",
          "DNS privado"
        ]
      },
      {
        "title": "Deslizar hacia abajo la pantalla de Inicio para recargar",
        "description": "Desliza para actualizar o borra la caché de imágenes en Ajustes > Almacenamiento y datos.",
        "keywords": [
          "Deslizar para actualizar",
          "Caché de imágenes"
        ]
      }
    ]
  },
  "art-teknis-11": {
    "title": "Reducir el consumo de batería mientras ves anime a 60FPS",
    "summary": "La decodificación a 60FPS y 4K exige un mayor rendimiento de la GPU; sigue estos consejos para conservar la batería durante sesiones largas de visualización.",
    "steps": [
      {
        "title": "Usar 720p o 1080p estándar por debajo del 25 % de batería",
        "description": "Bajar de 4K un 1080p o 720p reduce sustancialmente el uso de energía de decodificación de video por hardware.",
        "keywords": [
          "Ahorrar batería",
          "60FPS"
        ]
      },
      {
        "title": "Usar tema oscuro OLED y brillo moderado",
        "description": "El tema oscuro #00040C apaga los píxeles negros OLED y mantiene tu teléfono funcionando más fresco.",
        "keywords": [
          "Pantalla OLED",
          "Temperatura del dispositivo"
        ]
      }
    ]
  },
  "art-teknis-12": {
    "title": "Evitar el sobrecalentamiento del teléfono durante transmisiones en vivo o reproducción en 4K",
    "summary": "Evita la limitación térmica y las caídas de fotogramas causadas por la acumulación de calor del dispositivo durante sesiones de visualización prolongadas.",
    "steps": [
      {
        "title": "Quitar fundas gruesas y evitar la carga rápida mientras ves",
        "description": "La carga rápida a la vez que la transmisión a 60FPS aumenta drásticamente el calor de la batería.",
        "keywords": [
          "Sobrecalentamiento",
          "Limitación térmica"
        ]
      },
      {
        "title": "Desactivar el Modo ambiente y bajar un 720p60",
        "description": "Dale a tu teléfono un descanso de 5 minutos o reduce la carga de GPU desactivando los sombreadores visuales extra.",
        "keywords": [
          "Reducir la carga de GPU",
          "720p60"
        ]
      }
    ]
  },
  "art-teknis-13": {
    "title": "Corregir el retraso de audio Bluetooth en auriculares TWS y cascos",
    "summary": "Si el audio va una fracción de segundo por detrás del video en auriculares inalámbricos, activa el modo de baja latencia en tu equipo de audio.",
    "steps": [
      {
        "title": "Activar el modo de juego o de baja latencia en la aplicación de tus auriculares",
        "description": "La mayoría de los auriculares TWS modernos incluyen un modo de juego que reduce la latencia de Bluetooth de ~250 ms a menos de 60 ms.",
        "keywords": [
          "Bluetooth TWS",
          "Modo de juego"
        ]
      },
      {
        "title": "Cambiar el códec de audio en los ajustes de Android si es necesario",
        "description": "Usa códecs AAC o aptX Adaptive donde sean compatibles y reduce la interferencia inalámbrica de 2.4 GHz.",
        "keywords": [
          "Códec AAC",
          "aptX"
        ]
      }
    ]
  },
  "art-teknis-14": {
    "title": "Ajustar el ajuste de pantalla para muescas, agujeros de cámara y pantallas de borde un borde",
    "summary": "Tubo Negro admite por completo los márgenes de borde a borde de Android para que las barras de estado y los gestos de navegación nunca oculten los controles interactivos.",
    "steps": [
      {
        "title": "Usar ajuste nativo 16:9 si un recorte de cámara cubre los subtítulos",
        "description": "Pellizca hacia adentro durante la reproducción en pantalla completa para devolver el video dentro de márgenes seguros, lejos del recorte de la cámara frontal.",
        "keywords": [
          "Recorte de cámara",
          "Borde a borde"
        ]
      },
      {
        "title": "Comprobar el ajuste de recorte de la aplicación en pantalla completa de Android",
        "description": "En Ajustes de Android > Pantalla > Recorte de cámara / Aplicaciones en pantalla completa, asegúrate de que Tubo Negro esté configurado en Automático.",
        "keywords": [
          "Agujero de cámara",
          "Barra de estado"
        ]
      }
    ]
  },
  "art-teknis-15": {
    "title": "Usar Tubo Negro en modo de pantalla dividida y multiventana",
    "summary": "Ve anime en la mitad superior de tu pantalla mientras tomas notas o respondes mensajes en la mitad inferior en Android.",
    "steps": [
      {
        "title": "Abrir Aplicaciones recientes y tocar el icono de la aplicación Tubo Negro",
        "description": "Toca el icono de Tubo Negro encima de su tarjeta de vista previa en el selector de Aplicaciones recientes de Android.",
        "keywords": [
          "Pantalla dividida",
          "Multi-Window"
        ]
      },
      {
        "title": "Elegir pantalla dividida y elegir una segunda aplicación",
        "description": "La interfaz de Tubo Negro se adapta automáticamente a las dimensiones estrechas del contenedor.",
        "keywords": [
          "Diseño adaptable",
          "Multitasking"
        ]
      }
    ]
  },
  "art-teknis-16": {
    "title": "Corrigiendo Virtual Teclado Covering Comentario o Danmaku Input Fields",
    "summary": "Si el teclado en pantalla oculta el cuadro de entrada del comentario mientras escribes, ajusta el enfoque de desplazamiento o cambia la orientación temporalmente.",
    "steps": [
      {
        "title": "Desplazar el panel de comentarios ligeramente hacia arriba antes de escribir",
        "description": "Toca el comentario cuadro así el viewport scrolls el entrada limpiamente encima el suave teclado.",
        "keywords": [
          "Teclado suave",
          "Cuadro de comentario"
        ]
      },
      {
        "title": "Usar modo vertical para comentarios largos",
        "description": "Mantén el teléfono en vertical cuando redactes respuestas más largas para tener el máximo espacio de lectura encima del teclado.",
        "keywords": [
          "Modo vertical",
          "Typing"
        ]
      }
    ]
  },
  "art-teknis-17": {
    "title": "Solucionar mensajes de error del reproductor o advertencias de formato no admitido",
    "summary": "Resuelve errores de reproducción causados por tokens de transmisión multimedia caducados o caídas repentinas de conexión.",
    "steps": [
      {
        "title": "Tocar Reintentar en la superposición de error del reproductor",
        "description": "Toca Recargar en el centro del reproductor para solicitar una URL de transmisión nueva y válida.",
        "keywords": [
          "Reproductor Error",
          "Recargar"
        ]
      },
      {
        "title": "Comprobar la fecha y hora del sistema Android",
        "description": "Un reloj de dispositivo fuera de sincronización puede hacer que las comprobaciones de certificado de transmisión HTTPS fallen.",
        "keywords": [
          "Hora automática",
          "Certificado HTTPS"
        ]
      }
    ]
  },
  "art-teknis-18": {
    "title": "Corregir notificaciones push retrasadas para subidas nuevas",
    "summary": "Asegúrate de que la optimización de batería de Android no esté poniendo un dormir el oyente de notificaciones en segundo plano de Tubo Negro.",
    "steps": [
      {
        "title": "Establecer el uso de batería de Tubo Negro en Sin restricciones",
        "description": "Abre Ajustes del dispositivo > Aplicaciones > Tubo Negro > Batería y selecciona Sin restricciones.",
        "keywords": [
          "Notificaciones retrasadas",
          "Batería sin restricciones"
        ]
      },
      {
        "title": "Permitir el uso de datos en segundo plano",
        "description": "Verifica que el Ahorro de datos del sistema no esté bloqueando los datos de red en segundo plano para Tubo Negro.",
        "keywords": [
          "Datos en segundo plano",
          "Notificación push"
        ]
      }
    ]
  },
  "art-teknis-19": {
    "title": "Comprobar la compatibilidad de VPN, proxy y DNS privado mientras transmites",
    "summary": "Los túneles VPN lejanos pueden limitar el rendimiento de la transmisión a 60FPS o activar desafíos de seguridad adicionales.",
    "steps": [
      {
        "title": "Pausar la VPN temporalmente durante un almacenamiento en búfer intenso",
        "description": "Conéctate directamente a través de tu ISP local para alcanzar el servidor de borde de CDN de baja latencia más cercano.",
        "keywords": [
          "VPN",
          "CDN más cercana"
        ]
      },
      {
        "title": "Usar túnel dividido si la VPN es obligatoria",
        "description": "Excluye a Tubo Negro en la lista de túnel dividido de tu aplicación de VPN para que los videos se transmitan a toda velocidad.",
        "keywords": [
          "Túnel dividido",
          "Velocidad completa"
        ]
      }
    ]
  },
  "art-teknis-20": {
    "title": "Corregir fallos visuales o tirones de la interfaz en GPU antiguas",
    "summary": "Optimiza la fluidez del desplazamiento y de las animaciones en hardware Android económico o antiguo.",
    "steps": [
      {
        "title": "Desactivar animaciones de la mascota y reducir movimiento",
        "description": "Abre Ajustes > Apariencia y aplicación y desactiva las animaciones de la mascota Tako o Reducir movimiento para aliviar la representación de la interfaz.",
        "keywords": [
          "Fallo visual",
          "GPU antigua"
        ]
      },
      {
        "title": "Actualizar WebView del sistema Android desde Play Store",
        "description": "Al actualizar WebView se instalan las correcciones más recientes de aceleración por hardware de Chromium.",
        "keywords": [
          "Actualizar WebView",
          "Aceleración por hardware"
        ]
      }
    ]
  },
  "art-teknis-21": {
    "title": "Recuperar la aplicación si aparece una pantalla en blanco en la navegación",
    "summary": "Usa el botón Recargar integrado o la recuperación del Límite de errores cuando un módulo de página no se carga.",
    "steps": [
      {
        "title": "Tocar Recargar en la superposición de recuperación",
        "description": "Cada vista está protegida por un ErrorBoundary que ofrece las acciones de recuperación Reintentar y Volver a Inicio.",
        "keywords": [
          "Pantalla en blanco",
          "Límite de errores"
        ]
      },
      {
        "title": "Cerrar la aplicación desde Aplicaciones recientes y volver a abrirla",
        "description": "Al cerrar y volver a abrir se genera un proceso de renderizador de WebView nuevo.",
        "keywords": [
          "Renderizador nuevo",
          "Aplicaciones recientes"
        ]
      }
    ]
  },
  "art-teknis-22": {
    "title": "Requisitos mínimos del sistema operativo Android y especificaciones del dispositivo",
    "summary": "Comprueba que tu teléfono o tableta cumpla los requisitos básicos para una reproducción fluida a 60FPS, Búsqueda por voz y KuroShorts.",
    "steps": [
      {
        "title": "Verificar la versión mínima de Android (Android 7.0 / API 24)",
        "description": "Tubo Negro admite Android 7.0 Nougat y versiones posteriores, con el máximo rendimiento en Android 10 a Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Asegurarse de tener suficiente RAM y almacenamiento libre",
        "description": "Se recomiendan al menos 3 GB de RAM y 500 MB de almacenamiento libre para el almacenamiento en caché y descargas sin conexión.",
        "keywords": [
          "3 GB RAM",
          "Especificaciones mínimas"
        ]
      }
    ]
  },
  "art-teknis-23": {
    "title": "Solucionar problemas con las subidas de archivos adjuntos de capturas en el Centro de ayuda",
    "summary": "Si una captura no se adjunta en el formulario Contáctanos, verifica el formato de imagen y el límite de tamaño de archivo de 5 MB.",
    "steps": [
      {
        "title": "Usar formatos de imagen PNG, JPG o WebP",
        "description": "Evita seleccionar archivos RAW de cámara o PDF en el selector de capturas del Centro de ayuda.",
        "keywords": [
          "Archivo adjunto de captura",
          "Límite de 5 MB"
        ]
      },
      {
        "title": "Cambiar el tamaño o recortar imágenes de más de 5 MB",
        "description": "Las capturas de pantalla de teléfono estándar suelen ser de 300 KB–2 MB; recorta al área relevante si son demasiado grandes.",
        "keywords": [
          "Comprimir imagen",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-teknis-24": {
    "title": "Usar el botón Atrás de Android para descartar modales y paneles",
    "summary": "Al pulsar el botón Atrás de Android o el gesto de borde se sale limpiamente del modo de pantalla completa, se cierran los paneles abiertos o se vuelve a Inicio.",
    "steps": [
      {
        "title": "Pulsa Atrás una vez para salir del video en pantalla completa",
        "description": "Mientras ves en pantalla completa horizontal, un gesto de atrás sale sin problemas a la página de visualización estándar.",
        "keywords": [
          "Botón Atrás",
          "Navegación por gestos"
        ]
      },
      {
        "title": "Pulsa Atrás para volver a la página anterior",
        "description": "El historial de navegación del HashRouter dentro de la aplicación se integra sin problemas con el manejo del botón Atrás del sistema Android.",
        "keywords": [
          "Enrutador hash",
          "Navegación hacia atrás"
        ]
      }
    ]
  },
  "art-teknis-25": {
    "title": "Incluir información diagnóstica completa al contactar con soporte",
    "summary": "Ayuda a los ingenieros de KuroTeam a resolver errores más rápido incluyendo la versión de tu aplicación, el modelo de tu dispositivo y los pasos para reproducirlo.",
    "steps": [
      {
        "title": "Comprobar la versión de la aplicación en Ajustes > Acerca de",
        "description": "Anota el número de compilación de Tubo Negro (por ejemplo, v1.1.8+Stable.202611292200) y el modelo de tu teléfono Android.",
        "keywords": [
          "Información diagnóstica",
          "Versión de la aplicación"
        ]
      },
      {
        "title": "Enviar detalles en el formulario Contáctanos",
        "description": "Describe los pasos que llevaron al error, el texto exacto del error mostrado y adjunta una captura de pantalla si está disponible.",
        "keywords": [
          "Contáctanos",
          "Informe de error"
        ]
      }
    ]
  },
  "art-teknis-26": {
    "title": "Recuperar la base de datos de almacenamiento local dañada (IndexedDB)",
    "summary": "Si el historial de visualización local o los datos de sesión de invitado no se guardan debido a corrupción del almacenamiento, vuelve a inicializar la base de datos local de forma segura.",
    "steps": [
      {
        "title": "Sincronizar o anotar primero los elementos importantes",
        "description": "Si has iniciado sesión en una cuenta, tus datos sincronizados se conservan de forma segura.",
        "keywords": [
          "IndexedDB dañada",
          "Restablecimiento local"
        ]
      },
      {
        "title": "Ejecutar la limpieza de caché y sesión local en Ajustes",
        "description": "Ve a Ajustes > Almacenamiento y datos, elige Restablecer caché local y vuelve a abrir la aplicación.",
        "keywords": [
          "Restablecer base de datos",
          "Volver a abrir"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Cómo empezar y navegar por la página de Inicio de Tubo Negro",
    "summary": "Una guía rápida para usar la barra de navegación, la búsqueda instantánea y las pestañas de Shorts, Suscripciones y Biblioteca.",
    "steps": [
      {
        "title": "Seleccionar una zona de contenido en Inicio",
        "description": "Usa pestañas de categoría como Anime, Donghua, Música o Juegos en la parte superior de Inicio para filtrar el feed en tiempo real.",
        "keywords": [
          "inicio",
          "navegación",
          "Primeros pasos",
          "Zonas"
        ]
      },
      {
        "title": "Usar el atajo de teclado «?»",
        "description": "Pulsa la tecla de signo de interrogación (?) en cualquier momento para ver todos los atajos del reproductor y de navegación.",
        "keywords": [
          "Atajo",
          "Teclado",
          "Atajos de teclado"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Instalar Tubo Negro como aplicación de pantalla de inicio (PWA)",
    "summary": "Instala Tubo Negro en la pantalla de inicio de tu Android o escritorio para una experiencia en pantalla completa y acceso a descargas sin conexión.",
    "steps": [
      {
        "title": "Ve a Ajustes -> Ayuda y política -> Acerca de Tubo Negro",
        "description": "Toca el botón Instalar aplicación Tubo Negro o usa el icono Instalar en la barra de direcciones de tu navegador.",
        "keywords": [
          "PWA",
          "Instalar",
          "Aplicación",
          "Sin conexión"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Gestionar suscripciones a canales y filtros del feed de más recientes",
    "summary": "Organiza tus canales favoritos, ordena las subidas más recientes e importa o exporta listas de suscripción OPML.",
    "steps": [
      {
        "title": "Abrir el menú Suscripciones",
        "description": "Toca el icono Suscripciones en la navegación para ver exclusivamente los lanzamientos más recientes de los canales que sigues.",
        "keywords": [
          "Suscripciones",
          "suscribirse",
          "feed"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Ve a Ajustes -> Avanzado -> Almacenamiento y datos para exportar o importar listas de suscripción OPML.",
        "keywords": [
          "OPML",
          "Exportar",
          "Importar",
          "RSS"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "Suscribirse a feeds públicos RSS 2.0 y Atom 1.0 de canales",
    "summary": "Cada canal de creador proporciona un enlace oficial de feed RSS/Atom que excluye automáticamente videos privados y de Bóveda.",
    "steps": [
      {
        "title": "Copiar el enlace RSS desde el perfil del canal",
        "description": "Abre la página de un canal de creador y selecciona la opción Feed RSS / Atom para copiarla en un lector de feeds externo.",
        "keywords": [
          "RSS",
          "Atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Leyendo Ver Tiempo Estadísticas Gráficos (Diario, Semanal, Mensual)",
    "summary": "Controla los minutos totales vistos, promedios diarios y desgloses por categoría mediante Ajustes -> Gestión del tiempo.",
    "steps": [
      {
        "title": "Elegir el rango de día, semana o mes",
        "description": "Ve a Ajustes -> 2) Gestión del tiempo y toca Día, Semana o Mes en la tarjeta de gráfico de estadísticas.",
        "keywords": [
          "Tiempo de visualización",
          "Estadísticas",
          "Gráfico",
          "Bienestar"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Activar recordatorios de hora de dormir, alertas de pausa y límites diarios de Shorts",
    "summary": "Establece un horario de recordatorio de hora de dormir (HH:MM), recordatorios periódicos de pausa y un límite diario del feed de Shorts con desbloqueo con PIN.",
    "steps": [
      {
        "title": "Configurar las horas de hora de dormir y el intervalo de pausa",
        "description": "Activa el Recordatorio de hora de dormir y elige horas de inicio/fin. Si se alcanza el límite de Shorts, desbloquéalo con tu PIN de Control parental cuando esté activado.",
        "keywords": [
          "Hora de dormir",
          "Pausa",
          "Límite de Shorts",
          "PIN"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Diferencias entre el interruptor maestro del dispositivo, No molestar (No) y Seguridad de la cuenta",
    "summary": "El interruptor maestro gestiona el permiso de notificación del sistema operativo del dispositivo, mientras que las alertas de seguridad de la cuenta siguen activas incluso cuando No molestar está activado.",
    "steps": [
      {
        "title": "Abrir Ajustes -> 3) Notificaciones",
        "description": "Toca la fila superior para gestionar los permisos del sistema operativo. Usa No molestar para silenciar las notificaciones normales sin bloquear las alertas críticas de seguridad de la cuenta.",
        "keywords": [
          "notificaciones",
          "dnd",
          "seguridad",
          "permisos"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configurar resúmenes programados y horas de silencio",
    "summary": "Agrupa alertas diarias o semanales de canal en un único resumen inteligente y activa Horas de silencio automáticas.",
    "steps": [
      {
        "title": "Activar el resumen programado y las reglas de canal",
        "description": "Ve a Ajustes -> Notificaciones -> Resumen programado o configura las Horas de silencio en Ajustes avanzados -> Notificaciones.",
        "keywords": [
          "Resumen",
          "Resumen",
          "Horas de silencio"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlar quién puede comentar, responder y enviar mensajes directos",
    "summary": "Restringe las interacciones a Todos o Solo a usuarios seguidos de forma independiente mediante los Ajustes de mensajes.",
    "steps": [
      {
        "title": "Abrir el submenú de controles antiacoso",
        "description": "Ve a Ajustes -> 4) Ajustes de mensajes -> Alertas antiacoso y configura cada grupo de interacción de forma independiente.",
        "keywords": [
          "Antiacoso",
          "comentarios",
          "dm",
          "bloquear"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Gestionar palabras clave bloqueadas y listas de bloqueo de cuentas",
    "summary": "Filtra automáticamente las frases de spam, añade palabras bloqueadas personalizadas o busca y desbloquea cuentas desde tu lista de bloqueo.",
    "steps": [
      {
        "title": "Gestionar palabras clave y lista de bloqueo",
        "description": "En Ajustes de mensajes, abre Gestionar palabras clave predeterminadas de la lista de bloqueo para editar filtros o Gestión de lista de bloqueo para desbloquear cuentas.",
        "keywords": [
          "Palabras clave",
          "Spam",
          "Lista de bloqueo"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Activar el reproductor de accesibilidad, el alto contraste AAA y el modo AMOLED",
    "summary": "Personaliza temas de Alto contraste, escalado de fuente de hasta el 150 %, objetivos táctiles de 56px y movimiento reducido.",
    "steps": [
      {
        "title": "Activar Accesibilidad Reproductor & Tema Estudio",
        "description": "Ve un Ajustes -> 11) Accesibilidad o Ajustes avanzados -> Pantalla y tema para personalizar contraste, escala de fuente y modo de movimiento.",
        "keywords": [
          "Accesibilidad",
          "Alto contraste",
          "AMOLED",
          "SDH"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Usar audiodescripción (AD), subtítulos SDH y superposiciones de lengua de signos",
    "summary": "El reproductor admite la atenuación del audio de fondo cuando la AD está activa, el escalado de subtítulos y una ventana superpuesta de lengua de signos.",
    "steps": [
      {
        "title": "Configurar las preferencias de pistas de accesibilidad",
        "description": "Ve a Ajustes -> Avanzado -> Subtítulos y pistas de accesibilidad para priorizar SDH, audiodescripción y el tamaño de fuente de los subtítulos.",
        "keywords": [
          "Audiodescripción",
          "SDH",
          "Lengua de signos",
          "subtítulos"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturar fotogramas de video, bucles de video y marcas de agua de imagen",
    "summary": "Captura fotogramas PNG/WebP o bucles de video de hasta 5 segundos con marcas de agua opcionales y soporte de compartir rápido.",
    "steps": [
      {
        "title": "Configurar marcas de agua y compartir rápido",
        "description": "En Ajustes -> 5) Otros ajustes, elige la posición de tu Marca de agua de imagen (Desactivado, Centro, Inferior derecha) antes de capturar fotogramas en el reproductor.",
        "keywords": [
          "Marca de agua",
          "Captura",
          "Captura",
          "clip"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Añadir notas con marca de tiempo, tarjetas Rayos X y cápsulas del tiempo",
    "summary": "Marca momentos clave de video con notas personales, explora curiosidades de personajes mediante Rayos o programa una Cápsula del tiempo.",
    "steps": [
      {
        "title": "Abrir la pestaña Notas o Rayos X en la página Ver",
        "description": "Mientras ves un video, usa el panel Rayos X y Notas para guardar marcas de tiempo o consultar curiosidades del episodio.",
        "keywords": [
          "Rayos X",
          "Notas",
          "Marca de tiempo",
          "Cápsula"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Aprender japonés y términos de anime con el modo Estudio",
    "summary": "Muestra subtítulos bilingües duales, repite segmentos con bucle A-B y guarda vocabulario nuevo en tu mazo de estudio.",
    "steps": [
      {
        "title": "Abrir la página del modo Estudio (/estudio)",
        "description": "Elige un video subtitulado y activa la visualización dual de subtítulos y el bucle de oraciones.",
        "keywords": [
          "Estudio",
          "Aprendizaje",
          "Subtítulos duales",
          "Vocabulario"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Seguir los calendarios de lanzamiento de series y unirse a comunidades Círculo",
    "summary": "Consulta el calendario semanal de lanzamiento de episodios y debate las teorías del episodio más reciente con los Círculos de fans.",
    "steps": [
      {
        "title": "Abrir las páginas de calendario de lanzamientos y Círculos",
        "description": "Usa el menú Calendario de lanzamientos para activar recordatorios de actualizaciones de anime/series y la página Círculos para salas de discusión.",
        "keywords": [
          "Calendario",
          "Serie",
          "Círculo",
          "comunidad"
        ]
      }
    ]
  }
};

export const enCatalogs = {
  "costumeThemeLabels": {
    "all": "Todos los temas",
    "classic": "Clásico e icónico",
    "sports": "Arena deportiva",
    "professions": "Profesiones",
    "fantasy": "Fantasía y RPG",
    "scifi": "Ciencia ficción y ciber",
    "matsuri": "Matsuri de Japón",
    "music": "Música e ídolo",
    "culinary": "Cocina y café",
    "cozy": "Acogedor y animal",
    "adventure": "Aventura y estacional"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Gorra marinera del puerto",
      "description": "Gorra marinera nítida en azul marino y blanco con una alegre expresión de brisa marina y pañuelo."
    },
    "sakura_bow": {
      "name": "Cinta del festival Sakura",
      "description": "Cinta festiva rosa con la mirada sonrojada de un ídolo y una sonrisa floral."
    },
    "cyber_visor": {
      "name": "Visor ciber neón",
      "description": "Visor de RA futurista en cian con mirada de píxeles ópticos y sonrisa ciber."
    },
    "oni_mask": {
      "name": "Máscara kitsune Matsuri",
      "description": "Máscara de festival de temporada limitada con sonrisa traviesa y accesorio de farol."
    },
    "crown_aurora": {
      "name": "Corona aurora soberana",
      "description": "Corona de cristal dorado elaborada para los soberanos del océano con ojos serenos y regios."
    },
    "kuro_director": {
      "name": "Director de Estudio Negro",
      "description": "Boina de estudio, accesorio de claqueta y enfoque nítido de director creativo."
    },
    "classic_gent": {
      "name": "Tako caballero elegante",
      "description": "Monóculo dorado brillante, sonrisa elegante con bigote y pajarita."
    },
    "star_guardian": {
      "name": "Kuro guardián de luz estelar",
      "description": "Boina celestial con gafas de estrella brillantes y varita mágica."
    },
    "hero_red_scarf": {
      "name": "Delantero de la bufanda de la justicia",
      "description": "Bufanda carmesí audaz ondeando con ojos ardientes de justicia."
    },
    "football_striker": {
      "name": "Delantero as futbolista",
      "description": "Mirada feroz de delantero, cinta para el sudor, cuello de camiseta y balón de fútbol listo para el saque inicial."
    },
    "football_keeper": {
      "name": "Portero de guante dorado",
      "description": "Mirada entrecerrada de portero concentrado, gorra de portero y parada de balón con los brazos extendidos."
    },
    "football_referee": {
      "name": "Silbato de árbitro de partido",
      "description": "Ojos estrictos de árbitro con el silbato sonado y tarjeta amarilla o roja lista."
    },
    "basketball_mvp": {
      "name": "MVP de mate",
      "description": "Sonrisa emocionada de canasta decisiva con diadema de cancha y baloncesto girando."
    },
    "tennis_ace": {
      "name": "As del tenis de Grand Slam",
      "description": "Guiño fresco bajo una visera nítida mientras golpea con una raqueta de tenis."
    },
    "badminton_smash": {
      "name": "Profesional del remate de volante",
      "description": "Enfoque de bádminton rapidísimo con gota de sudor y raqueta de volante de plumas."
    },
    "baseball_batter": {
      "name": "Bateador de jonrón",
      "description": "Guiño pícaro de bateador con gorra de bateo y bate de madera de jonrón."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Ojos feroces de guerrero del ring, tesón de tirita, casco acolchado y guante de boxeo rojo."
    },
    "karate_blackbelt": {
      "name": "Maestro de cinturón negro del dojo",
      "description": "Enfoque tranquilo de artes marciales, hachimaki blanco y rojo y medalla de oro de campeonato."
    },
    "swimmer_splash": {
      "name": "Océano Butterfly Swimmer",
      "description": "Ojos alegres salpicados detrás de gafas de natación tintadas y gorro de natación."
    },
    "cyclist_aero": {
      "name": "Ciclista de sprint del Tour",
      "description": "Casco de ciclismo aerodinámico, visera deportiva elegante y sonrisa enérgica."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Casco de carreras profesional con visera tintada y bandera de cuadros de la victoria."
    },
    "surfer_wave": {
      "name": "Surfista de ola de marea",
      "description": "Gafas relajadas, collar lei tropical y tabla de surf brillante."
    },
    "skater_street": {
      "name": "Street Kickflip Skater",
      "description": "Gorra de skate al revés, sonrisa con dientes, sudadera y monopatín callejero."
    },
    "archery_ranger": {
      "name": "Arquero de arco de precisión",
      "description": "Puntería nítida con un solo ojo, con collar de carcaj y arco de madera."
    },
    "gym_lifter": {
      "name": "Levantador de tentáculo de hierro",
      "description": "Cara decidida y sudorosa levantando una mancuerna de acero pesada."
    },
    "fencer_duelist": {
      "name": "Duelista de esgrima real",
      "description": "Mirada aristocrática y concentrada con florete de esgrima nítido y postura de victoria."
    },
    "master_chef": {
      "name": "Chef maestro de cinco estrellas",
      "description": "Feliz sonrisa rosada bajo un alto gorro de chef blanco mientras bate sopa."
    },
    "detective_noir": {
      "name": "Detective de pistas de misterio",
      "description": "Ceja inquisitiva, mirada con monóculo, sombrero deerstalker y lupa."
    },
    "astronaut_cosmos": {
      "name": "Astronauta del espacio profundo",
      "description": "Ojos estrellados y abiertos dentro de un casco espacial brillante sosteniendo una baliza láser."
    },
    "doctor_care": {
      "name": "Dr. Tako, héroe médico",
      "description": "Sonrisa amable y tranquilizadora con reflector de espejo de cabeza, estetoscopio y botiquín."
    },
    "firefighter_rescue": {
      "name": "Bombero de rescate Blaze",
      "description": "Mirada intrépida de bombero bajo un casco amarillo de rescate con manguera de agua."
    },
    "police_patrol": {
      "name": "Oficial de patrulla del puerto",
      "description": "Ojos de patrulla penetrantes detrás de aviadores frescos, gorra con visera y silbato."
    },
    "pilot_sky": {
      "name": "Capitán aviador del cielo",
      "description": "Gafas de aviador elegantes en gorra de vuelo con insignia de alas doradas y brújula."
    },
    "scholar_grad": {
      "name": "Graduado de honor superior",
      "description": "Gafas redondas estudiosas, birrete, corbata carmesí y libros apilados."
    },
    "painter_atelier": {
      "name": "Pintor de lienzo del taller",
      "description": "Ojos artísticos soñadores, boina de terciopelo y pincel colorido."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Sonrisa manchada de aceite con gafas de soldar, casco de seguridad y llave."
    },
    "photo_journalist": {
      "name": "Reportero de cámara primicia",
      "description": "Sonrisa alerta de flash de cámara con gorra de prensa y cámara réflex lista."
    },
    "plumber_tako": {
      "name": "Artesano reparador de tuberías",
      "description": "Sonrisa alegre y tonta con bigote grueso y accesorio de desatascador de confianza."
    },
    "arcane_wizard": {
      "name": "Mago de estrella arcana",
      "description": "Ojos místicos brillantes bajo un sombrero puntiagudo estrellado sosteniendo una varita arcana."
    },
    "paladin_knight": {
      "name": "Plateado Cresta Paladin",
      "description": "Ojos nobles y decididos detrás de la cresta de yelmo de acero con espada y escudo."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring colmillo sonrisa debajo curved horned casco y de battle escudo."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Ojos puros y dichosos bajo un halo dorado flotante con resplandor curativo."
    },
    "imp_rascal": {
      "name": "Diablillo pícaro carmesí",
      "description": "Sonrisa afilada y juguetona con lindos cuernos carmesíes y frasco de poción brillante."
    },
    "potion_witch": {
      "name": "Bruja de brebaje de medianoche",
      "description": "Guiño astuto como de gato bajo un sombrero de bruja ancho preparando elixires burbujeantes."
    },
    "alchemist_sage": {
      "name": "Alquimista del gran tomo",
      "description": "Gafas curiosas que examinan un antiguo libro de hechizos abierto de runas brillantes."
    },
    "elven_oracle": {
      "name": "Oráculo élfico de luz",
      "description": "Ojos cósmicos serenos enmarcados por una diadema dorada y un orbe de cristal flotante."
    },
    "royal_jester": {
      "name": "Ojos tontos en espiral y mareados, lengua juguetona fuera y sombrero de bufón de dos campanas.",
      "description": "Tonto spiral-dizzy ojos, juguetón tongue blep, y dobles-bell jester sombrero!"
    },
    "dragon_tamer": {
      "name": "Domador de dragón de brasa",
      "description": "Ojos ardientes con pupila de dragón, bufanda ardiente y orbe de llama de cristal."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Ojos que brillan con corazones bajo un cuerno de unicornio nacarado y bufanda floral."
    },
    "pirate_corsair": {
      "name": "Capitán de los siete mares",
      "description": "Sonrisa atrevida de pirata con sombrero tricornio, ribete dorado y moneda de tesoro brillante."
    },
    "esports_pro": {
      "name": "Campeón de arena de esports",
      "description": "Ojos de gamer hiperconcentrados con auriculares RGB de neón y mando profesional inalámbrico."
    },
    "mecha_pilot": {
      "name": "Piloto de mecha de marco Gundam",
      "description": "Mirada de combate en gravedad cero con cresta de mecha de aleta en V y cuello táctico."
    },
    "vr_metaverse": {
      "name": "Buzo del metaverso de RV",
      "description": "Auriculares de RV futuristas y elegantes que brillan en rosa neón con la boca abierta de asombro."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Óptica de píxeles digitales, dos antenas cibernéticas y tableta holográfica flotante."
    },
    "pixel_arcade": {
      "name": "Niño arcade retro de 8 bits",
      "description": "Gafas de píxel pícaras, gorra y mando de consola retro listo para la puntuación alta."
    },
    "cyber_hacker": {
      "name": "Netrunner de cuadrícula neón",
      "description": "Óptica de visión nocturna misteriosa que rompe cortafuegos en una consola holográfica."
    },
    "galactic_ranger": {
      "name": "Ranger láser de flota estelar",
      "description": "¡Sonrisa cósmica atrevida, halo holográfico flotante y bláster de plasma!"
    },
    "alien_ufo": {
      "name": "Visitante OVNI cósmico",
      "description": "Ojos gigantes y brillantes de curiosidad alienígena, antenas brillantes y orbe espacial."
    },
    "steampunk_inventor": {
      "name": "Inventor de engranaje de latón",
      "description": "Inventor excéntrico con monóculo y gafas sosteniendo una llave de latón brillante."
    },
    "cyber_idol_v2": {
      "name": "Estrella holograma Vocaloid",
      "description": "Auriculares ciber neón dobles y brillantes con mirada de ídolo de estrella brillante."
    },
    "time_traveler": {
      "name": "Viajero de portal crono",
      "description": "Mirada en espiral sorprendida viendo cómo el tiempo se dobla a través de una brújula de bolsillo dorada."
    },
    "shogun_kabuto": {
      "name": "Shogun de kabuto carmesí",
      "description": "Mirada de samurái imponente bajo un kabuto de media luna dorada y katana."
    },
    "shinobi_shadow": {
      "name": "Ninja de sombra de medianoche",
      "description": "Ojos afilados de shinobi bajo un protector de diadema de metal y shuriken girando."
    },
    "kitsune_shrine": {
      "name": "Zorro del santuario Inari",
      "description": "Ojos astutos y juguetones con pupila de zorro, orejas de zorro blancas y rojas y omikuji de la suerte."
    },
    "ronin_wandering": {
      "name": "Ronin errante de paja",
      "description": "Mirada estoica y fresca con los párpados entrecerrados, sombreada por un sombrero kasa de bambú ancho."
    },
    "taiko_drummer": {
      "name": "Ritmo taiko Matsuri",
      "description": "Entusiasmo de festival desbordante con diadema matsuri retorcida y baquetas dobles."
    },
    "maiko_sakura": {
      "name": "Bailarina kanzashi de Kioto",
      "description": "Cuello de kimono elegante, horquillas kanzashi florales y abanico plegable pintado."
    },
    "onsen_relax": {
      "name": "Toalla de onsen de aguas termales",
      "description": "Sonrisa dichosa y adormilada por el vapor, con toalla blanca doblada en la cabeza y matcha."
    },
    "ramen_yatai": {
      "name": "Maestro de ramen yatai",
      "description": "Mirada estrellada que abre el apetito con una adorable cresta de cuenco de ramen y palillos."
    },
    "daruma_luck": {
      "name": "Daruma de la suerte dorado",
      "description": "Cejas feroces de amuleto de la suerte que traen buena fortuna con farol de festival."
    },
    "tengu_wind": {
      "name": "Espíritu tengu de la montaña",
      "description": "Espíritu travieso de la montaña con amuleto de máscara oni roja y abanico de viento sagrado."
    },
    "sushi_chef_edo": {
      "name": "Artesano de sushi Edo",
      "description": "Diadema retorcida y nítida, cuello de kimono y bandeja fresca de sushi de salmón."
    },
    "idol_center": {
      "name": "Ídolo estrella del centro del escenario",
      "description": "Ojos deslumbrantes de luz, tiara brillante, cinta y micrófono de concierto brillante."
    },
    "rock_shredder": {
      "name": "Triturador de rock eléctrico",
      "description": "Guiño salvaje de estrella de rock con gafas de estrella y guitarra eléctrica carmesí ardiente."
    },
    "dj_club_spin": {
      "name": "DJ de tocadiscos neón",
      "description": "Sonrisa groovy que marca el ritmo con auriculares de DJ de estudio y disco de vinilo en la mano."
    },
    "symphony_maestro": {
      "name": "Maestro de orquesta grandioso",
      "description": "Porte musical refinado con sombrero de director, pajarita y varita de batuta."
    },
    "violin_virtuoso": {
      "name": "Violinista de luz",
      "description": "Expresión conmovedora con los ojos cerrados tocando un violín de madera pulido."
    },
    "jazz_trumpeter": {
      "name": "Latón de jazz de medianoche",
      "description": "Groove suave y conmovedor con gafas oscuras, boina y trompeta dorada."
    },
    "fan_wotagei": {
      "name": "Palito de luz de superfán",
      "description": "Seguidor de ídolo con ojos de corazón que anima a gritos con un palito de luz brillante de dos colores."
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "¡Cantando un todo pulmón con gafas en forma de corazón y micrófono inalámbrico!"
    },
    "lofi_chill": {
      "name": "Beats de estudio lo-fi",
      "description": "Ambiente somnoliento y pacífico bajo auriculares acogedores con taza de café humeante."
    },
    "drum_punk": {
      "name": "Baterista punk de garaje",
      "description": "Sonrisa rebelde con colmillo, mejilla con tirita, clip con pinchos y baquetas."
    },
    "boba_lover": {
      "name": "Aficionado al boba de azúcar moreno",
      "description": "Mejillas hinchadas sorbiendo té boba de perlas bajo un adorable sombrero de vaso de boba."
    },
    "french_baker": {
      "name": "Panadero de cruasán parisino",
      "description": "Sonrisa cálida y encantada, boina de baya, delantal y baguette dorada y crujiente."
    },
    "cafe_barista": {
      "name": "Barista de arte latte",
      "description": "Guiño encantador de café con visera de barista verde, delantal y taza de latte."
    },
    "patissier_sweet": {
      "name": "Pastelero de tarta de fresa",
      "description": "Ojos llenos de corazones decorando pasteles dulces con cinta de crema y batidor."
    },
    "icecream_summer": {
      "name": "Heladero de cono de gelato",
      "description": "Lengua feliz y refrescada lamiendo un cono de helado de doble bola imponente."
    },
    "pizza_party": {
      "name": "Noche de pizza con queso",
      "description": "Sonrisa emocionada con queso sosteniendo una porción caliente de pizza de pepperoni derretida."
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Tranquilo traditional hospitality serving frothy Uji matcha té."
    },
    "onigiri_picnic": {
      "name": "Onigiri de picnic matutino",
      "description": "Boca linda estilo brindis matutino mordiendo un onigiri de alga."
    },
    "taiyaki_festival": {
      "name": "Dulce capricho taiyaki",
      "description": "Ojos brillantes y felices babeando sosteniendo un taiyaki dorado y cálido con forma de pez."
    },
    "takoyaki_grill": {
      "name": "Volteador de takoyaki de Osaka",
      "description": "Guiño orgulloso y chisporroteante de chef con sartén volteando bolas calientes de pulpo."
    },
    "neko_black_cat": {
      "name": "Orejas neko de medianoche",
      "description": "Ojos traviesos con pupila de gato, bigotes, collar de campana y juguete de ovillo de lana."
    },
    "usagi_bunny": {
      "name": "Conejito pastel esponjoso",
      "description": "Adorables orejas de conejo caídas, rubor rosado tímido y cinta de fresa."
    },
    "panda_bamboo": {
      "name": "Panda de bambú somnoliento",
      "description": "Ojos somnolientos y adorables dentro de una sudadera redonda de panda abrazando una almohada acogedora."
    },
    "frog_rainy": {
      "name": "Rana de día lluvioso",
      "description": "Sudadera alegre y redonda de rana que se mantiene seca con un paraguas gigante de hoja verde."
    },
    "shiba_inu": {
      "name": "Sudadera de Shiba Inu leal",
      "description": "Ojos emocionados y saltarines de cachorro dentro de una esponjosa sudadera dorada de Shiba."
    },
    "bear_honey": {
      "name": "Osito de peluche de miel cálida",
      "description": "Sudadera dulce de osito de peluche, pecas suaves y un tarro de miel que gotea."
    },
    "penguin_chilly": {
      "name": "Pingüino polar frío",
      "description": "Capucha redonda y linda de pingüino con bufanda de invierno y patito de goma amarillo chillón."
    },
    "dino_chomp": {
      "name": "Dino de mordisco pequeño",
      "description": "Rugido de dino feroz pero lindo con dientes dentro de un mono verde de dinosaurio con pinchos."
    },
    "bumble_bee": {
      "name": "Abeja de miel zumbadora",
      "description": "Ojos brillantes de curiosidad, antenas dobles móviles y tarro dorado de miel dulce."
    },
    "sleepy_pajama": {
      "name": "Pijamas de estrella de medianoche",
      "description": "¡Sonrisa acogedora y medio dormida con antifaz de nube subido y almohada mullida!"
    },
    "sprout_chill": {
      "name": "Brota de hoja pacífica",
      "description": "Sonrisa serena y zen cerrada con un brote fresco de hoja verde en la cabeza."
    },
    "arctic_parka": {
      "name": "Parka de explorador ártico",
      "description": "Gafas de nieve en una capucha de explorador con ribete de piel sosteniendo prismáticos de latón."
    },
    "safari_ranger": {
      "name": "Explorador de safari en la jungla",
      "description": "Ojos curiosos de exploración bajo un casco de corcho que miran a través de prismáticos."
    },
    "cowboy_sheriff": {
      "name": "Tako sheriff del salvaje oeste",
      "description": "Mirada astuta y entrecerrada de duelo con sombrero vaquero ancho e insignia de estrella dorada."
    },
    "deep_diver": {
      "name": "Buzo de escafandra abisal",
      "description": "Maravilla submarina de ojos abiertos y burbujas con máscara de buceo y moneda de tesoro."
    },
    "angler_fisher": {
      "name": "Pescador del muelle del puerto",
      "description": "Sonrisa paciente y pacífica con sombrero de paja para el sol y caña de pescar lanzada al mar."
    },
    "santa_holiday": {
      "name": "Kuro Santa de invierno",
      "description": "Sonrisa alegre de Santa con mejillas rosadas, barba y bigote esponjosos y caja de regalo."
    },
    "halloween_pumpkin": {
      "name": "Farol de calabaza espeluznante",
      "description": "Sonrisa juguetona y espeluznantemente linda de calabaza de Halloween llevando un cubo de truco o trato."
    },
    "spring_botanist": {
      "name": "Florista de pradera de primavera",
      "description": "Sonrisa suave y radiante bajo una corona de flores trenzada sosteniendo un ramo fresco."
    },
    "autumn_cozy": {
      "name": "Tejido de arce de otoño",
      "description": "Guiño cálido y acogedor con gorro tejido sosteniendo un latte de calabaza humeante."
    },
    "mountaineer_peak": {
      "name": "Escalador de cumbre",
      "description": "Sonrisa de victoria besada por el viento en una cumbre alta con brújula de expedición."
    },
    "campfire_camper": {
      "name": "Campista de noche estrellada",
      "description": "Ojos asombrados viendo luciérnagas con gorro cálido y farol brillante."
    },
    "aurora_voyager": {
      "name": "Viajero de hielo aurora",
      "description": "Explorador con capucha corona de prisma deslumbrante sosteniendo un orbe de cristal norteño radiante."
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Límite de ganancia de hasta 30 KuroCoins virtuales al día",
        "2 Danmaku colores (Blanco, Cielo Azul)",
        "Límite de comentarios de 150 caracteres"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "Límite de ganancia de 50 KuroCoins virtuales al día",
        "3 colores de Danmaku + comentarios de 300 caracteres",
        "Desbloquea marcos de avatar en Tienda Negra"
      ]
    },
    "2": {
      "name": "Arrecife Erudito",
      "perks": [
        "Límite de ganancia de 80 KuroCoins virtuales al día",
        "4 colores de Danmaku + estilo de brillo neón",
        "Límite de comentarios de 500 caracteres"
      ]
    },
    "3": {
      "name": "Profundo explorador",
      "perks": [
        "Límite de ganancia de 120 KuroCoins virtuales al día",
        "5 colores de Danmaku + estilo retro de píxel",
        "Comentarios de 800 caracteres y atuendos extra de mascota"
      ]
    },
    "4": {
      "name": "Abisal Artesano",
      "perks": [
        "Límite de ganancia de 175 KuroCoins virtuales al día",
        "6 colores de Danmaku + estilo de degradado Sakura",
        "Comentarios de 1.200 caracteres + aura de insignia de prestigio"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "Límite de ganancia de 250 KuroCoins virtuales al día",
        "Los 7 colores de Danmaku + estilo aurora dorado",
        "Comentarios de 1.600 caracteres + todos los niveles de Tienda Negra desbloqueados"
      ]
    },
    "6": {
      "name": "Océano Soberano",
      "perks": [
        "Límite máximo de ganancia de 400 KuroCoins virtuales al día",
        "Insignia de corona soberana de nivel 6 y comentarios de 2.000 caracteres",
        "Elegibilidad exclusiva para el atuendo de mascota Corona Aurora"
      ]
    }
  },
  "checkinRewards": {
    "1": "Día 1",
    "2": "Día 2",
    "3": "Día 3 + Congelar",
    "4": "Día 4",
    "5": "Día 5",
    "6": "Día 6",
    "7": "Día 7 grandioso"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Onda",
      "description": "¡Celebra el festival de estreno de anime de otoño con misiones de temporada y una insignia limitada de Sakura Onda!",
      "badgeText": "EVENTO LIMITADO"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Registro diario en el puerto",
      "description": "Completa tu racha de registro diario una vez hoy."
    },
    "mis_daily_watch3": {
      "title": "Ver 3 Videos",
      "description": "Ver 3 videos únicos o Shorts hoy."
    },
    "mis_daily_comment1": {
      "title": "Deja un comentario reflexivo",
      "description": "Publicar al menos 1 comentario en cualquier video hoy."
    },
    "mis_daily_share1": {
      "title": "Compartir un video",
      "description": "Compartir 1 video mediante chat o enlace hoy."
    },
    "mis_weekly_watch10": {
      "title": "Explorador de maratón semanal",
      "description": "Ver 10 videos durante la semana actual."
    },
    "mis_weekly_comments5": {
      "title": "Voz de la comunidad semanal",
      "description": "Deja 5 comentarios en Tubo Negro esta semana."
    },
    "mis_weekly_follow2": {
      "title": "Descubrir creadores nuevos",
      "description": "Seguir 2 canales esta semana."
    },
    "mis_once_first_follow": {
      "title": "Primer aliado de la tripulación",
      "description": "Seguir tu primer canal de creador de Tubo Negro."
    },
    "mis_once_first_upload": {
      "title": "Debut de creador",
      "description": "Subir tu primer video o Corto en Estudio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Ver 5 videos durante el festival de temporada Kuro Matsuri."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Primera salpicadura",
      "description": "Ver tu primer video."
    },
    "ach_watch_10": {
      "title": "Entusiasta del anime",
      "description": "Ver 10 videos en total."
    },
    "ach_watch_25": {
      "title": "Maratonista de series",
      "description": "Ver 25 videos en total."
    },
    "ach_watch_50": {
      "title": "Archivista otaku",
      "description": "Ver 50 videos en total."
    },
    "ach_min_30": {
      "title": "Buzo de media hora",
      "description": "Acumula 30 minutos vistos."
    },
    "ach_min_120": {
      "title": "Viajero de transmisión profunda",
      "description": "Acumula 120 minutos vistos."
    },
    "ach_cmt_1": {
      "title": "Primera onda",
      "description": "Publica tu primer comentario."
    },
    "ach_cmt_10": {
      "title": "Comentarista activo",
      "description": "Publica 10 comentarios."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Publicación 30 comentarios."
    },
    "ach_follow_1": {
      "title": "Equipo Recruit",
      "description": "Seguir 1 canal."
    },
    "ach_follow_5": {
      "title": "Círculo Supporter",
      "description": "Seguir 5 canales."
    },
    "ach_follow_12": {
      "title": "Patron de Creadores",
      "description": "Seguir 12 canales."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Compartir 1 video."
    },
    "ach_share_10": {
      "title": "Onda Broadcaster",
      "description": "Compartir 10 videos."
    },
    "ach_contrib_1": {
      "title": "Aliado de voz y verso",
      "description": "Ten 1 subtítulo o doblaje de la comunidad aprobado."
    },
    "ach_contrib_5": {
      "title": "Gremio de localización maestro",
      "description": "Ten 5 subtítulos o doblajes de la comunidad aprobados."
    },
    "ach_up_1": {
      "title": "Primer estreno",
      "description": "Subir 1 video a Estudio."
    },
    "ach_up_5": {
      "title": "Director en ascenso",
      "description": "Subir 5 videos."
    },
    "ach_up_15": {
      "title": "Leyenda de Estudio",
      "description": "Subir 15 videos."
    },
    "ach_like_5": {
      "title": "Chispa de aplauso",
      "description": "Recibe 5 me gusta en tus videos."
    },
    "ach_like_25": {
      "title": "Favorito de la multitud",
      "description": "Recibe 25 me gusta en tus videos."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Recibe 100 me gusta en tu videos."
    },
    "ach_str_3": {
      "title": "Marea estable",
      "description": "Alcanza una racha de registro de 3 días."
    },
    "ach_str_7": {
      "title": "Ancla semanal",
      "description": "Alcanza una racha de registro de 7 días."
    },
    "ach_str_14": {
      "title": "Corriente ininterrumpida",
      "description": "Alcanza una racha de registro de 14 días."
    },
    "ach_str_30": {
      "title": "Viajero eterno",
      "description": "Alcanza una racha de registro de 30 días."
    },
    "ach_lvl_2": {
      "title": "Ascenso de arrecife",
      "description": "Alcanza Nivel 2 (Arrecife Erudito)."
    },
    "ach_lvl_4": {
      "title": "Ascenso abisal",
      "description": "Alcanza Nivel 4 (Abisal Artesano)."
    },
    "ach_lvl_6": {
      "title": "Océano Soberano",
      "description": "Alcanza Máximo Nivel 6."
    },
    "ach_mis_1": {
      "title": "Principiante de recompensa",
      "description": "Reclama 1 recompensa de misión."
    },
    "ach_mis_10": {
      "title": "Maestro de tareas",
      "description": "Reclama 10 recompensas de misión."
    },
    "ach_coins_200": {
      "title": "Recolector de perlas",
      "description": "Gana 200 KuroCoins virtuales en total."
    },
    "ach_coins_1000": {
      "title": "Bóveda hundida",
      "description": "Gana 1.000 KuroCoins virtuales en total."
    },
    "ach_cos_1": {
      "title": "Primer cosmético",
      "description": "Posee 1 artículo cosmético de Tienda Negra."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Poseer 5 elementos cosméticos."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Heraldo de la ola Sakura",
      "description": "Insignia limitada ganada durante Kuro Matsuri: Ola Sakura."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Marco cian de marea",
      "description": "Borde cian brillante de mar profundo para tu avatar."
    },
    "frame_sakura": {
      "name": "Marco de flor Sakura",
      "description": "Anillo de avatar con degradado suave rosa e índigo Sakura."
    },
    "frame_cyber_gold": {
      "name": "Marco soberano solar",
      "description": "Marco de halo ciber dorado de prestigio."
    },
    "frame_aurora": {
      "name": "Marco matriz aurora",
      "description": "Brillo de aurora esmeralda y cian eléctrico."
    },
    "theme_obsidian": {
      "name": "Tema de ola obsidiana",
      "description": "Fondo nítido con acento azul profundo en tu perfil."
    },
    "theme_sakura_night": {
      "name": "Tema de anochecer Sakura",
      "description": "Acento de tarjeta de crepúsculo de flor de cerezo."
    },
    "theme_abyss_neon": {
      "name": "Cuadrícula neón abisal",
      "description": "Brillo de horizonte aqua y violeta eléctrico."
    },
    "danmu_neon_glow": {
      "name": "Neón Brillo Danmaku",
      "description": "Añade un resplandor cibernético nítido alrededor de tu danmaku volador."
    },
    "danmu_pixel_retro": {
      "name": "Danmaku arcade de píxel",
      "description": "Estilo de danmaku con borde arcade retro y nítido."
    },
    "danmu_sakura_gradient": {
      "name": "Danmaku de degradado Sakura",
      "description": "Caligrafía de danmaku de dos tonos rosa y cielo."
    },
    "danmu_gold_aurora": {
      "name": "Danmaku de aurora dorada",
      "description": "Estilo de danmaku dorado radiante y prestigioso."
    },
    "pack_kuro_party": {
      "name": "Paquete de pegatinas de fiesta Kuro",
      "description": "Desbloquea pegatinas de comentarios de fiesta y luz estelar."
    },
    "pack_sakura_chibi": {
      "name": "Pegatinas chibi Sakura",
      "description": "Desbloquea pegatinas de comentarios de flor y bis."
    },
    "item_streak_freeze": {
      "name": "Cristal de congelar racha",
      "description": "Protege tu racha de registro diario si pierdes 1 día."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Mascotas personalizadas",
      "subtitle": "Viste a Tako con 115 atuendos y expresiones temáticas únicas.",
      "badge": "MASCOTA"
    },
    "sticker_pack": {
      "title": "Paquetes de pegatinas",
      "subtitle": "110 paquetes de pegatinas expresivas para hilos de comentarios de video.",
      "badge": "PEGATINAS"
    },
    "consumable": {
      "title": "Artículos de utilidad",
      "subtitle": "125 escudos de racha, elixires de EXP y artículos de utilidad diarios.",
      "badge": "ARTÍCULOS"
    },
    "danmaku_style": {
      "title": "Estilos de Danmaku",
      "subtitle": "105 estilos de danmaku flotantes de neón, retro y aurora.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Temas de perfil",
      "subtitle": "120 fondos de tarjeta de perfil atmosféricos y paletas de brillo.",
      "badge": "TEMAS"
    },
    "avatar_frame": {
      "title": "Marcos de avatar",
      "subtitle": "105 bordes de anillo radiantes para tu perfil y clasificación.",
      "badge": "MARCOS"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Acelera la ganancia de EXP de visualización y misión"
    },
    "coin_magnet": {
      "name": "Imán de KuroCoins",
      "effect": "Atrae KuroCoins virtuales extra de las actividades diarias"
    },
    "streak_charm": {
      "name": "Amuleto de racha",
      "effect": "Refuerza el impulso de registro con calor de brasa"
    },
    "danmu_boost": {
      "name": "Potenciador de Danmaku",
      "effect": "Energiza la visibilidad de comentarios en vivo a lo largo de transmisiones de video"
    },
    "upload_turbo": {
      "name": "Turbo de creador",
      "effect": "Potencia las recompensas de lanzamiento de Estudio en estrenos"
    },
    "premiere_pass": {
      "name": "Pase de estreno",
      "effect": "Otorga emoción de estreno en primera fila en salas en vivo"
    },
    "live_beacon": {
      "name": "Baliza de escenario",
      "effect": "Transmite ondas de apoyo en vivo enérgicas a los anfitriones"
    },
    "quest_scroll": {
      "name": "Pergamino de misión",
      "effect": "Desbloquea notas de orientación nítidas para tareas diarias"
    },
    "badge_polish": {
      "name": "Pulido de cresta",
      "effect": "Añade brillo ceremonial a las insignias de perfil mostradas"
    },
    "aegis_core": {
      "name": "Núcleo Aegis",
      "effect": "Amortigua los registros consecutivos del puerto contra retrasos"
    },
    "echo_amp": {
      "name": "Amplificador acústico",
      "effect": "Ajusta la claridad de la banda sonora dentro de las salas de escucha"
    },
    "archive_key": {
      "name": "Llave de bóveda",
      "effect": "Abre bóvedas de coleccionista seleccionadas para recuerdos de temporada"
    },
    "lucky_pearl": {
      "name": "Perla del puerto",
      "effect": "Irradia fortuna oceánica rara en cofres de recompensa"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Rocío",
      "duration": "Carrera de 30 min"
    },
    "ripple": {
      "name": "Onda",
      "duration": "Sesión de 1 h"
    },
    "tide": {
      "name": "Marea",
      "duration": "Carrera de 2 h"
    },
    "pulse": {
      "name": "Pulso",
      "duration": "Bloque de 4 h"
    },
    "crest": {
      "name": "Cresta",
      "duration": "Turno de 6 h"
    },
    "surge": {
      "name": "Oleada",
      "duration": "Periodo de 12 h"
    },
    "prism": {
      "name": "Prisma",
      "duration": "1 día completo"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 días"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 días"
    },
    "sovereign": {
      "name": "Soberano",
      "duration": "7 días"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} en un +{powerPct}% durante {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Cian láser",
      "phrase": "HYPER SYNC"
    },
    "hologram": {
      "name": "Violeta holo",
      "phrase": "HOLO STAGE"
    },
    "koi": {
      "name": "Koi carmesí",
      "phrase": "FESTIVAL HIT"
    },
    "starburst": {
      "name": "Oro Starburst",
      "phrase": "ENCORE MAX"
    },
    "mech": {
      "name": "HUD Mecha",
      "phrase": "UNIT-01 LISTO"
    },
    "frost": {
      "name": "Menta glaciar",
      "phrase": "CRYSTAL CLARO"
    },
    "tempest": {
      "name": "Índigo Tempest",
      "phrase": "STORM SURGE"
    },
    "ember": {
      "name": "Brasa de atardecer",
      "phrase": "BLAZING SCENE"
    },
    "lofi": {
      "name": "Cassette Lo-Fi",
      "phrase": "CHILL 60FPS"
    },
    "prism": {
      "name": "Lima Prisma",
      "phrase": "PERFECT LOOP"
    },
    "celestial": {
      "name": "Rosa celestial",
      "phrase": "STARLIGHT CHAT"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Transmisión",
      "desc": "Deslizamiento limpio de píldora de alto contraste para"
    },
    "surge": {
      "name": "Oleada",
      "desc": "Racha de borde energizado y nítido ajustada para"
    },
    "wave": {
      "name": "Onda",
      "desc": "Barrido oceánico sedoso de dos tonos que lleva"
    },
    "dash": {
      "name": "Guion",
      "desc": "Estela de línea de velocidad aerodinámica que destaca"
    },
    "burst": {
      "name": "Ráfaga",
      "desc": "Insignia de centro radiante que amplifica"
    },
    "spark": {
      "name": "Chispa",
      "desc": "Pancarta de comentario en vivo con borde de chispa en"
    },
    "ribbon": {
      "name": "Cinta",
      "desc": "Caligrafía de cinta de festival luminosa en"
    },
    "flash": {
      "name": "Destello",
      "desc": "Cápsula destacada de estreno nítida con efecto estroboscópico en"
    },
    "drift": {
      "name": "Deriva",
      "desc": "Marco de marquesina de cine atmosférico elaborado en"
    },
    "echo": {
      "name": "Eco soberano",
      "desc": "Placa de transmisión de prestigio de doble aura en"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc} tipografía de aura {famNameLower}.",
  "stickerUniverses": {
    "harbor": {
      "name": "Tripulación del puerto",
      "chips": [
        "Ahoy!",
        "¡Navega!",
        "¡Sí!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "¡Sorbo!",
        "Matcha!",
        "¡Rico!"
      ]
    },
    "console": {
      "name": "Retro Arcade",
      "chips": [
        "1UP!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Escenario Encore",
      "chips": [
        "Encore!",
        "Spot!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vector ciber",
      "chips": [
        "¡Sincronización!",
        "Ping!",
        "¡Impulso!"
      ]
    },
    "kotatsu": {
      "name": "Invierno Kotatsu",
      "chips": [
        "¡Acogedor!",
        "¡Cómodo!",
        "Cálido!"
      ]
    },
    "taiko": {
      "name": "Matsuri Taiko",
      "chips": [
        "Don!",
        "Matsuri!",
        "¡Emoción!"
      ]
    },
    "cosmos": {
      "name": "Astro Tako",
      "chips": [
        "¡Órbita!",
        "Nova!",
        "¡Warp!"
      ]
    },
    "atelier": {
      "name": "Taller de píxel",
      "chips": [
        "¡Boceto!",
        "¡Musa!",
        "¡Dibuja!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "¡Rápido!",
        "¡Guion!",
        "¡Enfoque!"
      ]
    },
    "lofi": {
      "name": "Lluvioso Lo-Fi",
      "chips": [
        "¡Relajado!",
        "¡Ambiente!",
        "¡Ritmo!"
      ]
    },
    "reef": {
      "name": "Abisal Arrecife",
      "chips": [
        "¡Salpicadura!",
        "¡Bucea!",
        "¡Perla!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Conjunto expresivo",
      "editionWords": [
        "Alegría",
        "Guiño",
        "¡Hola!"
      ],
      "desc": "Desbloquea chips de comentarios animados para la"
    },
    "moods": {
      "name": "Estados de ánimo diarios",
      "editionWords": [
        "¡Sorbo!",
        "Relax",
        "Nota"
      ],
      "desc": "Reacciones cotidianas de espectadores inspiradas por"
    },
    "trio": {
      "name": "Chibi Trío",
      "editionWords": [
        "Trío",
        "Onda",
        "Linda"
      ],
      "desc": "Linda hoja de pegatinas coleccionables de tres insignias en"
    },
    "party": {
      "name": "Fiesta de visualización",
      "editionWords": [
        "Palomitas",
        "Ver",
        "¡Únete!"
      ],
      "desc": "Ánimos de estreno y de ver juntos con"
    },
    "emotes": {
      "name": "Emotes en vivo",
      "editionWords": [
        "¡En vivo!",
        "Chat",
        "Eco"
      ],
      "desc": "Sellos de reacción de estilo chat en vivo y nítidos para"
    },
    "stamps": {
      "name": "Sellos artesanos",
      "editionWords": [
        "Sello",
        "Sello",
        "Tinta"
      ],
      "desc": "Insignias estilizadas de aprobación de creador elaboradas para"
    },
    "cheers": {
      "name": "Escuadrón de ánimos",
      "editionWords": [
        "¡Ánimo!",
        "Onda",
        "Arriba"
      ],
      "desc": "Pegatinas de apoyo de fandom de alta energía de"
    },
    "drops": {
      "name": "Drops de bis",
      "editionWords": [
        "¡Suelta!",
        "Destello",
        "Encore"
      ],
      "desc": "Pegatinas de comentarios de edición encore de coleccionista para"
    },
    "deluxe": {
      "name": "Caja Deluxe",
      "editionWords": [
        "Corona",
        "Lámina",
        "VIP"
      ],
      "desc": "Kit de pegatinas deluxe con borde de lámina distintivo de"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} colección {univName}.",
  "frameSeries": {
    "arcane": {
      "name": "Iris arcano",
      "hue": "Brillo violeta y cian"
    },
    "solaris": {
      "name": "Llama Solaris",
      "hue": "Destello ámbar y escarlata"
    },
    "glacier": {
      "name": "Escarcha de glaciar",
      "hue": "Azul hielo cristalino"
    },
    "blossom": {
      "name": "Flor de melocotón",
      "hue": "Niebla rosa de pétalo"
    },
    "jade": {
      "name": "Farol de jade",
      "hue": "Jade esmeralda luminoso"
    },
    "nebula": {
      "name": "Deriva de nebulosa",
      "hue": "Magenta cósmico índigo"
    },
    "voltage": {
      "name": "Lima Voltage",
      "hue": "Lima y verde azulado eléctricos"
    },
    "crimson": {
      "name": "Oni carmesí",
      "hue": "Rubí y oro lacado"
    },
    "coral": {
      "name": "Laguna de coral",
      "hue": "Melocotón y verde azulado de arrecife"
    },
    "prism": {
      "name": "Espectro Prisma",
      "hue": "Arcoíris óptico de tres bandas"
    },
    "midnight": {
      "name": "Índigo a la luz de la luna",
      "hue": "Marea de zafiro de medianoche"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Cresta",
      "desc": "Anillo de emblema esculpido elaborado con"
    },
    "orbit": {
      "name": "Órbita",
      "desc": "Bisel orbital de doble pista en capas en"
    },
    "prism": {
      "name": "Prisma",
      "desc": "Borde de corte de cristal refractivo que irradia"
    },
    "halo": {
      "name": "Halo",
      "desc": "Halo luminoso de difusión suave esmaltado en"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Borde de corriente profunda arremolinado que gira con"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Recorte de filigrana artesana fina incrustado con"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Anillo de baliza de faro del puerto que palpita"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Banda de celosía geométrica de precisión tejida de"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Anillo de sigilo arcano de archivista sellado en"
    },
    "crown": {
      "name": "Diadema",
      "desc": "Marco de diadema soberana en niveles forjado con"
    }
  },
  "frameItemNameTemplate": "Marco {seriesName} {craftName}",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Puerto a la luz de la luna",
      "region": "Muelles de farol costeros"
    },
    "kagero": {
      "name": "Escenario Kagero",
      "region": "Focos de sintetizador de estudio"
    },
    "polar": {
      "name": "Aguja polar",
      "region": "Agujas de cristal árticas"
    },
    "courtyard": {
      "name": "Patio de flor",
      "region": "Pétalos de Sakura a la deriva"
    },
    "arcade": {
      "name": "Arcade de terciopelo",
      "region": "Líneas de escaneo de gabinete retro"
    },
    "trench": {
      "name": "Fosa de coral",
      "region": "Corrientes de arrecife bioluminiscentes"
    },
    "loft": {
      "name": "Desván de luz",
      "region": "Constelaciones de azotea de medianoche"
    },
    "bamboo": {
      "name": "Niebla de bambú",
      "region": "Niebla tranquila de bosque de jade"
    },
    "shibuya": {
      "name": "Cruce neón",
      "region": "Cruces ciber resbaladizos por la lluvia"
    },
    "observatory": {
      "name": "Cúpula de cometa",
      "region": "Horizonte astronómico de cristal"
    },
    "shrine": {
      "name": "Torii carmesí",
      "region": "Pasos de santuario de festival ámbar"
    },
    "vault": {
      "name": "Bóveda de obsidiana",
      "region": "Cámaras oscuras de basalto facetado"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Atardecer",
      "mood": "Brillo ámbar de atardecer cálido"
    },
    "midnight": {
      "name": "Medianoche",
      "mood": "Brillo azul de medianoche tranquilo"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "Cintas de cielo esmeralda cambiantes"
    },
    "horizon": {
      "name": "Horizonte",
      "mood": "Degradado de amanecer nítido de pantalla ancha"
    },
    "mirage": {
      "name": "Espejismo",
      "mood": "Neblina vaporwave iridiscente"
    },
    "glow": {
      "name": "Pulso",
      "mood": "Aura de contorno neón rítmica"
    },
    "frost": {
      "name": "Escarcha",
      "mood": "Brillo de hielo de zafiro escarchado"
    },
    "prism": {
      "name": "Prisma",
      "mood": "Refracción de luz dividida por el espectro"
    },
    "eclipse": {
      "name": "Eclipse",
      "mood": "Borde de corona solar dramático"
    },
    "sovereign": {
      "name": "Celestial",
      "mood": "Ambiente de luz estelar dorada y regio"
    }
  },
  "themeItemNameTemplate": "Tema {biomeName} {moodName}",
  "themeItemDescTemplate": "Fondo de perfil que mezcla {region} con {mood}.",
  "checkinDayVisuals": {
    "1": "Amanecer del puerto • Primer paso de tu racha semanal",
    "2": "Pradera de cielo abierto • Impulso diario de monedas y EXP",
    "3": "Glaciar ártico • Recompensa de monedas y EXP del día 3",
    "4": "Laboratorio de lente Prisma • Recompensa creciente de KuroCoins virtuales",
    "5": "Escenario sinfónico Holo • Impulso de EXP de creador y espectador",
    "6": "Horizonte nocturno aurora • A un paso del Gran Día",
    "7": "Aurora del océano • Gran recompensa +90 KuroCoins y +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Aguas abiertas de surf del horizonte inicial",
    "1": "Explorando cielos brillantes con tu tripulación",
    "2": "Arquitectura de arrecife geométrica luminosa",
    "3": "Buceando profundo en fosas polares cristalinas",
    "4": "Cámara de sinfonía de holograma abisal",
    "5": "Cámara de estrella óptica de precisión de curador",
    "6": "Soberano del océano bajo la aurora boreal"
  },
  "shopVisualMap": {
    "frame_ocean": "Brillo de cresta cian de mar profundo y nítido",
    "frame_sakura": "Anillo de flor de crepúsculo suave",
    "frame_cyber_gold": "Halo óptico dorado de precisión",
    "frame_aurora": "Brillo de aurora polar esmeralda",
    "theme_obsidian": "Tarjeta azul glacial de obsidiana profunda",
    "theme_sakura_night": "Tema de horizonte de anochecer violeta",
    "theme_abyss_neon": "Matriz geométrica abisal luminosa",
    "danmu_neon_glow": "Brillo de danmaku neón holograma",
    "danmu_pixel_retro": "Estilo de danmaku con borde arcade clásico",
    "danmu_sakura_gradient": "Caligrafía de danmaku suave de flor a cielo",
    "danmu_gold_aurora": "Aura dorada radiante sobre cielos polares",
    "pack_kuro_party": "Pegatinas alegres de fiesta para comentarios",
    "pack_sakura_chibi": "Pegatinas chibi de festival para comentarios",
    "outfit_sailor_cap": "Listo para navegar por aguas abiertas",
    "outfit_sakura_bow": "Estilo de cinta de flor de otoño",
    "outfit_cyber_visor": "Óptica de RA futurista del Laboratorio Vektor",
    "outfit_oni_mask": "Máscara de escenario de Kuro Matsuri limitada",
    "outfit_crown_aurora": "Corona soberana de cristal de aurora real",
    "item_streak_freeze": "Escudo glacial que protege tu racha diaria"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Borde de avatar brillante",
    "profile_theme": "Tema de escena de tarjeta de perfil",
    "danmaku_style": "Efecto de texto Danmaku en vivo",
    "sticker_pack": "Paquete de pegatinas de comentarios de la comunidad",
    "mascot_outfit": "Accesorio exclusivo de mascota Kuro",
    "default": "Artículo de utilidad de progresión diaria"
  }
};

export const enServices = {
  "moods": {
    "chill": {
      "label": "Relajado",
      "tagline": "Ritmo tranquilo para relajarte"
    },
    "hype": {
      "label": "¡Emoción!",
      "tagline": "Acción de alta energía e impulso"
    },
    "focus": {
      "label": "Enfoque",
      "tagline": "Trabajo profundo y concentración estable"
    },
    "cozy": {
      "label": "Acogedor",
      "tagline": "Atmósfera cálida y reconfortante"
    },
    "emotional": {
      "label": "Emocional",
      "tagline": "Historias sentidas y arcos conmovedores"
    },
    "funny": {
      "label": "Divertido",
      "tagline": "Comedia ligera y risas"
    },
    "dark": {
      "label": "Oscuro",
      "tagline": "Misterio, thriller e intriga nocturna"
    },
    "educational": {
      "label": "Educativo",
      "tagline": "Perspectivas, ciencia e inmersiones profundas"
    }
  },
  "moodPeriods": {
    "morning": "Mañana enfocada",
    "midday": "Descubrimiento del mediodía",
    "evening": "Relax de la tarde",
    "night": "Noche tardía"
  },
  "xrayCategories": {
    "character": "Personaje",
    "voice_actor": "Actor de voz",
    "music_track": "Pista de música",
    "location": "Ubicación",
    "trivia": "Curiosidades"
  },
  "contrastPresets": {
    "high_contrast_dark": "Alto Contraste Oscuro",
    "high_contrast_yellow": "Alto Contraste Amarillo",
    "light_box": "Caja clara",
    "default": "Predeterminado"
  },
  "duetSupport": {
    "noMediaDevices": "Este navegador no expone captura de cámara/micrófono (getUserMedia).",
    "noMediaRecorder": "Este navegador no admite MediaRecorder para grabación en dúo.",
    "noCaptureStream": "Este navegador no admite canvas.captureStream para composición en dúo."
  },
  "policyAntiHarassment": {
    "blocked": "No puedes interactuar con este creador porque tu cuenta está en su lista de bloqueo.",
    "mentionDisabled": "Este usuario ha activado el Anti-Acoso de un clic y no está recibiendo @menciones.",
    "oneClickFollowedOnly": "Protegido por Anti-Acoso de un clic (solo cuentas seguidas).",
    "disabledAll": "Este usuario ha desactivado esta interacción en sus Ajustes de mensajes.",
    "followedOnly": "Restringido a cuentas seguidas por este usuario (ajuste antiacoso)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "Las Passkeys de WebAuthn requieren un origen seguro HTTPS o localhost.",
      "unsupported": "WebAuthn no está disponible en este WebView o navegador.",
      "supported": "Las Passkeys de WebAuthn son compatibles en este dispositivo."
    },
    "appCheck": {
      "configuredLabel": "Clave reCAPTCHA presente (tiempo de ejecución de cliente local)",
      "localLabel": "Modo IndexedDB solo local; sin aplicación de Verificación de la aplicación del servidor",
      "configuredDetail": "La clave VITE_RECAPTCHA_SITIO_KEY está configurada, mientras que la persistencia activa se ejecuta en IndexedDB local sin un endpoint de aplicación remota de Firebase para la verificación de la aplicación.",
      "localDetail": "Tubo Negro se ejecuta en modo IndexedDB / WebView local; los tokens de Verificación de la aplicación de Firebase no se aplican en el servidor aquí."
    },
    "checkup": {
      "passwordTitle": "Credencial de contraseña",
      "passwordDescHasPwd": "La contraseña de la cuenta está protegida con PBKDF2 SHA-256.",
      "passwordDescGoogle": "La cuenta inicia sesión mediante Google sin una contraseña local.",
      "passwordVerified": "Verificado",
      "passwordReview": "Revisión",
      "mfaTitle": "Verificación en dos pasos (TOTP / Passkey)",
      "mfaDesc": "Protege el inicio de sesión y las acciones sensibles con códigos de 6 dígitos o un dispositivo Passkey.",
      "statusEnabled": "Activado",
      "statusDisabled": "Desactivado",
      "recoveryTitle": "Códigos de recuperación de respaldo",
      "recoveryDesc": "Guarda códigos de respaldo de un solo uso en caso de que se pierda tu autenticador.",
      "recoveryRemaining": "{count} restantes",
      "sessionsTitle": "Higiene de sesiones activas",
      "sessionsDesc": "Revoca dispositivos obsoletos o desconocidos que no se hayan usado en más de 30 días.",
      "sessionsClean": "Limpias",
      "sessionsStale": "{count} obsoletas",
      "appLockTitle": "Bloqueo de aplicación local (PIN)",
      "appLockDesc": "Bloquea la pantalla de la aplicación cuando pasa a segundo plano o tras inactividad."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Cine 3D abierto, cel-shading y rigging",
    "demo_ch_2": "Sesiones de sintetizador, OST y actuaciones acústicas",
    "demo_ch_3": "Documentales 4K de vida silvestre, aurora boreal y espacio",
    "demo_ch_4": "Laboratorio 4K UHD, cámara lenta a 240 FPS y movimiento de precisión",
    "demo_ch_5": "Documentales 4K de ciencia ficción, viajes pintorescos y mundo"
  }
};

export const enAnalytics = {
  "cards": {
    "geography": {
      "title": "Geografía",
      "subtitle": "Compartir de espectadores por región",
      "expandLabel": "Ver todos los países",
      "collapseLabel": "Mostrar menos países",
      "rows": {
        "id": {
          "label": "Indonesia"
        },
        "us": {
          "label": "Estados Unidos"
        },
        "jp": {
          "label": "Japón"
        },
        "in": {
          "label": "India"
        },
        "br": {
          "label": "Brasil"
        },
        "de": {
          "label": "Alemania"
        },
        "other": {
          "label": "Otros países"
        }
      },
      "expandedRows": {
        "my": "Malasia",
        "ph": "Filipinas",
        "gb": "Reino Unido",
        "kr": "Corea del Sur"
      }
    },
    "gender": {
      "title": "Género",
      "subtitle": "Distribución de género de espectadores",
      "rows": {
        "male": {
          "label": "Masculino"
        },
        "female": {
          "label": "Femenino"
        },
        "user_specified": {
          "label": "Especificado por el usuario"
        }
      }
    },
    "traffic_sources": {
      "title": "Cómo los espectadores encuentran este canal",
      "subtitle": "Fuentes principales de adquisición de tráfico",
      "rows": {
        "yt_search": {
          "label": "Búsqueda de Tubo Negro"
        },
        "suggested": {
          "label": "Videos sugeridos"
        },
        "browse": {
          "label": "Funciones de explorar"
        },
        "external": {
          "label": "Fuentes externas"
        },
        "channel_pages": {
          "label": "Páginas de canal"
        },
        "playlists": {
          "label": "Listas de reproducción"
        },
        "notifications": {
          "label": "Notificaciones"
        },
        "other_sources": {
          "label": "Otras fuentes"
        }
      }
    },
    "device_type": {
      "title": "Tipo de dispositivo",
      "subtitle": "Dispositivos usados para ver tu canal",
      "rows": {
        "phone": {
          "label": "Teléfono"
        },
        "laptop": {
          "label": "Portátil"
        },
        "desktop": {
          "label": "Escritorio"
        },
        "television": {
          "label": "Televisión"
        },
        "tablet": {
          "label": "Tablet"
        }
      }
    },
    "age": {
      "title": "Edad",
      "subtitle": "Desglose de grupos de edad de la audiencia",
      "rows": {
        "13_17": {
          "label": "13–17"
        },
        "18_24": {
          "label": "18–24"
        },
        "25_34": {
          "label": "25–34"
        },
        "35_44": {
          "label": "35–44"
        },
        "45_54": {
          "label": "45–54"
        },
        "55_64": {
          "label": "55–64"
        },
        "65_plus": {
          "label": "65+"
        }
      }
    },
    "subtitle_languages": {
      "title": "Idiomas principales de subtítulos/CC",
      "subtitle": "Pistas de subtítulos activadas con más frecuencia",
      "rows": {
        "cc_en": {
          "label": "Inglés"
        },
        "cc_id": {
          "label": "Indonesio"
        },
        "cc_jp": {
          "label": "japonés"
        },
        "cc_es": {
          "label": "Español"
        },
        "cc_ko": {
          "label": "Coreano"
        },
        "cc_pt": {
          "label": "Portugués"
        },
        "cc_cn": {
          "label": "Chino"
        },
        "cc_th": {
          "label": "Tailandés"
        },
        "cc_sa": {
          "label": "Árabe"
        },
        "cc_other": {
          "label": "Otros idiomas"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Tiempo de visualización de seguidores",
      "subtitle": "Tiempo de visualización dividido por estado de seguimiento",
      "rows": {
        "subscribed": {
          "label": "Siguiendo"
        },
        "not_subscribed": {
          "label": "No siguiendo"
        }
      }
    },
    "returning_vs_new": {
      "title": "Espectadores recurrentes frente a nuevos",
      "subtitle": "Retención de audiencia leal frente a alcance nuevo",
      "rows": {
        "returning": {
          "label": "Espectadores recurrentes"
        },
        "new": {
          "label": "Espectadores nuevos"
        }
      }
    },
    "viewer_activity": {
      "title": "Actividad del espectador",
      "subtitle": "Índice de actividad diaria relativa (escala 0–100)",
      "peakBadge": "Pico: sábado (96)",
      "rows": {
        "mon": {
          "label": "Lunes",
          "shortLabel": "Lun"
        },
        "tue": {
          "label": "Martes",
          "shortLabel": "Mar"
        },
        "wed": {
          "label": "Miércoles",
          "shortLabel": "Mié"
        },
        "thu": {
          "label": "Jueves",
          "shortLabel": "Jue"
        },
        "fri": {
          "label": "Viernes",
          "shortLabel": "Vie"
        },
        "sat": {
          "label": "Sábado",
          "shortLabel": "Sáb"
        },
        "sun": {
          "label": "Domingo",
          "shortLabel": "Dom"
        }
      }
    },
    "active_hours": {
      "title": "Horas de visualización más activas",
      "subtitle": "Índice relativo de densidad de visualización por bloque de 4 horas",
      "peakBadge": "Pico: 20:00–24:00",
      "rows": {
        "h00_04": {
          "label": "00:00–04:00",
          "shortLabel": "00-04"
        },
        "h04_08": {
          "label": "04:00–08:00",
          "shortLabel": "04-08"
        },
        "h08_12": {
          "label": "08:00–12:00",
          "shortLabel": "08-12"
        },
        "h12_16": {
          "label": "12:00–16:00",
          "shortLabel": "12-16"
        },
        "h16_20": {
          "label": "16:00–20:00",
          "shortLabel": "16-20"
        },
        "h20_24": {
          "label": "20:00–24:00",
          "shortLabel": "20-24"
        }
      }
    },
    "viewer_interests": {
      "title": "Intereses de los espectadores",
      "subtitle": "Categorías de contenido más populares entre los espectadores",
      "rows": {
        "gaming": {
          "label": "Videojuegos"
        },
        "technology": {
          "label": "Tecnología"
        },
        "entertainment": {
          "label": "Entretenimiento"
        },
        "animation": {
          "label": "Animación"
        },
        "music": {
          "label": "Música"
        },
        "education": {
          "label": "Educación"
        }
      }
    },
    "operating_systems": {
      "title": "Sistemas operativos",
      "subtitle": "Plataformas usadas en las sesiones de los espectadores",
      "rows": {
        "android": {
          "label": "Android"
        },
        "windows": {
          "label": "Windows"
        },
        "ios": {
          "label": "iOS"
        },
        "macos": {
          "label": "macOS"
        },
        "linux": {
          "label": "Linux"
        },
        "os_other": {
          "label": "Otro"
        }
      }
    },
    "average_duration": {
      "title": "Duración media de visualización",
      "subtitle": "Distribución de la duración de las sesiones de la audiencia",
      "peakBadge": "Punto ideal: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Menos de 1 minuto",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 minutos",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 minutos",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 minutos",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 minutos",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Más de 20 minutos",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Frecuencia de visualización",
      "subtitle": "Con qué frecuencia vuelven los espectadores a ver",
      "rows": {
        "daily": {
          "label": "A diario"
        },
        "several_week": {
          "label": "Varias veces a la semana"
        },
        "weekly": {
          "label": "Semanal"
        },
        "several_month": {
          "label": "Varias veces al mes"
        },
        "rarely": {
          "label": "Rara vez"
        }
      }
    },
    "content_discovery": {
      "title": "Descubrimiento de contenido",
      "subtitle": "Cómo descubren los espectadores los videos individuales",
      "rows": {
        "search_results": {
          "label": "Resultados de búsqueda"
        },
        "recommendations": {
          "label": "Recomendaciones"
        },
        "home_feed": {
          "label": "Feed de inicio"
        },
        "shared_links": {
          "label": "Enlaces compartidos"
        },
        "disc_playlists": {
          "label": "Listas de reproducción"
        },
        "channel_profile": {
          "label": "Perfil del canal"
        }
      }
    },
    "audience_engagement": {
      "title": "Interacción de la audiencia",
      "subtitle": "Desglose de las acciones de interacción de los espectadores",
      "rows": {
        "likes": {
          "label": "Me gusta"
        },
        "comments": {
          "label": "Comentarios"
        },
        "shares": {
          "label": "Compartidos"
        },
        "playlist_saves": {
          "label": "Guardados en listas"
        },
        "other_interactions": {
          "label": "Otras interacciones"
        }
      }
    },
    "location_type": {
      "title": "Tipo de ubicación del espectador",
      "subtitle": "Entorno geográfico de los espectadores",
      "rows": {
        "urban": {
          "label": "Urbana"
        },
        "suburban": {
          "label": "Suburbana"
        },
        "rural": {
          "label": "Rural"
        }
      }
    },
    "audience_language": {
      "title": "Idioma de la audiencia",
      "subtitle": "Idioma principal hablado o seleccionado (independiente de los subtítulos)",
      "rows": {
        "lang_en": {
          "label": "Inglés"
        },
        "lang_id": {
          "label": "Indonesio"
        },
        "lang_jp": {
          "label": "Japonés"
        },
        "lang_es": {
          "label": "Español"
        },
        "lang_ko": {
          "label": "Coreano"
        },
        "lang_pt": {
          "label": "Portugués"
        },
        "lang_cn": {
          "label": "Chino"
        },
        "lang_th": {
          "label": "Tailandés"
        },
        "lang_sa": {
          "label": "Árabe"
        },
        "lang_other": {
          "label": "Otro"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Pico: {label} ({value})",
  "peakHourBadgeTemplate": "Pico: {range}"
};

export const enUi = {
  onboardingInterests: {
    Anime: "Anime de temporada",
    Gaming: "Videojuegos y esports",
    Music: "Música y J-Pop",
    VTuber: "YouTuber virtual",
    Tech: "Tecnología y programación",
    Art: "Ilustración y diseño",
    Cosplay: "Cosplay y eventos",
    Tutorial: "Consejos y tutoriales",
  },
  channelVideoFilters: {
    terbaru: "Más recientes",
    terpopuler: "Populares",
    terlama: "Más antiguos",
    publik: "Público",
    tidak_publik: "Privado",
  },
  badgeRarityLabels: {
    common: "Común",
    rare: "Raro",
    epic: "Épico",
    legendary: "Legendario",
    limited: "Limitado",
  },
  profileMascotAvatars: {
    cheerful: "Tako alegre",
    gamer: "Tako jugador",
    music: "Tako musical",
    artist: "Tako artista",
    idol: "Tako ídolo",
    mecha: "Tako mecha",
  },
  settingsFeedbackCategories: {
    other: "General",
    playback: "Reproductor y danmaku",
    accessibility: "Subtítulos e interfaz",
    bug: "Error y cierre",
    feature: "Sugerencia de función",
    safety: "Seguridad y privacidad",
  },
  postComposer: {
    vibes: {
      update: "Actualización",
      sakuga: "Sakuga",
      musik: "Música",
      diskusi: "Debate",
      bts: "Detrás de cámaras",
    },
    templates: {
      rilis: {
        label: "Anuncio de estreno",
        text: "¡Ya salió el episodio más reciente! ¿Qué escena te puso más la piel de gallina? #rilisbaru #anime",
      },
      tanya: {
        label: "Preguntar a los fans",
        text: "¿A quién votas como mejor momento o personaje de esta semana? Comparte tu opinión en los comentarios. #anime",
      },
      sakuga: {
        label: "Enfoque sakuga",
        text: "Análisis fotograma a fotograma de nuestra escena culminante favorita. ¡El detalle del movimiento es increíble! #sakuga",
      },
      bts: {
        label: "Detrás de cámaras",
        text: "Un adelanto del proceso de producción de esta semana antes de la renderización final. #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Confirmado",
      estimated: "Estimado",
      unsupported: "No compatible",
    },
    severity: {
      critical: "Crítico (bloquea la publicación)",
      warning: "Aviso (se puede descartar)",
      informational: "Informativo",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "Apertura cinematográfica horizontal de Tubo Negro",
    clip_synth_session: "Sesión de audio de sintetizador y estudio en vivo",
    clip_elephants_reel: "Carrete de animación mecha y renderizado 3D",
    clip_sakura_concert: "Momento destacado del festival nocturno Kuro Matsuri",
    clip_glacier_expedition: "Documental sobre el océano y el polo ártico",
    clip_vertical_short: "Clip vertical de Shorts de Tubo Negro",
    clip_moon_tycho: "Timelapse HD del cráter lunar Tycho",
    clip_fractal_cube: "Simulación de sombreador de cubo fractal a 60FPS",
    clip_ocean_splash: "Olas del océano a cámara lenta a 120FPS",
    clip_short_cosplay: "Adelanto de disfraz de personaje de Tubo Negro",
    clip_bbb_nest: "Escena animada clásica de mañana",
    clip_kangaroo_wild: "Clip de fauna y naturaleza australiana",
  },
  studioPostingPicks: {
    pick_1: "Festival Kuro Matsuri",
    pick_2: "Clip de animación de estudio",
    pick_3: "Enfoque de corto de sakura",
  },
  studioShortsMode: {
    audioSakuraBeat: "Onda sakura lo-fi",
    backdrops: {
      none: "Sin fondo",
      stage_sakura: "Escenario de festival",
      stage_glacier: "Glaciar nórdico",
      stage_aurora: "Aurora boreal",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Almacenamiento en búfer sin fin",
    playback_stuttering: "Reproducción entrecortada",
    page_hijacking: "Secuestro de página",
    progress_not_working: "La barra de progreso no funciona",
    black_screen: "Pantalla negra",
    av_out_of_sync: "Audio y video desincronizados",
    danmu_not_displayed: "Danmu no se muestra",
    poor_quality: "Mala calidad de video",
  },
  reportReasons: {
    spam: "Spam o contenido engañoso",
    copyright: "Infracción de derechos de autor o resubida",
    harassment: "Discurso de odio o acoso",
    inappropriate: "Contenido para adultos o violencia explícita",
    other: "Otro",
  },
  timelineReactions: {
    hype: "Emoción",
    funny: "Divertido",
    amazed: "Asombrado",
    moved: "Conmovido",
    love: "Me encanta",
    awesome: "Impresionante",
  },
  channelTabs: {
    beranda: "Inicio",
    video: "Videos",
    short: "Shorts",
    live: "En vivo",
    playlist: "Listas de reproducción",
    postingan: "Publicaciones",
  },
  downloadFilterTabs: {
    all: "Todo",
    anime: "Anime",
    original: "Originales",
    mv: "MV y música",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtítulo",
      "60FPS": "60FPS",
      Download: "Descargar",
      PiP: "PiP",
      Akun: "Cuenta",
    },
    categories: {
      Akun: "Cuenta y perfil",
      "Menonton video": "Reproducción y 60FPS",
      "Mengunggah video": "Estudio del creador",
      Komentar: "Comentarios y danmaku",
      "Keamanan & privasi": "Seguridad y privacidad",
      "Masalah teknis": "Errores y técnica",
      Lainnya: "Otro",
    },
    topicSettingsMap: {
      "Pemutaran Video": "Ajustes de reproducción",
      "Aksesibilitas & Tampilan": "Ajustes de accesibilidad",
      "Koleksi & Offline": "Ajustes de descarga",
      "Notifikasi & Ringkasan": "Ajustes de notificaciones",
      "Keamanan & Privasi": "Seguridad y privacidad",
      "Anti-Pelecehan & Keselamatan": "Seguridad de comentarios",
      "Manajemen Waktu & Kesejahteraan": "Bienestar digital",
      "Interaksi & Komunitas": "Ajustes de interacción",
      "Akun & Profil": "Ajustes de cuenta",
      "Langganan & Feed": "Ajustes del feed",
      "Studio Kreator": "Abrir Estudio del creador",
      KuroShorts: "Abrir KuroShorts",
      "Bantuan Teknis": "Ayuda y diagnóstico",
    },
  },
  homeFeedTabs: {
    recommended: "Recomendados",
    popular: "Populares",
    latest: "Más recientes",
    following: "Siguiendo",
  },
  memoriesTimezones: {
    "Asia/Jakarta": "Yakarta (WIB)",
    "Asia/Makassar": "Makasar (WITA)",
    "Asia/Jayapura": "Jayapura (WIT)",
    "Asia/Singapore": "Singapur (SGT)",
    "Asia/Tokyo": "Tokio (JST)",
    "America/Los_Angeles": "Los Ángeles (PT)",
    "America/New_York": "Nueva York (ET)",
    "Europe/London": "Londres (UK)",
    UTC: "UTC",
  },
  notificationFilters: {
    all: "Todo",
    comments: "Comentarios",
    mentions: "Menciones",
    subscriptions: "Siguiendo",
  },
  rewardsTabs: {
    overview: "Registro",
    missions: "Misiones",
    badges: "Insignias",
  },
  seriesWatchlistLabels: {
    watching: "Viendo",
    plan_to_watch: "Planeo ver",
    completed: "Completado",
    dropped: "Abandonado",
  },
  settingsRootSections: {
    account: "Cuenta y bienestar",
    alerts: "Notificaciones y mensajes",
    preferences: "Preferencias y reproducción",
    support: "Ayuda y políticas",
  },
  shopPage: {
    categories: {
      all: "Todo",
      mascot_outfit: "Atuendos",
      avatar_frame: "Marcos",
      profile_theme: "Temas",
      danmaku_style: "Danmaku",
      sticker_pack: "Stickers",
      consumable: "Artículos utilitarios",
    },
    sortOptions: {
      featured: "Destacados",
      price_asc: "Precio bajo",
      price_desc: "Precio alto",
      rarity: "Mayoor rareza",
    },
    mascotExpressions: {
      happy: "Feliz",
      excited: "Emocionado",
      angry: "Enojado",
      sad: "Triste",
      love: "Me encanta",
      winking: "Guiño",
      surprised: "Sorprendido",
      scared: "Asustado",
      sleeping: "Somnoliento",
      "thumbs-up": "Genial",
      costume: "Predeterminado",
    },
    frameBackdrops: {
      void: "Oscuro",
      ocean: "Océano",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video entrecortado o en búfer",
    audioSync: "Audio desincronizado",
    blurry: "Calidad de video borrosa",
    subtitles: "Subtítulos desfasados",
    buttons: "Los botones no responden",
    layout: "Problema de diseño de pantalla",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Subido: Big Buck Bunny 4K 60fps — Película animada de código abierto de Blender.",
      timeAgo: "hace 16 horas",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Subido: Prueba de movimiento rápido 240 FPS y referencia nativa de 120 FPS.",
      timeAgo: "hace 5 horas",
    },
    n3: {
      author: "Para ti",
      title: "Para ti",
      message: "Timelapse de aurora boreal — Cielo verde de auroras boreales 1080p",
      timeAgo: "hace 35 min",
    },
    n4: {
      author: "Para ti",
      title: "Para ti",
      message: "Hyperbubble — Un sintetizador para Navidad [MV oficial HD]",
      timeAgo: "hace 7 horas",
    },
    n5: {
      author: "Recibiste 6 me gusta",
      title: "Recibiste 6 me gusta",
      message: "\"¡El detalle de animación a 60 FPS es súper nítido!\" en Big Buck Bunny 4K",
      timeAgo: "hace 2 horas",
    },
    n6: {
      author: "Sistema de Tubo Negro",
      title: "Actualización de Tubo Negro v1.1.7",
      message: "¡El catálogo de videos 4K y 240 FPS y la compatibilidad multiventana ya están activos!",
      timeAgo: "hace 4 horas",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Respondió a tu comentario: \"Totalmente de acuerdo, ¡la escena del bosque de primavera es impresionante!\"",
      timeAgo: "hace 1 día",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Te mencionó en un comentario: \"@takokuro mira esta demostración a 240 FPS\"",
      timeAgo: "hace 2 días",
    },
    welcome: {
      senderName: "Sistema de Tubo Negro",
      title: "¡Bienvenido a Tubo Negro!",
      message: "Tu cuenta de creador está lista. Explora las funciones del perfil, las estadísticas y sube tu mejor trabajo.",
    },
  },
  simulatedNotifications: {
    justNow: "Ahora mismo",
    uploadSintel: "Subido: ¡Reseña de Sintel 1080p, película abierta de Blender!",
    mentionFractal: "Te mencionó en un comentario: \"@takokuro mira este nuevo fractal 4K a 50fps!\"",
    premiereWildlife: "Se inició el estreno en 4K 60FPS: Documental sobre la fauna mundial",
    likedSynth: "Le gustó tu comentario: \"El sintetizador analógico de Hyperbubble suena increíble\"",
  },
  relativeTime: {
    justNow: "Ahora mismo",
    yesterday: "Ayer",
    lastWeek: "La semana pasada",
    lastMonth: "El mes pasado",
    today: "Hoy",
    secondsAgo: "hace {count} s",
    minutesAgo: "hace {count} min",
    hoursAgo: "hace {count} horas",
    daysAgo: "hace {count} días",
    weeksAgo: "hace {count} semanas",
    monthsAgo: "hace {count} meses",
    yearsAgo: "hace {count} años",
  },
  notificationDigest: {
    forYou: "Para ti",
    receivedLikes: "Recibiste {count} me gusta",
    dailyDigest: "Resumen diario",
    weeklyDigest: "Resumen semanal",
    digestSummary: "Resumen del resumen",
    digestSuffix: "Resumen",
    digestCount: "Resumen {cadence}: {count} actualizaciones",
    updatesFromChannels: "{count} actualizaciones de {channels} canales ({cadence}).",
    noNewUpdates: "No hay actualizaciones nuevas para el resumen {cadence} ({period}).",
    uploadedPrefix: "Subido: ",
    mentionedPrefix: "Te mencionó en un comentario: ",
    repliedPrefix: "Respondió a tu comentario: ",
    likedPrefix: "Le gustó tu comentario: ",
    premierePrefix: "Se inició el estreno en 4K 60FPS: ",
    summaryUpdates: "Tienes {count} actualizaciones en este resumen.",
  },
  eqPresets: {
    flat: "Plano",
    anime_ost: "OST de anime",
    anime_vocals: "Voces de anime",
    voice: "Refuerzo de voz",
    bass_boost: "Refuerzo de graves",
    concert: "Concierto",
    night: "Modo nocturno",
  },
  shortcutActions: {
    play_pause: "Reproducir / Pausar",
    seek_back: "Retroceder",
    seek_forward: "Adelantar",
    mute: "Silenciar audio",
    fullscreen: "Pantalla completa",
    theater: "Modo cine",
    captions: "Subtítulos",
    danmaku: "Activar o desactivar danmaku",
    pip: "Imagen en imagen",
    volume_up: "Subir volumen",
    volume_down: "Bajar volumen",
    help: "Atajos de teclado",
  },
  helpCategories: {
    Semua: "Todo",
    "Aksesibilitas & Tampilan": "Accesibilidad y pantalla",
    "Akun & Profil": "Cuenta y perfil",
    "Anti-Pelecehan & Keselamatan": "Antiacoso y seguridad",
    "Bantuan Teknis": "Ayuda técnica",
    "Interaksi & Komunitas": "Interacción y comunidad",
    "Keamanan & Privasi": "Seguridad y privacidad",
    Klip: "Clips",
    "Klip, Catatan & X-Ray": "Clips, notas y rayos X",
    "Koleksi & Offline": "Biblioteca y sin conexión",
    KuroShorts: "KuroShorts",
    "Langganan & Feed": "Suscripciones y feed",
    "Manajemen Waktu & Kesejahteraan": "Gestión del tiempo y bienestar",
    "Memulai & Navigasi": "Primeros pasos y navegación",
    "Mode Belajar": "Modo de estudio",
    "Mode Belajar, Seri & Circle": "Modo de estudio, series y círculos",
    "My KuroCoin & Monetisasi": "Mi KuroCoin y monetización",
    "Notifikasi & Ringkasan": "Notificaciones y resumen",
    "Pemutaran Video": "Reproducción de video",
    "Pencarian & Personalisasi": "Búsqueda y personalización",
    "Studio Kreator": "Estudio del creador",
  },
  seedUsers: {
    adminBio: "Administrador oficial de la plataforma Tubo Negro. Supervisa la seguridad y estabilidad de la comunidad.",
    creatorBio: "Canal oficial de creador de Tubo Negro. ¡Publica contenido de calidad cada sábado!",
    modBio: "Moderador de la comunidad de Tubo Negro.",
    viewerBio: "Fan incondicional del anime y espectador fiel de Tubo Negro.",
  },
  demoSeed: {
    deletingProgress: "Eliminando documentos de demostración en {collection}...",
    deletingMediaProgress: "Limpiando archivos multimedia en Almacenamiento /demo/...",
    deletingDone: "¡Listo! Se eliminaron {deletedDocs} documentos y {deletedFiles} archivos /demo/.",
    chapterIntro: "Apertura e introducción",
    chapterMain: "Escena principal",
    chapterOutro: "Resumen y cierre",
    danmakuSmooth: "¡La transmisión nativa {quality} • {fps} FPS es súper fluida!",
    danmakuSync: "¡El audio y la imagen están perfectamente sincronizados!",
    pinnedComment: "¡Transmisión oficial de licencia abierta {quality} ({fps} FPS) que se reproduce sin problemas desde el inicio!",
    demoGenerationAborted: "Se canceló la generación de datos de demostración.",
    preparingUsers: "Preparando cuenta de espectador de demostración {index}/{total}: {name}",
    preparingChannels: "Preparando canal de demostración {index}/{total}: {name}",
    preparingVideos: "Preparando video {index}/{total}: {title}...",
    preparingShorts: "Preparando Short {index}/{total}: {title}...",
    preparingBanners: "Preparando banners destacados y lista de reproducción de demostración...",
    fillDone: "¡Listo! {videos} videos de código abierto 16:9 y {shorts} Shorts listos para ver.",
    playlistTitle: "Colección de videos sin derechos de autor: 4K 60fps, 240fps y animación",
    playlistDesc: "Lista de reproducción seleccionada de películas Blender 4K de código abierto, referencias de movimiento a 240 FPS, MV con licencia CC-BY y exploraciones de la naturaleza.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — Película abierta CC-BY",
      b1Subtitle: "Mira la animación 3D de Blender Foundation en Ultra HD 4K 60 FPS o en 360p para ahorrar datos.",
      b2Title: "Zona de música: MV de sintetizador de Hyperbubble y actuaciones CC-BY",
      b2Subtitle: "Disfruta videos musicales oficiales de sintetizador analógico con licencia Creative Commons y audio nítido.",
      b3Title: "Laboratorio de movimiento a 240 FPS y paisajes del mundo en 4K",
      b3Subtitle: "Pon a prueba el reproductor con transmisiones nativas a 240 FPS, fractales 4K a 50 FPS y auroras boreales en Full HD.",
    },
  },
  demoVtt: {
    welcome: "Bienvenido a Tubo Negro: {title}",
    opening: "Secuencia de apertura con encuadre visual nítido y audio equilibrado.",
    mainScene: "Presentación de la escena principal sincronizada con precisión con la reproducción.",
    motionClarity: "Observa la claridad del movimiento, la gradación de color y las transiciones suaves entre escenas.",
    adaptivePlayback: "La reproducción adaptativa mantiene los subtítulos alineados con cada marca de tiempo.",
    switchTracks: "Cambia entre pistas de demostración o traducciones de IA en cualquier momento desde el menú de subtítulos.",
    closing: "Acercándose al segmento de cierre y a los momentos destacados del resumen.",
    thanks: "Gracias por ver {title} en Tubo Negro.",
  },
  stage11Seed: {
    serAzureSynopsis: "La expedición de un explorador oceánico ciberpunk por ruinas de torres hundidas para recuperar fragmentos perdidos de la memoria del mundo.",
    serSakuraSynopsis: "Una serie de anime musical sobre un dúo de productores de sintetizador electrónico que mezclan melodías tradicionales con ritmos modernos.",
    ssnAzure1Synopsis: "El inicio del descenso a la primera zona abisal.",
    ssnAzure2Synopsis: "Enfrentamiento en el núcleo de la torre a 8.000 metros de profundidad.",
    epAz101Title: "Puerta del océano azul",
    epAz101Synopsis: "Kuro abre la primera torre oceánica y descubre una señal vocal misteriosa.",
    epAz102Title: "Ecos en el corredor de cristal",
    epAz102Synopsis: "Primer encuentro con el guardián del corredor submarino.",
    epAz201Title: "Despertar del reactor de neón",
    epAz201Synopsis: "Inicio de la segunda temporada con un nuevo sistema de navegación y desafíos dobles.",
    epSk101Title: "Primera nota en Shibuya",
    epSk101Synopsis: "Actuación debut en el escenario de la azotea al atardecer.",
    relAzEp3Title: "Sinfonía de la corriente profunda",
    relSkEp2Title: "Resonancia de la noche de primavera",
    relAzEp4Title: "Luz al final de la fosa",
    reqJaNote: "Se necesitan subtítulos completos en japonés con la sincronización del diálogo de apertura.",
    reqIdNote: "Doblaje con voz en indonesio para la narración del lore del episodio 2.",
    ievDecisionTitle: "Encrucijada de la torre azul",
    ievDecisionPrompt: "Elige la ruta de inmersión para la siguiente escena:",
    ievChoiceKoridor: "Entrar al corredor de cristal (0:14)",
    ievChoiceReaktor: "Sumergirse en el reactor de neón (0:02)",
    ievQuizTitle: "Cuestionario sobre el lore oceánico",
    ievQuizPrompt: "¿Cuál es la principal fuente de energía dentro de la Torre Azul Profunda?",
    ievQuizExplanation: "El núcleo de resonancia azul mantiene la estabilidad de la presión en las profundidades.",
    ievQuizChoiceA: "Núcleo de resonancia azul",
    ievQuizChoiceB: "Cristal volcánico rojo",
    ievQuizChoiceC: "Turbina de la nube del sur",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Detrás de cámaras del episodio 02 \"Starlight Journey\": la coloración del cielo al atardecer y la iluminación de brillo neón ya entraron en la composición final. ¡Gracias a todos por su paciencia!",
      createdAt: "hace 2 h",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "¡Los degradados de iluminación se ven tan vivos! No puedo esperar al estreno.",
          time: "hace 1 h",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "¿También habrá un análisis detrás de cámaras del equipo de composición?",
          time: "hace 42 min",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "¡Ayúdanos a elegir el especial de fin de mes en Tubo Negro! La opción ganadora entrará directamente en producción con el equipo del estudio la próxima semana.",
      createdAt: "hace 1 d",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — MV remix acústico", votes: 540 },
        { id: "opt2", label: "Sesión de preguntas y respuestas en vivo con el equipo de animación", votes: 315 },
        { id: "opt3", label: "Desglose del rigging de personajes 3D", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "¡Voté por el MV de remix acústico! He tenido el original en repetición.",
          time: "hace 18 h",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "El archivo de música de fondo y tema de apertura de \"Neo Tokyo Dream\" ya está disponible con calidad de audio master directamente en las listas de reproducción del canal.",
      createdAt: "hace 4 d",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "La masterización de graves y los pads ambientales se escuchan cristalinos con auriculares.",
          time: "hace 3 d",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "¡Superamos los 1.000 seguidores junto con la comunidad! Cada comentario, opinión y muestra de apoyo alimenta nuestro compromiso con la calidad de la animación independiente.",
      createdAt: "hace 1 sem",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "¡Felicidades por el hito! Sigan creando para la comunidad de animación.",
          time: "hace 5 d",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Estamos preparando nuevo soporte de subtítulos multilingües para nuestro archivo de episodios clásicos. Dejen abajo cualquier solicitud de idioma o corrección de glosario que quieran que agreguemos.",
      createdAt: "hace 2 sem",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "¡Los subtítulos de doble línea en indonesio y japonés serían súper útiles para estudiar!",
          time: "hace 1 sem",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
    daysShortEn: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
    monthsEn: [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "¡Jejeje~ eso da cosquillas! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "¡Kuro te quiere! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "¡Gracias por acariciarme! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "¡Feliz! (≧▽≦)♡",
      sad: "Triste... (╥﹏╥)",
      scared: "¡Asustado! (⊙д⊙)",
      angry: "¡Enérgico! (ง •̀_•́)ง",
      jealous: "¡Celoso! (¬_¬')",
      love: "¡Lleno de amor! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "¡Súper emocionado! ヽ(>∀<☆)ノ",
      winking: "¡Guiñando! (｡•̀ᴗ-)✧",
      thinking: "Pensando en anime... (￣ω￣;)",
      "thumbs-up": "¡Genial! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Sin efecto", "HUD de Kuro", "Marco de sakura", "Viñeta de estudio"],
  },
  videos: enVideos,
  legal: enLegal,
  zones: enZones,
  settingsSchema: enSettingsSchema,
  helpTopics: enHelpTopics,
  catalogs: enCatalogs,
  services: enServices,
  analytics: enAnalytics,
  ui: enUi,
} as const;

export const enDynamic: Record<string, string> = {
  welcomeUser: "Bienvenido, {username}",
  videosAvailable: "{count} videos disponibles",
  downloadedFile: "Se descargó {fileName}",
  externalLinkWarning: "Estás saliendo de {brand} a un sitio de terceros. Asegúrate de confiar en este dominio antes de ingresar información personal o contraseñas.",
  channelNoVideosInCategory: "No se encontraron videos en \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Visto hace {yearsAgo} año",
  memoriesWatchedYearsAgoOther: "{channelName} • Visto hace {yearsAgo} años",
  memoriesYearsAgoGroupOne: "Hace {yearsAgo} año ({year})",
  memoriesYearsAgoGroupOther: "Hace {yearsAgo} años ({year})",
  memoriesYearsAgoHeaderOne: "Hace {yearsAgo} año • {year}",
  memoriesYearsAgoHeaderOther: "Hace {yearsAgo} años • {year}",
  memoriesItemCountOne: "{count} recuerdo",
  memoriesItemCountOther: "{count} recuerdos",
  wantTo: "¿Quieres {resolvedAction}?",
  stepOf3AccountPersonalization: "Paso {step} de 3: Personalización de la cuenta",
  copiedToClipboard: "{label} copiado al portapapeles",
  views: "{formattedViews} visualizaciones",
  followers: "{formattedSubs} seguidores",
  posts: "Publicaciones de {channelTitle}",
  postsBy: "Publicaciones de {channelTitle}",
  voted: "Votado: {label}",
  inviteCodeCopied: "¡Código de invitación {inviteCode} copiado!",
  approved: "{displayName} aprobado.",
  roleChangedTo: "Rol cambiado a {nextRole}.",
  feedUrlCopied: "URL del feed {format} copiada",
  xmlFileDownloaded: "Archivo XML {format} descargado",
  subscribeRssOrAtomFor: "Suscribirse a RSS o Atom para {targetTitle}",
  rssAtomFeed: "Feed RSS y Atom {targetTitle}",
  totalPublicItems: "Total de elementos públicos: {totalItems}",
  xmlPreview: "Vista previa XML ({format})",
  downloadXml: "Descargar .{format}.xml",
  opmlImportFollowedDuplicateFailed: "Importación OPML: +{subscribedCount} seguidos, {duplicateCount} duplicados, {failedCount} con error",
  xxeAntiSsrfValidationActiveMax: "Validación XXE y anti-SSRF activa • Máx. {value1} esquemas por importación",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} esquemas adicionales superaron el límite de {maxLimit} y se omitieron.",
  confirmImportChannels: "Confirmar importación ({readyCount} canales)",
  importResultSucceededDuplicateFailed: "Resultado de importación: {subscribedCount} con éxito • {duplicateCount} duplicados • {failedCount} con error",
  retryFailedItems: "Reintentar {retryableFailedItemsCount} elementos con error",
  guides: "{helpTopicsCount} guías",
  searchFromHelpGuidesEG: "Buscar entre {helpTopicsCount} guías de ayuda (p. ej., 4K, subtítulos, cuenta, descarga)...",
  tryChangingYourSearchKeywordOr: "Prueba cambiar tu palabra clave de búsqueda o elige otra categoría de los {helpTopicsCount} temas disponibles.",
  showAll: "Mostrar todo ({helpTopicsCount})",
  steps: "{stepsCount} pasos",
  loadMoreRemaining: "Cargar más ({visibleCount} restantes)",
  kidsProfileCreated: "¡Perfil infantil \"{kidsName}\" creado!",
  uploading: "Subiendo {bannerProgress}%",
  links: "{linksCount} enlaces",
  swappedWith: "Se intercambió \"{keyName}\" con \"{conflictLabel}\".",
  shortcutUpdatedTo: "Atajo actualizado a \"{keyName}\"",
  lowContrast1451: "Contraste bajo ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Puntuación de seguridad: {score}/100",
  activeSessions: "Sesiones activas ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Puedes cambiar tu apodo de nuevo en {cooldownDaysLeft} día(s).",
  cooldownNoteD: "Nota de espera: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "¿Guardar fecha de nacimiento como \"{value1}\"?",
  avgMinDaily: "Promedio de {avgMinutes} min al día",
  everyMin: "Cada {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Recibe todas tus notificaciones como resumen diario a las {value1}. Toca para personalizar la hora de entrega.",
  silenceNotificationsDuringTapToCustomize: "Silencia las notificaciones durante {value1} – {value2}. Toca para personalizar la hora.",
  currentBrowserPermission: "Permiso actual del navegador: {notifPerm}",
  browserNotificationPermission: "Permiso de notificaciones del navegador: {res}",
  cleared: "Se borró {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Esto borra miniaturas temporales, caché de búsqueda y cachés de ejecución (~{value1}). Tus descargas sin conexión guardadas y tu inicio de sesión se mantienen intactos.",
  effectiveCapP: "Límite efectivo: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "¿Eliminar {count} video(s) descargado(s) ({value2}) de este dispositivo? Los marcadores en línea y las listas de reproducción se mantienen intactos.",
  feedbackReceivedRefThankYouFor: "Comentarios recibidos (Ref.: {feedbackSubmittedRef}). ¡Gracias por ayudar a mejorar Tubo Negro!",
  updated: "Se actualizó {name}",
  muted: "{authorName} silenciado.",
  blocked: "{authorName} bloqueado.",
  postIn: "Publicar en {circleName}",
  imageAttachments9: "Archivos adjuntos de imagen ({totalImages}/9)",
  pollOptions5: "Opciones de encuesta ({pollOptionsCount}/5)",
  option: "Opción {value1}",
  attachScene: "Adjuntar escena {value1}",
  scene: "Escena {value1}",
  startAt: "Empezar en {formattedTs}",
  experimentStatusUpdated: "Estado del experimento actualizado ({action}).",
  passedWithNoCriticalIssuesWarning: "Aprobado sin problemas críticos ({warning} aviso(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Heurísticas de aspecto, resolución y contraste + superposición y límite de {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "¡Contribución \"{label}\" aprobada y agregada como pista oficial! (+50 EXP para {contributorName})",
  xRayCardApprovedPublished: "Tarjeta X-Ray \"{title}\" aprobada y publicada.",
  editDetails: "Editar detalles {title}",
  play: "Reproducir {title}",
  searchLanguagesEnglishIndonesian: "Buscar en {WORLD_LANGUAGESCount}+ idiomas (inglés, indonesio, 日本語, العربية...)",
  close: "Cerrar {title}",
  videos: "{value1} videos",
  originalVideoLanguageLanguages: "Idioma original del video ({WORLD_LANGUAGESCount}+ idiomas)",
  lyrics: "Letra ({value1})",
  dubbing: "Doblaje {value1}",
  version: "Versión {value1}",
  supports1UpToGlobalLanguages: "Admite más de 1 hasta {WORLD_LANGUAGESCount}+ idiomas globales",
  lyrics_2: "Letra ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ idiomas",
  captionValidationCuesMaxChSec: "Validación de subtítulos: {cuesCount} señales • Máx. {maxCps} car./seg",
  orAutoGenerateAiSubtitlesIn: "O genera automáticamente subtítulos de IA en cualquiera de los {WORLD_LANGUAGESCount}+ idiomas:",
  generateAiSubtitles: "Generar subtítulos de IA ({value1})",
  lines: "{linesCount} líneas",
  previewS: "Vista previa a los {value1} s",
  tipUploadRepeatedlyToAddUp: "Consejo: Sube varias veces para agregar hasta {WORLD_LANGUAGESCount}+ idiomas, o selecciona varios archivos a la vez (sufijos como ",
  tipAddVideoVersionsInUp: "Consejo: Agrega versiones de video en hasta {WORLD_LANGUAGESCount}+ idiomas o sube varios archivos a la vez.",
  attachedTracks: "Pistas adjuntas ({tracksCount})",
  deleteTrack: "Eliminar pista {label}",
  uploadThumbnailsForUpToViewer: "Sube miniaturas para hasta {WORLD_LANGUAGESCount}+ idiomas de espectadores (opcional)",
  uploadYourOwnCustomThumbnailImages: "Sube tus propias imágenes de miniatura personalizadas por idioma (hasta {WORLD_LANGUAGESCount}+ idiomas globales). Las miniaturas en el feed y el reproductor coinciden automáticamente con el idioma de la aplicación o del dispositivo del espectador.",
  addLanguageThumbnailAttached: "Agregar miniatura de idioma ({entriesCount} adjuntas)",
  replaceThumbnailImage: "Reemplazar imagen de miniatura ({selectedLang})",
  thumbnailTranslations: "Traducciones de miniaturas ({entriesCount})",
  replaceImage: "Reemplazar imagen {langCode}",
  deleteThumbnailTranslation: "Eliminar traducción de miniatura {langCode}",
  noActiveWebhookIsSubscribedTo: "Ningún webhook activo está suscrito a {eventType}.",
  webhookSDelivered: "{delivered} webhook(s) entregados.",
  uploading_2: "Subiendo {value1}%...",
  isLiveNow: "¡{hostName} está en vivo ahora!",
  visibilityUpdatedForVideos: "Visibilidad actualizada para {selectedIdsCount} videos",
  zoneUpdatedForVideos: "Zona actualizada para {selectedIdsCount} videos",
  videosDeleted: "{selectedIdsCount} videos eliminados",
  select: "Seleccionar {title}",
  deleteText: "Eliminar {title}",
  commentsOnYourVideos: "Comentarios en Tu Vídeos ({commentsCount})",
  danmakuOnYourVideos: "Danmaku en Tu Vídeos ({danmakuListCount})",
  yourPlaylists: "Tu Listas de reproducción ({playlistsCount})",
  deletePlaylist: "Eliminar lista de reproducción {title}",
  communityPosts: "Comunidad Publicaciones ({postsCount})",
  seriesCreated: "Serie \"{title}\" creó!",
  seasonAdded: "Temporada {nextNum} añadió!",
  seasonTitle: "Temporada {value1} título",
  remixFrom: "Remezcla de {value1}{title}{value3}",
  audioSpeedX: "Audio: {selectedAudioTitle} ({artist}) • Velocidad {speedMultiplier}x",
  remixOf: "Remix de {title}",
  shortsDurationSeconds15To180: "Shorts duration {durationLimitSec} segundos (15 a 180 segundos)",
  uploadIsReadyToEditDetails: "Subir \"{title}\" es listo a editar detalles",
  uploadSPausedTapResumeTo: "{interruptedCount} subir(s) pausó. Tocar Reanudar a continuar se guardó chunks.",
  languageThumbnailReadyToSave: "Idioma miniatura ({langCode}) listo a guardar",
  languageThumbnailsReadyToSave: "{addedCount} idioma miniaturas listo a guardar",
  thumbnailTranslationRemoved: "Miniatura traducción ({langCode}) eliminó",
  playlistCreated: "Lista de reproducción \"{title}\" creó",
  trackAdded: "{type} pista \"{label}\" añadió",
  lyricsTrackSaved: "Letra pista \"{label}\" se guardó!",
  audioDescription: "Audio Descripción {langDisplay}",
  signLanguage: "iniciar sesión Idioma {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} Multilingüe {type} pistas añadió",
  aiSubtitlesGenerated: "IA subtítulos ({label}) generado",
  more: "{value1} (+{value2} más)",
  tags: "Etiquetas ({parsedTagCount})",
  mentioning: "Mentioning {value1}",
  sponsoredBy: "Sponsored por {paidPromotionBrand}",
  multiLanguage: "Multilingüe ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} subtítulos ({value2})",
  tracks: "{audioTracksListCount} pistas ({value2})",
  videos_2: "{videoTracksListCount} vídeos ({value2})",
  languages_2: "{localizedLangCodesCount} idiomas ({value2})",
  chapters: "{chaptersCount} capítulos • {title}",
  cardsEndScreens: "{videoCardsCount} tarjetas • {endScreensCount} terminar pantallas",
  criticalIssuesBlockingPublish: "{criticalCount} critical problemas blocking publicar",
  warnings: "{warningCount} advertencias {value2}",
  cardPublishedToXRay: "Tarjeta \"{title}\" se publicó a X-Ray!",
  endSecondsMaxS: "Terminar (segundos, max {value1}s)",
  activeChapters: "Activo Capítulos ({mergedChaptersCount})",
  communitySuggestions: "Comunidad Sugerencias ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Lista de reproducción \"{title}\" creó & vídeo se guardó!",
  scanWithAPhoneCameraTo: "Escanear con a teléfono cámara a abrir el vídeo directamente{value1}.",
  sendReaction: "Enviar {label} reacción",
  capacityParticipantsMinToTalk: "Capacity {previewCount}/{VOICE_ROOM_MAX_PEERS} participantes (min {VOICE_ROOM_MIN_PEERS} a hablar)",
  microphone: "Micrófono {value1}",
  waitingForOtherParticipantsToJoin: "esperando para otro participantes a unirse (min {VOICE_ROOM_MIN_PEERS} participantes para activo llamar).",
  doneDemoVideosShortsCreated: "Listo! {createdVideos} demo vídeos & {createdShorts} Shorts creó.",
  demoDocsFilesDeleted: "{deletedDocs} demo docs & {deletedFiles} archivos eliminó.",
  feedbackStatusUpdatedTo: "Comentarios estado actualizó a \"{nextStatus}\".",
  videoPublished: "Vídeo \"{title}\" se publicó!",
  olderDemoVideosDetectedPress: "{demoStatus} older demo vídeos detectado. Pulsar ",
  filterShopItems: "Filtro {gShopItemsCount} tienda artículos...",
  unfollowed: "dejado de seguir {channelTitleText}",
  following: "Siguiendo {channelTitleText}",
  playing: "Reproduciendo: {title}",
  playingShort: "Reproduciendo Corto: {title}",
  videoDownloadedPToOfflineLibrary: "Vídeo descargó ({effectivePx}p) a Sin conexión biblioteca!",
  membersOwner: "{membersCount} miembros • #{topicTag} • Propietario: {ownerName}",
  shareAPostIn: "Compartir a publicación en {name}...",
  writeAMessageSlowModeS: "Escribir a enviar mensaje (lento modo {slowModeSec}s)...",
  roomCreated: "Habitación #{name} creó!",
  circleCreated: "Círculo \"{name}\" creó!",
  membersPosts: "{membersCount} miembros • {postsCount} publicaciones • #{topicTag}",
  likeClip: "Gustar clip {title}",
  shareClip: "Compartir clip {title}",
  deleteClip: "Eliminar clip {title}",
  removedFromOfflineStorage: "\"{title}\" eliminó de sin conexión almacenamiento",
  playingAllOfflineVideosVideos: "Reproduciendo todo sin conexión vídeos ({filteredVideosCount} vídeos)",
  offlineSuggestionsMatchingYourQualityPreference: "Sin conexión sugerencias coincidentes tu calidad preferencia ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Todo {videosCount} sin conexión vídeos ({totalUsedFormatted}) va a ser eliminó de local almacenamiento en este dispositivo.",
  noTopicsMatchedTryAnotherKeyword: "Ningún tema coincidió con \"{searchQuery}\". Prueba otra palabra clave, explora todas las guías o usa el formulario de contacto de abajo.",
  browseAllTopics: "Explorar Todo Temas ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Explorar Todo {helpTopicsCount} Tubo Negro Ayudar Guías",
  exploreFullscreenDirectoryWithCategoryFilters: "Explorar pantalla completa directory con {helpCategoriesCount} categoría filtros y instant buscar",
  reportSavedRefThankYou: "Denunciar se guardó (Ref: {submittedTicketRef}). Agradecer tú!",
  guideSteps: "{stepsCount} guía steps",
  step: "Step {step}: {title}",
  relatedTopicsIn: "Temas relacionados en {value1}",
  noNonDemoActivityHistoryYet: "No hay historial de actividad sin demostración todavía en {year}. Mira vídeos originales subidos, crea clips o guarda notas para rellenar automáticamente tu KuroWrapped.",
  versionUpdated: "Versión {value1} · Actualizó {value2}",
  memoriesFromPastYearS: "{totalItems} recuerdos de {groupsCount} past año(s)",
  noMemoriesForYet: "No recuerdos para {monthDayLabel} todavía",
  noMemoriesInThisCategoryFor: "No recuerdos en este categoría para {monthDayLabel}.",
  memoryCardPreview: "memoria Tarjeta Vista previa {year}",
  blocked_2: "{name} bloqueó.",
  notificationsFromMuted: "Notificaciones de \"{author}\" silenciadas",
  channelRuleForUpdated: "Canal rule para {author} actualizó.",
  noNotificationsFoundFor: "No se encontraron notificaciones para \"{searchKeyword}\".",
  muteNotifications: "Silenciar las notificaciones de {author}",
  hiddenVideos: "Oculto Vídeos ({vaultVideoIdsCount})",
  hiddenPlaylists: "Oculto Listas de reproducción ({vaultPlaylistIdsCount})",
  backTo: "Atrás a {backLabel}",
  duetFrom: "dúo de {originalChannelName}",
  comments: "Comentarios ({commentsCount})",
  maximumSourceResolution: "máximo fuente resolución ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Seleccionar vídeo para {label}",
  pause: "Pausar {label}",
  unmute: "Reactivar sonido de {label}",
  speed: "Velocidad {label}",
  mascotAnimation: "MASCOTA Animación {value1}",
  expressionSelected: "Expression seleccionó: {expr}",
  postsDiscussingThisTopic: "{postsCount} publicaciones discussing este tema",
  noPostsYetFor: "No publicaciones todavía para #{cleanTag}",
  beTheFirstToStartA: "Ser el primero a empezar a Debate con #{cleanTag}.",
  limitM: "límite {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Límite diario de {dailyLimitMinutes} minutos alcanzado hoy. Considera tomarte un pequeño descanso.",
  gentleReminderAfterExceedingDailyDuration: "Recordatorio amable tras superar la duración diaria ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kuro Romper Recordatorio ({breakIntervalMinutes} min)",
  switchedTo: "cambiado a @{username} ({role})",
  role: "Rol @{username} -> {newRole}",
  deleteDocument: "Eliminar documento {path}?",
  collectionIsEmpty: "La colección \"{activeCollection}\" está vacía.",
  inbox: "Bandeja de entrada ({emailsCount})",
  invalidTimestampOnLine: "No válido Marca de tiempo en línea \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} lines exceed el lectura velocidad threshold de {maxCpsThreshold} caracteres/sec (max {maxCps} caracteres/sec).",
  aRequestForThisVideoAlready: "A {type} solicitud ({cleanLang}) para este vídeo ya exists en el tablero.",
  thisRequestIsCurrentlyBeingWorked: "Este solicitud es actualmente being trabajó en por {value1}.",
  requestTimedOutAfterMs: "Solicitud timed fuera después {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Attempt límite ({maxAttempts}/{maxAttempts2}) alcanzado — entrega movido a Muerto Letter estado.",
  requiresAtLeastLevelToUnlock: "requiere en menor Nivel {minLevel} a Desbloquear este artículo.",
  accountTemporarilyLockedDueToToo: "Cuenta temporalmente bloqueada debido a demasiados intentos fallidos. Vuelve a intentarlo en {remainingMinutes} minutos.",
  tooManyFailedAttemptsAccountLocked: "También muchos suspendió intentos. Cuenta bloqueó para {LOCKOUT_MINUTES} minutos.",
  incorrectPasswordRemainingAttempts: "Incorrecto contraseña. restantes intentos: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Nombre de usuario @{username} es ya tomado. Por favor elegir otro username.",
  emailIsAlreadyRegisteredPleaseSign: "El correo {email} ya está registrado. Por favor, inicia sesión o usa otro correo.",
  usernameIsAlreadyTaken: "Nombre de usuario @{cleanUsername} es ya tomado.",
  securityPolicyAccessDeniedOn: "[Política de seguridad] Acceso denegado en {colección}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Documento tamaño ({value1} KB) supera el {maxDocumentSizeKb} KB límite",
  roleDoesNotHavePermissionFor: "El rol '{currentRole}' no tiene permiso para la acción '{action}'",
  totpVerificationTemporarilyLockedMinUse: "Verificación TOTP temporalmente bloqueada ({mins} min). Usa un Passkey o Código de recuperación.",
  kurotubeReleaseScheduleForEpisode: "Tubo Negro lanzamiento programación para {seriesTitle} Episodio {episodeNumber}",
  repostedSPost: "Republicó la publicación de @{authorName}",
  officialCommunityForFans: "Oficial comunidad para {cleanName} fans.",
  youAreMutedInThisCircle: "Estás silenciado en este círculo ({mins} min restantes).",
  messageContainsABlockedWordIn: "Enviar mensaje contiene a bloqueó palabra en este Círculo ({value1}).",
  slowModeEnabledSWaitS: "Lento modo activado ({slowModeSec}s). Esperar {waitSec}s más.",
  yourAppealWasApproved: "Tu apelar fue aprobó ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Tu cuenta es actualmente suspended ({value1}). Enviar an apelar en el apelaciones pestaña.",
  pleaseSelectAValidFile: "Selecciona a válido {value1} archivo.",
  invalidTimezone: "No válido zona horaria: {timezone}",
  uploadedBy: "{cleanTitle} — Subió por {title}.",
  commentExceedsTheLevelCharacterLimit: "El comentario supera el límite de caracteres del nivel {realLevel} ({cleanCount}/{maxChars} caracteres). Sube tu nivel de EXP para escribir comentarios más largos.",
  multiPartSeriesParts: "Multi-Part Serie ({partDocsCount} Parts)",
  endTimeSExceedsVideoDuration: "La hora de finalización ({value1}s) supera la duración del vídeo ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Hora range overlaps con {overlappingCount} otro tarjeta(s) ({value2}).",
  viewAllDetails: "Ver todo {totalCount} detalles",
  playingAllVideos: "Reproduciendo todo ({displayedVideosCount} vídeos)",
  videoDownloadedPToOfflineCollection: "Vídeo descargado ({effectivePx}p) a la colección sin conexión.",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} h",
  mAgo: "{mins}m hace",
  hAgo: "{hrs}h hace",
  dAgo: "{days}d hace",
  wAgo: "{weeks}w hace",
  moAgo: "{months}mo hace",
  helloEveryoneWelcomeToTheOfficial: "¡Hola a todos! Bienvenidos al espacio oficial de la comunidad de {channelTitle}. Comparte tus ideas de episodios o temas favoritos aquí.",
  seekS: "Seek -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Desbloqueó",
  all: "Todo ({achievementsCount})",
  unlocked_2: "Desbloqueó ({unlockedCount})",
  unlockedOn: "Desbloqueó en {unlockedDateText}",
  pinToProfileShowcase3: "Pin a Perfil mostrar ({showcasedIdsCount}/3)",
  day: "Día {day}",
  d: "D{day}",
  claimDayReward: "reclamar Día {activeDayNumber} Recompensa",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Vista previa color {hex}",
  missions: "{filteredMissionsCount} Misiones",
  switchedTo_2: "cambiado a {displayName}!",
  switchedToProfile: "cambiado a perfil: {value1}",
  profilesInThisAccount: "Profiles en Este Cuenta ({displayName})",
  kuroRecommends: "Kuro recommends: \"{title}\"!",
  kuroMood: "Kuro mood: {next}",
  activeWatchSessionM: "Activo ver sesión: {value1}m",
  pet: "Pet ({petCount})",
  levelExp: "Nivel {level} EXP",
  enterPinForToUnlock: "Entrar PIN para {displayName} a Desbloquear",
  sLoopReadyToSave: "{durationSec}s loop ({extension}) listo a guardar!",
  sMax5s: "{loopDuration}s (max 5s)",
  recordingLoop: "Grabación Loop... {value1}%",
  recordSLoop: "Grabar {loopDuration}s Loop",
  save: "Guardar {extension}",
  sClipIsReadyToShare: "{spanSec}s clip ({value2} - {value3}) es listo a compartir!",
  imageAttached: "{extBadge} Imagen Adjuntó",
  revealAll: "revelar Todo ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Programó Hora Capsules ({timeCapsulesCount})",
  totalReplies: "Total {totalReplyCount} respuestas",
  contributionSubmittedForCreatorReview: "{trackType} contribución ({language}) se sometió para creador reseña!",
  votedFor: "Votó para \"{title}\"",
  playReel: "Jugar Reel ({playableClipsCount})",
  clipByLikes: "Clip por {creatorName} • {value2} Me gusta",
  step_2: "Step {value1}",
  switchedToInstrumentalTrack: "cambiado a instrumental pista: {label}",
  totalEpisodes: "Total {episodesCount} episodios",
  bookmarkLabelAt: "marcador label en {value1}",
  selectColor: "Seleccionar color {hex}",
  writeMarkdownNoteAtBoldCode: "Escribir Markdown nota en {value1}... (**audaz**, `código`, - lista)",
  qrCodeFor: "QR Código para {title}",
  by: "por {creatorName}",
  showingInfoAt: "mostrando información en {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} información tarjetas a través de este vídeo",
  all_2: "Todo ({publishedCardsCount})",
  kFollowers: "{value1}K seguidores",
  resume: "Reanudar {resumeLabel}",
  watched: "{progressPct}% observó",
  importCompletePlaylistsChannels: "Importar completo: +{importedPlaylists} listas de reproducción, +{res} canales",
  playlistCreated_2: "Lista de reproducción \"{clean}\" creó!",
  releases: "{dayItemsCount} lanzamientos • {value2}",
  noScheduledEpisodesFor: "No programó episodios para {value1}.",
  frameOwnedBonusCoins: " (marco propio: +{value1} bonificación Monedas)",
  dayCheckInCoinsExp: "Día {streakDays} Registro! +{rewardCoins} Monedas, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "misión afirmó! +{rewardCoins} Monedas & +{rewardExp} EXP",
  showcaseUpdated3: "mostrar actualizó ({nextCount}/3)",
  searchResults: "Buscar resultados: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} resultados encontró (a través de título, descripción, etiquetas, y canal nombre)",
  rated10: "Rated {score}/10!",
  watchEp: "Ver Ep {episodeNumber}",
  yourCurrentRating10: "Tu actual valoración: {score}/10",
  purchasedWithVirtualCoins: "Compró \"{name}\" con Virtual Monedas!",
  activated: "Activated \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Colección: {size} / {all} artículos",
  streakShieldXArmed: "Racha Shield: {freezeReserveCount}x Armed",
  activeX: "Activo x{consumableQty}",
  armedX: "Armed x{consumableQty}",
  buyMoreX: "Comprar Más ({consumableQty}x)",
  loadMoreRemaining_2: "Cargar Más ({displayedItemsCount} restantes)",
  sentStickerX: "Se envió la pegatina \"{selectedLabel}\" ({value2}x)",
  ownedX: "propio: {itemQty}x",
  active: "Activo ({badgeTag})",
  useX: "usar ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "You've observó {value1} minutos de Shorts hoy (límite: {tmSettings} min).",
  mobileDataActiveCappedAtP: "móvil datos activo · Capped en {maxResolutionPx}p",
  intervalDEf: "intervalo {value1}d • EF {value2}",
  mViews: "{val}M visualizaciones",
  kViews: "{val}K visualizaciones",
  views_2: "{n} visualizaciones",
  following_2: "Siguiendo {title}!",
  unfollowed_2: "dejado de seguir {title}",
  manage: "Gestionar {title}",
  dailyLimitOfMinReachedMin: "Límite diario de {dailyLimitMinutes} min alcanzado ({todayMinutes} min hoy). Considera tomarte un pequeño descanso.",
  playbackPreferencesRememberedFor: "Reproducción preferencias recordó para {channelName}",
  remotePlaybackReadyTapBelowTo: "Reproducción remota lista ({value1}). Toca abajo para elegir una pantalla de destino.",
  savedOffline: "Guardó sin conexión ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoiler Danmaku oculto • Espectáculo",
  fastReadCps: "Rápido leer • {cueCps} cps",
  skipped: "Omitió {label}",
  resumedFrom: "Reanudó de {value1}",
  sleepTimerSetForMin: "Dormir Temporizador establecer para {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (perfil se guardó; Web Audio EQ activo en local transmisiones)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Subtítulos: {value1}",
  aiSubtitles: "IA Subtítulos: {code}",
  pathMap: "Camino Map ({stepsCount})",
  sendDanmuAt: "Enviar danmu en {value1}...",
  blocked_3: "{authorName} bloqueó",
  muted_2: "{authorName} silenciado",
  clippedByFromOriginalVideo: "Recortado por {creatorName} del vídeo original",
  following_3: "Siguiendo {title}",
  streamingOverCellularPEnableData: "transmisión sobre móvil ({maxResolutionPx}p). Activar Datos guardando en Ajustes a conserve móvil datos.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} mensajes sostuvo para moderador reseña (S10-01).",
  by_2: "por {contributorName}",
  reportTrack: "Denunciar pista {label}",
  allZones: "Todo Zonas ({ZONESCount})",
  topZone: "superior {nameEn} zona",
  zone: "{nameEn} zona",
  seriesInZone: "Serie en {nameEn} zona",
  circlesInZone: "Círculos en {nameEn} zona",
  twoStepVerificationPassedWelcomeBack: "Two-step verificación aprobó. Bienvenido atrás, {displayName}!",
  signedInWithGoogleAs: "firmado en con Google as {displayName}!",
  welcomeBackToKurotube: "Bienvenido atrás a Tubo Negro, {displayName}!",
  clipYouMadeFrom: "Clip tú hecho de {videoTitle}",
  favoriteClipFrom: "Favorito clip de {videoTitle}",
  badgeExp: "Insignia +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Total de {itemsCount} recuerdos guardados en Tubo Negro",
  invalidIanaTimeZoneValidExample: "No válido IANA hora zona: \"{nextTz}\". Válido ejemplo: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} de {author}",
  noNewUpdatesForDigest: "No nuevo actualizaciones para {value1} Resumen ({periodKey}).",
  updatesFromChannels: "{entriesCount} actualizaciones de {size} canales ({value3}).",
  digestUpdates: "{value1} Resumen: {entriesCount} actualizaciones",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m hace",
  hAgo_2: "{diffHour}h hace",
  dAgo_2: "{diffDay}d hace",
  wAgo_2: "{diffWeek}w hace",
  moAgo_2: "{diffMonth}mo hace",
  yAgo: "{diffYear}y hace",
  minsHrs: "{totalMinutes} min ({totalHours} h)",
  daysVideos: "{activeDays} días • {videosCount} vídeos",
  clipsNotes: "{clipsCreatedCount} clips • {notesSavedCount} notas",
  views_3: "{views} visualizaciones",
  mSubscribers: "{val}M suscriptores",
  kSubscribers: "{val}K suscriptores",
  subscribers: "{count} suscriptores",
  formatNotSupportedMedia: "El formato \"{name}\" no es compatible. Usa MP4, WebM, MOV, MKV o M4V.",
  fileZeroBytesMedia: "Archivo \"{name}\" es 0 bytes o corrupto.",
  fileSizeExceedsLimitMedia: "Tamaño de \"{name}\" ({size}) supera el {maxSize} subir límite.",
  fileAlreadyInQueueMedia: "Archivo \"{name}\" con el mismo tamaño es ya en el Cola.",
  etaSecondsLeft: "{secs}s salió",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" ya existe — ¡notas y contexto actualizados!",
  studyVocabSaved: "\"{word}\" guardado en Vocabulario y Tarjetas!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "#1 Campeón",
    msg_12ZoneCategories: "12 zona Categorías",
    adminDashboard: "Administrador Panel",
    adminPanel: "Administrador Panel",
    adminPanelUpload: "Administrador Panel & Subir",
    allCircles: "Todo Círculos →",
    allSeries: "Todo Serie →",
    allZones: "Todo Zonas",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat verificado & respects privacidad opt-out ajustes.",
    backFromSearch: "Atrás de buscar",
    bedtimeMode: "Hora de dormir Modo",
    bottomNavigationError: "Bottom Navegación Error",
    channelProfile: "Canal & Perfil",
    closeIncognitoInfo: "Cercano incógnito información",
    creatorStudio: "Estudio del creador",
    creatorsLikes: "Creadores (Me gusta)",
    creatorsViews: "Creadores (visualizaciones)",
    demoSeederModerationBanners: "Demo Seeder, Moderación & Banners",
    drawerMenuError: "Cajón menú Error",
    exitIncognitoMode: "Salir incógnito Modo",
    exitedIncognitoMode: "Salió incógnito Modo",
    explore: "Explorar",
    explore12CuratedContentCategoriesTop: "Explorar 12 seleccionado contenido categorías & superior leaderboards.",
    failedToLoadPage: "No se pudo cargar la página",
    gamificationOverlayError: "Gamification Overlay Error",
    guest: "Invitado",
    guestMode: "Modo invitado",
    headerError: "Header Error",
    incognito: "incógnito",
    incognitoModeActive: "incógnito Modo Activo",
    incognitoModeStatus: "incógnito Modo Estado",
    introSplashError: "Intro Splash Error",
    kurotubeAnimeMusicCreativeVideo: "Tubo Negro — Anime, Música & Creativo Vídeo",
    kurotubeHome: "Tubo Negro Inicio",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Local datos & enviar correo inspector",
    mainNavigation: "principal Navegación",
    manageVideosBranding: "Gestionar vídeos & branding",
    memories: "recuerdos",
    messages: "Mensajes",
    miniplayerError: "mini reproductor Error",
    monthly: "Mensual",
    mostCommented: "Mayoría Comentó",
    multiAccountKidsProfile: "Multicuenta y perfil infantil",
    myNotes: "Mi Notas",
    navigationDrawer: "Navegación Cajón",
    noVerifiedLeaderboardEntriesForThis: "No verificado leaderboard entradas para este filtro todavía.",
    noVideosAvailableToRankIn: "No vídeos disponible a rango en este categoría todavía.",
    noVideosFoundInThisSub: "No se encontró vídeos en este sub-category todavía.",
    openMessages: "Abrir Mensajes",
    openNavigationDrawer: "Abrir Navegación Cajón",
    openNotifications: "Abrir Notificaciones",
    openZone: "Abrir zona",
    privacySettings: "Privacidad Ajustes",
    profile: "Perfil",
    rankings: "Rankings",
    releaseSchedule: "Horario de publicación",
    removeHistory: "Eliminar historial",
    searchHistory: "Historial de búsqueda",
    searchSuggestions: "Sugerencias de búsqueda",
    skipToMainContent: "Omitir a principal contenido",
    subCategories: "sub-categories",
    switchText: "Cambiar",
    system: "Sistema",
    timeManagement: "Gestión del tiempo",
    topVideos: "superior Vídeos",
    topZoneSeries: "superior zona Serie",
    trackContributions: "Pista contribuciones",
    trackTopScoringVideosAcrossAll: "Pista superior scoring vídeos a través de todo 12 Zonas",
    trendingSearches: "Tendencias Searches",
    uploadAiSubtitlesAnalytics: "Subir, IA subtítulos & analíticas",
    userProfileMenu: "Usuario Perfil menú",
    videosFound: "vídeos encontró",
    viewHub: "Ver centro",
    viewWeeklyTopRankings: "Ver Semanal superior Rankings",
    viewersExp: "Espectadores (EXP)",
    youHaveSignedOutOfYour: "Tienes firmado fuera de tu cuenta.",
    yourCollection: "Tu colección",
    zonesRankings: "Zonas & Rankings",
  },
  settings: {
    current: "(actual)",
    msg_2faSessionsPin: "2FA, sesiones, PIN",
    msg_48DigitPin: "4–8 dígito PIN",
    msg_5BandCustomEqualizerDb: "5-Banda Personalizado Equalizer (dB)",
    msg_6DigitCode: "6-dígito código",
    msg_7Days: "7 Días",
    msg_7DayWatchActivity: "7-Día Ver Actividad",
    aboutAiDubbing: "Sobre IA Doblaje",
    aboutAiTranslation: "Sobre IA Traducción",
    aboutKurotube: "Acerca de Tubo Negro",
    accentColor: "Accent Color",
    accessibility: "Accesibilidad",
    accessibilityPlayer: "Accesibilidad jugador",
    accountSubProfiles: "Cuenta & Sub-Profiles",
    accountWellbeing: "Cuenta y bienestar",
    accountDataExported: "Cuenta datos exportado",
    accountSecurity: "Seguridad de la cuenta",
    accountSecurityNotification: "Cuenta seguridad notificación",
    accountUnblocked: "Cuenta unblocked",
    activeDaysVideos: "Activo Días & Vídeos",
    activeMode: "Activo modo:",
    activityOnMyChannel: "Actividad en mi canal",
    activityOnMyComments: "Actividad en mi comentarios",
    add: "Añadir",
    addAShortBio: "Añade un corto biografía...",
    addBlockedKeyword: "Añadir bloqueó palabra clave...",
    addPasskey: "Añadir Passkey",
    addToVault: "Añadir a Vault",
    admin: "Administrador",
    advancedSettings: "Avanzado Ajustes",
    advancedSettingsHdrFps: "Avanzado Ajustes (HDR & FPS)",
    after10Seconds: "Después 10 segundos",
    after30Seconds: "Después 30 segundos",
    after5Seconds: "Después 5 segundos",
    afterAddingMessagesContainingBlockedWords: "Después adding, mensajes containing bloqueó palabras va a no más tiempo ser aceptó",
    afterEnablingMessagesFromNonFollowers: "Después enabling, mensajes de non-followers va a ser dobló en el non-follower mensajes carpeta",
    afterEnablingOnlyReceivePrivateMessages: "Después de activarlo, solo recibirás mensajes privados, danmu y comentarios de los usuarios que sigues, y dejarás de recibir menciones @.",
    afterTurningOffTheAppHomepage: "Después turning apagado, el Aplicación homepage va a no más tiempo mostrar numeric recordatorios.",
    aiTranslation: "Traducción con IA",
    all: "Todo",
    allBlockedAccountsUnblocked: "Todo bloqueó cuentas unblocked",
    allNotes: "Todo Notas",
    allOfflineDownloadsDeleted: "Todo sin conexión descargas eliminó.",
    allResolutions: "Todo Resolutions",
    allVideosAreAlreadyInThe: "Todo vídeos son ya en el Vault.",
    allowTimelineReactionsAndStickerResponses: "permitir Línea de tiempo reacciones y pegatina responses en tu comentarios",
    alwaysAutoPlay: "Siempre reproducción automática",
    alwaysShowCaptionsWhenAvailable: "Siempre espectáculo captions cuando disponible",
    alwaysTranslatePosts: "Siempre translate publicaciones",
    alwaysZoomSoThatVideosFill: "Siempre zoom así ese vídeos rellenar el pantalla en full pantalla",
    animeDramaUpdateReminders: "Recordatorios de actualizaciones de anime/drama",
    antiHarassmentInteraction: "Antiacoso & Interacción",
    appSharingPreferences: "Aplicación & Compartiendo Preferencias",
    appLanguage: "Aplicación Idioma",
    appLockPin: "Aplicación Cerradura PIN",
    appLockPinSaved: "Aplicación Cerradura PIN se guardó",
    appearanceThemeStudio: "Apariencia & Tema Estudio",
    appliesToDoubleTapLeftRight: "Applies a double-tap salió/correcto gestures y Teclado seek arrows (5–60 segundos).",
    applyForCertification: "Aplicar para certificación",
    asc: "Asc",
    aspectRatio: "Aspect Ratio",
    attachDiagnosticLogSummary: "adjuntar diagnostic registro resumen",
    attachScreenshot: "adjuntar Captura",
    attachedScreenshotPreview: "Adjuntó Captura vista previa",
    audioSoundEffects: "Audio & Sonido Efectos",
    audioDescription: "Audio Descripción",
    audioMode: "Audio Modo",
    audioQuality: "Audio calidad",
    audioOnlyBandwidthMode: "Audio-Only Bandwidth Modo",
    auditEntries: "auditoría entradas",
    autoHighQualityOnWiFi: "Automático (Alto calidad en Wi-Fi, normal en móvil datos)",
    autoFpsWatchdogGuard: "Automático FPS Watchdog Guardia",
    autoFixContrast: "Auto-fix Contraste",
    autoFullscreenOnVideoPage: "Auto-fullscreen en vídeo page",
    autoFullscreenPlaybackOnVideoPage: "Auto-fullscreen reproducción en vídeo page",
    autoPlayNext: "reproducción automática Siguiente",
    autoPlayOnVideoPage: "reproducción automática en vídeo page",
    autoPlaySingleColumnVideosIn: "reproducción automática single-column vídeos en dinámico/actividad pages",
    autoPlayUnderMobileData: "reproducción automática debajo de móvil datos",
    autoPrepareInstallationPackagesOnWi: "Preparar automáticamente paquetes de instalación con Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "automáticamente adjusts ajustes a guardar móvil datos",
    automaticallyOpensAMiniWindowWhen: "Abre automáticamente una mini ventana cuando sales de la aplicación para continuar reproduciendo vídeos/transmisiones en vivo",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Traduce automáticamente los títulos de vídeo, descripciones y publicaciones a tu Idioma de la aplicación elegido cuando sea compatible.",
    autoplayNextVideo: "Reproducción automática siguiente vídeo",
    autoplaySettings: "Reproducción automática Ajustes",
    availableStorage: "Disponible almacenamiento",
    availableStorageUsed: "Disponible almacenamiento usado",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar cropped y actualizó",
    avatarRemoved: "Avatar eliminó",
    back: "Atrás",
    backToHelpPolicy: "Atrás a Ayudar & Política",
    backToResolution: "Atrás a resolución",
    backToSettings: "Atrás a ajustes",
    backToSettings_2: "Atrás a Ajustes",
    backgroundPlay: "Reproducción en segundo plano",
    backgroundPlayback: "Fondo Reproducción",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Hora de dormir Modo (Tenue UI & Pausar Reproducción automática)",
    bedtimeScheduleSaved: "Hora de dormir programación se guardó",
    bedtimeSnoozedFor10Minutes: "Hora de dormir snoozed para 10 minutos",
    bilingualSubtitles: "Bilingual Subtítulos",
    bio: "biografía",
    bioSaved: "biografía se guardó",
    blocked: "Bloqueó",
    blocklist: "Lista de bloqueo",
    blueYellowFilter: "Azul/Amarillo filtro",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Desenfoque episodio spoilers & Danmaku trama leaks automáticamente.",
    breakTimeLimits: "Romper & hora límites",
    breakReminderInterval: "Romper recordatorio intervalo",
    breakReminderUpdated: "Romper recordatorio actualizó",
    buildLoyaltyPointsDuringBroadcastsTo: "Construir loyalty puntos durante broadcasts a climb el canal supporter tablero y espectáculo nivel Insignias. Disabling este hides tu rango y desbloqueó Insignias.",
    bypassesDnd: "Bypasses Dnd",
    cacheDownloads: "Cache & descargas",
    cancel: "Cancelar",
    canvasIsUnavailable: "Canvas no es disponible.",
    captionFileContentIsEmpty: "Subtítulo archivo contenido es vacío.",
    captionFontSize: "Subtítulo Font Tamaño",
    capture: "Captura",
    castExternalPlayback: "Fundió & External Reproducción",
    castToTvExternalDisplay: "Fundió a TV / External mostrar",
    category: "Categoría",
    centerOfImage: "Center de imagen",
    certificationRequestSubmittedForReview: "certificación solicitud se sometió para reseña.",
    changePassword: "Cambiar contraseña",
    channel: "Canal",
    channelSettings: "Canal ajustes",
    charging: "Charging",
    chartRange: "Gráfico range",
    chatMessages: "Chat mensajes",
    checkForUpdates: "Comprobar para actualizaciones",
    checkingAppLockStatus: "Comprobando el estado del Bloqueo de aplicación...",
    chooseDemoDubbingEmbeddedAudioTrack: "Elige el doblaje demo (pista de audio integrada) o el doblaje con IA (voz traducida en vivo). La selección de doblaje nunca altera los ajustes de subtítulos.",
    choosePhoto: "Elegir Foto",
    clearCache: "Borrar caché",
    clearStorageSpace: "Liberar espacio de almacenamiento",
    clip: "Clip",
    clipboardAutoJump: "Salto automático desde el portapapeles",
    clipsNotes: "Clips & Notas",
    close: "Cercano",
    closeOpenModalOrMenu: "Cercano abrir modal o menú",
    collapseUnfollowedUserMessages: "contraer dejado de seguir usuario mensajes",
    collectSteadyAccountExpBonusesWhile: "Recoge bonificaciones constantes de EXP de la cuenta mientras ves transmisiones activas de Tubo Negro.",
    colorBookmarks: "Color marcadores",
    colorFilters: "Color Filtros",
    colorTheme: "Color Tema",
    comment: "Comentario",
    communityChaptersSkip: "Comunidad Capítulos & Omitir",
    communityGuidelines: "Normas de la comunidad",
    compact: "Compact",
    completedKurotubeProfileNickname: "Completado Tubo Negro perfil & Apodo",
    confirm: "Confirmar",
    confirmDateOfBirth: "Confirmar Fecha de Birth",
    contactEmailOptional: "Contacto Enviar correo (opcional)",
    contacts: "Contacts",
    contentRecommendation: "Contenido Recomendación",
    continueAudioWhenSwitchingTabsMinimizing: "Continuar audio al cambiar de pestañas/minimizar",
    continuePlayingVideoAudioWhenThe: "Continuar reproduciendo vídeo audio cuando el pantalla es bloqueó o el aplicación es en el fondo",
    continuousCare: "Continuous Care",
    copied: "Copiado",
    copyLink: "Copiar enlace",
    copyLinkForExternalPlayer: "Copia Enlace para External Jugador",
    copyVideoLink: "Copia Vídeo Enlace",
    cornerCompanionBuddy: "Esquina Companion Buddy",
    couldNotAccessClipboard: "Podría no acceso portapapeles.",
    couldNotCheckUpdatesRightNow: "Podría no comprobar actualizaciones correcto ahora.",
    creator: "Creador",
    creatorAssistant: "Creador Asistente",
    cropProfileAvatar: "Crop Perfil Avatar",
    currentPassword: "actual contraseña",
    currentlyActive: "actualmente Activo",
    custom: "Personalizado",
    customMinutes: "personalizado minutos",
    customMinutes1600: "Personalizado minutos (1–600):",
    customSpeed: "Personalizado Velocidad",
    custom_2: "Personalizado:",
    customizePlaybackKeysAnytimeUnderSettings: "personalizar reproducción claves en cualquier momento debajo de Ajustes → Reproducción → Jugador.",
    customizeQuietSoundsWindow: "personalizar Tranquilo Sounds Ventana",
    customizeScheduledDigestTime: "personalizar Programó Resumen Hora",
    dailyDeliveryTime: "Diario Entrega Hora",
    dailyLimit: "Diario límite",
    dailyLimitDuration: "Diario límite duration",
    dailyLimitSettingsSaved: "Diario límite ajustes se guardó",
    dailyWatchLimit: "Diario Ver límite",
    danmakuOpacity: "Danmaku Opacity",
    danmuQuickSelectFeature: "Danmu Rápido Seleccionar Función",
    danmuSettings: "Danmu Ajustes",
    danmuToggleStatusChangesWillSync: "Danmu alternar estado cambios va a sincronizar a todo vídeos en este dispositivo",
    dataMonitoringControl: "Datos monitoring & control",
    dataSavingMode: "Datos guardando modo",
    dateOfBirth: "Fecha de nacimiento",
    dateOfBirthUpdated: "Fecha de nacimiento actualizó",
    day: "Día",
    defaultImageQuality: "Predeterminado Imagen Calidad",
    defaultKidsProfileRatingLimit: "Predeterminado Niños Perfil Valoración límite",
    defaultPipSize: "Predeterminado PiP tamaño",
    defaultPlaybackSpeed: "Predeterminado Reproducción Velocidad",
    defaultSettings: "Predeterminado ajustes",
    deleteAllDownloads: "Eliminar todo descargas",
    deleteAllDownloads_2: "Eliminar Todo Descargas?",
    deleteNote: "Eliminar nota",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Describe qué happened o qué tú sugerir...",
    details: "Detalles",
    deuteranopiaGreenWeak: "Deuteranopia (Green-Weak)",
    deviceLabel: "Dispositivo label",
    deviceNotificationSettings: "Dispositivo Notificación Ajustes",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot copiado a portapapeles.",
    digest: "Resumen",
    digestGenerated: "Resumen generado",
    digitalWellbeing: "Bienestar digital",
    directMessageReadReceipts: "directo Enviar mensaje Leer Receipts",
    directMessageSmartFilter: "directo Enviar mensaje Inteligente Filtro",
    disable: "Desactivar",
    disableSoundsVibrations: "Desactivar sounds & vibrations",
    disableTotp: "Desactivar TOTP",
    disabled: "Desactivado",
    dismiss: "descartar",
    dismissNotification: "descartar notificación",
    display: "mostrar",
    displayAccessibilityControlsInThePlayer: "mostrar Accesibilidad controles en el jugador",
    displayArea: "mostrar Area",
    displayQuickMediaPlaybackStatusIn: "mostrar rápido multimedia reproducción estado en el notificación barra.",
    doNotDisturb: "No molestar",
    doNotRemind: "Hacer No recordar",
    done: "Listo",
    doubleClickThePipToAdjust: "Double-clic el PiP a adjust su tamaño",
    doubleTapToSeek: "Double-tap a seek",
    download: "Descargar",
    downloadHelp: "Descargar ayudar",
    downloadOverWiFiOnly: "Descargar sobre Wi-Fi solo",
    downloadQuality: "Descargar calidad",
    downloadVideosToSdCard: "Descargar vídeos a SD tarjeta",
    dynamicRangeSdrHdr: "dinámico Range (SDR / HDR)",
    editPlayer: "Editar Jugador",
    editShortcuts: "Editar atajos",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Activar Aplicación Cerradura PIN Primero",
    enableBedtimeSchedule: "Activar Hora de dormir programación",
    enableBreakReminder: "Activar romper recordatorio",
    enableClickableSubtitlesForFeedback: "Activar clickable subtítulos para comentarios",
    enableDailyLimit: "Activar diario límite",
    enableDanmu: "Activar Danmu",
    enableEnhancedSecurity: "Activar Mejoró Seguridad",
    enableGyroscopeRotation: "Activar gyroscope rotation",
    enableHttpsPlayback: "Activar HTTPS Reproducción",
    enableKeywordFilter: "Activar palabra clave filtro",
    enableLiveDanmakuByDefault: "Activar vivir Danmaku por predeterminado",
    enableToMoveSubtitles: "Activar a mover subtítulos",
    enableWebPush: "Activar Web Push",
    enabled: "Activado",
    endOfEpisode: "Terminar de episodio",
    endOfEps: "Terminar de Eps",
    endTime: "Terminar Hora",
    endTimeHhMm: "Terminar Hora (HH:MM)",
    enhancedStageWidthClarity: "Mejoró escenario width & clarity",
    enterAppLockPin: "Entrar Aplicación Cerradura PIN",
    enterParentalAppLockPin: "Entrar Parental / Aplicación Cerradura PIN",
    enterYourAppLockPin: "Introduce tu Aplicación Cerradura PIN...",
    episodes: "Episodios",
    equalizerPreset: "Equalizer Preset",
    error: "Error",
    everyone: "Everyone",
    exportJson: "Exportar JSON",
    exportOpml: "Exportar OPML",
    externalAutoPip: "External Automático PiP",
    eyeProtectionMode: "Eye protección Modo",
    failedProcessingAvatarImage: "Suspendió procesando avatar imagen.",
    failedSubmittingFeedback: "Suspendió submitting comentarios.",
    failedToGenerateKurowrappedCard: "No se pudo generar KuroWrapped tarjeta.",
    failedToVerifyPin: "No se pudo verificar PIN.",
    fast: "Rápido",
    favoriteCreators: "Favorito Creadores",
    feedbackCategory: "Comentarios categoría",
    feedbackSavedAdminsCanReviewIt: "Comentarios se guardó! administradores puede reseña ello en Administrador Panel.",
    female: "Femenino",
    fill: "rellenar",
    filterHoldSuspiciousMessages: "Filtro & sostener suspicious mensajes",
    filterBlockedUsers: "Filtro bloqueó usuarios",
    filterBlockedUsers_2: "Filtro bloqueó usuarios...",
    filterOpenSourceLicenses: "Filtro open-fuente licenses",
    filterPackages: "Filtro packages...",
    findAnswersToYourQuestionsAbout: "Encontrar responde a tu preguntas sobre downloading vídeos",
    fineTuneSpeed01x80x: "Fine-tune Velocidad (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Se concentró mid-range dialogue clarity",
    followed: "Siguió",
    followedUsers: "Siguió Usuarios",
    followingNotifications: "Siguiendo notificaciones",
    fontSize: "Tamaño de fuente",
    forColorBlindness: "Para color-blindness",
    forConsistentSecurityPrivateVaultShares: "Por seguridad, la Bóveda privada comparte tu PIN de bloqueo de la aplicación; no hay un PIN independiente. Activa el PIN de bloqueo de la aplicación en Ajustes de cuenta y seguridad antes de abrir la Bóveda.",
    frameRateFps: "marco tasa (FPS)",
    free: "gratis",
    full: "Full",
    fullShareTimestampQrEmbed: "Full Compartir, Marca de tiempo QR & incrustar",
    gender: "Género",
    generateDigestNow: "Generar Resumen Ahora",
    gotIt: "Obtuvo ello",
    grayscale: "Grayscale",
    greenRedFilter: "Verde/Rojo filtro",
    half: "Half",
    helpCenterFaq: "Ayudar Center (Preguntas frecuentes)",
    hideGuide: "Ocultar \"?\" Guía",
    hideFineTune01x80x: "Ocultar Fine-tune (0.1x–8.0x)",
    hidePlayerControls: "Ocultar jugador controles",
    high: "Alto",
    historyAutoDelete: "Historial Auto-Delete",
    homepageAutoPlay: "Homepage reproducción automática",
    horizontal: "Horizontal",
    ignore: "Ignore",
    imageWatermarkSettings: "Imagen Marca de agua ajustes",
    importOpml: "Importar OPML",
    inReview: "En Reseña",
    inAppMini: "en la aplicación Mini",
    inAppNotificationBanner: "en la aplicación notificación banner",
    inAppTopBannerReminders: "en la aplicación superior banner recordatorios",
    inPlayerShortcutCheatSheet: "Hoja de referencia de atajos en el reproductor",
    incognitoActive: "incógnito activo",
    incognitoBrowsingMode: "incógnito Browsing Modo",
    incorrectAppLockPin: "Incorrecto Aplicación Cerradura PIN.",
    incorrectPinOrDoesNotMatch: "Incorrecto PIN o hace no partido Aplicación Cerradura.",
    incorrectPin: "Incorrecto PIN.",
    informationCenter: "Centro de información",
    installKurotubeApp: "Instalar Tubo Negro Aplicación",
    interactionNotification: "Interacción Notificación",
    interactionNotifications: "Interacción Notificaciones",
    internalAutoPip: "Internal Automático PiP",
    invalidCode: "No válido código",
    invalidDate: "No válido fecha",
    ipLocationDisplay: "IP Ubicación mostrar",
    issueDescription: "Problema Descripción",
    keepEnabled: "Mantener Activado",
    keepLikedVideosPrivate: "Mantener gustó vídeos privado",
    keepSavedPlaylistsPrivate: "Mantener se guardó listas de reproducción privado",
    keepSubscriptionsPrivate: "Mantener Suscripciones privado",
    keyboardShortcuts: "Atajos de teclado",
    kidsProfileWeeklyReport: "Niños Perfil Semanal Denunciar",
    kurotubeRealStatsNoDemoData: "Tubo Negro • Estadísticas reales (sin datos demo)",
    kurotubeCertification: "Tubo Negro certificación",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "La certificación de Tubo Negro confirma creadores auténticos, canales originales y socios de confianza.",
    kurotubeLinkDetected: "Tubo Negro enlace detectado",
    kurotubeLocked: "Tubo Negro Bloqueó",
    kurotubeViewer: "Tubo Negro Espectador",
    language: "Idioma",
    large: "Grande",
    largeSubtitles: "Grande Subtítulos",
    last7Days: "Último 7 días",
    layoutDensity: "Diseño Density",
    legalHelpAppInfo: "Legal, Ayudar & Aplicación Información",
    like: "Gustar",
    likes: "Me gusta",
    listLoop: "lista loop",
    liveChat: "Vivir chat",
    liveGiftStickerHighlights: "Regalos en vivo y destacados de pegatinas",
    liveSensorActive: "Vivir Sensor Activo",
    liveWatchExpBonus: "Vivir ver EXP bonificación",
    loadingYourSavedPreferences: "Cargando tu se guardó preferencias...",
    lock: "Cerradura",
    lockNow: "Cerradura Ahora",
    longPressToSpeedUp: "Largo pulsar a velocidad arriba",
    loopPlayback: "Loop reproducción",
    low: "Bajo",
    male: "Masculino",
    manageNotificationDeliveryForEachSubscribed: "Gestionar notificación entrega para cada se suscribió canal.",
    manageSubProfilesAccount: "Gestionar Sub-Profiles & Cuenta",
    manualBedtimeModeTurnedOff: "Manual Hora de dormir Modo girado apagado",
    markerColor: "marcador color:",
    masterSwitchForReceivingNotifications: "Master cambiar para receiving notificaciones",
    maxAvatarSizeIs5Mb: "Max avatar tamaño es 5 MB.",
    medium: "Medium",
    mentions: "Menciones",
    messageBlocklistKeywords: "Enviar mensaje Lista de bloqueo Palabras clave",
    messageReceptionSettings: "Enviar mensaje Reception Ajustes",
    min: "min",
    minDay: "min/día",
    minutes: "minutos",
    minutes_2: "Minutos",
    mirrorFlip: "Espejo Flip",
    mobileDataUsageReminder: "móvil datos uso recordatorio",
    morePlaybackSettings: "Más reproducción ajustes",
    motionAnimations: "movimiento & Animations",
    motionActive: "movimiento Activo",
    mutedPlaybackInFeedsOverWi: "Silenciado reproducción en feeds sobre Wi-Fi solo",
    never: "Nunca",
    neverMind: "Nunca Mente",
    newBadges: "Nuevo Insignias",
    newFollowers: "Nuevos seguidores",
    newPasswordMin8Chars: "Nuevo contraseña (min 8 caracteres)",
    newVersionAvailable: "Nuevo versión disponible",
    nickname: "Apodo",
    nicknameMustBe224Characters: "Apodo debe ser 2–24 personajes.",
    nicknameSaved: "Apodo se guardó",
    no: "No",
    noAdditionalPlaylistsAvailable: "No adicional listas de reproducción disponible.",
    noBlockedAccountsYet: "No bloqueó cuentas todavía.",
    noKidsProfileConfiguredYetCreate: "Aún no hay ningún perfil infantil configurado. Crea un subperfil infantil en la página de perfil para supervisar los informes semanales específicos para niños.",
    noLoop: "No loop",
    noMatchingSettingsFound: "No se encontró coincidentes ajustes.",
    noNotesOrBookmarksSavedYet: "No notas o marcadores se guardó todavía.",
    noPlaylistsInsidePrivateVaultYet: "No listas de reproducción dentro de Privado Vault todavía.",
    noRealActivityYet: "Aún no hay actividad real",
    noValidWebvttSrtTimestampCues: "No se encontró válido WebVTT/SRT Marca de tiempo cues (formato: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "No vídeos dentro de Privado Vault todavía.",
    nonBinary: "Non-binary",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Menos datos, faster cargando)",
    notInterested: "No me interesa",
    notesMarkdown: "Notas (Markdown)",
    notesBookmarks: "Notas & marcadores",
    notifications: "Notificaciones",
    notifyMeAboutActivityFromThe: "notificar me sobre actividad de el canales I'm se suscribió a",
    notifyMeAboutCommentsAndOther: "notificar me sobre comentarios y otro actividad en mi canal o vídeos",
    notifyMeAboutRepliesLikesAnd: "notificar me sobre respuestas, Me gusta, y otro actividad en mi comentarios, y actividad en mi publicaciones en otro canales",
    notifyMeOfNewProductUpdates: "notificar me de nuevo producto actualizaciones y anuncios",
    notifyMeOfPromotionalContentAnd: "Avísame sobre contenido promocional y ofertas, como ventajas solo para miembros",
    notifyMeOfSuggestedPostsFor: "notificar me de sugirió publicaciones para mi canal",
    notifyMeOfVideosIMight: "notificar me de vídeos I podría gustar basado en qué I ver",
    notifyMeWhenIReceiveA: "notificar me cuando I recibir a nuevo insignia",
    notifyMeWhenOthersMentionMy: "notificar me cuando otros mencionar mi canal",
    notifyMeWhenOthersShareRemix: "notificar me cuando otros compartir, remix, o respond a mi contenido en su canales",
    notifyMeWithRecommendedTrendsAnd: "notificar me con recomendó trends y ways a crear",
    nowPlaying: "Ahora reproduciendo",
    off: "Apagado",
    offerAQuickPromptToOpen: "Oferta a rápido aviso a abrir Tubo Negro vídeo enlaces detectado en tu portapapeles.",
    offlineStorage: "Sin conexión almacenamiento",
    onAndroidThisActionLaunchesOs: "En Android, este acción launches OS Aplicación Notificación Ajustes directamente. En a web navegador, solicitud permiso debajo de o usar site ajustes.",
    onVaultItemsAreHiddenFrom: "En: Vault artículos son oculto de Inicio, Buscar, Historial, Listas de reproducción, Subtítulo Index & mini reproductor.",
    onceEnabledYourCommentsAndReplies: "Una vez activado, tu comentarios y respuestas en el comentario section va a mostrar tu IP Ubicación",
    oneClickAntiHarassment: "One-clic Antiacoso",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Solo descargar sobre Wi-Fi y unrestricted móvil datos",
    opacity: "Opacity",
    open: "Abrir",
    openCreatorStudio: "Abrir Estudio del creador",
    openKeyboardShortcuts: "Abrir Teclado atajos",
    openKidsWeeklyReportWellbeing: "Abrir Niños Semanal Denunciar & Bienestar",
    openPrivateVault: "Abrir Privado Vault",
    openStudyModeBilingualAudioSubs: "Abrir Estudiar Modo (Bilingual Audio/Subs)",
    openSourceLicenses: "Open-fuente Licenses",
    opensAMiniWindowWhenNavigating: "Opens a mini ventana cuando navigating a otro en la aplicación pages a continuar vídeo reproducción",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt fuera de público leaderboards",
    originalBalancedAudioOutput: "Salida de audio equilibrada original",
    other: "Otro",
    otherNotifications: "Otro Notificaciones",
    otherSettings: "Otros ajustes",
    otherSubscriptionScheduledReminders: "Otro suscripción/programó recordatorios",
    othersReusingMyContent: "Otros reusing mi contenido",
    parentalControlsKidsMode: "Parental controles & Niños Modo",
    parentalPinProtectionIsEnabledEnter: "Parental PIN protección es activado. Introduce tu PIN a reduce o desactivar hora límites.",
    parentalPinRequirementDisabled: "Parental PIN requirement desactivado.",
    passkeyAdded: "Passkey añadió",
    passkeyUnavailable: "Passkey no disponible.",
    passkeyVerificationCancelled: "Passkey verificación cancelado.",
    passkeys: "Passkeys",
    passwordChanged: "Contraseña cambió",
    pauseLocalWatchSearchHistoryWhile: "Pausa el historial local de visualización y búsqueda mientras navegas",
    performanceEngineDataExportImport: "Actuación Engine & Datos Exportar/Importar",
    pictureInPicture: "Imagen en imagen",
    pictureInPicture_2: "Imagen en imagen",
    pinProtectionKidsWeeklySummaryAnd: "Protección con PIN, resumen semanal infantil y aplicación de la hora de dormir",
    pinToDisable: "PIN a desactivar",
    pinchToRotateOrZoom: "Pinch a girar o zoom",
    pipPlayback: "PiP Reproducción",
    pipSubtitlesAudio: "PiP, subtítulos, audio",
    playPauseVideo: "Jugar / Pausar vídeo",
    playbackFeedback: "Reproducción Comentarios",
    playbackSettings: "Ajustes de reproducción",
    playbackSpeed: "Velocidad de reproducción",
    playerDanmaku: "Reproductor y danmaku",
    playerRemappableKeyboardShortcuts: "Jugador & Remappable Teclado atajos",
    playlistAddedToPrivateVault: "Lista de reproducción añadió a Privado Vault.",
    playlistRemovedFromVault: "Lista de reproducción eliminó de Vault.",
    playlists: "Listas de reproducción",
    pleaseEnterADetailedMessageMin: "Introduce a detailed enviar mensaje (min 8 personajes).",
    pleaseEnterASubjectMin3: "Introduce a subject (min 3 personajes).",
    pleaseModifyNotificationSettingsForKurotube: "Por favor modificar notificación ajustes para Tubo Negro en tu device's Ajustes - Notificaciones",
    pleaseSelectAJpegPngOr: "Selecciona a JPEG, PNG, o WebP imagen.",
    postSuggestions: "Publicación sugerencias",
    postsWillBeTranslatedIntoYour: "Publicaciones va a ser translated en tu seleccionó idioma cuando posible.",
    preCacheAppUpdatesAndOffline: "Pre-cache aplicación actualizaciones y sin conexión trabajador bundles solo en unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Precarga predictiva del feed",
    preferAudioDescriptionTrack: "Prefer Audio Descripción Pista",
    preferSdhCaptionsDeafHardOf: "Prefer SDH Captions (Deaf/Hard-of-Hearing)",
    pressAnytimeInTheVideoPlayer: "Pulsar \"?\" en cualquier momento en el vídeo jugador a abrir todo atajos. clic cualquier row debajo de y pulsar a nuevo llave a remap (conflicts automáticamente swap).",
    pressKey: "Pulsar llave...",
    privacyVault: "Privacidad & Vault",
    privacyPolicy: "Política de privacidad",
    privateMessageNotifications: "Privado enviar mensaje notificaciones",
    privateVault: "Privado Vault",
    privateVaultIsTiedToYour: "La Bóveda privada está vinculada a tu cuenta y protegida por tu PIN de bloqueo de la aplicación.",
    privateVaultLocked: "Privado Vault bloqueó.",
    productUpdates: "Producto actualizaciones",
    profileAvatar: "Perfil avatar",
    profileLinkCopied: "Perfil enlace copiado",
    profilePhoto: "Perfil Foto",
    profileQrCode: "Perfil QR Código",
    promotionalContentAndOfferings: "Promotional contenido y offerings",
    promotions: "Promociones",
    promptRemotePlaybackDevice: "aviso Remoto Reproducción Dispositivo",
    protanopiaRedWeak: "Protanopia (Red-Weak)",
    protectAndHideYourSelectedVideos: "Protect y ocultar tu seleccionó vídeos y listas de reproducción",
    qrCodeProfile: "Código QR de perfil",
    queueFlaggedOrSpammyLiveChat: "Poner en cola los mensajes del chat en vivo marcados o sospechosos para que el anfitrión los apruebe antes de que aparezcan en la transmisión",
    quickHideFromAllFeeds: "Ocultar rápidamente de todos los feeds",
    quietHoursOn: "Tranquilo Horas: En",
    reactionManagement: "Reacción gestión",
    ready: "Listo",
    realTimeActivityPulse1sInterval: "En tiempo real Actividad Pulso (1s intervalo)",
    realTimeDeviceScreenSensors: "En tiempo real Dispositivo & Pantalla Sensors",
    receiveNotifications: "recibir Notificaciones",
    receiveNotificationsForNewFollowers: "recibir notificaciones para nuevo seguidores?",
    recommendPotentiallyInterestingContent: "Recommend potentially interesante contenido",
    recommendationsForYou: "Recomendaciones para tú",
    recommendedDownloads: "Recomendó descargas",
    recommendedVideos: "Recomendó vídeos",
    recommendedWaysToCreate: "Recomendó ways a crear",
    redGreenFilter: "Rojo/Verde filtro",
    reduceDownloadQuality: "Reduce descargar calidad",
    reduceSmartDownloadsQuality: "Reduce Inteligente descargas calidad",
    reduceVideoQuality: "Reduce vídeo calidad",
    refresh: "Actualizar",
    regenerateRecoveryCodes: "Regenerate recuperación códigos",
    remappablePlayerShortcuts: "Remappable Jugador atajos",
    rememberDanmuToggleStatus: "Recordar danmu alternar estado",
    rememberPrefsForChannel: "Recordar Prefs para Canal",
    remindMeToTakeABreak: "Recuérdame tomar un descanso",
    remindMeWhenItSTime: "recordar me cuando it's hora a dormir",
    reminders: "recordatorios",
    remindersBedtimeMode: "recordatorios & Hora de dormir Modo",
    remove: "Eliminar",
    replies: "Respuestas y @",
    report: "Denunciar",
    reportCommunityAudioTrack: "Denunciar comunidad audio pista",
    reportCommunitySubtitleTrack: "Denunciar comunidad subtítulo pista",
    reportThisCommunitySubtitle: "Denunciar este comunidad subtítulo",
    reportThisCommunityTrack: "Denunciar este comunidad pista",
    requestBrowserNotificationPermission: "Solicitud Navegador Notificación Permiso",
    requireAppPinForTimeContent: "Requerir PIN de la aplicación para anulaciones de tiempo/contenido",
    reset: "Restablecer",
    resolution: "resolución",
    restoreDefaultKeywords: "Restaurar Predeterminado Palabras clave",
    revoke: "revocar",
    revokeOthers: "revocar Otros",
    rightBottomOfImage: "Correcto bottom de imagen",
    role: "Rol",
    sample: "Sample",
    save: "Guardar",
    saveQr: "Guardar QR",
    saved: "Guardó",
    saving: "guardando...",
    schedule: "Programación",
    scheduledDigest: "Programó Resumen",
    screen: "Pantalla",
    screenshotAttached: "Captura adjuntó",
    screenshotMustBe5MbOr: "Captura debe ser 5 MB o smaller.",
    screenshotQuickSharing: "Compartir rápido de capturas de pantalla",
    scrollSpeed: "Velocidad de desplazamiento",
    sdCard: "SD Tarjeta",
    sdCardStorageUsed: "SD tarjeta almacenamiento usado",
    sdhTracksShouldIncludeSoundEffect: "SDH pistas debería include sonido efecto etiquetas [gustar este] o ponente names (Nombre:).",
    searchContentUpdateReminder: "Buscar contenido actualizar recordatorio",
    searchSettings: "Buscar ajustes",
    searchSettings_2: "Buscar ajustes...",
    seconds: "segundos",
    secret: "Secreto",
    securityAlertsWarnYouAboutUnrecognized: "Las alertas de seguridad te avisan sobre inicios de sesión no reconocidos, cambios de contraseña y cambios de 2FA incluso cuando No molestar está activo. ¿Estás seguro?",
    securityCenter: "Seguridad Center",
    seeOriginal: "Ver Original",
    seekDuration: "Seek duration",
    selectFilter: "Seleccionar filtro",
    selectQualityForEveryVideo: "Seleccionar calidad para cada vídeo",
    selfServiceTools: "Self-Service Herramientas",
    sendDanmu: "Enviar danmu",
    sending: "enviando...",
    sensorsWatch: "Sensors & Ver",
    sent: "Enviado",
    series: "Serie",
    seriesUpdateReminders: "Serie actualizar recordatorios",
    serviceNotifications: "Service notificaciones",
    session: "Sesión",
    set: "Establecer",
    setAppLockPinInSettings: "Establecer Aplicación Cerradura PIN en Ajustes",
    setHowLongYouCanScroll: "Establece cuánto tiempo puedes desplazarte por el feed de vídeos de Shorts cada día",
    setPin: "Establecer PIN",
    setUpTotp2fa: "Establecer Arriba TOTP 2FA",
    settings: "Ajustes",
    settingsCategories: "Ajustes categorías",
    settingsCategoryNotFound: "Ajustes Categoría No Encontró",
    sfxMasterVolume: "SFX Master Volumen",
    share: "Compartir",
    shortBookmarkDescriptionOptional: "Corto marcador descripción (opcional)...",
    shortSummaryOfYourFeedback: "Corto resumen de tu comentarios",
    shortTermProtection: "Protección a corto plazo",
    shortsFeedLimit: "Límite del feed de Shorts",
    showAQuickShareBarAfter: "Mostrar una barra rápida para compartir después de capturar un fotograma de vídeo en el reproductor.",
    showHighlightedChatNoticesWhenViewers: "Mostrar avisos del chat destacados cuando los espectadores alcancen un regalo de Moneda Negra o hitos de pegatinas animadas.",
    showSignLanguagePipOverlayWhen: "Espectáculo iniciar sesión Idioma PIP Overlay cuando disponible",
    signIn: "iniciar sesión En",
    signInRequired: "iniciar sesión En Obligatorio",
    signInToAccount: "iniciar sesión En a Cuenta",
    signInToCustomizePerChannel: "Inicia sesión para personalizar las alertas de notificación por canal.",
    signInToImportSubscriptionsOr: "Iniciar sesión a Importar Suscripciones o listas de reproducción.",
    signInToManage2faPasskeys: "Iniciar sesión a gestionar 2FA, passkeys, y activo dispositivo sesiones.",
    signInToManageLinkedIdentities: "Iniciar sesión a gestionar enlazó identities y sub-profiles.",
    signInToOpenPrivateVault: "Iniciar sesión a abrir Privado Vault.",
    signLanguage: "iniciar sesión Idioma",
    signOut: "Cerrar sesión",
    signOutAccount: "iniciar sesión fuera cuenta",
    signedInKurotubeAccountInGood: "Cuenta de Tubo Negro con sesión iniciada y en buen estado",
    singleEpisode: "Single Episodio",
    singleColumnVideoAutoplay: "Single-column Vídeo Reproducción automática",
    singleTapDanmuToLikeOr: "Toca un danmu para darle a me gusta o denunciarlo",
    sleepReminder: "Dormir Recordatorio",
    sleepTimer: "Temporizador de sueño",
    sleepTimerEndedPlaybackPaused: "Dormir Temporizador terminó — reproducción pausó.",
    slow: "Lento",
    small: "Pequeño",
    smartDigestQuietHoursWebPush: "Inteligente Resumen, Tranquilo Horas & Web Push",
    snooze10m: "Snooze 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Algunos funciones puede no mostrar en pantalla debido a diferente vídeo properties",
    source: "fuente",
    speed: "Velocidad",
    spoilerGuard: "Spoiler Guardia",
    startPlaybackWhenEnteringVideoDetails: "Empezar reproducción cuando entering vídeo detalles",
    startTime: "Empezar Hora",
    startTimeHhMm: "Empezar Hora (HH:MM)",
    stretch: "Stretch",
    subject: "Subject",
    submit: "Enviar",
    submitEncounteredPlaybackIssuesWeLl: "Envía los problemas de reproducción encontrados; los corregiremos lo antes posible meow~",
    subscriptionReservationNotifications: "Suscripción/reserva notificaciones",
    subscriptions: "Suscripciones",
    subscriptionsExportedAsOpml: "Suscripciones exportado as OPML",
    subtitleAiDubbing: "Subtítulo & IA Doblaje",
    subtitleFeedbackMode: "Subtítulo Comentarios Modo",
    subtitleRepositioning: "Subtítulo repositioning",
    subtitleSettings: "Subtítulo Ajustes",
    subtitles: "Subtítulos",
    subtitlesSdhAccessibilityTracks: "Subtítulos, SDH & Accesibilidad Pistas",
    suggestVideosIMightLikeTo: "sugerir vídeos I podría gustar a ver en TV.",
    supporterRanksLevelBadges: "Supporter ranks & nivel Insignias",
    surfaceColor: "Surface Color",
    switchBetweenHalfFullScreenPlayer: "Cambiar entre half/full pantalla jugador mediante gyroscope",
    switchProfileVerifyIdentityOrManage: "Cambiar perfil, verificar Identidad, o gestionar cuenta estado",
    takoMascotAnimations: "Tako MASCOTA Animations",
    tapDanmuToLikeCopyEtc: "Toca un danmu para darle a me gusta, copiarlo, etc.",
    tapHereToManageNotificationSettings: "Tocar aquí a gestionar notificación ajustes para cada se suscribió canal",
    tappingHomeButtonWhileWatchingContinues: "Tapping Inicio botón mientras Viendo continues reproducción en a miniature jugador en superior de otro apps",
    termsOfService: "Términos del servicio",
    textSizeScaling: "Enviar mensaje Tamaño Scaling",
    thatNicknameIsAlreadyTaken: "Ese Apodo es ya tomado.",
    themeStudioAa451: "Tema Estudio (AA 4.5:1 Contraste Guardia)",
    timer: "Temporizador",
    today: "Hoy",
    todaySScreenWatchTime24: "Today's Pantalla & Ver Hora (24 Horas)",
    toggleCaptions: "alternar Captions",
    toggleDanmaku: "Activar o desactivar danmaku",
    toggleDanmu: "alternar Danmu",
    toggleFullscreen: "alternar Pantalla completa",
    toggleMute: "Alternar silencio",
    toggleTheaterMode: "alternar Teatro Modo",
    top: "superior",
    topSafeZones: "superior seguro Zonas",
    topZones: "superior Zonas",
    totalWatchTimeReal: "Total Ver Hora (Real)",
    totpCodeToDisable: "TOTP código a desactivar",
    totpDisabled: "TOTP desactivado.",
    totpEnabled: "TOTP activado!",
    touchTargetSize: "Touch objetivo Tamaño",
    translationSubtitles: "Traducción & Subtítulos",
    triggersKuroMascotBreakSuggestionsDuring: "Triggers Kuro MASCOTA romper sugerencias durante continuous Viendo",
    tritanopiaBlueWeak: "Tritanopia (Blue-Weak)",
    turnOff: "Girar Apagado",
    turnOffAccountSecurityNotification: "Girar apagado Cuenta Seguridad Notificación?",
    turnOffBedtimeModeNow: "Girar Apagado Hora de dormir Modo Ahora",
    twoFingerDoubleTapToToggle: "Toca dos veces con dos dedos para alternar el danmu",
    uiSoundEffectsKawaiiSfx: "UI Sonido Efectos (Kawaii SFX)",
    uidCopied: "UID copiado",
    ultraHd: "Ultra HD",
    unblock: "Unblock",
    unblockAll: "Unblock Todo",
    unfollowedUserMessageAlerts: "Alertas de mensajes de usuarios a los que dejaste de seguir",
    unlockWithPasskey: "Desbloquear con Passkey",
    unset: "Unset",
    untitledPlaylist: "Untitled Lista de reproducción",
    updatePassword: "Actualizar Contraseña",
    updateReadyReloadToApply: "Actualizar listo — Recargar a aplicar!",
    updateRemindersForFollowedCreators: "Actualizar recordatorios para siguió creadores",
    updates: "actualizaciones",
    uploadAJpegPngOrWebp: "Sube una foto JPEG, PNG o WebP (máx. 5 MB). Puedes recortarla antes de guardarla.",
    uploadOverWiFiOnly: "Subir sobre Wi-Fi solo",
    uploadServiceNotification: "Subir Service Notificación",
    useJpegPngOrWebpScreenshot: "usar JPEG, PNG, o WebP Captura.",
    useSdCard: "usar SD tarjeta",
    used: "usado",
    usedForAgeRestrictedContentVerification: "usado para age-restringido contenido verificación.",
    valueAddedServiceNotifications: "valor-added service notificaciones",
    vaultQuickHideEnabled: "Ocultar rápidamente de la Bóveda activado",
    vaultWillAutomaticallyRelockWhenYou: "Vault va a automáticamente relock cuando tú salir este page o cambiar apps.",
    verificationUnderReview: "verificación Debajo de Reseña",
    verified: "Verificado",
    verifiedCreatorAccount: "Verificado Creador Cuenta",
    verify: "Verificar",
    verifyParentalAppLockPin: "Verificar Parental / Aplicación Cerradura PIN",
    verifying: "Verifying...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "Vídeo añadió a Privado Vault.",
    videoNotes: "Vídeo Notas",
    videoQualityOnMobileNetworks: "Vídeo calidad en móvil networks",
    videoQualityOnWiFi: "Vídeo calidad en Wi-Fi",
    videoRemovedFromVault: "Vídeo eliminó de Vault.",
    videoShareCode: "Vídeo Compartir Código",
    videoSourceDisplaySupportCheck: "Vídeo fuente & mostrar Soporte Comprobar",
    videos: "vídeos",
    videos_2: "Videos",
    volumeNormalization: "Volumen Normalization",
    warmLowFrequencyPunch: "Tibio low-frequency punch",
    watch: "Ver",
    watchLater: "Ver más tarde",
    watchOnTv: "Ver en TV",
    watchOnTvAlerts: "Alertas de ver en TV",
    watchTimeStatistics: "Ver hora Estadísticas",
    watched: "Observó",
    watchedThisWeek: "Observó este semana",
    watchedToday: "Observó hoy",
    watermarkLivePreview: "Marca de agua Vivir Vista previa",
    week: "Semana",
    weeklyTotal: "Semanal total",
    whenAutoplayIsEnabledASuggested: "Cuando Reproducción automática es activado, a sugirió vídeo va a automáticamente jugar siguiente.",
    whenEnabledNoPushNotificationsWill: "Cuando activado, no push notificaciones va a ser recibió durante Hacer No Disturb horas",
    whenEnabledSuspectedHarassmentAndInappropriate: "Cuando activado, suspected harassment y inappropriate conversaciones va a ser automáticamente bloqueó",
    whenEnabledWatermarksWillBeAdded: "Cuando activado, watermarks va a ser añadió a imágenes se publicó en dynamics y comentarios",
    whenEnabledYouWillReceivePush: "Cuando activado, tú va a recibir push notificaciones mientras using el aplicación",
    whetherToReceiveNotificationsForLikes: "Whether a recibir notificaciones para Me gusta y similar actions",
    whoCanPostComments: "Quién puede publicación comentarios",
    whoCanPostDanmu: "Quién puede publicación danmu",
    whoCanSendPrivateMessages: "Quién puede enviar privado mensajes",
    wiFiOnly: "Solo Wi-Fi",
    writeAShortBioOrAnime: "Escribir a corto biografía o anime cita...",
    yes: "Sí",
    youAppearOfflineChangesAreSaved: "Pareces estar sin conexión. Los cambios se guardan localmente y se ponen en cola para sincronizar cuando te reconectes.",
    youAreOnTheLatestVersion: "No eres en el más reciente versión (v1.1.8+Estable.202611292200).",
    youHaveNotSubscribedToAny: "No tienes se suscribió a cualquier canales todavía.",
    youWillReceiveNotificationsForComments: "Tú va a recibir notificaciones para comentarios, danmu (bullet comentario), etc. de estos personas",
    yourChannel: "Tu canal",
    yourScheduledDailyDigestIsReady: "Tu programó diario Resumen es listo en Notificaciones.",
    zoom: "Zoom",
    zoomToFillScreen: "Zoom a rellenar pantalla",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Acción confirmado!",
    audioEchoWarning: "Audio Eco Advertencia",
    closeContributionModal: "Cercano contribución modal",
    closeFeedDialog: "Cerrar el diálogo del feed",
    closeModal: "Cercano modal",
    closeOpmlImportModal: "Cercano OPML Importar modal",
    closeShareDialog: "Cercano compartir diálogo",
    confirmKurotubeAction: "Confirmar Tubo Negro Acción",
    deleteDocument: "Eliminar documento",
    deleteEmail: "Eliminar enviar correo",
    deleteVocabulary: "Eliminar vocabulario",
    deviceStorageQuotaIsFullDelete: "La cuota de almacenamiento del dispositivo está llena. Elimina vídeos locales o descargas antiguas e inténtalo de nuevo.",
    dialog: "diálogo",
    documentDeleted: "Documento eliminó",
    emailDeleted: "Enviar correo eliminó",
    externalLinkWarning: "External Enlace Advertencia",
    failedToRemoveVideo: "No se pudo eliminar vídeo.",
    highlightVoteRemoved: "Voto destacado eliminado.",
    noteDeleted: "Nota eliminó",
    openDemoModal: "Abrir modal demo",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Cajón & Toast Sistema:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey registration fue cancelado o suspendió.",
    removeFromPlaylist: "Eliminar de lista de reproducción",
    removedFromSaved: "Eliminó de se guardó",
    signInToCancelATime: "Iniciar sesión a cancelar a hora Cápsula.",
    signInToDeleteClips: "Inicia sesión para eliminar clips.",
    signInToDeleteComments: "Iniciar sesión a eliminar comentarios.",
    signInToRemoveYourVote: "Inicia sesión para retirar tu voto.",
    takoAlwaysMakesSureDialogsLook: "Tako siempre makes seguro dialogs look limpio en móvil y Tablet dispositivos!",
    takoNoticedAnUnexpectedIssueLoading: "Tako notó un problema inesperado cargando esta vista. Usa las acciones de abajo para recuperar.",
    thisIsAKurotubeModalDialog: "Este es un diálogo modal de Tubo Negro con animación elástica de 60FPS suave, bloqueo de desplazamiento y diseño de botones uniforme.",
    videoRemovedFromPlaylist: "Vídeo eliminó de lista de reproducción.",
    vocabularyDeleted: "Vocabulario eliminó.",
    warningQualityLoweredDueToNetwork: "Advertencia: Calidad bajó debido a red!",
    youDoNotHavePermissionTo: "No tienes permiso para cancelar este hora Cápsula.",
    youDoNotHavePermissionTo_2: "No tienes permiso para eliminar este comentario.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "Todo notificaciones borró",
    allNotificationsMarkedAsRead: "Todo notificaciones marcó as leer",
    allWatchActivityAndCreatorUpdates: "Todo ver actividad y creador actualizaciones va a aparecer aquí.",
    browserNotificationPermissionIsDeniedEnable: "Navegador notificación permiso es denegó. Activar ello en tu navegador site ajustes.",
    building: "Construyendo...",
    bundleIntoDigest: "Bundle en Resumen",
    clearAll: "Despejado Todo",
    clearNotifications: "Despejado notificaciones",
    clearSearch: "Borrar búsqueda",
    digestIsCurrentlyPausedOrSnoozed: "Resumen es actualmente pausó o snoozed.",
    digestSnoozedFor2Hours: "Resumen snoozed para 2 horas.",
    hideThisNotification: "Ocultar este notificación",
    items: "items",
    justNow: "Ahora mismo",
    loadingMoreNotifications: "Cargando más notificaciones...",
    localNotificationPermissionIsAvailableBut: "El permiso de notificaciones locales está disponible, pero la inserción en segundo plano VAPID / FCM no está configurada en este entorno local; la inserción remota en segundo plano cuando está cerrado requiere despliegue en servidor.",
    markAllAsRead: "marcar todo as leer",
    markAsUnread: "marcar as unread",
    moveToDigest: "Mover a Resumen",
    muteChannel: "Silenciar canal",
    newText: "nuevo",
    newEpisodes: "nuevo episodios",
    newNotificationReceived: "Nuevo notificación recibió!",
    newVideos: "nuevo vídeos",
    noMatchingResults: "No coincidentes resultados",
    noUnreadNotifications: "No unread notificaciones",
    notificationHidden: "Notificación oculto",
    notificationOptions: "Notificación Opciones",
    notificationRemoved: "Notificación eliminó",
    notificationSettings: "Notificación ajustes",
    notificationsCleared: "Notificaciones borró",
    openFull: "Abrir Full →",
    optionsMenu: "Opciones menú",
    priority: "prioridad",
    priority_2: "prioridad: ",
    quietHoursActive: "Tranquilo Horas Activo",
    quietHoursFormatMustBeHh: "Tranquilo horas formato debe ser HH:mm (00:00 - 23:59).",
    readAll: "Leer Todo",
    removeChannelPriority: "Eliminar Canal prioridad",
    removePriority: "Eliminar prioridad",
    searchNotifications: "Buscar Notificaciones",
    searchNotifications_2: "Buscar notificaciones...",
    signInToSaveChannelRules: "Iniciar sesión a guardar canal reglas.",
    signInToYourAccountTo: "Iniciar sesión a tu cuenta a guardar notificación preferencias.",
    simulateIncomingNotification: "Simulate entrante notificación",
    smartDigest: "Inteligente Resumen",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Toca para contraer",
    thisBrowserAndroidWebviewDoesNot: "Este navegador / WebView de Android no admite la API de notificaciones web. Las alertas seguirán llegando a tus notificaciones en la aplicación.",
    unread: "Unread",
    viewAllNotifications: "Ver Todo Notificaciones",
    watchNow: "Ver Ahora",
    webPushIsReadyToReceive: "Web Push es listo a recibir notificaciones cuando permitió.",
  },
  states: {
    aBExperimentNotFound: "A/B experimento no encontró.",
    aBVariantNotFound: "A/B variante no encontró.",
    clipNotFoundOrHiddenBy: "Clip no encontró o oculto por moderación.",
    commentOrPhotoCannotBeEmpty: "Comentario o foto no se puede vacío.",
    componentFailedToLoad: "Component suspendió a cargar",
    danmakuTextCannotBeEmpty: "Danmaku enviar mensaje no se puede vacío.",
    deviceIsStillOfflineCheckWi: "Dispositivo es todavía sin conexión. Comprobar Wi-Fi o airplane modo.",
    duetRecordingFileIsEmptyOr: "dúo grabación archivo es vacío o tiene no sido grabado todavía.",
    emptyFile0BytesPleaseChoose: "Vacío archivo (0 bytes). Por favor elegir a válido vídeo archivo.",
    failedToChangeRole: "No se pudo cambiar rol",
    failedToCopyJson: "No se pudo copia JSON",
    failedToDownloadFeed: "No se pudo descargar feed.",
    failedToExportData: "No se pudo Exportar datos: ",
    failedToJoinVoiceChat: "No se pudo unirse voz chat.",
    failedToLoadBundledDemoVideo: "No se pudo cargar el recurso de vídeo demo incluido",
    failedToLoadImageForCompression: "No se pudo cargar imagen para compression",
    failedToLoadVideoSegment: "No se pudo cargar vídeo segmento!",
    failedToLoadXmlFeed: "No se pudo cargar XML feed.",
    failedToOpenMicrophone: "No se pudo abrir micrófono.",
    failedToPublishReactionDuet: "No se pudo publicar Reacción dúo.",
    failedToReadOpmlFile: "No se pudo leer OPML archivo.",
    failedToRecordCardReview: "No se pudo grabar tarjeta reseña.",
    failedToRunOpmlImport: "No se pudo correr OPML Importar.",
    failedToSubmitContribution: "No se pudo enviar contribución.",
    failedToSubmitHighlightVote: "No se pudo enviar el voto destacado.",
    failedToSubmitReportPleaseSign: "No se pudo enviar denunciar. Por favor iniciar sesión en primero.",
    failedToSubmitSuggestion: "No se pudo enviar sugerencia.",
    failedToUpdatePlaylist: "No se pudo actualizar lista de reproducción",
    failedToVote: "No se pudo votar.",
    inboxEmpty: "Bandeja de entrada Vacío",
    inputWithError: "Input con Error",
    interactiveEventNotFoundForThis: "interactivo evento no encontró para este vídeo.",
    kurotubeIsEngineeredWith60fpsPerformance: "Tubo Negro es engineered con 60FPS actuación, Error Boundary isolation, Multilingüe soporte, y responsive layouts a través de phones, tablets, desktops, y ultrawide pantallas.",
    loadingOembed: "Cargando oEmbed...",
    loadingPlaylists: "Cargando listas de reproducción...",
    loadingTopicPosts: "Cargando tema publicaciones...",
    loadingXmlFeed: "Cargando XML feed...",
    loadingYourStudyDeck: "Cargando tu estudiar deck...",
    loading: "Cargando...",
    noCommunityMarkerSuggestionsForThis: "No comunidad marcador sugerencias para este vídeo todavía.",
    noMomentClipsForThisEpisode: "Aún no hay clips de momentos para este episodio",
    noNotesOrBookmarksYet: "No notas o marcadores todavía",
    noPasskeysRegisteredOnThisAccount: "No Passkeys registró en este cuenta todavía.",
    noPublicItemsAvailableForThis: "No público artículos disponible para este feed todavía.",
    noSavedPlaylistsYetCreateYour: "No se guardó listas de reproducción todavía. Crear tu primero lista de reproducción debajo de.",
    noSavedVocabularyYet: "No Guardó Vocabulario Todavía",
    noVideosFromFollowedChannelsYet: "No Vídeos de Siguió Canales Todavía",
    noVideosInDatabaseYet: "No Vídeos en base de datos Todavía",
    noteContentOrBookmarkLabelCannot: "Nota contenido o marcador label no se puede vacío.",
    offlineModeNoInternetConnectionShowing: "Modo sin conexión: sin conexión a internet. Mostrando datos locales guardados.",
    originalSourceVideoNotFound: "Original fuente vídeo no encontró.",
    playlistNameCannotBeEmpty: "Lista de reproducción nombre no se puede vacío.",
    playlistNotFound: "Lista de reproducción no encontró.",
    schemaValidationFailed: "Schema validation suspendió",
    sourceVideoNotFound: "fuente vídeo no encontró.",
    studyCardNotFound: "Estudiar tarjeta no encontró.",
    suggestionNotFound: "Sugerencia no encontró.",
    thisPlaylistHasNoVideosYet: "Este lista de reproducción tiene no vídeos todavía.",
    timeCapsuleCommentCannotBeEmpty: "Hora Cápsula comentario no se puede vacío.",
    timeCapsuleNotFound: "Hora Cápsula no encontró.",
    uploadingContribution: "Uploading contribución...",
    useVideoOptionsToDownloadOffline: "usar vídeo opciones a descargar sin conexión.",
    userSessionNotFound: "Usuario sesión no encontró.",
    vocabularyEntryNotFound: "Vocabulario entrada no encontró.",
    wordOrPhraseCannotBeEmpty: "Palabra o frase no se puede vacío.",
  },
  player: {
    follow: "+ Seguir",
    msg_1DayAgo: "hace 1 día",
    about: "Acerca de",
    active: "activo",
    adaptsToVideoSourceResolutionScreen: "Adapts a vídeo fuente resolución & pantalla",
    advanceLyrics025Seconds: "Advance letra 0.25 segundos",
    audioDubbingTrack: "Audio Doblaje Pista",
    audioModeActive: "Audio Modo Activo",
    audioTrackChanged: "Audio pista cambió.",
    authenticationRequired: "autenticación obligatorio.",
    backToHome: "Atrás a Inicio",
    backToMenu: "Atrás a menú",
    backgroundPlay: "Fondo jugar",
    backgroundPlayDisabled: "Fondo jugar desactivado",
    backgroundPlayEnabled: "Fondo jugar activado",
    beTheFirstToComment: "Ser el primero a comentario!",
    beTheFirstToSuggest: "Ser el primero a sugerir",
    bedtimeModeActiveAutoplayPaused: "Hora de dormir modo activo — Reproducción automática pausó.",
    best560SecondHighlightMomentsStraight: "Mejor 5–60 segundo destacar momentos straight de el native jugador",
    bookmarkSaved: "marcador se guardó!",
    brightness: "Brillo",
    browserWirelessDisplayPickerAvailable: "Navegador wireless mostrar picker disponible.",
    bufferingVideo: "Buffering vídeo",
    by: "por",
    canvasStreamIsNotSupportedOn: "Canvas transmisión no es apoyó en este dispositivo.",
    captionFileIsInvalidAndCould: "Subtítulo archivo no es válido y podría no ser fully parsed.",
    cardTitleEGCharacterName: "Tarjeta título (e.g. Personaje nombre, OST título...)",
    castTargetPromptCompleted: "Fundió objetivo aviso completado.",
    cellularNetworkDetectedChoosePlaybackQuality: "móvil red detectado — elegir reproducción calidad.",
    character: "Personaje",
    checkingAudioDubbingTracks: "Comprobando las pistas de doblaje de audio...",
    clearScreen: "Despejado Pantalla",
    clearSearch: "Despejado buscar",
    clearXRaySearch: "Despejado X-Ray buscar",
    clipContainsSpoilers: "Clip contiene Spoilers",
    clipDeleted: "Clip eliminó.",
    clipLinkCopiedToClipboard: "Clip enlace copiado a portapapeles!",
    clip: "Clip:",
    clippedBy: "Clipped por",
    closeCard: "Cercano tarjeta",
    closeComments: "Cercano comentarios",
    closeDescription: "Cercano descripción",
    closeDetails: "Cercano detalles",
    closeEndScreen: "Cercano Terminar Pantalla",
    closeFeedback: "Cercano comentarios",
    closeLyricsPanel: "Cercano letra panel",
    closeMenu: "Cercano menú",
    closeMiniplayer: "Cercano mini reproductor",
    closeSignLanguageWindow: "Cercano iniciar sesión idioma ventana",
    closeXRay: "Cercano X-Ray",
    commentDeleted: "Comentario eliminó",
    commentPosted: "Comentario se publicó!",
    commentReported: "Comentario informado",
    communityClips: "Comunidad Clips",
    communityTrackContributors: "Comunidad Pista Contributors",
    containsSpoiler: "contiene Spoiler",
    containsSpoilers: "contiene Spoilers",
    contributionsHub: "contribuciones centro →",
    copyFailed: "Copia suspendió",
    createShortNow: "Crear Corto Ahora",
    creatorAuthenticationRequired: "Creador autenticación obligatorio.",
    creatorsCanUploadLrcEnhancedLrc: "Creadores puede subir .LRC, Mejoró LRC (<mm:ss.xx>), o .VTT archivos mediante Estudio Pista Gerente.",
    dailyShortsLimitReached: "Diario Shorts límite alcanzado",
    danmakuIsDisabledByTheCreator: "Danmaku es desactivado por el creador.",
    danmuColor: "Danmu Color:",
    danmuCopied: "Danmu copiado",
    danmuDisabled: "Danmu Desactivado",
    danmuLiked: "Danmu gustó",
    danmuPosted: "Danmu se publicó!",
    danmuReported: "Danmu informado",
    danmuSent: "¡Danmu enviado!",
    danmuUnliked: "Danmu sin me gusta",
    defaultView: "Predeterminado Ver",
    delayLyrics025Seconds: "Delay letra 0.25 segundos",
    describeTypoTranslationFixOrTiming: "Describe typo, traducción fix, o timing desplazamiento...",
    describeYourFeedbackOrIssue: "Describe tu comentarios o problema...",
    dislike: "No me gusta",
    dismissReminder: "descartar recordatorio",
    donTRecommendThisChannel: "No recomendar este canal",
    downloadBlockedWiFiOnlyDownload: "Descargar bloqueó: Wi-Fi-only descargar política es activo en móvil.",
    editedApprovedByOwner: "Editó & aprobó por propietario.",
    embedUnavailable: "incrustar no disponible",
    embeddingIsNotAllowedForThis: "incrustación no es permitió para este vídeo.",
    endS: "Terminar (s)",
    endSeconds: "Terminar (segundos)",
    endScreenRecommendations: "Terminar Pantalla Recomendaciones",
    endTimeMustBeGreaterThan: "Terminar hora debe ser greater than empezar hora.",
    enterParentalPin: "Entrar Parental PIN",
    errorLoadingMedia: "Error cargando multimedia.",
    exitFullscreen: "Salir pantalla completa",
    exitFullscreenKaraokeView: "Salir pantalla completa karaoke ver",
    expandPlayer: "Expand jugador",
    factDescriptionOrContextForThis: "Fact descripción o contexto para este Marca de tiempo...",
    failedSendingFeedback: "Suspendió enviando comentarios",
    failedToCancelTimeCapsule: "No se pudo cancelar hora Cápsula.",
    failedToCaptureVideoFrame: "No se pudo Captura vídeo marco.",
    failedToCreateScreenshotImageFile: "No se pudo crear Captura imagen archivo.",
    failedToDeleteClip: "No se pudo eliminar clip.",
    failedToLoadEmbedPlayer: "No se pudo cargar incrustar jugador.",
    failedToLoadLyricsFile: "No se pudo cargar letra archivo.",
    failedToLoadLyricsTrack: "No se pudo cargar letra pista.",
    failedToLoadShortVideo: "No se pudo cargar Corto vídeo",
    failedToPostComment: "No se pudo publicación comentario",
    failedToRecordVideoLoop: "No se pudo grabar vídeo loop.",
    failedToRestartInteractiveStoryPath: "No se pudo restart interactivo historia camino.",
    failedToSaveNote: "No se pudo guardar nota.",
    failedToSaveOffline: "No se pudo guardar sin conexión",
    failedToScheduleTimeCapsule: "No se pudo programación hora Cápsula.",
    failedToSendXRaySuggestion: "No se pudo enviar X-Ray sugerencia.",
    failedToUpdateTimeCapsule: "No se pudo actualizar hora Cápsula.",
    featuredClip: "Presentó Clip",
    follow_2: "Seguir",
    followYourFavoriteCreatorsSoTheir: "Seguir tu favorito creadores así su corto vídeos aparecer en este pestaña.",
    followers: "Seguidores",
    following: "Siguiendo",
    frameSavedToDevice: "marco se guardó a dispositivo.",
    fullscreen: "Pantalla completa",
    fullscreenKaraokeMode: "Pantalla completa karaoke modo",
    fullscreenKaraokeMode_2: "Pantalla completa Karaoke Modo",
    hiddenFromRecommendations: "Oculto de recomendaciones",
    highlights: "destacados",
    highlightsReelFinishedPlaying: "El Reel de destacados terminó de reproducirse.",
    includeActiveSubtitleOverlay: "Include activo subtítulo overlay",
    instrumentalMode: "Instrumental Modo",
    instrumentalUnavailable: "Instrumental no disponible",
    invalidCaptionFile: "No válido subtítulo archivo:",
    invalidVideoId: "No válido vídeo ID.",
    invalidXRayCardCategory: "No válido X-Ray tarjeta categoría.",
    invalidXRayCardImageUrl: "No válido X-Ray tarjeta imagen URL.",
    jumpTo: "Saltar a",
    kurotubeClip: "Tubo Negro Clip",
    likeClip: "Gustar clip",
    likeShort: "Gustar Corto",
    linkCopiedToClipboard: "Enlace copiado a portapapeles",
    linkMustBeAValidHttp: "Enlace debe ser a válido http(s) URL o internal route (/ver/...).",
    loadingAndParsingLyrics: "Cargando y parsing letra...",
    loadingKurotubeEmbedPlayer: "Cargando Tubo Negro incrustar jugador...",
    loadingKurotubeShorts916: "Cargando Tubo Negro Shorts 9:16...",
    loadingSubtitleLanguages: "Cargando subtítulo idiomas...",
    loadingVideo: "Cargando vídeo...",
    locationSetting: "Ubicación / Setting",
    lockScreen: "Cerradura pantalla",
    lockedTapLock: "Bloqueó • Tocar cerradura",
    loopMax5s: "Loop (Max 5s)",
    loopDuration: "Loop Duration",
    loopThisLine: "Loop Este línea:",
    lyrics: "Letra",
    lyricsFileContentIsEmptyOr: "Letra archivo contenido es vacío o unreadable.",
    lyricsFormatWarnings: "Letra formato Advertencias",
    manageTimeSettings: "Gestionar Hora Ajustes",
    markDanmuAsSpoiler: "Marcar danmu como spoiler",
    markdownNoteSaved: "Markdown nota se guardó!",
    markedAsNotInterested: "Marcó as No Interesado",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder grabación no es apoyó en este navegador.",
    minimizeToMiniplayer: "Minimize a mini reproductor",
    musicOst: "Música / OST",
    newText: "Nuevo",
    nextEpisode: "Siguiente episodio",
    noCastDevicesFoundOnCurrent: "No se encontró Fundió dispositivos en actual red.",
    noClipsPublishedYet: "No clips se publicó todavía",
    noInstrumentalAudioTrackProvidedBy: "No instrumental audio pista provided por el creador.",
    noLiveShortsRightNow: "No Vivir Shorts Correcto Ahora",
    noLyricsTrackYet: "No letra pista todavía",
    noMessagesInTheWaitingRoom: "No mensajes en el esperando habitación todavía. Decir hola a el creador y otro espectadores!",
    noNativeCastReceiverAvailableIn: "No native Fundió receiver disponible en este WebView.",
    noShortsFromFollowedChannelsYet: "No Shorts de Siguió Canales Todavía",
    noSyncedLyricsHaveBeenAdded: "No sincronizado letra tienen sido añadió a este vídeo todavía.",
    noValidTimestampedLyricLinesFound: "No se encontró válido timestamped lyric lines en este pista.",
    noXRayCardsMatchYour: "Ninguna tarjeta X-Ray coincide con tu filtro.",
    notInterested: "No interesado",
    noteTheCreatorHasNotUploaded: "Nota: el creador tiene no subió a dedicated instrumental audio pista para este vídeo todavía.",
    nowShowing: "Ahora mostrando",
    onlyTheVideoOwnerCanEdit: "Solo el vídeo propietario puede editar oficial X-Ray tarjetas.",
    onlyTheVideoOwnerCanModerate: "Solo el propietario del vídeo puede moderar las sugerencias de tarjetas X-Ray.",
    openAnyVideoAndPressThe: "Abre cualquier vídeo y pulsa el botón Clip en el reproductor para recortar un segmento de 5 a 60 segundos.",
    openSourceVideo: "Abrir fuente Vídeo",
    original: "Original",
    originalAudio: "Audio original",
    originalAudio_2: "Audio original",
    originalBy: "Original por ",
    originalVideo: "Original Vídeo",
    originalVideoResolutionStream: "Original vídeo resolución transmisión",
    ownerDisabledCapturesForThisVideo: "Propietario desactivado captures para este vídeo.",
    pauseVideo: "Pausar vídeo",
    pictureInPictureIsDisabledIn: "Imagen en imagen es desactivado en Reproducción Ajustes.",
    pictureInPictureUnavailable: "Imagen en imagen no disponible",
    playClipSegment: "Jugar Clip segmento",
    playShort: "Jugar Corto",
    playVideo: "Jugar vídeo",
    playbackEnded: "Reproducción terminó.",
    playbackFeedbackSubmitted: "Reproducción comentarios se sometió!",
    playbackPosition: "Reproducción position",
    playerSettings: "Jugador ajustes",
    playingVideo: "Reproduciendo vídeo.",
    position: "Position",
    premiereLive: "Estreno Vivir",
    premiereWaitingRoom: "Estreno esperando Habitación",
    preparingMedia: "Preparing multimedia...",
    quickShare: "Rápido Compartir",
    readyToScanForRemotePlayback: "Listo a escanear para Remoto Reproducción / external mostrar.",
    recordedLoopOutputIsEmptyEnsure: "La salida del bucle grabado está vacía. Asegúrate de que el vídeo se esté reproduciendo y admita CORS.",
    reference: "referencia",
    rejectedByVideoOwner: "Rechazó por vídeo propietario.",
    releaseToMinimize: "Lanzamiento a Minimize",
    resetLyricsOffset: "Restablecer letra desplazamiento",
    resizeSignLanguageWindow: "Resize iniciar sesión idioma ventana",
    restart: "Restart",
    retakeFrame: "Retake marco",
    revealClip: "revelar Clip",
    revealVideo: "revelar Vídeo",
    sceneXRay: "Escena X-Ray",
    scheduledPremiere: "Programó Estreno:",
    screenLockedTapLockToUnlock: "Pantalla bloqueó. Tocar cerradura a Desbloquear.",
    screenshotFrame: "Captura marco",
    screenshotQuickSharingIsActive: "Captura Rápido Compartiendo es activo",
    searchCharactersVoiceActorsMusicOr: "Buscar personajes, voz actores, música, o Curiosidades...",
    searchClipTitleSourceVideoOr: "Buscar clip título, fuente vídeo, o creador...",
    searchClips: "Buscar clips",
    searchShorts: "Buscar Shorts",
    searchTitleCreatorOrTag: "Buscar título, creador, o #tag...",
    segments: "segmentos",
    selectAudioTrack: "Seleccionar Audio Pista",
    selectLyricsTrack: "Seleccionar letra pista",
    selectSubtitles: "Seleccionar Subtítulos",
    send: "Enviar",
    sendComment: "Enviar comentario",
    sendFeedback: "Enviar comentarios",
    sendShortsFeedback: "Enviar Shorts Comentarios",
    sent: "¡Enviado!",
    settingsMenu: "Ajustes menú",
    shareClip: "Compartir clip",
    shortDescription: "Corto Descripción",
    shortNotFound: "Corto No Encontró",
    shortSubtitleOptionalEGCv: "Corto subtítulo (opcional, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Corto X-Ray tarjeta descripción es obligatorio.",
    shortsOptions: "Shorts opciones",
    shortsVideoOptions: "Shorts Vídeo Opciones",
    showAllShorts: "Espectáculo Todo Shorts",
    showScreenUi: "Espectáculo Pantalla UI",
    showShort: "Espectáculo Corto",
    showUi: "Espectáculo UI",
    sign: "iniciar sesión",
    signInToBlock: "Iniciar sesión a bloquear",
    signInToFollow: "Iniciar sesión a seguir",
    signInToLikeClips: "Iniciar sesión a gustar clips.",
    signInToReact: "Iniciar sesión a react",
    signInToReport: "Iniciar sesión a denunciar",
    signInToSaveStoryChoices: "Iniciar sesión a guardar historia choices.",
    signInToSendPremiereChat: "Iniciar sesión a enviar Estreno chat.",
    signInWithAnActiveAccount: "Iniciar sesión con an activo cuenta a gestionar X-Ray tarjetas.",
    signInWithAnActiveAccount_2: "Iniciar sesión con an activo cuenta a enviar an X-Ray tarjeta sugerencia.",
    signLanguageInterpreter: "iniciar sesión Idioma Interpreter",
    signLanguageWindowUseArrowKeys: "iniciar sesión Idioma ventana (usar arrow claves a mover)",
    skip: "Omitir",
    sleepModeActiveAutoPlayPaused: "Dormir Modo activo — reproducción automática pausó.",
    sleepTimerFinishedPlaybackPaused: "Dormir Temporizador terminó, reproducción pausó.",
    spoilerGuardActiveTapToReveal: "Spoiler Guardia activo — tocar vídeo a revelar",
    spoilerGuardIsHidingThisShort: "Spoiler Guardia es hiding este Corto a protect tu viewing experience.",
    spoilerHeavyVideo: "Spoiler-Heavy Vídeo",
    startS: "Empezar (s)",
    startAndEndTimesMustBe: "Empezar y terminar times debe ser non-negative numbers.",
    stopLoop: "Detener Loop",
    style: "Style:",
    subOff: "Sub Apagado",
    submitToModerationQueue: "Enviar a Moderación Cola",
    submittingSuggestion: "Submitting Sugerencia...",
    subtitleFeedback: "Subtítulo Comentarios",
    subtitleFeedbackSent: "¡Comentarios de subtítulos enviados!",
    subtitlesChanged: "Subtítulos cambió.",
    subtitlesOff: "Subtítulos apagado",
    suggestCard: "sugerir Tarjeta",
    suggestXRayCardToCreator: "sugerir X-Ray Tarjeta a Creador",
    switchToVideo: "Cambiar a Vídeo",
    switchedBackToOriginalVocals: "cambiado atrás a original vocals",
    switchedToOriginalAudioText: "cambiado a original audio & enviar mensaje",
    syncAdjustment: "Sincronizar Adjustment",
    syncedLyricsKaraoke: "sincronizado Letra & Karaoke",
    syncedLyricsKaraokeMode: "sincronizado Letra & Karaoke Modo",
    tapPlayToStartPlayback: "Tocar Jugar a empezar reproducción",
    tapToReveal: "Toca para revelar",
    tapToRevealClip: "Toca para revelar Clip",
    tapToRevealThisXRay: "Toca para revelar este X-Ray información",
    theVideoOwnerDisabledFrameLoop: "el vídeo propietario desactivado marco & loop Captura para este vídeo.",
    theaterMode: "Modo cine",
    thisSdhSubtitleTrackHasA: "Este SDH subtítulo pista tiene a corrupto o no válido Marca de tiempo formato.",
    thisVideoDoesNotHaveAny: "Este vídeo no tienen cualquier subtítulo idioma pistas todavía.",
    thisVideoIsMarkedAsSpoiler: "Este vídeo es marcó as spoiler-heavy por su creador.",
    thisVideoOnlyProvidesOriginalAudio: "Este vídeo solo provides original audio con no extra Doblaje audio pistas.",
    thisWebviewDoesNotExposeNative: "Este WebView hace no expose native Remoto Reproducción API. Copia el enlace debajo de a abrir en a TV o external jugador.",
    timeCapsuleCancelled: "Hora Cápsula cancelado.",
    timeCapsuleScheduled: "Hora Cápsula programó!",
    timeCapsuleUpdated: "Hora Cápsula actualizó.",
    toChat: "A Chat",
    toggleSignLanguagePip: "alternar iniciar sesión Idioma PiP",
    toggleSubtitles: "alternar subtítulos",
    translation: "Traducción",
    trending: "Tendencia",
    tryAgain: "Intentar De nuevo",
    unavailable: "no disponible",
    unlockScreen: "Desbloquear pantalla",
    unlockViaLevelOrCoinShop: "Desbloquear mediante Nivel o Moneda Tienda",
    unlockWithPin: "Desbloquear con PIN",
    unmute: "Unmute",
    upNext: "A continuación",
    uploaded: "Subió",
    verifiedCreator: "Verificado Creador",
    verifyPinExtend: "Verificar PIN & Extend",
    videoEnded: "Vídeo terminó",
    videoFailedToLoadCheckConnection: "Vídeo suspendió a cargar. Comprobar conexión o Recargar.",
    videoFramePreview: "Vídeo marco vista previa",
    videoIsNotReadyToCapture: "Vídeo no es listo a Captura.",
    videoLoopSaved: "Vídeo loop se guardó.",
    videoMiniplayer: "Vídeo mini reproductor",
    videoPaused: "Vídeo pausó",
    videoPaused_2: "Vídeo pausó.",
    videoPlaying: "Vídeo reproduciendo",
    videoQuality: "Vídeo calidad",
    videoSceneXRay: "Vídeo Escena X-Ray",
    videoSourceDoesNotAllowCanvas: "Vídeo fuente hace no permitir canvas grabación (CORS).",
    videoSourceIsRestrictedByCors: "Vídeo fuente es restringido por CORS así el marco no se puede exportado.",
    viewOriginal: "Ver Original",
    viewReset: "Ver Restablecer",
    vocalsOffInstrumental: "Vocals: Apagado (Instrumental)",
    voiceActor: "Actor de voz",
    volume: "Volumen",
    waitingRoomActive: "esperando Habitación Activo",
    watchFull: "Ver Full",
    watchLater: "Ver más tarde",
    watchOnKurotube: "Ver en Tubo Negro",
    watchPartyRoom: "Ver Fiesta Habitación",
    watching: "Viendo",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "Va a pausar en terminar de episodio",
    writeAComment: "Escribe un comentario...",
    writeALiveChatMessage: "Escribir a vivir chat enviar mensaje...",
    xRayCardSuggestionNotFound: "X-Ray tarjeta sugerencia no encontró.",
    xRayCardSuggestionSentTo: "Sugerencia de tarjeta X-Ray enviada a la cola de revisión del creador.",
    xRayCardTitleIsRequired: "X-Ray tarjeta título es obligatorio.",
    xRayCardTitleMustBe: "El título de la tarjeta X-Ray debe tener 80 caracteres o menos.",
    xRayVideoInfo: "X-Ray Vídeo Información",
  },
  downloads: {
    allOfflineVideosRemoved: "Todo sin conexión vídeos eliminó",
    allOfflineVideosWereRemovedDownload: "Todo sin conexión vídeos fueron eliminó. Descargar tu favorito vídeos a ver sin móvil datos.",
    deleteAllDownloadedVideos: "Eliminar todo descargó vídeos?",
    downloadPausedBecauseDownloadOverWi: "Descargar pausó porque \"Descargar sobre Wi-Fi solo\" es activado en a móvil conexión.",
    downloaded: "Descargó",
    downloads: "Descargas",
    fileSize: "Tamaño de archivo",
    formatCodec: "formato & Codec",
    free: "Gratis",
    internalAppStorage: "Internal Aplicación almacenamiento",
    loadingMoreDownloadedVideos: "Cargando más descargó vídeos...",
    manage: "Gestionar",
    noDownloadedVideosYet: "No Descargó Vídeos Todavía",
    noOfflineVideosToPlay: "No sin conexión vídeos a jugar",
    offlineDemoDownloadsRestored: "Sin conexión demo descargas restaurado",
    offlineFileDetails: "Sin conexión Archivo Detalles",
    offlineVideoOptions: "Sin conexión vídeo opciones",
    playAll: "Reproducir todo",
    playOfflineVideo: "Jugar Sin conexión Vídeo",
    playingOffline: "Reproduciendo sin conexión",
    removeFromOfflineStorage: "Eliminar de Sin conexión almacenamiento",
    restoreOfflineDemoCollection: "Restaurar Sin conexión Demostración Colección",
    smartRecommendedDownloads: "Inteligente Recomendó Descargas",
    storage: "almacenamiento",
    targetQuality: "objetivo Calidad",
    title: "Título",
    videosBelowCanBePlayedAnytime: "Vídeos debajo de puede ser jugó en cualquier momento sin internet conexión o móvil datos.",
    wiFiOnlyOn: "Wi-Fi Solo En",
    yesDeleteAll: "Sí, Eliminar Todo",
  },
  community: {
    attachment: "[adjunto]",
    add: "+ Añadir",
    addWatchlist: "+ Añadir lista de seguimiento",
    msg_1Hour: "+1 Hora",
    msg_30Coins: "+30 Monedas",
    msg_1TapFill: "1-Tocar rellenar",
    msg_100Completed: "100% completado",
    msg_15Seconds: "15 segundos",
    msg_2DaysAgo: "hace 2 días",
    msg_25VotingOptions: "2–5 Votación opciones",
    msg_30Seconds: "30 segundos",
    msg_5DaysAgo: "hace 5 días",
    msg_5Seconds: "5 segundos",
    msg_60Seconds: "60 segundos",
    accept: "Aceptar",
    acceptRequest: "Aceptar solicitud",
    accountIsRestricted: "Cuenta es restringido.",
    activeTitles: "Activo títulos",
    addAShortNoteOptional: "Añade un corto nota (opcional)...",
    addChannels: "Añadir Canales",
    addPoll: "Añadir encuesta",
    addToCategory: "Añadir a categoría",
    addToPlaylist: "Añadir a Lista de reproducción",
    addYourQuoteComment: "Añadir tu cita comentario...",
    addedToWatchLater: "Añadió a Ver Más tarde",
    airing: "AIRING",
    airingNow: "Airing Ahora",
    allHours: "Todo Horas",
    allSubscriptions: "Todo Suscripciones",
    allowFollowersToParticipateBySending: "permitir seguidores a participate por enviando publicaciones y respuestas",
    allowFollowersToSubmitPostsIn: "permitir seguidores a enviar publicaciones en tu Publicaciones pestaña",
    analytics: "Analíticas",
    animatedGifBannerUploaded: "animado GIF banner subió!",
    animationAndSeriesCollectionsCuratedBy: "Animación y serie collections seleccionado por el creador.",
    animeSeries: "Anime / Serie",
    animeFanClubsCuratedTopicsChat: "Clubes de fans de anime, temas seleccionados, salas de chat y eventos de fiestas de visualización.",
    appearanceIdentityStudioLinks: "Apariencia, Identidad & estudio enlaces",
    approved50Exp: "Aprobó (+50 EXP)",
    archiveChat: "Archivar chat",
    attachImage: "adjuntar imagen",
    attachKurotubeVideo: "adjuntar Tubo Negro vídeo",
    attachPhoto: "adjuntar foto",
    attachVideo: "adjuntar vídeo",
    attachedVideo: "Adjuntó vídeo",
    attachment_2: "adjunto",
    audioDubbing: "Audio Doblaje",
    autoPublish: "Auto-publish",
    autoPublishSchedule: "Auto-Publish Programación",
    automaticallySyncedForEveryVideoAnd: "automáticamente sincronizado para cada vídeo y Corto tú ver.",
    avatarUpdated: "Avatar actualizó!",
    backToCircleDirectory: "Atrás a Círculo Directory",
    backToMessagesList: "Atrás a mensajes lista",
    backToProfileMenu: "Atrás a Perfil menú",
    backToSeriesHub: "Atrás a Serie centro",
    backToToday: "Atrás a Hoy",
    banFromCircle: "prohibición de Círculo",
    bannedMembers: "Prohibió Miembros",
    bannerSafeArea: "Banner Seguro Area",
    beFriendlyRespectFellowMembersNo: "Ser amigable & respect fellow miembros\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Ser amigable y respect fellow miembros.",
    blockUser: "Bloquear usuario",
    bookmarkFavoriteTimestamp: "marcador favorito Marca de tiempo",
    bookmarkMomentStartSec: "marcador momento Empezar (sec)",
    braveSoulGoForgeThoseTrending: "Valiente soul! Ir forge esos tendencias comentarios!",
    broadcasts: "broadcasts",
    byPopularity: "Por popularity",
    calendar: "Calendario",
    cannotSanctionTheCircleOwner: "no puede sanction el Círculo propietario.",
    cannotSendMessageDueToAn: "no puede enviar enviar mensaje debido a an activo bloquear.",
    cannotStartAConversationBecauseOne: "no puede empezar a conversación porque uno fiesta bloqueó el otro.",
    canvasIsUnavailableInNonBrowser: "Canvas no es disponible en non-browser entorno.",
    capsuleTimezone: "Cápsula zona horaria",
    categories: "Categorías",
    categoriesMenu: "Categorías menú",
    categoriesOfChannels: "Categorías de canales",
    categorizeThisChannelForEasierAccess: "Categorize este canal para easier acceso",
    categoryDeleted: "Categoría eliminó.",
    categoryFilter: "Categoría filtro:",
    categoryNameCannotBeEmpty: "Categoría nombre no se puede vacío.",
    categoryOptions: "Categoría opciones",
    categoryTitle: "Categoría título...",
    categoryUpdated: "Categoría actualizó!",
    ch: "ch",
    changeBanner: "Cambiar Banner",
    changeWatchlistStatus: "Cambiar lista de seguimiento estado",
    channelBannerUpdated: "Canal banner actualizó!",
    channelBio: "Biografía del canal",
    channelBioMax3000Words: "Canal biografía max 3000 palabras",
    channelCategoriesUpdated: "Canal categorías actualizó!",
    channelClub: "Canal Club",
    channelCommunityLinkCopiedToClipboard: "Canal comunidad enlace copiado a portapapeles!",
    channelDisplayName: "Canal mostrar nombre",
    channelIdentity: "Canal Identidad",
    channelLinkCopiedToClipboard: "Canal enlace copiado a portapapeles!",
    channelName: "Canal Nombre",
    channelNameCannotBeEmpty: "Canal nombre no se puede vacío",
    channelNotFound: "Canal No Encontró",
    channelSavedToCategory: "Canal se guardó a categoría!",
    channelUrl: "Canal URL",
    channels: "canales",
    channelsSelected: "canales seleccionó",
    channelsYouFollowAreHiddenFrom: "Canales tú seguir son oculto de visitors",
    chatAttachment: "Chat adjunto",
    chatRoomIsQuietSayHello: "Chat habitación es tranquilo. Decir hola a miembros!",
    chatRoomModerationRules: "Chat Habitación Moderación & reglas",
    chatRooms: "Chat Salas",
    choosePhotoFromDevice: "Elegir foto de dispositivo",
    chooseVideoToSend: "Elegir Vídeo a Enviar",
    circleBanRemoved: "Círculo prohibición eliminó.",
    circleCategory: "Círculo Categoría",
    circleInviteCode: "Círculo Invitación Código",
    circleModerationSettingsSaved: "Círculo moderación ajustes se guardó!",
    circleName: "Círculo Nombre",
    circleNameIsRequired: "Círculo nombre es obligatorio.",
    circleNotFound: "Círculo no encontró.",
    circleOwnerCannotLeaveBeforeDeleting: "Círculo propietario no puede salir antes deleting o transferring ownership.",
    circleRules: "Círculo reglas",
    circleRules1PerLine: "Círculo reglas (1 por línea)",
    circlesCommunities: "Círculos & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Reclama misiones de traducción de episodios o doblaje de voz, sube tu pista y gana recompensas del gremio tras la aprobación del creador.",
    claimedBy: "Afirmó por",
    classicBroadcastAlmanac: "Clásico Transmitió Almanac",
    clipsMoments: "Clips & momentos",
    closeComposer: "Cercano composer",
    closeForm: "Cercano Formulario",
    closeImage: "Cercano imagen",
    closeOptions: "Cercano opciones",
    closePreview: "Cercano Vista previa",
    collapseReplies: "contraer respuestas",
    collectionOfVideosYouHaveLiked: "Colección de vídeos tú tienen gustó.",
    commentCannotBeEmpty: "Comentario no se puede vacío.",
    commentOptions: "Comentario opciones",
    commentsDanmaku: "Comentarios / Danmaku",
    commentsAreTurnedOffByThe: "Comentarios son girado apagado por el creador para este vídeo.",
    communityRequested: "Comunidad requested",
    communityScoreDistribution: "Comunidad Puntuación distribución",
    communitySettings: "Comunidad ajustes",
    completed: "Completado",
    connectedLinks: "Conectó Enlaces",
    contextNoteOrTranslationStyle: "contexto nota o traducción style...",
    contributionNotFound: "contribución no encontró.",
    contributionsAreDisabledByTheVideo: "contribuciones son desactivado por el vídeo propietario.",
    conversationArchived: "Conversación archived.",
    conversationNotFound: "Conversación no encontró.",
    conversations: "conversaciones",
    copyInviteCode: "Copia invitación código",
    create: "Crear",
    createCategory: "Crear categoría",
    createCircle: "Crear Círculo",
    createGroup: "Crear Grupo",
    createGroupChat: "Crear grupo chat",
    createGroupChatMax50: "Crear Grupo Chat (Max 50)",
    createNewChatRoom: "Crear Nuevo Chat Habitación",
    createNewCommunityCircle: "Crear Nuevo Comunidad Círculo",
    createNewPlaylist: "Crear nuevo lista de reproducción",
    createPoll: "Crear encuesta",
    createPoll_2: "Crear encuesta",
    createPost: "Crear publicación",
    createTrackQuest: "Crear Pista Quest",
    createYourFirstCircleForAnime: "¡Crea tu primer círculo para anime, temas de debate o clubes de fans de canales!",
    creatorViewerOnKurotube: "Creador & espectador en Tubo Negro.",
    creatorLiveStreamsWillAppearHere: "Creador vivir transmisiones va a aparecer aquí automáticamente.",
    creatorQuickTemplates: "Creador Rápido Templates",
    curatedMultiSeasonEpisodesAutoTracked: "seleccionado multi-season episodios, auto-tracked progreso, y lista de seguimiento gestión.",
    curatedVideoAndAnimationCreatorOn: "seleccionado vídeo y animación creador en Tubo Negro.",
    daytime: "Daytime",
    decline: "Decline",
    declineRequest: "Decline solicitud",
    deleteCategory: "Eliminar categoría",
    deleteComment: "Eliminar comentario",
    deleteMessage: "Eliminar enviar mensaje",
    deletePost: "Eliminar Publicación",
    demoteToMember: "Demote a miembro",
    describeTheFocusOfThisCircle: "Describe el Enfoque de este círculo...",
    directMessages: "directo Mensajes",
    discoverSeries: "Discover Serie",
    discussion: "Debate",
    discussionPosted: "Debate se publicó!",
    dislikeComment: "No me gusta comentario",
    dismissCard: "descartar tarjeta",
    doesNotMeetSyncOrAudio: "No conocer sincronizar o audio calidad standards todavía.",
    downloadPausedBecauseDownloadOverWi: "Descargar pausó porque \"Descargar sobre Wi-Fi solo\" es activado en móvil red.",
    downloadPausedBecauseDownloadOverWi_2: "Descargar pausó porque \"Descargar sobre Wi-Fi solo\" modo es activo en móvil red.",
    downloadPngMemoryCard: "Descargar PNG memoria tarjeta",
    downloadVideoSaveOffline: "Descargar Vídeo (Guardar Sin conexión)",
    dropped: "Abandonado",
    dubbingAudioFormatMustBeMp3: "Doblaje audio formato debe ser .mp3, .wav, .ogg, .webm, .m4a, o .mp4.",
    dynamicPost: "dinámico Publicación",
    earlier: "Earlier",
    editCategory: "Editar categoría",
    editCategory_2: "Editar Categoría",
    editChannel: "Editar Canal",
    editMessage: "Editar enviar mensaje",
    editPost: "Editar publicación",
    editPost_2: "Editar Publicación",
    editTimeCapsule: "Editar Hora Cápsula",
    edited: "editó",
    editingMessage: "Editing enviar mensaje...",
    emojiReaction: "Emoji reacción",
    enterACircleInviteCode: "Entrar a Círculo invitación código.",
    episodeTitleAndReferenceVideoAre: "Episodio título y referencia vídeo son obligatorio.",
    episodes: "episodios",
    episodesWatched: "episodios observó",
    eventNotFound: "Evento no encontró.",
    eventTitle: "Evento Título",
    exampleMangaSpoilers: "ejemplo: manga-spoilers",
    exampleMechaAnimeFanClub: "Ejemplo: Club de fans de anime mecha",
    exampleSpecialEpisodeWatchParty: "Ejemplo: Especial Episodio Ver Fiesta",
    exploreCircles: "Explorar Círculos",
    exploreVideos: "Explorar Vídeos",
    failedToCreateCircle: "No se pudo crear Círculo.",
    failedToCreateEvent: "No se pudo crear evento.",
    failedToCreateGroup: "No se pudo crear grupo.",
    failedToCreateQuestRequest: "No se pudo crear quest solicitud.",
    failedToCreateRoom: "No se pudo crear habitación.",
    failedToExportMemoryCard: "No se pudo Exportar memoria tarjeta.",
    failedToGenerateMemoryPng: "No se pudo generar memoria PNG.",
    failedToImportPlaylistsJson: "No se pudo Importar listas de reproducción JSON.",
    failedToInitialize2dCanvasContext: "No se pudo initialize 2D Canvas contexto.",
    failedToPostSeriesDiscussion: "No se pudo publicación serie Debate.",
    failedToProcessAvatar: "No se pudo proceso avatar: ",
    failedToProcessBanner: "No se pudo proceso banner: ",
    failedToProcessQuestClaim: "No se pudo proceso quest reclamar.",
    failedToQuoteRepost: "No se pudo cita republicar.",
    failedToRenderMemoryCardPreview: "No se pudo render memoria tarjeta vista previa.",
    failedToRepost: "No se pudo republicar.",
    failedToSavePost: "No se pudo guardar publicación.",
    failedToSaveProfile: "No se pudo guardar perfil",
    failedToSaveSettings: "No se pudo guardar ajustes.",
    failedToSendChatRoomMessage: "No se pudo enviar chat habitación enviar mensaje.",
    failedToSendComment: "No se pudo enviar comentario.",
    failedToSendMessage: "No se pudo enviar enviar mensaje.",
    failedToSendToThisUser: "No se pudo enviar a este usuario.",
    failedToShareVideoToChat: "No se pudo compartir vídeo a chat.",
    failedToUnfollow: "No se pudo dejar de seguir",
    failedToUpdateFollowStatus: "No se pudo actualizar seguir estado",
    failedToUpdateMembership: "No se pudo actualizar membership.",
    failedToUpdateWatchlist: "No se pudo actualizar lista de seguimiento.",
    fanForum: "Fan foro",
    fanForumOpenFollowersCanAlso: "Fan foro Abrir — seguidores puede también crear publicaciones.",
    featuredAnimatedSeriesOnKurotube: "Presentó animado serie en Tubo Negro.",
    featuredPostPinnedToTop: "Presentó publicación fijó a superior",
    flashbackOfWatchedVideosMomentClips: "Flashback de vídeos vistos, clips de momentos e insignias de años anteriores",
    followAtLeast1SeriesFirst: "Seguir en menor 1 serie primero a Exportar programaciones a tu calendario (.ics).",
    followCreatorsFirstToAddThem: "Seguir creadores primero a añadir ellos a a categoría.",
    followThisChannel: "seguir este canal",
    followYourFavoriteCreatorsBelowSo: "Seguir tu favorito creadores debajo de así ellos aparecer correcto en tu Suscripciones lista y categorías.",
    followedChannelsHaveNoVideoUploads: "Siguió canales tienen no vídeo subidas todavía.",
    followerDiscussionForum: "Seguidor Debate foro",
    followerPostsEnabled: "Seguidor publicaciones activado",
    followersFollowingListIsPrivatePer: "Seguidores & siguiendo lista es privado por privacidad ajustes.",
    followingSeries: "Siguiendo serie!",
    fullSchedule: "Full Programación",
    gallery: "galería",
    generalTopic: "General Tema",
    generateNewCode: "Generar nuevo código",
    group: "Grupo",
    groupChat: "Grupo Chat",
    groupChatNameIsRequired: "Grupo chat nombre es obligatorio.",
    groupChatName: "Grupo chat nombre...",
    groupChatsSupportUpTo50: "Grupo chats soporte arriba a 50 miembros.",
    haveAnInviteCodeEnterCode: "Tienen an invitación código? Entrar código...",
    hideFollowingList: "Ocultar Siguiendo lista",
    hideSceneStrip: "Ocultar Escena Strip",
    hideSpoilers: "Ocultar spoilers",
    highQualityAnimationMusicVideoAnd: "High-quality animación, música vídeo, y independent documental canal.",
    history: "Historial",
    historyOptions: "Historial opciones",
    image: "Imagen",
    imagePreview: "Imagen vista previa",
    importJson: "Importar JSON",
    inProgress: "En Progreso",
    incognitoModeIsActiveCurrentWatches: "incógnito Modo es activo: actual watches y Privado Vault artículos son nunca añadió a recuerdos.",
    incomingMessageRequests: "entrante Enviar mensaje Solicitudes",
    independentCreativeChannelOnKurotubeShowcasing: "Canal creativo independiente en Tubo Negro que muestra animación original, vídeos musicales de J-pop, documentales detrás de cámaras y obras visuales exclusivas.",
    interactionVisibility: "Interacción & Visibilidad",
    invalidChatRoomName: "No válido chat habitación nombre.",
    invalidReleaseTime: "No válido lanzamiento hora.",
    invalidSeasonForThisSeries: "No válido temporada para este serie.",
    inviteCodeIsInvalidOrExpired: "Invitación código no es válido o caducado.",
    inviteCodeUpdated: "Invitación código actualizó.",
    isNotSomeoneYouFollowAccept: "no es someone tú seguir. Aceptar enviar mensaje solicitud?",
    isTyping: "es Typing...",
    join: "Unirse",
    joinRequestSentToModerators: "¡Solicitud para unirse enviada a los moderadores!",
    joinRequests: "Unirse Solicitudes",
    joinRoom: "Unirse Habitación",
    joinThisCircleFirstToSend: "Unirse este Círculo primero a enviar mensajes.",
    joinedOnOct142025: "Unió en Oct 14, 2025",
    k: "K",
    kickMember: "Kick miembro",
    kidsProfileName: "Niños perfil nombre...",
    kurotubeStickers: "Tubo Negro Stickers",
    kurotubeUser: "Tubo Negro Usuario",
    languageAndSubtitleSupportIsAvailable: "Idioma y subtítulo soporte es disponible en Indonesio, Inglés (Nosotros), Inglés (UK), Japonés, Coreano, Mandarin, Español, Français, Deutsch, Português, Árabe, Tailandés, Tiếng Việt, y Ruso.",
    languageAndTrackLabelAreRequired: "Idioma y pista label son obligatorio.",
    languageCodeIsRequired: "Idioma código es obligatorio.",
    latest: "Más recientes",
    latestAnimation: "Más reciente Animación",
    levelTier: "Nivel nivel",
    library: "Biblioteca",
    liked: "Gustó",
    likedClip: "Gustó Clip",
    likedVideos: "Gustó vídeos",
    likedVideos_2: "Videos que me gustan",
    linkCopied: "Enlace copiado!",
    linkVideo: "Enlace vídeo",
    links: "Enlaces",
    loadingChannel: "Cargando Canal...",
    loadingCircle: "Cargando Círculo...",
    loadingCircles: "Cargando Círculos...",
    loadingComments: "Cargando comentarios...",
    loadingMemoriesArchive: "Cargando archivo de recuerdos...",
    loadingQuestBoard: "Cargando quest tablero...",
    loadingSchedule: "Cargando programación...",
    loadingSeries: "Cargando serie...",
    m: "M",
    managePlaylistsInStudio: "Gestionar Listas de reproducción en Estudio",
    markAsSpoiler: "marcar as Spoiler",
    markCommentAsSpoiler: "marcar comentario as spoiler",
    markWatched: "marcar Observó",
    maximum9ImagesPerPost: "máximo 9 imágenes por publicación.",
    maximumGifFileSizeIs15: "máximo GIF archivo tamaño es 15 MB",
    member: "Miembro",
    memberBannedFromCircle: "Miembro prohibió de Círculo.",
    memberKicked: "Miembro pateó.",
    members: "Miembros",
    membersList: "Miembros lista",
    memoriesCategoryFilter: "recuerdos categoría filtro",
    memoriesTimezone: "recuerdos zona horaria",
    memoryCardIsReadyToShare: "memoria tarjeta es listo a compartir!",
    memoryCardSharingCancelled: "memoria tarjeta compartiendo cancelado.",
    message: "Enviar mensaje",
    messageFilteredSmartFilterBlockedWords: "Enviar mensaje filtered (Inteligente Filtro / Bloqueó Palabras) — Toca para espectáculo",
    messageRequestAccepted: "Enviar mensaje solicitud aceptó!",
    messageRequestDeclined: "Enviar mensaje solicitud declined.",
    messageUpdated: "Enviar mensaje actualizó.",
    more: "más",
    moreInfo: "Más Información",
    moreOptions: "Más opciones",
    mostRelevant: "Mayoría relevant",
    mostVideos: "Mayoría vídeos",
    mostViewed: "Mayoría viewed",
    music: "Música",
    muteChatNotifications: "Silenciar notificaciones del chat",
    muteRemoved: "Silencio eliminado.",
    muteUser: "Silenciar usuario",
    myCircles: "Mi Círculos",
    myClip: "Mi Clip",
    mySubmissions: "Mi Submissions",
    new1On1Chat: "Nuevo 1-on-1 chat",
    newCategory: "Nuevo categoría",
    newCategory_2: "Nuevo Categoría",
    newCategoryCreated: "Nuevo categoría creó!",
    newPlaylist: "Lista de reproducción nueva",
    newPost: "Nuevo Publicación",
    newRoom: "Nuevo Habitación",
    newestReleases: "Newest lanzamientos",
    next: "Siguiente",
    nextDate: "Siguiente fecha",
    nextDay: "Siguiente día",
    nextMonth: "Siguiente mes",
    next_2: "Siguiente:",
    night: "Noche",
    noCategoriesYetTapNewCategory: "No categorías todavía. Tocar \"+ Nuevo categoría\" a crear uno.",
    noChannelCategoriesYet: "No canal categorías todavía.",
    noChannelsInThisCategoryYet: "No canales en este categoría todavía.",
    noCirclesFoundYet: "No se encontró Círculos todavía",
    noCommentsYetBeTheFirst: "No comentarios todavía. Ser el primero a comentario!",
    noCommentsYetBeTheFirst_2: "No comentarios todavía. Ser el primero!",
    noConversationsInThisTabYet: "No conversaciones en este pestaña todavía.",
    noDiscussionsYet: "No discussions todavía.",
    noEpisodesAddedToThisSeason: "No episodios añadió a este temporada todavía.",
    noFollowedChannelsYet: "No Siguió Canales Todavía",
    noHistoryMatchesYourFilters: "No historial partidos tu filtros.",
    noLiveStreamsRightNow: "No Vivir transmisiones Correcto Ahora",
    noMatchingCategories: "No coincidentes categorías.",
    noMatchingSeriesFound: "No se encontró coincidentes serie.",
    noMessagesYet: "No mensajes todavía",
    noMessagesYetStartAConversation: "No mensajes todavía. Empezar a conversación o compartir tu favorito vídeo!",
    noPostsInThisCategoryYet: "No publicaciones en este categoría todavía.",
    noPostsInThisCircleYet: "No publicaciones en este Círculo todavía.",
    noRequestsMatchingThisFilter: "No solicitudes coincidentes este filtro.",
    noScheduledEpisodesMatchThisFilter: "No programó episodios partido este filtro.",
    noSpamHarmfulLinksOrUnmarked: "No Spam, dañino enlaces, o unmarked spoilers.",
    noVideos: "No Vídeos",
    noVideosInThisCollectionYet: "No vídeos en este colección todavía.",
    noVideosToPlay: "No vídeos a jugar",
    noWatchActivityYet: "No ver actividad todavía.",
    noWatchPartyEventsScheduledYet: "No Ver Fiesta eventos programó todavía.",
    noWatchlistItemsInThisStatus: "No lista de seguimiento artículos en este estado.",
    none: "Ninguno",
    notAuthorizedToDeleteThisMessage: "No autorizó a eliminar este enviar mensaje.",
    notAuthorizedToEditThisPost: "No autorizó a editar este publicación.",
    notificationPreferenceUpdated: "Notificación preferencia actualizó.",
    off0s: "Apagado (0s)",
    offAir: "Off-Air",
    oldestReleases: "Más antiguos lanzamientos",
    onKurotube: "en Tubo Negro",
    onAir: "ON-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Solo creadores o administradores puede gestionar serie.",
    onlyTheCircleOwnerCanChange: "Solo el Círculo propietario puede cambiar moderador roles.",
    onlyTheCircleOwnerOrModerators: "Solo el Círculo propietario o Moderadores puede perform este acción.",
    onlyTheClaimerOrAnAdmin: "Solo el claimer o an administrador puede lanzamiento este reclamar.",
    onlyTheVideoOwnerCanChange: "Solo el vídeo propietario puede cambiar contribución permisos.",
    onlyTheVideoOwnerOrAn: "Solo el vídeo propietario o an administrador puede aprobar/rechazar este contribución.",
    openHistory: "Abrir Historial",
    openVideoDetails: "Abrir Vídeo Detalles",
    originalPostNotFound: "Original publicación no encontró.",
    pauseHistory: "Pausar historial",
    pendingApproval: "Pendiente aprobación",
    personalized: "Personalized",
    photo: "Foto",
    photoGallery: "Foto galería",
    pin: "Fijar",
    pinChat: "Fijar chat",
    pinPost: "Fijar publicación",
    planToWatch: "Planeo ver",
    playAll: "Jugar todo",
    playInShorts: "Jugar en Shorts",
    playNow: "Jugar ahora",
    playlistMenu: "Lista de reproducción menú",
    playlistName: "Lista de reproducción nombre...",
    playlistOptions: "Lista de reproducción opciones",
    playlistTitle: "Lista de reproducción Título",
    playlistsExportedToJson: "Listas de reproducción exportado a JSON!",
    pleaseSignInFirstToSave: "Por favor iniciar sesión en primero a guardar a lista de seguimiento.",
    pleaseSignInFirstToSubmit: "Por favor iniciar sesión en primero a enviar a contribución.",
    pleaseSignInFirst: "Por favor iniciar sesión en primero.",
    pleaseSignInToFollowThis: "Por favor iniciar sesión en a seguir este serie.",
    pleaseSignInToMarkEpisodes: "Por favor iniciar sesión en a marcar episodios.",
    pleaseSignInToSubmitA: "Por favor iniciar sesión en a enviar a valoración.",
    pollNotFound: "encuesta no encontró.",
    postContainsSpoilers: "Publicación contiene Spoilers",
    postContentCannotBeEmpty: "Publicación contenido no se puede vacío.",
    postDeleted: "Publicación eliminó.",
    postLinkCopiedToClipboard: "Publicación enlace copiado a portapapeles",
    postLinkCopied: "Publicación enlace copiado!",
    postNewQuest: "Publicación Nuevo Quest",
    postNotFound: "Publicación no encontró.",
    postOptions: "Publicación opciones",
    postPinnedToTopOfFeed: "Publicación fijada en la parte superior del feed",
    postPinned: "Publicación fijó.",
    postScheduledForAutomaticPublishing: "Publicación programó para automático publicación.",
    postUpdated: "Publicación actualizó.",
    posting: "Posting...",
    posts: "Publicaciones",
    prev: "Prev",
    previousDate: "Anterior fecha",
    previousDay: "Anterior día",
    previousMonth: "Anterior mes",
    privateApprovalCode: "Privado (aprobación / Código)",
    privateFollowingList: "Privado Siguiendo lista",
    privateVideos: "Privado vídeos",
    profileAndChannelUpdated: "Perfil y canal actualizó!",
    publicInstantJoin: "Público (Instant Unirse)",
    publicOpenForum: "Público • Abrir foro",
    publicVideos: "Público vídeos",
    publish: "Publicar",
    publishEvent: "Publicar Evento",
    publishFailed: "Publicar Suspendió",
    publishRequest: "Publicar Solicitud",
    questBoard: "Quest tablero",
    questClaimReleased: "Quest reclamar lanzado.",
    questClaimedSubmitYourTrack: "Quest afirmó! Enviar tu pista.",
    questRequestPublished: "Quest solicitud se publicó!",
    quoteRepostPublished: "cita republicar se publicó!",
    ratingScoreMustBeBetween1: "Valoración puntuación debe ser entre 1 y 10.",
    ratings: "ratings",
    recentConversations: "Reciente conversaciones",
    recentlyAdded: "Recently añadió",
    recentlyFollowed: "Recently siguió",
    recentlySubscribed: "Recently se suscribió",
    referenceVideoNotFoundInDatabase: "referencia vídeo no encontró en base de datos.",
    refreshMemories: "Actualizar recuerdos",
    rejectionNote: "Rejection nota:",
    relatedZone: "Related zona",
    releaseCalendar: "Lanzamiento Calendario",
    releaseScheduleNotFound: "Lanzamiento programación no encontró.",
    release: "Lanzamiento:",
    released: "Lanzado",
    remind: "recordar",
    remindMe: "recordar Me",
    reminded: "Reminded",
    reminderEnabledYouWillBeNotified: "Recordatorio activado! Tú va a ser notified cuando ello lanzamientos.",
    reminderRemoved: "Recordatorio eliminó.",
    reminderTurnedOff: "Recordatorio girado apagado.",
    removeAttachedVideo: "Eliminar adjuntó vídeo",
    removeFromHistory: "Eliminar de historial",
    removeFromHistory_2: "Eliminar de Historial",
    removeLink: "Eliminar enlace",
    removeNewImage: "Eliminar nuevo imagen",
    removeOption: "Eliminar opción",
    removedFromWatchHistory: "Eliminó de ver historial",
    removedFromWatchLater: "Eliminó de Ver Más tarde",
    reply: "Responder",
    replyAdded: "Responder añadió",
    replyToMessage: "Responder a enviar mensaje",
    replyingTo: "Replying a",
    reportCircle: "Denunciar Círculo",
    reportMessage: "Denunciar enviar mensaje",
    reportPost: "Denunciar Publicación",
    repost: "republicar",
    repostPreview: "republicar vista previa",
    repostedToFeed: "¡Republicado en el feed!",
    requestDeclined: "Solicitud declined.",
    requestNotFound: "Solicitud no encontró.",
    requestToJoin: "Solicitud a Unirse",
    resetDraft: "Restablecer borrador",
    resetDraft_2: "Restablecer Borrador",
    resumeHistory: "Reanudar Historial",
    rsvpCancelled: "RSVP cancelado.",
    rules1PerLine: "reglas (1 por línea)",
    saveChanges: "Guardar cambios",
    saveChannelToCategory: "Guardar canal a categoría",
    saveChannelTo: "Guardar canal a...",
    saveToWatchLater: "Guardar en Ver Más tarde",
    savedOffline: "Guardó sin conexión",
    savedPlaylistsArePrivate: "Guardó Listas de reproducción Son Privado",
    savedTitles: "Guardó títulos",
    savedToWatchLater: "Guardó a Ver Más tarde",
    scheduleAsTimeCapsuleConfidentialUntil: "Programación as Hora Cápsula (Confidential hasta Desbloquear)",
    schedulePost: "Programación publicación",
    scheduleRelease: "Programación Lanzamiento",
    scheduleWatchParty: "Programación Ver Fiesta",
    searchCategories: "Buscar categorías",
    searchCategories_2: "Buscar categorías...",
    searchCategory: "Buscar categoría",
    searchCircleNameOrTopic: "Buscar círculo nombre o #topic...",
    searchConversations: "Buscar conversaciones",
    searchConversations_2: "Buscar conversaciones...",
    searchInChat: "Buscar en chat",
    searchKurotubeVideosToAttach: "Buscar Tubo Negro vídeos a adjuntar...",
    searchMessagesOrVideoTitles: "Buscar mensajes o vídeo títulos...",
    searchNameOrUsername: "Buscar nombre o @username...",
    searchPosts: "Buscar publicaciones",
    searchPostsOrTopics: "Buscar publicaciones o temas...",
    searchSeriesOrTag: "Buscar serie o #tag...",
    searchUsersToDm: "Buscar usuarios a Dm...",
    searchVideoOrLanguage: "Buscar vídeo o idioma...",
    searchVideoTitle: "Buscar vídeo título...",
    searchVideoTitlesOrCreatorsIn: "Buscar vídeo títulos o creadores en historial...",
    seasonNotFound: "Temporada no encontró.",
    seasonTitleIsRequired: "Temporada título es obligatorio.",
    seasonsArchiveWatchlist: "Archivo de temporadas y lista de seguimiento",
    selectAVideoForWatchParty: "Seleccionar a vídeo para Ver Fiesta.",
    selectAtLeast1OtherMember: "Seleccionar en menor 1 otro miembro a crear a grupo chat.",
    selectOrStartAChat: "Seleccionar o Empezar a Chat",
    selectVideo: "Seleccionar vídeo",
    sendMessage: "Enviar enviar mensaje",
    sendRealTime1On1: "Envía mensajes 1 a 1 en tiempo real o crea grupos de hasta 50 miembros con el uso compartido de vídeos de Tubo Negro.",
    sendRoomMessage: "Enviar habitación enviar mensaje",
    seriesCatalog: "Serie catálogo",
    seriesNotFound: "Serie no encontró.",
    seriesSpotlight: "Serie SPOTLIGHT",
    seriesTitleIsRequired: "Serie título es obligatorio.",
    seriesLevelDiscussionIsSeparateFrom: "Series-level Debate es separate de individual episodio comentarios y Danmaku.",
    shareAClipAnimeTheoryOr: "Comparte un clip, una teoría de anime o tu próxima actualización...",
    shareAPreviewTheoryOrNext: "Compartir a vista previa, theory, o siguiente actualizar...",
    shareAnnouncementsProductionClipsOrQuestions: "Comparte anuncios, clips de producción o preguntas...",
    shareLink: "Compartir Enlace",
    shareMemoryCard: "Compartir memoria tarjeta",
    sharePost: "Compartir publicación",
    shareTheoriesOrSeriesLevelReview: "Compartir theories o series-level reseña...",
    shareToDynamicPostsFeed: "Compartir en el feed de publicaciones dinámicas",
    shareVideoLink: "Compartir Vídeo Enlace",
    shareVideoToChatPost: "Compartir Vídeo a Chat / Publicación",
    showAllCategories: "Espectáculo Todo Categorías",
    showOrHideSceneStrip: "Espectáculo o ocultar escena strip",
    shows: "Espectáculos",
    signInToClaimRequests: "Iniciar sesión a reclamar solicitudes.",
    signInToCreateAPlaylist: "Iniciar sesión a crear a lista de reproducción.",
    signInToCreateASubtitle: "Iniciar sesión a crear a subtítulo/Doblaje solicitud.",
    signInToDiscussThisSeries: "Iniciar sesión a discuss este serie.",
    signInToEnableReleaseReminders: "Iniciar sesión a activar lanzamiento recordatorios.",
    signInToExportFollowedSeries: "Iniciar sesión a Exportar siguió serie calendario.",
    signInToFollowThisSeries: "Iniciar sesión a seguir este serie.",
    signInToLikePosts: "Iniciar sesión a gustar publicaciones.",
    signInToManageYourWatchlist: "Iniciar sesión a gestionar tu lista de seguimiento",
    signInToMarkEpisodeProgress: "Iniciar sesión a marcar episodio progreso.",
    signInToRateThisSeries: "Iniciar sesión a tasa este serie.",
    signInToReviewContributions: "Iniciar sesión a reseña contribuciones.",
    signInToSave: "Iniciar sesión a guardar",
    signInToSaveToWatch: "Iniciar sesión a guardar a Ver Más tarde",
    signInToSaveToYour: "Iniciar sesión a guardar a tu lista de seguimiento.",
    signInToSendVideosTo: "Iniciar sesión a enviar vídeos a directo o grupo chats.",
    signInToSharePosts: "Iniciar sesión a compartir publicaciones.",
    signInToUpvoteRequests: "Iniciar sesión a upvote solicitudes.",
    signInToUpvote: "Iniciar sesión a upvote.",
    signInToViewFollowedChannels: "iniciar sesión En a Ver Siguió Canales",
    signInToVoteInPolls: "Inicia sesión para votar en encuestas.",
    signInToYourKurotubeAccount: "Iniciar sesión a tu Tubo Negro cuenta a enviar directo mensajes y unirse En tiempo real grupo chats.",
    simulcastReleaseCalendar: "Simulcast Lanzamiento Calendario",
    slowModeSeconds: "Lento Modo (segundos)",
    sortBy: "ordenar por",
    start1On1Chat: "Empezar 1-on-1 Chat",
    startWatchingAnyVideoOrShort: "Empezar Viendo cualquier vídeo o Corto — tu actividad va a aparecer correcto aquí.",
    startsAt: "Starts en",
    subProfileWithKidFriendlyContent: "Subperfil con filtro de contenido apto para niños",
    submitTrack: "Enviar Pista",
    subscriptionOptions: "Suscripción opciones",
    subscriptionsExportedToOpml: "Suscripciones exportado a OPML",
    subscriptionsFeed: "Suscripciones Feed",
    subtitleDubbingQuestBoard: "Subtítulo & Doblaje Quest tablero",
    subtitleFileHasNoValidDialogue: "Subtítulo archivo tiene no válido dialogue cues.",
    subtitleFormatMustBeVttSrt: "Subtítulo formato debe ser .vtt, .srt, o .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Tocar cualquier destacó fecha a inspect lanzamientos",
    tapCardForProfileFullCatalog: "Tocar tarjeta para perfil & full catálogo",
    targetEpisode: "objetivo Episodio",
    targetUserNotFound: "objetivo usuario no encontró.",
    targetVideo: "objetivo Vídeo",
    targetVideoNotFound: "objetivo vídeo no encontró.",
    tellViewersAboutYourChannelAnd: "Decir espectadores sobre tu canal y subir programación...",
    the15MinutePostEditWindow: "el 15-minuto publicación editar ventana tiene caducado.",
    theAccountOwnerHasHiddenSaved: "el cuenta propietario tiene oculto se guardó listas de reproducción por su privacidad preferencias.",
    theChannelOwnerHasTemporarilyDisabled: "El propietario del canal ha desactivado temporalmente las publicaciones de seguidores.",
    theCreatorDisabledCommunityContributionsFor: "el creador desactivado comunidad contribuciones para este vídeo.",
    thisRequestHasAlreadyBeenFulfilled: "Este solicitud tiene ya sido fulfilled.",
    thisUserDoesNotAcceptIncoming: "Este usuario hace no aceptar entrante mensajes.",
    timeCapsule: "Hora Cápsula",
    timeCapsuleMode: "Hora Cápsula Modo",
    timeCapsuleUnlockTime: "Hora Cápsula Desbloquear hora",
    timeCapsuleCommentContentIsLocked: "Time-capsule comentario contenido es bloqueó hasta Desbloquear hora.",
    today: "Hoy",
    toggleWatchlist: "alternar lista de seguimiento",
    tomorrow1200: "Mañana 12:00",
    tonight1900: "Esta noche 19:00",
    topComments: "superior Comentarios",
    topRated: "superior Rated",
    topic: "Tema",
    topicTag: "Tema Etiqueta",
    totalEpisodes: "Total Episodios",
    trackType: "Pista tipo",
    translateComment: "Translate comentario",
    tryChangingYourSearchKeywordsOr: "Intentar cambiar tu buscar palabras clave o seleccionando el \"Todo\" filtro.",
    unableToOpenConversation: "Incapaz a abrir conversación.",
    unableToOpenDmConversation: "Incapaz a abrir Dm conversación.",
    unclaim: "Unclaim",
    unfollow: "Dejar de seguir",
    unfollowedSeries: "dejado de seguir serie.",
    unsupportedFormatChoosePngJpgJpeg: "No compatible formato. Elegir .png, .jpg, .JPEG, .heic, o .gif",
    upTo9Images: "Arriba a 9 imágenes",
    uploadImage: "Subir imagen",
    user: "Usuario",
    videoFeed: "Vídeo Feed",
    videoLinkCopied: "Vídeo enlace copiado!",
    videoOptions: "Vídeo opciones",
    videoRemovedFromWatchHistory: "Vídeo eliminó de ver historial.",
    videoSentToNewChat: "¡Vídeo enviado a un nuevo chat!",
    videoSharedToConversation: "Vídeo compartió a conversación!",
    videoSharedToDynamicPostsFeed: "¡Vídeo compartido en el feed de publicaciones dinámicas!",
    videosYouSavedToWatchLater: "Vídeos tú se guardó a ver más tarde.",
    videosYouWatchWillAutomaticallyAppear: "Vídeos tú ver va a automáticamente aparecer aquí.",
    viewChannel: "Ver Canal →",
    viewFullWeeklySchedule: "Ver Full Semanal Programación",
    viewKurowrapped: "Ver KuroWrapped",
    viewPlaylist: "Ver lista de reproducción",
    viewPlaylistDetails: "Ver lista de reproducción detalles",
    viewSeries: "Ver Serie",
    viewVideo: "Ver Vídeo",
    viewVideoFeed: "Ver Vídeo Feed",
    viewer: "espectador",
    viewingFollowersList: "Viewing seguidores lista",
    visual: "Visual:",
    vote: "Votar",
    votes: "votes",
    votes_2: "Votes",
    watchHistory: "Historial de visualización",
    watchHistoryIsEmpty: "Historial de visualización es vacío",
    watchHistoryRecordingPaused: "Historial de visualización grabación pausó.",
    watchHistoryRecordingResumed: "Historial de visualización grabación reanudó.",
    watchParty: "Fiesta de visualización",
    watchPartyEventTitleIsRequired: "Ver Fiesta evento título es obligatorio.",
    watchPartyScheduleCreated: "Ver Fiesta programación creó!",
    watchSeries: "Ver Serie",
    watching: "Viendo",
    watchlist: "lista de seguimiento",
    watchlistCompletion: "lista de seguimiento Completion",
    watchlistStatus: "lista de seguimiento estado",
    watchlistStatus_2: "lista de seguimiento Estado",
    watchlistUpdated: "lista de seguimiento actualizó",
    whenYouWatchAnimeCreateHighlight: "Cuando veas anime, crees clips destacados o desbloquees insignias hoy, esos momentos volverán a aparecer en esta fecha el año que viene.",
    wordFilterCommaSeparated: "Palabra Filtro (comma-separated)",
    words: "palabras",
    writeAConfidentialMessageForThe: "Escribir a confidential enviar mensaje para el future...",
    writeAMessageOrAttachMedia: "Escribir a enviar mensaje o adjuntar multimedia primero.",
    writeAMessageAttachAnImage: "Escribir a enviar mensaje, adjuntar an imagen, o elegir a vídeo a enviar.",
    writeAMessage: "Escribir a enviar mensaje...",
    writeAReply: "Escribe una respuesta...",
    writeYourPostContentFirst: "Escribir tu publicación contenido primero",
    yesterday: "Ayer",
    you: "Tú",
    youAreBannedFromThisCircle: "No eres prohibió de este Círculo.",
    youAreNotAMemberOf: "No eres no a miembro de este conversación.",
    youCannotBlockOrMuteYour: "No puedes bloquear ni silenciar tu propia cuenta.",
    youCannotEditThisMessage: "No puedes editar este enviar mensaje.",
    youCannotMessageYourOwnAccount: "No puedes enviar mensaje tu propio cuenta.",
    youDoNotHavePermissionTo: "No tienes permiso para editar serie propio por otro creador.",
    youHaveNotSubmittedAnyContributions: "No tienes se sometió cualquier contribuciones todavía.",
    youLeftTheCircle: "Tú salió el Círculo.",
    yourAccountIsCurrentlyRestricted: "Tu cuenta es actualmente restringido.",
    yourAccountIsSuspendedAndCannot: "Tu cuenta es suspended y no puede perform social interactions.",
    yourCategory: "Tu categoría",
    yourCustomPlaylistsAndWatchLater: "Tu personalizado listas de reproducción y Ver Más tarde colección.",
    yourRating110: "Tu Valoración (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] detectado",
    speakerLabelsDetected: " • Ponente labels detectado",
    areAutoDetected: " son auto-detectado).",
    atOnce: " en una vez.",
    selectChannelVideo: "-- Seleccionar Canal Vídeo --",
    optional: "(Opcional)",
    addEpisodeToSeason: "+ Añadir Episodio a Temporada",
    addOption: "+ Añadir Opción",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: transmisión en vivo de baja latencia directamente desde la cámara con tokens de sala por creador.",
    msg_100Standard: "100 (Estándar)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live o Livepeer Studio: ingieren transmisiones RTMP de aplicaciones OBS/móvil y distribuyen URLs HLS (.m3u8) al reproductor de Tubo Negro.",
    msg_250Strict: "250 (Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Mientras tanto, usa la función Estreno de arriba para fiestas de visualización sincronizadas con sala de espera y chat en vivo real.",
    msg_30QuickTest: "30 (Rápido Probar)",
    aRevokedApiKeyCannotBe: "A revocado API llave no se puede rotated. Crea un nuevo llave.",
    aRevokedWebhookCannotBeRe: "Un webhook revocado no se puede volver a activar.",
    aBExperimentStarted: "A/B experimento inició!",
    aBExperiments: "A/B experimentos",
    aBExperimentsTitleThumbnail: "A/B experimentos (Título & Miniatura)",
    aVDurationDelta: "A/V Duration Delta",
    accountSuspensionBan: "Cuenta Suspension (prohibición)",
    activeEventsOnVideo: "Activo Eventos en Vídeo",
    activeThumbnailPreview: "Activo miniatura vista previa",
    addCard: "Añadir Tarjeta",
    addChapter: "Añadir Capítulo",
    addCharacterVoiceActorMusicLocation: "Añadir personaje, voz actor, música, Ubicación & Curiosidades detalles en el Línea de tiempo",
    addDescription: "Añadir descripción",
    addDetails: "Añadir detalles",
    addEndScreen: "Añadir Terminar Pantalla",
    addEventToTimeline: "Añadir Evento a Línea de tiempo",
    addFromGallery: "Añadir de galería",
    addOption_2: "Añadir Opción",
    addRecordingLocationAndChooseA: "Añadir grabación Ubicación y elegir a Tubo Negro categoría zona",
    addShortsAudio: "Añadir Shorts Audio",
    addToPlaylist: "Añadir a la lista de reproducción",
    addVideoInfoTrivia: "Añadir vídeo información & Curiosidades",
    addVideoInteractions: "Añadir vídeo interactions",
    addWebhookSubscription: "Añadir webhook Suscripción",
    additionalEvidenceNoteOptional: "adicional Evidence Nota (Opcional)",
    adminOnly: "Administrador solo.",
    ageRestriction18Only: "Edad restriction (18+ solo)",
    aiContentDisclosed: "IA contenido reveló",
    allAlbums: "Todo albums",
    allChannelVideos: "Todo Canal Vídeos",
    allInteractionsDisabled: "Todo interactions desactivado",
    allTime: "Todo Hora",
    allVisibility: "Todo Visibilidad",
    allowCamera: "permitir Cámara",
    allowCameraAndMicrophoneAccessTo: "permitir cámara y micrófono acceso a empezar grabación Shorts.",
    allowCameraAndMicrophoneSoLive: "permitir cámara y micrófono así Vivir vista previa stays activo.",
    allowEmbeddingEmbedOembed: "permitir incrustación (incrustar & oEmbed)",
    allowOtherCreatorsToUseAudio: "permitir otro creadores a usar audio o clips para Shorts remixes.",
    allowPartnerCreatorsToCollaborateAnd: "permitir partner creadores a collaborate y enlace este vídeo.",
    allowReactionBarAndFloatingReactions: "permitir reacción barra y floating reacciones a lo largo de el vídeo Línea de tiempo.",
    allowReactionDuets: "permitir Reacción Duets",
    allowTheDislikeFeedbackButtonTo: "permitir el No me gusta comentarios botón a aparecer debajo de el jugador.",
    allowThisVideoToBeEmbedded: "permitir este vídeo a ser embedded en external sites mediante chromeless incrustar, oEmbed, y RSS.",
    allowViewersToCapturePngWebp: "permitir espectadores a Captura PNG/WebP Marcos o grabar corto loops de este vídeo.",
    allowViewersToClip560s: "permitir espectadores a clip 5-60s segmentos a compartir en a Clip page.",
    allowViewersToRecordSideBy: "permitir espectadores a grabar side-by-side o Imagen en imagen reacción vídeos con original fuente credit.",
    allowViewersToSubmitCommunitySubtitles: "permitir espectadores a enviar comunidad subtítulos o Doblaje pistas para este vídeo.",
    allowViewersToWriteAndDiscuss: "permitir espectadores a escribir y discuss en el comentarios section.",
    alreadyLiveAiredNow: "Ya Vivir / Transmitió Ahora",
    alteredOrSyntheticAiContent: "Alteró o sintético IA contenido",
    alternativeVideoResolution: "Alternativa vídeo resolución",
    alternativeVideoTrackLabel: "Alternativa vídeo pista label",
    anAiUsageDisclosureLabelWill: "An IA uso disclosure label va a ser adjuntó a vídeo detalles.",
    anIssueOccurredWhileLoadingThe: "An problema occurred mientras cargando el Tubo Negro Estudio panel.",
    analyticsTimeRange: "Analíticas hora range",
    analyzingVideo: "Analyzing vídeo...",
    anyoneCanDiscover: "Anyone puede discover",
    apiWebhookUsageMetricsLiveData: "API & webhook uso Metrics (Vivir Datos)",
    apiKeyCreatedSaveItNow: "API llave creó. Guardar ello ahora porque ello es solo mostrado una vez.",
    apiKeyName: "API Llave Nombre",
    apiKeyNameCannotBeEmpty: "API llave nombre no se puede vacío.",
    apiKeyNotFoundOrDoes: "API llave no encontró o hace no belong a tú.",
    apiKeyPermanentlyRevoked: "API llave permanently revocado.",
    apiKeyRotatedThePreviousKey: "API llave rotated. el anterior llave fue deactivated immediately.",
    appealApproved: "apelar Aprobó",
    appealReason: "apelar motivo",
    appealReasonIsRequired: "apelar motivo es obligatorio.",
    appealRecordNotFound: "apelar grabar no encontró.",
    appealSentToAdminModerationTeam: "Recurso enviado al equipo de moderación del administrador",
    appears: "Appears",
    applyVisibility: "Aplicar Visibilidad",
    applyWinner: "Aplicar Ganador",
    approvePublishCard: "Aprobar & Publicar Tarjeta",
    approveShow: "Aprobar & espectáculo",
    asset: "Asset:",
    attachYourChannelVideoOptional: "adjuntar Tu Canal Vídeo (opcional)",
    attributes: "Attributes",
    audience: "Audiencia",
    audienceRetentionCurvePerSecond: "Audiencia retención Curve (Por Segundo)",
    audioDescriptionAd: "Audio Descripción (AD)",
    audioDescriptionAdTracksMustBe: "Audio Descripción (AD) pistas debe ser de tipo audio.",
    audioDubbingInstrumentalTrack: "Audio Doblaje / Instrumental Pista",
    audioDubbingLanguage: "Audio Doblaje idioma",
    audioDubbingTracks: "Audio Doblaje Pistas",
    audioSyncOffsetMilliseconds: "Audio sincronizar desplazamiento milliseconds",
    audioTrackLabel: "Audio pista label",
    audioTrackLabelEGEnglish: "Audio pista label (e.g., Inglés doblaje / Audio Descripción)",
    audio: "Audio:",
    auditHistory: "auditoría Historial",
    authenticationScopes: "autenticación & Scopes",
    authenticationIsRequiredToManageThe: "autenticación es obligatorio a gestionar el Creador API.",
    autoSelectTimerSeconds: "Auto-Select Temporizador (Segundos)",
    avgLatency: "promedio Latency",
    avgViews: "promedio visualizaciones",
    avgWatch: "promedio Ver:",
    back1Second: "Atrás 1 segundo",
    backFromDescription: "Atrás de descripción",
    backToStudioCameraGallery: "Atrás a Estudio Cámara & galería",
    backdrop: "Fondo",
    bearerApiKeyForEndpointTest: "Bearer API Llave para endpoint probar",
    bestPublishingHours: "Mejor publicación Horas",
    blockDanmakuSender: "Bloquear Danmaku sender",
    blockUser: "Bloquear usuario",
    brandSponsorPartnerNameOptional: "Marca / Sponsor Partner Nombre (Opcional)",
    broadcastPremiereDetails: "Transmitió & Estreno Detalles",
    broadcastTitle: "Transmitió Título",
    broadcastTitleCannotBeEmpty: "Transmitió título no se puede vacío.",
    broadcastVisibility: "Transmitió Visibilidad",
    browserWebviewWebrtcSupport: "Navegador/WebView WebRTC Soporte:",
    bulkChangeVisibility: "Bulk cambiar Visibilidad",
    bulkChangeZone: "Bulk cambiar zona",
    by: "Por",
    calloutText: "Callout enviar mensaje",
    calls: "llama",
    cameraHidden: "Cámara oculto",
    cameraIsNotReadyEnableCamera: "Cámara no es listo. Activar cámara permiso a grabar.",
    camera: "Cámara:",
    cancelCheck: "Cancelar Comprobar",
    cancelEdit: "Cancelar Editar",
    cancelTimer: "Cancelar Temporizador",
    cannotRotateTheSecretOnA: "no puede girar el secreto en a revocado webhook.",
    cardTargetVideo: "Tarjeta objetivo vídeo",
    cardsEndScreens: "Tarjetas & Terminar pantallas",
    changeSchedule: "Cambiar Programación",
    channelAnalytics: "Analíticas del canal",
    chapter: "Capítulo",
    chapterEditorTimeline: "Capítulo Editor (Línea de tiempo)",
    chapterMarker: "Capítulo marcador",
    chapterName: "Capítulo nombre",
    chapterTitle: "Capítulo título",
    checkCancelledYouCanRetryAnytime: "Comprobar cancelado. Tú puede reintentar en cualquier momento sin losing borrador cambios.",
    checkVideoQualityBeforePublishing: "Comprobar vídeo calidad antes publicación",
    checksMetadataThumbnailSubtitleOverlapSpeed: "comprobaciones metadatos, miniatura, subtítulo overlap/velocidad, oscuro vídeo Marcos, y audio levels on-device antes publicación. Solo critical problemas bloquear publicación; privado drafts puede siempre ser se guardó.",
    choiceOptions24Options: "elección Opciones (2–4 opciones)",
    chooseARecordingLimitFrom15: "Elegir a grabación límite de 15 a 180 segundos",
    chooseAVideoFrameOrUpload: "Elegir a vídeo marco o subir a personalizado imagen",
    chooseFileFromDevice: "Elegir archivo de dispositivo...",
    chooseMp3AudioFromDevice: "Elegir MP3 / Audio de Dispositivo",
    chunkedUploadQueue: "Chunked Subir Cola",
    cleanChannelStatus: "Limpio Canal Estado",
    clearLanguageSearch: "Despejado idioma buscar",
    clearLocation: "Despejado Ubicación",
    clicks: "Clicks:",
    clipLinkCopied: "Clip enlace copiado!",
    clipPublished: "Clip se publicó!",
    clipTitle: "Clip Título",
    closeAudioPicker: "Cercano audio picker",
    closeBroadcastDetails: "Cercano Transmitió Detalles",
    closeDurationModal: "Cercano duration modal",
    closeKurotubeStudio: "Cercano Tubo Negro Estudio",
    closeLiveBroadcast: "Cercano Vivir Transmitió",
    closeLiveModal: "Cercano vivir modal",
    closePost: "Cercano Publicación",
    closeShortsCamera: "Cercano Shorts Cámara",
    collaboration: "Collaboration",
    collaborationCommentsClipsReactionDuetRemix: "Collaboration, Comentarios, Clips, Reacción dúo, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated etiquetas (Anime, Acción...)",
    commentModerationUpdated: "Comentario moderación actualizó",
    comments: "comments",
    comments_2: "Comentarios",
    community: "Comunidad",
    communityViewerPermissions: "Comunidad & Espectador Permisos",
    communityContributionReviewQueue: "Comunidad contribución Reseña Cola",
    communityContributionsSubDub: "Comunidad contribuciones (Sub & doblaje)",
    communityGuidelinesViolation: "Comunidad guidelines violation",
    communityPostPublished: "Comunidad publicación se publicó",
    communityPostPublished_2: "Comunidad publicación se publicó!",
    confirmReject: "Confirmar Rechazar",
    connectingDeviceCamera: "Connecting dispositivo cámara...",
    connectingLiveCamera: "Connecting Vivir cámara...",
    contentIsIntendedForGeneralAudiences: "Contenido es intended para general audiences, teens, o adultos.",
    contributionRejectedWithReasonSentTo: "Contribución rechazada con el motivo enviado al remitente.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Control quién puede ver este vídeo",
    copiedToClipboard: "Copiado al portapapeles",
    copy: "Copia",
    copyClipLink: "Copia Clip Enlace",
    copyCurl: "Copia cURL",
    copyTheLinkAboveManually: "Copia el enlace encima de manually.",
    correct: "Correcto",
    couldNotDecodeInThisBrowser: "Podría no decode en este navegador",
    coverImageUrl: "Portada imagen URL",
    createATitleTypeToMention: "Crea un título (tipo @ a mencionar a canal)",
    createAVertical916Upload: "Crea un vertical 9:16 subir",
    createClip: "Crear clip",
    createClip560s: "Crear Clip (5–60s)",
    createCommunityPost: "Crear Comunidad Publicación",
    createNewApiKey: "Crear Nuevo API Llave",
    createNewPlaylist: "Crear Nuevo Lista de reproducción",
    createNewSeries: "Crear Nuevo Serie",
    createPost: "Crear Publicación",
    creating: "Creating...",
    creatorApiRestEndpointTester: "Creador API resto Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Creador API, Webhooks & Integration Analíticas",
    creatorChannelNotFoundForThis: "Creador canal no encontró para este cuenta.",
    creatorOriginalWork: "Creador Original Trabajar",
    creatorStudioMenu: "Creador Estudio menú",
    critical: "Critical",
    criticalIssuesFoundDuringPreFlight: "Critical problemas encontró durante previo al vuelo QA comprobar.",
    customThumbnailPngJpgWebp: "Personalizado miniatura (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku moderación actualizó",
    decisionPointBranch: "decisión Punto (Branch)",
    decisionTypeToAppeal: "decisión tipo a apelar",
    declarePaidSponsorshipsOrBrandPartnerships: "Declare pagó sponsorships o marca partnerships",
    defaultPublicationZone: "Predeterminado Publication zona",
    deleteCard: "Eliminar tarjeta",
    deleteChapter: "Eliminar capítulo",
    deleteCommunityPost: "Eliminar comunidad publicación",
    deleteEndScreen: "Eliminar terminar pantalla",
    deletePlaylist: "Eliminar lista de reproducción",
    deletePost: "Eliminar publicación",
    deleteSelected: "Eliminar Seleccionó",
    deleteSeries: "Eliminar Serie",
    deleteVideo: "Eliminar vídeo",
    delta: "Delta",
    devicePhoto: "Dispositivo Foto",
    directViewersToOtherEpisodesOr: "directo espectadores a otro episodios o vídeos en tu canal",
    disableC: "Desactivar C",
    displayFloatingLiveCommentsDirectlyOver: "mostrar floating vivir comentarios directamente sobre el vídeo jugador.",
    doNotAttachAVideo: "Hacer no adjuntar a vídeo",
    doesNotMeetTrackQualityStandards: "No conocer pista calidad standards.",
    donTShowThisVideoTo: "No mostrar este vídeo a espectadores menores de 18.",
    draft: "Borrador",
    draftHidden: "Borrador (Oculto)",
    draftSaved: "Borrador se guardó",
    dragClipEnd: "Arrastrar clip terminar",
    dragClipStart: "Arrastrar clip empezar",
    dragTheScrubberToPreviewLyrics: "Arrastrar el scrubber a vista previa letra timing...",
    dubbedAlternativeVersion: "Dubbed / Alternativa Versión",
    eGOriginalWorkLicensePermission: "e.g. original trabajar licencia permiso o clip contexto",
    edit: "Editar",
    editApprove: "Editar & Aprobar",
    editApproveXRaySuggestion: "Editar & Aprobar X-Ray Sugerencia",
    editTracks: "Editar & Pistas",
    editStreamDetails: "Editar transmisión detalles",
    editThumbnail: "Editar miniatura",
    editVideoThumbnail: "Editar vídeo miniatura",
    editXRayCard: "Editar X-Ray Tarjeta",
    effects: "Efectos",
    enableADisclosureLabelIfVisuals: "Activar a disclosure label si visuals, voices, o realista scenes fueron generado using IA.",
    enableCameraMicrophone: "Activar Cámara & Micrófono",
    enableIfTheVideoCoversPlot: "Activar si el vídeo covers trama endings; espectadores con Spoiler Guardia activado va a obtener a advertencia antes seeing previews/comentarios.",
    end: "Terminar",
    endScreenTargetVideo: "Terminar pantalla objetivo vídeo",
    endScreens: "Terminar pantallas",
    endpointsCopyExamples: "endpoints & Copia Ejemplos",
    enterAtLeast2PollOptions: "Entrar en menor 2 encuesta opciones.",
    enterBroadcastOrPremiereTitle: "Entrar transmitió o Estreno título...",
    episodeAddedToSeason: "Episodio añadió a temporada!",
    episodeTitle: "Episodio Título",
    errorsRateLimit: "Errors / tasa límite",
    eventType: "Evento tipo",
    events: "Eventos:",
    exampleEpicClimaxBattleMoment: "Ejemplo: Épico clímax battle momento!",
    exampleNewEpisodeQACasual: "Ejemplo: Nuevo Episodio Q&A, Casual Chat...",
    exampleStudioAnimediaId: "Ejemplo: Estudio Animedia ID",
    experiments: "experimentos",
    explainWhyThisModerationDecisionShould: "Explain por qué este moderación decisión debería ser reconsidered...",
    failedToAddEpisode: "No se pudo añadir episodio.",
    failedToAddSeason: "No se pudo añadir temporada.",
    failedToApplyBulkAction: "No se pudo aplicar bulk acción.",
    failedToApplyWinner: "No se pudo aplicar ganador.",
    failedToApproveContribution: "No se pudo aprobar contribución.",
    failedToCopyText: "No se pudo copia enviar mensaje.",
    failedToCreateApiKey: "No se pudo crear API llave.",
    failedToCreateClip: "No se pudo crear clip.",
    failedToCreatePlaylist: "No se pudo crear lista de reproducción.",
    failedToCreateSeries: "No se pudo crear serie.",
    failedToCreateWebhook: "No se pudo crear webhook.",
    failedToDeletePlaylist: "No se pudo eliminar lista de reproducción.",
    failedToDeletePost: "No se pudo eliminar publicación.",
    failedToDeleteSeries: "No se pudo eliminar serie.",
    failedToDeleteTrack: "No se pudo eliminar pista.",
    failedToDeleteXRayCard: "No se pudo eliminar X-Ray tarjeta.",
    failedToGenerateAiSubtitles: "No se pudo generar IA subtítulos.",
    failedToImportShortVideo: "No se pudo Importar Corto vídeo.",
    failedToLoadStudioApiData: "No se pudo cargar Estudio API datos.",
    failedToLoadStudioManagementData: "No se pudo cargar estudio gestión datos.",
    failedToModerateComment: "No se pudo moderate comentario.",
    failedToModerateDanmaku: "No se pudo moderate Danmaku.",
    failedToPrepareVideoDraft: "No se pudo prepare vídeo borrador.",
    failedToProcessGalleryVideo: "No se pudo proceso galería vídeo.",
    failedToProcessSuggestion: "No se pudo proceso sugerencia.",
    failedToProcessXRaySuggestion: "No se pudo proceso X-Ray sugerencia.",
    failedToPublishPost: "No se pudo publicar publicación.",
    failedToReachWebhookEndpointCheck: "No se pudo contactar con el endpoint del webhook (comprueba CORS / la conectividad del servidor).",
    failedToReadVideoFileMetadata: "No se pudo leer vídeo archivo metadatos.",
    failedToRejectContribution: "No se pudo rechazar contribución.",
    failedToReorderCards: "No se pudo reorder tarjetas.",
    failedToRevokeApiKey: "No se pudo revocar API llave.",
    failedToRevokeWebhook: "No se pudo revocar webhook.",
    failedToRollbackToBaseline: "No se pudo rollback a base.",
    failedToRotateApiKey: "No se pudo girar API llave.",
    failedToRotateWebhookSecret: "No se pudo girar webhook secreto.",
    failedToRunPreFlightQa: "No se pudo correr previo al vuelo QA multimedia analysis.",
    failedToSaveABExperiment: "No se pudo guardar A/B experimento.",
    failedToSaveInteractiveEvent: "No se pudo guardar interactivo evento.",
    failedToSaveLyrics: "No se pudo guardar letra.",
    failedToSaveReleaseSchedule: "No se pudo guardar lanzamiento programación.",
    failedToSaveShortRecording: "No se pudo guardar Corto grabación.",
    failedToSaveVideoChanges: "No se pudo guardar vídeo cambios.",
    failedToSaveXRayCard: "No se pudo guardar X-Ray tarjeta.",
    failedToSaveXRayEdit: "No se pudo guardar X-Ray editar.",
    failedToSubmitAppeal: "No se pudo enviar apelar.",
    failedToTriggerWebhookEvent: "No se pudo activar el evento del webhook.",
    failedToUpdateExperimentStatus: "No se pudo actualizar experimento estado.",
    failedToUpdateStatus: "No se pudo actualizar estado.",
    failedToUpdateWebhookStatus: "No se pudo actualizar webhook estado.",
    failedToUploadTrack: "No se pudo subir pista.",
    failedToUploadVideoFile: "No se pudo subir vídeo archivo.",
    filterAnalyticsVideo: "Filtro analíticas vídeo",
    filterAttachedTracksList: "Filtro adjuntó pistas lista",
    filterLanguages: "Filtro idiomas...",
    filterThumbnailTranslationsList: "Filtro miniatura translations lista",
    filterTracks: "Filtro pistas...",
    filterVideoType: "Filtro vídeo tipo",
    filterVisibility: "Filtro Visibilidad",
    filters: "Filtros",
    fixSuggestion: "Fix sugerencia:",
    flip: "Flip",
    forward1Second: "Adelante 1 segundo",
    frameLoopCapture: "marco & Loop Captura",
    frameSamplingUnsupportedCorsBlocked: "marco sampling No compatible / CORS bloqueó",
    generatingThumbnailSprite: "Generating miniatura & sprite...",
    goLive: "Ir Vivir",
    h: "h",
    heart: "Heart",
    hidden: "Oculto",
    hideDraft: "Ocultar borrador",
    homeCardPreview: "Inicio Tarjeta Vista previa",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "I tienen reviewed el non-critical advertencias debajo de y todavía querer a permitir publicación este vídeo.",
    importLrcVttFileToPreview: "Importar .LRC / .VTT Archivo a Vista previa",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "En modo cliente WebView/SPA, las entregas HTTP POST a endpoints externos usan fetch directo y están sujetas a la política CORS del endpoint de destino. En despliegues de Cloud Functions, las entregas se ejecutan de servidor a servidor sin límites CORS.",
    inVideoCards: "Tarjetas en vídeo",
    indonesianDubbing: "Indonesio Doblaje",
    integrationNameEGObsAutomation: "Integration nombre (e.g. OBS Automatización)",
    interactiveEventSaved: "interactivo evento se guardó!",
    interactiveTimelineEditor: "interactivo Línea de tiempo Editor",
    interactiveVideoBranchingQuizPoll: "interactivo Vídeo (Branching, Cuestionario, encuesta)",
    interactiveVideoAnalytics: "interactivo Vídeo Analíticas",
    intro: "Intro",
    invalidFile: "No válido archivo.",
    invalidShortVideoFormat: "No válido Corto vídeo formato.",
    isThisVideoMadeForKids: "Es este vídeo hecho para niños? (Obligatorio)",
    issueApiKey: "Problema API Llave",
    jumpSec: "Saltar (sec)",
    kuroAnalytics: "Kuro Analíticas",
    kurotubeCreator: "Tubo Negro Creador",
    kurotubeCreatorChannel: "Tubo Negro creador canal.",
    kurotubeGuest: "Tubo Negro Invitado",
    kurotubeStudioEncounteredAnError: "Tubo Negro Estudio Encountered an Error",
    kurotubeStudioManagementTools: "Tubo Negro Estudio gestión Herramientas",
    kurotubeStudioModes: "Tubo Negro Estudio Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroStudio solo muestra métricas reales de tus vistas, tiempo de visualización, comentarios y suscripciones. Sube y mira tus vídeos para empezar a registrar telemetría.",
    kurotubeZoneCategory: "Tubo Negro zona / Categoría",
    last30Days: "Último 30 Días",
    last7Days: "Último 7 Días",
    last90Days: "Último 90 Días",
    lastUsed: "Último usado:",
    licenseDistributionRights: "Licencia & distribución Rights",
    lighting: "Lighting",
    likes: "likes",
    limit: "límite",
    liveAudio: "Vivir Audio",
    liveInteractionModerationSyncedSettings: "Vivir Interacción & Moderación (sincronizado Ajustes)",
    liveReadinessPremiereSchedule: "Vivir Readiness & Estreno Programación",
    liveStreamingStatus: "Vivir transmisión Estado",
    liveTelemetryStatisticalVerdict: "Vivir Telemetry & Statistical Verdict",
    location: "Ubicación",
    locationContentZone: "Ubicación & Contenido zona",
    locationZone: "Ubicación • zona",
    lyricsJapanese: "Letra (Japonés)",
    lyricsContentOrFileIsEmpty: "Letra contenido o archivo es vacío.",
    lyricsLabelEGRomajiEnglish: "Letra label (e.g., Romaji + Inglés Traducción)",
    lyricsLanguage: "Letra idioma",
    lyricsTrackLabel: "Letra pista label",
    madeForKids: "Hecho para Niños",
    madeSpecificallyForKids: "Hecho specifically para Niños",
    mainThumbnail: "principal Miniatura",
    manageContentPlaylists: "Gestionar Contenido & Listas de reproducción",
    manageInteractionsCollaboration: "Gestionar Interactions & Collaboration",
    manageSha256HashedApiKeys: "Gestionar SHA-256 hashed API claves, tasa-limited resto endpoints, y HMAC-SHA256 firmado webhooks.",
    manageStudio: "Gestionar Estudio",
    markAsInstrumentalTrackFor1: "marcar as Instrumental Pista (para 1-tocar Karaoke modo)",
    markAsSpoilerFollowsSpoilerGuard: "marcar as Spoiler (follows Spoiler Guardia reglas)",
    markClipAsSpoiler: "marcar Clip as Spoiler",
    markThisVideoAsGreatFor: "marcar este vídeo as genial para idioma práctica con Estudiar Modo, subtítulo vocab Captura & línea looping.",
    markVideoAsSpoilerHeavy: "marcar Vídeo as Spoiler Pesado",
    max3ThumbnailVariants2Title: "Máx. 3 variantes de miniatura y 2 variantes de título • significancia de prueba Z del 95% + protección de retención",
    maxRetries: "Máx. reintentos:",
    mediaMetadataCheckBeforePublishing: "Multimedia & metadatos comprobar antes publicación",
    mentionChannel: "Mencionar canal",
    messageCannotBeEmpty: "Enviar mensaje no se puede vacío.",
    mic: "Mic",
    microphoneMuted: "Micrófono silenciado",
    minSamplesVariant: "Min Samples/Variante:",
    moderationWarning: "Moderación Advertencia",
    more: "Más",
    moveDown: "Mover abajo",
    moveUp: "Mover arriba",
    moveZone: "Mover zona",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, o MKV • automáticamente opens Añadir detalles pantalla",
    multiPartSeries: "Multi-Part Serie",
    mute: "Silenciar",
    muted: "Silenciado",
    myVideoContainsPaidPromotion: "Mi vídeo contiene pagó promotion",
    newApiKeyShownOnceOnly: "Nuevo API Llave (mostrado Una vez Solo)",
    newEpisodeDraftViaApi: "Nuevo Episodio Borrador mediante API",
    newPlaylistName: "Nuevo lista de reproducción nombre",
    newPlaylistVisibility: "Nuevo lista de reproducción Visibilidad",
    newSeries: "Nuevo Serie",
    newShort: "Nuevo Corto",
    newUpdateFromKurotubeStudio: "Nuevo actualizar de Tubo Negro Estudio!",
    newUpload: "Nuevo Subir",
    newUploadsAndInteractionsAreDisabled: "Nuevo subidas y interactions son desactivado hasta an Administrador approves tu apelar.",
    newVideo: "Nuevo Vídeo",
    noActiveABExperimentsYet: "No activo A/B experimentos todavía. Abrir el vídeo editor en Mi Vídeos a empezar variante testing.",
    noApiKeysYetCreateYour: "No API claves todavía. Crear tu primero llave encima de a acceso Creador resto endpoints.",
    noChaptersYetClickAddChapter: "No capítulos todavía. clic Añadir Capítulo a dividió vídeo segmentos.",
    noCommentsOnYourVideosYet: "No comentarios en tu vídeos todavía.",
    noCommunityPostsForYourChannel: "No comunidad publicaciones para tu canal todavía.",
    noCommunityXRaySuggestionsAwaiting: "No hay sugerencias X-Ray de la comunidad esperando revisión.",
    noCompletePlaybackSessionsYetTo: "Aún no hay sesiones de reproducción completas para crear una curva de retención. Mira uno de tus vídeos en la página Ver durante unos segundos para registrar muestras reales.",
    noDanmakuOnYourVideosYet: "No Danmaku en tu vídeos todavía.",
    noEndScreenVideoRecommendationsYet: "No terminar pantalla vídeo recomendaciones todavía.",
    noIncomingContributionsForYourVideos: "No entrante contribuciones para tu vídeos todavía.",
    noInteractiveCardsScheduledAtAny: "No interactivo tarjetas programó en cualquier Marca de tiempo todavía.",
    noInteractiveEventsDecisionQuizPoll: "No interactivo eventos (decisión/Cuestionario/encuesta) o espectador responses grabado todavía.",
    noInteractiveEventsYet: "No interactivo eventos todavía.",
    noMatchingChannelsFound: "No se encontró coincidentes canales.",
    noPlaylistsYetCreateYourFirst: "No listas de reproducción todavía. Crear tu primero lista de reproducción debajo de.",
    noPremiereSchedulesYet: "No Estreno programaciones Todavía",
    noRealAnalyticsDataYet: "Aún no hay datos analíticos reales",
    noSavedPlaylistsYet: "No se guardó listas de reproducción todavía.",
    noSessionRecordsInThisCategory: "No sesión records en este categoría todavía.",
    noValidLyricsTimestampsFoundUse: "No se encontró válido letra Marcas de tiempo (usar LRC [mm:ss.xx] o VTT formato).",
    noValidSubtitleTimeCuesFound: "No se encontró válido subtítulo hora cues (admite VTT, SRT, ASS).",
    noVideosInThisFilter: "No Vídeos en Este Filtro",
    noVideosOnThisChannelYet: "No vídeos en este canal todavía",
    noWebhookEventDeliveriesYet: "No webhook evento deliveries todavía.",
    noXRayCardSuggestionsSubmitted: "No X-Ray Tarjeta sugerencias se sometió para tu vídeos todavía.",
    noXRayCardsForThis: "No X-Ray tarjetas para este vídeo todavía.",
    noItIsNotMadeFor: "No, ello no es hecho para niños",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 verificación",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-critical advertencias reconoció. Vídeo es listo a publicar.",
    officialAnimatedSeries: "Oficial animado serie.",
    on: "En",
    onlyAdminsOrModeratorsCanExecute: "Solo administradores o Moderadores puede execute moderación actions.",
    onlyAdminsOrModeratorsCanProcess: "Solo administradores o Moderadores puede proceso apelaciones.",
    onlyTheSha256HashIs: "Solo el SHA-256 hash es almacenado en el base de datos. girar el llave si perdió.",
    openAnyVideoInTheContent: "Abrir cualquier vídeo en el Contenido o Editar & Pistas pestaña, entonces establecer Visibilidad a Programó / Estreno.",
    openQa: "Abrir QA",
    openWaitingRoom: "Abrir esperando Habitación",
    option: "Opción",
    optionalImageUrlHttpsOr: "Opcional imagen URL (https://... o ./...)",
    optionalLinkHttpsOrWatch: "Opcional enlace (https://... o /ver/...)",
    orient: "Orient",
    originalVideoLanguage: "Original Vídeo Idioma",
    paidPromotionBrand: "Pagó promotion & marca",
    pasteYourBearerApiKeyKrt: "Paste tu Bearer API llave (krt_vivir_...)",
    pathsCompleted: "paths completado",
    pause: "Pausar",
    paused: "Pausó",
    percentageOfViewersRetainedUpTo: "Porcentaje de espectadores retenidos hasta cada marca de tiempo según muestras reales de reproducción.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & seguro funciones va a ser restringido para niño seguridad.",
    pick: "Pick",
    pickAQuickPhotoOrUpload: "Elegir a rápido foto o subir de galería:",
    pickDeviceVideo: "Pick Dispositivo Vídeo",
    pickVideoFromGalleryDeviceStorage: "Pick vídeo de galería / dispositivo almacenamiento",
    playlistCreated: "Lista de reproducción creó",
    playlistDeleted: "Lista de reproducción eliminó",
    playlistNameEGEpisodes1: "Lista de reproducción nombre (e.g. Episodios 1-12 Colección)",
    playlistNameEGFavoriteAnime: "Lista de reproducción nombre (e.g., Favorito Anime 2026)",
    playlistTitleCannotBeEmpty: "Lista de reproducción título no se puede vacío.",
    playlistVisibility: "Lista de reproducción Visibilidad",
    pleaseSignInFirstToAccess: "Por favor iniciar sesión en primero a acceso Tubo Negro Estudio.",
    pleaseWriteYourAppealReasonFirst: "Por favor escribir tu apelar motivo primero.",
    poll: "encuesta",
    pollOptions: "encuesta Opciones",
    popularChoicePaths: "Popular elección Paths:",
    post: "Publicación",
    postAttachment: "Publicación adjunto",
    postDeleted: "Publicación eliminó",
    practice: "Práctica",
    practiceMode: "Práctica Modo",
    preFlightQaAnalysisCancelledVideo: "previo al vuelo QA analysis cancelado. Vídeo borrador stays seguro.",
    preFlightQaCompletedWithSome: "previo al vuelo QA completado con algunos non-critical advertencias.",
    preFlightQaReady: "previo al vuelo QA Listo",
    prePublishPreFlightQa: "Pre-Publish previo al vuelo QA",
    premiereVideosFeatureACountdownWaiting: "Los vídeos de estreno incluyen una sala de espera con cuenta atrás y chat en vivo en tiempo real antes de que empiece la reproducción.",
    premieresScheduledReleases: "Premieres & Programó lanzamientos",
    preparingAddDetailsScreen: "Preparing Añadir detalles pantalla...",
    preparingThumbnails: "Preparing miniaturas...",
    preview: "Vista previa",
    previewFrom: "Vista previa de",
    primaryThumbnailDefault: "Primary Miniatura (Predeterminado)",
    private: "Privado",
    privateVideoDraftTitle: "Privado vídeo borrador título",
    privateDraft: "privado/borrador",
    proposer: "Proposer:",
    public: "público",
    public_2: "Público",
    publicCommunityCircleFeed: "Público • Comunidad & Círculo Feed",
    publishClip: "Publicar clip",
    publishPost: "Publicar Publicación",
    publishVideosToCompareReleaseHour: "Publicar vídeos a compare lanzamiento hora actuación.",
    published: "Publicó",
    publishing: "publicación...",
    qaReportIsStaleReRun: "QA denunciar es rancio • Re-run antes publicación",
    questionOrInteractiveChoicePrompt: "Pregunta o interactivo elección aviso...",
    queueHistory: "Cola & Historial",
    quizAccuracy: "Cuestionario Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Cuestionario responder explanation mostrado después espectador responde...",
    quotaOnDeviceProcessing: "cuota & On-Device Procesando",
    range: "range",
    range15180Seconds: "range 15–180 segundos",
    rateLimitErrorSchemaWebhookHmac: "tasa límite, Error Schema & webhook HMAC verificación",
    reRunQa: "Re-run QA",
    readyToEditDetails: "Listo a editar detalles",
    readyToSaveOnUploadSave: "Listo a guardar en Subir/Guardar",
    realMultiViewerLiveStreamingIs: "La transmisión en vivo real con varios espectadores no se simula ni se falsifica en este entorno local de WebView porque la transmisión RTMP/HLS o WebRTC requiere un servidor de ingesta externo y SFU/CDN.",
    realTimeAnalytics: "En tiempo real Analíticas",
    realTimeDanmaku: "En tiempo real Danmaku",
    realTimeTimelineReactions: "En tiempo real Línea de tiempo Reacciones",
    reason: "motivo:",
    recentContent: "Reciente Contenido",
    recommendedProductionIntegrationOptions: "Recomendó Production Integration Opciones:",
    recordingOutputIsEmptyMakeSure: "Grabación output es vacío. Hacer seguro el cámara es activo o Importar a vídeo de galería.",
    redeliverySucceeded: "Redelivery tuvo éxito!",
    refreshAnalytics: "Actualizar analíticas",
    regardlessOfYourLocationYouAre: "Independientemente de tu ubicación, estás legalmente obligado a cumplir la Ley de Protección de la Privacidad en Línea de los Niños (COPPA) y las normas de la comunidad de Tubo Negro.",
    regardlessOfYourLocationYouRe: "Independientemente de tu ubicación, estás legalmente obligado a cumplir la Ley de Protección de la Privacidad en Línea de los Niños (COPPA). Dinos si tu contenido está hecho para niños.",
    regularVideo: "Regular Vídeo",
    releaseScheduleAddedToCalendar: "Lanzamiento programación añadió a Calendario!",
    reload: "Recargar",
    reloadStudio: "Recargar Estudio",
    remixCreation: "Remix creation",
    removeAudio: "Eliminar Audio",
    removeFromQueue: "Eliminar de Cola",
    removeImage: "Eliminar imagen",
    removePoll: "Eliminar encuesta",
    replace: "Replace",
    reportNotFound: "Denunciar no encontró.",
    reselectFile: "Reselect archivo",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Restringir ciertas funciones del chat según la política COPPA",
    resume: "Reanudar",
    retouch: "Retouch",
    retry: "Reintentar",
    retryFailed: "Reintentar suspendió.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: Esperar segundos cuando HTTP 429 RATE_Limitado es devolvió",
    reviewCommunitySubtitlesDubbingAndX: "Reseña comunidad subtítulos, Doblaje, y X-Ray Información Tarjeta sugerencias antes publicación a el ver page.",
    reviewerNote: "Reviewer Nota:",
    revoked: "revocado",
    rollbackBaseline: "Rollback base",
    rotate: "girar",
    rotateSecret: "girar Secreto",
    rtcpeerconnectionAvailable: "RTCPeerConnection Disponible",
    runABTest: "Correr A/B Probar",
    running: "Correr...",
    s: "s",
    savePublishCard: "Guardar & Publicar Tarjeta",
    savePublishLyricsTrack: "Guardar & Publicar Letra Pista",
    saveCardChanges: "Guardar Tarjeta cambios",
    saveDraft: "Guardar Borrador",
    saveNewSeries: "Guardar Nuevo Serie",
    savePlaylist: "Guardar Lista de reproducción",
    savePrivateDraft: "Guardar Privado Borrador",
    saveSchedule: "Guardar Programación",
    saveSettings: "Guardar Ajustes",
    saveThisVideoToYourChannel: "Guardar este vídeo a tu canal lista de reproducción colección o serie",
    saveWebhook: "Guardar webhook",
    sceneContextDescription: "Escena contexto descripción...",
    schedulePremiere: "Programación & Estreno",
    scheduleEpisodeRelease: "Programación Episodio Lanzamiento",
    scheduleLatestVideoAsPremiere: "Programación Más reciente Vídeo as Estreno",
    scheduleNotSet: "Programación no establecer",
    scheduled: "Programó",
    scheduledReleaseTime: "Programó lanzamiento hora",
    scheduledReleaseTime_2: "Programó Lanzamiento Hora",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH pistas debe ser de tipo subtítulo.",
    searchAiCaptionTargetLanguage: "Buscar IA subtítulo objetivo idioma...",
    searchOrTypeCityCountryE: "Buscar o tipo city / country (e.g. Tokyo, Japón)",
    searchVideoTitleOrZone: "Buscar vídeo título o zona...",
    searchingChannels: "Searching canales...",
    seasonsFor: "temporadas para",
    sec: "sec",
    second: "Segundo",
    secondsBeforeEnd: "Segundos antes terminar",
    select916ShortsVideo: "Seleccionar 9:16 Shorts Vídeo",
    selectASeasonAndVideoFirst: "Seleccionar a temporada y vídeo primero.",
    selectAValidScheduledBroadcastTime: "Seleccionar a válido programó transmitió hora.",
    selectAnImageFilePngJpg: "Seleccionar an imagen archivo (PNG/JPG/WebP) para el miniatura.",
    selectAnImageFilePngJpg_2: "Seleccionar an imagen archivo (PNG/JPG/WebP) para miniatura traducción.",
    selectAtLeastOneValidApi: "Seleccionar en menor uno válido API permiso scope.",
    selectAtLeastOneWebhookEvent: "Seleccionar en menor uno webhook evento tipo.",
    selectAudience: "Seleccionar audiencia",
    selectFiles: "Seleccionar Archivos",
    selectHd169VideoFile: "Seleccionar HD / 16:9 vídeo archivo de dispositivo",
    selectLanguageForThumbnailTranslation: "Seleccionar idioma para miniatura traducción",
    selectManually: "Seleccionar Manually",
    selectMultiPartEpisodes: "Seleccionar Multi-Part Episodios",
    selectRemovedVideo: "Seleccionar Eliminó Vídeo",
    selectRestEndpoint: "Seleccionar resto Endpoint",
    selectVideoFile: "Seleccionar vídeo archivo",
    selectVideoFilesToUpload: "Seleccionar vídeo archivos a subir",
    selected: "seleccionó",
    seriesDeleted: "Serie eliminó.",
    seriesId: "Serie ID",
    seriesTitleEGAzureHorizon: "Serie título (e.g. Azure Horizonte)",
    sessions: "sesiones",
    setAsPremiere: "Establecer as Estreno",
    setTitleVisibilityAndAudienceCompliance: "Establecer título, Visibilidad, y audiencia compliance",
    setUpPremiereCountdown: "Establecer arriba Estreno Cuenta atrás",
    shareLatestEpisodeAnnouncementsOrGreet: "Compartir más reciente episodio anuncios o greet tu fans...",
    shareStreamLink: "Compartir Transmisión Enlace",
    shortSeriesSynopsis: "Corto serie synopsis...",
    shortsVertical916: "Shorts (Vertical 9:16)",
    shortsVideoDuration: "Shorts Vídeo Duration",
    shortsVideoDurationSlider15To: "Shorts vídeo duration slider 15 a 180 segundos",
    show: "Espectáculo",
    showComment: "Espectáculo comentario",
    showCountdownLiveChatRoomBefore: "Mostrar la cuenta atrás y la sala de chat en vivo antes de que se reproduzca el vídeo.",
    showDanmaku: "Espectáculo Danmaku",
    showDislikeCount: "Espectáculo No me gusta count",
    showLess: "Espectáculo menos",
    shownWhenAViewerSLanguage: "Se muestra cuando el idioma de un espectador no tiene una miniatura localizada.",
    sign: "iniciar sesión",
    signInNow: "iniciar sesión En Ahora",
    signInToDeleteVideos: "Iniciar sesión a eliminar vídeos.",
    signInToKurotubeStudio: "Iniciar sesión a Tubo Negro Estudio",
    signInToManageUploadQueues: "Inicia sesión para gestionar colas de subida, contenido de vídeo, analíticas de retención y estrenos del canal.",
    signInToSubmitAnAppeal: "Iniciar sesión a enviar an apelar.",
    signLanguageInterpreterPip: "iniciar sesión Idioma Interpreter (PiP)",
    signLanguageTracksMustBeOf: "iniciar sesión Idioma pistas debe ser de tipo vídeo.",
    someTracksFailedToUpload: "Algunos pistas suspendió a subir.",
    splitEpisodeSegmentsSoViewersCan: "Dividió episodio segmentos así espectadores puede saltar a llave momentos",
    standardDubbingAudio: "Estándar Doblaje / Audio",
    standardKurotubeLicense: "Estándar Tubo Negro Licencia",
    standardSubtitles: "Estándar Subtítulos",
    standardVideoVersion: "Estándar Vídeo Versión",
    start: "Empezar",
    startSeconds: "Empezar (segundos)",
    startPart: "Empezar Part",
    startTimeForChapter: "Empezar hora para capítulo",
    stop: "Detener",
    stopPracticeMode: "Detener práctica modo",
    stopShortsRecording: "Detener Shorts grabación",
    storageUsed: "almacenamiento usado:",
    studioComplianceQuality: "Estudio Compliance & Calidad",
    studyFriendly: "Estudiar Amigable",
    studyFriendly_2: "Study-Friendly",
    submitModerationAppeal: "Enviar Moderación apelar",
    subtitleFileIsEmpty: "Subtítulo archivo es vacío.",
    subtitleLabel: "Subtítulo label",
    subtitleLabelAutoFilledByLanguage: "Subtítulo label (auto-filled por idioma)",
    subtitleLanguage: "Subtítulo idioma",
    subtitlesVttSrtAssAiCaptions: "Subtítulos (VTT / SRT / ASS) & IA Captions",
    subtitlesAudio: "Subtítulos & Audio",
    subtitlesLyricsAudioVideo: "Subtítulos, Letra, Audio & Vídeo",
    suchAsPaidProductPlacementSponsorships: "Such as pagó producto placement, sponsorships, o endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "sincronizado Letra & Karaoke (LRC / Mejoró LRC / VTT)",
    tapUploadAboveToSelectA: "Tocar Subir encima de a seleccionar a vídeo y completo su publicación detalles.",
    targetAiSubtitleLanguage: "objetivo IA subtítulo idioma",
    tellViewersAboutYourVideoTimestamps: "Decir espectadores sobre tu vídeo, Marcas de tiempo, créditos, o #tags",
    testNewUploadEvent: "Probar nuevo_subir Evento",
    testThumbnailsTitlesWithStatisticalSignificance: "Probar miniaturas & títulos con statistical significance",
    testTitlesAndThumbnails: "Probar títulos y miniaturas",
    theVideoOwnerDisabledClipCreation: "El propietario del vídeo desactivó la creación de clips para este vídeo.",
    thereAreNoActiveWarningsOr: "Allí son no activo advertencias o moderación sanctions en tu cuenta.",
    thumbnailSubtitles: "Miniatura & Subtítulos",
    thumbnailBUrlData: "Miniatura B URL / datos",
    thumbnailCUrlData: "Miniatura C URL / datos",
    thumbnailTranslations: "Miniatura Translations",
    thumbnailVariantC: "Miniatura Variante C",
    time: "Hora:",
    timestampSeconds: "Marca de tiempo (Segundos)",
    titleEGFrierenSawanoHiroyuki: "Título (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Título & Miniatura A/B experimento",
    titleThumbnailABExperiments: "Título & Miniatura A/B experimentos",
    titleThumbnailRolledBackToBaseline: "Título & miniatura enrolló atrás a base.",
    titleThumbnailOrTrackListChanged: "Título, miniatura, o pista lista cambió since el último QA denunciar. Re-run QA antes publicación a mantener resultados preciso.",
    to: "a",
    toHelpViewersDiscoverYourVideo: "a ayudar espectadores discover tu vídeo.",
    topicBroadcastNote: "Tema / Transmitió Nota",
    totalCalls: "Total Llama",
    totalDuration: "Total Duration:",
    totalViews: "total visualizaciones",
    trackRemoved: "Pista eliminó",
    trackVersionHistory: "Pista Versión Historial",
    unlisted: "no listado",
    unlisted_2: "No listado",
    unpin: "Unpin",
    unsupportedVideoFormat: "No compatible vídeo formato.",
    upcomingEpisodeTitle: "Próximo Episodio Título",
    upload: "Subir",
    upload1OrMultipleAudioDubs: "Subir 1 o múltiple Audio Dubs",
    upload1OrMultipleVideoDub: "Subir 1 o múltiple Vídeo doblaje Pistas",
    upload1OrMultipleVttSrt: "Subir 1 o múltiple VTT / SRT / ASS Archivos",
    uploadFailed: "Subir suspendió",
    uploadFormat: "Subir formato",
    uploadFromGallery: "Subir de galería",
    uploadNow: "Subir Ahora",
    uploadSequentialAnimeTutorialEpisodes: "Sube episodios secuenciales de anime / tutoriales",
    uploadVideosViaTheUploadTab: "Subir vídeos mediante el Subir pestaña a gestionar detalles, subtítulos, y lanzamiento programaciones aquí.",
    uploadingDetails: "Uploading detalles...",
    uploadingVideo: "Uploading vídeo...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Subidas son automáticamente pausó porque \"Subir sobre Wi-Fi solo\" modo es activo.",
    uploadsAreSplitInto256Kb: "Subidas son dividió en 256 KB chunks así ellos puede safely reanudar si desconectó. Miniatura candidates y seek sprites son extracted directamente on-device antes opening el Añadir detalles pantalla.",
    usage: "uso:",
    useTheEditButtonOnEach: "Usa el botón de edición en cada vídeo para gestionar la visibilidad, la audiencia COPPA, las menciones de título @channel, las promociones pagadas, los capítulos de la línea de tiempo, los subtítulos con IA y las pantallas finales.",
    useTheSliderOrLeftRight: "usar el slider o salió/correcto arrow claves en a marcador a shift segundos.",
    userIsNotAuthenticated: "Usuario no es authenticated.",
    userNotFound: "Usuario no encontró.",
    variantBThumbnail: "Variante B Miniatura",
    variantBTitleMax2Title: "Variante B Título (Max 2 título variantes total)",
    versionHistory: "Versión Historial",
    viaInviteLinkOnly: "Mediante invitación enlace solo",
    videoCards: "Vídeo Tarjetas",
    videoChapters: "Capítulos de video",
    videoDeleted: "Vídeo eliminó",
    videoDescriptionUpTo10000Characters: "Vídeo descripción arriba a 10000 personajes",
    videoDetailsUploadedSaved: "Vídeo detalles subió & se guardó",
    videoDubbingTrackLanguageVersion: "Vídeo Doblaje Pista / Idioma Versión",
    videoDubbingTrackLanguage: "Vídeo Doblaje pista idioma",
    videoDubbingTracks: "Vídeo Doblaje Pistas",
    videoFrameOptions: "Vídeo marco Opciones",
    videoFrameSampling: "Vídeo marco Sampling",
    videoLocation: "Vídeo Ubicación",
    videoMoodVibeMoodDiscovery: "Vídeo Mood / Vibe (Mood Discovery)",
    videoMoodSpoilerProtectionAiLanguage: "Vídeo Mood, Spoiler protección, IA, Idioma & Etiquetas",
    videoNotFound: "Vídeo no encontró.",
    videoPassedAllPreFlightQa: "Vídeo aprobó todo previo al vuelo QA comprobaciones!",
    videoPreview: "Vídeo Vista previa",
    videoReadyCompleteDetailsBeforePublishing: "Vídeo listo! Completo detalles antes publicación.",
    videoRemoval: "Vídeo Removal",
    videoSyncOffsetMilliseconds: "Vídeo sincronizar desplazamiento milliseconds",
    videoTagsCommaSeparatedMax20: "Etiquetas de vídeo (separadas por comas, máx. 20)",
    videoTitleIsRequired: "Vídeo título es obligatorio.",
    videoTitleMustBe100Characters: "Vídeo título debe ser 100 personajes o fewer.",
    videoTrackLabel: "Vídeo pista label",
    videosCommentsCommunityPosts: "vídeos, comentarios & comunidad publicaciones",
    viewAll: "Ver todo",
    viewerClipping: "Espectador Clipping",
    viewerSuggestions: "Espectador Sugerencias",
    viewers: "espectadores",
    views: "visualizaciones",
    visibility: "Visibilidad",
    warningHistoryAppealStatus: "Advertencia Historial & apelar Estado",
    warnings: "Advertencias",
    webhookCreatedCopyYourHmacSigning: "webhook creó. Copia tu HMAC firma secreto ahora.",
    webhookDeliveryLogNotFound: "webhook entrega registro no encontró.",
    webhookDeliveryLogsMax5Retries: "Registros de entrega de webhook (máx. 5 reintentos + carta muerta)",
    webhookEnabled: "webhook activado.",
    webhookEndpointUrl: "URL del endpoint del webhook",
    webhookEndpointUrlIsInvalidOr: "La URL del endpoint del webhook no es válida o está bloqueada.",
    webhookHmacSigningSecretShownOnce: "webhook HMAC firma Secreto (mostrado Una vez Solo)",
    webhookName: "webhook Nombre",
    webhookNameEGDiscordRelay: "Nombre del webhook (p. ej., Discord Relay)",
    webhookNameCannotBeEmpty: "webhook nombre no se puede vacío.",
    webhookNotFound: "webhook no encontró.",
    webhookRevoked: "webhook revocado.",
    webhookSigningSecretRotated: "Secreto de firma del webhook rotado.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT almacenado en blob.",
    whatAreYouWorkingOnShare: "¿En qué estás trabajando? Comparte clips, encuestas o tu último lanzamiento...",
    winningVariantAppliedToVideo: "Winning variante applied a vídeo!",
    writeAClearRejectionReasonFor: "Escribir a despejado rejection motivo para el contributor...",
    writeAMessageOrAttachA: "Escribir a enviar mensaje o adjuntar a foto/vídeo primero.",
    writeFullEpisodeSynopsisKeyChapter: "Escribir full episodio synopsis, llave capítulo Marcas de tiempo, música créditos, referencia enlaces, o @mention collaborator canales...",
    xKurotubeDeliveryEventIdUse: "X-Tubo Negro-Entrega: <evento_id> (usar as idempotency llave)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-límite: máximo solicitudes por minuto para el API llave",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-restantes: restantes cuota en el activo ventana",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: segundos de época en los que se restablece la cuota",
    xRayCardCategory: "X-Ray tarjeta categoría",
    xRayCardEditedPublished: "X-Ray Tarjeta editó & se publicó.",
    xRayCardUpdated: "X-Ray tarjeta actualizó.",
    xRayInfoCards: "X-Ray Información Tarjetas",
    xRayInfoCardsCommunitySuggestions: "X-Ray Información Tarjetas & Comunidad Sugerencias",
    xRayPublishStatus: "X-Ray publicar estado",
    xRaySuggestionEditedPublished: "X-Ray sugerencia editó & se publicó.",
    xRaySuggestions: "X-Ray Sugerencias",
    yesItIsMadeForKids: "Sí, ello es hecho para niños",
    youCanChoose1ImageFor: "Tú puede elegir 1 imagen para el seleccionó idioma, o seleccionar múltiple archivos llamado ",
    youDoNotHaveAnySeries: "No tienen cualquier serie todavía. Crear tu primero serie encima de!",
    youDoNotHavePermissionTo: "No tienes permiso para eliminar este vídeo.",
    youDoNotHavePermissionTo_2: "No tienes permiso para editar este vídeo.",
    yourAccountIsSuspendedBanned: "Tu Cuenta es Suspended (Prohibió)",
    zone: "zona:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " cuentas para gestionar el sembrador demo, la moderación, los comentarios de usuarios y la seguridad.",
    demoBadgeOnCards: "\"DEMO\" Insignia en Tarjetas",
    demoBadgeShown: "\"DEMO\" insignia mostrado.",
    demoFiles: "/demo/ Archivos",
    accessDeniedAdminOnly: "acceso Denegó • Administrador Solo",
    accountAppeal: "Cuenta apelar",
    accountBanLifted: "Cuenta prohibición levantó.",
    actionReasonNoteForWarningBan: "Acción motivo nota (para advertencia / prohibición)...",
    active: "Activo",
    actor: "Actor:",
    addHomeBanner: "Añadir Inicio Banner",
    addShopItemVirtualCoins: "Añadir Tienda Artículo (Virtual Monedas)",
    adminConsole: "Administrador Console",
    adminPermissionRequired: "Administrador Permiso Obligatorio",
    allDemoDocuments: "Todo demo documentos",
    andThe: "y el",
    appealApprovedAccountContentRestored: "apelar aprobó & cuenta/contenido restaurado.",
    appealRejected: "apelar rechazó.",
    approve: "Aprobar",
    approvedByAdmin: "Aprobó por administrador",
    auto: "Automático",
    avatarFrame: "Avatar marco",
    badgeEGNew: "Insignia (e.g. Nuevo)",
    badgeLabel: "Insignia Label",
    banAccount: "prohibición Cuenta",
    banned: "Prohibió",
    bannerDeleted: "Banner eliminó.",
    banners: "Banners",
    bannersList: "Banners lista",
    browser: "Navegador:",
    coinPrice: "Moneda Precio",
    coinReward: "Moneda Recompensa",
    coinShopItemAdded: "Moneda Tienda artículo añadió!",
    coins: "Monedas",
    consumableItem: "Consumable Artículo",
    cosmeticItemName: "Cosmetic artículo nombre...",
    create5FeaturedCreatorChannelsKagero: "Crea 5 canales de creadores destacados (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 vídeos originales (360p–4K, 24–240 FPS), 12 Shorts, doblaje opcional, subtítulos VTT, capítulos y danmu.",
    createSeasonalEvent: "Crear Seasonal Evento",
    daily: "A diario",
    dailyCheckIn: "Diario Registro",
    danmakuStyle: "Danmaku Style",
    deleteText: "Eliminar",
    deleteAll: "Eliminar todo",
    deleteAllDemo: "Eliminar todo demo",
    deleteAllDemoData: "Eliminar Todo Demo Datos?",
    deleteDemo: "Eliminar DEMO",
    demoChannels: "Demo Canales",
    demoDataGenerationCancelled: "La generación de datos demo se canceló.",
    demoDataStatus: "Demo Datos Estado",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, rápido subir, moderación, comentarios & seguridad.",
    demoVideos: "demo vídeos",
    description: "Descripción",
    device: "Dispositivo:",
    durationDays: "Duration (días)",
    eventAccentColor: "Evento accent color",
    eventDeleted: "Evento eliminó.",
    event: "Evento:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Ejemplo: Tubo Negro Episodio 1 Teaser",
    excluded: "excluyó.",
    expReward: "EXP Recompensa",
    failedToAddShopItem: "No se pudo añadir tienda artículo.",
    failedToApproveAppeal: "No se pudo aprobar apelar.",
    failedToApproveVideo: "No se pudo aprobar vídeo.",
    failedToBanTargetAccount: "No se pudo prohibición objetivo cuenta.",
    failedToDeleteBanner: "No se pudo eliminar banner.",
    failedToDeleteDemoData: "No se pudo eliminar demo datos.",
    failedToDeleteEvent: "No se pudo eliminar evento.",
    failedToDeleteMission: "No se pudo eliminar misión.",
    failedToDeleteReportTarget: "No se pudo eliminar denunciar objetivo.",
    failedToDeleteShopItem: "No se pudo eliminar tienda artículo.",
    failedToDeleteVideo: "No se pudo eliminar vídeo.",
    failedToDismissReport: "No se pudo descartar denunciar.",
    failedToHideVideo: "No se pudo ocultar vídeo.",
    failedToPopulateDemoData: "No se pudo rellenar los datos demo.",
    failedToRejectAppeal: "No se pudo rechazar apelar.",
    failedToSaveBanner: "No se pudo guardar banner.",
    failedToSaveEvent: "No se pudo guardar evento.",
    failedToSaveMission: "No se pudo guardar misión.",
    failedToSendWarning: "No se pudo enviar advertencia.",
    failedToUpdateBadgeSetting: "No se pudo actualizar insignia setting.",
    failedToUpdateBannerStatus: "No se pudo actualizar banner estado.",
    failedToUpdateEventStatus: "No se pudo actualizar evento estado.",
    failedToUpdateFeedbackStatus: "No se pudo actualizar comentarios estado.",
    failedToUpdateItemStatus: "No se pudo actualizar artículo estado.",
    failedToUpdateMissionStatus: "No se pudo actualizar misión estado.",
    failedToUpdateUserBanStatus: "No se pudo actualizar usuario prohibición estado.",
    failedToUploadVideo: "No se pudo subir vídeo.",
    featured: "Presentó",
    featuredContentCuratedByKurotubeAdmins: "Presentó contenido seleccionado por Tubo Negro administradores.",
    feedback: "Comentarios",
    feedbackBugReportsInbox: "Comentarios & Error informes Bandeja de entrada",
    feedbackScreenshotAttachment: "Comentarios Captura adjunto",
    fillDemoData: "rellenar demo datos",
    folderWillBeDeletedYourReal: "carpeta va a ser eliminó. Tu real vídeos permanecer seguro.",
    followChannel: "Seguir Canal",
    hide: "Ocultar",
    highlightTitle: "destacar título...",
    home: "Inicio",
    homeBannerAdded: "Inicio banner añadió.",
    ifEmptyAFrameIsAutomatically: "Si vacío, a marco es automáticamente captured de el vídeo.",
    imageUrlOptional: "Imagen URL (opcional)",
    items: "Artículos",
    kuroOutfit: "Kuro Outfit",
    kurotubeAdminPanel: "Tubo Negro Administrador Panel",
    limitedSeasonalEvents: "Limitado Seasonal Eventos",
    loadingAnalyticsSummary: "Cargando analíticas resumen...",
    manageMissions: "Gestionar Misiones",
    markAsShort916: "marcar as Corto (9:16)",
    markAsSpoilerHeavy: "marcar as Spoiler-Heavy",
    markDemoVideosOnTheFeed: "Marcar vídeos demo en el feed.",
    markResolved: "marcar Resolvió",
    markReviewed: "marcar Reviewed",
    mediaSize: "Multimedia Tamaño",
    minLevel: "Min Nivel",
    missionDeleted: "misión eliminó.",
    missionTitleEGWatch5: "misión título (e.g. Ver 5 Anime Vídeos)...",
    moderation: "Moderación",
    newMissionAdded: "Nuevo misión añadió!",
    noAppealsSubmittedYet: "No apelaciones se sometió todavía.",
    noBannersSavedYet: "No banners se guardó todavía.",
    noMatchingAuditLogEntriesYet: "No coincidentes auditoría registro entradas todavía.",
    noNonDemoAccountsRegisteredYet: "No non-demo cuentas registró todavía.",
    noReportsMatchThisFilter: "No informes partido este filtro.",
    noSeasonalEventLinkGeneral: "No seasonal evento enlace (General)",
    noUserFeedbackMatchesTheFilter: "No usuario comentarios partidos el filtro.",
    noVideosInDatabaseYet: "No vídeos en base de datos todavía.",
    oneTime: "Una vez",
    openOnly: "Abrir Solo",
    openReports: "Abrir informes",
    or: "o",
    originalVideoSourcesOfflineFallback: "Original Vídeo Sources & Sin conexión Fallback",
    password: "Contraseña:",
    pending: "pendiente",
    phase: "Phase:",
    play: "Jugar",
    postComment: "Publicación Comentario",
    previewToken: "Vista previa Token",
    profileTheme: "Perfil Tema",
    publishVideo: "Publicar Vídeo",
    quickInitial1VideoTitleUpload: "Rápido initial 1 vídeo + título subir antes Estudio Escenario 7.",
    quickUploadAdmin: "Rápido Subir (Administrador)",
    readOnlyChronologicalTrailForSign: "Read-only Cronológico sendero para iniciar sesión-ins, 2FA, sesión revocations, y tasa límites.",
    realAnalyticsNonDemo: "Real Analíticas (Non-Demo)",
    realChannels: "Real Canales",
    realVideos: "Vídeos reales",
    reject: "Rechazar",
    rejectedByAdmin: "Rechazó por administrador",
    reloadAnalytics: "Recargar Analíticas",
    reportDismissed: "Denunciar dismissed.",
    reportsQueue: "informes Cola",
    reviewAppeals: "Reseña apelaciones",
    reviewerNote: "Reviewer nota...",
    role: "Rol:",
    routeZonesAnime: "Route (/Zonas/anime)",
    route: "Route:",
    royaltyFreeVideoCatalog: "Libre de regalías Vídeo catálogo",
    safeToReRunWithoutDuplicates: "Seguro volver a ejecutar sin duplicados. Elimina los datos demo después de subir vídeos reales en Estudio (Etapa 7).",
    saveBanner: "Guardar Banner",
    saveMission: "Guardar misión",
    searchActionUidUsernameOrSummary: "Buscar acción, UID, username, o resumen...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Evento Nombre (e.g. Winter Reef Gala)...",
    seasonalEventSaved: "Seasonal evento se guardó!",
    security: "Seguridad",
    securityAuditLogImmutable: "Seguridad auditoría registro (Immutable)",
    selectAVideoAndEnterA: "Seleccionar a vídeo y entrar a título primero.",
    sender: "Sender:",
    shareVideo: "Compartir Vídeo",
    shopItemDeleted: "Tienda artículo eliminó.",
    shortEventDescription: "Corto evento descripción...",
    shortSubtitle: "Corto subtítulo...",
    shortVideoSummary: "Corto vídeo resumen...",
    showingUserFeedbackSubmittedFromSettings: "mostrando usuario comentarios se sometió de Ajustes (S12-04) y Ayudar Center.",
    stickerPack: "Pegatina Pack",
    subCategory: "Sub-Category",
    switchAccount: "Cambiar Cuenta",
    tagsCommaSeparated: "Etiquetas (comma separó)",
    target: "objetivo",
    targetAccountBanned: "objetivo cuenta prohibió.",
    targetDeletedTakenDown: "objetivo eliminó/tomado abajo.",
    testAccount: "Probar cuenta:",
    thisPageIsOnlyAvailableFor: "Este page es solo disponible para ",
    thumbnailOptional: "Miniatura (Opcional)",
    toContinue: "a continuar:",
    toUpdateToTheLatestSeekable: "a actualizar a el más reciente seekable formato.",
    total: "total",
    type: "tipo",
    typeHapusDemoOrDeleteDemo: "Escribe HAPUS DEMO o DELETE DEMO para confirmar.",
    unban: "Unban",
    until: "hasta",
    uploadVideo: "Subir Vídeo",
    userModeration: "Usuario Moderación",
    usesOfficialRoyaltyFreeHttpsStreaming: "Usa fuentes oficiales de transmisión HTTPS libres de regalías (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) con respaldo automático a clips locales cuando no haya conexión.",
    videoApproved: "Vídeo aprobó.",
    videoDeleted: "Vídeo eliminó.",
    videoFileMp4Webm: "Vídeo Archivo (MP4/WebM) *",
    videoHidden: "Vídeo oculto.",
    videoMoodOptional: "Vídeo Mood (Opcional)",
    videoTitle: "Vídeo Título *",
    videosShorts: "Vídeos & Shorts",
    videosList: "Vídeos lista",
    views: "Visualizaciones",
    virtualCoinShop: "Virtual Moneda Tienda",
    warn: "Warn",
    warningSentToUser: "Advertencia enviada al usuario.",
    warnings: "Advertencias:",
    watchMinutes: "Ver Minutos",
    watchVideos: "Ver Vídeos",
    weekly: "Semanal",
    zone: "zona",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Expression variantes)",
    aBExperimentsRequire2To: "A/B experimentos require 2 a 3 variantes.",
    buttonsButtonRippleEffect: "Buttons (Botón & Onda Efecto):",
    closeDrawer: "Cercano Cajón",
    closeDrawer_2: "Cercano Cajón",
    closeReactionDuet: "Cercano Reacción dúo",
    closeVoting: "Cercano Votación",
    dangerButtonClicked: "Danger botón clicado!",
    ghostButtonClicked: "Ghost botón clicado!",
    iconbuttonClicked: "IconButton clicado",
    localAccountVerificationEmailUseThe: "Correo de verificación de la cuenta local. Usa el token o el botón de abajo para continuar.",
    maximum2TitleVariants: "máximo 2 título variantes.",
    maximum3ThumbnailVariants: "máximo 3 miniatura variantes.",
    openAdminPanel: "Abrir Administrador Panel",
    openAnyVideoAndTapThe: "Abrir cualquier vídeo y tocar el Estudiar botón debajo de el jugador a Captura palabras de subtítulos.",
    openAnyVideoPlayerToCreate: "Abre cualquier reproductor de vídeo para crear notas Markdown con marcas de tiempo o marcadores de color en la barra de búsqueda.",
    openSlideDrawerDemo: "Abrir Slide Cajón Demo",
    openVoting: "Abrir Votación",
    outlineButtonClicked: "Outline botón clicado!",
    primaryButtonClicked: "Primary botón clicado!",
    secondaryButtonClicked: "Secondary botón clicado!",
    toggle: "alternar",
    toggleAllIcons: "alternar Todo Icons",
    uploadedSintel1080pBlenderOpenMovie: "Subido: ¡Reseña de Sintel 1080p, película abierta de Blender!",
  },
  routes: {
    applicationError: "Application Error",
    failedToLoadAdminPanel: "No se pudo Cargar Administrador Panel",
    failedToLoadChannel: "No se pudo Cargar Canal",
    failedToLoadCircleDetails: "No se pudo Cargar Círculo Detalles",
    failedToLoadClipDetails: "No se pudo cargar los detalles del clip",
    failedToLoadClips: "No se pudo cargar los clips",
    failedToLoadCommunityCircles: "No se pudo Cargar Comunidad Círculos",
    failedToLoadCommunityGuidelines: "No se pudo Cargar Normas de la comunidad",
    failedToLoadContributionsHub: "No se pudo Cargar contribuciones centro",
    failedToLoadConversation: "No se pudo Cargar Conversación",
    failedToLoadDataInspector: "No se pudo Cargar Datos Inspector",
    failedToLoadDevMailbox: "No se pudo Cargar dev buzón",
    failedToLoadDigitalWellbeing: "No se pudo Cargar Digital Bienestar",
    failedToLoadDownloads: "No se pudo Cargar Descargas",
    failedToLoadEmbedPlayer: "No se pudo Cargar incrustar Jugador",
    failedToLoadFollowing: "No se pudo Cargar Siguiendo",
    failedToLoadHelpCenter: "No se pudo Cargar Ayudar Center",
    failedToLoadHelpTopic: "No se pudo Cargar Ayudar Tema",
    failedToLoadHistory: "No se pudo Cargar Historial",
    failedToLoadHome: "No se pudo Cargar Inicio",
    failedToLoadKuroReward: "No se pudo Cargar Kuro Recompensa",
    failedToLoadKuroShop: "No se pudo Cargar Kuro Tienda",
    failedToLoadKurotubeStudio: "No se pudo Cargar Tubo Negro Estudio",
    failedToLoadKurowrapped: "No se pudo Cargar KuroWrapped",
    failedToLoadLikedVideos: "No se pudo Cargar Gustó Vídeos",
    failedToLoadMessages: "No se pudo Cargar Mensajes",
    failedToLoadMyNotes: "No se pudo Cargar Mi Notas",
    failedToLoadNotifications: "No se pudo Cargar Notificaciones",
    failedToLoadOnThisDay: "No se pudo Cargar En Este Día recuerdos",
    failedToLoadPasswordRecovery: "No se pudo Cargar Contraseña recuperación",
    failedToLoadPasswordReset: "No se pudo Cargar Contraseña Restablecer",
    failedToLoadPlaylists: "No se pudo Cargar Listas de reproducción",
    failedToLoadPrivacyPolicy: "No se pudo Cargar Política de privacidad",
    failedToLoadPrivateVault: "No se pudo Cargar Privado Vault",
    failedToLoadProfile: "No se pudo Cargar Perfil",
    failedToLoadRegistrationPage: "No se pudo Cargar Registration Page",
    failedToLoadReleaseSchedule: "No se pudo Cargar Lanzamiento Programación",
    failedToLoadSearchResults: "No se pudo Cargar Buscar Resultados",
    failedToLoadSeriesDetails: "No se pudo Cargar Serie Detalles",
    failedToLoadSeriesHub: "No se pudo Cargar Serie centro",
    failedToLoadSettings: "No se pudo Cargar Ajustes",
    failedToLoadShorts: "No se pudo Cargar Shorts",
    failedToLoadSignInPage: "No se pudo Cargar iniciar sesión En Page",
    failedToLoadSplitView: "No se pudo Cargar Dividió Ver",
    failedToLoadStudyMode: "No se pudo Cargar Estudiar Modo",
    failedToLoadStyleGuide: "No se pudo Cargar Style Guía",
    failedToLoadTermsOfService: "No se pudo Cargar Términos del servicio",
    failedToLoadTopic: "No se pudo Cargar Tema",
    failedToLoadVideoPlayer: "No se pudo Cargar Vídeo Jugador",
    failedToLoadVirtualCoinAccount: "No se pudo Cargar Virtual Moneda Cuenta",
    failedToLoadWatchLater: "No se pudo Cargar Ver Más tarde",
    failedToLoadZones: "No se pudo Cargar Zonas",
    pageNotFound: "Page No Encontró",
  },
  gamification: {
    msg_1StreakShield: " (+1 Racha Shield)",
    streakFreezeActive: " (Racha Freeze activo!)",
    buy: "+ Comprar",
    buyMore: "+ Comprar Más",
    msg_1StreakFreezeCrystal: "+1 Racha Freeze Cristal",
    avatarFrame: "+Avatar marco",
    msg_1DayMissed1StreakFreeze: "1 día se perdió — 1 Racha Freeze va a auto-protect tu racha hoy.",
    accountIsInactiveOrRestricted: "Cuenta es inactivo o restringido.",
    activeBoostsNone: "Activo boosts: Ninguno",
    activity: "Actividad",
    allLevels: "Todo Levels",
    alreadyCheckedInToday: "Ya checked en hoy.",
    angry: "Enojado",
    autoArmed: "Auto-Armed",
    avatarPreview: "Avatar Vista previa",
    awesome: "Impresionante!",
    badgeUnlocked: "Insignia Desbloqueó!",
    best: "Mejor",
    bonusTidalCyanFrame: "bonificación: Tidal Cian marco",
    buy_2: "Comprar",
    buyNow: "Comprar Ahora",
    cancelChangeMethod: "Cancelar & Cambiar Método",
    categorySpotlight: "Categoría Spotlight",
    checkStatusSimulatePaymentSuccess: "Comprobar Estado / Simulate Pago Éxito",
    checkInFailed: "Registro suspendió",
    checkedInToday: "Checked En Hoy",
    claim: "reclamar",
    claimed: "Afirmó",
    claiming: "Claiming...",
    closeBadgeDetails: "Cercano insignia detalles",
    closeCelebration: "Cercano celebración",
    closeDialog: "Cercano diálogo",
    closePreview: "Cercano vista previa",
    coinsDayCap: "Monedas/Día Cap",
    common: "Común",
    completeTargetToUnlock: "Completo objetivo a Desbloquear",
    copied: "Copiado!",
    current: "actual",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Diario Registro",
    dailyCoinCap: "Diario Moneda Cap",
    date: "Fecha",
    detail: "Detail",
    downloadQr: "Descargar QR",
    epic: "Épico",
    equip: "Equip",
    equipNow: "Equip Ahora",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic actualizó!",
    excited: "Emocionado",
    failedToClaimMission: "No se pudo reclamar misión",
    failedToEquipItem: "No se pudo equip artículo",
    failedToUpdateProfileShowcase: "No se pudo actualizar perfil mostrar",
    failedToUseItem: "No se pudo usar artículo",
    filterMonth: "Filtro mes",
    fireShot: "Fire Shot",
    frame: "marco",
    framePreview: "marco Vista previa",
    happy: "Feliz",
    instantQrisAllEWallets: "Instant QRIS (Todo E-Wallets)",
    insufficientVirtualCoinsBalance: "Insuficiente Virtual Monedas saldo.",
    itemIsNotAvailableInThe: "Artículo no es disponible en el tienda.",
    itemNotOwnedInInventory: "Artículo no propio en inventory.",
    jealous: "Jealous",
    kuroInteractive: "Kuro (interactivo)",
    kuroCostume: "Kuro Costume",
    kuroMascot: "Kuro MASCOTA",
    kuroRewardNavigation: "Kuro Recompensa Navegación",
    kuroShop: "Kuro Tienda",
    kuroShopCategories: "Kuro Tienda Categorías",
    kuroShopCategoryCarousel: "Kuro Tienda Categoría Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Tocar Kuro a chat!",
    ledger: "libro mayor",
    ledgerEntryDetails: "libro mayor entrada Detalles",
    legendary: "Legendario",
    levelUp: "Nivel Arriba!",
    levels06Roadmap: "Levels 0–6 Roadmap",
    limited: "Limitado",
    limitedEvent: "EVENTO LIMITADO",
    list: "lista",
    locked: "Bloqueó",
    love: "Me encanta",
    maxLevel: "Nivel máx.",
    minimize: "Minimize",
    missed2DaysCheckInRestarts: "Se perdió 2+ días — Registro restarts de Día 1.",
    missionNotFound: "misión no encontró.",
    missionProgressHasNotReachedThe: "misión progreso tiene no alcanzado el objetivo todavía.",
    missionRewardHasAlreadyBeenClaimed: "misión recompensa tiene ya sido afirmó para este period.",
    mood: "Mood",
    needCoins: "Necesitar Monedas",
    newPerksUnlocked: "Nuevo Perks Desbloqueó:",
    nextItem: "Siguiente artículo",
    noActiveMissions: "No Activo Misiones",
    noBadgesInThisCategory: "No Insignias en Este Categoría",
    noMatchingOutfitsOrItemsFound: "No se encontró coincidentes Atuendos o artículos.",
    noPublicCatalogVideosFoundYet: "No se encontró público catálogo vídeos todavía.",
    noUnlockedBadgesYet: "No Desbloqueó Insignias Todavía",
    notOwned0x: "No propio (0x)",
    on: "En",
    onlyAdminsCanDeleteCatalogItems: "Solo administradores puede eliminar catálogo artículos.",
    onlyAdminsCanManageSeasonalEvents: "Solo administradores puede gestionar seasonal eventos.",
    onlyAdminsCanModifyMissions: "Solo administradores puede modificar Misiones.",
    onlyAdminsCanModifyShopItems: "Solo administradores puede modificar tienda artículos.",
    openKuroBuddy: "Abrir Kuro Buddy",
    outOfStockPurchaseOneFirst: "Fuera de existencias. Compra uno primero en el Kuro Tienda.",
    owned: "propio",
    pet: "Pet",
    pinned: "Fijó",
    pressFireShotToPreviewLive: "Pulsar \"Fire Shot\" a vista previa vivir flying Danmaku",
    previewOnProfileCardBackdrop: "Vista previa en perfil tarjeta Fondo",
    previousItem: "Anterior artículo",
    progress: "Progreso",
    purchaseFailed: "Compra suspendió",
    rare: "Raro",
    readyToday: "Listo Hoy",
    recommend: "Recommend",
    removeFromShowcase: "Eliminar de mostrar",
    rest: "resto",
    rewardsOutfits: "Recompensas & Atuendos",
    sad: "Triste",
    scared: "Asustado",
    searchLedger: "Buscar libro mayor...",
    searchOutfitsFramesDanmakuStickers: "Buscar Atuendos, Marcos, Danmaku, Stickers...",
    selectKuroMood: "Seleccionar Kuro Mood:",
    serverVerified: "Servidor Verificado",
    shopItemNotFound: "Tienda artículo no encontró.",
    showAll: "Espectáculo Todo",
    showAllBadges: "Espectáculo Todo Insignias",
    signInIsRequired: "Iniciar sesión es obligatorio.",
    signInToEarnLevel06: "Inicia sesión para ganar EXP de nivel 0–6, rachas de registro diario, misiones y 34 insignias ilustradas.",
    signInToEquipItems: "Iniciar sesión a equip artículos.",
    signInToPreviewAndUnlock: "Iniciar sesión a vista previa y Desbloquear Kuro Atuendos, avatar Marcos, perfil Temas, y utility artículos con Virtual Monedas.",
    signInToTrackYourVirtual: "Inicia sesión para seguir tu saldo de Moneda Virtual y EXP.",
    signInWithAnActiveAccount: "Iniciar sesión con an activo cuenta a reclamar Misiones.",
    signInWithAnActiveAccount_2: "Iniciar sesión con an activo cuenta a perform diario Registro.",
    signInWithAnActiveAccount_3: "Iniciar sesión con an activo cuenta a tienda.",
    signInWithAnActiveAccount_4: "Iniciar sesión con an activo cuenta a usar utility artículos.",
    sort: "ordenar:",
    statusUnlocked: "Estado: Desbloqueó!",
    streakFreezeCrystalWorksAutomaticallyTo: "Racha Freeze Cristal works automáticamente a protect tu racha si tú miss 1 día.",
    streakFreezeCrystals: "Racha Freeze Crystals",
    supportedByAllEWalletsMobile: "Apoyó por Todo E-Wallets & móvil Banking",
    table: "Table",
    tapKuroToSeeReactions: "Tocar Kuro a ver reacciones!",
    tapKuro: "Tocar Kuro!",
    tapLevel: "Tocar nivel",
    tapTakoOrPickAnExpression: "Tocar Tako o elegir an expression debajo de!",
    theme: "Tema",
    thisSeasonalEditionItemIsNo: "Este seasonal edition artículo no es más tiempo activo.",
    tickle: "Tickle",
    timestamp: "Marca de tiempo",
    toggleKuroBuddyPanel: "alternar Kuro Buddy panel",
    totalPayment: "Total Pago",
    tryText: "Intentar",
    trySelectingAnotherMissionFilter: "Intentar seleccionando otro misión filtro.",
    unlockThisBadgeFirstToShowcase: "Desbloquear este insignia primero a mostrar ello.",
    unlocked: "Desbloqueó",
    upcoming: "Próximo",
    use: "usar",
    utilityItemNotFound: "Utility artículo no encontró.",
    validFor: "Válido para:",
    verifiedLedgerEntries: "verificado libro mayor entradas",
    verifyingBankIndonesiaQris: "Verifying Banco Indonesia QRIS...",
    viewEventMissions: "Ver Evento Misiones",
    virtualCoins: "Virtual Monedas",
    watchVideosPostCommentsOrCheck: "Ver vídeos, publicación comentarios, o comprobar en diario a Desbloquear tu primero Insignias.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro es taking a 5-minuto nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "Tú ya propio este cosmetic artículo.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (local)",
    accountCreatedPleasePersonalizeYourProfile: "¡Cuenta creada! Personaliza tu perfil.",
    accountEmailAddress: "Cuenta Enviar correo Dirección",
    accountNotFoundToComplete2fa: "Cuenta no encontró a completo 2FA verificación.",
    addAnotherAccount: "Añadir Otro Cuenta",
    alreadyHaveAnAccount: "Ya tienen an cuenta?",
    anErrorOccurredWhileProcessingThe: "An error occurred mientras procesando el solicitud.",
    and: "y",
    animeFanContentCreatorOnKurotube: "¡Fan de anime y creador de contenido en Tubo Negro!",
    appTheme: "Aplicación Tema",
    appearanceLanguage: "Apariencia & Idioma",
    available: "Disponible",
    backToSignIn: "Atrás a iniciar sesión En",
    becauseKurotubeRunsOnALocal: "Como Tubo Negro se ejecuta en un backend local de Etapa 2, se ha enviado un correo simulado a ",
    checkingAvailability: "Comprobando disponibilidad...",
    chooseAGoogleAccount: "Elegir a Google cuenta",
    chooseAnActiveKurotubeAccount: "Elegir an activo Tubo Negro cuenta",
    chooseYourProfileAvatar: "Elegir Tu Perfil Avatar",
    chooseYourVisualThemeAndApp: "Elegir tu visual tema y aplicación idioma",
    closeAccountSwitcher: "Cercano cuenta switcher",
    closeSignIn: "Cercano iniciar sesión en",
    confirmNewPassword: "Confirmar Nuevo Contraseña",
    connecting: "Connecting...",
    continue: "Continuar",
    continueThisAction: "continuar este acción",
    continueToKurotubeWithOneTap: "Continuar a Tubo Negro con uno tocar:",
    continueWatchingAsGuest: "Continuar Viendo as Invitado",
    continueWithThisEmail: "Continuar con este enviar correo",
    createAStrongNewPasswordFor: "Crea un fuerte nuevo contraseña para tu Tubo Negro cuenta",
    createKurotubeAccount: "Crear Tubo Negro Cuenta",
    createNewAccount: "Crear Nuevo Cuenta",
    creatingAccount: "Creating cuenta...",
    currentPasswordIsIncorrect: "actual contraseña es incorrecto",
    darkTheme: "Oscuro Tema",
    dateOfBirthMin13Years: "Fecha de Birth (Min. 13 años antiguo)",
    demoAccountsAreForInteractionSimulation: "Las cuentas demo son solo para simulación de interacción y no se pueden usar para iniciar sesión.",
    demoAccountsCannotBeUsedTo: "Las cuentas demo no se pueden usar para iniciar sesión.",
    devMailboxDevMailbox: "dev buzón (/dev/buzón)",
    displayName: "Nombre para mostrar",
    emailAddress: "Enviar correo Dirección",
    emailOrUsername: "Enviar correo o username",
    emailOrUsernameNotFound: "Enviar correo o username no encontró",
    enterOneOfYourUnusedSingle: "Entrar uno de tu unused single-usar recuperación códigos (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Entrar el 6-dígito código de tu authenticator aplicación.",
    enterYourEmailOrUsername: "Introduce tu enviar correo o username...",
    enterYourPassword: "Introduce tu contraseña...",
    enterYourRegisteredEmailToReceive: "Introduce tu registró enviar correo a recibir a recuperación enlace",
    exampleSakuraHaruka: "Ejemplo: Sakura Haruka",
    failedToResetPassword: "No se pudo restablecer contraseña",
    failedToSwitchAccount: "No se pudo cambiar cuenta",
    failedToSwitchProfile: "No se pudo cambiar perfil",
    fair: "Fair",
    finishEnterHome: "Terminar & Entrar Inicio",
    forgotPassword: "Olvidé mi contraseña?",
    forgotPassword_2: "¿Olvidaste tu contraseña?",
    googleSignInFailedPleaseTry: "Google iniciar sesión-in suspendió. Vuelve a intentarlo.",
    hidePassword: "Ocultar contraseña",
    iAgreeToKurotube: "I agree a Tubo Negro",
    invalidAuthenticatorCode: "No válido authenticator código.",
    invalidEmailAddressFormat: "No válido enviar correo dirección formato",
    invalidOrAlreadyUsedRecoveryCode: "No válido o ya usado recuperación código.",
    joinTheLargestCommunityOfAnime: "Únete a la mayor comunidad de creadores y espectadores de anime",
    kidsProfile: "Niños Perfil",
    kurotubeUsersMustBeAtLeast: "Tubo Negro usuarios debe ser en menor 13 años antiguo.",
    kurotubeWillTailorVideoRecommendationsOn: "Tubo Negro adaptará las recomendaciones de vídeo en tu feed de inicio",
    lightTheme: "Claro Tema",
    minimum8Characters: "Minimum 8 personajes...",
    mustBeSignedIn: "Debe ser firmado en",
    mustBeSignedInToChange: "Debe ser firmado en a cambiar contraseña",
    mustBeSignedInToUpdate: "Debe ser firmado en a actualizar perfil",
    nameEmailCom: "nombre@email.com",
    nameGmailCom: "nombre@gmail.com",
    newPassword: "Contraseña nueva",
    newPasswordMustBeAtLeast: "Nuevo contraseña debe ser en menor 8 personajes",
    newToKurotubeCommunity: "Nuevo a Tubo Negro Comunidad?",
    noSavedAccountsYetSignIn: "No se guardó cuentas todavía. Iniciar sesión a añadir an cuenta.",
    openDevMailbox: "Abrir dev buzón",
    or: "O",
    password: "Contraseña",
    passwordConfirmationDoesNotMatch: "Contraseña confirmation hace no partido",
    passwordMustBeAtLeast8: "Contraseña debe ser en menor 8 personajes",
    passwordResetLinkSentToDev: "¡Enlace para restablecer la contraseña enviado a /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Contraseña restablecer token no es válido o caducado.",
    passwordStrength: "Contraseña fuerza:",
    passwordUpdatedPleaseSignIn: "Contraseña actualizó! Por favor iniciar sesión en.",
    pickAFavoritePresetCharacterOr: "Elegir a favorito preset personaje o subir tu propio foto",
    pleaseEnterAValidEmailAddress: "Introduce a válido enviar correo dirección",
    pleaseEnterYourDateOfBirth: "Introduce tu fecha de birth (Edad Política)",
    pleaseEnterYourDisplayName: "Introduce tu mostrar nombre",
    pleaseEnterYourKurotubeAccountDetails: "Introduce tu Tubo Negro cuenta detalles.",
    pleaseEnterYourKurotubeEmailOr: "Introduce tu Tubo Negro enviar correo o username",
    pleaseEnterYourPassword: "Introduce tu contraseña",
    primaryLanguage: "Primary Idioma",
    profileNotFound: "Perfil no encontró",
    quickSignInAsNakamaGoogle: "Rápido Iniciar sesión as Nakama Google",
    recovery: "recuperación",
    recoveryLinkSent: "¡Enlace de recuperación enviado!",
    registrationFailedPleaseTryAgain: "Registration suspendió. Vuelve a intentarlo.",
    rememberMe: "Recordar me",
    repeatNewPassword: "Repetir nuevo contraseña...",
    resetPassword: "Restablecer Contraseña",
    resetTokenNotFoundPleaseCheck: "Restablecer token no encontró. Por favor comprobar tu enlace de nuevo.",
    savedAccounts: "Guardó cuentas",
    selectedAccountWasNotFound: "Seleccionó cuenta fue no encontró",
    showPassword: "Espectáculo contraseña",
    signIn: "Iniciar sesión",
    signInFailedPleaseVerifyYour: "Iniciar sesión suspendió. Por favor verificar tu credentials.",
    signInHere: "Iniciar sesión aquí",
    signInToKurotube: "Iniciar sesión a Tubo Negro",
    signInWithGoogle: "Iniciar sesión con Google",
    signInWithYourKurotubeAccount: "Iniciar sesión con tu Tubo Negro cuenta a interact, guardar ver historial, y soporte tu favorito creadores!",
    signOutOfAllAccounts: "iniciar sesión Fuera de Todo cuentas",
    signUp: "iniciar sesión Arriba",
    signUpNow: "iniciar sesión Arriba Ahora",
    signedOutOfAllAccounts: "firmado fuera de todo cuentas",
    signingIn: "firma en...",
    strong: "Fuerte",
    switchAccountProfile: "Cambiar Cuenta & Perfil",
    termsOfServiceV10: "Términos del servicio v1.0",
    twoStepVerification: "Two-Step verificación",
    twoStepVerification2faIsRequired: "Two-step verificación (2FA) es obligatorio para este cuenta.",
    uniqueUsername: "Nombre de usuario único",
    updating: "Updating...",
    uploadCustomPhoto: "Subir Personalizado Foto",
    userNotFound: "Usuario no encontró",
    usernameIsInvalidOrAlreadyTaken: "Nombre de usuario no es válido o ya tomado",
    verificationFailedPleaseCheckYourCode: "verificación suspendió. Por favor comprobar tu código.",
    verificationToken: "verificación Token",
    verificationTokenIsInvalidOrExpired: "verificación token no es válido o caducado.",
    verifySignIn: "Verificar & iniciar sesión En",
    verifyUsingYourRegisteredWebauthnPasskey: "Verificar using tu registró WebAuthn passkey o dispositivo biometrics.",
    verifyWithPasskey: "Verificar con Passkey",
    verifyingPasskey: "Verifying Passkey...",
    veryStrongSecure: "Muy Fuerte (Seguro)",
    veryWeak: "Muy Débil",
    welcomeToKurotube: "¡Bienvenido a Tubo Negro!",
    whatAreYourInterests: "Qué Son Tu Interests?",
    youMustAgreeToTheKurotube: "Tú debe agree a el Tubo Negro Términos del servicio.",
    yourEmailHasBeenVerifiedPlease: "Tu enviar correo tiene sido verificado! Por favor iniciar sesión en.",
  },
  analytics: {
    activeDays: "activo días",
    activityIndex0100: "Actividad Index (0–100)",
    additionalCountriesBreakdown: "adicional Countries Breakdown",
    audienceAnalyticsCards: "Audiencia analíticas tarjetas",
    backToYourAudience: "Atrás a Tu Audiencia",
    clipsCreated: "Clips creados",
    completeBreakdown: "Completo Breakdown",
    downloadPngCard: "Descargar PNG Tarjeta",
    failedToRenderKurowrappedCard: "No se pudo render KuroWrapped tarjeta.",
    favoriteChannels: "Favorito Canales",
    hourlyViewingDensity: "Hourly Viewing Density",
    hrs: "h",
    index0100: "Index 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped tarjeta es listo a compartir!",
    latestCreation: "Más reciente Creation",
    latestRelease: "Más reciente Lanzamiento",
    nextAudienceCard: "Siguiente audiencia tarjeta",
    notesSaved: "Notas se guardó",
    onThisDayMemories: "En Este Día recuerdos",
    openFullBreakdown: "Abrir full breakdown",
    peak: "Peak",
    previousAudienceCard: "Anterior audiencia tarjeta",
    recentActivity: "Reciente Actividad",
    selectKurowrappedYear: "Seleccionar KuroWrapped año",
    selected: "Seleccionó",
    sessionDurationDistribution: "Sesión Duration distribución",
    shareCard: "Compartir Tarjeta",
    shares: "Compartidos",
    swipeTapAnyCardForFull: "Swipe & tocar cualquier tarjeta para full detalles",
    topVideosLiveStreams: "superior Vídeos & Vivir transmisiones",
    topZones: "superior Zonas",
    totalFollowers: "Total Seguidores",
    videosDays: "Vídeos & Días",
    viewCategoryDetails: "Ver categoría detalles",
    viewWatchesClipsAchievementsFromThis: "Ver visualizaciones, clips y logros de este día en años anteriores",
    watchTime: "Ver hora",
    watchTime_2: "Ver Hora",
    weeklyActivityDistribution: "Semanal Actividad distribución",
    window: "Ventana",
    yourAudience: "Tu Audiencia",
  },
  search: {
    allDurations: "Todo Durations",
    allQualities: "Todo Qualities",
    allTypes: "Todo Types",
    anytime: "en cualquier momento",
    channels: "Canales",
    communityCircles: "Comunidad Círculos",
    contentChannels: "Contenido & Canales",
    duration: "Duration",
    episode: "Episodio",
    exploreSearchContent: "Explorar & Buscar Contenido",
    followers: "seguidores",
    hasSubtitlesVtt: "Tiene Subtítulos (VTT)",
    highestRated: "Highest Rated",
    insideVideoSubtitles: "Dentro de Vídeo (Subtítulos)",
    long10Min: "Largo (> 10 min)",
    medium110Min: "Medium (1 - 10 min)",
    members: "miembros",
    mostPopular: "Mayoría Popular",
    mostRelevant: "Mayoría Relevant",
    multiAudioDubbed: "Multi-Audio / Dubbed",
    newest: "Newest",
    noMatchingResults: "No coincidentes Resultados",
    quality: "Calidad",
    resetFilters: "Restablecer Filtros",
    season: "Temporada",
    seasons: "temporadas",
    seriesSeasons: "Serie & temporadas",
    short1Min: "Corto (< 1 min)",
    showAllContent: "Espectáculo Todo Contenido",
    sortResults: "ordenar resultados",
    thisMonth: "Este Mes",
    thisWeek: "Este Semana",
    thisYear: "Este Año",
    tryDifferentKeywordsOrAdjustDuration: "Intentar diferente palabras clave o adjust duration, calidad, y subir fecha filtros.",
    typeWordsOrDialogueSpokenInside: "tipo palabras o dialogue spoken dentro de vídeos en el buscar barra encima de a saltar straight a ese momento.",
    uploadDate: "Fecha de subida",
    videoMood: "Vídeo Mood",
    videos: "Vídeos",
    visitChannel: "Visitar Canal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Activo sesiones, 2FA & privacidad",
    allTopics: "Todo Temas",
    backToHelpCenter: "Atrás a Ayudar Center",
    clickToUploadScreenshot: "clic a subir Captura",
    closeTopicExplorer: "Cercano Tema explorador",
    configurePipCaptionsDanmaku: "configurar PiP, captions & Danmaku",
    contactUs: "Contáctanos",
    describeYourIssueInDetailIncluding: "Describe tu problema en detail, including cuando ello occurred o cualquier error mensajes...",
    didThisOfficialGuideHelpResolve: "Hizo este oficial guía ayudar resolve tu problema?",
    documentTableOfContents: "Documento table de contenidos",
    expandAllSteps: "Expand Todo Steps",
    failedToSendSupportMessage: "No se pudo enviar soporte enviar mensaje.",
    findGuidesFor60fpsPlaybackDanmaku: "Encontrar guías para 60FPS reproducción, Danmaku, captions, cuenta ajustes, y sin conexión almacenamiento.",
    guideCategories: "Guía Categorías",
    guideStepsCopiedToClipboard: "Guía steps copiado a portapapeles.",
    guideSummary: "Guía Resumen",
    guidelines: "Guidelines",
    help: "Ayuda",
    helpPolicySettings: "Ayudar & Política Ajustes",
    helpCategories: "Ayudar Categorías",
    helpCenter: "Centro de ayuda",
    helpSettings: "Ayudar Ajustes",
    helpTopicExplorer: "Ayudar Tema explorador",
    helpTopicSearchResults: "Ayudar Tema Buscar Resultados",
    howCanWeHelp: "Cómo puede nosotros ayudar?",
    issueCategory: "Problema Categoría:",
    issueDescription: "Problema Descripción:",
    kurotubeHelpCenter: "Tubo Negro Ayudar Center",
    kurotubeHelpTopicExplorer: "Tubo Negro Ayudar Tema explorador",
    loadingMoreTopics: "Cargando más temas...",
    manageCacheResolution: "Gestionar cache & resolución",
    maximumScreenshotSizeIs5mb: "máximo Captura tamaño es 5MB",
    noMatchingTopicsFound: "No coincidentes Temas Encontró",
    notHelpful: "No Útil",
    of: "de",
    officialGuide: "Oficial Guía",
    officialNotesKuroteamTips: "Oficial Notas & KuroTeam Tips",
    officialPolicyLegalDocuments: "Oficial Política & Legal Documentos",
    offlineDownloads: "Descargas sin conexión",
    openHelpTopicExplorer: "Abrir Ayudar Tema explorador",
    openTopicExplorer: "Abrir Tema explorador",
    playerAudio: "Jugador & Audio",
    pleaseDescribeYourIssueMin8: "Por favor describe tu problema (min 8 personajes)",
    pngJpgUpTo5mb: "PNG, JPG arriba a 5MB",
    popular: "Populares",
    popularSearches: "Popular searches:",
    prerequisitesRequirements: "Prerequisites & Requirements",
    print: "Print",
    privacy: "Privacidad",
    questionsAboutThisPolicyContactKurotube: "Preguntas sobre este política? Contacto Tubo Negro Soporte.",
    quickJump: "Rápido Saltar",
    quickSelfService: "Rápido Self-Service",
    readGuide: "Leer Guía",
    removeScreenshot: "Eliminar Captura",
    reportAnIssue: "Denunciar an Problema",
    screenshotAttachmentOptional: "Captura adjunto (Opcional):",
    screenshotPreview: "Captura Vista previa",
    searchHelpTopics: "Buscar ayudar temas",
    searchTopicsDanmakuSubtitlesPip: "Buscar temas (Danmaku, subtítulos, PiP)...",
    selectACategoryOrSearchStep: "Seleccionar a categoría o buscar step-by-step guías",
    sendHelpMessage: "Enviar Ayudar Enviar mensaje",
    sendTicketScreenshots: "Enviar entrada & screenshots",
    sendingReport: "enviando Denunciar...",
    show8PopularTopics: "Espectáculo 8 Popular Temas",
    showing: "mostrando",
    stepByStepProcedure: "Step-by-Step Procedure",
    stillNeedHelpSendAnIssue: "Todavía necesitar ayudar? Enviar an problema denunciar a el oficial Tubo Negro soporte equipo.",
    supportMessageSavedTheKurotubeSupport: "Soporte enviar mensaje se guardó! el Tubo Negro soporte & Administrador equipo puede reseña ello.",
    terms: "Términos",
    thankYouForYourFeedback: "Agradecer tú para tu comentarios!",
    thankYouForYourFeedbackOur: "Agradecer tú para tu comentarios! Nuestro equipo continues improving nuestro guías.",
    theHelpTopicYouAreLooking: "el ayudar tema tú son looking para puede tienen sido actualizó o movido.",
    topicNotFound: "Tema No Encontró",
    topics: "temas",
    topics_2: "Temas",
    unableToCopyGuideRightNow: "Incapaz a copia guía correcto ahora.",
    viewGuide: "Ver Guía",
    yesHelpful: "Sí, Útil",
  },
  misc: {
    more: "...más",
    clickToTestActiveStateMicro: "(clic a probar activo state & micro-animation)",
    noManualMeaningAdded: "(No manual significado añadió)",
    you: "(Tú)",
    importFontsCssActive: "@import fonts.css activo",
    msg_1ColorPaletteDesignTokens: "1. Color Palette & Design Tokens",
    msg_2TypographyKurofontShowcase: "2. Typography & KuroFont mostrar",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako MASCOTA (Chibi Azul Octopus)",
    msg_4CustomSvgIconSet26: "4. Personalizado SVG Icono Establecer (26 Uniform Icons)",
    msg_5ReusableBaseUiComponents: "5. Reusable Base UI componentes",
    msg_6DigitCodeDoesNotMatch: "6-dígito código hace no partido. Asegúrate de que dispositivo reloj es preciso y intentar de nuevo.",
    accountIsRestrictedFromCreatingTime: "Cuenta es restringido de creating hora capsules.",
    addedToPlaylist: "Añadió a lista de reproducción!",
    additionalDetailsOptional: "adicional Detalles (Opcional)",
    allAnimeModernColorTokensKurofont: "Todos los tokens de color anime-modernos, la tipografía KuroFont, la mascota Tako (6 poses), 26 iconos SVG uniformes con microanimaciones y componentes base reutilizables para las próximas etapas.",
    animation: "Animación",
    animeVideoTitle: "Anime Vídeo Título",
    appLockPinMustBe4: "Aplicación Cerradura PIN debe ser 4 a 8 digits.",
    approveSuggestion: "Aprobar sugerencia",
    approved: "Aprobó",
    approvedSkipSegments: "Aprobó Omitir segmentos",
    audioSyncCalibration: "Audio Sincronizar Calibration",
    audioVolumeLevel: "Audio Volumen Nivel",
    authenticationIsRequiredForThisAction: "autenticación es obligatorio para este acción.",
    autoCommunity: "Automático Comunidad",
    autoSync: "Auto-sync",
    autoplayMustBeMutedMuted1: "Reproducción automática (debe ser silenciado / silenciado=1)",
    autoplayNextVideo: "Reproducir automáticamente el siguiente vídeo",
    avatarsBadgesChipsVideoCard: "Avatars, Insignias, Chips & Vídeo Tarjeta:",
    backToFullEpisode: "Atrás a Full Episodio",
    blockedUrl: "Bloqueó URL",
    browserDoesNotSupportDuetRecording: "Navegador Hace No Soporte dúo Grabación",
    canvas2dContextIsUnavailable: "Canvas 2D contexto no es disponible",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream no es apoyó en este WebView",
    cardRescheduledForTomorrow1Day: "Tarjeta rescheduled para mañana (1-día intervalo).",
    changesSavedSuccessfully: "¡Cambios guardados correctamente!",
    chapterOrSkipMarkerLabelIs: "Capítulo o omitir marcador label es obligatorio.",
    chapterTitleEGMainDiscussion: "Capítulo título (e.g., principal Debate)",
    checkbox: "Checkbox",
    chooseOpmlXmlFile: "Elegir .opml / .xml Archivo",
    clear: "Despejado",
    clearMailbox: "Despejado buzón",
    clipTitleIsRequired: "El título del clip es obligatorio.",
    clipsHighlightsAreDisabledByThe: "El creador desactivó los clips y destacados en este vídeo.",
    commentsAreDisabledOnThisVideo: "Comentarios son desactivado en este vídeo.",
    communityChaptersSkipMarkers: "Capítulos de la comunidad y marcadores para saltar",
    communityCircle: "Comunidad Círculo",
    communityContribution: "Comunidad contribución",
    communityHighlights: "Comunidad destacados",
    communityHighlightsAreTurnedOffBy: "Comunidad destacados son girado apagado por el creador para este vídeo.",
    communityTrack: "Comunidad Pista",
    compareTwoVideosSideBySide: "Compara dos vídeos lado a lado con sincronización opcional de reloj maestro",
    configureIceStunTurn: "configurar ICE STUN Girar",
    contentCategory: "Contenido Categoría",
    contentIsLoadedDirectlyFromThe: "El contenido se carga directamente desde la base de datos local. Inicia sesión como administrador para subir vídeos o sembrar datos demo.",
    continueOpening: "Continuar Opening",
    continuePlayback: "Continuar Reproducción",
    continueWatchingSeries: "Continuar Viendo Serie",
    contribute: "Contribute",
    contributeSubtitleAudioDub: "Contribute Subtítulo / Audio doblaje",
    contributionsAreDisabledForThisVideo: "contribuciones son desactivado para este vídeo.",
    controlOriginal: "Control (original)",
    copyHtmlTags: "Copia HTML Etiquetas",
    copyIframe: "Copia Iframe",
    copyJson: "Copia JSON",
    copyUrlManuallyFromTheField: "Copia la URL manualmente desde el campo.",
    createFirstClip: "Crear Primero Clip",
    createYourFavoriteMomentClipFirst: "Crea primero tu clip de momento favorito para que la comunidad pueda votar y crear un Reel de destacados.",
    creatorCurated: "Creador seleccionado",
    dataExportedToJson: "Datos exportado a JSON",
    databaseResetToDemoData: "Base de datos restablecida a datos demo",
    decisionPoint: "decisión Punto",
    defaultAudio: "Predeterminado Audio",
    defaultEmbedAudioTrack: "Predeterminado incrustar audio pista",
    defaultEmbedSubtitle: "Predeterminado incrustar subtítulo",
    defaultMicrophone: "Predeterminado Micrófono",
    describeTheContextOrTimestampOf: "Describe el contexto o Marca de tiempo de el problema...",
    describeThisEpisodeOrSongLyrics: "Describe este episodio o canción letra...",
    destinationDomain: "Destination Domain",
    devMailbox: "dev buzón",
    disableHighlightsTab: "Desactivar destacados pestaña",
    documentId: "Documento ID",
    documents: "Documentos",
    downloadQrSvg: "Descargar QR SVG",
    dueDate: "debido Fecha",
    dueNow: "debido Ahora",
    duplicate: "Duplicado",
    editPlaylist: "Editar lista de reproducción",
    editVocabulary: "Editar vocabulario",
    embedDisabledRestricted: "incrustar Desactivado / restringido",
    embedUrl: "URL de inserción",
    enableDefaultSubtitles: "Activar Predeterminado Subtítulos",
    endSec: "Terminar (sec)",
    enterAValidPinToDisable: "Entrar a válido PIN a desactivar Aplicación Cerradura.",
    exampleCyberSakuraEpisode01: "Ejemplo: Cyber Sakura Episodio 01...",
    exampleEnglishFansub: "Ejemplo: Inglés (Fansub)",
    experimentConfigurationSavedAndStarted: "experimento configuración se guardó y inició.",
    exploreRecommended: "Explorar Recomendó",
    exported: "exportado:",
    feedIsUnavailable: "El feed no está disponible.",
    feedUrl: "URL del feed",
    followYourFavoriteCreatorsSoTheir: "Seguir tu favorito creadores así su más reciente subidas aparecer en el Siguiendo pestaña.",
    formInputsTextControls: "Formulario Inputs & Enviar mensaje controles:",
    from: "De:",
    gearClicked: "Gear clicado",
    goHome: "Ir Inicio",
    heightPx: "Height (px)",
    hoverForTooltip: "Hover para Tooltip",
    iceServerConfigurationPublicStunOptional: "ICE Servidor Configuración (Público STUN & Opcional Girar)",
    iframeHtmlCode: "Iframe HTML Código",
    importOpml20SubscriptionsWith: "Importar OPML 2.0 Suscripciones (Con Vista previa)",
    indexeddbIsNotSupportedInThis: "IndexedDB no es apoyó en este entorno",
    infoNotificationDisplayed: "Información notificación mostró!",
    interactiveDrawer: "interactivo Cajón",
    interactiveEventsMustHaveBetween2: "interactivo eventos debe tienen entre 2 y 4 choices.",
    internetConnectionRestored: "Internet conexión restaurado!",
    invalidChoice: "No válido elección.",
    invalidClipTimeRange: "Intervalo de tiempo del clip no válido.",
    invalidDateTimeFormatUseYyyy: "No válido fecha/hora formato. usar YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "No válido evento Marca de tiempo.",
    invalidIanaTimezone: "No válido IANA zona horaria.",
    invalidMoodSelection: "No válido mood selection.",
    invalidOpmlFileOrBlockedBy: "No válido OPML archivo o bloqueó por seguridad comprobar.",
    invalidSettingsValue: "No válido ajustes valor.",
    invalidUrlFormat: "No válido URL formato",
    jsonCopied: "JSON copiado",
    kurotubeFeaturedHighlights: "Tubo Negro Presentó destacados",
    kurotubeFeedRefreshed: "¡Feed de Tubo Negro actualizado!",
    kurotubeMyNotesBookmarks: "Tubo Negro Mi Notas & marcadores",
    kurotubeNeedsCameraAndMicrophonePermission: "Tubo Negro necesita permiso de cámara y micrófono para grabar tu reacción junto con el vídeo original. La cámara no grabará automáticamente hasta que pulses Grabar.",
    kurotubeShareLink: "Tubo Negro compartir enlace",
    kurotubeOriginal60fpsAnimeVideoStreaming: "Tubo Negro: transmisión original de vídeo anime a 60FPS",
    learning: "Aprendizaje",
    leave: "Salir",
    leftPanel: "Salió Panel",
    less: "menos",
    lightMode: "Claro Modo",
    likedYourCommentHyperbubbleAnalogSynth: "Le gustó tu comentario: \"El sintetizador analógico de Hyperbubble suena increíble\"",
    link: "Enlace:",
    localDbRoleSimulationJsonExport: "Base de datos local, simulación de roles y exportación JSON",
    localVerificationOrPasswordResetEmails: "Los correos de verificación local o restablecimiento de contraseña aparecerán aquí.",
    m: "m",
    mailboxCleared: "buzón borró",
    markerAppliedDirectlyToVideo: "marcador applied directamente a vídeo!",
    markerApprovedMergedIntoVideo: "marcador aprobó & fusionó en vídeo!",
    masterClockSynced: "Master reloj: sincronizado",
    mastered: "Mastered",
    meaning: "Significado",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder no es disponible en este navegador",
    mentionedYouInACommentTakokuro: "Te mencionó en un comentario: \"@takokuro mira este nuevo fractal 4K a 50fps!\"",
    micMuted: "Micrófono silenciado",
    microphonePermissionDeniedEnableRecordAudio: "Micrófono permiso denegó. Activar Grabar_Audio en Android/navegador ajustes.",
    millisecondSyncCalibration: "Millisecond sincronizar calibration",
    moveHighlightDown: "Mover destacar abajo",
    moveHighlightUp: "Mover destacar arriba",
    myNotesBookmarks: "Mi Notas & marcadores",
    newPlaylistName: "Nuevo lista de reproducción nombre...",
    nextEp: "Siguiente Ep",
    nextSlide: "Siguiente slide",
    noDefaultSubtitle: "No Predeterminado Subtítulo",
    noMatchingVocabularyFound: "No se encontró coincidentes vocabulario.",
    noVideoSegmentsToStitch: "No vídeo segmentos a stitch",
    noVideosInThisCategory: "No Vídeos en Este Categoría",
    notAuthorizedToApplyWinner: "No autorizó a aplicar ganador.",
    notAuthorizedToModifyThisExperiment: "No autorizó a modificar este experimento.",
    notAuthorizedToRollBackExperiment: "No autorizó a roll atrás experimento.",
    notesExportedToJsonJson: "Notas exportado a JSON (.json)",
    notesExportedToMarkdownMd: "Notas exportado a Markdown (.md)",
    notesForCreatorOptional: "Notas para Creador (Opcional)",
    notification: "Notificación",
    now: "Ahora",
    oembed10EndpointResponse: "oEmbed 1.0 Endpoint Response",
    officialKurotubeChannel: "Oficial Tubo Negro canal.",
    onlyAdminAccountsAreAllowedTo: "Solo Administrador cuentas son permitió a usar este rápido subir función.",
    onlyScheduledTimeCapsulesCanBe: "Solo programó hora capsules puede ser editó.",
    onlyTheVideoCreatorCanManage: "Solo el vídeo creador puede gestionar destacados.",
    onlyTheVideoOwnerCanCreate: "Solo el vídeo propietario puede crear A/B experimentos.",
    onlyTheVideoOwnerCanManage: "Solo el vídeo propietario puede gestionar Línea de tiempo reacciones.",
    onlyTheVideoOwnerOrAdmin: "Solo el vídeo propietario o administrador puede aprobar sugerencias.",
    onlyTheVideoOwnerOrAdmin_2: "Solo el vídeo propietario o administrador puede gestionar interactivo eventos.",
    oopsSomethingWentWrong: "Oops! Algo salió mal",
    opml20SubscriptionImport: "OPML 2.0 Suscripción Importar",
    opmlXmlContents: "OPML XML contenidos",
    options: "Opciones",
    originalVideo: "Original vídeo",
    pasteOpml20FileContents: "Paste OPML 2.0 archivo contenidos aquí (e.g. <opml versión=\"2.0\"><cuerpo><outline ... /></cuerpo></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Notas personales Markdown y marcadores de marca de tiempo guardados localmente e indexados para búsqueda",
    playAt: "Jugar en",
    playBoth: "Jugar Ambos",
    playlistLinkCopied: "Lista de reproducción enlace copiado!",
    playlistSavedToYourLibrary: "Lista de reproducción se guardó a tu biblioteca",
    pleaseSelectATrackFileFirst: "Selecciona a pista archivo primero.",
    pleaseSignInFirstToReport: "Por favor iniciar sesión en primero a denunciar contenido.",
    previewXml: "Vista previa XML",
    previousSlide: "Anterior slide",
    privateFeed: "Feed privado",
    privateOrScheduledVideosCannotBe: "Privado o programó vídeos no se puede embedded o compartió mediante incrustar.",
    proposeNewMarker: "Propose Nuevo marcador",
    publicFeedUrl: "URL del feed público",
    publicModerationApprovedContentOnly: "Solo contenido público aprobado por moderación",
    publishReactionDuet: "Publicar Reacción dúo",
    pullDownToRefreshFeed: "Desliza hacia abajo para actualizar el feed",
    questionOrPromptTextIsRequired: "Pregunta o aviso enviar mensaje es obligatorio.",
    reEnableHighlights: "Re-enable destacados",
    reaction: "Reacción",
    reactionDuetNotAllowed: "Reacción dúo No Permitió",
    reactionDuetPublishedWithOriginalVideo: "¡Dúo de reacción publicado con atribución del vídeo original!",
    reactionDuetStudio: "Reacción dúo Estudio",
    reactionDuetTitle: "Reacción dúo Título",
    reactions: "reacciones",
    readingRomaji: "lectura / Romaji",
    readyToAdd: "Listo a añadir",
    readyToTalk: "Listo a hablar",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Solomon QR Código",
    refreshingVideosFromDatabase: "Refreshing vídeos de base de datos...",
    rejectSuggestion: "Rechazar sugerencia",
    releaseToRefreshFeed: "Suelta para actualizar el feed",
    reportContent: "Denunciar Contenido",
    requestingCameraPermission: "Requesting Cámara Permiso...",
    resetTheEntireLocalDatabaseAnd: "¿Restablecer toda la base de datos local y recargar los datos demo?",
    restartHere: "Restart aquí",
    restoreAutomaticSelection: "Restaurar Automático Selection",
    retake: "Retake",
    rightPanel: "Correcto Panel",
    rss20Atom10: "Feed RSS 2.0 y Atom 1.0",
    rssAtomFeedsAreOnlyAvailable: "Los feeds RSS/Atom solo están disponibles para colecciones públicas",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection no es disponible en este WebView entorno.",
    saveConfiguration: "Guardar Configuración",
    savePlaylist: "Guardar lista de reproducción",
    saveToPlaylist: "Guardar en Lista de reproducción",
    saveVocabularyFromTheVideoPlayer: "Guardar vocabulario de el vídeo jugador, práctica con SM-2 Tarjetas, y Exportar tu Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Buscar idioma (Inglés, Indonesia, 日本語...)",
    searchMyNotes: "Buscar mi notas",
    searchNoteTextBookmarkLabelsOr: "Buscar nota enviar mensaje, marcador labels, o vídeo títulos...",
    searchWordReadingMeaning: "Buscar palabra, lectura, significado...",
    selectADocumentToViewJson: "Seleccionar a documento a ver JSON detalles.",
    selectAVideoToPlay: "Seleccionar a vídeo a jugar",
    selectAnEmailToRead: "Seleccionar an enviar correo a leer",
    selectAnOpmlFileOrPaste: "Seleccionar an OPML archivo o paste OPML XML contenidos primero.",
    selectMicrophone: "Seleccionar micrófono",
    selectReportReason: "Seleccionar Denunciar motivo",
    selectRole: "Seleccionar rol",
    shareEmbedVideo: "Compartir & incrustar Vídeo",
    shareLink: "Compartir enlace",
    sharePlaylist: "Compartir lista de reproducción",
    shareQrEmbed: "Compartir, QR & incrustar",
    showAnswer: "Espectáculo Responder",
    showPlayerControls: "Espectáculo jugador controles",
    sideBySide: "Lado a lado",
    signInAsOwnerOrAdmin: "Iniciar sesión as propietario o administrador a reseña sugerencias.",
    signInFirst: "Iniciar sesión primero.",
    signInForStudyMode: "iniciar sesión En para Estudiar Modo",
    signInToApplyTheExperiment: "Iniciar sesión a aplicar el experimento ganador.",
    signInToChooseABranch: "Iniciar sesión a elegir a branch o interactivo cuestionario.",
    signInToConfigure2faAuthenticator: "Iniciar sesión a configurar 2FA authenticator.",
    signInToConfigureVideoHighlights: "Iniciar sesión a configurar Vídeo destacados.",
    signInToCreateAPlaylist: "Iniciar sesión a crear a lista de reproducción",
    signInToCreateAndPublish: "Inicia sesión para crear y publicar clips.",
    signInToEditATime: "Iniciar sesión a editar a hora Cápsula.",
    signInToEnableAppLock: "Iniciar sesión a activar Aplicación Cerradura.",
    signInToFollowChannels: "Iniciar sesión a seguir canales.",
    signInToLikeThisVideo: "Iniciar sesión a gustar este vídeo.",
    signInToManageAB: "Iniciar sesión a gestionar A/B experimentos.",
    signInToPostAComment: "Iniciar sesión a publicación a comentario.",
    signInToReactToComments: "Iniciar sesión a react a comentarios.",
    signInToRegisterAPasskey: "Iniciar sesión a register a Passkey.",
    signInToRollBack: "Iniciar sesión a roll atrás.",
    signInToSaveToWatch: "Iniciar sesión a guardar a Ver Más tarde.",
    signInToScheduleATime: "Iniciar sesión a programación a hora Cápsula.",
    signInToSendDanmaku: "Iniciar sesión a enviar Danmaku.",
    signInToSendTimelineReactions: "Iniciar sesión a enviar Línea de tiempo reacciones.",
    signInToSuggestChaptersOr: "Inicia sesión para sugerir capítulos o marcadores para saltar.",
    signInToUpdateExperimentStatus: "Iniciar sesión a actualizar experimento estado.",
    signInToVoteForThe: "Inicia sesión para votar por el mejor momento.",
    signInToVoteOnThis: "Inicia sesión para votar en el estado de ánimo de este vídeo.",
    signInWithAnActiveAccount: "Iniciar sesión con an activo cuenta a publicar a Reacción dúo.",
    signInWithAnActiveAccount_2: "Iniciar sesión con an activo cuenta a guardar Estudiar Modo vocabulario.",
    simulatedVerificationPasswordResetEmails: "simulado verificación & contraseña restablecer emails",
    slider: "Slider",
    sm2Flashcards: "SM-2 Tarjetas",
    sortVocabulary: "ordenar vocabulario",
    speaking: "Speaking",
    speakingReleaseToMute: "Hablando (suelta para silenciar)",
    splitComparisonView: "Dividió Comparison Ver",
    spoilerGuardAheadOfYourWatch: "Spoiler Guardia: ahead de tu ver progreso (Toca para revelar)",
    startSec: "Empezar (sec)",
    startAtSpecificTimeT: "Empezar en specific hora (?t=)",
    startDuetRecording: "Empezar dúo Grabación",
    startRecommendedVideosAutomatically: "Empezar recomendó vídeos automáticamente",
    startSeconds: "Empezar segundos",
    started4k60fpsPremiereWorldWildlife: "Se inició el estreno en 4K 60FPS: Documental sobre la fauna mundial",
    stopReviewDuet: "Detener & Reseña dúo",
    storageFullWhileAssemblingVideoFree: "Almacenamiento lleno al montar el vídeo. Libera espacio local e inténtalo de nuevo.",
    studyModeStudySm2: "Estudiar Modo (Estudiar & SM-2)",
    submitContribution: "Enviar contribución",
    submitReport: "Enviar denuncia",
    submitTrackContribution: "Enviar Pista contribución",
    subscribeChannel: "Suscribirse Canal",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Vocabulario capturado de subtítulos y tarjetas de repetición espaciada",
    successToast: "Éxito Toast",
    suggestChaptersSkipIntroOutroVote: "Sugerir capítulos, saltar intro/outro, votar o aprobar como propietario",
    suggestionRejected: "Sugerencia rechazó.",
    switchTestAccount: "Cambiar Probar Cuenta",
    switchToAdminDemoAccount: "Cambiar a cuenta de administrador / demo",
    tabs: "Tabs",
    takoMascotKawaiiModernComponents: "Tako MASCOTA & Kawaii-Modern componentes",
    tapCardToRevealMeaningReading: "Tocar tarjeta a revelar significado, lectura & contexto oración",
    targetLanguage: "Idioma de destino",
    technicalDetails: "Technical detalles",
    theCreatorHasDisabledCommunityContributions: "el creador tiene desactivado comunidad contribuciones para este vídeo.",
    theHighlightsTabIsDisabledFor: "el destacados pestaña es desactivado para este vídeo.",
    theOriginalCreatorDisabledReactionDuet: "El creador original desactivó los permisos de dúo de reacción para este vídeo.",
    theOriginalVideoCreatorDisabledReaction: "El creador del vídeo original desactivó los permisos de dúo de reacción para este vídeo.",
    theVideoOwnerHasDisabledEmbedding: "el vídeo propietario tiene desactivado incrustación para este contenido.",
    theVotingPeriodForBestMoments: "el Votación period para mejor momentos en este vídeo es cerró.",
    thisDeviceBrowserDoesNotSupport: "Este dispositivo/navegador hace no soporte WebRTC micrófono input.",
    thisIsAFriendlyAnimeTooltip: "¡Esta es una información sobre herramientas de anime amigable!",
    thisSideDrawerCanBeUsed: "Este cajón lateral se puede usar para listas de reproducción, colas para ver más tarde o ajustes rápidos.",
    thisTotpCodeHasAlreadyBeen: "Este TOTP código tiene ya sido usado. Esperar para el siguiente 30-segundo código.",
    thisVideoIsUnavailableForEmbedding: "Este vídeo no es disponible para incrustación debido a moderación estado.",
    tied: "Ató",
    timeCapsuleIsNoLongerIn: "Hora Cápsula no es más tiempo en programó estado.",
    timeCapsuleLengthMustBe1500: "Hora Cápsula length debe ser 1500 personajes o menos.",
    timeCapsuleTextMustBe1: "Hora Cápsula enviar mensaje debe ser 1 a 1500 personajes.",
    timeCapsuleUnlockTimeMustBe: "Hora Cápsula Desbloquear hora debe ser en el future.",
    timedOutReadingVideoMetadataOr: "Timed fuera lectura vídeo metadatos o archivo es corrupto.",
    timelineReactionsAreDisabledByThe: "Línea de tiempo reacciones son desactivado por el vídeo propietario.",
    timingSyncNotesTranslationGlossaryOr: "Timing sincronizar notas, traducción glossary, o créditos...",
    to: "A:",
    tokenCode: "Token Código",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator no es activo en este cuenta.",
    totpCodeOrPasswordVerificationIs: "TOTP código o contraseña verificación es obligatorio a desactivar 2FA.",
    trackLabel: "Pista Label",
    trendingTopics: "Tendencias Temas",
    trimClipBeforePublishing: "Trim Clip Antes publicación",
    tryPickingAnotherCategoryOrReset: "Intentar picking otro categoría o restablecer el filtro a Todo.",
    turnTurnYourdomainCom3478Optional: "girar:girar.yourdomain.com:3478 (opcional)",
    unknownLimitedContainerMetadataInBrowser: "Desconocido (Limitado container metadatos en navegador)",
    unlockTimeMustBeInThe: "Desbloquear hora debe ser en el future.",
    unlockingNow: "Unlocking ahora",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Formato de clave TOTP cifrada no reconocido.",
    unsupportedPhotoFormatUsePngJpg: "No compatible foto formato. usar .png, .jpg, .JPEG, .heic, o .gif.",
    unsupportedReactionEmoji: "No compatible reacción emoji.",
    uploadAudioDubFileMp3Wav: "Subir Audio doblaje Archivo (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Subir Subtítulo Archivo (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Usa auriculares mientras grabas para que el sonido del vídeo original no se retroalimente en tu micrófono.",
    userAvatar: "Usuario Avatar",
    usesPublicStunByDefaultFor: "usa público STUN por predeterminado para P2P. Para strict NAT a través de networks, entrar tu propio Girar credentials (nunca hardcoded en el aplicación).",
    validationGoesHere: "Validation goes aquí...",
    verification: "verificación",
    verifyAccount: "Verificar Cuenta",
    video: "vídeo",
    videoCardClicked: "Vídeo Tarjeta clicado!",
    videoDescriptionSynopsis: "Vídeo Descripción & Synopsis",
    videoFileCouldNotBeDecoded: "Vídeo archivo podría no ser decoded por el navegador jugador.",
    videoIsUnavailableForHighlightVoting: "Vídeo no es disponible para destacar Votación.",
    videoIsUnavailableForTimeCapsules: "Vídeo no es disponible para hora capsules.",
    videoLinkQrCode: "Vídeo enlace QR código",
    viewAllCategories: "Ver Todo Categorías",
    viewerReactionDensityMapOnTimeline: "Espectador reacción density map en Línea de tiempo",
    vocabulary: "Vocabulario",
    vocabularyUpdated: "Vocabulario actualizó.",
    voiceRoomAccessDenied: "Voz habitación acceso denegó.",
    voteForTopMomentClipsFrom: "Vota por los mejores clips de momentos de este episodio para incluirlos en el Reel de destacados.",
    votingClosed: "Votación Cerró",
    votingOpen: "Votación Abrir",
    watchNow: "Ver Ahora",
    watchRoomVoiceChat: "Ver Habitación Voz Chat",
    widthPx: "Width (px)",
    word: "Palabra",
    youDoNotHavePermissionTo: "No tienes permiso para editar este hora Cápsula.",
    yourAccountIsRestrictedFromVoting: "Tu cuenta es restringido de Votación.",
    yourReportHasBeenSentTo: "Tu denuncia se ha enviado al equipo de moderación de Tubo Negro.",
    yourStoryPathMap: "Tu Historia Camino Map",
    daySun: "Dom",
    dayMon: "Lun",
    dayTue: "Mar",
    dayWed: "Mié",
    dayThu: "Jue",
    dayFri: "Vie",
    daySat: "Sáb",
    sleepModeActiveAutoplayPaused: "Dormir modo activo — Reproducción automática pausó.",
    loopRecordingEmptyCors: "La grabación en bucle está vacía. Asegúrate de que el vídeo se esté reproduciendo y admita CORS.",
    noEffect: "Sin efecto",
    kuroHud: "HUD de Kuro",
    sakuraFrame: "Marco de sakura",
    studioVignette: "Viñeta de estudio",
    calculating: "Calculating...",
    fileWord: "archivo",
    msg_28Days: "28 Días",
    welcomeYourCommunity: "Bienvenido Tu Comunidad",
    inviteFollowersToStartADiscussion: "Invita a los seguidores a iniciar una discusión publicando un mensaje de bienvenida de estudio listo para usar.",
    useTemplate: "usar Template",
    pinFeaturedPost: "Fijar publicación destacada",
    highlightReleaseSchedulesOrYourLatest: "Destaca los horarios de lanzamiento o tu última encuesta en la parte superior del feed de la comunidad.",
    managePin: "Gestionar fijación",
    growYourCommunity: "Crecer Tu Comunidad",
    inviteMoreFansToJoinBy: "Invitación más fans a unirse por compartiendo tu canal comunidad centro enlace.",
    publicCreatorOnly: "Público • Creador Solo",
    creatorOnlyPostsModeActive: "Modo de publicaciones solo para creadores activo",
    creatorOnly: "Creador Solo",
    myPosts: "Mi publicaciones",
    saveModerationSettings: "Guardar Moderación Ajustes",
    promoteToModerator: "Promote a Moderador",
    memberMutedFor15Minutes: "Miembro silenciado para 15 minutos.",
    mute15Minutes: "Silenciar 15 minutos",
    notFound: "No Encontró",
    noNotifications: "No notificaciones",
    tapToExpand: "Toca para expand",
    mentionMessageCollapsedTapToShow: "Mencionar (@) enviar mensaje collapsed — Toca para espectáculo",
    kidsProfile: "+ Niños Perfil",
    darkDefault: "Oscuro (Predeterminado)",
    light: "Claro",
    amoledPureBlack: "AMOLED Pure Negro",
    highContrastWcagAaa: "Alto Contraste (WCAG AAA)",
    fullAnimations: "Full Animations",
    reducedMotion: "Redujo movimiento",
    offNoTransitions: "Apagado (No Transitions)",
    msg_56pxLarge: "56px (Grande)",
    comfortableDefault: "Comfortable (Predeterminado)",
    shortcutGuide: "Atajo \"?\" Guía",
    smooth60fps: "Liso 60fps",
    batterySaver: "Batería Saver",
    maxQuality: "Calidad máx.",
    quietHoursOff: "Tranquilo Horas: Apagado",
    viewer: "Espectador",
    incognitoOff: "incógnito apagado",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, Aplicación Cerradura PIN & sesiones",
    preferNotToSay: "Prefer no a decir",
    apply: "Aplicar",
    thatNicknameIsReservedOrDisallowed: "Ese Apodo es reservó o disallowed.",
    saveAvatar: "Guardar Avatar",
    month: "Mes",
    standby: "Standby",
    deviceSettings: "Dispositivo Ajustes",
    disabledAll: "Desactivado Todo",
    highBetterQualityClearerImages: "Alto (Better calidad, clearer imágenes)",
    autoRecommended: "Automático (recomendó)",
    adjustsToGiveYouTheBest: "Adjusts a dar tú el mejor experience para tu condiciones",
    higherPictureQuality: "Higher picture calidad",
    usesMoreData: "usa más datos",
    dataSaver: "Datos saver",
    lowerPictureQuality: "Lower picture calidad",
    higherAudioQuality: "Higher audio calidad",
    availableForSomeVideosWithKurotube: "Disponible para algunos vídeos con Tubo Negro Premium. usa más datos.",
    usesLessData: "usa menos datos",
    enableAutoPlay: "Activar reproducción automática",
    autoPlayOnWiFiData: "reproducción automática en Wi-Fi/Data-Free/móvil",
    default: "Predeterminado",
    browserPictureInPictureApiIs: "Navegador Imagen en imagen API no es disponible en este navegador; fallback mini-player stays activo.",
    standardMode: "Estándar Modo",
    autoBalanceVolumeBetweenDifferentVideos: "Auto-balance volumen entre diferente vídeos",
    highDynamicMode: "Alto dinámico Modo",
    retainMoreSoundDetailsButVolume: "Retain más sonido detalles, pero volumen es smaller",
    downloadVideosToSdCardNo: "Descargar vídeos a SD tarjeta (no removable SD tarjeta detectado en este dispositivo)",
    supporterRanksTierBadges: "Supporter Ranks & nivel Insignias",
    activeViewersBuildChannelLoyaltyPoints: "Activo espectadores construir canal loyalty puntos durante Tubo Negro vivir broadcasts a aparecer en el superior supporter tablero y mostrar canal nivel Insignias. Turning este apagado hides tu rango en el tablero y disables nivel Insignias.",
    liveWatchExpBonus: "Bonificación de EXP por ver en vivo",
    yourKurotubeAccountSteadilyEarnsBonus: "Tu cuenta de Tubo Negro gana constantemente EXP extra mientras ves activamente transmisiones en vivo en curso.",
    liveGiftStickerHighlights: "Destacados de regalos y pegatinas en vivo",
    animatedStickerMilestonesAndKurocoinSupport: "Los hitos de pegatinas animadas y los regalos de apoyo con Moneda Negra enviados durante una transmisión aparecen como avisos destacados en el feed del chat de la transmisión.",
    copyDiagnosticInfo: "Copia Diagnostic Información",
    submitFeedback: "Enviar Comentarios",
    notYetCertified: "No Todavía Certified",
    msg_15Minutes: "15 minutos",
    msg_30Minutes: "30 minutos",
    msg_60Minutes: "60 minutos",
    msg_120Minutes: "120 minutos",
    postUnpinned: "Publicación unpinned.",
    readMore: "...Leer más",
    postPublishedSuccessfully: "Publicación se publicó correctamente!",
    showSceneStrip: "Espectáculo Escena Strip",
    controlA: "Control (A)",
    variantB: "Variante B",
    variantC: "Variante C",
    aBExperimentDraftSaved: "A/B experimento borrador se guardó.",
    addVariantC: "+ Añadir Variante C",
    optionAExploreNorthCorridor: "Opción A — Explorar North Corridor",
    optionBReturnToMainDeck: "Opción B — Volver a principal Deck",
    startingPreFlightQa: "Starting previo al vuelo QA...",
    startPreFlightQa: "Empezar previo al vuelo QA",
    allChecksPassedWithNoWarnings: "Todo comprobaciones aprobó con no advertencias",
    requiresAudioDecodeVideoMetadata: "requiere audio decode + vídeo metadatos",
    totalViews: "Vistas totales",
    avgWatchTime: "promedio Ver Hora",
    interactionsReactions: "Interactions & Reacciones",
    channelFollowers: "Canal Seguidores",
    trafficSources: "Tráfico Sources",
    viewerDevices: "Espectador Dispositivos",
    estimatedRegionCountryLocale: "Estimado Región / Country (Locale)",
    submitAppealRequest: "Enviar apelar Solicitud",
    showMore: "Espectáculo más",
    anyoneCanSearchForAndView: "Anyone puede buscar para y ver",
    anyoneWithTheLinkCanView: "Anyone con el enlace puede ver",
    onlyYouAndPeopleYouChoose: "Solo tú y personas tú elegir puede ver",
    pickADateAndTimeTo: "Elegir a fecha y hora a hacer tu vídeo público o Estreno",
    private: "privado",
    createAdd: "Crear & Añadir",
    webhookPaused: "Webhook en pausa.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Entrega intentada y registrada (comprueba el CORS/servidor del endpoint si el estado es reintentando).",
    usageTester: "uso & Tester",
    documentation: "Documentación",
    neverUsed: "Nunca usado",
    enable: "Activar",
    sendRequest: "Enviar Solicitud",
    localAudioReady: "Audio local listo",
    cameraUnavailable: "Cámara no disponible",
    less_2: "Menos",
    notMadeForKids: "No Hecho para Niños",
    practiceMode: "Práctica modo",
    holdRiskyChatMessagesForReview: "Retener mensajes de chat arriesgados para revisión",
    showTopFansLeaderboardDuringLive: "Espectáculo superior Fans leaderboard durante vivir",
    grantWatchTimeExpToViewers: "Conceder EXP de tiempo de visualización a los espectadores",
    showLiveMilestoneCelebrations: "Mostrar celebraciones de hitos en vivo",
    permissionRequired: "Permiso obligatorio",
    reviewContributions: "Reseña contribuciones",
    commentsDanmaku: "Comentarios y danmaku",
    communityPosts: "Publicaciones de comunidad",
    hideComment: "Ocultar comentario",
    hideDanmaku: "Ocultar Danmaku",
    attachImageOptional: "adjuntar Imagen (Opcional)",
    shortsVideo: "Shorts Vídeo",
    manageContent: "Gestionar Contenido",
    retentionViewsPerformance: "retención, visualizaciones & actuación",
    uploadQueue: "Subir Cola",
    chunkedMultiPartUploads: "Chunked & multi-part subidas",
    premiereSchedule: "Horario de estreno",
    configureCountdownWaitingRoom: "configurar Cuenta atrás & esperando habitación",
    statusAppeals: "Estado & apelaciones",
    policyAccountReviews: "Política & cuenta reseñas",
    deviceAudio: "Dispositivo Audio",
    addSound: "Añadir sonido",
    startShortsRecording: "Empezar Shorts grabación",
    heldWiFiOnlyUploadIs: "Sostuvo (Wi-Fi-only subir es activado en Datos guardando Ajustes)",
    auto169HdRatioDetection: "Automático (16:9 HD / Ratio Detection)",
    selectVideosToUpload: "Seleccionar vídeos a subir",
    recommendedForRegularVideosAutoShorts: "Recomendó para regular vídeos & auto-Shorts",
    publishedDirectlyToTheKurotubeShorts: "Publicado directamente en el feed de Shorts de Tubo Negro",
    groupSequentialEpisodesP1P2Etc: "Grupo sequential episodios (P1, P2, etc.)",
    watchRelatedEpisode: "Ver related episodio",
    aiDisclosure: "IA disclosure",
    tags: "Etiquetas",
    includesPaidPromotion: "Includes pagó promotion",
    uploadSubtitlesOrAutoGenerate: "Subir Subtítulos o Auto-generate",
    manageMultiLanguageDubbing: "Gestionar Multilingüe Doblaje",
    manageVideoVersions: "Gestionar vídeo versions",
    thumbnailsPerLanguage: "Miniaturas por idioma",
    manageVideoChapters: "Gestionar vídeo capítulos",
    passedAllPreFlightQaChecks: "Aprobó todo previo al vuelo QA comprobaciones",
    xRayCardAdded: "X-Ray tarjeta añadió.",
    addNewXRayCard: "Añadir Nuevo X-Ray Tarjeta",
    addXRayCard: "Añadir X-Ray Tarjeta",
    suggestionSubmittedForCommunityVotingOwner: "Sugerencia se sometió para comunidad Votación & propietario aprobación.",
    labelEGAnimeIntroEnd: "Label (e.g., Anime Intro / Terminar créditos)",
    pending: "Pendiente",
    removedFromPlaylist: "Eliminó de lista de reproducción",
    linkQr: "Enlace & QR",
    embed: "incrustar",
    signInToSaveStudyVocabulary: "Iniciar sesión a guardar estudiar vocabulario.",
    captureVocabularyLoopLine: "Captura Vocabulario & Loop línea",
    saveVocabularyStudyMode: "Guardar Vocabulario (Estudiar Modo)",
    moment: "momento",
    closeVocabularyForm: "Cercano vocabulario Formulario",
    loopThisLine: "Loop Este línea",
    repeatSegment: "Repetir segmento",
    loopActive: "Loop Activo",
    loopLine: "Loop línea",
    tapAWordFromTheActive: "Tocar a palabra de el activo subtítulo o editar directamente:",
    wordPhrase: "Palabra / Frase",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "lectura (Opcional)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Significado / Traducción",
    eGThankYou: "e.g. Agradecer tú",
    additionalNotesOptional: "adicional Notas (Opcional)",
    usageContextOrGrammarNotes: "uso contexto o gramática notas...",
    openStudy: "Abrir /estudiar",
    saveToFlashcards: "Guardar en Tarjetas",
    signInToUseWatchLater: "Iniciar sesión a usar Ver Más tarde",
    videoLinkCopiedToClipboard: "Vídeo enlace copiado a portapapeles!",
    unableToCopyLink: "Incapaz a copia enlace",
    videoHiddenFromYourRecommendations: "Vídeo oculto de tu recomendaciones",
    reportVideo: "Denunciar Vídeo",
    study: "Estudiar",
    joinVoice: "Unirse Voz",
    holdPttOrVKey: "Sostener PTT (o V llave)",
    micActive: "Mic Activo",
    listen: "Escuchar",
    copyOrderNo: "Copia Pedido No.",
    demoBadgeHidden: "\"DEMO\" insignia oculto.",
    startingDemoDataGeneration: "Iniciando la generación de datos demo...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "Todo Statuses",
    video_2: "Vídeo",
    removedVideo: "Eliminó Vídeo",
    accountBanned: "Cuenta prohibió.",
    info: "Información",
    warning: "Advertencia",
    thankYouForSupportingThisWeek: "¡Gracias por apoyar el lanzamiento del episodio especial de esta semana! Estate atento a los clips detrás de cámaras en la pestaña Vídeos y Shorts.",
    msg_2HoursAgo: "hace 2 horas",
    openAnimationCollection1BigBuck: "Colección de animación abierta n.º 1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Colección de animación abierta n.º 2 — Sintel 4K fantasía",
    openAnimationCollection3CaminandesLlamigos: "Colección de animación abierta n.º 3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Colección de animación abierta n.º 4 — Preludio montañoso de Spring",
    msg_240FpsFastMotionVerticalTest: "240 FPS Rápido movimiento Vertical Probar — Alto marco Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Extreme Acción — Lento movimiento Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "hace 3 días",
    verticalOceanWavesHdTropicalScenery: "Vertical Océano Waves — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "hace 6 días",
    polls: "Polls",
    writeAPostOrDiscussionFor: "Escribir a publicación o Debate para este canal...",
    joinCircle: "Unirse Círculo",
    sendAMessageToTheChat: "Enviar a enviar mensaje a el chat habitación...",
    joinCircleToSendMessages: "Unirse Círculo a enviar mensajes",
    rsvpConfirmed: "RSVP confirmado!",
    watchPartyReminderEnabled: "Ver Fiesta recordatorio activado!",
    wiFiCellular: "Wi-Fi & móvil",
    popularTopics: "Popular Temas",
    yourFeedbackHasBeenNotedTo: "Tu comentarios tiene sido señaló a improve este guía.",
    copySteps: "Copia Steps",
    collapseAllSteps: "contraer Todo Steps",
    kurowrappedCardDownloaded: "KuroWrapped tarjeta descargó!",
    memoryCardDownloaded: "memoria tarjeta descargó.",
    clips: "Clips",
    badges: "Insignias",
    tapArrowsToBrowseOtherDates: "Tocar arrows a explorar otro dates",
    allActive: "Todo Activo",
    archive: "Archivo",
    personal: "Personal",
    directChat: "directo Chat",
    unarchived: "Unarchived.",
    notes: "Notas",
    note: "Nota",
    importantPriority: "Importante & prioridad",
    readyToPreview: "Listo a Vista previa",
    buildDigest: "Construir Resumen",
    newVideoAlertsFromChannelsYou: "Las alertas de vídeos nuevos de los canales que sigues, las respuestas a comentarios y las interacciones aparecerán aquí en tiempo real.",
    setPriority: "Establecer prioridad",
    markAsRead: "marcar as leer",
    markChannelPriority: "marcar Canal prioridad",
    unlockPrivateVault: "Desbloquear Privado Vault",
    offItemsRemainInThisVault: "Apagado: Artículos permanecer en este vault lista pero quedarse visible en principal feeds.",
    vaultQuickHideDisabled: "Ocultar rápidamente de la Bóveda desactivado",
    wellbeing: "Bienestar",
    lockedByAppLockPin: "Bloqueó por Aplicación Cerradura PIN",
    playVideo: "Jugar Vídeo",
    pauseShort: "Pausar Corto",
    youGuest: "Tú (Invitado)",
    noShortsVideos916Yet: "No Shorts Vídeos (9:16) Todavía",
    resetFiltersToGetBackTo: "Restablecer filtros a obtener atrás a enjoying todo Tubo Negro Shorts.",
    sendFeedback: "Enviar comentarios",
    masterClockFree: "Master reloj: Gratis",
    content: "Contenido",
    premiere: "Estreno",
    appeals: "apelaciones",
    allDueCardsCompleted: "Todo debido Tarjetas Completado!",
    theSm2AlgorithmHasScheduled: "el SM-2 algorithm tiene programó tu siguiente reseña sesión basado en tu mastery.",
    again: "De nuevo",
    msg_1Day: "1 día",
    hard: "Duro",
    good: "Bueno",
    easy: "Fácil",
    msg_1TokensColors: "1. Tokens & Colors",
    msg_2TypographyKurofont: "2. Typography (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako MASCOTA (6 Poses)",
    msg_426SvgIconSet: "4. 26 SVG Icono Establecer",
    msg_5BaseUiComponents: "5. Base UI componentes",
    darkMode: "Modo oscuro",
    sensorReady: "Sensor Listo",
    network: "Red",
    power: "Power",
    bedtimeModeActiveNow: "Hora de dormir Modo activo ahora",
    enableBedtimeModeNowTestUi: "Activar Hora de dormir Modo Ahora (Probar UI Tenue)",
    kidsProfileAvailable: "Niños Perfil Disponible",
    sendRecoveryLink: "Enviar enlace de recuperación",
    saveNewPassword: "Guardar Nuevo Contraseña",
    passwordReset: "Contraseña Restablecer",
    localAccountPasswordResetRequestClick: "Solicitud de restablecimiento de contraseña de la cuenta local. Haz clic en el botón de abajo para restablecer tu contraseña.",
    experimentConfigurationSaved: "experimento configuración se guardó.",
    videoTitleAndThumbnailRestoredTo: "Vídeo título y miniatura restaurado a pre-experimento base.",
    newTrackContributionPendingReview: "Nuevo Pista contribución Pendiente Reseña",
    trackContributionRejected: "Pista contribución Rechazó",
    trackContributionApproved50Exp: "Pista contribución Aprobó! (+50 EXP)",
    channelNotFound: "Canal no encontró.",
    privateOrUnlistedPlaylistsAreNot: "Privado o no listado listas de reproducción son no expuso mediante público feeds.",
    kurotubePlaylist: "Tubo Negro Lista de reproducción",
    channelNotFoundInLocalKurotube: "Canal no encontrado en el directorio local de Tubo Negro.",
    alreadySubscribed: "Ya se suscribió.",
    signInToImportOpmlSubscriptions: "Iniciar sesión a Importar OPML Suscripciones.",
    simulatedTemporaryFailureWhileWritingSubscription: "simulado temporary error mientras writing suscripción.",
    channelIsNoLongerAvailable: "Canal no es más tiempo disponible.",
    failedToSubscribeToThisChannel: "No se pudo suscribirse a este canal.",
    dailyCheckIn: "diario Registro",
    missionRewardClaim: "misión recompensa reclamar",
    highlightVote: "voto destacado",
    msg_127001Local2fa: "127.0.0.1 (Local + 2FA)",
    verifyYourKurotubeAccount: "Verificar Tu Tubo Negro Cuenta",
    ifTheEmailIsRegisteredA: "Si el correo está registrado, se ha enviado un enlace de restablecimiento a tu bandeja de entrada (comprueba /dev/mailbox).",
    resetYourKurotubePassword: "Restablecer Tu Tubo Negro Contraseña",
    passwordResetLinkHasBeenSent: "¡El enlace para restablecer la contraseña se ha enviado a /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Resumen automático: contenido de anime y juegos de alta calidad presentado por Tubo Negro.",
    usernameMustBe330Characters: "Nombre de usuario debe ser 3-30 personajes (lowercase letters, numbers, _, ., -)",
    invalidEmailFormat: "No válido enviar correo formato",
    videoTitleCannotBeEmpty: "Vídeo título no se puede vacío",
    videoTitleMax100Characters: "Vídeo título max 100 personajes",
    commentCannotBeEmpty: "Comentario no se puede vacío",
    commentMax2000Characters: "Comentario max 2,000 personajes",
    clipTitleIsRequired_2: "Clip título es obligatorio",
    clipDurationMustBeBetween5: "Clip duration debe ser entre 5 y 60 segundos",
    seriesTitleIsRequired: "Serie título es obligatorio",
    seasonTitleIsRequired: "Temporada título es obligatorio",
    episodeTitleAndVideoReferenceAre: "Episodio título y vídeo referencia son obligatorio",
    invalidWatchlistStatus: "No válido lista de seguimiento estado",
    seriesRatingMustBeBetween1: "Serie valoración debe ser entre 1 y 10",
    releaseScheduleMustHaveATitle: "Lanzamiento programación debe tienen a título y válido UTC ISO hora",
    subtitleAudioContributionDataIsIncomplete: "Subtítulo/audio contribución datos es incompleto",
    contributionRequestMustIncludeVideoType: "contribución solicitud debe include vídeo, tipo, y idioma",
    interactiveEventMustHaveAPrompt: "interactivo evento debe tienen a aviso y 2-4 choices",
    invalidTimelineReactionEmojiOrTimestamp: "No válido Línea de tiempo reacción emoji o Marca de tiempo",
    securityAuditLogRequiresUidAction: "Seguridad auditoría registro requiere uid, acción, y resumen.",
    sensitiveDataCannotBeStoredIn: "Sensitive datos no se puede almacenado en auditoría logs.",
    mfaCredentialsRequireOwnerUid: "MFA credentials require propietario uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, o recuperación códigos debe no ser almacenado en plaintext.",
    invalidSpoilerProgress: "No válido spoiler progreso.",
    xRayCardRequiresVideoidAnd: "X-Ray tarjeta requiere videoId y título.",
    xRayCardTimeRangeMust: "El intervalo de tiempo de la tarjeta X-Ray debe cumplir 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray sugerencia requiere a título.",
    invalidXRaySuggestionCategory: "No válido X-Ray sugerencia categoría.",
    invalidXRaySuggestionTimeRange: "Intervalo de tiempo de la sugerencia X-Ray no válido.",
    vocabularyEntryRequiresAWordAnd: "Vocabulario entrada requiere a palabra y vídeo referencia.",
    invalidVocabularyTimestamp: "No válido vocabulario Marca de tiempo.",
    sm2StudyCardMustLink: "SM-2 estudiar tarjeta debe enlace a a vocabulario entrada.",
    sm2EaseFactorMinimumIs: "SM-2 ease factor minimum es 1.3.",
    invalidSm2Interval: "No válido SM-2 intervalo.",
    invalidPrivateVaultStructure: "No válido Privado Vault structure.",
    timeCapsuleRequiresVideoAuthorUnlock: "Hora Cápsula requiere vídeo, autor, Desbloquear hora, y zona horaria.",
    timeCapsuleContentMustBe1: "Hora Cápsula contenido debe ser 1 a 1500 personajes.",
    invalidTimeCapsuleUnlockTimeFormat: "No válido hora Cápsula Desbloquear hora formato.",
    invalidWatchRoomVoiceParticipantData: "No válido Ver Habitación voz participante datos.",
    incompleteWebrtcSignal: "Incompleto WebRTC signal.",
    aBExperimentRequiresAtLeast: "A/B experimento requiere en menor 2 variantes y a vídeo referencia.",
    maximum3ThumbnailVariantsAnd2: "máximo 3 miniatura variantes y 2 título variantes por A/B experimento.",
    invalidABExperimentTelemetry: "No válido A/B experimento telemetry.",
    invalidABEventType: "No válido A/B evento tipo.",
    invalidCommunityHighlightVote: "Voto destacado de la comunidad no válido.",
    invalidVideoHighlightConfiguration: "No válido vídeo destacar configuración.",
    invalidHighlightMode: "No válido destacar modo.",
    invalidPreFlightQaReport: "No válido previo al vuelo QA denunciar.",
    settingsDocumentRequiresUidAndGroupid: "Ajustes documento requiere uid y groupId.",
    unsupportedSettingsSchemaVersion: "No compatible ajustes schema versión.",
    feedbackCategoryIsRequired: "Comentarios categoría es obligatorio.",
    feedbackMessageMustBeBetween5: "Comentarios enviar mensaje debe ser entre 5 y 4000 personajes.",
    kurotubeSecurity: "Tubo Negro Seguridad",
    newDeviceLoginDetected: "Nuevo Dispositivo Login detectado",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator activado en cuenta.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator desactivado.",
    totpChallengeVerifiedSuccessfully: "TOTP challenge verificado correctamente.",
    msg_10NewSingleUseRecoveryCodes: "10 nuevo single-usar recuperación códigos fueron generado.",
    invalidOrAlreadyUsedRecoveryCode: "No válido o already-usado recuperación código.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Passkey verificación tuvo éxito.",
    passkeyRemovedFromAccount: "Passkey eliminó de cuenta.",
    appLockDisabled: "Aplicación Cerradura desactivado.",
    appLockUnlockedWithPin: "Aplicación Cerradura desbloqueó con PIN.",
    appLockPinAttemptFailed: "El intento de PIN de bloqueo de la aplicación falló.",
    directMessage: "directo enviar mensaje",
    image: "[Imagen]",
    messageDeleted: "Enviar mensaje eliminó",
    dynamicsPost: "dynamics publicación",
    postComment: "publicación comentario",
    casualHangoutForCircleMembers: "Quedada informal para miembros del círculo",
    episodeTheoriesLoreRecommendations: "Episodio theories, lore & recomendaciones",
    yourCircleMembershipRequestHasBeen: "Tu Círculo membership solicitud tiene sido aceptó.",
    circleRoomMessage: "círculo habitación enviar mensaje",
    messageDeletedByModerator: "Enviar mensaje eliminó por moderador",
    messageRemovedByModerator: "Enviar mensaje eliminó por moderador",
    kurotubeModeration: "Tubo Negro Moderación",
    accountWarning: "Cuenta Advertencia",
    accountSuspended: "Cuenta suspendida",
    kurotubeAppealsTeam: "Tubo Negro apelaciones Equipo",
    appealRejected: "apelar Rechazó",
    timeCapsule: "hora Cápsula",
    timeCapsuleUnlocked: "Hora Cápsula Desbloqueó",
    videoWasRemovedOrHiddenBy: "Vídeo fue eliminó o oculto por moderación antes Cápsula desbloqueó.",
    videoCommentsWereDisabledByThe: "Vídeo comentarios fueron desactivado por el creador cuando el Desbloquear hora llegó.",
    timelineReactions: "Línea de tiempo reacciones",
    directMessage_2: "directo Enviar mensaje",
    videoReaction: "vídeo reacción",
    videoComment: "vídeo comentario",
    commentReaction: "comentario reacción",
    videosSavedToWatchLater: "Vídeos se guardó a ver más tarde.",
    signInToJoinWatchRoom: "Iniciar sesión a unirse Ver Habitación Voz Chat.",
    yourAccountIsRestrictedFromAccessing: "Tu cuenta tiene restringido el acceso al chat de voz.",
    thisPrivateCircleWatchPartyRoom: "Este privado Círculo Ver Fiesta habitación puede solo ser accessed por Círculo miembros.",
    approvedByOwner: "Aprobó por propietario.",
    xmlDocumentsWithExternalDoctypeEntity: "XML documentos con external DOCTYPE/ENTITY son rechazó para seguridad (XXE guardia).",
    unsafeXmlurl: "xmlUrl no segura.",
    unsafeHtmlurl: "No seguro htmlUrl.",
    unrecognizedFileFormatUseAValid: "Formato de archivo no reconocido. Usa un archivo JSON o OPML válido.",
  },
};
