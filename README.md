# Antigravity Themes

A community collection of custom UI theme plugins for **Google Antigravity** — each packaged as a standalone plugin under `plugins/` so you can install only the themes you like.

## Available Themes

| Theme | Folder | Modes | Style |
| --- | --- | --- | --- |
| **Starbit Odyssey** | `plugins/starbit-odyssey` | Dark & Light | Retro pixel-art space with animated SVG wallpapers across Home, Chat, and reading-column star-chart rails |
| **Event Horizon** | `plugins/event-horizon` | Dark & Light | Retro pixel-art black hole with animated accretion disks, gravitationally lensed SVG wallpapers, soft borders, and time-dilation chat rails |

## Installation

Each folder inside `plugins/` is an independent Antigravity plugin. Copy the theme folder(s) you want into your global Antigravity plugins directory:

- **Windows:** `%USERPROFILE%\.gemini\config\plugins\`
- **macOS / Linux:** `~/.gemini/config/plugins/`

### Clone and copy

**Windows (PowerShell):**

```powershell
git clone https://github.com/<your-username>/antigravity-themes.git
$target = "$env:USERPROFILE\.gemini\config\plugins"
New-Item -ItemType Directory -Force -Path $target | Out-Null

# Copy one theme or both:
Copy-Item -Recurse -Force ".\antigravity-themes\plugins\starbit-odyssey" $target
Copy-Item -Recurse -Force ".\antigravity-themes\plugins\event-horizon" $target
```

**macOS / Linux:**

```bash
git clone https://github.com/<your-username>/antigravity-themes.git
mkdir -p ~/.gemini/config/plugins

# Copy one theme or both:
cp -r antigravity-themes/plugins/starbit-odyssey ~/.gemini/config/plugins/
cp -r antigravity-themes/plugins/event-horizon ~/.gemini/config/plugins/
```

Make sure each plugin directory contains `plugin.json` directly inside it (for example: `~/.gemini/config/plugins/event-horizon/plugin.json`).

### Apply a theme

1. Open Antigravity (refresh or restart if the newly copied theme does not appear immediately).
2. Go to **Settings > Appearance > Preset** (or open the plugin page under **Plugins / Customizations**).
3. Select the theme and click **Apply**.

To revert anytime, switch back to `Default` under **Settings > Appearance > Preset**.

## Repository Structure

```text
antigravity-themes/
├── plugins/
│   ├── starbit-odyssey/
│   │   ├── plugin.json
│   │   ├── themes/
│   │   └── assets/
│   └── event-horizon/
│       ├── plugin.json
│       ├── themes/
│       └── assets/
├── scripts/
│   └── validate.py
├── .github/workflows/
│   └── validate.yml
├── CONTRIBUTING.md
└── LICENSE
```

## Contributing

New themes and improvements are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for the plugin structure, schema rules, SVG limits, and how to run the validator locally before opening a pull request.

## License

[MIT](LICENSE)
