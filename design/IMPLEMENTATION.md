# NavDev Org design implementation
- Existing Figma assets, navy/royal/cream and Fraunces/Inter remain the product identity. General Admission is an inspiration for original collage geometry, not copied content.
- Astryx: used build and Button guidance; installed matching 0.7.36 Core, CLI and Neutral theme; themed primary actions with NavDev tokens.
- Hallmark: editorial critique, tokenized colors and fonts, focus visibility, readable heading contrast, semantic navigation, reduced motion and static audit.
- Hairline: original four-notebook study, built using the installed unmodified kernel and bench; validator passed and browser renders 20 paths.
- 21st: generic inspiration search attempted, account sign-in needed; offline check of three UI files ran with zero findings. No client content was uploaded to 21st.
- Unslop: deterministic local detector ran; findings retained in design/unslop-audit.json. Raw colors inside the centralized token declaration are intentional, not bypassed tokens. Canon server not available in this session, so this is not a full certified canon audit.
- Scroll choreography: push-back photograph gallery, fullscreen curtain reveal for the Programmes section, expanding service and enquiry panels, edge reveal for catalogue and news, seamless colour blending for locations and stories, native named View Transition shared elements for programme switches. Every section has a motion trigger. Motion freezes by default when reduced motion is requested.
- Prototype content still requires customer approval; enquiry form does not send or store personal data.

## GSAP hero refinement
Seven individually positioned photographs in each programme state, based on the reference site’s editorial layering. GSAP quickTo drives pointer depth, ScrollTrigger scrubs image and stage movement, and native View Transition names keep individual photo continuity on manual programme changes. Reduced-motion mode suppresses GSAP. No reference-site assets or code copied.

## Open-world hero
The photo collage is a bounded two-dimensional world, with seven initial photos and twenty-four surrounding tiles per programme. GSAP Draggable and InertiaPlugin move the actual world plane and preserve the pinned hero copy; ScrollTrigger scrubs photo depth independently. The miniature map tracks the current camera. Drag with mouse, or tap Explore and drag with touch. Arrow keys pan from the focused canvas; Home or Reset view returns to the opening composition. Touch mode exits to restore ordinary page scroll. Reduced-motion users can still pan directly, without inertia.

## Section scroll choreography
Programme panels now share a sticky top edge and incrementing z-index; the next panel covers the previous one. On short mobile viewports the stack is disabled so every detail stays readable. The pinned sports stage drops eight portraits from above, then scrub-turns a two-sided 3D sheet through all four sports without a page-turn button. Reduced motion displays four static spreads. News uses a native horizontally scrollable carousel whose card depth, tilt and arc follow the current centre item; it supports trackpad, touch, buttons and keyboard. All four effects were tested at 1440px and 390px.

## Catalogue entrance and parent stories refinement
The athlete portraits now descend once when the stage enters the viewport, in a 700 ms power3 ease-out independent of further scrolling. The pinned book still follows scroll progress. Parent stories use native horizontal scrolling and automatic advance while visible, with pause, arrows, touch, keyboard and reduced-motion support.

## Editorial closing and notebook finish
Superr inspired the rounded full-width brand-colour closing panel, a spacious two-column navigation block, and oversized tonal wordmark. NavDev uses its own typography, existing in-page navigation and royal/navy/cream palette. Sports playbook retains its tested scroll turns and entrance timing, with a physical cover, paper edges and rounded sheet treatment. No third-party assets or code copied.

The navigation keeps its original hero placement and turns into a fixed, rounded capsule after crossing the hero. Anchor offsets and pinned catalogue spacing account for the floating bar.

## Opening sequence
A cream preloader with the navy NAVDEV wordmark appears before React mounts. The complete opening is timed for three seconds: the NAVDEV wordmark stays fully visible for at least 1,000 ms, even on cached loads, followed by two seconds of choreography; the actual hero images and font prepare concurrently with a 650 ms cap. Then the wordmark fades away and the seven live hero photographs drop in sequence against the cream background, then the navy hero background, navigation and headline fade in. The GSAP entrance restores the original photo rotations and never modifies the drag plane. Reduced motion, deep links, intentional scrolling and keyboard navigation skip the sequence. An eight-second fail-safe clears the static overlay if the app fails to start.

## Dedicated division homepages
- Class: Figma desktop final frame 46:25 and entrance frame 114:2; responsive course catalogue (seven entries), subject filters, details and enquiry preview.
- Preschool: Figma frame 210:2, including the authored play-led motion artwork, programme inquiry, typical day, care and admissions sections.
- Sports: Figma frame 164:3 and public detail layouts 164:15–17, 164:28, 164:30 and 164:32; sport selection, playbook, centre directory, turf and enquiry demos.
- Original Figma photographs are bundled as full-composition WebP files and original SVGs unchanged (about 4.5 MB total across the three divisions). The Org navbar points to /class, /preschool and /sports; /school aliases preschool. Individual Vite chunks, direct route rewrites and Windows preview support ensure refresh works. Authentication, reservations, payments and enquiry delivery are not connected; Tamil coverage is partial and explicitly identified.
