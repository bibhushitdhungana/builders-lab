"""Runs every 6 hours on GitHub Actions. Records USD->NPR rate and Bitcoin price into days/day-20/history.json."""
import json
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "days" / "day-20" / "history.json"
MAX_POINTS = 400


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "builders-lab-price-watch"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)


def main():
    history = json.loads(OUT.read_text()) if OUT.exists() else []
    point = {"t": datetime.now(timezone.utc).isoformat()}
    try:
        point["usd_npr"] = round(get("https://open.er-api.com/v6/latest/USD")["rates"]["NPR"], 3)
    except Exception as e:
        print("rate failed:", e)
    try:
        point["btc_usd"] = get("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd")["bitcoin"]["usd"]
    except Exception as e:
        print("btc failed:", e)
    if len(point) > 1:
        history.append(point)
    OUT.write_text(json.dumps(history[-MAX_POINTS:], indent=1))
    print(point)


if __name__ == "__main__":
    main()
