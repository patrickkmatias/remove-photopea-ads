# Remove Photopea Ads (Chrome Extension)

Chrome extension that removes the large right-side ad panel from Photopea.

## Scope

- Works only on:
  - `https://www.photopea.com/*`
  - `https://photopea.com/*`
- Does not run on other websites.

## Install locally (outside Chrome Web Store)

1. Download this repository (or a build zip from GitHub Actions / Releases).
2. If you downloaded a zip, extract it.
3. Open `chrome://extensions`.
4. Enable **Developer mode**.
5. Click **Load unpacked** and select the extracted folder (the one containing `manifest.json`).

## Build installable zip

Run:

```bash
bash scripts/package.sh
```

Output:

- `dist/remove-photopea-ads-v<version>.zip`

## Automatic zip on each update

GitHub Actions workflow:

- File: `.github/workflows/build-extension.yml`
- On every push / PR, it builds and uploads a zip artifact.
- On tag pushes like `v1.0.1`, it also attaches the zip to a GitHub Release.
