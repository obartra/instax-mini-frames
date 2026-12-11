# Independent Brutalist website critique

Reviewed 11 December 2026 against `origin/main` (`702a8ee`) in the PR working tree. This reviewer inspected the changes independently and edited only this review document.

**Result: no unresolved P1/P2 website defect found after the corrections below.** This is a website integration review, not manufacturing approval, permission to print, or independent recertification of the CAD.

## Findings corrected during review

1. **P2 — stale download-script cache token could break returning visitors.** The new nullable Brutalist catalog fields initially shipped with the old `downloads.js?v=7561b7460852` URL. A cached old script would construct invalid individual links and dereference `pack.bambu.url` when the Brutalist collection has no Bambu project. The importer now derives JS/CSS versions from content (`tools/import_brutalist.py`, `update_shared`), and I independently checked every versioned HTML JS/CSS reference against its actual file hash. Closed.
2. **P2 — rerunning the importer failed after partially rewriting the delivery.** `update_home` initially searched only for `<div class="cluster">`, although the first import changed that marker to `cluster cluster-four`. I reproduced `ValueError: substring not found` using a temporary copy, without changing the website. The selector now accepts both forms. I independently ran `update_home` twice against the current home markup in a temporary directory and verified byte-identical results. Closed.
3. **P2 — repeated imports duplicated public content.** Subsequent imports initially produced three Brutalist filter options and repeated the README format sentence three times. The importer now normalizes these additions. Current public files contain exactly one option and one sentence; the author's broader 840-file repeat-import record is separately saved in `IMPORT-REPEATABILITY.json`. Closed.
4. **Guide integration was incomplete.** Its printing section initially mixed universal models with project/settings instructions and retained only three collection cards. The current guide distinguishes the formats, includes four color cards, and provides a Brutalist destination at the end. Closed.
5. **P2 — the collection filter set `hidden` without hiding design cards.** The initial mobile downloads screenshot still displayed all 33 designs in the Brutalist-filtered state. Investigation identified `body.door .download-card { display:block }` in `website/fridge.css:296` overriding the less specific `.download-card[hidden]` rule. This was an inherited skin defect exposed by the new collection flow. The author added `body.door .download-card[hidden], body.door .collection-pack[hidden] { display:none }` at `website/fridge.css:394`; I independently checked that this selector wins the cascade. Refreshed desktop/mobile full downloads captures show eight loaded Brutalist cards and one collection pack. Closed.

6. **P2 — download instructions sent universal-model users through native-project steps.** The download page's numbered instructions initially said to open a Bambu project and import its settings JSON without qualifying their scope. I independently inspected the final HTML and importer: the steps now have an explicit “For Bambu Studio projects:” introduction, followed immediately by the universal-model alternative for Brutalist and other slicers. The importer inserts this qualification only once. Closed.

## Independent checks

- Ran `python3 tools/verify_brutalist_assets.py`: all eight two-part, one-color deliveries, 48 image hashes/outlines, individual archives and collection ZIP passed.
- Independently matched all eight download catalog routes and titles to their custody records and gallery entries, and verified each individual archive's own `SHA256SUMS`.
- Inspected the README banner: all four collections are represented with consistent labels and no invented model imagery.
- Inspected saved actual-browser desktop screenshots of the home page, Brutalist hero, angled outline gallery and exploded detail; inspected mobile home/full home, Brutalist hero/full page/grid and back detail. The four-frame home grouping, fridge-door collection panels, slate collection background, two-column mobile gallery and wrapping detail controls are coherent. The visible photo outlines follow their renders; the detail download offers universal 3MF/STL and explains printer selection.
- Checked the nullable-download code path directly: Brutalist does not receive fabricated native Bambu-project or printer-settings buttons.
- Inspected `BROWSER-CHECKS.json` as author-supplied supplementary evidence: it records painted rather than merely non-hidden card counts, four/all collection behavior, printer control behavior and 390-pixel overflow measurements. The screenshot conclusions above come from my own visual inspection.

## Limits and remaining evidence note

The initial `downloads-mobile-full.jpg` exposed the filter defect above and also had blank older lazy-loaded thumbnails. I inspected its replacement and `downloads-desktop-full.jpg`: both now show the filtered collection and all eight thumbnails loaded.

B06 Front has different STL/3MF tessellation counts (50,822 versus 51,962), identical bounds, and near-identical signed volume. Triangle count alone is not a website regression or proof of geometric equivalence. The original approved STL and newly indexed 3MF have separate source provenance; this review does not replace their scoped geometry/fit evidence. Native toolpaths, material behavior and physical fit remain outside this web review.
