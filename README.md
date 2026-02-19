# GeoFinder 2026 - Radar de Servicios Locales

**GeoFinder 2026** es una aplicación web interactiva desarrollada con **Vanilla JavaScript** y la **Google Maps Platform**. Permite a los usuarios localizar puntos de interés específicos (Cafeterías, Tiendas de Mascotas y Veterinarias) en tiempo real, utilizando geolocalización avanzada.

## 🚀 Características
- **Mapa Interactivo:** Integración con Google Maps API con un estilo visual "Night Mode" personalizado.
- **Búsqueda Geográfica:** Uso de la **Places API** para encontrar servicios en un radio de 5km.
- **Geolocalización Real:** Centrado automático del mapa basado en la ubicación del usuario (con fallback a Córdoba, Argentina).
- **Interfaz Moderna:** Diseño responsivo construido con **Tailwind CSS**.

## 🛠️ Tecnologías Utilizadas
- **Lenguaje:** JavaScript (ES6+)
- **Estilos:** Tailwind CSS
- **APIs:** - Maps JavaScript API
  - Places API
  - Geolocation API

## 📂 Estructura del Proyecto
- `/js/app.js`: Lógica de inicialización, marcadores y peticiones a la API.
- `/css/styles.css`: Estilos personalizados y animaciones.
- `index.html`: Estructura principal y carga de librerías.

## ⚙️ Configuración
Para ejecutar este proyecto localmente, necesitas:
1. Clonar el repositorio.
2. Obtener una API Key en [Google Cloud Console](https://console.cloud.google.com/).
3. Habilitar las APIs de Maps y Places.
4. Reemplazar la clave en el script de `index.html`.

---
Desarrollado por **Daniel Alberto Jimenez Valderrama** - 2026