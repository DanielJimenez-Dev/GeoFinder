// 1. Declaración global de variables para acceso en todas las funciones
let map;
let service;
let markers = [];

function initMap() {
    const defaultLocation = { lat: -31.4135, lng: -64.18105 };

    map = new google.maps.Map(document.getElementById("map"), {
        center: defaultLocation,
        zoom: 15, // Aumentamos un poco el zoom inicial
        styles: [
            { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
            { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] }
        ]
    });

    // IMPORTANTE: Escuchar cuando el mapa esté listo para la primera búsqueda
    google.maps.event.addListenerOnce(map, 'tilesloaded', () => {
        console.log("Mapa cargado, iniciando búsqueda inicial...");
        searchPlaces();
    });

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userPos = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                map.setCenter(userPos);
            },
            () => { console.warn("Geolocalización rechazada"); }
        );
    }

    document.getElementById('typeSelector').addEventListener('change', searchPlaces);
}

function searchPlaces() {
    const type = document.getElementById('typeSelector').value;

    // Ajuste de parámetros para asegurar resultados precisos
    const request = {
        location: map.getCenter(),
        radius: '3000', // Aumentamos a 3km para cubrir más área en Córdoba
        type: [type]
    };

    service = new google.maps.places.PlacesService(map);

    // Ejecución de la búsqueda cercana
    service.nearbySearch(request, (results, status) => {
        // Validamos el estado "OK" de la API de Google
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
            clearMarkers();
            results.forEach(place => createMarker(place));
            renderList(results);
        } else {
            console.warn("La búsqueda no devolvió resultados o la API no está lista:", status);
        }
    });
}

function createMarker(place) {
    if (!place.geometry || !place.geometry.location) return;

    // Personalización del color: Ámbar para café, Esmeralda para tiendas/veterinarias
    const type = document.getElementById('typeSelector').value;
    const markerColor = type === 'cafe' ? '#D97706' : '#10B981';

    const marker = new google.maps.Marker({
        map,
        position: place.geometry.location,
        title: place.name,
        animation: google.maps.Animation.DROP,
        icon: {
            path: google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
            fillColor: markerColor,
            fillOpacity: 0.9,
            strokeWeight: 2,
            strokeColor: "#FFFFFF",
            scale: 7
        }
    });

    const infowindow = new google.maps.InfoWindow();

    marker.addListener("click", () => {
        const contentString = `
            <div style="color: #111; padding: 8px; font-family: sans-serif;">
                <h2 style="font-weight: bold; margin: 0;">${place.name}</h2>
                <p style="font-size: 0.85rem; color: #444; margin: 5px 0;">${place.vicinity}</p>
                ${place.rating ? `<b style="color: #f59e0b;">⭐ ${place.rating}</b>` : '<i style="color: #999;">Sin calificar</i>'}
            </div>
        `;
        infowindow.setContent(contentString);
        infowindow.open(map, marker);
    });

    markers.push(marker);
}

function clearMarkers() {
    markers.forEach(marker => marker.setMap(null));
    markers = [];
}

function renderList(places) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = '';

    places.forEach(place => {
        const card = document.createElement('div');
        // Estética futurista coherente con tu Atlas Global
        card.className = "bg-gray-800 p-5 rounded-xl border border-blue-500/20 hover:border-blue-400 transition-all shadow-xl group animate-in fade-in duration-500";

        card.innerHTML = `
            <div class="flex justify-between items-start">
                <h3 class="font-bold text-lg text-blue-300 group-hover:text-blue-400 transition-colors">${place.name}</h3>
                <span class="text-xs text-yellow-500 font-bold bg-yellow-500/10 px-2 py-1 rounded">${place.rating || 'N/A'} ⭐</span>
            </div>
            <p class="text-xs text-gray-400 mt-2 italic">${place.vicinity}</p>
            <button onclick="focusPlace(${place.geometry.location.lat()}, ${place.geometry.location.lng()})" 
                    class="w-full mt-4 py-2 bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white text-xs font-bold rounded-md transition-all border border-blue-500/30">
                UBICAR EN RADAR
            </button>
        `;
        resultsContainer.appendChild(card);
    });
}

// Función auxiliar para el botón de la lista
function focusPlace(lat, lng) {
    map.setCenter({ lat, lng });
    map.setZoom(18);
}