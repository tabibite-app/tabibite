/* TabiBite — mapa (MapLibre GL). Mapa propio (PMTiles en este servidor) con respaldo de provincias.
   Los marcadores son HTML: no dependen de fuentes ni sprites del servidor de mapas. */
(function () {
  'use strict';
  var TB = window.TB;
  var SPAIN = [-9.6, 35.9, 4.4, 43.9];
  var CANARIAS = [-18.2, 27.6, -13.4, 29.5];
  var map = null, opts = {}, markers = {}, onScreen = {}, selectedId = null, userMarker = null, mode = 'none';
  var bubbleMk = {}, bubbleOn = {}, conBurbujas = false, pendingBubbles = null;

  function timeoutFetch(url, ms) {
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
    return fetch(url, ctl ? { signal: ctl.signal } : {}).then(function (r) {
      clearTimeout(t);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }, function (e) { clearTimeout(t); throw e; });
  }

  function liteStyle(base) {
    var style = {
      version: 8,
      sources: {},
      layers: [{ id: 'sea', type: 'background', paint: { 'background-color': '#dfe8ef' } }]
    };
    if (base) {
      style.sources.land = { type: 'geojson', data: base.land };
      style.sources.prov = { type: 'geojson', data: base.provinces };
      style.layers.push(
        { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#eef1f3' } },
        { id: 'land-line', type: 'line', source: 'land', paint: { 'line-color': '#cdd5dc', 'line-width': 0.8 } },
        { id: 'prov', type: 'fill', source: 'prov', paint: { 'fill-color': '#fbfbfa' } },
        { id: 'prov-line', type: 'line', source: 'prov', paint: { 'line-color': '#c9d2db', 'line-width': ['interpolate', ['linear'], ['zoom'], 4, 0.6, 9, 1.6] } }
      );
    }
    return style;
  }

  // Mapa propio: el archivo PMTiles tiene que existir y empezar por «PMTiles» (si no, mapa de provincias)
  var protocolo = false;
  function tilesOk(url) {
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    return fetch(url, { headers: { Range: 'bytes=0-6' }, signal: ctl ? ctl.signal : undefined }).then(function (r) {
      clearTimeout(t);
      if (r.status !== 206 && r.status !== 200) throw new Error('mapa ' + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      if (String.fromCharCode.apply(null, new Uint8Array(buf).slice(0, 7)) !== 'PMTiles') throw new Error('mapa no válido');
    });
  }
  function loadStyle() {
    var C = TB.CONFIG;
    var origen = location.origin;
    var listo = C.mapTilesUrl
      ? tilesOk(C.mapTilesUrl).then(function () {
          if (!window.pmtiles) throw new Error('sin pmtiles');
          if (!protocolo) { maplibregl.addProtocol('pmtiles', new pmtiles.Protocol().tile); protocolo = true; }
        })
      : Promise.resolve();
    return listo.then(function () { return timeoutFetch(C.mapStyleUrl, 6000); }).then(function (s) {
      if (!s || !s.layers) throw new Error('estilo vacío');
      s = JSON.parse(JSON.stringify(s).split('__ORIGEN__').join(origen));
      textos = {};
      s.layers.forEach(function (l) { if (l.layout && l.layout['text-field']) textos[l.id] = l.layout['text-field']; });
      if (TB.lang === 'en') s.layers.forEach(function (l) { if (textos[l.id]) l.layout['text-field'] = enIngles(textos[l.id]); });
      mode = 'tiles';
      return s;
    }).catch(function () {
      return timeoutFetch(C.basemapLiteUrl, 8000).then(function (b) { mode = 'lite'; return liteStyle(b); })
        .catch(function () { mode = 'blank'; return liteStyle(null); });
    });
  }

  function forkSvg() { return '<svg aria-hidden="true"><use href="#i-fork"/></svg>'; }

  function makeMarker(p, coords) {
    var el = document.createElement('div');
    var m;
    if (p.cluster) {
      var n = p.point_count, size = n < 10 ? 36 : n < 50 ? 42 : n < 200 ? 50 : 58;
      el.className = 'mk mk-cl' + (p.prem && p.prem === p.point_count ? ' prem' : '');
      el.style.width = el.style.height = size + 'px';
      el.textContent = p.point_count_abbreviated;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', TB.t ? TB.t('map.acercar', { n: n }) : n + ' sitios. Acercar');
      el.addEventListener('click', function (e) { e.stopPropagation(); abrirGrupo(p.cluster_id, coords); });
      m = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(coords);
    } else {
      el.className = 'mk mk-pt' + (p.prem ? ' prem k-' + p.k : '') + (p.imp ? ' imp' : '') + (opts.isFav && opts.isFav(p.id) ? ' fav' : '') + (p.id === selectedId ? ' sel' : '');
      var ico = p.k === 'carretera' ? '<svg aria-hidden="true"><use href="#i-car"/></svg>' : forkSvg();
      // Imprescindible: el pin es el sello de TabiBite (el logo, recto, como un sello de carta)
      // Guardado: el mismo pin con el marcapáginas de «Guardados» en vez del icono (se cambia solo con la clase «fav», sin rehacer el pin)
      el.innerHTML = p.imp ? '<i><svg class="sello-tb" aria-hidden="true"><use href="#i-logo"/></svg></i>'
        : '<i>' + ico.replace('<svg ', '<svg class="ic-base" ') + '<svg class="ic-fav" aria-hidden="true"><use href="#i-heart-f"/></svg></i>';
      el.dataset.id = p.id;
      var lista = p.prem && TB.t ? ' · ' + TB.t('coll.' + p.k) : '';
      el.title = p.name + lista + (p.imp && TB.t ? ' · ' + TB.t('imp') : '');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', p.name + lista);
      el.addEventListener('click', function (e) { e.stopPropagation(); if (opts.onSelect) opts.onSelect(p.id); });
      m = new maplibregl.Marker({ element: el, anchor: 'center', offset: p.imp ? [0, -6] : [0, -20] }).setLngLat(coords);
    }
    return m;
  }

  // Un toque en un grupo: el mapa se acerca hasta ver todos sus sitios sueltos (revisión del 19/12: «muchos toques hasta
  // que salen los iconos»). Si están muy repartidos, al menos hasta que el grupo se abre, como antes.
  function promesa(fn) {   // MapLibre 5 devuelve una promesa; las versiones viejas usaban la función de vuelta
    return new Promise(function (ok, ko) {
      try { var r = fn(function (err, v) { if (err) ko(err); else ok(v); }); if (r && r.then) r.then(ok, ko); } catch (er) { ko(er); }
    });
  }
  function abrirGrupo(id, coords) {
    var src = map.getSource('r');
    Promise.all([
      promesa(function (cb) { return src.getClusterExpansionZoom(id, cb); }).catch(function () { return null; }),
      promesa(function (cb) { return src.getClusterLeaves(id, 1000, 0, cb); }).catch(function () { return []; })
    ]).then(function (v) {
      var ze = Math.min((v[0] == null ? map.getZoom() + 2 : v[0]) + 0.3, 16), hojas = v[1] || [];
      if (hojas.length) {
        var b = [180, 90, -180, -90];
        hojas.forEach(function (f) { var c = f.geometry.coordinates; b = [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[0]), Math.max(b[3], c[1])]; });
        var cam = null;
        try { cam = map.cameraForBounds([[b[0], b[1]], [b[2], b[3]]], { padding: pad(), maxZoom: 16 }); } catch (er) { cam = null; }
        if (cam && cam.zoom > ze) return fitBbox(b, { maxZoom: 16 });
      }
      map.easeTo({ center: coords, zoom: ze, duration: 500 });
    });
  }

  // Nombres junto a los pines al acercar (revisión del 19/12: «llegado un nivel, que salga el nombre junto al icono»).
  // Se pintan en el mapa y no en los pines: así MapLibre quita los que se pisarían, y van por delante de los nombres del mapa
  // base (calles, barrios). Solo con el mapa de calles, que es el que trae las letras.
  var Z_NOMBRES = 13, CAPAS_NOMBRE = ['ri-nom', 'r-nom'];
  function capaNombres(id, fuente, filtro, desplaza) {
    var capa = { id: id, type: 'symbol', source: fuente, minzoom: Z_NOMBRES,
      // Primero a la derecha del pin; si ahí no cabe (otro pin u otro nombre), a la izquierda, debajo o encima
      layout: { 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Medium'], 'text-size': 12.5, 'text-justify': 'auto',
        'text-variable-anchor-offset': desplaza, 'text-max-width': 9, 'text-line-height': 1.1, 'text-padding': 3 },
      paint: { 'text-color': '#16213a', 'text-halo-color': 'rgba(255,255,255,0.95)', 'text-halo-width': 1.6, 'text-halo-blur': 0.4 } };
    if (filtro) capa.filter = filtro;
    map.addLayer(capa);
    map.on('mouseenter', id, function () { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; });
  }
  // Los pines son de la página, no del mapa: para que ningún nombre (nuestro o del mapa base) quede debajo de uno, cada pin
  // pone en el mapa un hueco invisible de su tamaño. Va por encima de los nombres, así que se coloca antes y los aparta.
  function capaHueco(id, fuente, filtro, img, lado, dy) {
    if (!map.hasImage(img)) map.addImage(img, { width: lado, height: lado, data: new Uint8Array(lado * lado * 4) });
    var capa = { id: id, type: 'symbol', source: fuente, minzoom: Z_NOMBRES,
      layout: { 'icon-image': img, 'icon-offset': [0, dy], 'icon-allow-overlap': true, 'icon-ignore-placement': false, 'icon-padding': 0 } };
    if (filtro) capa.filter = filtro;
    map.addLayer(capa);
  }
  // Tocar un nombre abre su ficha, igual que tocar el pin
  function nombreEn(pt) {
    if (!map.getLayer('r-nom')) return null;
    var fs = map.queryRenderedFeatures([[pt.x - 4, pt.y - 4], [pt.x + 4, pt.y + 4]], { layers: CAPAS_NOMBRE });
    return fs.length ? fs[0] : null;
  }

  function updateMarkers() {
    if (!map || !map.getSource('r') || !map.isSourceLoaded('r')) return;
    var feats = map.querySourceFeatures('r');
    // Los imprescindibles van en su propia fuente, sin agrupar: siempre se ven sueltos, con su sello
    if (map.getSource('ri') && map.isSourceLoaded('ri')) feats = feats.concat(map.querySourceFeatures('ri'));
    var next = {};
    for (var i = 0; i < feats.length; i++) {
      var f = feats[i], p = f.properties;
      var key = p.cluster ? 'c' + p.cluster_id : 'p' + p.id;
      if (next[key]) continue;
      var m = markers[key];
      if (!m) { m = markers[key] = makeMarker(p, f.geometry.coordinates); }
      next[key] = m;
      if (!onScreen[key]) m.addTo(map);
    }
    for (var k in onScreen) if (!next[k]) onScreen[k].remove();
    onScreen = next;
  }
  function clearMarkers() {
    for (var k in onScreen) onScreen[k].remove();
    markers = {}; onScreen = {};
  }

  function toGeoJSON(records) {
    return {
      type: 'FeatureCollection',
      features: records.filter(function (r) { return r.lat != null; }).map(function (r) {
        var k = r.coleccion || 'espana';
        return { type: 'Feature', properties: { id: r.id, name: r.nombre, k: k, prem: k === 'espana' ? 0 : 1, imp: r.imprescindible ? 1 : 0 }, geometry: { type: 'Point', coordinates: [r.lng, r.lat] } };
      })
    };
  }

  var pendingData = null;
  // [los demás (se agrupan en burbujas), los imprescindibles (siempre sueltos)]
  function partir(gj) {
    var a = [], b = [];
    (gj ? gj.features : []).forEach(function (f) { (f.properties.imp ? b : a).push(f); });
    return [{ type: 'FeatureCollection', features: a }, { type: 'FeatureCollection', features: b }];
  }
  // Sitio abierto que no está entre los puntos del mapa (p. ej., desde el buscador o un enlace con la vista de España):
  // se dibuja su pin suelto, con su sello si es imprescindible, para que el mapa no se quede vacío
  var idsEnMapa = {}, soloMk = null, soloId = null;
  function quitarSolo() { if (soloMk) soloMk.remove(); soloMk = null; soloId = null; }
  function mostrarSolo(r) {
    quitarSolo();
    if (!map || !r || r.lat == null || r.lng == null) return;
    var k = r.coleccion || 'espana';
    soloMk = makeMarker({ id: r.id, name: r.nombre, k: k, prem: k === 'espana' ? 0 : 1, imp: r.imprescindible ? 1 : 0 }, [r.lng, r.lat]);
    soloMk.getElement().classList.add('solo');
    soloMk.addTo(map); soloId = r.id;
  }
  function setData(records) {
    var gj = toGeoJSON(records);
    idsEnMapa = {}; gj.features.forEach(function (f) { idsEnMapa[f.properties.id] = 1; });
    if (soloId && idsEnMapa[soloId]) quitarSolo();
    clearBubbles(); pendingBubbles = null;
    if (!map || !map.getSource('r')) { pendingData = gj; return; }
    clearMarkers();
    var d = partir(gj);
    map.getSource('r').setData(d[0]);
    if (map.getSource('ri')) map.getSource('ri').setData(d[1]);
  }

  // Vista de España: una burbuja por provincia con su número de sitios (sin cargar la lista).
  // Las provincias que no caben juntas se agrupan en una burbuja con la suma; al acercar el mapa se van separando.
  function clearBubbles() {
    for (var k in bubbleOn) bubbleOn[k].remove();
    bubbleMk = {}; bubbleOn = {}; conBurbujas = false;
    if (map && map.getSource('rb')) map.getSource('rb').setData({ type: 'FeatureCollection', features: [] });
  }
  function abbr(n) { return n >= 1000 ? (Math.round(n / 100) / 10).toString().replace('.', TB.lang === 'en' ? '.' : ',') + 'k' : String(n); }
  function tamBurbuja(n) { return n < 10 ? 34 : n < 50 ? 38 : n < 200 ? 44 : 50; }
  function setBubbles(items) {
    idsEnMapa = {};
    if (!map || !map.getSource('r')) { pendingBubbles = items; pendingData = null; return; }
    clearMarkers(); clearBubbles();
    map.getSource('r').setData({ type: 'FeatureCollection', features: [] });
    if (map.getSource('ri')) map.getSource('ri').setData({ type: 'FeatureCollection', features: [] });
    conBurbujas = true;
    map.getSource('rb').setData({ type: 'FeatureCollection', features: items.map(function (it) {
      return { type: 'Feature', properties: { code: it.code, name: it.name, n: it.n, label: it.label || it.name }, geometry: { type: 'Point', coordinates: [it.lng, it.lat] } };
    }) });
    updateBubbles();
  }
  function burbuja(p, coords) {
    var el = document.createElement('div'), n = p.n, grupo = !!p.cluster, size = tamBurbuja(n) + (grupo ? 4 : 0);
    el.className = 'mk mk-cl mk-prov' + (grupo ? ' mk-grupo' : '');
    el.style.width = el.style.height = size + 'px';
    el.textContent = abbr(n);
    el.setAttribute('role', 'button');
    if (grupo) {
      var txt = TB.t ? TB.t('bubble.grupo', { n: TB.fmtInt ? TB.fmtInt(n) : n, k: p.point_count }) : n;
      el.title = txt; el.setAttribute('aria-label', txt);
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        // MapLibre 5 devuelve una promesa (las versiones viejas usaban la función de vuelta); si falla, se acerca un poco igualmente
        var ir = function (z) { map.easeTo({ center: coords, zoom: Math.min(Math.max(z == null ? 0 : z + 0.3, map.getZoom() + 1.2), 9), duration: 500 }); };
        try {
          var pr = map.getSource('rb').getClusterExpansionZoom(p.cluster_id, function (err, z) { if (!err) ir(z); });
          if (pr && pr.then) pr.then(ir, function () { ir(); });
        } catch (er) { ir(); }
      });
    } else {
      el.title = p.name; el.setAttribute('aria-label', p.label || p.name);
      el.addEventListener('click', function (e) { e.stopPropagation(); if (opts.onBubble) opts.onBubble(p.code); });
    }
    return new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(coords);
  }
  function updateBubbles() {
    if (!conBurbujas || !map || !map.getSource('rb') || !map.isSourceLoaded('rb')) return;
    var feats = map.querySourceFeatures('rb'), next = {};
    for (var i = 0; i < feats.length; i++) {
      var f = feats[i], p = f.properties, key = p.cluster ? 'g' + p.cluster_id : 'b' + p.code;
      if (next[key]) continue;
      var m = bubbleMk[key] || (bubbleMk[key] = burbuja(p, f.geometry.coordinates));
      next[key] = m;
      if (!bubbleOn[key]) m.addTo(map);
    }
    for (var k in bubbleOn) if (!next[k]) bubbleOn[k].remove();
    bubbleOn = next;
  }

  function pad() { return opts.getPadding ? opts.getPadding() : { top: 40, bottom: 40, left: 40, right: 40 }; }

  function fitBbox(b, o) {
    if (!map) return;
    o = o || {};
    map.setPadding({ top: 0, bottom: 0, left: 0, right: 0 });
    map.fitBounds([[b[0], b[1]], [b[2], b[3]]], { padding: o.padding || pad(), maxZoom: Math.min(o.maxZoom || 13, mode === 'tiles' ? 18 : 12.5), duration: o.instant ? 0 : 700 });
  }

  function flyTo(lng, lat, zoom, padding) {
    if (!map) return;
    map.easeTo({ center: [lng, lat], zoom: mode === 'tiles' ? zoom : Math.min(zoom, 12.5), padding: padding || pad(), duration: 650 });
  }

  // Si el punto queda fuera de la zona visible (p. ej., tapado por la ficha), mueve el mapa lo justo para verlo, sin cambiar el zoom
  function asegurar(lng, lat, padding) {
    if (!map || lng == null || lat == null) return;
    var p = map.project([lng, lat]), c = map.getContainer(), w = c.clientWidth, h = c.clientHeight;
    if (p.x >= padding.left && p.x <= w - padding.right && p.y >= padding.top && p.y <= h - padding.bottom) return;
    map.easeTo({ center: [lng, lat], padding: padding, duration: 450 });
  }
  function select(id, rec) {
    selectedId = id;
    if (id && rec && !idsEnMapa[id]) { if (soloId !== id) mostrarSolo(rec); else soloMk.getElement().classList.add('sel'); }
    else quitarSolo();
    document.querySelectorAll('.mk-pt.sel').forEach(function (el) { el.classList.remove('sel'); });
    if (id) document.querySelectorAll('.mk-pt[data-id="' + CSS.escape(id) + '"]').forEach(function (el) { el.classList.add('sel'); });
  }
  function refreshFavs() {
    document.querySelectorAll('.mk-pt').forEach(function (el) { el.classList.toggle('fav', !!(opts.isFav && opts.isFav(el.dataset.id))); });
  }

  function showUser(lat, lng) {
    if (!map) return;
    if (!userMarker) {
      var el = document.createElement('div'); el.className = 'mk-me'; el.setAttribute('aria-label', TB.t ? TB.t('map.tu') : 'Tu ubicación');
      userMarker = new maplibregl.Marker({ element: el });
    }
    userMarker.setLngLat([lng, lat]).addTo(map);
  }

  // Pueblo o ciudad buscado (cuando se enseñan los sitios de alrededor): una etiqueta con su nombre, sin tapar los clics
  var placeMarker = null;
  function showPlace(p) {
    if (placeMarker) { placeMarker.remove(); placeMarker = null; }
    if (!map || !p || p.lat == null) return;
    var el = document.createElement('div'); el.className = 'mk-lugar'; el.setAttribute('aria-hidden', 'true');
    // El punto en el pueblo y el nombre debajo: un sitio en el mismo punto (su chincheta va hacia arriba) no lo tapa
    var tx = document.createElement('span'); tx.textContent = p.nombre; el.appendChild(document.createElement('i')); el.appendChild(tx);
    placeMarker = new maplibregl.Marker({ element: el, anchor: 'top', offset: [0, -6] }).setLngLat([p.lng, p.lat]).addTo(map);
    // Detrás de las chinchetas de los sitios (lo importante son ellos)
    var cont = el.parentNode; if (cont && cont.firstChild && cont.firstChild !== el) cont.insertBefore(el, cont.firstChild.nextSibling);
  }

  function init(o) {
    opts = o || {};
    if (!window.maplibregl) return Promise.reject(new Error('MapLibre no cargó'));
    return loadStyle().then(function (style) {
      map = new maplibregl.Map({
        container: opts.container,
        style: style,
        bounds: [[SPAIN[0], SPAIN[1]], [SPAIN[2], SPAIN[3]]],
        fitBoundsOptions: { padding: pad() },
        minZoom: 3,
        maxZoom: 18,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        attributionControl: { compact: true, customAttribution: mode === 'tiles' ? '' : 'Límites: IGN · Natural Earth' }
      });
      map.touchZoomRotate.disableRotation();
      if (opts.desktop) map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      return new Promise(function (resolve) {
        map.on('load', function () {
          var ini = partir(pendingData);
          map.addSource('r', { type: 'geojson', data: ini[0], cluster: true, clusterRadius: 46, clusterMaxZoom: 12,
            clusterProperties: { prem: ['+', ['get', 'prem']] } });
          map.addSource('ri', { type: 'geojson', data: ini[1] });
          // Provincias de la vista de España: en el móvil se agrupan más, porque hay menos sitio
          map.addSource('rb', { type: 'geojson', data: { type: 'FeatureCollection', features: [] }, cluster: true,
            clusterRadius: window.innerWidth < 760 ? 30 : 40, clusterMaxZoom: 7, clusterProperties: { n: ['+', ['get', 'n']] } });
          map.addLayer({ id: 'rb-hit', type: 'circle', source: 'rb', paint: { 'circle-radius': 1, 'circle-opacity': 0, 'circle-stroke-opacity': 0 } });
          map.addLayer({ id: 'r-hit', type: 'circle', source: 'r', paint: { 'circle-radius': 1, 'circle-opacity': 0, 'circle-stroke-opacity': 0 } });
          map.addLayer({ id: 'ri-hit', type: 'circle', source: 'ri', paint: { 'circle-radius': 1, 'circle-opacity': 0, 'circle-stroke-opacity': 0 } });
          if (mode === 'tiles') {
            // A la derecha de la cabeza del pin (32 px, 20 px por encima del punto) o del sello (36 px, 6 px por encima)
            capaNombres('r-nom', 'r', ['!', ['has', 'point_count']], ['left', [1.65, -1.6], 'right', [-1.65, -1.6], 'top', [0, 0.35], 'bottom', [0, -3.3]]);
            capaNombres('ri-nom', 'ri', null, ['left', [1.8, -0.5], 'right', [-1.8, -0.5], 'top', [0, 1.2], 'bottom', [0, -2.2]]);
            capaHueco('r-hueco', 'r', ['!', ['has', 'point_count']], 'tb-hueco', 32, -20);
            capaHueco('ri-hueco', 'ri', null, 'tb-hueco-s', 36, -6);
          }
          pendingData = null;
          if (pendingBubbles) { setBubbles(pendingBubbles); pendingBubbles = null; }
          map.on('render', updateMarkers);
          map.on('render', updateBubbles);
          map.on('click', function (e) {
            var f = nombreEn(e.point);
            if (f) { if (opts.onSelect) opts.onSelect(f.properties.id); return; }
            if (opts.onMapClick) opts.onMapClick();
          });
          ['dragstart', 'zoomstart'].forEach(function (ev) {
            map.on(ev, function (e) { if (e.originalEvent && opts.onUserMove) opts.onUserMove(); });
          });
          map.on('moveend', function (e) { if (opts.onMoveEnd) opts.onMoveEnd(!!e.originalEvent); });
          resolve(mode);
        });
        map.on('error', function (e) { if (window.console) console.warn('[mapa]', e && e.error ? e.error.message : e); });
      });
    });
  }

  var textos = {};
  // En inglés: el nombre inglés si el mapa lo tiene (Seville, Majorca…); si no, el español y luego el local, como antes
  function enIngles(expr) { return JSON.parse(JSON.stringify(expr).split('["get","name:es"]').join('["coalesce",["get","name:en"],["get","name:es"]]')); }
  function setLang(lang) {
    if (!map || mode !== 'tiles') return;
    Object.keys(textos).forEach(function (id) {
      if (map.getLayer(id)) try { map.setLayoutProperty(id, 'text-field', lang === 'en' ? enIngles(textos[id]) : textos[id]); } catch (e) { /* capa sin texto */ }
    });
  }

  TB.Map = {
    setLang: setLang,
    init: init, setData: setData, setBubbles: setBubbles, select: select, fitBbox: fitBbox, flyTo: flyTo, asegurar: asegurar, showUser: showUser, showPlace: showPlace, refreshFavs: refreshFavs,
    resize: function () { if (map) map.resize(); },
    getBounds: function () { if (!map) return null; var b = map.getBounds(); return [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()]; },
    getZoom: function () { return map ? map.getZoom() : 0; },
    mode: function () { return mode; },
    SPAIN: SPAIN, CANARIAS: CANARIAS
  };
})();
