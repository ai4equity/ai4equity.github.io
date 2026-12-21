# Website Revision Log

This file records completed revisions to [Songhee Han's website](https://ai4equity.github.io/).
Entries are newest first, using the date in America/New_York. This record begins
on September 29, 2026; earlier history remains in Git.

Maintenance instructions for future revision sessions are in
[AGENTS.md](./AGENTS.md#revision-record-standing-instruction).

## December 21, 2026

### Total funding and CRC award attribution

- **Deployed and verified.** The [Grants](https://ai4equity.github.io/projects)
  header shows **$6,432,270 in total funding raised**. Investigator roles
  remain on the individual project cards.
- The header and cards use the same award amounts in `src/data/projects.ts`.
  The total combines $6,422,320 across five funded projects, including the
  full EPA consortium award, with $9,950 in support for launching AI4Equity Lab.
- Credited the Florida State University Council on Research and Creativity
  (CRC) for Advancing Equity in Online Learning on Grants and About. Kept
  its $20,000 First Year Assistant Professor (FYAP) Grant distinct from the
  $50,000 SEED Grant.
- All 275 tests, formatting, lint, type checking and the production build
  passed. Checked both pages at 320, 375, 620 and 1280 pixels. Verified
  the total, both CRC grants, December 21 footer and favicon in the export.
  Recorded the existing icon’s source and MIT license in the README and public files.
- Verified the sum of the six live cards, the two CRC programs on Grants
  and [About](https://ai4equity.github.io/about#funded-work), the footer
  and the icon files. The navigation links work without trailing slashes.
  The variants `/projects/` and `/about/` returned 404.
- [PR #20](https://github.com/ai4equity/ai4equity.github.io/pull/20) merged as
  [`09f1f05`](https://github.com/ai4equity/ai4equity.github.io/commit/09f1f057023f7bbb8323a50487f79df6d03353b3).
  The [GitHub Pages deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/50905883606) succeeded.

### A3 tabletop illustrations for all six Grants cards

- Replaced the earlier artwork with the selected A3 series to remove the
  decorative sparkles. All six images show learning or research materials
  from above on a gold tabletop. The CRC card pairs a laptop displaying math
  activities and feedback with a student worksheet and counting cubes.
- Added the artwork under `public/images/projects/editorial/tabletop/`,
  updated the six image paths and alt texts in `src/data/projects.ts` and
  documented the style in `AGENTS.md`. The grant details, keywords and
  December 21 footer date are unchanged.
- All 272 tests, formatting, lint, type checking and the production build
  passed. Verified the six exported files against the selected images and
  checked the card layout at 375, 620 and 1280 pixels.
- **Deployed and verified.** The [Grants page](https://ai4equity.github.io/projects)
  served all six selected A3 images byte for byte with their updated alt
  texts. All visible grant text matched the previous release.
- [PR #18](https://github.com/ai4equity/ai4equity.github.io/pull/18) merged as
  [`5a0ecb5`](https://github.com/ai4equity/ai4equity.github.io/commit/5a0ecb5be9858a7faeaf37565827f618ebe0bb7b).
  The [GitHub Pages deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/50863672986) succeeded.

### Editorial illustrations for all six Grants cards

- Applied the selected editorial print set to all five Funded Projects and
  the AI4Equity Lab card under Additional Support. The six illustrations share
  a teal, cream and gold palette and contain no people or text. The CRC image
  pairs a laptop activity with a matching student worksheet.
- Updated the six image paths and descriptions in `src/data/projects.ts`.
  The grant details, keywords and December 21 footer date are unchanged.
- All 272 tests, formatting, lint, type checking and the production build passed.
  Checked all six images and alt texts against the selection, confirmed the
  rendered text was unchanged and verified the layout at 375, 620 and 1280 pixels.
- **Status: deployed and verified.** The [Grants page](https://ai4equity.github.io/projects)
  displayed all six new image paths and descriptions. Each live image matched
  the approved Style A file byte for byte. All visible grant text matched the
  previous release.
- [PR #16](https://github.com/ai4equity/ai4equity.github.io/pull/16) merged as
  [`58573c1`](https://github.com/ai4equity/ai4equity.github.io/commit/58573c12593fc98c56ff54319492453fdd429eea).
  The [GitHub Pages deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/50860220498) succeeded.

### CRC SEED Grant math lesson planning illustration

- Replaced the workshop scene on Grants with two teachers using a laptop
  to plan a math lesson and review AI feedback. Kept the three keywords,
  award details and December 21 footer date unchanged.
- Added descriptive alt text for the new illustration. Other cards keep
  their existing titles as the default alt text.
- All 272 tests, formatting, lint, type checking and the production build passed.
  Verified the laptop screen and teachers remained visible at browser widths of
  375, 620 and 1280 pixels.
- **Status: deployed and verified.** The [Grants](https://ai4equity.github.io/projects)
  page served the [lesson planning illustration](https://github.com/ai4equity/ai4equity.github.io/blob/90f0dff8bca930ab92d3a722bbed4b66d2155dad/public/images/projects/crc-math-lesson-planning.jpg)
  with its new alt text. The live file matched the original byte for byte.
  Confirmed **AI Feedback**, **Mathematical Reasoning** and **Teacher PD**
  remained on the card and the award details matched About.
- [PR #14](https://github.com/ai4equity/ai4equity.github.io/pull/14) merged as
  [`90f0dff`](https://github.com/ai4equity/ai4equity.github.io/commit/90f0dff8bca930ab92d3a722bbed4b66d2155dad).
  The [GitHub Pages deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/50855238971) succeeded.

### CRC SEED Grant illustration and keywords

- Replaced the individual teacher illustration on Grants with a workshop
  scene. Added **Teacher PD** alongside **AI Feedback** and **Mathematical
  Reasoning**. The award details and December 21 footer date are unchanged.
- All 271 tests, formatting, lint, type checking and the production build passed.
  Confirmed all three keywords and the new image fit at 375, 620 and 1280 pixels.
- **Status: deployed and verified.** The live [Grants](https://ai4equity.github.io/projects)
  card showed all three keywords and used the new illustration, which matched
  the exported file byte for byte. The title, PI role, funder, dates and award
  still matched [About](https://ai4equity.github.io/about#funded-work).
- [PR #12](https://github.com/ai4equity/ai4equity.github.io/pull/12) merged as
  [`6763db9`](https://github.com/ai4equity/ai4equity.github.io/commit/6763db91b51facfe5fb30123a0235c4725d49d77).
  The [GitHub Pages deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/50854033166) succeeded.

### CRC SEED Grant for K-12 mathematics teaching

- Added “Strengthening and Assessing K-12 Teachers’ Judgment of AI Feedback to
  Support Student Mathematical Reasoning” as the first award on Grants and in
  Funded Work on About. Songhee Han is PI on this $50,000 Florida State
  University Council on Research and Creativity (CRC) SEED Grant, which runs
  from February 2027 through January 2029.
- Added an AI-generated illustration of a teacher comparing feedback with
  student work. Updated the shared footer and its test to December 21, 2026.
- All 271 tests, formatting, type checking, lint and the production build passed
  locally. The entries fit at browser widths of 375, 620 and 1280 pixels.
- **Status: deployed and verified.** After Git sign-in was restored, the
  [Grants](https://ai4equity.github.io/projects) and
  [About](https://ai4equity.github.io/about#funded-work) pages showed the new
  grant first with the correct title, PI role, funder, dates and amount. Both
  retained the EPA amount of $6,307,106 and displayed the December 21 footer.
  The live illustration matched the source file byte for byte.
- [PR #10](https://github.com/ai4equity/ai4equity.github.io/pull/10) merged as
  [`0145487`](https://github.com/ai4equity/ai4equity.github.io/commit/0145487186110d5890c5f80316955d5447819ba3).
  The [GitHub Pages deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/50853094837) succeeded.

## September 29, 2026

### Session closeout

- **Status: documentation only.** The requested website revisions are complete;
  their deployment and verification results are recorded below. The user
  confirmed the PDF opens successfully and finished revisions for now.
- Hosting capacity checked against
  [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits):
  the published site is limited to **1 GB**, with a **100 GB/month soft bandwidth
  limit**. The latest local production export contains 143 files totaling
  **5,359,088 bytes (about 5.36 MB)**, including the PDF at **705,673 bytes (about
  0.71 MB)**. At that PDF size, 100 files total about 71 MB and 500 about 353 MB;
  capacity depends on file size and download traffic. These figures are a
  September 29 snapshot, not a quota reservation.
- Future unlisted downloads belong in `public/files/` and require deployment
  before their direct URLs work. The folder is not a browsable file index, and
  its contents remain public.
- The standing instruction in `AGENTS.md` remains in place: update this record
  after future completed revisions and verify publication before marking work
  deployed. This documentation update does not change the footer date.

### Unlisted AIRiAL 2026 schedule and program PDF

- Added the supplied eight-page PDF as
  `public/files/airial-2026-schedule-and-program.pdf` for access by direct URL.
- Kept it out of website pages, navigation, and the sitemap, as requested.
  The hosted file is public; unlisted does not mean access-restricted.
- Confirmed the copied file is byte-for-byte identical to the supplied PDF.
- Validation: all 271 tests, formatting, lint, and the production build passed.
  The exported PDF matched the original, with no links in the exported HTML or
  sitemap.
- **Status: deployed and verified**. The public URL returned the PDF with the
  correct content type and byte-for-byte identical contents. Confirmed the live
  homepage/navigation and sitemap do not link to it.
- Direct URL: [AIRiAL 2026 Schedule and Program](https://ai4equity.github.io/files/airial-2026-schedule-and-program.pdf).
- Follow-up on a reported 404: both the direct URL and a URL with a fresh query
  string returned HTTP 200 and matched the original PDF. The user confirmed
  [this link works](https://ai4equity.github.io/files/airial-2026-schedule-and-program.pdf?v=20260929).
  No server-side failure was reproduced, and no additional website change was
  needed.
- Release: [PR #7](https://github.com/ai4equity/ai4equity.github.io/pull/7),
  merge commit `a3ecb38`;
  [successful deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/36585074548).

### EPA entry formatting on Grants and About

- Matched the EPA card on Grants to the other cards: title case for the project
  title, **Co-PI role (Education Lead).** at the start of the description, and
  **Total award** without a colon.
- Matched the About page's Funded Work list: project title, role, funder, compact
  date range (**Jan 2027-Dec 2028**), and award amount. Removed the citation-style
  author prefix from both entries.
- Updated `src/data/projects.ts` and `src/data/about.ts`. Preserved the award and
  cost-share amounts, the EPA illustration, and the two selected tags.
- Validation: all 271 tests, formatting, lint, and the production build passed.
  Verified title case, role wording, and field order in both exported pages.
- **Status: deployed and verified**. Confirmed both live entries use the matching
  title case, role wording, and field order; also checked the award details,
  image, two tags, and current footer date.
- Release: [PR #5](https://github.com/ai4equity/ai4equity.github.io/pull/5),
  merge commit `c0d22a4`;
  [successful deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/36582873243).

### Footer update date

- Changed the shared footer from **Last update: August 15, 2026** to
  **Last update: September 29, 2026**.
- Updated `src/components/Template/Footer.tsx` and its existing test in
  `src/components/__tests__/Template/Footer.test.tsx`.
- Validation: all 271 tests, formatting, lint, and the production build passed.
- **Status: deployed and verified** on the live homepage and Grants page.
- Release: [PR #3](https://github.com/ai4equity/ai4equity.github.io/pull/3),
  merge commit `ea6ee99`;
  [successful deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/36581188686).

### EPA grant image and key phrases

- Added an AI-generated environmental education illustration to the EPA grant
  card on [Grants](https://ai4equity.github.io/projects), matching the textured
  teal, cream, and warm gold style of the other grant images.
- The image depicts educators using a tablet for outdoor environmental learning.
  Saved it as `public/images/projects/epa-environmental-education.jpg` and
  referenced it in `src/data/projects.ts`.
- Kept only **Environmental Education** and **AI-Enhanced Learning** as the card's
  key phrases; removed **Place-Based Learning** from the tags.
- Validation: all 271 tests, formatting, lint, and the production build passed.
- **Status: deployed and verified**. The live card showed the image and exactly
  the two requested tags; the downloaded image matched the saved asset.
- Release: [PR #2](https://github.com/ai4equity/ai4equity.github.io/pull/2),
  merge commit `6f53d9e`;
  [successful deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/36580460271).

### EPA grant added to Grants and About

- Added the following award as the first entry on
  [Grants](https://ai4equity.github.io/projects) and under **Funded Work** on
  [About](https://ai4equity.github.io/about):

  > Han, S. (Co-PI; Education Lead). A national consortium for just-in-time,
  > AI-enhanced, place-based environmental education training. Funded by the
  > U.S. Environmental Protection Agency. January 2027-December 2028.
  > Total award: $4.65M plus $1.66M in cost share.

- Updated `src/data/projects.ts` and `src/data/about.ts`.
- Validation: all 271 tests, formatting, lint, and the production build passed.
- **Status: deployed and verified**. Confirmed the complete award details and
  first-entry placement on both live pages.
- Release: [PR #1](https://github.com/ai4equity/ai4equity.github.io/pull/1),
  merge commit `1804ed7`;
  [successful deployment](https://github.com/ai4equity/ai4equity.github.io/actions/runs/36579487351).
