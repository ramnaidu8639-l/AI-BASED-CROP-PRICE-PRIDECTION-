import hashlib
import hmac
import re
import secrets
from flask import Blueprint, request, jsonify, session, g
from database import get_db, insert_farmer
from utils.auth import login_required

auth_bp = Blueprint("auth", __name__)


def generate_password_hash(password):
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000)
    return f"pbkdf2_sha256${salt}${digest.hex()}"


def check_password_hash(password_hash, password):
    try:
        algorithm, salt, digest = password_hash.split("$", 2)
        if algorithm != "pbkdf2_sha256":
            return False
        candidate = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000).hex()
        return hmac.compare_digest(candidate, digest)
    except (AttributeError, ValueError):
        return False

@auth_bp.post("/register")
def register():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    mobile = str(data.get("mobile", "")).strip()
    password = str(data.get("password", ""))
    location = str(data.get("location", "")).strip()
    language = str(data.get("language", "en"))
    if not name or len(name) > 80: return jsonify(error="Enter a name (maximum 80 characters)."), 400
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email): return jsonify(error="Enter a valid email address."), 400
    if not re.fullmatch(r"[0-9+() -]{8,20}", mobile): return jsonify(error="Enter a valid mobile number."), 400
    if len(password) < 8: return jsonify(error="Password must contain at least 8 characters."), 400
    if not location: return jsonify(error="Enter your village, town or district."), 400
    try:
        db = get_db()
        farmer_id = insert_farmer(name, email, generate_password_hash(password))
        db.execute("INSERT INTO farmer_profiles(farmer_id,mobile,location,language) VALUES(?,?,?,?)",
            (farmer_id,mobile,location,language))
        db.commit()
        session.clear(); session["farmer_id"] = farmer_id
        return jsonify(message="Account created successfully.", farmer=_public_farmer(farmer_id)), 201
    except Exception as exc:
        if "UNIQUE constraint failed" in str(exc) or "ORA-00001" in str(exc): return jsonify(error="An account with this email already exists."), 409
        raise

@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))
    row = get_db().execute("SELECT id,password_hash FROM farmers WHERE email=?", (email,)).fetchone()
    if not row or not check_password_hash(row["password_hash"], password):
        return jsonify(error="Email or password is incorrect."), 401
    session.clear(); session["farmer_id"] = row["id"]
    return jsonify(message="Login successful.", farmer=_public_farmer(row["id"]))

@auth_bp.post("/logout")
def logout():
    session.clear(); return jsonify(message="Logged out successfully.")

@auth_bp.get("/profile")
@login_required
def profile():
    return jsonify(farmer=dict(g.farmer))

@auth_bp.put("/profile")
@login_required
def update_profile():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", g.farmer["name"])).strip()
    mobile = str(data.get("mobile", g.farmer["mobile"])).strip()
    location = str(data.get("location", g.farmer["location"])).strip()
    language = str(data.get("language", g.farmer["language"]))
    if not name or not location: return jsonify(error="Name and location are required."), 400
    get_db().execute("UPDATE farmers SET name=? WHERE id=?", (name,g.farmer["id"]))
    get_db().execute("UPDATE farmer_profiles SET mobile=?,location=?,language=?,updated_at=CURRENT_TIMESTAMP WHERE farmer_id=?",
      (mobile,location,language,g.farmer["id"]))
    get_db().commit()
    return jsonify(message="Profile updated.", farmer=_public_farmer(g.farmer["id"]))

def _public_farmer(farmer_id):
    row = get_db().execute("SELECT f.id,f.name,f.email,p.mobile,p.location,p.language,f.created_at FROM farmers f JOIN farmer_profiles p ON p.farmer_id=f.id WHERE f.id=?", (farmer_id,)).fetchone()
    return dict(row)
