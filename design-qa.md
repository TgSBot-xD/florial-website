# Design QA

## Reference

User-provided screenshots from 2026-12-06 covering:

- desktop request dialog and its scrollbar;
- mobile request dialog overflow;
- distorted store interior image;
- horizontal page overflow and cropped header/logo.

## Implemented corrections

- Fixed image intrinsic sizing with `height: auto` and explicit aspect ratios.
- Clipped document-level horizontal overflow without creating a new scroll container.
- Converted the header to a fixed translucent surface with a scrolled state.
- Moved dialog scrolling to an inner shell and added a narrow styled scrollbar.
- Reworked the mobile dialog as a compact bottom sheet with two-column short fields.
- Added EmailJS loading, success, failure, and missing-configuration behavior.
- Rewrote visible copy in a concise workshop tone.

## Verification

- TypeScript: passed.
- Production build: passed.
- Desktop render at 1440 × 900: passed; no document-level horizontal overflow.
- Mobile render at 390 × 844: passed; dialog stays within the viewport and has no internal horizontal overflow.
- Header after scroll: passed; remains fixed at `top: 0` and switches to the translucent scrolled state.
- Dialog scrolling: passed; the inner shell scrolls vertically and uses a thin styled scrollbar.
- Store interior image: passed; rendered ratio `1.57895` matches the source ratio `1.57895`.
- Missing EmailJS configuration: passed; a visible error and clickable fallback phone number are shown.
- Mobile navigation: passed.
- Browser console: no errors.

## Findings status

- P0: none identified in static inspection.
- P1: none after rendered desktop and mobile inspection.
- P2: EmailJS delivery cannot be exercised until service ID, template ID, and public key are supplied.

final result: passed
