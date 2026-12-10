#!/usr/bin/env python3
"""
Fetch 30 unique, landscape/near-square photography cover images from Pinterest
for the 30 additional Rocky Lens end-user blog articles (3 Pillars x 10 new).
Saves WebP-compressed covers into public/images/articles/pin-<slug>.webp
and appends attribution to docs/audit/pinterest-image-sources.json.
"""

import io
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from PIL import Image, ImageOps

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "public", "images", "articles")
MANIFEST_PATH = os.path.join(ROOT_DIR, "docs", "audit", "pinterest-image-sources.json")

NEW_ARTICLES = [
    {"slug": "phan-biet-trong-cau-va-trong-phi-cau-aspheric", "queries": ["optical glass lens refraction light photography", "eyeglasses lens reflection close up"]},
    {"slug": "chi-so-abbe-la-gi-tai-sao-anh-huong-do-sac-net", "queries": ["clear eyeglasses on book sharp focus photography", "prism light refraction optical lens"]},
    {"slug": "trong-kinh-160-mr8-la-gi-uu-diem-cho-gong-khoan", "queries": ["minimalist rimless glasses titanium eyewear", "frameless eyeglasses desk flatlay"]},
    {"slug": "do-loan-thi-la-gi-cach-chon-trong-cho-nguoi-loan-cao", "queries": ["city street lights bokeh night glasses view", "night road lights vision astigmatism"]},
    {"slug": "can-lech-hai-mat-chon-trong-kinh-nhu-the-nao", "queries": ["optometry eye test chart glasses exam", "optician checking eyeglasses prescription"]},
    {"slug": "kinh-can-nang-tren-6-do-chon-trong-167-hay-174", "queries": ["thin eyeglasses profile side view eyewear", "sleek lightweight eyeglasses wooden table"]},
    {"slug": "khoang-cach-dong-tu-pd-sai-lech-anh-huong-ra-sao", "queries": ["optometrist measuring pupillary distance glasses", "optical fitting glasses mirror store"]},
    {"slug": "trong-kinh-polycarbonate-159-co-ben-khong-ai-nen-dung", "queries": ["sporty teenager wearing glasses outdoor active", "durable eyeglasses active lifestyle"]},
    {"slug": "vien-thi-va-lao-thi-khac-nhau-the-nao-khi-cat-kinh", "queries": ["reading book with eyeglasses morning coffee", "mature person reading tablet wearing glasses"]},
    {"slug": "cong-nghe-phay-freeform-4k-trong-lab-rx-la-gi", "queries": ["optical laboratory lens edging precision machine", "precision optical lens manufacturing"]},
    {"slug": "phan-biet-bluecut-uv420-va-bluecontrol-chon-loai-nao", "queries": ["laptop monitor glasses office desk aesthetic", "person wearing blue light glasses dual monitor"]},
    {"slug": "trong-kinh-chong-moi-dieu-tiet-digital-relax-cho-ai", "queries": ["young professional working laptop cafe glasses", "student studying computer wearing eyeglasses"]},
    {"slug": "lop-phu-nano-shmc-la-gi-tac-dung-chong-choi-truot-nuoc", "queries": ["water droplets on glass lens macro photography", "raindrops eyeglasses clear vision"]},
    {"slug": "trong-kinh-khu-buc-xa-emi-la-gi-co-can-thiet-khong", "queries": ["clean modern workspace computer monitor glasses", "minimalist tech desk eyeglasses keyboard"]},
    {"slug": "so-sanh-trong-doi-mau-khoi-tra-va-xanh-sapphire", "queries": ["stylish tinted sunglasses outdoor portrait", "fashion eyewear colored lenses sunlight"]},
    {"slug": "di-xe-may-ban-dem-troi-mua-chon-trong-kinh-nao-an-toan", "queries": ["rainy night street city lights windshield", "evening traffic lights rain bokeh"]},
    {"slug": "chong-tia-uv400-va-uv420-bao-ve-mat-ngoai-troi-ra-sao", "queries": ["sunny outdoor hike sunglasses mountain light", "sunlight portrait wearing protective eyewear"]},
    {"slug": "trong-kinh-hai-trong-invisible-la-gi-uu-nhuoc-diem", "queries": ["senior man wearing glasses smiling reading", "classic eyeglasses notebook pen desk"]},
    {"slug": "designer-nhiep-anh-chon-trong-kinh-khong-am-vang", "queries": ["graphic designer color palette monitor wearing glasses", "photographer editing monitor wearing eyeglasses"]},
    {"slug": "hoc-sinh-thieu-nien-choi-the-thao-nen-deo-trong-kinh-gi", "queries": ["teenager basketball outdoor wearing sports glasses", "student running park wearing eyeglasses"]},
    {"slug": "kinh-nghiem-cat-kinh-can-lan-dau-khong-bi-chat-song-mui", "queries": ["trying on eyeglasses mirror optical boutique", "selecting glasses frame optician shop"]},
    {"slug": "cach-chon-gong-kinh-phu-hop-do-can-cao-che-vien-day", "queries": ["thick acetate eyeglasses frame aesthetic", "round tortoise shell glasses flatlay"]},
    {"slug": "kinh-bi-tuot-song-mui-dau-vanh-tai-cach-chinh-tai-nha", "queries": ["adjusting eyeglasses nose pads frame", "person pushing up glasses smiling portrait"]},
    {"slug": "deo-kinh-bi-hap-hoi-khi-deo-khau-trang-cach-khac-phuc", "queries": ["hot coffee steam eyeglasses morning cafe", "warm tea cup eyeglasses table"]},
    {"slug": "tre-em-bao-nhieu-tuoi-nen-do-mat-dinh-ky-phong-can-thi", "queries": ["child eye exam pediatric optometrist clinic", "kid reading bright room desk lamp"]},
    {"slug": "thoi-quen-20-20-20-va-anh-sang-ban-hoc-bao-ve-mat", "queries": ["looking out window resting eyes desk plant", "bright natural light study desk eyeglasses"]},
    {"slug": "cach-phan-biet-trong-kinh-chinh-hang-co-vach-khac-laser", "queries": ["luxury eyeglasses packaging box warranty card", "optician inspecting lens under light"]},
    {"slug": "sau-40-tuoi-bi-mo-khi-doc-gan-nen-dung-kinh-gi", "queries": ["middle aged woman reading book glasses home", "reading menu glasses restaurant warm light"]},
    {"slug": "cach-bao-quan-kinh-trong-doi-mau-giu-do-nhay-sang-lau", "queries": ["sunglasses hard case leather pouch flatlay", "folding sunglasses on wooden table"]},
    {"slug": "deo-kinh-can-khi-boi-loi-hay-chay-bo-nhung-luu-y-can-biet", "queries": ["runner wearing sports sunglasses morning road", "cycling sunglasses sunny road outdoor"]},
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
    if not url or w < 480 or h < 300:
        return (-1, None)
    ratio = w / max(1, h)
    if ratio < 0.90 or ratio > 2.4:
        return (-1, None)
    title = (pin.get("grid_title") or pin.get("description") or "").lower()
    if any(bad in title for bad in ("infographic", "chart", "quote", "meme", "template", "wallpaper text", "vector", "clipart")):
        return (-1, None)
    ratio_score = 100 - abs(ratio - 1.55) * 45
    res_score = min(40, w / 30)
    return (ratio_score + res_score, {"url": url, "width": w, "height": h, "pin_id": str(pin.get("id") or "")})


def download_webp(url: str, dest_path: str):
    req = urllib.request.Request(url, headers={"User-Agent": HEADERS["User-Agent"], "Referer": "https://www.pinterest.com/"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        raw = resp.read()
    im = Image.open(io.BytesIO(raw))
    im = ImageOps.exif_transpose(im)
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGB")
    if im.width > 960:
        new_h = int(im.height * (960 / im.width))
        im = im.resize((960, new_h), Image.Resampling.LANCZOS)
    im.save(dest_path, format="WEBP", quality=80, method=6)
    return im.width, im.height


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    existing_manifest = []
    if os.path.exists(MANIFEST_PATH):
        existing_manifest = json.load(open(MANIFEST_PATH, encoding="utf-8"))

    by_slug = {item["slug"]: item for item in existing_manifest}
    used_urls = {item.get("imageUrl") for item in existing_manifest if item.get("imageUrl")}
    used_pins = {item.get("pinId") for item in existing_manifest if item.get("pinId")}

    for art in NEW_ARTICLES:
        slug = art["slug"]
        dest_name = f"pin-{slug}.webp"
        dest_path = os.path.join(OUT_DIR, dest_name)
        if slug in by_slug and os.path.exists(dest_path) and os.path.getsize(dest_path) > 10_000:
            print(f"[SKIP] {slug} already exists")
            continue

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
            time.sleep(0.25)
            if len(candidates) >= 6:
                break

        candidates.sort(key=lambda x: x[0], reverse=True)
        chosen = None
        for _, q, info in candidates:
            try:
                w, h = download_webp(info["url"], dest_path)
                sz = os.path.getsize(dest_path)
                if sz < 10_000:
                    continue
                chosen = {
                    "slug": slug,
                    "query": q,
                    "pinId": info["pin_id"],
                    "pinUrl": f"https://www.pinterest.com/pin/{info['pin_id']}/" if info["pin_id"] else "",
                    "imageUrl": info["url"],
                    "width": w,
                    "height": h,
                    "sizeKB": round(sz / 1024, 1),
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
            print(f"[ERROR] No suitable Pinterest image found for {slug}", file=sys.stderr)
            sys.exit(1)

        by_slug[slug] = chosen
        print(f"[OK] {slug} -> {chosen['localPath']} ({chosen['width']}x{chosen['height']}, {chosen['sizeKB']} KB) via '{used_query}'")

    ordered = list(by_slug.values())
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(ordered, f, ensure_ascii=False, indent=2)
    print(f"\n[DONE] Total manifest covers: {len(ordered)} -> {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
