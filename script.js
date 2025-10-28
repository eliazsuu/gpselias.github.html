// Crear el mapa centrado en Tijuana
var mapa = L.map('mapa').setView([32.7157, -117.1611], 13);

// Cargar capa de mapa desde OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(mapa);

// Función para calcular la distancia entre dos coordenadas usando la fórmula de Haversine
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radio de la Tierra en kilómetros
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distancia = R * c; // Distancia en kilómetros
  return distancia;
}

// Función para convertir grados a radianes
function toRad(grados) {
  return grados * (Math.PI / 180);
}

// Función para calcular la distancia e interactuar con el mapa
function calcularDistancia() {
  // Obtener las coordenadas del formulario
  const latOrigen = parseFloat(document.getElementById('origenLat').value);
  const lonOrigen = parseFloat(document.getElementById('origenLon').value);
  const latDestino = parseFloat(document.getElementById('destinoLat').value);
  const lonDestino = parseFloat(document.getElementById('destinoLon').value);

  // Calcular la distancia
  const distancia = haversine(latOrigen, lonOrigen, latDestino, lonDestino);
  
  // Mostrar la distancia en el navegador
  alert('La distancia es: ' + distancia.toFixed(2) + ' km');
  
  // Añadir marcadores en el mapa
  L.marker([latOrigen, lonOrigen]).addTo(mapa)
    .bindPopup('Ubicación de origen')
    .openPopup();
    
  L.marker([latDestino, lonDestino]).addTo(mapa)
    .bindPopup('Ubicación de destino')
    .openPopup();

  // Ajustar la vista del mapa para mostrar ambos puntos
  mapa.fitBounds([
    [latOrigen, lonOrigen],
    [latDestino, lonDestino]
  ]);
}
