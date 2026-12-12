# Origin Checker

A page at [check.jao.life](https://check.jao.life). Drop a file. It reads the file's own bytes with hand-written rules and lists the synthetic signals the file carries, as a rule match score out of 100.

## What this is

Two files: `index.html` and `sw.js`. There is no library, no build step and no `package.json`. The page makes no outside request of its own. The small cache file keeps the page in the browser, so it opens with no network, and a dropped file is checked with no network. A picture link is the one part that needs a network.

Every check is a plain hand-written rule. The rules read the first 4 MB of the file, plus the picture's length and height when the browser can open it. The same bytes always give the same score. There is no black box and nothing learned.

## The rules

| Rule | Points |
| --- | --- |
| Named synthetic signature in the bytes | +55 |
| Workbench settings stored in the file (for example "negative prompt", "sampler", "steps:") | +35 |
| No metadata block at all (pictures only) | +10 |
| A camera make is recorded | −20 |
| An editor is recorded | +5 |
| A text block inside a PNG | +5 |
| A standard video encoder is named (videos only) | −10 |
| The file ending does not match the real format | +8 |
| Length and height fit a 64 pixel grid, with no camera record | +6 |
| A perfect square, with no camera record | +4 |

The score adds the points of the rules that match, and stops at 0 and at 100.

- 0 to 20: very few synthetic signs.
- 21 to 45: some synthetic signs.
- 46 to 100: many synthetic signs.

## What the score means

The score is a set of clues, not proof. A camera can strip metadata, and a careful export can leave few traces. Read the signal breakdown, not just the total: one named signature matters more than several small clues.

## Files

`index.html`, `sw.js` and `CNAME`. The cache is named `origin-checker-v2`; change that name when the page changes in a way the old copy must not keep.
