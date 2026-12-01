# Tango Unicorn

The English-language site for Tango Unicorn's upcoming events, published at https://tangounicornio.lv/ with GitHub Pages.

## Stack

- Static HTML
- CSS
- Vanilla JavaScript
- GitHub Pages

There are no dependencies or build tools.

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

Update dates and announcements on `index.html`. The February 2027 event page is at `events/tango-weekend-february-2027/index.html`. When updating event details, keep the visible copy, page metadata, and structured data in sync. Add new public detail pages to `sitemap.xml`.

The October 2026 event lives under `archive/unicornio-tango-weekend-2026/`. The former `/en/`, `/lv/` and `/ru/` URLs redirect visitors to their archived versions. Keep archive pages crawlable so search engines can read their `noindex` directives, and keep their URLs out of the sitemap.
