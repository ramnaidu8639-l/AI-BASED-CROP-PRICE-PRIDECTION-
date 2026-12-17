from pathlib import Path
from importlib import import_module

try:
    flask = import_module("flask")
    Flask = flask.Flask
    jsonify = flask.jsonify
    send_from_directory = flask.send_from_directory
    CORS = import_module("flask_cors").CORS
except ImportError as exc:
    raise RuntimeError(
        "Missing Flask dependencies. Install them with: pip install flask flask-cors"
    ) from exc

BASE_DIR = Path(__file__).resolve().parent
try:
    dotenv = import_module("dotenv")
    dotenv.load_dotenv(BASE_DIR / ".env")
except ImportError:
    pass

from config import Config, PROJECT_DIR  # noqa: E402
from database import init_db, close_db  # noqa: E402
from routes.auth import auth_bp  # noqa: E402
from routes.data import data_bp  # noqa: E402

app = Flask(__name__, static_folder=str(PROJECT_DIR), static_url_path="")
app.config.from_object(Config)
CORS(app, supports_credentials=True, origins=[
    "http://127.0.0.1:5000", "http://localhost:5000",
    "http://127.0.0.1:5500", "http://localhost:5500"
])
app.teardown_appcontext(close_db)
app.register_blueprint(auth_bp, url_prefix="/api")
app.register_blueprint(data_bp, url_prefix="/api")

# Initialize tables at application startup so WSGI deployments also create the schema.
init_db(app)

@app.get("/")
def index():
    return send_from_directory(PROJECT_DIR, "index.html")

@app.get("/api/health")
def health():
    return jsonify(status="ok", service="Raithu Mitra API")

@app.get("/api/status")
def status():
    return jsonify(ai_configured=bool(app.config.get("AI_API_KEY")), ai_model=app.config.get("AI_MODEL"))

@app.errorhandler(413)
def too_large(_error):
    return jsonify(error="Request is too large."), 413

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
