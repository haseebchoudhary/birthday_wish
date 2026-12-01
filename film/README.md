# Opening film

`public/film/opening-portrait.mp4` (phones) and `opening-landscape.mp4` (desktop) are rendered
with [HyperFrames](https://hyperframes.heygen.com) from `opening.template.html`.

To re-render: make a HyperFrames project (`npx hyperframes init opening -e blank`), put
`gsap.min.js` and the two fonts (Ballet, Newsreader italic) in its `assets/`, replace
`__W__`/`__H__` with 1080/1920 (portrait) or 1920/1080 (landscape) in the template, save it as
`index.html`, run `npx hyperframes render -q delivery`, then compress with ffmpeg
(H.264, CRF 25, `-movflags +faststart`, no audio).

The film ends on the page's paper colour (#fff8f3) so the site appears under it without a seam.
