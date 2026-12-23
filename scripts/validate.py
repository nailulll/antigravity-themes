#!/usr/bin/env python3
"""Zero-dependency validator for Antigravity theme plugins in ./plugins."""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLUGINS_DIR = ROOT / "plugins"

CORE_SEEDS = {"background", "foreground", "primary", "primaryForeground", "codeForeground"}
EXTRA_SEEDS = {
    "sidebar",
    "card",
    "homeGlow",
    "border",
    "cardBorder",
    "link",
    "success",
    "warning",
    "error",
    "sidebarStrong",
    "cardStrong",
    "borderStrong",
    "cardBorderStrong",
}
HEX_OPAQUE = re.compile(r"^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$")
HEX_ALPHA = re.compile(r"^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$")

RESERVED_BOTH = {"Default", "Catppuccin", "Everforest", "Gruvbox Material"}
RESERVED_LIGHT = {"Default Light", "Legacy Light", "One Light", "Solarized Light"}
RESERVED_DARK = {
    "Default Dark",
    "Legacy Dark",
    "Dracula",
    "Monokai",
    "Nord",
    "One Dark Pro",
    "Solarized Dark",
    "Tokyo Night",
    "Vesper",
}

MAX_THEME_BYTES = 64 * 1024
MAX_THEMES_PER_PLUGIN = 32
MAX_SVG_BYTES = 512 * 1024
MAX_RASTER_BYTES = 4 * 1024 * 1024
RASTER_EXTS = {".webp", ".png", ".jpg", ".jpeg"}


def strip_jsonc(text: str) -> str:
    """Remove // and /* */ comments outside strings and trailing commas."""
    result: list[str] = []
    i = 0
    n = len(text)
    in_str = False
    while i < n:
        ch = text[i]
        if in_str:
            result.append(ch)
            if ch == "\\" and i + 1 < n:
                result.append(text[i + 1])
                i += 2
                continue
            if ch == '"':
                in_str = False
            i += 1
        elif ch == '"':
            in_str = True
            result.append(ch)
            i += 1
        elif ch == "/" and i + 1 < n and text[i + 1] == "/":
            i += 2
            while i < n and text[i] != "\n":
                i += 1
        elif ch == "/" and i + 1 < n and text[i + 1] == "*":
            i += 2
            while i + 1 < n and not (text[i] == "*" and text[i + 1] == "/"):
                i += 1
            i += 2
        else:
            result.append(ch)
            i += 1
    cleaned = "".join(result)
    return re.sub(r",(\s*[}\]])", r"\1", cleaned)


def load_jsonc(path: Path) -> dict:
    return json.loads(strip_jsonc(path.read_text(encoding="utf-8")))


def check_contained_file(plugin_dir: Path, rel_path: str, errors: list[str], ctx: str) -> Path | None:
    if not isinstance(rel_path, str) or not rel_path:
        errors.append(f"{ctx}: asset path must be a non-empty string")
        return None
    if rel_path.startswith(("http://", "https://", "data:", "/")) or Path(rel_path).is_absolute():
        errors.append(f"{ctx}: path must be relative inside plugin directory ({rel_path})")
        return None
    resolved = (plugin_dir / rel_path).resolve()
    try:
        resolved.relative_to(plugin_dir.resolve())
    except ValueError:
        errors.append(f"{ctx}: path escapes plugin directory ({rel_path})")
        return None
    if not resolved.is_file():
        errors.append(f"{ctx}: referenced file not found ({rel_path})")
        return None
    return resolved


def validate_svg(path: Path, errors: list[str], ctx: str) -> None:
    size = path.stat().st_size
    if size > MAX_SVG_BYTES:
        errors.append(f"{ctx}: SVG exceeds 512 KiB ({size} bytes)")
    raw = path.read_text(encoding="utf-8")
    if "<!DOCTYPE" in raw.upper():
        errors.append(f"{ctx}: SVG must not contain a DOCTYPE declaration")
    try:
        root = ET.fromstring(raw)
    except ET.ParseError as exc:
        errors.append(f"{ctx}: invalid SVG XML ({exc})")
        return
    if root.tag != "{http://www.w3.org/2000/svg}svg":
        errors.append(f"{ctx}: root tag must be <svg xmlns=\"http://www.w3.org/2000/svg\">, got {root.tag}")


