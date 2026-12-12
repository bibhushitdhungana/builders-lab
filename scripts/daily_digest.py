"""Runs every morning on GitHub Actions. Saves Kathmandu weather + top tech news to days/day-19/digest.json."""
import json
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "days" / "day-19" / "digest.json"


def get(url):
    with urllib.request.urlopen(url, timeout=20) as r:
        return json.load(r)


def main():
    digest = {"generated": datetime.now(timezone.utc).isoformat(), "weather": None, "news": []}
    try:
        w = get("https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.324"
                "&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max"
                "&timezone=Asia/Kathmandu&forecast_days=1")
        digest["weather"] = {
            "now": w["current"]["temperature_2m"], "code": w["current"]["weather_code"],
            "max": w["daily"]["temperature_2m_max"][0], "min": w["daily"]["temperature_2m_min"][0],
            "rain": w["daily"]["precipitation_probability_max"][0],
        }
    except Exception as e:
        print("weather failed:", e)
    try:
        ids = get("https://hacker-news.firebaseio.com/v0/topstories.json")[:8]
        for i in ids:
            s = get(f"https://hacker-news.firebaseio.com/v0/item/{i}.json")
            digest["news"].append({"title": s.get("title"), "url": s.get("url") or f"https://news.ycombinator.com/item?id={i}", "score": s.get("score")})
    except Exception as e:
        print("news failed:", e)
    OUT.write_text(json.dumps(digest, indent=2))
    print("saved", OUT)


if __name__ == "__main__":
    main()
