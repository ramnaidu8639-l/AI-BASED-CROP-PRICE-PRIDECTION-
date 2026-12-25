import json
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from flask import current_app

def answer_farmer(question, language, farmer_name):
    key = current_app.config.get("AI_API_KEY")
    if not key:
        raise RuntimeError("AI chatbot is not configured. Add AI_API_KEY to backend/.env.")
    base = current_app.config.get("AI_BASE_URL", "https://api.openai.com/v1").rstrip("/")
    model = current_app.config.get("AI_MODEL", "gpt-4o-mini")
    system = ("You are Raithu Mitra, a careful agricultural information assistant for Indian farmers. "
      f"Address the farmer as {farmer_name}. Reply in language code {language}. "
      "Never invent live mandi prices, weather observations, government schemes, or pesticide dosages. "
      "Clearly say when reliable local data is not connected. Give practical, cautious advice.")
    payload = json.dumps({"model": model, "messages": [
        {"role": "system", "content": system}, {"role": "user", "content": question}
    ], "temperature": 0.3}).encode("utf-8")
    request = Request(f"{base}/chat/completions", data=payload, headers={
        "Authorization": f"Bearer {key}", "Content-Type": "application/json"
    })
    try:
        with urlopen(request, timeout=45) as response:
            result = json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        raise RuntimeError(f"AI API request failed with status {exc.code}") from exc
    except URLError as exc:
        raise RuntimeError("Could not connect to the AI API") from exc
    return result["choices"][0]["message"]["content"]
