# NavDev Group - React frontend

React + Vite, JavaScript, component-based CSS, bundled Inter and Fraunces fonts and Figma photography. Based on the NavDev Org desktop home (Figma node 6:9), including the four programme hero states. The hero is a bespoke editorial photo collage inspired by General Admission's layered photographic canvas, with pointer parallax, programme switching, and a pausable slideshow. It uses the NavDev images, not the reference website's photography or code.

## Start locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```
Open the address displayed by Vite (usually http://localhost:5173). Run `npm run build` for a static production build in `dist/`; `npm run preview` serves that build.

## Public routes
- `/`: NavDev Org homepage
- `/class`: Class homepage
- `/preschool`: Preschool homepage (also accessible via `/school`)
- `/sports`: Sports homepage

The Org navbar opens these dedicated routes. The Windows preview server and Vercel rewrites support direct links and refreshes.

## Structure
- `src/main.jsx` — navigation, hero, programme cards, about gallery, sports playbook, centres, news, parent stories, policies and enquiry form.
- `src/content.js` — editable programme, story and location content.
- `src/styles.css` — responsive layout, theme and motion.
- `public/assets/` — local web-optimized versions of the static assets used in the Figma design.

## Preview boundaries
This covers the public Org, Class, Preschool and Sports frontend pages. The CRM, authentication, administration, payment and operational backend are not included. The callback form validates locally and explicitly does not send or store data. Film playback, approved terms and contact details require supplied content. News, centre addresses, schedules, claims and testimonials are prototype content; verify before publishing. Tennis/kabaddi playbook photo slots were empty in Figma. Confirm permission for visual assets and marketing claims before public release. The site is not deployed to NavDev's domain.

## View the built site without npm install
Extract the ZIP. With Node.js installed, double-click `Start Preview on Windows.cmd` on Windows, or run `node preview.mjs` in a terminal on any platform and open http://127.0.0.1:4173. The included `dist/` is already built.

## Smoke tests
After `npm install`, use `npx playwright install chromium`, start `npm run dev -- --port 5173`, and run `node tests/smoke.cjs` in a separate terminal. Tests cover desktop and mobile layouts, all four hero states, gallery, sports book, navigation, callback demo, policies, film modal and asset loading.
