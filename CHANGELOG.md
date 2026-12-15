# Changelog

Notable changes to check.jao.life. Dates are newest first.

## 2026-12-15

- Load the shared stylesheet, remove its version parameter, and ask the network for it on each visit.
- Use utility classes in the check page.

## 2026-12-12

- Add Origin Checker with hand-written rules for synthetic signals.
- Add picture link checks and video rules.
- Keep the page in the browser so it opens with no network.
- Read content credentials and add the open Origin Mark.
- Read EXIF from HEIC, WebP and PNG files, and improve camera, encoder and container rules.
