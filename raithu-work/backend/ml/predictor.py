from pathlib import Path
import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

MODEL_PATH = Path(__file__).resolve().parent / "price_model.joblib"
DATA_PATH = Path(__file__).resolve().parent.parent / "datasets" / "historical_prices.csv"
CATEGORICAL = ["crop", "state", "district", "market", "month"]


def train_model(csv_path=DATA_PATH):
    """Train only from a real historical mandi dataset supplied by the project owner."""
    df = pd.read_csv(csv_path)
    required = {"crop", "state", "district", "market", "date", "modal_price"}
    missing = required - set(df.columns)
    if missing:
        raise ValueError("Dataset missing columns: " + ", ".join(sorted(missing)))
    df = df.dropna(subset=list(required)).copy()
    df["date"] = pd.to_datetime(df["date"], errors="coerce")
    df["modal_price"] = pd.to_numeric(df["modal_price"], errors="coerce")
    df = df.dropna(subset=["date", "modal_price"])
    df = df[df["modal_price"] > 0]
    if len(df) < 50:
        raise ValueError("At least 50 valid historical price records are required to train this starter model.")
    df["month"] = df["date"].dt.month.astype(str)
    X = df[CATEGORICAL]
    y = df["modal_price"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    prep = ColumnTransformer([("categorical", OneHotEncoder(handle_unknown="ignore"), CATEGORICAL)])
    model = Pipeline([("prep", prep), ("regressor", RandomForestRegressor(n_estimators=250, random_state=42, min_samples_leaf=2))])
    model.fit(X_train, y_train)
    mae = float(mean_absolute_error(y_test, model.predict(X_test)))
    joblib.dump({"model": model, "mae": mae, "rows": int(len(df)), "version": "rf-1"}, MODEL_PATH)
    return {"rows": int(len(df)), "mae_rupees_per_quintal": round(mae, 2), "model_path": str(MODEL_PATH)}


def predict_price(crop, state, district, market, horizon_days):
    if not MODEL_PATH.exists():
        raise FileNotFoundError("No trained model exists. Add a real historical_prices.csv dataset and run python train_model.py first.")
    bundle = joblib.load(MODEL_PATH)
    month = str((pd.Timestamp.today() + pd.Timedelta(days=horizon_days)).month)
    row = pd.DataFrame([{"crop": crop, "state": state, "district": district, "market": market, "month": month}])
    value = float(bundle["model"].predict(row)[0])
    mae = float(bundle["mae"])
    return {"predicted_price": round(value, 2), "unit": "INR/quintal", "mae": round(mae, 2),
            "indicative_error_range": [round(max(0, value-mae), 2), round(value+mae, 2)],
            "model_version": bundle["version"], "training_rows": bundle["rows"],
            "prediction_for_days_ahead": horizon_days}
