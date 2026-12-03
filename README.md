# collier.dev Jellyfin theme

A mobile-first custom CSS theme for Jellyfin in the collier.dev style: navy surfaces, teal + amber accents, Sora/Inter type, and the animated collier.dev mark next to the Jellyfin title.

## Install

1. In Jellyfin, open **Dashboard → Branding** (on older servers: **Dashboard → General**).
2. Paste this into **Custom CSS code** and save:

   ```css
   @import url("https://cdn.jsdelivr.net/gh/bcollier001/collier_dev_jellyfin_theme@main/collier-dev.css");
   ```

3. Users should keep the **Dark** display theme (Settings → Display). The theme also overrides the other built-in themes, but it is tuned for Dark.

jsDelivr caches `@main` for up to 12 hours. To roll out a change straight away, tag a release and point the import at it, for example `@v1.0.0`. You can also paste the contents of `collier-dev.css` directly into the box.

## What it does

- **Brand mark:** the animated collier.dev logo sits beside the Jellyfin title. The C and D slide together, the teal block drops into place, and then it gives a small hop every few seconds. It appears in:
  - the 10.10+ React app bar (desktop: `[CD] | [Jellyfin] Server name`; mobile: next to the menu button)
  - the legacy header used by 10.9 and older pages (`.pageTitleWithDefaultLogo`)
  - above the login form, larger and floating
- **Palette:** overrides Jellyfin's `--jf-palette-*` variables, so buttons, focus rings, checkboxes, sliders, the selected drawer item and badges all turn collier.dev teal.
- **Accents:** amber for unplayed counts and star ratings, rose for favourites, teal for played and progress.
- **Surfaces:** a navy background with soft teal and amber glows and a faint film-grain noise. The header and drawer are frosted glass, and a slow animated gradient hairline runs under the header.
- **Motion:**
  - cards rise in, staggered
  - on hover the card lifts and gets a teal ring and glow
  - the active-tab underline springs into place
  - checkboxes pop
  - a light sweep crosses primary buttons
  - pages fade in
- **Mobile first:** the base styles target phones. Larger screens get roomier spacing, and hover effects apply only on devices with a real pointer (`hover: hover`).
- **Accessibility:** respects `prefers-reduced-motion`. The theme's animations, including the logo's, turn off.

## Develop

```
src/theme.css     the stylesheet (uses a __CD_LOGO__ placeholder)
src/logo.svg      the animated mark
scripts/build.mjs inlines the logo as a data URI → collier-dev.css
```

```sh
node scripts/build.mjs
```

Commit the built `collier-dev.css`: it is the file Jellyfin loads.

To preview a change without deploying it, paste the built CSS into **Custom CSS code** on a test server. You can also add it with your browser dev tools on any Jellyfin page:

```js
const s = document.createElement("style");
s.textContent = `/* paste collier-dev.css here */`;
document.head.append(s);
```
