# Komal — portfolio

A responsive, static portfolio for GitHub Pages. The site uses plain HTML, CSS, and JavaScript; it has no build step, external runtime dependencies, tracking scripts, or server-side contact form.

## GitHub Pages

The site entry point is `index.html` at the repository root. Keep the GitHub Pages source pointed at the repository root on the intended publishing branch (currently `main`); no Jekyll configuration or build workflow is required.

## Updating the site

- **Introduction, case studies, education, and contact links:** edit `index.html`. Case studies are native `<details>` elements so their full content remains accessible without JavaScript. Keep examples anonymized and describe approaches without unsupported production claims or business metrics.
- **Technologies:** update the category sections in `index.html`. Each technology uses a `data-skill` value; the category `data-category` must match one of the filter button values for search and filtering to work.
- **Visual design and responsive behavior:** edit `assets/css/style.css`. Theme colors are defined as custom properties in `:root` and `html[data-theme="light"]`.
- **Interactions:** edit `assets/js/main.js` for theme switching, mobile navigation, skill filtering, and motion preferences.
- **Site icon:** replace `assets/img/favicon.svg` if you want to use another local icon.

Use the supplied email and GitHub profile links as the source of truth. Do not add employer, customer, personal-contact, or internal-system details to public case studies.

## Local checks

Open `index.html` directly or serve the repository root with any static file server. Verify desktop and mobile layouts, keyboard navigation, the theme toggle, expanding case studies, and skill search/category filters. Check browser console and network panels for errors; all page assets are local.
