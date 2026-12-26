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
