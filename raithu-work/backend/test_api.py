"""Basic local smoke test. Run with: python test_api.py (Flask installed)."""
import tempfile
from pathlib import Path
from app import app
from database import init_db

with tempfile.TemporaryDirectory() as tmp:
    app.config.update(TESTING=True, SECRET_KEY="test-secret", DATABASE=str(Path(tmp) / "test.db"))
    init_db(app)
    client = app.test_client()
    assert client.get("/api/health").status_code == 200
    assert client.get("/api/profile").status_code == 401
    response = client.post("/api/register", json={
        "name": "Test Farmer", "email": "test@example.com", "mobile": "9876543210",
        "password": "test-password-123", "location": "Amalapuram", "language": "te"
    })
    assert response.status_code == 201, response.get_json()
    assert client.get("/api/profile").status_code == 200
    assert client.put("/api/profile", json={"name": "Updated Farmer", "mobile": "9876543210", "location": "Konaseema", "language": "te"}).status_code == 200
    assert client.post("/api/logout", json={}).status_code == 200
    assert client.get("/api/profile").status_code == 401
print("Basic API smoke tests passed.")
