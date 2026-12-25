# Browser and build verification

Compared with https://notes.eshayat.com on 2026-11-09.

- Restored the required generated Glass CSS; sidebar stays within the viewport instead of expanding to the full tree height.
- Desktop sidebar/content geometry matches the reference at 1280×800 and 1920×1080.
- All 368 visible sidebar destination links match the reference, including their order.
- Preserved the original Inter font, theme colours, homepage, card styling, search treatment and compact code-tab labels.
- Browser comparisons cover home, docs, dark mode, an image lesson, code tabs and mobile screens.
- Local browser interaction checks passed: search returned results and navigated to a lesson; code tabs switched; mobile menu opened and navigated to a lesson. No page errors were observed in those checks.
- `/docs/module-8` (Assignment 1) and `/docs/module-14/m14` have no source in this repository and return 404 on the live site, so they were removed from the manifest. The build now fails if a manifest route has no page.
- Removed the project promotion widget as requested.

Screenshots and measured results: /home/esh/Documents/recovered/notes-visual-verification/.

The original custom remote code-execution API remains outside this migration; this verification does not claim that API has been restored.

## Layout preference update

Switched documentation layout and page components to Notebook, matching esyt-next. Removed generated Glass CSS and Glass mobile-drawer overrides. Earlier Glass screenshot comparisons above describe the prior layout.
