# Nthambi Microcredit website

This folder contains a standalone, responsive marketing website. It uses plain
HTML, CSS, and JavaScript so it can be previewed and deployed independently of
the Expo mobile app.

## Structure

- `index.html` — page content, metadata, navigation, app downloads, loan options, and estimator.
- `styles/site.css` — responsive layout, app-matched light/dark themes, and floating language control.
- `scripts/site.js` — mobile navigation, theme and language toggles, and repayment estimator.
- `assets/brand-mark.svg` — lightweight site mark.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 4173 --directory website
```

Then open <http://localhost:4173>.

Before publishing, add verified business contact details and any official
application or app-store links. The site intentionally does not invent these
destinations. The current Android link downloads an Expo Android App Bundle
(AAB), which is not directly installable like an APK; the iOS app is marked as
coming soon. The estimator runs in the browser and does not collect or send
form data. Its flat-interest calculation follows the app; users must enter a
rate confirmed by staff. Actual rates, dates, and repayment amounts are
application-specific, and the signed loan agreement takes precedence.
