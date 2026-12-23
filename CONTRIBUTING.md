# Contributing

Thanks for contributing to **Antigravity Themes**! Each theme lives as a standalone plugin under `plugins/<theme-dir>/`.

## Adding a New Theme

1. Fork this repository and create a new branch.
2. Add your plugin folder under `plugins/<kebab-case-name>/`:

   ```text
   plugins/<your-theme>/
   ├── plugin.json
   ├── themes/
   │   ├── <your-theme>-dark.json
   │   └── <your-theme>-light.json   # optional
   └── assets/
       ├── logo.svg                  # optional (recommended)
       └── *.svg                     # optional wallpapers
   ```

3. Validate everything locally:

   ```bash
   python scripts/validate.py
   ```

4. Test your theme locally by copying `plugins/<your-theme>` into your Antigravity plugins directory (`~/.gemini/config/plugins/` or `%USERPROFILE%\.gemini\config\plugins\`) and applying it in **Settings > Appearance > Preset**.
5. Open a pull request describing the theme (modes, palette style, and screenshots if helpful).

## Plugin & Theme Rules

### `plugin.json`
- Required `name` (lowercase `kebab-case`, unique across the entire repository).
- Recommended: `displayName`, `description`, `version`, and `logo` (relative path to `.svg`, `.png`, `.jpg`, `.jpeg`, or `.webp`).
- Avoid adding undocumented top-level fields — the loader silently drops them.

### `themes/<id>.json`
- File size `<= 64 KiB`, maximum `32` theme files per plugin.
- `mode` must be `"dark"` or `"light"`.
- `label` must not collide with reserved built-in preset names (`Default`, `Catppuccin`, `Everforest`, `Gruvbox Material`, `Default Light`, `Legacy Light`, `One Light`, `Solarized Light`, `Default Dark`, `Legacy Dark`, `Dracula`, `Monokai`, `Nord`, `One Dark Pro`, `Solarized Dark`, `Tokyo Night`, `Vesper`).
- Core `seeds` (`background`, `foreground`, `primary`, `primaryForeground`, `codeForeground`) must be opaque hex (`#rgb` or `#rrggbb`).
- Extra `seeds` (`sidebar`, `card`, `homeGlow`, `border`, `cardBorder`, `link`, `success`, `warning`, `error`, `sidebarStrong`, `cardStrong`, `borderStrong`, `cardBorderStrong`) accept `#rgb`, `#rrggbb`, or `#rrggbbaa`.
- Keep contrast accessible (WCAG AA: `>= 4.5:1` for body and primary-control text, `>= 3:1` for accents and code comments).

### Wallpapers (`assets/`)
- Supported formats: `.svg` (`<= 512 KiB`), `.webp`, `.png`, `.jpg`, `.jpeg` (`<= 4 MiB`). `.gif` is not supported.
- SVGs must be valid UTF-8 XML with an `<svg xmlns="http://www.w3.org/2000/svg">` root and no `<!DOCTYPE` declarations.
- SVGs render in secure image mode (`data:image/svg+xml,...`): no scripts or external subresources. Inline CSS `@keyframes` and `@media (prefers-reduced-motion: reduce)` are supported.
- All `src` paths must be relative and remain inside the plugin directory.

## Pull Request Checklist

- [ ] `python scripts/validate.py` passes with zero errors.
- [ ] Theme tested in Antigravity (both Dark and Light if paired).
- [ ] Readable text contrast across body text, cards, buttons, and inline code.
- [ ] Reduced motion respected if wallpapers are animated.
