#!/usr/bin/env python3
"""
Fetch 12 unique, landscape/near-square photography cover images from Pinterest
for Rocky Lens end-user blog articles (3 Pillars x 4 Articles).
Saves normalized JPEGs into public/images/articles/pin-<slug>.jpg
and records source attribution in docs/audit/pinterest-image-sources.json.
"""

import io
import json
import os
import sys
import time
import urllib.parse
import urllib.request

try:
    from PIL import Image
    HAS_PIL = True
except ImportError:
    HAS_PIL = False

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "public", "images", "articles")
MANIFEST_PATH = os.path.join(ROOT_DIR, "docs", "audit", "pinterest-image-sources.json")

ARTICLES = [
    {
        "slug": "so-sanh-chiet-suat-trong-kinh",
        "queries": [
            "eyeglasses optical lens close up horizontal photography",
            "clear eyeglasses frames minimalist desk photography",
            "eyeglasses macro lens optical aesthetic",
        ],
    },
    {
        "slug": "kiem-soat-can-thi-tre-em-myocontrol",
        "queries": [
            "child wearing glasses studying desk reading photography",
            "kid wearing eyeglasses school studying",
            "happy child glasses reading book",
        ],
    },
    {
        "slug": "cach-doc-don-kinh-can-vien-loan-sph-cyl-pd",
        "queries": [
            "optometrist eye exam phoropter glasses clinic",
            "optician measuring eyeglasses lens prescription",
            "eye exam optometry glasses clinic photography",
        ],
    },
    {
        "slug": "chon-trong-kinh-cho-gong-khoan-khong-vien-va-gong-manh",
        "queries": [
            "rimless eyeglasses minimalist eyewear photography",
            "thin wire frame eyeglasses aesthetic flat lay",
            "minimalist metal frame glasses aesthetic",
        ],
    },
    {
        "slug": "giai-phap-chong-anh-sang-xanh-uv420",
        "queries": [
            "working on laptop wearing glasses desk aesthetic",
            "blue light glasses computer workspace photography",
            "office worker wearing eyeglasses laptop",
        ],
    },
    {
        "slug": "cong-nghe-kinh-lai-xe-driveshield",
        "queries": [
            "night driving car headlights rain windshield photography",
            "driving car at night city lights windshield",
            "night road car headlights rain aesthetic",
        ],
    },
    {
        "slug": "co-che-hoat-dong-trong-doi-mau",
        "queries": [
            "transition sunglasses outdoor sunlight portrait eyewear",
            "woman wearing sunglasses sunny outdoor street photography",
            "tinted glasses outdoor sunlight fashion photography",
        ],
    },
    {
        "slug": "kinh-ram-can-va-trong-phan-cuc-polarized-di-nang",
        "queries": [
            "sunglasses driving car sunny road travel photography",
            "polarized sunglasses beach ocean sunlight eyewear",
            "driving sunglasses sunny day road trip",
        ],
    },
    {
        "slug": "khi-nao-nen-dung-kinh-da-trong",
        "queries": [
            "person wearing glasses reading book coffee lifestyle",
            "reading newspaper wearing eyeglasses cafe photography",
            "eyeglasses open book warm light photography",
        ],
    },
    {
        "slug": "huong-dan-ve-sinh-bao-quan-trong-kinh",
        "queries": [
            "cleaning eyeglasses microfiber cloth eyewear care",
            "eyeglasses case cloth minimalist flat lay",
            "glasses on wooden desk soft morning light",
        ],
    },
    {
        "slug": "moi-mat-khi-deo-kinh-moi-nguyen-nhan-va-cach-thich-nghi",
        "queries": [
            "person adjusting eyeglasses tired eyes desk",
            "taking off glasses resting eyes laptop",
            "woman wearing glasses relaxing cafe window",
        ],
    },
    {
        "slug": "bao-lau-nen-do-mat-va-thay-trong-kinh-mot-lan",
        "queries": [
            "optical shop eyeglasses display shelf optician",
            "eye chart optometry vision test glasses",
            "selecting eyeglasses frames optical store",
        ],
    },
]

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept": "application/json, text/javascript, */*; q=0.01",
    "X-Requested-With": "XMLHttpRequest",
    "X-Pinterest-PWS-Handler": "www/search/[scope].js",
}


def search_pinterest(query: str, page_size: int = 25):
    data = json.dumps({"options": {"query": query, "scope": "pins", "page_size": page_size}})
    url = "https://www.pinterest.com/resource/BaseSearchResource/get/?" + urllib.parse.urlencode(
        {"source_url": f"/search/pins/?q={urllib.parse.quote(query)}", "data": data}
    )
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        raw = resp.read().decode("utf-8", "ignore")
    obj = json.loads(raw)
    return obj.get("resource_response", {}).get("data", {}).get("results", [])


def score_candidate(pin: dict) -> tuple:
    imgs = pin.get("images") or {}
    img = imgs.get("1200x") or imgs.get("736x") or imgs.get("orig") or {}
    w = int(img.get("width") or 0)
    h = int(img.get("height") or 0)
    url = img.get("url") or ""
    if not url or w < 500 or h < 320:
        return (-1, None)
    ratio = w / max(1, h)
    # Prefer landscape (1.2 to 2.0) or near-square (>= 0.95)
    if ratio < 0.92 or ratio > 2.4:
        return (-1, None)
    # Prefer clean photography over text-heavy/infographic pins
    title = (pin.get("grid_title") or pin.get("description") or "").lower()
    if any(bad in title for bad in ("infographic", "chart", "quote", "meme", "template", "wallpaper text")):
        return (-1, None)
    # Score: ideal ratio ~1.5-1.77 + resolution bonus
    ratio_score = 100 - abs(ratio - 1.55) * 45
    res_score = min(40, w / 30)
    return (ratio_score + res_score, {"url": url, "width": w, "height": h, "pin_id": str(pin.get("id") or "")})


def download_image(url: str, dest_path: str):
    req = urllib.request.Request(url, headers={"User-Agent": HEADERS["User-Agent"], "Referer": "https://www.pinterest.com/"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        raw = resp.read()
    if HAS_PIL:
        im = Image.open(io.BytesIO(raw))
        if im.mode in ("RGBA", "P"):
            bg = Image.new("RGB", im.size, (255, 255, 255))
            if im.mode == "RGBA":
                bg.paste(im, mask=im.split()[3])
            else:
                bg.paste(im)
            im = bg
        elif im.mode != "RGB":
            im = im.convert("RGB")
        if im.width > 1280:
            new_h = int(im.height * (1280 / im.width))
            im = im.resize((1280, new_h), Image.Resampling.LANCZOS)
        im.save(dest_path, format="JPEG", quality=86, optimize=True)
        return im.width, im.height
    else:
        with open(dest_path, "wb") as f:
            f.write(raw)
        return 0, 0


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(MANIFEST_PATH), exist_ok=True)

    used_urls = set()
    used_pins = set()
    manifest = []

    for art in ARTICLES:
        slug = art["slug"]
        candidates = []
        used_query = ""
        for q in art["queries"]:
            try:
                results = search_pinterest(q, page_size=25)
            except Exception as exc:
                print(f"[WARN] Query failed ({q}): {exc}", file=sys.stderr)
                continue
            for pin in results:
                score, info = score_candidate(pin)
                if score > 0 and info["url"] not in used_urls and info["pin_id"] not in used_pins:
                    candidates.append((score, q, info))
            time.sleep(0.35)
            if len(candidates) >= 6:
                break

        candidates.sort(key=lambda x: x[0], reverse=True)
        chosen = None
        for score, q, info in candidates:
            dest_name = f"pin-{slug}.jpg"
            dest_path = os.path.join(OUT_DIR, dest_name)
            try:
                w, h = download_image(info["url"], dest_path)
                if os.path.getsize(dest_path) < 10_000:
                    continue
                chosen = {
                    "slug": slug,
                    "query": q,
                    "pinId": info["pin_id"],
                    "pinUrl": f"https://www.pinterest.com/pin/{info['pin_id']}/" if info["pin_id"] else "",
                    "imageUrl": info["url"],
                    "width": w or info["width"],
                    "height": h or info["height"],
                    "localPath": f"/images/articles/{dest_name}",
                }
                used_urls.add(info["url"])
                if info["pin_id"]:
                    used_pins.add(info["pin_id"])
                used_query = q
                break
            except Exception as exc:
                print(f"[WARN] Download failed for {info['url']}: {exc}", file=sys.stderr)

        if not chosen:
            print(f"[ERROR] No suitable Pinterest landscape image found for {slug}", file=sys.stderr)
            sys.exit(1)

        manifest.append(chosen)
        print(f"[OK] {slug} -> {chosen['localPath']} ({chosen['width']}x{chosen['height']}) via '{used_query}'")

    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    print(f"\n[DONE] Saved {len(manifest)} Pinterest covers + manifest -> {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
