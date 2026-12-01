# Project instructions

## Approval before publishing

- Prepare and verify website changes locally, then share a preview or a summary of the exact changes for the user to review.
- Wait for the user to explicitly approve publishing those changes after review. A request to make changes, tool permission, or approval of an earlier version does not authorize publication.
- Before approval, do not push to a branch that publishes the site, deploy through GitHub Pages or another hosting service, or edit the live site by other means.
- If the reviewed changes are revised, show the revised version and obtain approval again before publishing.

## Raspberry Pi resource limits

This workspace runs on a resource-constrained Raspberry Pi.

- Do not launch Chromium, Chrome, or other local browsers, including headless mode.
- Do not run Playwright, Puppeteer, or other checks that launch a local browser.
- Use lightweight checks: source review, `node --check script.js`, `git diff --check`, and targeted translation/data consistency checks.
- If visual verification is needed, use a browser on another machine. Do not start one on this Pi.
