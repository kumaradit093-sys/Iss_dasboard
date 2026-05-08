import axios from 'axios'

const ISS_BASE = 'https://api.wheretheiss.at/v1'
const ASTRO_BASE = 'http://api.open-notify.org'
const GEOCODE_BASE = 'https://nominatim.openstreetmap.org'

export async function fetchISSPosition() {
  const { data } = await axios.get(`${ISS_BASE}/satellites/25544`)
  return {
    latitude: data.latitude,
    longitude: data.longitude,
    altitude: data.altitude,
    velocity: data.velocity,
    timestamp: data.timestamp,
    visibility: data.visibility,
  }
}

export async function fetchAstronauts() {
  const { data } = await axios.get(`${ASTRO_BASE}/astros.json`)
  return {
    number: data.number,
    people: data.people,
  }
}

export async function reverseGeocode(lat, lon) {
  try {
    const { data } = await axios.get(`${GEOCODE_BASE}/reverse`, {
      params: { lat, lon, format: 'json' },
      headers: { 'Accept-Language': 'en' },
    })
    if (data.error) return 'Over Ocean'
    const addr = data.address
    return (
      addr.city ||
      addr.town ||
      addr.village ||
      addr.county ||
      addr.state ||
      addr.country ||
      'Remote Location'
    )
  } catch {
    return 'Over Ocean'
  }
}
