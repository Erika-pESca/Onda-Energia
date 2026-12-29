/**
 * Integración directa con Google Maps (vista satélite) para localizar el tejado.
 * - Modo estándar (sin API Key): usa el visor oficial de Google Maps en satélite
 *   (https://maps.google.com/maps?q=...&t=k&z=19&output=embed) conectado al buscador
 *   de dirección y geolocalización GPS.
 * - Modo SDK opcional (si existe PUBLIC_GOOGLE_MAPS_API_KEY): carga Google Maps JS API
 *   con Places Autocomplete y marcador arrastrable sobre la cubierta.
 */

let seleccionCompartida = null;
let promesaSdkGoogle = null;

function construirUrlEmbedGoogleMaps(consulta, zoom, idioma) {
  const q = (consulta && consulta.trim()) || 'España';
  const z = zoom || (consulta && consulta.trim() ? 19 : 6);
  const hl = idioma || 'es';
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=k&z=${z}&hl=${encodeURIComponent(hl)}&output=embed`;
}

function cargarGoogleMapsSdk(apiKey, idioma) {
  if (window.google && window.google.maps) return Promise.resolve(window.google.maps);
  if (promesaSdkGoogle) return promesaSdkGoogle;
  promesaSdkGoogle = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&language=${encodeURIComponent(idioma || 'es')}`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google && window.google.maps) resolve(window.google.maps);
      else reject(new Error('Google Maps SDK no disponible'));
    };
    script.onerror = () => reject(new Error('Error cargando Google Maps SDK'));
    document.head.appendChild(script);
  });
  return promesaSdkGoogle;
}

