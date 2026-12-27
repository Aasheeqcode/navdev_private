# NavDev design system

Start with the existing components when building a page. Keep the page responsible for layout, copy selection and the actions that open an enquiry. Share behaviour across divisions and use the division's own theme and class names for presentation.

## Where to make changes

| File | Responsibility |
| --- | --- |
| system/tokens.css | Shared palette, typography, spacing, radii and scoped division colours |
| system/accessibility.css | Keyboard focus, mobile touch targets and reduced motion |
| system/ui.jsx | Astryx CTA, native link or button Action, MenuToggle, Modal, Arrow, Copyright and language preference |
| system/enquiry.jsx | Adult contact fields, consent, draft or endpoint submission, pending, error and success feedback |
| system/Photo.jsx | Responsive photos with the original as a fallback |
| contact-links.jsx | Division contact addresses and email draft links |
| family-tools.jsx | Contextual mobile shortcut and question selection |
| guide-content.js and hero-content.js | Guide questions, home slide copy and collage configuration |
| divisions/*/content.js | Division programmes, images and supporting content |

Paths above are relative to src. The Group and Foundation share GroupPage. Class, Preschool and Sports are route imports. Load optional effects separately from the page. Keep sports bookings and partnership requests on their dedicated API path.

## Reuse examples

```jsx
<CTA href="/class">Explore classes</CTA>
<Action className="sp-action sp-cream" onClick={openEnquiry}>Ask the team</Action>
<MenuToggle controls="course-links" open={menu} onToggle={()=>setMenu(value=>!value)} />
<Photo src={photoUrl} alt={description} loading="lazy" sizes="(max-width: 760px) 90vw, 40vw" />
```

Use a real href for navigation. Match the menu controls value to the panel id. Give a Modal an accessible name and pass open and onDismiss. Keep native labels and keyboard actions. Use single-column layouts first and extend them for wide screens. Keep interactive controls usable without hover and motion. Use named tokens for recurring sizes and colours.

## Local checks

Run node scripts/mobile-images.cjs when updating photography. It writes compact WebP files and the width manifest. Keep originals and commit matching variants together.

Run npm run build, then start node preview.mjs. Point NAVDEV_TEST_URL at this production preview if its port differs from 4173. In a second terminal run node tests/performance.cjs and node tests/design-system.cjs. The latter expects a local build without a live enquiry endpoint. It checks for draft mode before clicking submit. Run node --test tests/sports-request.test.mjs for the booking flow.

Use SHOTS to select an optional screenshot directory. The performance check measures resources loaded in a fresh 390 × 844 Edge context on Windows with reduced motion, then checks overflow at four widths. KB sums resource body sizes excluding the main document. JS and CSS gzip figures are estimates computed from local dist files. LCP is a local observation in milliseconds, sensitive to cache state, CPU load and browser scheduling.

