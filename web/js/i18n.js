/* Textos de la app en castellano e inglés. Para cambiar una frase, cámbiala aquí. */
(function (root) {
  'use strict';
  var TB = root.TB = root.TB || {};

  var STR = {
    es: {
      title: '{app} · Dónde comer cuando viajas',
      'lang.group': 'Idioma',
      install: 'Instalar', tip: 'Invítame a una caña', tipDetail: '¿Te ha servido? Invítame a una caña',
      'search.ph': 'Restaurante, ciudad o provincia', 'search.phIn': 'Buscar en {x}…', 'legal.link': 'Aviso legal y privacidad', 'map.acercar': '{n} sitios. Acercar', 'map.tu': 'Tu ubicación',
      'salto.titulo': 'No hay nada con «{q}» en {x}', 'salto.sub': 'Esto es lo que hay en toda la guía:', 'salto.volver': 'Volver a {x}', 'salto.zona': 'esta zona',
      'cobertura.pocos': 'De {x} aún tengo pocos sitios.', 'cobertura.cero': 'De {x} aún no tengo ningún sitio.', 'cobertura.boton': '¿Falta alguno? Sugiérelo',
      'cobertura.vacioT': 'Aún no hay sitios en {x}', 'cobertura.vacioD': 'Si conoces alguno que merezca la pena, cuéntamelo.', 'empty.todaGuia': 'Buscar en toda la guía', 'search.aria': 'Buscar', clear: 'Borrar búsqueda', near: 'Cerca de mí',
      demo: 'Datos de ejemplo. Conecta tu Google Sheet en js/config.js.', demoPreview: ' En esta vista previa no carga el mapa de calles; en tu web publicada, sí.',
      'sort.rel': 'Recomendados', 'sort.near': 'Más cerca', 'sort.new': 'Novedades', 'sort.az': 'A–Z', sortLabel: 'Ordenar',
      suggest: 'Sugerir un sitio', mapFail: 'No se pudo cargar el mapa. La lista sigue funcionando.', canarias: 'Canarias',
      'welcome.title': 'Explora {n} sitios fiables', 'welcome.more': 'más de {n}', 'welcome.sub': 'Recomendados por gente con buen paladar que ha comido allí. Ningún restaurante paga por aparecer.', 'trust.line': 'Recomendados por gente que ha comido allí. Ningún restaurante paga por aparecer.', 'trust.how': 'Cómo entra un sitio',
      'welcome.locate': 'Usar mi ubicación actual', 'welcome.or': 'O busca por provincia:', all: 'Todas',
      'tab.map': 'Mapa', 'tab.list': 'Lista', 'tab.favs': 'Guardados',
      favAdd: 'Guardar', favRemove: 'Quitar de guardados', close: 'Cerrar',
      openMaps: 'Abrir en Google Maps', openMapsShort: 'Abrir Maps', mapsBtn: 'Google Maps', verMas: 'Ver más', 'resena.tit': 'Reseña de {owner}', 'resena.leer': 'Leer en X', 'ficha.reducir': 'Reducir la ficha', 'ficha.ampliar': 'Ver la ficha completa', 'ficha.cerca': 'Más sitios en {lugar} y alrededores', web: 'Web', noWeb: 'Sin web', share: 'Compartir', 'share.copy': 'Copiar enlace', 'share.more': 'Más opciones', 'share.ambitoBtn': 'Compartir esta lista', 'share.ambito': 'Dónde comer en {x}, según gente con buen paladar', 'share.carretera': 'Paradas de carretera para comer bien, según gente con buen paladar', seeOnMap: 'Ver en mapa',
      report: '¿Ha cerrado o hay algún dato mal? Avísame',
      whyGo: 'Por qué ir', whatToOrder: 'Qué pedir', favDish: 'Lo que más me gustó', houseDish: 'Un plato que pedir', tastingMenu: 'Menú degustación', recBy: 'Recomendado por {who}', tried: 'Probado por {owner}', 'prov.comunidad': 'Recomendado por la comunidad de {owner}', 'prov.que': '¿Qué significa?',
      'prov.explica': 'Cada sitio de la guía lo ha recomendado alguien con buen paladar que ha estado. Los que he probado yo llevan mi reseña.',
      'prov.pp.michelin': 'En mi lista para probar · lo avala la Guía Michelin', 'prov.pp.repsol': 'En mi lista para probar · lo avala la Guía Repsol', 'prov.pp.ambas': 'En mi lista para probar · lo avalan las guías Michelin y Repsol', checked: 'Comprobado en {date}',
      'book.recomendada': 'Reserva recomendada', 'book.imprescindible': 'Imprescindible reservar', 'book.no': 'No aceptan reservas',
      isNew: 'Nuevo', noPin: 'Ubicación pendiente', noDrinks: 'sin bebida', away: 'a {d}', priceTitle: 'Precio medio por persona, sin bebida',
      'price.r1': 'Hasta 30 €', 'price.r2': '30–50 €', 'price.r3': '50–100 €', 'price.r4': 'Más de 100 €',
      priceDef: 'Por persona, sin bebida: uno o dos entrantes, un principal y postre. Si solo hay menú, lo que cuesta el menú.',
      provTitle: 'Elige provincia', listsTitle: 'Listas especiales', listsSub: 'Fuera de España y paradas de carretera', provFilter: 'Filtrar provincias', places: '{n} sitios', place: '{n} sitio', noMatches: 'Sin coincidencias',
      'chip.all': 'Todos', 'chip.prov': 'Provincia', 'chip.spain': 'España', 'chip.lists': 'Listas especiales', 'chip.road': 'Carretera', 'chip.favs': 'Guardados', 'chip.new': 'Novedades',
      'chip.bbox': 'Zona del mapa', 'chip.tried': 'Probados', 'chip.triedTitle': 'Sitios que ha probado {owner}', 'chip.islaTitle': 'Solo los de esta isla ({n})', isla: 'Isla', 'resena.mas': 'Leer entera', 'chip.imp': 'Imprescindibles', 'chip.impTitle': 'Los que {owner} le mandaría a un amigo', imp: 'Imprescindible',
      inScope: ' en {x}', 'empty.favsT': 'Aún no has guardado ningún sitio', 'empty.favsD': 'Toca el marcador en cualquier sitio y lo tendrás aquí, también sin conexión. Se guardan en este dispositivo.',
      'empty.T': 'No hay sitios con esos filtros', 'empty.D': 'Prueba a quitar algún filtro o busca en otra provincia.', 'empty.btn': 'Quitar filtros',
      'load.T': 'No se pudo cargar la lista', 'load.D': 'Comprueba tu conexión y vuelve a intentarlo.',
      'toast.saved': 'Guardado', 'toast.removed': 'Quitado de guardados', 'toast.copied': 'Enlace copiado',
      'toast.locating': 'Buscando tu ubicación…', 'toast.noLoc': 'No he podido ubicarte. Prueba otra vez en un momento.',
      'toast.geoDenied': 'La ubicación está bloqueada para esta web. Actívala en los ajustes del navegador.',
      'list.featured': 'Una selección de toda España que cambia cada día. Elige una provincia o usa tu ubicación para ver la lista completa.',
      'list.more': 'Se muestran los {n} primeros de {total}. Elige una provincia o usa tu ubicación para verlos todos.',
      'list.near': 'Se muestran los {n} más cercanos. Para ver más, elige una provincia o pulsa «Buscar en esta zona» en el mapa.',
      'cerca.titulo': 'Cerca de {lugar}', 'cerca.sub': 'Los {n} más cercanos, con la distancia desde {lugar}.',
      'cerca.subTodo': 'Todo lo que hay a menos de {km} km, con la distancia desde {lugar}.', 'cerca.nada': 'Nada en {lugar} todavía',
      'cerca.nadaSub': 'Pero hay {total} a menos de {km} km. Estos son los más cercanos:', 'cerca.nadaPocos': 'Pero hay {total} a menos de {km} km:',
      'cerca.nadaUno': 'Pero hay uno a menos de {km} km:', 'cerca.sugerir': '¿Conoces alguno en {lugar}? Sugiérelo',
      'lista.ver': 'Ver la lista «{x}»', 'about.pines': 'En el mapa, los pines azules son de la lista de España y los negros con dorado, de las listas especiales (con un coche, las paradas de carretera). Los que llevan el sello de TabiBite son imprescindibles: los que {owner} le mandaría a un amigo.',
      'cerca.count': '{n} cerca', 'cerca.countSolo': 'cerca de {lugar}', 'cerca.desde': 'A {d} de {lugar}',
      nearCount: 'más cerca de ti', loading: 'Cargando…', bubble: '{n} sitios en {p}. Ver la provincia', 'bubble.grupo': '{n} sitios en {k} provincias. Toca para acercar',
      'toast.limit': 'Has consultado muchas zonas seguidas. Espera un rato y vuelve a probar.',
      'toast.zoomIn': 'Acerca un poco más el mapa para buscar en esta zona.',
      'toast.loadErr': 'No se ha podido cargar. Revisa la conexión.', 'toast.notFound': 'Este sitio ya no está en la guía.',
      'near.title': 'Cerca de ti', 'near.all': 'Ver todos por cercanía', 'near.cta': 'Ver primero lo más cerca de ti',
      'toast.noGeo': 'Tu navegador no permite ubicarte', 'toast.nearest': 'El más cercano está a {d}', 'toast.located': 'Ubicado',
      'pill.area': 'Buscar en esta zona', 'pill.list': 'Ver {n} en lista', searchFor: 'Buscar «{q}»',
      updatedToday: 'Lista actualizada hoy', offline: 'Sin conexión: mostrando la última lista guardada',
      opinar: 'Opinar sobre la beta', 'opinar.corto': 'Opinar', 'opinion.titulo': '¿Qué te parece TabiBite?', 'opinion.que': 'En una palabra',
      'opinion.encanta': 'Me encanta', 'opinion.gusta': 'Me gusta', 'opinion.regular': 'Regular', 'opinion.noconvence': 'No me convence',
      'opinion.mensaje': '¿Qué mejorarías? ¿Qué has echado en falta?', 'opinion.ph': 'Lo que se te ocurra: algo que no entiendes, que falla o que echas de menos…',
      'opinion.falta': 'Elige qué te parece o escríbeme algo.', 'opinion.card': 'Estás probando la beta de TabiBite. Cuando quieras, cuéntame qué mejorarías.',
      pend: 'Pendiente', pendFicha: 'Pendiente: está en mi lista «Quiero ir».', suggestShort: 'Sugerir', 'empty.sugerir': '¿No está? Sugiérelo', 'empty.qT': 'No encuentro «{q}»', 'empty.qD': 'Puede que aún no esté en la lista. Si lo conoces y merece la pena, sugiérelo.', 'aviso.otroSitio': '¿Quieres recomendar otro sitio?', 'aviso.irNuevo': 'Sugerir un sitio nuevo',
      'aviso.tituloFicha': 'Avisar de un cambio', 'aviso.tituloNuevo': 'Sugerir un sitio', 'aviso.que': '¿Qué pasa?',
      'aviso.cerrado': 'Ha cerrado', 'aviso.abierto': 'Sigue abierto', 'aviso.dato': 'Hay un dato mal', 'aviso.sugerencia': 'Sugerencia',
      'aviso.nombre': 'Nombre del sitio', 'aviso.localidad': 'Pueblo o ciudad', 'aviso.enlace': 'Enlace de Google Maps o web (opcional)',
      'aviso.mensaje': 'Cuéntame', 'aviso.mensajeOpc': 'Cuéntame más (opcional)', 'aviso.mensajeNuevo': '¿Por qué merece la pena? ¿Qué pedir?',
      'aviso.phFicha': 'Lo que sepas: desde cuándo, qué ha cambiado…', 'aviso.phNuevo': 'Qué pedir, cuándo ir, a quién se lo recomendarías…',
      'aviso.contacto': 'Tu email o @ (opcional)', 'aviso.privacidad': 'Solo lo usaré para responderte.',
      'aviso.enviar': 'Enviar', 'aviso.enviando': 'Enviando…', 'aviso.gracias': '¡Gracias! Me llega directamente y lo reviso.',
      'aviso.faltaTipo': 'Elige qué pasa.', 'aviso.faltaMensaje': 'Cuéntame un poco más.', 'aviso.faltaNuevo': 'Pon el nombre del sitio y el pueblo o ciudad.',
      'aviso.limite': 'Has mandado muchos avisos seguidos. Prueba dentro de un rato.', 'aviso.fallo': 'No se ha podido enviar. Inténtalo de nuevo en un momento.',
      'aviso.porEmail': 'Mándamelo por email', 'aviso.correoAbierto': 'Se ha abierto tu correo con el aviso escrito: solo tienes que enviarlo.',
      'aviso.sinPortero': 'En esta versión de prueba el formulario todavía no envía. Funcionará en la web definitiva.',
      shareText: '{name} ({where}), en la lista de {owner}',
      'about.title': 'Sobre la guía', home: 'Inicio: todo el mapa', 'home.aria': 'TabiBite · Inicio: todo el mapa', 'about.isT': 'Qué es (y qué no)', 'about.is': 'No es una guía de críticos ni un ranking. Es la libreta de mucha gente con buen paladar: cada sitio está porque alguien de confianza comió allí y salió contento.', 'about.helpD': 'Dímelo desde la ficha del sitio o con «Sugerir».',
      'about.what': 'Llevo años apuntando dónde se come bien. Empezó con los sitios que me recomendabais por X y acabó siendo una lista de miles en Google Maps. Cuando los enlaces de Google empezaron a fallar, decidí darle casa propia. Esto es TabiBite.',
      'about.whyT': '¿Por qué TabiBite?',
      'about.why': 'Junta mis dos pasiones, viajar y comer: tabi es «viaje» en japonés y bite, «mordisco» en inglés. Cuando viajo, organizo el viaje alrededor de dónde voy a comer. Esta guía está para ayudarte a hacer lo mismo.',
      'about.howT': 'Cómo entra un sitio',
      'about.how1': 'Me lo recomienda alguien que ha comido allí.', 'about.how2': 'Lo reviso antes de añadirlo.',
      'about.how3': 'Si cierra o baja el nivel, sale.', 'about.how4': 'Ningún restaurante paga por aparecer.',
      'about.priceT': 'Qué significan los €', 'about.price': 'Precio por persona, sin bebida: uno o dos entrantes, un principal y postre. Si solo hay menú, lo que cuesta el menú.',
      'prem.est1': '{n} estrella Michelin', 'prem.estN': '{n} estrellas Michelin', 'prem.bib': 'Bib Gourmand de la Guía Michelin',
      'prem.sol1': '{n} Sol Repsol', 'prem.solN': '{n} Soles Repsol', 'prem.guia': 'guía {y}',
      'chip.filtros': 'Filtros', 'chip.cocina': 'Cocina', 'chip.precio': 'Precio', 'chip.quitar': 'Quitar filtro: {x}', 'chip.limpiar': 'Quitar filtros', 'filtros.titulo': 'Filtros', 'filtros.aria': 'Filtros: {n} puestos',
      'filtros.cocina': 'Tipo de cocina', 'filtros.precio': 'Precio por persona, sin bebida', 'filtros.guias': 'Guías', 'filtros.solo': 'Mostrar solo',
      'filtros.borrar': 'Quitar filtros', 'filtros.ver': 'Ver {x}', 'filtros.todas': 'Ver todas ({n})',
      'guias.sub': 'Estrellas y Bib Gourmand de la Guía Michelin {m}; Soles de la Guía Repsol {r}.',
      'guias.michelin': 'Estrella Michelin', 'guias.bib': 'Bib Gourmand', 'guias.soles': 'Sol Repsol',
      
      'about.premios': 'Las estrellas y los Bib Gourmand son de la Guía Michelin {m}, y los Soles, de la Guía Repsol {r}. Son un dato más: TabiBite no tiene relación con ninguna de las dos.',
      'about.price1': '€ · hasta 30 €', 'about.price2': '€€ · de 30 a 50 €', 'about.price3': '€€€ · de 50 a 100 €', 'about.price4': '€€€€ · más de 100 €',
      perPerson: 'por persona',
      'about.whoT': 'Quién está detrás', 'about.who': 'Fotos de platos, recetas y reseñas de restaurantes en X.',
      'about.helpT': '¿Falta algo o algo ha cambiado?', 'about.thanks': 'Gracias a las {n} personas que ya han recomendado sitios.',
      'about.stats': '{n} sitios en {p} provincias{extra}.', 'about.andPT': ', Portugal', 'about.andIT': ' e Italia',
      'about.beta': 'Es una versión nueva: si algo falla, avísame desde la ficha del restaurante.',
      'about.small': 'Mapa: © OpenStreetMap y Protomaps. Límites provinciales: IGN. Direcciones: CartoCiudad, © IGN. Pueblos y ciudades: GeoNames. Sin cookies: tus guardados se quedan solo en este dispositivo.',
      // Guía de instalación (#instalar). {web}, {more}, {share}… se cambian por el botón dibujado
      'inst.title': 'Instala TabiBite en tu móvil', 'inst.sub': 'Se abre como una app, sin pasar por ninguna tienda, y se actualiza sola.',
      'inst.ya': 'Ya la tienes instalada. ¡A comer bien!', 'inst.pc': 'Ordenador', 'inst.ahora': 'Instalar ahora', 'inst.aMano': 'O hazlo a mano:',
      'inst.boton': 'Instalar en el móvil',
      'inst.k.share': 'Compartir', 'inst.k.add': 'Añadir a pantalla de inicio', 'inst.k.webapp': 'Abrir como app web', 'inst.k.anadir': 'Añadir',
      'inst.k.instalarApp': 'Instalar aplicación', 'inst.k.instalar': 'Instalar',
      'inst.ios1': 'Abre {web} en Safari.', 'inst.ios1n': 'Si la estás viendo dentro de X o de otra app, toca antes «Abrir en Safari».',
      'inst.ios2': 'Toca {more} junto a la dirección y después {share}.', 'inst.ios2n': 'Si ves el botón {shareIc} a la vista, tócalo directamente.',
      'inst.ios3': 'Baja un poco y toca {add}.',
      'inst.ios4': 'Deja activado {webapp} y toca {anadir}.', 'inst.fin': 'Tendrás TabiBite en tu pantalla de inicio, como cualquier app.',
      'inst.iosNota': '¿Usas Chrome en el iPhone? Toca {shareIc} junto a la dirección y elige «Añadir a pantalla de inicio».',
      'inst.and1': 'Abre {web} en Chrome.', 'inst.and1n': 'Si la estás viendo dentro de X o de otra app, toca {kebab} y «Abrir en Chrome».',
      'inst.and2': 'Toca {kebab} arriba a la derecha.',
      'inst.and3': 'Elige {instalarApp}.', 'inst.and3n': 'Según el móvil puede llamarse «Añadir a pantalla de inicio» o algo parecido con «Instalar».',
      'inst.and4': 'Confirma con {instalar}.',
      'inst.andNota': '¿Usas Samsung Internet? Toca {menu} abajo y elige «Añadir página a» → «Pantalla de inicio».',
      'inst.pc1': 'En Chrome o Edge, pulsa {instIc} a la derecha de la barra de direcciones y luego {instalar}.',
      'inst.pc1n': 'Si no lo ves, búscalo en el menú del navegador: «Instalar TabiBite» o «Instalar página como aplicación».',
      'inst.pc2': 'En Safari (Mac), menú Archivo → «Añadir al Dock».',
      'inst.pcNota': 'Donde más la usarás es en el móvil: entra en tabibite.com/#instalar desde allí.',
      // «Avísame de novedades» (#novedades y #plus). Antes, lista de espera de TabiBite Plus
      // Guardados: pasarlos a otro dispositivo o compartirlos (tabibite.com/#g-…)
      'guard.nota': 'Se guardan en este dispositivo.', 'guard.pasar': 'Pasar a otro dispositivo', 'guard.pegar': 'Añadir desde un enlace',
      'guard.ayuda': 'Para llevarlos a la app instalada o a otro móvil: «Pasar a otro dispositivo» → Copiar, y allí, en Guardados, «Añadir desde un enlace». También sirve para pasar tu lista a un amigo.',
      'guard.compartirTit': 'Mis sitios guardados en TabiBite', 'guard.compartirTxt': 'Mis {n} sitios guardados en TabiBite:',
      'guard.title': 'Añadir a tus guardados', 'guard.pegarAyuda': 'Pega el enlace que copiaste en tu otro dispositivo o que te han pasado.',
      'guard.pegaAqui': 'Enlace', 'guard.ver': 'Ver los sitios', 'guard.malEnlace': 'Ese enlace no es de una lista de TabiBite.',
      'guard.cargando': 'Buscando los sitios…', 'guard.n': '{n} en esta lista', 'guard.ninguno': 'No se ha encontrado ninguno de estos sitios.',
      'guard.mas': 'y {n} más', 'guard.anadir': 'Añadir {n} a mis guardados', 'guard.yaTodos': 'Ya los tenías todos guardados.',
      'guard.faltan': '{n} ya no están en TabiBite.', 'guard.hecho': 'Añadidos a tus guardados: {n}',
      'guard.instalar': 'Tienes {n} sitios guardados aquí y la app empieza vacía. Antes de instalarla, ve a Guardados → «Pasar a otro dispositivo» → Copiar; luego, en la app, Guardados → «Añadir desde un enlace».',
      'plus.title': 'Avísame de novedades', 'plus.boton': 'Avísame de novedades',
       'pronto': 'Muy pronto',
      'vista.25': 'Ver la web del lanzamiento', 'vista.beta': 'Volver a la beta',
      'plus.intro': 'Déjame tu email y te escribo cuando haya algo nuevo en TabiBite.',
      'plus.q1': 'Listas nuevas: Portugal, Italia, Londres, París, Nueva York…', 'plus.q2': 'Los sitios nuevos que vaya confirmando en cada provincia.',
      'plus.q3': 'Pocos emails y solo cuando haya algo que merezca la pena.',
      'plus.email': 'Tu email', 'plus.interes': '¿Qué te encajaría más? (opcional)', 'plus.anual': 'Un plan anual', 'plus.pase': 'Un pase para un viaje', 'plus.nose': 'Aún no lo sé',
      'plus.consiento': 'Quiero que me escribas cuando haya novedades en TabiBite. Puedo borrarme cuando quiera.',
      'plus.legal': 'Responsable: {resp}. Uso tu email solo para avisarte de las novedades de TabiBite, porque tú me lo pides. Se guarda en el servidor de TabiBite y en mi hoja privada de Google, y no se lo doy a nadie. Para verlo, corregirlo o borrarte, escríbeme a {contacto}.',
      'plus.enviar': 'Apuntarme', 'plus.enviando': 'Apuntando…', 'plus.ok': '¡Apuntado! Te escribiré cuando haya novedades. Mientras, a comer bien.',
      'plus.ya': 'Ya estás apuntado desde este dispositivo. Te escribiré cuando haya novedades.', 'plus.otro': 'Apuntar otro email',
      'plus.faltaEmail': 'Escribe un email válido.', 'plus.faltaOk': 'Marca la casilla para que pueda escribirte.',
      'plus.fallo': 'No se ha podido guardar. Prueba otra vez en un momento.', 'plus.limite': 'Demasiados intentos seguidos. Prueba dentro de un rato.',
      'coll.espana': 'España', 'coll.carretera': 'Paradas de carretera', 'coll.carretera.short': 'Carretera', 'coll.portugal': 'Portugal', 'coll.italia': 'Italia',
      collSites: '{n} sitios', youAreHere: 'Tu ubicación'
    },
    en: {
      title: '{app} · Where to eat when you travel',
      'lang.group': 'Language',
      install: 'Install', tip: 'Buy me a caña', tipDetail: 'Found it useful? Buy me a caña',
      'search.ph': 'Restaurant, city or province', 'search.phIn': 'Search in {x}…', 'legal.link': 'Legal notice & privacy', 'map.acercar': '{n} places. Zoom in', 'map.tu': 'Your location',
      'salto.titulo': 'Nothing for “{q}” in {x}', 'salto.sub': 'Here’s what there is across the guide:', 'salto.volver': 'Back to {x}', 'salto.zona': 'this area',
      'cobertura.pocos': 'I only have a few places in {x} so far.', 'cobertura.cero': 'No places in {x} yet.', 'cobertura.boton': 'Missing one? Suggest it',
      'cobertura.vacioT': 'No places in {x} yet', 'cobertura.vacioD': 'If you know one worth going to, tell me.', 'empty.todaGuia': 'Search the whole guide', 'search.aria': 'Search', clear: 'Clear search', near: 'Near me',
      demo: 'Sample data. Connect your Google Sheet in js/config.js.', demoPreview: ' Street maps don’t load in this preview; they will on your live site.',
      'sort.rel': 'Recommended', 'sort.near': 'Nearest', 'sort.new': 'Newest', 'sort.az': 'A–Z', sortLabel: 'Sort',
      suggest: 'Suggest a place', mapFail: 'The map couldn’t load. The list still works.', canarias: 'Canary Islands',
      'welcome.title': 'Explore {n} trusted places', 'welcome.more': 'over {n}', 'welcome.sub': 'Recommended by people with good taste who have eaten there. No restaurant pays to be listed.', 'trust.line': 'Recommended by people who have eaten there. No restaurant pays to be listed.', 'trust.how': 'How a place gets in',
      'welcome.locate': 'Use my current location', 'welcome.or': 'Or browse by province:', all: 'All',
      'tab.map': 'Map', 'tab.list': 'List', 'tab.favs': 'Saved',
      favAdd: 'Save', favRemove: 'Remove from saved', close: 'Close',
      openMaps: 'Open in Google Maps', openMapsShort: 'Open Maps', mapsBtn: 'Google Maps', verMas: 'More', 'resena.tit': '{owner}’s review (in Spanish)', 'resena.leer': 'Read on X', 'ficha.reducir': 'Shrink the card', 'ficha.ampliar': 'See the full card', 'ficha.cerca': 'More places in and around {lugar}', web: 'Website', noWeb: 'No website', share: 'Share', 'share.copy': 'Copy link', 'share.more': 'More options', 'share.ambitoBtn': 'Share this list', 'share.ambito': 'Where to eat in {x}, recommended by people with good taste', 'share.carretera': 'Road stops for a good meal, recommended by people with good taste', seeOnMap: 'See on map',
      report: 'Closed, or something wrong? Let me know',
      whyGo: 'Why go', whatToOrder: 'What to order', favDish: 'What I liked most', houseDish: 'A dish to try', tastingMenu: 'Tasting menu', recBy: 'Recommended by {who}', tried: 'Tried by {owner}', 'prov.comunidad': 'Recommended by {owner}’s community', 'prov.que': 'What does this mean?',
      'prov.explica': 'Every place in the guide was recommended by someone with good taste who has been there. The ones I’ve tried carry my review.',
      'prov.pp.michelin': 'On my to-try list · backed by the Michelin Guide', 'prov.pp.repsol': 'On my to-try list · backed by the Repsol Guide', 'prov.pp.ambas': 'On my to-try list · backed by the Michelin and Repsol guides', checked: 'Last checked {date}',
      'book.recomendada': 'Booking advised', 'book.imprescindible': 'Booking essential', 'book.no': 'No bookings',
      isNew: 'New', noPin: 'Location pending', noDrinks: 'without drinks', away: '{d} away', priceTitle: 'Average price per person, without drinks',
      'price.r1': 'Up to €30', 'price.r2': '€30–50', 'price.r3': '€50–100', 'price.r4': 'Over €100',
      priceDef: 'Per person, without drinks: one or two starters, a main and dessert. If there is only a set menu, its price.',
      provTitle: 'Choose a province', listsTitle: 'Special lists', listsSub: 'Outside Spain and road stops', provFilter: 'Filter provinces', places: '{n} places', place: '{n} place', noMatches: 'No matches',
      'chip.all': 'All', 'chip.prov': 'Province', 'chip.spain': 'Spain', 'chip.lists': 'Special lists', 'chip.road': 'Road stops', 'chip.favs': 'Saved', 'chip.new': 'New',
      'chip.bbox': 'Map area', 'chip.tried': 'Tried', 'chip.triedTitle': 'Places {owner} has tried', 'chip.islaTitle': 'Only this island ({n})', isla: 'Island', 'resena.mas': 'Read all', 'chip.imp': 'Must-visit', 'chip.impTitle': 'The ones {owner} would send a friend to', imp: 'Must-visit',
      inScope: ' in {x}', 'empty.favsT': 'Nothing saved yet', 'empty.favsD': 'Tap the bookmark on any place and it will show up here, even offline. They’re saved on this device.',
      'empty.T': 'No places match these filters', 'empty.D': 'Try removing a filter or searching another province.', 'empty.btn': 'Clear filters',
      'load.T': 'The list couldn’t load', 'load.D': 'Check your connection and try again.',
      'toast.saved': 'Saved', 'toast.removed': 'Removed from saved', 'toast.copied': 'Link copied',
      'toast.locating': 'Finding your location…', 'toast.noLoc': 'Couldn’t get your location. Try again in a moment.',
      'toast.geoDenied': 'Location is blocked for this site. Turn it on in your browser settings.',
      'list.featured': 'A daily selection from all over Spain. Pick a province or use your location to see the full list.',
      'list.more': 'Showing the first {n} of {total}. Pick a province or use your location to see them all.',
      'list.near': 'Showing the {n} nearest. To see more, pick a province or tap “Search this area” on the map.',
      'cerca.titulo': 'Near {lugar}', 'cerca.sub': 'The {n} nearest, with the distance from {lugar}.',
      'cerca.subTodo': 'Everything within {km} km, with the distance from {lugar}.', 'cerca.nada': 'Nothing in {lugar} yet',
      'cerca.nadaSub': 'But there are {total} within {km} km. These are the nearest:', 'cerca.nadaPocos': 'But there are {total} within {km} km:',
      'cerca.nadaUno': 'But there’s one within {km} km:', 'cerca.sugerir': 'Know a good one in {lugar}? Suggest it',
      'lista.ver': 'See the “{x}” list', 'about.pines': 'On the map, blue pins are from the Spain list and black-and-gold ones from the special lists (with a car, the road stops). Pins with the TabiBite stamp are must-visits: the ones {owner} would send a friend to.',
      'cerca.count': '{n} nearby', 'cerca.countSolo': 'near {lugar}', 'cerca.desde': '{d} from {lugar}',
      nearCount: 'nearest to you', loading: 'Loading…', bubble: '{n} places in {p}. Open province', 'bubble.grupo': '{n} places in {k} provinces. Tap to zoom in',
      'toast.limit': 'You’ve looked at a lot of areas in a row. Please wait a while and try again.',
      'toast.zoomIn': 'Zoom in a little more to search this area.',
      'toast.loadErr': 'Couldn’t load. Check your connection.', 'toast.notFound': 'This place is no longer in the guide.',
      'near.title': 'Near you', 'near.all': 'See all by distance', 'near.cta': 'Show what’s nearest first',
      'toast.noGeo': 'Your browser can’t share your location', 'toast.nearest': 'The nearest is {d} away', 'toast.located': 'Located',
      'pill.area': 'Search this area', 'pill.list': 'See {n} in list', searchFor: 'Search “{q}”',
      updatedToday: 'List updated today', offline: 'Offline: showing the last saved list',
      opinar: 'Give feedback on the beta', 'opinar.corto': 'Feedback', 'opinion.titulo': 'What do you think of TabiBite?', 'opinion.que': 'In a word',
      'opinion.encanta': 'Love it', 'opinion.gusta': 'Like it', 'opinion.regular': 'It’s OK', 'opinion.noconvence': 'Not for me',
      'opinion.mensaje': 'What would you improve? What did you miss?', 'opinion.ph': 'Anything: something unclear, broken or missing…',
      'opinion.falta': 'Pick an option or write me something.', 'opinion.card': 'You’re testing the TabiBite beta. Whenever you like, tell me what you’d improve.',
      pend: 'To try', pendFicha: 'On my to-try list.', suggestShort: 'Suggest', 'empty.sugerir': 'Not here? Suggest it', 'empty.qT': 'Can’t find “{q}”', 'empty.qD': 'It may not be on the list yet. If you know it and it’s worth it, suggest it.', 'aviso.otroSitio': 'Want to recommend another place?', 'aviso.irNuevo': 'Suggest a new place',
      'aviso.tituloFicha': 'Report a change', 'aviso.tituloNuevo': 'Suggest a place', 'aviso.que': 'What’s happened?',
      'aviso.cerrado': 'It’s closed', 'aviso.abierto': 'It’s still open', 'aviso.dato': 'Something’s wrong', 'aviso.sugerencia': 'Suggestion',
      'aviso.nombre': 'Name of the place', 'aviso.localidad': 'Town or city', 'aviso.enlace': 'Google Maps or website link (optional)',
      'aviso.mensaje': 'Tell me', 'aviso.mensajeOpc': 'Tell me more (optional)', 'aviso.mensajeNuevo': 'Why is it worth it? What should people order?',
      'aviso.phFicha': 'Whatever you know: since when, what changed…', 'aviso.phNuevo': 'What to order, when to go, who would love it…',
      'aviso.contacto': 'Your email or @ (optional)', 'aviso.privacidad': 'I’ll only use it to reply to you.',
      'aviso.enviar': 'Send', 'aviso.enviando': 'Sending…', 'aviso.gracias': 'Thanks! It comes straight to me and I’ll check it.',
      'aviso.faltaTipo': 'Pick what’s happened.', 'aviso.faltaMensaje': 'Tell me a bit more.', 'aviso.faltaNuevo': 'Add the name of the place and the town or city.',
      'aviso.limite': 'You’ve sent a lot of messages in a row. Try again in a while.', 'aviso.fallo': 'Couldn’t send it. Please try again in a moment.',
      'aviso.porEmail': 'Email it to me', 'aviso.correoAbierto': 'Your email app opened with the message ready: just send it.',
      'aviso.sinPortero': 'In this test version the form doesn’t send yet. It will work on the final site.',
      shareText: '{name} ({where}), on {owner}’s list',
      'about.title': 'About the guide', home: 'Home: the whole map', 'home.aria': 'TabiBite · Home: the whole map', 'about.isT': 'What it is (and isn’t)', 'about.is': 'It isn’t a critics’ guide or a ranking. It’s the notebook of a lot of people with good taste: every place is here because someone I trust ate there and left happy.', 'about.helpD': 'Tell me from the place’s page or with “Suggest”.',
      'about.what': 'I’ve spent years noting down where to eat well. It started with places you recommended to me on X and grew into a Google Maps list of thousands. When Google’s links kept breaking, I gave it a home of its own. This is TabiBite.',
      'about.whyT': 'Why TabiBite?',
      'about.why': 'It brings together my two passions, travel and food: tabi is Japanese for journey, and a bite is, well, a bite. When I travel, I plan the trip around where I’m going to eat. This guide is here to help you do the same.',
      'about.howT': 'How a place gets in',
      'about.how1': 'Someone who has eaten there recommends it to me.', 'about.how2': 'I check it before adding it.',
      'about.how3': 'If it closes or goes downhill, it’s removed.', 'about.how4': 'No restaurant pays to be listed.',
      'about.priceT': 'What the € mean', 'about.price': 'Price per person, without drinks: one or two starters, a main and dessert. If there is only a set menu, its price.',
      'prem.est1': '{n} Michelin star', 'prem.estN': '{n} Michelin stars', 'prem.bib': 'Michelin Guide Bib Gourmand',
      'prem.sol1': '{n} Repsol Sun', 'prem.solN': '{n} Repsol Suns', 'prem.guia': '{y} guide',
      'chip.filtros': 'Filters', 'chip.cocina': 'Cuisine', 'chip.precio': 'Price', 'chip.quitar': 'Remove filter: {x}', 'chip.limpiar': 'Clear filters', 'filtros.titulo': 'Filters', 'filtros.aria': 'Filters: {n} on',
      'filtros.cocina': 'Type of cuisine', 'filtros.precio': 'Price per person, without drinks', 'filtros.guias': 'Guides', 'filtros.solo': 'Show only',
      'filtros.borrar': 'Clear filters', 'filtros.ver': 'Show {x}', 'filtros.todas': 'Show all ({n})',
      'guias.sub': 'Stars and Bib Gourmand from the {m} Michelin Guide; Suns from the {r} Repsol Guide.',
      'guias.michelin': 'Michelin star', 'guias.bib': 'Bib Gourmand', 'guias.soles': 'Repsol Sun',
      
      'about.premios': 'Stars and Bib Gourmands come from the {m} Michelin Guide, and Suns from the {r} Repsol Guide. They are just one more detail: TabiBite is not related to either.',
      'about.price1': '€ · up to €30', 'about.price2': '€€ · €30 to €50', 'about.price3': '€€€ · €50 to €100', 'about.price4': '€€€€ · over €100',
      perPerson: 'per person',
      'about.whoT': 'Who’s behind it', 'about.who': 'Food photos, recipes and restaurant reviews on X.',
      'about.helpT': 'Something missing or changed?', 'about.thanks': 'Thanks to the {n} people who have already recommended places.',
      'about.stats': '{n} places in {p} Spanish provinces{extra}.', 'about.andPT': ', Portugal', 'about.andIT': ' and Italy',
      'about.beta': 'This is a new version: if something breaks, let me know from any restaurant page.',
      'about.small': 'Map: © OpenStreetMap and Protomaps. Province borders: IGN. Addresses: CartoCiudad, © IGN. Towns and cities: GeoNames. No cookies: your saved places stay on this device.',
      'inst.title': 'Install TabiBite on your phone', 'inst.sub': 'It opens like an app, with no app store, and updates itself.',
      'inst.ya': 'You already have it installed. Enjoy your meal!', 'inst.pc': 'Computer', 'inst.ahora': 'Install now', 'inst.aMano': 'Or do it by hand:',
      'inst.boton': 'Install on your phone',
      'inst.k.share': 'Share', 'inst.k.add': 'Add to Home Screen', 'inst.k.webapp': 'Open as Web App', 'inst.k.anadir': 'Add',
      'inst.k.instalarApp': 'Install app', 'inst.k.instalar': 'Install',
      'inst.ios1': 'Open {web} in Safari.', 'inst.ios1n': 'If you’re seeing it inside X or another app, first tap “Open in Safari”.',
      'inst.ios2': 'Tap {more} next to the address, then {share}.', 'inst.ios2n': 'If you can see the {shareIc} button, just tap it.',
      'inst.ios3': 'Scroll down a little and tap {add}.',
      'inst.ios4': 'Leave {webapp} on and tap {anadir}.', 'inst.fin': 'TabiBite will be on your Home Screen, like any app.',
      'inst.iosNota': 'Using Chrome on iPhone? Tap {shareIc} next to the address and choose “Add to Home Screen”.',
      'inst.and1': 'Open {web} in Chrome.', 'inst.and1n': 'If you’re seeing it inside X or another app, tap {kebab} and “Open in Chrome”.',
      'inst.and2': 'Tap {kebab} at the top right.',
      'inst.and3': 'Choose {instalarApp}.', 'inst.and3n': 'Depending on your phone it may say “Add to Home screen” or something similar with “Install”.',
      'inst.and4': 'Confirm with {instalar}.',
      'inst.andNota': 'Using Samsung Internet? Tap {menu} at the bottom and choose “Add page to” → “Home screen”.',
      'inst.pc1': 'In Chrome or Edge, click {instIc} on the right of the address bar, then {instalar}.',
      'inst.pc1n': 'If you can’t see it, look in the browser menu for “Install TabiBite” or “Install page as app”.',
      'inst.pc2': 'In Safari (Mac): File menu → “Add to Dock”.',
      'inst.pcNota': 'You’ll use it most on your phone: open tabibite.com/#instalar there.',
      'guard.nota': 'They’re saved on this device.', 'guard.pasar': 'Move to another device', 'guard.pegar': 'Add from a link',
      'guard.ayuda': 'To take them to the installed app or another phone: “Move to another device” → Copy, then there, in Saved, “Add from a link”. You can also send your list to a friend.',
      'guard.compartirTit': 'My saved places on TabiBite', 'guard.compartirTxt': 'My {n} saved places on TabiBite:',
      'guard.title': 'Add to your saved places', 'guard.pegarAyuda': 'Paste the link you copied on your other device or that someone sent you.',
      'guard.pegaAqui': 'Link', 'guard.ver': 'See the places', 'guard.malEnlace': 'That link isn’t a TabiBite list.',
      'guard.cargando': 'Finding the places…', 'guard.n': '{n} in this list', 'guard.ninguno': 'None of these places were found.',
      'guard.mas': 'and {n} more', 'guard.anadir': 'Add {n} to my saved places', 'guard.yaTodos': 'You already had them all saved.',
      'guard.faltan': '{n} are no longer on TabiBite.', 'guard.hecho': 'Added to your saved places: {n}',
      'guard.instalar': 'You have {n} saved places here and the app starts empty. Before installing it, go to Saved → “Move to another device” → Copy; then, in the app, Saved → “Add from a link”.',
      'plus.title': 'Keep me posted', 'plus.boton': 'Keep me posted',
       'pronto': 'Coming soon',
      'vista.25': 'See the launch version', 'vista.beta': 'Back to the beta',
      'plus.intro': 'Leave your email and I’ll write when there’s something new on TabiBite.',
      'plus.q1': 'New lists: Portugal, Italy, London, Paris, New York…', 'plus.q2': 'New places as I confirm them in each province.',
      'plus.q3': 'Few emails, and only when there’s something worth it.',
      'plus.email': 'Your email', 'plus.interes': 'What would suit you best? (optional)', 'plus.anual': 'A yearly plan', 'plus.pase': 'A pass for one trip', 'plus.nose': 'Not sure yet',
      'plus.consiento': 'Email me when there’s news on TabiBite. I can unsubscribe at any time.',
      'plus.legal': 'Data controller: {resp}. I’ll only use your email to tell you what’s new on TabiBite, because you asked me to. It’s kept on TabiBite’s server and in my private Google Sheet, and I won’t give it to anyone. To see it, correct it or be removed, write to me at {contacto}.',
      'plus.enviar': 'Sign me up', 'plus.enviando': 'Signing you up…', 'plus.ok': 'You’re on the list! I’ll write when there’s news. Meanwhile, eat well.',
      'plus.ya': 'You’re already signed up from this device. I’ll write when there’s news.', 'plus.otro': 'Add another email',
      'plus.faltaEmail': 'Enter a valid email.', 'plus.faltaOk': 'Tick the box so I can write to you.',
      'plus.fallo': 'It couldn’t be saved. Try again in a moment.', 'plus.limite': 'Too many tries in a row. Try again later.',
      'coll.espana': 'Spain', 'coll.carretera': 'Road stops', 'coll.carretera.short': 'Road stops', 'coll.portugal': 'Portugal', 'coll.italia': 'Italy',
      collSites: '{n} places', youAreHere: 'Your location'
    }
  };

  // Categorías habituales traducidas. Las que no estén aquí se muestran tal cual.
  var CATS_EN = {
    'tapas': 'Tapas', 'tradicional': 'Traditional', 'vegetariana': 'Vegetarian', 'vegana': 'Vegan', 'vinos': 'Wine', 'vino': 'Wine', 'pintxos': 'Pintxos', 'pinchos': 'Pintxos',
    'arroces': 'Rice dishes', 'arroz': 'Rice dishes', 'paella': 'Paella', 'marisco': 'Seafood', 'pescado': 'Fish', 'vermut': 'Vermouth',
    'tortilla': 'Tortilla', 'cocina de mercado': 'Market cuisine', 'moderna': 'Modern', 'creativa': 'Creative', 'guisos': 'Stews',
    'asador': 'Grill house', 'brasa': 'Charcoal grill', 'carne': 'Meat', 'desayunos': 'Breakfast', 'croquetas': 'Croquettes',
    'fritura': 'Fried fish', 'chacinas': 'Cured meats', 'sidreria': 'Cider house', 'mercado': 'Market', 'bocadillos': 'Sandwiches',
    'dulces': 'Sweets', 'pasteleria': 'Pastry', 'heladeria': 'Ice cream', 'manchega': 'La Mancha cuisine', 'fabada': 'Fabada',
    'cochinillo': 'Roast suckling pig', 'tasca': 'Tavern', 'taberna': 'Tavern', 'bar': 'Bar', 'cafe': 'Café', 'cerveceria': 'Beer bar',
    'asiatico': 'Asian', 'asiaticos': 'Asian', 'japones': 'Japanese', 'italiano': 'Italian', 'mexicano': 'Mexican', 'burgers': 'Burgers',
    'hamburguesas': 'Burgers', 'pizza': 'Pizza', 'trattoria': 'Trattoria', 'menu del dia': 'Set lunch menu', 'vegetariano': 'Vegetarian',
    'sin gluten': 'Gluten-free', 'terraza': 'Terrace', 'casa de comidas': 'Home cooking',
    'alta cocina': 'Fine dining', 'cocina de autor': 'Chef’s cuisine', 'fusion': 'Fusion', 'pescado y marisco': 'Fish & seafood',
    'carnes y brasa': 'Grill & meat', 'mediterranea': 'Mediterranean', 'desayunos y cafes': 'Breakfast & cafés',
    'portuguesa': 'Portuguese', 'italiana': 'Italian', 'asiatica': 'Asian', 'latinoamericana': 'Latin American', 'francesa': 'French',
    'burgers y bocadillos': 'Burgers & sandwiches', 'chiringuito': 'Beach bar', 'tienda': 'Food shop', 'internacional': 'International',
    'cocteleria': 'Cocktails', 'fusion': 'Fusion',
    // Las 17 categorías de los filtros (14/12/2026)
    'cocina tradicional': 'Traditional', 'tapas y raciones': 'Tapas & sharing plates', 'asador y brasa': 'Grill & roasts', 'cocina creativa': 'Creative',
    'vinos y copas': 'Wine & drinks', 'desayunos y dulces': 'Breakfast & sweets', 'bocadillos y burgers': 'Sandwiches & burgers',
    'cocinas del mundo': 'World cuisines', 'tienda y para llevar': 'Food shops & takeaway'
  };

  // Buscadores y vistas previas: siempre en castellano. Google lee las páginas con un navegador en inglés y,
  // sin esto, indexaría la web traducida («Trusted restaurants», «Grill & meat»…) (20/12/2026)
  var BUSCADOR = /googlebot|google-inspectiontool|googleother|storebot-google|adsbot-google|mediapartners-google|bingbot|bingpreview|adidxbot|duckduckbot|yandex|baiduspider|applebot|petalbot|seznambot|qwantbot|slurp|ecosia|chrome-lighthouse|facebookexternalhit|twitterbot|linkedinbot|\bbot\b|crawler|spider/i;
  function detect() {
    var saved = null;
    if (BUSCADOR.test((navigator && navigator.userAgent) || '')) return 'es';
    try { saved = localStorage.getItem('tb_lang'); } catch (e) { /* sin almacenamiento */ }
    if (saved === 'es' || saved === 'en') return saved;
    // Español si el navegador lo tiene en cualquier puesto (un móvil en inglés con el español de segundo idioma);
    // inglés solo si no tiene ninguno de los idiomas de España
    var lista = (navigator.languages && navigator.languages.length ? Array.prototype.slice.call(navigator.languages) : [navigator.language || '']).filter(Boolean);
    var def = (TB.CONFIG && TB.CONFIG.defaultLang) || 'es';
    if (!lista.length) return def;
    return lista.some(function (l) { return /^(es|ca|gl|eu)\b/i.test(l); }) ? 'es' : 'en';
  }
  TB.lang = detect();

  TB.t = function (key, vars) {
    var s = (STR[TB.lang] && STR[TB.lang][key]) || STR.es[key] || key;
    var C = TB.CONFIG || {};
    var all = Object.assign({ app: C.appName || '', owner: C.owner || '' }, vars || {});
    return s.replace(/\{(\w+)\}/g, function (m, k) { return all[k] != null ? all[k] : m; });
  };
  TB.tCat = function (c) {
    if (TB.lang !== 'en') return c;
    return CATS_EN[TB.norm ? TB.norm(c) : c.toLowerCase()] || c;
  };
  TB.setLang = function (l) {
    TB.lang = l === 'en' ? 'en' : 'es';
    try { localStorage.setItem('tb_lang', TB.lang); } catch (e) { /* sin almacenamiento */ }
    TB.applyStatic();
  };
  // Título de la pestaña: el que trae la página (el servidor pone uno propio a cada provincia, lista y ficha /r/…,
  // y es el que ve Google). Solo la portada en inglés usa el traducido; una provincia o una ficha en inglés
  // conservan el suyo (nombre del sitio y lugar) (20/12/2026)
  var TITULO_PAGINA = (typeof document !== 'undefined' && document.title) || '';
  function tituloPestana() {
    var can = document.querySelector('link[rel="canonical"]'), propia = false;
    try { propia = !!can && new URL(can.href, location.href).pathname.replace(/\/+$/, '') !== ''; } catch (e) { propia = !!can; }
    if (TITULO_PAGINA && (TB.lang === 'es' || propia)) return TITULO_PAGINA;
    return TB.t('title');
  }
  // Pinta los textos fijos del HTML: data-i18n (texto), data-i18n-ph (placeholder), data-i18n-aria, data-i18n-title
  TB.applyStatic = function () {
    document.documentElement.lang = TB.lang;
    document.title = tituloPestana();
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = TB.t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = TB.t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', TB.t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) { el.title = TB.t(el.dataset.i18nTitle); });
  };
  TB.STRINGS = STR;
})(typeof window !== 'undefined' ? window : globalThis);
