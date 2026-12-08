# TangoUnicornio

The Latvian, English, and Russian site for TangoUnicornio events. GitHub Pages serves https://tangounicornio.lv/. The homepage opens in Latvian.

## Stack

- Static HTML
- CSS
- Vanilla JavaScript
- GitHub Pages

The site serves plain HTML without dependencies or a build step on the host.

## Local preview

On Windows, double-click `preview.cmd` in the project directory, or run it from PowerShell:

```powershell
.\preview.cmd
```

The launcher finds Node.js on `PATH`, in the Codex bundled runtime, or in the standard Windows installation directory. Double-clicking the launcher uses Command Prompt, so it does not load a PowerShell profile or require changing the PowerShell execution policy.

With Node.js 18.3 or later available on `PATH`, you can also run:

```sh
node scripts/serve.mjs
```

Open `http://localhost:8080/` in your browser. Refresh the browser after editing files and stop the server with `Ctrl+C`.

If the server runs on a Raspberry Pi, allow access from another computer on the same network:

```sh
node scripts/serve.mjs --host 0.0.0.0
```

Open `http://<PI_IP>:8080/` on that other computer. Do not launch a browser on the Pi. Use `--port 8081` if port 8080 is already in use.

## Update the site

Update the upcoming events, translations, or archive list in `scripts/generate-pages.mjs`, then run `node scripts/generate-pages.mjs` to refresh the static pages and sitemap. Review locally and obtain explicit approval before publishing.

The February 2027 event description, workshop translations, schedule, video links, and prices live in `scripts/february-event.mjs`. Workshop times and prices are shared across all three languages. After editing this file, run the same page generator.

The generator also maintains localized search and sharing metadata, canonical URLs, language alternates, breadcrumbs, and JSON-LD event offers. Keep the price validity dates consistent with the displayed deadlines. The confirmed venue name and address will be needed to complete the event markup for Google's event rich results; the current markup only specifies Latvia. The sitemap includes the current home and event pages in all three languages.

The archive list starts at `/archive/`. The October 2026 event lives under `archive/unicornio-tango-weekend-2026/`. The former `/en/`, `/lv/` and `/ru/` URLs redirect visitors to their archived versions. Keep archive pages crawlable so search engines can read their `noindex` directives, and keep their URLs out of the sitemap.
