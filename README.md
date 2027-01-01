# Origin Checker

A page at [john0ogletree.github.io/check](https://john0ogletree.github.io/check) that looks for hidden signs in a file.

## In plain words

Drop a file on this page. It reads the file's own bytes in your browser and lists the signs it finds.
It gives the file a score from 0 to 100. A high score means the file has many signs that it may have been made by artificial intelligence (AI) or edited. It is a set of clues, not proof.

The page also does two things an account-based checker cannot. It reads the **content credential** that a file carries, and it lets any maker stamp an **Origin Mark** into a picture here, then read it back.
No upload, no account, and the rules are public.
The mark is **self-declared** and **easy to copy**, so it never adds or takes points.

A hidden mark written by a maker can only be read by that maker's checker. This page has no such lock. It reports every signal it can find. About a picture, it can also say "a person marked this here, on this day".

## Words used here

- **Synthetic:** made by a computer or AI, not by a camera.
- **Byte:** a small unit of computer data. One letter is about one byte. **Bit:** the smallest unit of computer data, a 0 or a 1.
- **MB:** a megabyte, a measure of computer file size.
- **Metadata:** hidden data inside a file, such as camera settings or editor details.
- **Pixel:** a tiny dot in a picture or on a screen.
- **Content credential (C2PA):** a signed statement a file carries about where it came from.
- **Origin Mark:** a short label a maker can add to a picture. It is self-declared.
- **PNG:** a common picture file type. It keeps text and edges sharp and can keep a transparent background.
- **Lossy save:** a save that throws away some picture detail, such as JPEG.
- **Hash:** a short code made from data, used to check for damage.
- **Style sheet:** a file that tells web pages how to look. **Helper script:** a small set of instructions that the browser runs.
- **Service worker:** a small helper that saves copies of a page and its files in the browser for offline use.
- **Web manifest:** a small setup file. It gives a page a name, colours, and icons, and lets a visitor add the page to a phone home screen.
- **Tab icon:** the small picture in a browser tab. **Home-screen icons:** the pictures on a phone's main screen. **Share card:** the picture shown when a link is shared.
- **Install prompt:** the question a device shows when you choose to add a page to the home screen.
- **Content security policy:** a safety rule that limits which other sites a page may load files from. **Referrer:** the address of the page you came from.
- **Cookie:** a small file a website can ask your browser to store so it can remember you later.
- **GitHub Pages:** the service that keeps the site's files online.

## What this site is

The site uses three files: `index.html`, `sw.js`, and `manifest.webmanifest`.
Its styles come from `john0ogletree.github.io/css/kernel.css` and `john0ogletree.github.io/css/check.css`. The page colours and print rules are in `check.css`.
There is no ready-made code library, no build step, and no `package.json` (the file that lists code tools).

The page loads the common banner from `john0ogletree.github.io/banner` and its tip dialog from `john0ogletree.github.io/Tip` only when you tap the tip card.
A service worker keeps the page, the shared style sheets, and the shared helper script in the browser. The page opens with no network, and a dropped file is checked with no network.
The worker also clears the banner's saved hide choice, so the strip shows again on each visit.
A picture link, the tab icon, the install screenshots, the banner, and the tip dialog need a network.

The page loads the shared search box from `john0ogletree.github.io/search/search.embed.js`. It highlights the words that match on the page.
The shared helper script at `john0ogletree.github.io/js/site.js?v=1` adds the **Auto**, **Light**, and **Dark** switch to the footer.
The theme choice is saved in this browser only, under `jao-theme`, and is not sent anywhere.
The footer has an About note, the updated date, and links to `john0ogletree.github.io/Link-in-bio`, Updates, and the privacy policy.
The page sets no cookies, has a content security policy, and sends no referrer.

The tab icon and home-screen icons are in the `icon` repo at `john0ogletree.github.io/icon/check/`. The share card is in the `check-og` repo at `john0ogletree.github.io/check-og/og.png`.
The tab icon follows the light or dark setting of the device. The home-screen icons stay black on white.
The web manifest lets a visitor add the page to a phone home screen and open it full screen. The install prompt shows a preview of the page.

## How a check works

Every check is a plain hand-written rule.
The rules read the first 4 MB of the file and the last 4 MB, plus the picture's width and height when the browser can open it.
Two windows are needed because a content credential can sit at either end: a video keeps its list of parts (also called a manifest) near the front, or inside a part that lands at the back. The two windows are searched one at a time, so a name cannot be made from the end of one window and the start of the other.
The same bytes always give the same score. There is no hidden learning and nothing trained.

## The rules

| Rule | Points |
| --- | --- |
| A named synthetic signature in the bytes | +55 |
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
| Width and height are at least 512 px and multiples of 64 pixels (a 64 pixel grid), with no camera data at all | +6 |
| A perfect square, with no camera data at all | +4 |

Metadata is hidden data inside a file, such as camera settings or editor details.
The score adds the points of the rules that match. It stops at 0 and at 100.
"Camera data" means an EXIF or XMP block (hidden camera or editor data), or a camera field that names a maker.

The score bands are:

- 0 to 20: very few synthetic signs.
- 21 to 45: some synthetic signs.
- 46 to 100: many synthetic signs.

## What the score means

The score is a set of clues, not proof.
A camera can strip metadata, and a careful export can leave few traces.
Read the list of matching rules, not just the total. One named signature matters more than several small clues.

## Content credentials

A content credential (the C2PA standard) is a signed statement a file carries about its own origin: which tool made it, which actions ran, and who signed it. C2PA is a common rule set for these statements.
The page looks for the credential parts (`c2pa.claim`, `c2pa.signature`, `c2pa.actions`, and others) in the bytes, and names the parts it finds.
It reads the start and the end of the file, so a video with a large body still gets its credential read.

The signature is **not** checked here. The page reports a claim, not proof. Full trust needs the signer's certificate and a verifier.

## The Origin Mark

A self-declared label any maker can use.
Press **Download a marked copy**. This page writes the mark into the picture, then gives back a PNG. The text is short:

```
OM1|<name>|<YYYYMMDD>|<check>
```

- The bytes come first: one length byte, then the text. They are written into the lowest bit of the red, green, and blue values of the first pixels. In simple words, the mark hides in tiny changes to the first dots of the picture.
- The check is a small hand-written code (a hash) made from the first three fields. A damaged bit is caught, and the mark is refused instead of half read.
- The mark lives in the pixels. It survives a copy as PNG. A lossy save (a save that throws away picture detail, such as JPEG), a crop, or a resize breaks it. That is the honest limit of a mark this simple.
- Anyone can read it with the same rules. No key, no account, and no shared secret.
- Because it needs no secret, anyone can write this exact mark into any picture, and anyone can copy it from one picture to another. It says what a maker typed, nothing more. It is not proof of who made the picture. The score gives it **no points**, so a mark can never make a file look more real or less real.

## More about the rules (for the person who looks after the code)

You can skip this section if you only use the page.

- The camera make and camera name come from the camera data fields themselves, not from searching the whole file for brand words. The page reads the block the way a camera writes it: the byte order, the field table, then field `0x010F` for make and field `0x0110` for camera name. Some tools leave the first field table empty and put the fields in the next one. The page follows that link, up to four tables. Any brand counts, including one not on a list. A brand word inside a picture's pixels can never match.
- The same field reader runs on every container the page knows: a JPEG or MOV segment, a PNG `eXIf` chunk, a WebP `EXIF` chunk, and a HEIC or AVIF `Exif` box. A WebP chunk and a HEIC box put four bytes between the name and the block, so the page skips them. A HEIC or AVIF file can also keep the block in an item anywhere in the file. The page then reads the file's own item table to find it. A HEIC or AVIF file counts as a picture, not a video, so it gets the picture rules.
- A short name list is used in one case only: a maker that writes no make and no camera field, but puts the name inside its own maker note. A trail camera is one such maker. That search runs inside the camera data block alone, never in the rest of the file. Names shorter than five letters are left out, because a short name such as "DJI" can hide inside compressed video bytes. A picture that carries any of this keeps the grid and square rules at zero, because a real camera can produce those sizes.
- The two camera rules read still pictures only. A video can list a camera data item, and a camera block is easy to copy into one. So a video keeps these rules at zero. The encoder rule speaks for a video instead.
- A short encoder name needs the rest of its real string, because compressed video data can hold any three letters. "vlc" turned up once inside a GoPro clip and once inside an iPhone clip. So "Lavf" counts only with the version number after it, "GPAC" only with a space or a number, and "x264" and "x265" only with a space, a dash, or a bracket. The names "avc1", "hvc1", and "mpeg4" say which codec is inside, not which encoder made the file, so they are not on the list.
- The editor rule gives no points. Nearly every edited photo has GIMP or Photoshop (picture editing programs) in it, and editing is not a synthetic sign. The rule still shows, so you can see that the file was edited.

## Screen sizes

The page reads from a 200 px watch to a wide TV. The file link row and mark row stack below 600 px wide. Below 300 px, the heading, text, and padding shrink, and the result list tightens its gaps so the rule text keeps room.

## Share card

<img src="https://john0ogletree.github.io/check-og/og.png" width="520" alt="The share card for the page">

This is `og.png` in the `check-og` repo, 1200 × 630. It is the picture that other sites show when a link to john0ogletree.github.io/check is shared.

## Files

- `index.html` — the page.
- `sw.js` — the offline helper. Its saved copy is named `origin-checker-v43`. Change that name when the page changes in a way the old copy must not keep.
- `manifest.webmanifest` — the web manifest. It lets a visitor add the page to a phone home screen.
- `404.html` — the shared not-found page.

The page colours and print rules are in `check.css`, loaded after `kernel.css`.
The page shows the work-in-progress notice under the header and in the footer.
The site has no build step, no ready-made code packages, and no server.
