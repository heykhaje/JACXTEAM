# Hallmark Picks

**Hallmark · v2.0.0**

- **Shape** · Redline Dossier · genre editorial · job try, the action in the masthead, the hero and the Download band
- **Theme** · custom "Dark Red Editorial Tech": owner-pinned palette, Space Grotesk display and DM Sans body, no catalog theme dealt
- **Look** · paper #080808 with #111111 bands, ink #FFFFFF, muted #A1A1A1, rules #292929, one red signal #E50914 / #B20710, solid only, 2px radii, zero gradients
- **Chrome** · nav: sticky masthead with cropped mark and wordmark left, centre links, red download action right and a thin scroll progress rule · footer: compact masthead with brand, Site and Social columns, copyright and Back to top
- **Hero** · asymmetric 12-column cover: two-line title crosses a tall red monogram plate, lede and actions anchored low left; under 60rem the title stacks and its second line crosses the top of the plate
- **Signature** · the white JX monogram on red that the oversized headline crosses at the hero; reprised at Download, where READY TO EXPERIENCE crosses a solid red field with JAX? seated inside it
- **Sections** · Hero · Showcase (one hairline-framed mark frame left, heading, one plain notice and View full size right; native dialog for the enlarged view) · Features (compact band: heading plus one plain statement at section scale, inset hairline rule seam) · About (team statement and body, no adjective list) · Download (READY TO EXPERIENCE JAX? crossing a red field on About's paper, lede, actions and status note; inset hairline rule seam) · FAQ (five-item accordion, short plain answers) · Footer
- **Material** · real: owner-supplied JAX Team logo image, brand name, required headlines and labels, pinned palette, pinned fonts · pictures: the mark in the hero plate and one Showcase frame; real app captures pending and never faked · absent and never invented: app screenshots, feature list, platform list, download URL, social URLs, update policy, metrics, quotes, team facts
- **Sweep** · Floor 0 FAIL · Reflex 0 · WARN 0 · finish-review: subagent (fix), 8 findings, 8 resolved · static 0 FAIL / 0 WARN / 34 WAIVED (7b) / 1 ANSWERED (F3) · render clean 0 FAIL / 0 REFLEX / 0 WARN

## Decisions and conflicts

- Owner direction beats Hallmark's saturated font list: Space Grotesk and DM Sans are used because the brief recommends them explicitly. The stamp and Picks record that.
- The pinned palette mandates #FFFFFF ink; gate 7b is waived on the record for ink and focus only, surfaces stay #080808 / #111111 / #181818. Gate 22 does not fire because colours are exact hex tokens, not zero-chroma OKLCH.
- Finish review finding 8 asked for `text-wrap: balance` to be scoped off display heads because it evened the rags of "The team behind the mark." and "Before you download." It is removed from h1/h2/h3 and recorded as `answered F3`; the F3 warning reports as ANSWERED.
- Image hover zooms are refused by Hallmark gate 11. The image interaction is the Showcase "View full size" control, which opens the frame in a native modal dialog with its title, image and caption; keyboard, Escape, backdrop click and focus return all work, and the config swap updates both the frame and the dialog.
- After the finish review, Showcase holds one honest frame instead of three tabs cycling the same mark, Features is one plain statement with no placeholder icons or ordinals, About drops the adjective list, placeholder notes are single plain visitor-facing sentences, and the red plate stops recurring: the mark appears in the hero and once below it, while Download carries the crossing on type and a red field with no image.
- Seams vary: band swap hero to Showcase, inset hairline rule Showcase to Features (same #111111 band), band swap to About (#080808), inset hairline rule About to Download (same #080808 paper), band swap to FAQ (#111111), band swap to footer (#080808).
- Placeholder honesty: no fake app UI, no invented features, no invented metrics or links. Download and social CTAs stay functional and truthful while URLs are unconfigured.

## Placeholder inventory

| Slot | Size | Belongs there |
| --- | --- | --- |
| `hero-plate` | right six columns of hero, full height on desktop | Official mark is final; optional replacement with campaign key art at 4:3 or taller, 1600px minimum |
| `showcase-primary` (`showcasePlate` in `scripts/config.js`) | cols 1-7 at desktop (16:10), 4:3 on phones, 1600 x 1000 minimum | Real app capture; replace image, width, height, alt, caption and title once available |
| Features statement | `#features` band | Verified capability list (names, one-line descriptions, real icons) replacing the single plain statement |
| About body | `#about` | Confirmed team facts if the team wants them published; today only the provenance statement |
| FAQ answers 2-5 | accordion rows | Confirmed app function, supported platforms, update policy, official social profiles |
| Footer Social | Site and Social columns | Real Instagram, X, YouTube profile URLs via `scripts/config.js` |
| Download URL | every `data-download` control | Official app download URL via `scripts/config.js` |

The single most valuable next piece of material is the official download URL, followed by one real app capture at 1600 x 1000 or larger.
