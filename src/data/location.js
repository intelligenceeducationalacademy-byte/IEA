// The academy's map location (site.json "mapLocation": "latitude, longitude"), edited in the admin panel.
import site from '../content/site.json';

function parse(value) {
  const m = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/.exec(value || '');
  return m ? { lat: Number(m[1]), lng: Number(m[2]) } : null;
}

export const location = parse(site.mapLocation);

// Opens Google Maps with a pin on the exact spot (works in the app and in the browser).
export const mapUrl = location
  ? `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`;

// For Google's business details (schema.org).
export const geoJsonLd = location
  ? { geo: { '@type': 'GeoCoordinates', latitude: location.lat, longitude: location.lng }, hasMap: mapUrl }
  : {};
