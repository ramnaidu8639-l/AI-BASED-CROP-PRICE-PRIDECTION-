from functools import wraps
from flask import session, jsonify, g
from database import get_db

def login_required(fn):
    @wraps(fn)
    def wrapped(*args, **kwargs):
        farmer_id = session.get("farmer_id")
        if not farmer_id:
            return jsonify({"error": "Please log in to continue."}), 401
        farmer = get_db().execute(
            "SELECT f.id,f.name,f.email,p.mobile,p.location,p.language,f.created_at FROM farmers f JOIN farmer_profiles p ON p.farmer_id=f.id WHERE f.id=?",
            (farmer_id,)
        ).fetchone()
        if not farmer:
            session.clear()
            return jsonify({"error": "Account not found. Please log in again."}), 401
        g.farmer = farmer
        return fn(*args, **kwargs)
    return wrapped
