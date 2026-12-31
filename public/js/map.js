const mapElement = document.getElementById('map');
const rawCoordinates = mapElement.getAttribute('data-coordinates');
const listingTitle = mapElement.getAttribute('data-title') || "Listing Location";

let listingCoordinates = null;
if (rawCoordinates) {
    try {
        listingCoordinates = JSON.parse(rawCoordinates);
    } catch (e) {
        console.error("Error parsing coordinates", e);
    }
}

let lat, lng, zoomLevel;

if (listingCoordinates && Array.isArray(listingCoordinates) && listingCoordinates.length === 2 && (listingCoordinates[0] !== 0 || listingCoordinates[1] !== 0)) {
    lat = listingCoordinates[1];
    lng = listingCoordinates[0];
    zoomLevel = 13;
} else {
    lat = 28.6139; 
    lng = 77.2090;
    zoomLevel = 5;
}

const map = L.map('map').setView([lat, lng], zoomLevel);

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 20,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
}).addTo(map);

const airbnbIcon = L.divIcon({
    html: `
        <div style="
            background-color: #FF385C; 
            color: white; 
            width: 40px; 
            height: 40px; 
            border-radius: 50%; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            border: 2px solid white;
        ">
            <svg viewBox="0 0 24 24" style="width: 20px; height: 20px; fill: currentColor;">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
        </div>
    `,
    className: '', 
    iconSize: [40, 40],
    iconAnchor: [20, 20], 
    popupAnchor: [0, -20]
});

const marker = L.marker([lat, lng], { icon: airbnbIcon }).addTo(map);

marker.bindPopup(`
    <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; padding: 5px;">
        <h4 style="margin: 0 0 4px 0; font-size: 14px; color: #222222; font-weight: 600;">${listingTitle}</h4>
        <p style="margin: 0; font-size: 12px; color: #717171;">Exact location shared after booking</p>
    </div>
`, {
    maxWidth: 250,
    closeButton: false
});
