import importlib
import os

import json
import requests
from urllib.parse import urlencode
from urllib.request import urlopen

from database import get_db

try:
    current_app = importlib.import_module("flask").current_app
except (ImportError, AttributeError):
    current_app = None

DATA_GOV_URL = "https://api.data.gov.in/resource/{resource_id}"

def latest_market_prices(crop, state=None, district=None, limit=30):
    key = current_app.config.get("DATA_GOV_API_KEY")
    resource = current_app.config.get("DATA_GOV_RESOURCE_ID")
    if not key or not resource:
        raise RuntimeError("Government market data is not configured. Add DATA_GOV_API_KEY and DATA_GOV_RESOURCE_ID to backend/.env.")
    params = {"api-key": key, "format": "json", "limit": min(max(limit, 1), 100), "filters[commodity]": crop}
    if state: params["filters[state]"] = state
    if district: params["filters[district]"] = district
    response = requests.get(DATA_GOV_URL.format(resource_id=resource), params=params, timeout=15)
    response.raise_for_status()
    payload = response.json()
    rows = payload.get("records", [])
    return [{
        "crop": row.get("commodity"), "state": row.get("state"),
        "district": row.get("district"), "market": row.get("market"),
        "date": row.get("arrival_date"), "min_price": _num(row.get("min_price")),
        "max_price": _num(row.get("max_price")), "modal_price": _num(row.get("modal_price")),
        "unit": "INR/quintal", "source": "data.gov.in"
    } for row in rows]

def _num(v):
    try: return float(str(v).replace(",", ""))
    except (TypeError, ValueError): return None

def import_csv_rows(rows):
    db = get_db()
    db.executemany("""INSERT INTO historical_market_prices
      (crop,state,district,market,price_date,min_price,max_price,modal_price,source)
      VALUES (:crop,:state,:district,:market,:date,:min_price,:max_price,:modal_price,:source)""", rows)
    db.commit()
