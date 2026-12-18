/* ============================================================
   CONFIGURACIÓN — lo único que necesitas tocar para lanzar.
   ============================================================ */
window.TB = window.TB || {};
TB.CONFIG = {
  // Nombre de la guía: cambiarlo aquí lo cambia en toda la app (cabecera, título, textos, tuits).
  appName: 'TabiBite',
  showBeta: true,
  // Prueba con probadores: botón «Opinar sobre la beta» y un aviso la primera vez. Quítalo (false) al lanzar.
  opiniones: true,
  // Idioma si el navegador no es ni español ni inglés. El usuario puede cambiarlo con el botón ES/EN.
  defaultLang: 'es',
  owner: '@pbrionesmqz',
  ownerUrl: 'https://x.com/pbrionesmqz',
  // Foto para "Sobre la guía" (opcional): p. ej. 'fotos/yo.jpg' subida junto a la web.
  ownerAvatar: '',
  // Dirección pública de la web cuando la publiques (p. ej. https://trustbite.es). Se usa al compartir.
  publicUrl: '',

  // 1) DATOS
  //    apiUrl: dónde está el portero. En el servidor propio, '/' = en esta misma web (tabibite.com/v1/…).
  //    Con portero, la hoja sigue privada y la web recibe la lista por partes: nadie puede descargarla entera.
  //    Las listas ocultas se configuran entonces en la hoja (Apps Script, línea OCULTAS).
  apiUrl: '/',
  //    Sin portero (vista previa y pruebas): se lee el archivo de abajo entero. ¡Cualquiera podría descargarlo!
  // Listas que no se muestran todavía. Siguen en tu hoja; para sacarlas, quítalas de aquí.
  // Ojo: ocultas no es lo mismo que privadas: la hoja publicada se puede descargar entera.
  // Sitios con estado «Pendiente» (de tu lista Quiero ir): true = salen con la etiqueta «Pendiente», después de los confirmados;
  // false = no salen. Con el portero activo se decide en la hoja (PENDIENTES en el Apps Script).
  pendientes: true,
  // Rangos de precio en euros (decididos el 14/12/2026: € hasta 30 €, €€ 30–50 €, €€€ 50–100 €, €€€€ más de 100 €; por persona, sin bebida,
  // uno o dos entrantes, un principal y postre). Se encienden (true) cuando los precios de la hoja estén revisados con esa regla.
  rangosPrecio: true,
  // Edición de cada guía de la que salen las distinciones (columnas estrellas_michelin, bib_gourmand y soles_repsol de la hoja).
  // Cambiarla cuando se actualicen los datos: Michelin presenta a finales de noviembre o en diciembre; Repsol, a principios de año.
  guias: { michelin: 2027, repsol: 2026 },
  hiddenCollections: ['portugal', 'italia', 'carretera'],

  sheetCsvUrl: '',
  localCsvUrl: 'data/restaurantes.csv',
  // Muestra el aviso "datos de ejemplo". Ya cargada tu lista real: false.
  demoData: false,
  // Solo para la vista previa: avisa de que el mapa de calles no carga allí.
  previewNote: false,

  // 2) MAPA. Propio, servido desde este mismo servidor (archivo mapa/zona.pmtiles): no depende de nadie.
  //    Si el archivo no está, la app usa su mapa de provincias.
  mapStyleUrl: 'mapa/estilo.json',
  mapTilesUrl: 'mapa/zona.pmtiles',
  basemapLiteUrl: 'data/basemap.json',

  // 3) MONETIZACIÓN Y CONTACTO
  // "Invítame a una caña": enlace de Ko-fi, Buy Me a Coffee, PayPal.me… (vacío = se oculta el botón)
  tipUrl: '',  // tu página de Ko-fi; vacío = botón apagado (hasta hablar con el gestor)
  tipLabel: 'Invítame a una caña',

  // Avisos (ha cerrado, sigue abierto, dato mal, sugerencia, sitio nuevo): la web tiene su propio formulario.
  // Con el portero activo te llegan por email (al de tu cuenta de Google) y quedan en la pestaña "Avisos" de tu hoja.
  // avisoEmail: solo si el portero NO está activo o falla: se abre el correo de la persona con el aviso escrito para ti.
  avisoEmail: '',
  // Si algún día prefieres un formulario externo (Tally, Google Forms…), pon aquí su enlace. Comodines: {nombre}, {provincia}, {id}
  reportUrl: '',
  suggestUrl: '',

  // LANZAMIENTO: APLAZADO, SIN FECHA (decisión de Pablo, 14/12). Vacío = la web sigue en beta y no cambia sola.
  //   Cuando haya fecha se pone aquí (p. ej. '2027-01-20T13:00:00+01:00') y la MISMA en servidor/portero.mjs.
  //   A esa hora la web pasa sola a la versión pública, sin publicar nada:
  //   sin pendientes (en cada provincia solo «+599 sitios más con TabiBite Plus»), sin «beta» ni el botón de opinar,
  //   y el botón de TabiBite Plus en «Sobre la guía». El servidor cambia a la vez.
  //   Para verla antes: tabibite.com/#vista-25 (y #vista-beta para volver), o «Sobre la guía» → «Ver la web del lanzamiento».
  lanzamiento: '',
  // Listas que el día del lanzamiento salen como «Muy pronto». Vacío (decisión del 18/12): Portugal e Italia se ven siempre.
  pronto: [],

  // 4) «AVÍSAME DE NOVEDADES» (tabibite.com/#novedades; #plus sigue valiendo). Antes era la lista de espera del Plus. Los emails se guardan en tu servidor y se copian a la
  //    pestaña privada «Privada · Lista de espera» de tu hoja. Los ves en tu panel de métricas.
  //    esperaVisible: el botón «TabiBite Plus» en «Sobre la guía» durante la beta (desde el lanzamiento sale siempre).
  esperaVisible: false,
  //    Quién guarda los emails (lo pide la ley de protección de datos). Sale debajo del formulario.
  privacidad: { responsable: 'Pablo Briones', contacto: 'hola@tabibite.com', contactoUrl: 'mailto:hola@tabibite.com' },

  // Días que un sitio se marca como "Nuevo"
  newDays: 45
};
