# Changelog

Notable changes to check.jao.life. Dates and times are Eastern Time (Augusta, Georgia), newest first.

## 2027-01-01

### 17:30 ET

- Add the shared search box from `search.embed.js`. It highlights matching words on the page. Bump the page cache to `origin-checker-v44` and update the README.

### 00:50 ET

- Remove Chime from the tip card and bump the page cache to `origin-checker-v43`.

## 2026-12-30

### 16:31 ET

- Move the share card and install screenshots into single-file repos, update links and manifest screenshots, and bump the page cache to `origin-checker-v42`.

### 14:38 ET

- Update the remaining jao.life labels and description text to use the GitHub Pages addresses, and bump the saved copy to `origin-checker-v41`.

### 13:51 ET

- Move the page to `https://john0ogletree.github.io/check/`, remove the custom domain and CNAME file, update manifest links, and bump the saved copy to `origin-checker-v40`.

### 12:47 ET

- Load icons from `icon.jao.life`, allow `icon.jao.life` in the content security policy image list, and bump the saved copy to `origin-checker-v39`.
### 12:18 ET

- Replace utility classes on the check page with semantic component names, including script state classes, and bump the saved copy to `origin-checker-v38`.

### 10:01 ET

- Load the page style sheet `check.css` from `css.jao.life` after `kernel.css`, keep it in the service worker, and bump the saved copy to `origin-checker-v37`.

### 09:03 ET

- Restore the regular page markup, class names and cache name used with the regular style sheet, and drop the utility-only conversion fixes.

## 2026-12-29

### 23:11 ET

- Restore the tip card title line height.

### 18:14 ET

- Use utility classes only for the page styles, state colors, shared footer, work-in-progress notice and 404 page; remove the old class hooks from the markup and script, load `site.js?v=2`, and bump the cache to `origin-checker-v37`.

## 2026-12-27

### 09:50 ET

- Add the work in progress notice under the header and in the footer, bump the cache to `origin-checker-v36` and update the README.

## 2026-12-24

### 18:20 ET

- Load the shared helper script from `js.jao.life` as `https://js.jao.life/site.js?v=1`, allow `https://js.jao.life` in the content security policy, bump the cache to `origin-checker-v35` and update the README.

## 2026-12-22

### 01:12 ET

- Point the Updates link in the footer and `404.html` at `updates.jao.life`, and update the Updated date to December 22, 2026.
- Bump the page cache to `origin-checker-v34`.

## 2026-12-20

### 22:05 ET

- Add the shared footer: the existing notes stay, with a new About note, the updated date and links to `jao.life`, Updates and the privacy policy. The Origin Checker page now links back to `jao.life`.
- Load the shared helper script `https://css.jao.life/site.js` from the head and allow `https://css.jao.life` in the content security policy. The script adds an Auto, Light and Dark switch to the footer; the choice is saved in this browser only under `jao-theme`. Add the shared `404.html`.
- Keep `https://css.jao.life/site.js` in the service worker beside the stylesheet for offline use. Bump the cache to `origin-checker-v33`.
- Update the README.

## 2026-12-19

### 23:48 ET

- Use colon responsive class names on the Origin Checker page, such as `max-w-300:p-15`, `max-h-480:gap-4`, `print:hidden`, `motion-reduce:transition-none-2` and `can-hover:hover-bg-key-hover`. The page looks the same. Bump the cache to `origin-checker-v32`.

### 23:05 ET

- Share more duplicate utility classes in `css.jao.life/kernel.css`, so the page uses fewer class names and the shared stylesheet is smaller. The page looks the same. Bump the cache to `origin-checker-v31`.

### 22:08 ET

- Share duplicate utility classes in `css.jao.life/kernel.css`, so the page uses fewer class names and the shared stylesheet is smaller. The page looks the same. Bump the cache to `origin-checker-v30`.

### 21:49 ET

- Go back to one global utility-first stylesheet. Remove the local `page.css` file, put the page colours and print rules in `css.jao.life/kernel.css` as utility classes, and load only the shared stylesheet. Remove the page's own stylesheet from the content security policy and the service worker cache. Bump the cache to `origin-checker-v29`.

### 20:47 ET

- Move the page colours and print rules (`.page-check`) into a local `page.css` file loaded after `kernel.css`. Allow the page's own stylesheet in the content security policy and keep it in the service worker cache. Bump the cache to `origin-checker-v28`. The page looks the same.

