// Cloud 9 Siargao — Cloudflare Worker
// Serves the static Astro build from the ASSETS binding and provides a
// server-side, edge-cached weather endpoint backed by Open-Meteo.

const OPEN_METEO = 'https://api.open-meteo.com/v1/forecast';
const MARINE = 'https://marine-api.open-meteo.com/v1/marine';
const LAT = 9.8136625;
const LON = 126.1651406;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Force every request onto HTTPS (P0: avoid HTTP/HTTPS URL splitting).
    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/weather') {
      return handleWeather();
    }
    // Everything else is served from the static build.
    return env.ASSETS.fetch(request);
  },
};

async function handleWeather() {
  const params = new URLSearchParams({
    latitude: String(LAT),
    longitude: String(LON),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,uv_index',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset',
    timezone: 'Asia/Manila',
    forecast_days: '7',
  });
  const marineParams = new URLSearchParams({
    latitude: String(LAT),
    longitude: String(LON),
    current: 'wave_height,wave_period,sea_surface_temperature',
    hourly: 'sea_level_height_msl',
    timezone: 'Asia/Manila',
    forecast_days: '2',
  });

  const upstream = `${OPEN_METEO}?${params.toString()}`;
  const marineUpstream = `${MARINE}?${marineParams.toString()}`;

  try {
    const [res, marineRes] = await Promise.all([
      fetch(upstream, { cf: { cacheTtl: 1800, cacheEverything: true } }),
      fetch(marineUpstream, { cf: { cacheTtl: 1800, cacheEverything: true } }),
    ]);
    if (!res.ok) return json({ error: 'upstream_unavailable' }, 502);

    const data = await res.json();
    let marine = null;
    if (marineRes.ok) {
      const m = await marineRes.json();
      if (m && m.current) {
        marine = {
          wave_height: m.current.wave_height,
          wave_period: m.current.wave_period,
          sea_surface_temperature: m.current.sea_surface_temperature,
        };
        if (m.hourly && m.hourly.time && m.hourly.sea_level_height_msl) {
          marine.tide_time = m.hourly.time;
          marine.tide_height = m.hourly.sea_level_height_msl;
        }
      }
    }

    const payload = {
      current: data.current,
      daily: data.daily,
      marine,
      timezone: data.timezone,
      timezone_abbreviation: data.timezone_abbreviation,
      updated: new Date().toISOString(),
    };
    return json(payload, 200, 1800);
  } catch {
    return json({ error: 'weather_error' }, 502);
  }
}

function json(body, status, maxAge = 0) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': `public, max-age=${maxAge}`,
      'access-control-allow-origin': '*',
    },
  });
}
