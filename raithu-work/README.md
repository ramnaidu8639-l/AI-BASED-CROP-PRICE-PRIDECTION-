# Raithu Mitra — frontend + Flask backend

This project now runs as a single Flask application: Flask serves the existing HTML/CSS/JavaScript frontend and exposes authenticated REST API endpoints.

## 1. Requirements
- Windows 10/11, VS Code and Python 3.10 or newer.
- Internet access for live weather and any configured external AI/market API.

## 2. Install and run (Windows PowerShell)
1. Extract the ZIP and open the `raithu-work` project folder in VS Code.
2. Open **Terminal → New Terminal**.
3. Create and activate a virtual environment:

```powershell
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, use Command Prompt terminal and run `venv\Scripts\activate.bat`.
4. Install packages:

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```
5. Copy `.env.example` to `.env` in the `backend` folder. Set a long random `FLASK_SECRET_KEY`. Add external API values only when you have them.
6. Start the server:

```powershell 
python app.py
```
7. Open **http://127.0.0.1:5000**. Do not open `index.html` directly or use Live Server for this integrated version. Flask serves both frontend and API on the same origin.

## 3. Implemented API
- `POST /api/register` — name, email, mobile, password, location, language.
- `POST /api/login` and `POST /api/logout` — server-side session authentication.
- `GET /api/profile` and `PUT /api/profile` — authenticated farmer profile.
- `GET /api/weather?location=...` — geocodes location and retrieves current conditions from Open-Meteo (no API key required).
- `GET /api/market-prices?crop=Paddy&state=Andhra%20Pradesh&district=...` — data.gov.in adapter, requires a valid API key and resource ID.
- `POST /api/predict` — trained scikit-learn model; deliberately returns HTTP 503 until a real dataset is provided and model trained.
- `POST /api/chat` — server-side OpenAI-compatible chat API; requires `AI_API_KEY` in `.env`.
- `GET /api/health` and `GET /api/status` — health/configuration checks.

## 4. Configure AI chatbot
In `backend/.env` set:

```env
AI_API_KEY=your_private_provider_key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

Restart Flask after editing `.env`. Never put this key in `script.js`, HTML, or a public repository. The key must be kept server-side. This backend does not provide a UI for entering secrets into the browser.

## 5. Configure official mandi prices
The market-price adapter is designed for a suitable daily commodity market dataset published through data.gov.in. Create an API key on the data.gov.in API portal and set both `DATA_GOV_API_KEY` and the exact `DATA_GOV_RESOURCE_ID` for the dataset whose field names match the adapter (commodity, state, district, market, arrival_date, min_price, max_price, modal_price). Government dataset schemas and access can change; confirm the selected resource's field names before relying on this integration. If the resource uses different field names, adjust `services/market_service.py` accordingly.

## 6. Train the ML model with genuine data
Put a CSV at `backend/datasets/historical_prices.csv` with these columns:

```csv
crop,state,district,market,date,modal_price
Paddy,Andhra Pradesh,Konaseema,Amalapuram,2025-01-15,2300
```

The line above is a format illustration only, not a recommended training observation. Replace it with real, verified historical records. The starter training script requires at least 50 valid rows; more data across dates, crops and markets is strongly recommended. Then, from the `backend` folder with the virtual environment active, run:

```powershell
python train_model.py
```

This trains a RandomForest regression pipeline and saves `backend/ml/price_model.joblib`. The endpoint returns a point estimate and the hold-out mean absolute error (MAE). The MAE is an evaluation metric, not a guaranteed prediction interval. Model quality depends on dataset quality, coverage and validation. This starter model uses crop, state, district, market and target-month categories; it is a baseline, not a production-grade time-series forecasting system.

## 7. Database: SQLite or Oracle Database

The project supports **Oracle Database** as well as SQLite. Tables are initialized automatically when the Flask app starts. Stored information includes farmer accounts (password hashes, never plain-text passwords), profile preferences, crop catalog, historical mandi prices, predictions and AI chat history.

### Use Oracle Database
1. Install or connect to an Oracle Database instance (for example Oracle Database Free / 23ai Free) and create a dedicated application schema/user.
2. In `backend/.env`, set:

```env
DATABASE_TYPE=oracle
ORACLE_USER=your_schema_username
ORACLE_PASSWORD=your_schema_password
ORACLE_DSN=your_host:1521/your_service_name
FLASK_SECRET_KEY=use-a-long-random-secret
COOKIE_SECURE=true
```

3. Install dependencies and run `python app.py`. The app uses the `python-oracledb` driver in Thin mode; a local Oracle Instant Client is not normally required. The database user needs permission to create tables and indexes in its own schema.
4. Keep `.env` private and out of GitHub. Do not put database credentials in JavaScript or HTML.

For local development without Oracle, set `DATABASE_TYPE=sqlite`; SQLite remains the default if `DATABASE_TYPE` is not set. Existing SQLite data is not automatically copied into Oracle. Use a controlled migration/export process if you already have user records. Back up your Oracle schema regularly.

The app uses Flask's signed session cookie; keep `FLASK_SECRET_KEY` private. Before production deployment, use HTTPS, CSRF protection appropriate to the deployment, login rate limiting, strict CORS, database backups and operational monitoring.

## 8. Notes / honest limitations
- Weather data is live when the external Open-Meteo service is reachable. Weather provider errors are reported rather than replaced with fabricated values.
- Market prices are unavailable until you configure a compatible data.gov.in resource.
- ML predictions are unavailable until you supply genuine historical data and train the model. No hard-coded price samples are used as predictions.
- AI chat is unavailable until a valid server-side AI key is configured.
- On the registration screen, the farmer can choose **Use my current location**. The browser asks permission; after approval, the app reverse-geocodes the coordinates into a village/district and suggests a supported language based on the detected Indian state (or browser language). The farmer can edit the location and language before registering. Location access requires HTTPS (or localhost) and can be denied; manual entry remains available.
- The language selection is saved to the farmer profile; the current frontend translates its supported navigation labels, while backend AI answers are instructed to use the selected language.
- This is a local development starter. Review and harden security before public deployment.
