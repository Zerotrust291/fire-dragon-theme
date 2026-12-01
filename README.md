# FIRE DRAGON - ALEX J

Revenge theme plugin source project.

## What it does
Registers one color theme through Revenge's `revenge.api.themes` API:
- Volcanic near-black backgrounds
- Blood-red active/brand accents
- Golden-fire headers and links
- Warm light text

## Important: build before installing
This ZIP contains the **plugin source project**, not a ready-to-sideload Revenge ZIP.
Revenge expects a compiled `index.js` at the path declared in `manifest.json`.
The `js/index.ts` source must be bundled with the official Revenge plugin template/build toolchain.

## Install after building
1. Build/package this plugin with the current official Revenge plugin template.
2. Confirm the packaged ZIP contains `manifest.json` and compiled `index.js` at its root.
3. In Revenge, use Settings → Revenge → Plugins to install the built ZIP or add a repository that publishes it.

## Notes
- The plugin ID is `com.alexj.fire-dragon-theme`; keep it unchanged for future updates.
- Requires the Revenge Themes API plugin (`revenge.api.themes`).
- This is a native Revenge theme plugin, not a Vendetta legacy theme JSON URL.