def validate_plugin(plugin_dir: Path, seen_names: dict[str, str], errors: list[str]) -> None:
    manifest_path = plugin_dir / "plugin.json"
    if not manifest_path.is_file():
        errors.append(f"{plugin_dir.name}: missing plugin.json")
        return

    try:
        manifest = load_jsonc(manifest_path)
    except Exception as exc:
        errors.append(f"{plugin_dir.name}/plugin.json: invalid JSONC ({exc})")
        return

    name = manifest.get("name") or plugin_dir.name
    if not isinstance(name, str) or not re.fullmatch(r"[a-z0-9][a-z0-9-]*", name):
        errors.append(f"{plugin_dir.name}/plugin.json: 'name' should be lowercase kebab-case ({name!r})")
    elif name in seen_names:
        errors.append(f"{plugin_dir.name}/plugin.json: duplicate name '{name}' (already used by {seen_names[name]})")
    else:
        seen_names[name] = plugin_dir.name

    logo = manifest.get("logo")
    if logo:
        logo_file = check_contained_file(plugin_dir, logo, errors, f"{plugin_dir.name}/plugin.json logo")
        if logo_file and logo_file.suffix.lower() == ".svg":
            validate_svg(logo_file, errors, f"{plugin_dir.name}/{logo}")

    themes_dir = plugin_dir / "themes"
    if not themes_dir.is_dir():
        errors.append(f"{plugin_dir.name}: missing themes/ directory")
        return

    theme_files = sorted(themes_dir.glob("*.json"))
    if not theme_files:
        errors.append(f"{plugin_dir.name}: no theme JSON files found in themes/")
        return
    if len(theme_files) > MAX_THEMES_PER_PLUGIN:
        errors.append(f"{plugin_dir.name}: exceeds {MAX_THEMES_PER_PLUGIN} themes ({len(theme_files)})")

    seen_ids: set[str] = set()
    for tf in theme_files:
        ctx = f"{plugin_dir.name}/themes/{tf.name}"
        size = tf.stat().st_size
        if size > MAX_THEME_BYTES:
            errors.append(f"{ctx}: exceeds 64 KiB ({size} bytes)")
        try:
            data = load_jsonc(tf)
        except Exception as exc:
            errors.append(f"{ctx}: invalid JSONC ({exc})")
            continue

        theme_id = data.get("id") or tf.stem
        if theme_id in seen_ids:
            errors.append(f"{ctx}: duplicate theme id '{theme_id}'")
        seen_ids.add(theme_id)

        mode = str(data.get("mode", "dark")).lower()
        if mode not in {"dark", "light"}:
            errors.append(f"{ctx}: invalid mode '{mode}' (expected 'dark' or 'light')")

        label = data.get("label") or theme_id
        reserved = RESERVED_BOTH | (RESERVED_LIGHT if mode == "light" else RESERVED_DARK)
        if label in reserved:
            errors.append(f"{ctx}: label '{label}' is reserved by a built-in {mode} theme")

        seeds = data.get("seeds")
        if not isinstance(seeds, dict):
            errors.append(f"{ctx}: 'seeds' must be an object")
        else:
            for key, val in seeds.items():
                if key in CORE_SEEDS:
                    if not isinstance(val, str) or not HEX_OPAQUE.match(val):
                        errors.append(f"{ctx}: core seed '{key}' must be opaque #rgb/#rrggbb ({val!r})")
                elif key in EXTRA_SEEDS:
                    if not isinstance(val, str) or not HEX_ALPHA.match(val):
                        errors.append(f"{ctx}: extra seed '{key}' must be #rgb/#rrggbb/#rrggbbaa ({val!r})")

        wallpapers = data.get("wallpapers", {})
        if wallpapers is not None:
            if not isinstance(wallpapers, dict):
                errors.append(f"{ctx}: 'wallpapers' must be an object")
            else:
                for surface, spec in wallpapers.items():
                    if surface not in {"home", "chat", "chatColumn"}:
                        errors.append(f"{ctx}: unknown wallpaper surface '{surface}'")
                        continue
                    if not isinstance(spec, dict):
                        errors.append(f"{ctx}: wallpapers.{surface} must be an object")
                        continue
                    src = spec.get("src")
                    asset = check_contained_file(plugin_dir, src, errors, f"{ctx} wallpapers.{surface}")
                    if asset:
                        ext = asset.suffix.lower()
                        if ext == ".svg":
                            validate_svg(asset, errors, f"{ctx} ({src})")
                        elif ext in RASTER_EXTS:
                            if asset.stat().st_size > MAX_RASTER_BYTES:
                                errors.append(f"{ctx} ({src}): raster asset exceeds 4 MiB")
                        else:
                            errors.append(f"{ctx} ({src}): unsupported wallpaper format '{ext}'")


def main() -> int:
    if not PLUGINS_DIR.is_dir():
        print("Error: plugins/ directory not found", file=sys.stderr)
        return 1

    errors: list[str] = []
    seen_names: dict[str, str] = {}
    plugin_dirs = sorted(p for p in PLUGINS_DIR.iterdir() if p.is_dir())

    if not plugin_dirs:
        print("Error: no plugins found in plugins/", file=sys.stderr)
        return 1

    for pdir in plugin_dirs:
        validate_plugin(pdir, seen_names, errors)

    if errors:
        print("Validation failed:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(f"Validated {len(plugin_dirs)} theme plugin(s): " + ", ".join(p.name for p in plugin_dirs))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
