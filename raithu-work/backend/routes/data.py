from flask import Blueprint, request, jsonify, g, current_app  # If you see an import warning, ensure your virtual environment is activated and Flask is installed
from database import get_db
from utils.auth import login_required
from services.weather_service import get_weather
from services.market_service import latest_market_prices
from services.ai_service import answer_farmer
from ml.predictor import predict_price

data_bp = Blueprint("data", __name__)

@data_bp.get("/weather")
@login_required
def weather():
    place = request.args.get("location") or g.farmer["location"]
    try: return jsonify(weather=get_weather(place))
    except ValueError as e: return jsonify(error=str(e)), 404
    except Exception as e:
        current_app.logger.exception("Weather provider error")
        return jsonify(error="Weather service is temporarily unavailable. Please try again later."), 502

@data_bp.get("/market-prices")
@login_required
def market_prices():
    crop = request.args.get("crop", "Paddy")
    try:
        rows = latest_market_prices(crop, request.args.get("state"), request.args.get("district"), int(request.args.get("limit", 30)))
        return jsonify(prices=rows, source="data.gov.in", count=len(rows))
    except RuntimeError as e: return jsonify(error=str(e)), 503
    except Exception:
        current_app.logger.exception("Market data provider error")
        return jsonify(error="Market price service is temporarily unavailable."), 502

@data_bp.post("/predict")
@login_required
def predict():
    data = request.get_json(silent=True) or {}
    required = ["crop", "state", "district", "market"]
    if any(not str(data.get(k, "")).strip() for k in required):
        return jsonify(error="Crop, state, district and market are required."), 400
    try: horizon = int(data.get("horizon_days", 7))
    except (TypeError, ValueError): return jsonify(error="Prediction period must be a number of days."), 400
    if horizon not in (7, 14, 30): return jsonify(error="Choose a prediction period of 7, 14 or 30 days."), 400
    try:
        result = predict_price(*(str(data[k]).strip() for k in required), horizon)
        db = get_db()
        db.execute("INSERT INTO crop_predictions(farmer_id,crop,state,district,market,horizon_days,predicted_price,model_version) VALUES(?,?,?,?,?,?,?,?)",
          (g.farmer["id"], data["crop"],data["state"],data["district"],data["market"],horizon,result["predicted_price"],result["model_version"]))
        db.commit()
        return jsonify(prediction=result, label="ML prediction; not a guaranteed market price")
    except FileNotFoundError as e: return jsonify(error=str(e)), 503
    except Exception:
        current_app.logger.exception("Prediction error")
        return jsonify(error="Prediction failed. Check the dataset and trained model."), 500

@data_bp.post("/chat")
@login_required
def chat():
    data = request.get_json(silent=True) or {}
    question = str(data.get("message", "")).strip()
    if not question or len(question) > 4000: return jsonify(error="Enter a question (maximum 4,000 characters)."), 400
    try:
        answer = answer_farmer(question, g.farmer["language"], g.farmer["name"])
        db = get_db()
        db.executemany("INSERT INTO chat_history(farmer_id,role,message) VALUES(?,?,?)",
          [(g.farmer["id"], "user", question), (g.farmer["id"], "assistant", answer)])
        db.commit()
        return jsonify(answer=answer)
    except RuntimeError as e: return jsonify(error=str(e)), 503
    except Exception:
        current_app.logger.exception("AI provider error")
        return jsonify(error="AI assistant is temporarily unavailable."), 502
