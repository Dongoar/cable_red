from pathlib import Path
import json
import re
import requests

PRODUCT_URLS = {
    "6-1427200-4": "https://www.ds3comunicaciones.com/AMP/6-1427200-4.html",
    "1427254-4": "https://www.ds3comunicaciones.com/AMP/1427254-4.html",
    "219585-2": "https://www.ds3comunicaciones.com/AMP/219585-2.html",
    "1859218-2": "https://www.ds3comunicaciones.com/AMP/1859218-2.html",
    "1859381-2": "https://www.ds3comunicaciones.com/AMP/1859381-2.html",
}

PRICE_RE = re.compile(r"U\$\s*([0-9]+(?:\.[0-9]{2})?)", re.IGNORECASE)

def extract_price(html: str):
    m = PRICE_RE.search(html)
    if not m:
        return None
    return f"U$ {m.group(1)}"

def main():
    print("== Iniciando extracción de precios ==")

    out = {}
    for sku, url in PRODUCT_URLS.items():
        print(f"Fetching {sku} ...")
        r = requests.get(url, timeout=20)
        r.raise_for_status()
        price = extract_price(r.text)
        print("  Precio:", price)

        out[sku] = {
            "sku": sku,
            "viewUrl": url,
            "price": price or "U$ —"
        }

    # 👉 GUARDA SIEMPRE EN LA CARPETA RAÍZ (cisco/)
    out_path = Path(__file__).resolve().parents[1] / "products_prices.json"

    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

    print("OK -> generado:", out_path)

if __name__ == "__main__":
    main()