## 2026-12-18

### 11:49 ET

- Switch the SVG tab icon to a dark tile with white art in dark mode.

### 03:16 ET

- Use the new John Ogletree branded favicon, ICO fallback and app icons.
- Mark the 192 px app icon as maskable too.

## 2026-12-17

### 20:55 ET

- Add a small ICO favicon fallback for old browsers, bookmarks and crawlers.
- Bump the page cache to v27.

### 20:04 ET

- Match the home screen and Apple touch icons to the new black J mark favicon.

### 19:29 ET

- Make the picture link box 48px tall, so it meets the tap target rule.

### 19:05 ET

- The page now fills the screen at every width, and its text, spacing and sizes scale with the screen.

### 18:42 ET

- Add phone and desktop screenshots to the web manifest, so the install prompt shows a preview of the page.

### 18:34 ET

- Add a web manifest and app icons, so the page can be added to a phone home screen and open full screen.
- Allow the manifest in the content security policy.
- Bump the page cache to v26.

### 14:40 ET

- Load the tab icon from `media.jao.life/check/favicon.svg` instead of an inline data URL.
- Allow `media.jao.life` in the content security policy for images.
- Bump the page cache to v25.

### 14:15 ET

- Remove the data repo and its shared script. Restore the local Privacy policy footer link and keep the two score notes above it.
- Remove data.jao.life from the content security policy and stop caching the shared data files.
- Bump the page cache to v24.

### 13:32 ET

- Add the global footer from data.jao.life and remove the local footer.
- Keep the two score notes above the footer.
- Bump the page cache to v23.

### 13:10 ET

- Remove the privacy submodule and the workflows that moved its pointer.
- Remove the README note about the submodule and pointer workflows.

## 2026-12-16

### 14:00 ET

- Show a share card from `media.jao.life/check/og.png` when the page is shared.
- Add the canonical link and the Open Graph and Twitter card tags.
- Add the share card to the README.
- Bump the page cache to v22.

## 2026-12-15

### 19:32 ET

- Add a workflow that moves this repo's pointer in `privacy` when `main` changes, and note it in the README.

### 14:19 ET

- Add the privacy repo as a git submodule at `privacy/`.
- Note the submodule in the README.

### 14:06 ET

- Add a workflow that moves this repo's submodule pointer in the root repo as soon as `main` changes.

### 13:38 ET

- Load the renamed shared stylesheet, `kernel.css`, and bump the page cache to v21.

### 11:58 ET

- Stack the file link row and the mark row below 600 px, and shrink the heading, text, padding and result gaps below 300 px.
- Keep long file lines and rule text inside the result panel.
- Add a README screen sizes note.

### 05:08 ET

- Load the footer link from the shared data file at data.jao.life.
- Allow data.jao.life in the content security policy and keep the shared data files for offline use in the service worker.

### 04:44–05:05 ET

- Link to the privacy policy at privacy.jao.life in the footer.

### 04:37–04:40 ET

- Say that no outside service checks the file, and that the banner and tip dialog do not check it.

### 04:28–04:36 ET

- Add the tip card, the tip dialog and the EAS banner.
- Allow the banner and tip scripts and inline dialog styles in the content security policy.
- Clear the banner hide choice on each visit in the service worker and describe the banner and tip in the README.

### 04:10–04:20 ET

- Add a content security policy and a no-referrer policy, and describe them in the README.
- Fetch picture links with no cookies, no referrer and no stored copy, and take the file name from the parsed URL.

### 00:26 ET

- Use utility classes in the check page.

## 2026-12-14

### 23:34–23:46 ET

- Load the shared stylesheet and remove its version parameter.
- Ask the network for the shared stylesheet on each visit.

## 2026-12-12

### 04:00–05:04 ET

- Read EXIF from HEIC, WebP and PNG files, and name HEIC a picture.
- Find the Exif item through the file's own item table.
- Keep the camera rules to still pictures, read short encoder names only with their real string, and join the two read windows.

## 2026-12-11

### 23:32–00:36 ET (ends next day)

- Read content credentials and add the open Origin Mark.
- Make the Origin Mark self-declared and give it no points.
- Refine the credential, editor and camera size rules, read camera fields from the EXIF block, and add missing camera makers and names.

### 23:00–23:11 ET

- Add Origin Checker with hand-written rules for synthetic signals.
- Add picture link checks and video rules.
- Keep the page in the browser so it opens with no network.