function montarInstancia(raiz) {
  const modo = raiz.dataset.mapaTejado || 'seccion';
  const idioma = raiz.dataset.idioma || 'es';
  const apiKey = (raiz.dataset.gmapsKey || '').trim();
  const txtErrorUbicacion = raiz.dataset.txtErrorUbicacion || 'No se pudo obtener tu ubicación.';

  const portada = raiz.querySelector('[data-mapa-portada]');
  const btnCargar = raiz.querySelector('[data-mapa-cargar]');
  const activo = raiz.querySelector('[data-mapa-activo]');
  const iframe = raiz.querySelector('[data-mapa-iframe]');
  const contenedorSdk = raiz.querySelector('[data-mapa-gmaps-sdk]');
  const btnGps = raiz.querySelector('[data-mapa-gps]');
  const btnBuscar = raiz.querySelector('[data-mapa-buscar]');
  const wrapConfirmar = raiz.querySelector('[data-mapa-confirmar-wrap]');

  const dialogo = raiz.closest('[role="dialog"]');
  const inputExterno = modo === 'modal' && dialogo ? dialogo.querySelector('[data-tejado-direccion]') : null;
  const btnBuscarExterno = modo === 'modal' && dialogo ? dialogo.querySelector('[data-tejado-buscar-btn]') : null;
  const inputCp = modo === 'modal' && dialogo ? dialogo.querySelector('[data-tejado-cp]') : null;
  const inputCoords = modo === 'modal' && dialogo ? dialogo.querySelector('[data-tejado-coords]') : null;

  const inputBusqueda = inputExterno || raiz.querySelector('[data-mapa-input]');

  const control = new AbortController();
  const { signal } = control;

  let cargado = false;
  let mapaSdk = null;
  let marcadorSdk = null;
  let geocoderSdk = null;

  function notificarSeleccion(datos) {
    const detalle = { ...datos, origen: raiz };
    seleccionCompartida = detalle;
    if (inputCoords && detalle.coords) inputCoords.value = detalle.coords;
    if (inputCp && detalle.cp && !inputCp.value.trim()) inputCp.value = detalle.cp;
    if (wrapConfirmar) wrapConfirmar.style.display = 'block';
    document.dispatchEvent(new CustomEvent('onda:tejado-seleccionado', { detail: detalle }));
  }

  function actualizarIframe(consulta, zoom) {
    if (!iframe) return;
    const url = construirUrlEmbedGoogleMaps(consulta, zoom, idioma);
    if (iframe.getAttribute('src') !== url) {
      iframe.setAttribute('src', url);
    }
  }

  async function iniciarModoSdk(consultaInicial) {
    if (!apiKey || !contenedorSdk) return false;
    try {
      const gmaps = await cargarGoogleMapsSdk(apiKey, idioma);
      if (iframe) iframe.style.display = 'none';
      contenedorSdk.style.display = 'block';

      const centroInicial = { lat: 40.4168, lng: -3.7038 };
      mapaSdk = new gmaps.Map(contenedorSdk, {
        center: centroInicial,
        zoom: 6,
        mapTypeId: 'hybrid',
        streetViewControl: false,
        fullscreenControl: true,
        mapTypeControl: true,
      });
      geocoderSdk = new gmaps.Geocoder();

      const colocarPinSdk = (latLng, actualizarTexto = true) => {
        if (!marcadorSdk) {
          marcadorSdk = new gmaps.Marker({
            position: latLng,
            map: mapaSdk,
            draggable: true,
          });
          marcadorSdk.addListener('dragend', () => {
            const pos = marcadorSdk.getPosition();
            if (pos) colocarPinSdk(pos, true);
          });
        } else {
          marcadorSdk.setPosition(latLng);
        }
        const lat = typeof latLng.lat === 'function' ? latLng.lat() : latLng.lat;
        const lng = typeof latLng.lng === 'function' ? latLng.lng() : latLng.lng;
        const coords = `${lat.toFixed(6)},${lng.toFixed(6)}`;

        if (actualizarTexto && geocoderSdk) {
          geocoderSdk.geocode({ location: { lat, lng } }, (results, status) => {
            let direccion = '';
            let cp = '';
            if (status === 'OK' && results && results[0]) {
              direccion = results[0].formatted_address || '';
              const compCp = (results[0].address_components || []).find((c) => c.types.includes('postal_code'));
              if (compCp) cp = compCp.long_name;
              if (inputBusqueda && direccion) inputBusqueda.value = direccion;
            }
            notificarSeleccion({ direccion, cp, coords });
          });
        } else {
          notificarSeleccion({ direccion: inputBusqueda ? inputBusqueda.value.trim() : '', cp: '', coords });
        }
      };

      mapaSdk.addListener('click', (e) => {
        if (!e.latLng) return;
        if (mapaSdk.getZoom() < 18) mapaSdk.setZoom(19);
        mapaSdk.panTo(e.latLng);
        colocarPinSdk(e.latLng, true);
      });

      if (inputBusqueda && gmaps.places && gmaps.places.Autocomplete) {
        const auto = new gmaps.places.Autocomplete(inputBusqueda, {
          componentRestrictions: { country: 'es' },
          fields: ['geometry', 'formatted_address', 'address_components'],
        });
        auto.addListener('place_changed', () => {
          const place = auto.getPlace();
          if (!place || !place.geometry || !place.geometry.location) return;
          mapaSdk.setCenter(place.geometry.location);
          mapaSdk.setZoom(19);
          const compCp = (place.address_components || []).find((c) => c.types.includes('postal_code'));
          const cp = compCp ? compCp.long_name : '';
          const loc = place.geometry.location;
          colocarPinSdk(loc, false);
          notificarSeleccion({
            direccion: place.formatted_address || inputBusqueda.value.trim(),
            cp,
            coords: `${loc.lat().toFixed(6)},${loc.lng().toFixed(6)}`,
          });
        });
      }

      if (consultaInicial) buscarEnMapa(consultaInicial);
      return true;
    } catch {
      if (contenedorSdk) contenedorSdk.style.display = 'none';
      if (iframe) iframe.style.display = 'block';
      return false;
    }
  }

  function activarMapa(consultaOpcional) {
    const consulta = (consultaOpcional != null ? consultaOpcional : (inputBusqueda ? inputBusqueda.value : '')).trim();
    if (!cargado) {
      cargado = true;
      if (portada) portada.style.display = 'none';
      if (activo) activo.style.display = 'block';

      // Si otro mapa de la página ya tenía una dirección buscada, la reutilizamos
      const previa = !consulta && seleccionCompartida && seleccionCompartida.origen !== raiz
        ? (seleccionCompartida.direccion || seleccionCompartida.coords || '')
        : consulta;

      if (previa && inputBusqueda && !inputBusqueda.value.trim() && seleccionCompartida?.direccion) {
        inputBusqueda.value = seleccionCompartida.direccion;
      }

      if (apiKey) {
        iniciarModoSdk(previa).then((ok) => {
          if (!ok) actualizarIframe(previa, previa ? 19 : 6);
        });
      } else {
        actualizarIframe(previa, previa ? 19 : 6);
      }

      if (modo === 'seccion' && inputBusqueda && !previa) {
        setTimeout(() => { try { inputBusqueda.focus(); } catch { /* ignore */ } }, 80);
      }
      return;
    }

    if (consulta) buscarEnMapa(consulta);
  }

  function buscarEnMapa(texto) {
    const q = (texto || '').trim();
    if (!q) {
      if (!cargado) activarMapa('');
      return;
    }
    if (!cargado) {
      activarMapa(q);
      notificarSeleccion({ direccion: q, cp: '', coords: q });
      return;
    }

    if (mapaSdk && geocoderSdk) {
      geocoderSdk.geocode({ address: q, region: 'ES' }, (results, status) => {
        if (status === 'OK' && results && results[0] && results[0].geometry) {
          const loc = results[0].geometry.location;
          mapaSdk.setCenter(loc);
          mapaSdk.setZoom(19);
          if (!marcadorSdk) {
            marcadorSdk = new window.google.maps.Marker({ position: loc, map: mapaSdk, draggable: true });
          } else {
            marcadorSdk.setPosition(loc);
          }
          const compCp = (results[0].address_components || []).find((c) => c.types.includes('postal_code'));
          notificarSeleccion({
            direccion: results[0].formatted_address || q,
            cp: compCp ? compCp.long_name : '',
            coords: `${loc.lat().toFixed(6)},${loc.lng().toFixed(6)}`,
          });
        }
      });
    } else {
      actualizarIframe(q, 19);
      // Extrae un posible código postal de 5 dígitos si el usuario lo escribió en la dirección
      const matchCp = q.match(/\b(0[1-9]|[1-4]\d|5[0-2])\d{3}\b/);
      notificarSeleccion({
        direccion: q,
        cp: matchCp ? matchCp[0] : '',
        coords: q,
      });
    }
  }

  if (btnCargar) {
    btnCargar.addEventListener('click', () => activarMapa(), { signal });
  }

  if (btnBuscar && inputBusqueda) {
    btnBuscar.addEventListener('click', () => buscarEnMapa(inputBusqueda.value), { signal });
  }

  if (btnBuscarExterno && inputBusqueda) {
    btnBuscarExterno.addEventListener('click', () => buscarEnMapa(inputBusqueda.value), { signal });
  }

  if (inputBusqueda) {
    let temporizador = 0;
    inputBusqueda.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        clearTimeout(temporizador);
        buscarEnMapa(inputBusqueda.value);
      }
    }, { signal });

    // Si el mapa ya está abierto en el modal, actualiza la vista tras una breve pausa al escribir
    if (modo === 'modal') {
      inputBusqueda.addEventListener('change', () => {
        if (inputBusqueda.value.trim().length >= 4) {
          buscarEnMapa(inputBusqueda.value);
        }
      }, { signal });
    }
  }

  if (btnGps) {
    btnGps.addEventListener('click', () => {
      if (!navigator.geolocation) {
        if (inputBusqueda) inputBusqueda.placeholder = txtErrorUbicacion;
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = `${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`;
          if (!cargado) activarMapa(coords);
          else if (mapaSdk) {
            const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            mapaSdk.setCenter(loc);
            mapaSdk.setZoom(19);
          } else {
            actualizarIframe(coords, 19);
          }
          notificarSeleccion({ direccion: inputBusqueda ? inputBusqueda.value.trim() : '', cp: '', coords });
        },
        () => {
          if (inputBusqueda) inputBusqueda.placeholder = txtErrorUbicacion;
        },
        { enableHighAccuracy: true, timeout: 10000 },
      );
    }, { signal });
  }

  // Sincronización desde la página hacia el modal «Calcula tu tejado»
  if (modo === 'modal') {
    document.addEventListener('onda:tejado-seleccionado', (e) => {
      const d = e.detail;
      if (!d || d.origen === raiz) return;
      if (inputBusqueda && d.direccion) inputBusqueda.value = d.direccion;
      if (inputCp && d.cp && !inputCp.value.trim()) inputCp.value = d.cp;
      if (inputCoords && d.coords) inputCoords.value = d.coords;
      const objetivo = d.direccion || d.coords || '';
      if (objetivo) {
        if (!cargado) activarMapa(objetivo);
        else actualizarIframe(objetivo, 19);
      }
    }, { signal });
  }

  return () => control.abort();
}

/** Inicializa todos los visores de Google Maps en #app y devuelve su función de limpieza. */
export function iniciarMapasTejado(raiz = document) {
  seleccionCompartida = null;
  const nodos = Array.from(raiz.querySelectorAll('[data-mapa-tejado]'));
  if (nodos.length === 0) return null;
  const limpiezas = nodos.map((el) => montarInstancia(el));
  return () => limpiezas.forEach((fn) => fn && fn());
}
