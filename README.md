# Origin Checker

A page at [check.jao.life](https://check.jao.life). Drop a file. It reads the file's own bytes with hand-written rules and lists the synthetic signals the file carries, as a rule match score out of 100.

It also does two things an account-based checker cannot: it reads the **content credential** a file carries, and it lets any maker stamp an **Origin Mark** into a picture here, then read it back. No upload, no account, and the rules are public. The mark is **self-declared** and **easy to copy**, so it never adds or takes points.

A hidden mark written by a maker can only be read by that maker's checker. This page has no such lock. It reports every signal it can find, and about a picture it can also say "a person marked this here, on this day".

## What this is

Three files: `index.html`, `sw.js` and `manifest.webmanifest`. Its styles come from the shared stylesheet at `css.jao.life`, with the page colours and print rules (`.page-check`) as utility classes on the page elements. There is no library, no build step and no `package.json`. The page loads the common banner from `banner.jao.life`, and its tip dialog from `tip.jao.life` only on a tap. The small service worker keeps the page, the shared stylesheet and the shared helper script in the browser, so it opens with no network, and a dropped file is checked with no network. It also clears the banner's saved hide choice, so the strip shows again on each visit. A picture link, the tab icon, the banner and the tip dialog need a network. The shared helper script at `js.jao.life/site.js?v=1` adds an Auto, Light and Dark switch to the footer. The theme choice is saved in this browser only, in local storage under `jao-theme`, and is not sent anywhere. The footer has an About note, the updated date and links to `jao.life`, Updates and the privacy policy. The page sets no cookies, has a content security policy and sends no referrer. The tab icon, app icons and share card are in the `media` repo, served at `media.jao.life`, at `check/favicon.svg`, `check/icon-192.png`, `check/icon-512.png`, `check/apple-touch-icon.png` and `check/og.png`. The SVG tab icon follows the light or dark setting of the device; the app icons stay black on white. A web manifest lets a visitor add the page to a phone home screen and open it full screen, with a preview of the page in the install prompt.

Every check is a plain hand-written rule. The rules read the first 4 MB of the file and the last 4 MB, plus the picture's length and height when the browser can open it. Two windows are needed because a credential can sit at either end: a video keeps its manifest near the front, or inside a part that lands at the back. The two windows are searched one at a time, so a name cannot be made out of the end of one window and the start of the other. The same bytes always give the same score. There is no black box and nothing learned.

## The rules

| Rule | Points |
| --- | --- |
| Named synthetic signature in the bytes | +55 |
| Workbench settings stored in the file (for example "negative prompt", "sampler", "steps:") | +35 |
| No metadata block at all (pictures only) | +10 |
| A camera make is recorded (pictures only) | −20 |
| A camera name is recorded, with no make named (pictures only) | −12 |
| An editor is recorded | 0 (no points either way) |
| A text block inside a PNG | +5 |
| A standard video encoder is named (videos only) | −10 |
| A content credential is in the file, with no synthetic name | −12 |
| A self-declared Origin Mark is in the picture | 0 (no points either way) |
| The file ending does not match the real format | +8 |
| Length and height fit a 64 pixel grid, with no camera data at all | +6 |
| A perfect square, with no camera data at all | +4 |

The score adds the points of the rules that match, and stops at 0 and at 100. "Camera data" means an EXIF or XMP block, or a camera field that names a maker.

The make and the camera name come from the EXIF fields themselves, not from searching the bytes for brand words. The page reads the EXIF block the way a camera writes it: the byte order, the field table, then field `0x010F` (make) and field `0x0110` (camera name). Some tools leave the first field table empty and put the fields in the next one, so the page follows that link, up to four tables. Any brand counts, including one that is not on a list, and a brand word inside a picture's pixels can never match.

The same field reader runs on every container the page knows: a JPEG or MOV segment, a PNG `eXIf` chunk, a WebP `EXIF` chunk and a HEIC or AVIF `Exif` box. A WebP chunk and a HEIC box put four bytes between the name and the block, so the page skips them. A HEIC or AVIF file can also keep the block in an item that sits anywhere in the file; the page then reads the file's own item table to find it. A HEIC or AVIF file is named a picture, not a video, so it gets the picture rules.

A short name list is used in one case only: a maker that writes no make and no camera field, but puts the name inside its own maker note. The trail camera is one. That search runs inside the EXIF block alone, never in the rest of the file, and names shorter than five letters are left out, because a short name such as "DJI" also hides inside compressed video bytes. A picture that carries any of it keeps the grid and square rules at zero, because a real camera can produce those sizes.

The two camera rules read still pictures only. A video can list an Exif item, and a camera block is easy to copy into one, so a video keeps these rules at zero. The encoder rule speaks for a video instead.

A short encoder name needs the rest of its real string, because compressed video data can hold any three letters: "vlc" turned up once inside a GoPro clip and once inside an iPhone clip. So "Lavf" counts only with the version number after it, "GPAC" only with a space or a number, and "x264" and "x265" only with a space, a dash or a bracket. The names "avc1", "hvc1" and "mpeg4" say which codec is inside, not which encoder made the file, so they are not on the list.

The editor rule also carries no points: nearly every edited photo has GIMP or Photoshop in it, and editing is not a synthetic sign. The rule still shows, so you can see that the file was edited.

- 0 to 20: very few synthetic signs.
- 21 to 45: some synthetic signs.
- 46 to 100: many synthetic signs.

## What the score means

The score is a set of clues, not proof. A camera can strip metadata, and a careful export can leave few traces. Read the signal breakdown, not just the total: one named signature matters more than several small clues.

## Content credentials

A content credential (the C2PA standard) is a signed statement a file carries about its own origin: which tool made it, which actions ran, and who signed. The page looks for the credential parts (`c2pa.claim`, `c2pa.signature`, `c2pa.actions` and others) in the bytes and names the parts it finds. It reads the start and the end of the file, so a video with a large body still gets its credential read.

The signature is **not** checked here. The page reports a claim, not proof. Full trust needs the signer's certificate and a verifier.

## The Origin Mark

A self-declared label any maker can use. Press "Download a marked copy" and this page writes it into the picture, then gives back a PNG. The text is short:

```
OM1|<name>|<YYYYMMDD>|<check>
```

- The bytes come first: one length byte, then the text, written into the lowest bit of the red, green and blue values of the first pixels.
- The check is a small hand-written hash of the first three fields, so a damaged bit is caught and the mark is refused, not half read.
- The mark lives in the pixels. It survives a copy as PNG. A lossy save, a crop or a resize breaks it. That is the honest limit of a mark this simple.
- Anyone can read it with the same rules. No key, no account and no shared secret.
- Because it needs no secret, anyone can write this exact mark into any picture, and anyone can copy it from one picture to another. It says what a maker typed, nothing more. It is not proof of who made the picture, and the score gives it **no points**, so a mark can never make a file look more real or less real.

## Screen sizes

The page reads from a 200 px watch to a wide TV. The file link row and mark row stack below 600 px. Below 300 px the heading, text and padding shrink, and the result list tightens its gaps so the rule text keeps room.

## Share card

<img src="https://media.jao.life/check/og.png" width="520" alt="The share card for the page">

This is `check/og.png` in the `media` repo, 1200 × 630. It is the image that other sites show when a link to check.jao.life is shared.

## Files

`index.html`, `sw.js`, `manifest.webmanifest`, `404.html` and `CNAME`. The page colours and print rules (`.page-check`) are utility classes in `kernel.css`. The page shows the work in progress notice under the header and in the footer. The cache is named `origin-checker-v36`; change that name when the page changes in a way the old copy must not keep.
