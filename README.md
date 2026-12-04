<!-- # CIN & LLPIN Checker

Paste Indian company CINs and LLPINs, one per line, and see what each one means: validity (with exact reasons), company or LLP, listed or unlisted, state, year of incorporation and company type.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Netlify, Vercel).

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure; links the CSS and scripts |
| `css/styles.css` | All styling, including mobile and dark mode |
| `js/data.js` | State codes, company types, limits, sample data |
| `js/validator.js` | CIN and LLPIN validation and decoding (no DOM code) |
| `js/render.js` | Builds the results table, empty state and CSV export |
| `js/app.js` | Event handling (typing, buttons, filters) |

The scripts share globals, so keep the load order in `index.html`: data, validator, render, app.

## Rules used

- **CIN (21 characters):** `L/U` + 5-digit industry code + 2-letter state + 4-digit year + 3-letter type + 6-digit number.
- **LLPIN:** 3 letters, a hyphen, 4 digits (`AAA-1234`). It carries no state or year.
- A valid format does not prove the entity exists on the MCA register. -->
# CIN & LLPIN Checker

Paste Indian company CINs and LLPINs, one per line, and see what each one means: validity (with exact reasons), company or LLP, listed or unlisted, state, year of incorporation and company type.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Netlify, Vercel).

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure; links the CSS and scripts |
| `styles.css` | All styling, including mobile and dark mode |
| `data.js` | State codes, company types, limits, sample data |
| `validator.js` | CIN and LLPIN validation and decoding (no DOM code) |
| `render.js` | Builds the results table, empty state and CSV export |
| `app.js` | Event handling (typing, buttons, filters) |

The scripts share globals, so keep the load order in `index.html`: `data.js`, `validator.js`, `render.js`, `app.js`.

## Rules used

- **CIN (21 characters):** `L/U` + 5-digit industry code + 2-letter state + 4-digit year + 3-letter type + 6-digit number.
- **LLPIN:** 3 letters, a hyphen, 4 digits (`AAA-1234`). It carries no state or year.
- A valid format does not prove the entity exists on the MCA register.