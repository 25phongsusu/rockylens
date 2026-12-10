#!/usr/bin/env python3
"""
Convert heavy referenced PNG/JPG assets in public/ to optimized WebP variants
and update references in src/ and content/ (preserving all original files).
"""

import os
import re
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
TEXT_EXTS = (".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".css")
REF_PAT = re.compile(r'(["\'(])(/(?:images|uploads|assets)/[^"\')\s?#]+\.(?:png|jpg|jpeg))', re.IGNORECASE)

SKIP_PREFIXES = (
    "assets/og-banner",
    "assets/logo",
    "images/frames/",
    "images/articles/pin-",
)

BANNER_PREFIXES = (
    "images/banners/",
    "images/events/",
    "images/company/partner-",
    "images/company/t.",
)


def collect_referenced_paths():
    refs = set()
    for base in ("src", "content"):
        base_dir = os.path.join(ROOT, base)
        for root, _, files in os.walk(base_dir):
            for f in files:
                if not f.endswith(TEXT_EXTS):
                    continue
                txt = open(os.path.join(root, f), encoding="utf-8", errors="ignore").read()
                for _, path in REF_PAT.findall(txt):
                    refs.add(path.lstrip("/"))
    return sorted(refs)


def optimize_to_webp(rel_path):
    if any(rel_path.startswith(p) for p in SKIP_PREFIXES):
        return None
    src_file = os.path.join(PUB, rel_path.replace("/", os.sep))
    if not os.path.isfile(src_file):
        return None

    orig_size = os.path.getsize(src_file)
    if orig_size < 100 * 1024:
        return None

    max_dim = 1600 if any(rel_path.startswith(p) for p in BANNER_PREFIXES) else 1000
    webp_rel = os.path.splitext(rel_path)[0] + ".webp"
    webp_file = os.path.join(PUB, webp_rel.replace("/", os.sep))

    with Image.open(src_file) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
        if max(im.width, im.height) > max_dim:
            im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
        im.save(webp_file, "WEBP", quality=82, method=6)

    new_size = os.path.getsize(webp_file)
    if new_size >= orig_size * 0.85:
        return None

    return ("/" + rel_path, "/" + webp_rel, orig_size, new_size)


def rewrite_references(replacements):
    if not replacements:
        return 0
    mapping = {old: new for old, new, _, _ in replacements}
    changed_files = 0
    for base in ("src", "content"):
        base_dir = os.path.join(ROOT, base)
        for root, _, files in os.walk(base_dir):
            for f in files:
                if not f.endswith(TEXT_EXTS):
                    continue
                fpath = os.path.join(root, f)
                orig = open(fpath, encoding="utf-8", errors="ignore").read()
                updated = orig
                for old_p, new_p in mapping.items():
                    if old_p in updated:
                        updated = updated.replace(old_p, new_p)
                if updated != orig:
                    with open(fpath, "w", encoding="utf-8", newline="\n") as wf:
                        wf.write(updated)
                    changed_files += 1
    return changed_files


def main():
    refs = collect_referenced_paths()
    converted = []
    total_before = 0
    total_after = 0

    for rel in refs:
        res = optimize_to_webp(rel)
        if res:
            converted.append(res)
            total_before += res[2]
            total_after += res[3]

    changed = rewrite_references(converted)
    saved_mb = (total_before - total_after) / (1024 * 1024)
    pct = (1 - total_after / total_before) * 100 if total_before else 0

    print(f"[MEDIA OPTIMIZE] Converted {len(converted)} referenced images -> WebP")
    print(f"[MEDIA OPTIMIZE] Payload: {total_before/(1024*1024):.2f} MB -> {total_after/(1024*1024):.2f} MB (saved {saved_mb:.2f} MB / -{pct:.1f}%)")
    print(f"[MEDIA OPTIMIZE] Updated references in {changed} source/content files")
    for old_p, new_p, b, a in sorted(converted, key=lambda x: -(x[2] - x[3]))[:12]:
        print(f"  - {old_p} ({b/1024:.0f} KB) -> {new_p} ({a/1024:.0f} KB)")


if __name__ == "__main__":
    main()
