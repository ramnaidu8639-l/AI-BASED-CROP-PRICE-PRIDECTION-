import json
import requests
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import urlopen

GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

WEATHER_CODES = {
 0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
 45: "Fog", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Drizzle",
 55: "Heavy drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain",
 71: "Light snow", 73: "Snow", 75: "Heavy snow", 80: "Rain showers",
 81: "Rain showers", 82: "Heavy rain showers", 95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with hail"
}

def get_weather(place):
    geo = requests.get(GEOCODE_URL, params={"name": place, "count": 1, "language": "en", "format": "json"}, timeout=12)
    geo.raise_for_status()
    results = geo.json().get("results") or []
    if not results:
        raise ValueError("Location not found. Enter a village, town or district name.")
    loc = results[0]
    res = requests.get(FORECAST_URL, params={
        "latitude": loc["latitude"], "longitude": loc["longitude"],
        "current": "temperature_2m,relative_humidity_2m,is_day,precipitation,rain,weather_code,wind_speed_10m",
        "daily": "precipitation_probability_max,rain_sum",
        "forecast_days": 1, "timezone": "auto"
    }, timeout=12)
    res.raise_for_status()
    data = res.json()
    cur = data.get("current", {})
    daily = data.get("daily", {})
    code = cur.get("weather_code")
    return {
        "location": ", ".join(x for x in [loc.get("name"), loc.get("admin1"), loc.get("country")] if x),
        "temperature_c": cur.get("temperature_2m"),
        "humidity_percent": cur.get("relative_humidity_2m"),
        "rain_mm": cur.get("rain"),
        "precipitation_probability_percent": (daily.get("precipitation_probability_max") or [None])[0],
        "wind_kmh": cur.get("wind_speed_10m"),
        "condition": WEATHER_CODES.get(code, "Unknown conditions"),
        "observed_at": cur.get("time"),
        "source": "Open-Meteo"
    }
