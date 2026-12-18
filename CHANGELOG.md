# Changelog

Notable changes to check.jao.life. Dates and times are UTC, newest first.

## 2026-12-18

### 16:49 UTC

- Switch the SVG tab icon to a dark tile with white art in dark mode.

### 08:16 UTC

- Use the new John Ogletree branded favicon, ICO fallback and app icons.
- Mark the 192 px app icon as maskable too.

### 01:55 UTC

- Add a small ICO favicon fallback for old browsers, bookmarks and crawlers.
- Bump the page cache to v27.

### 01:04 UTC

- Match the home screen and Apple touch icons to the new black J mark favicon.

### 00:29 UTC

- Make the picture link box 48px tall, so it meets the tap target rule.

### 00:05 UTC

- The page now fills the screen at every width, and its text, spacing and sizes scale with the screen.

## 2026-12-17

### 23:42 UTC

- Add phone and desktop screenshots to the web manifest, so the install prompt shows a preview of the page.

### 23:34 UTC

- Add a web manifest and app icons, so the page can be added to a phone home screen and open full screen.
- Allow the manifest in the content security policy.
- Bump the page cache to v26.

### 19:40 UTC

- Load the tab icon from `media.jao.life/check/favicon.svg` instead of an inline data URL.
- Allow `media.jao.life` in the content security policy for images.
- Bump the page cache to v25.

### 19:15 UTC

- Remove the data repo and its shared script. Restore the local Privacy policy footer link and keep the two score notes above it.
- Remove data.jao.life from the content security policy and stop caching the shared data files.
- Bump the page cache to v24.

### 18:32 UTC

- Add the global footer from data.jao.life and remove the local footer.
- Keep the two score notes above the footer.
- Bump the page cache to v23.

### 18:10 UTC

- Remove the privacy submodule and the workflows that moved its pointer.
- Remove the README note about the submodule and pointer workflows.

## 2026-12-16

### 19:00 UTC

- Show a share card from `media.jao.life/check/og.png` when the page is shared.
- Add the canonical link and the Open Graph and Twitter card tags.
- Add the share card to the README.
- Bump the page cache to v22.

### 00:32 UTC

- Add a workflow that moves this repo's pointer in `privacy` when `main` changes, and note it in the README.

## 2026-12-15

### 19:19 UTC

- Add the privacy repo as a git submodule at `privacy/`.
- Note the submodule in the README.

### 19:06 UTC

- Add a workflow that moves this repo's submodule pointer in the root repo as soon as `main` changes.

### 18:38 UTC

- Load the renamed shared stylesheet, `kernel.css`, and bump the page cache to v21.

### 16:58 UTC

- Stack the file link row and the mark row below 600 px, and shrink the heading, text, padding and result gaps below 300 px.
- Keep long file lines and rule text inside the result panel.
- Add a README screen sizes note.

### 10:08 UTC

- Load the footer link from the shared data file at data.jao.life.
- Allow data.jao.life in the content security policy and keep the shared data files for offline use in the service worker.

### 09:44–10:05 UTC

- Link to the privacy policy at privacy.jao.life in the footer.

### 09:37–09:40 UTC

- Say that no outside service checks the file, and that the banner and tip dialog do not check it.

### 09:28–09:36 UTC

- Add the tip card, the tip dialog and the EAS banner.
- Allow the banner and tip scripts and inline dialog styles in the content security policy.
- Clear the banner hide choice on each visit in the service worker and describe the banner and tip in the README.

### 09:10–09:20 UTC

- Add a content security policy and a no-referrer policy, and describe them in the README.
- Fetch picture links with no cookies, no referrer and no stored copy, and take the file name from the parsed URL.

### 05:26 UTC

- Use utility classes in the check page.

### 04:34–04:46 UTC

- Load the shared stylesheet and remove its version parameter.
- Ask the network for the shared stylesheet on each visit.

## 2026-12-12

### 09:00–10:04 UTC

- Read EXIF from HEIC, WebP and PNG files, and name HEIC a picture.
- Find the Exif item through the file's own item table.
- Keep the camera rules to still pictures, read short encoder names only with their real string, and join the two read windows.

### 04:32–05:36 UTC

- Read content credentials and add the open Origin Mark.
- Make the Origin Mark self-declared and give it no points.
- Refine the credential, editor and camera size rules, read camera fields from the EXIF block, and add missing camera makers and names.

### 04:00–04:11 UTC

- Add Origin Checker with hand-written rules for synthetic signals.
- Add picture link checks and video rules.
- Keep the page in the browser so it opens with no network.
