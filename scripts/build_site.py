#!/usr/bin/env python3
"""Build static GitHub Pages preview gallery into ./dist from ./site and ./plugins."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLUGINS_DIR = ROOT / "plugins"
SITE_DIR = ROOT / "site"
DIST_DIR = ROOT / "dist"


def build() -> None:
    if DIST_DIR.exists():
        shutil.rmtree(DIST_DIR)
    DIST_DIR.mkdir(parents=True)

    # Copy static site shell
    for item in SITE_DIR.iterdir():
        target = DIST_DIR / item.name
        if item.is_dir():
            shutil.copytree(item, target)
        else:
            shutil.copy2(item, target)

    # Build themes manifest and copy plugin assets
    catalog: list[dict] = []
    for pdir in sorted(p for p in PLUGINS_DIR.iterdir() if p.is_dir()):
        manifest_path = pdir / "plugin.json"
        if not manifest_path.is_file():
            continue
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        name = manifest.get("name") or pdir.name
        display_name = manifest.get("displayName") or name.replace("-", " ").title()
        description = manifest.get("description") or ""
        version = manifest.get("version") or "1.0.0"

        # Copy assets directory if present
        assets_src = pdir / "assets"
        if assets_src.is_dir():
            assets_dst = DIST_DIR / "plugins" / pdir.name / "assets"
            shutil.copytree(assets_src, assets_dst)

        logo_rel = manifest.get("logo")
        logo_url = f"plugins/{pdir.name}/{logo_rel}" if logo_rel and (pdir / logo_rel).is_file() else None

        modes: dict[str, dict] = {}
        themes_dir = pdir / "themes"
        if themes_dir.is_dir():
            for tf in sorted(themes_dir.glob("*.json")):
                data = json.loads(tf.read_text(encoding="utf-8"))
                mode = str(data.get("mode", "dark")).lower()
                raw_wp = data.get("wallpapers") or {}
                wallpapers: dict[str, dict] = {}
                for surface, spec in raw_wp.items():
                    if not isinstance(spec, dict) or not spec.get("src"):
                        continue
                    wallpapers[surface] = {
                        "src": f"plugins/{pdir.name}/{spec['src']}",
                        "rendering": spec.get("rendering", "auto"),
                        "opacity": spec.get("opacity", 1),
                    }
                modes[mode] = {
                    "id": data.get("id") or tf.stem,
                    "label": data.get("label") or display_name,
                    "mode": mode,
                    "seeds": data.get("seeds") or {},
                    "syntax": data.get("syntax") or {},
                    "wallpapers": wallpapers,
                }

        if modes:
            catalog.append(
                {
                    "name": name,
                    "folder": pdir.name,
                    "displayName": display_name,
                    "description": description,
                    "version": version,
                    "logo": logo_url,
                    "modes": modes,
                }
            )

    (DIST_DIR / "themes.json").write_text(
        json.dumps({"themes": catalog}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"Built preview site in {DIST_DIR} with {len(catalog)} theme(s).")


if __name__ == "__main__":
    build()
