# Accessibility Conformance Report

**Product:** Present Value Visual Calculator (Friedman Economic Games, Proposal 24), West Texas A&M University, Paul and Virginia Engler College of Business
**Version:** Revised experiment lab, commit `e4b286c` (the published page matched this commit when tested)
**Report date:** 2026-12-19
**Assessment:** The activity meets every WCAG 2.2 and WCAG 2.1 Level A and AA criterion tested. No failures were found. The notes at the end list three smaller points that are not failures. The assessment covers the whole page, including every optional panel. It does not cover the course platform or external hosting.

## Methods and limits

- Read the source (`index.html`, `styles.css`, `js/`, `assets/cob-brand.css`) against the W3C WCAG 2.1 and 2.2 Recommendations. Checked HTML structure, unique IDs, ARIA references, accessible names, roles, states and live regions.
- Used the published page in a Chromium-based browser. Opened every panel and state: the orientation disclosure, a saved comparison, the rate-sensitivity chart and table, each of the four learning prompts, an invalid amount with the draft warning, 1 and 12 payments, and both timeline views.
- Walked the page with the Tab key from the skip link back round to the skip link. Moved the rate with the arrow keys. Ran Select, Earlier, Later, Edit amount, Add, Remove, Undo, Redo, Save, Restore, Clear, Reset, each prompt and Check this prompt, and recorded where focus landed and what the status region announced after each.
- Checked reflow at 320 CSS pixels with every panel open, 200% root text size, and the WCAG 1.4.12 text-spacing overrides at 320 pixels, scripting a search for content wider than the viewport and for clipped text.
- Measured contrast with the WCAG relative-luminance formula, from computed colours on the live page and from the stylesheet for states that appear only after an action (hover, invalid, pressed).
- Bars were not dragged with a real pointer. Drag behaviour (selection on press, Escape and pointer cancel) is described from `js/app.js`, and the invalid-entry guards on Undo, Redo, Save, Restore, Export and Print from its `requireValid` function; Check this prompt's guard was exercised.
- No screen reader, speech-input software, forced-colours mode, physical phone or student testing was performed. Axe or a similar automated checker was not run.

## WCAG 2.1 conformance

Related criteria share a row when the evidence applies to all of them. Supports means the assessment found no failure. Not Applicable means the activity has no relevant content or action.

| SC | Criterion | Level | Status | Evidence |
|----|------|-------|--------|-------|
| 1.1.1 | Non-text Content | A | Supports | The seal has alternative text. The masthead rule and legend swatches are hidden from assistive technology next to their text labels. The payment timeline is an image named by its heading and described by a hidden summary that lists every payment's amount, year and present value and the net present value; the cash-flow table gives the same values. The sensitivity chart is an image with a visible summary and a captioned table of values. |
| 1.2.1–1.2.5 | Time-based media | A, AA | Not Applicable | No audio or video. |
| 1.3.1–1.3.3 | Structure, sequence and cues | A | Supports | Landmarks, one `h1` and section `h2`s, labelled regions, a fieldset with legend for the timeline buttons, and captioned tables with row and column headers. Every table input has its own label ("Payment 1 amount in dollars"). Reading order matches the visual order. Instructions that mention shape or position ("outline", "hatching", "the shadows at the left", "above zero") describe the picture; the table, totals and formula carry the same information without it. |
| 1.3.4 | Orientation | AA | Supports | No orientation lock. The workspace stacks below 1000 pixels. |
| 1.3.5 | Input purpose | AA | Not Applicable | No personal information fields. |
| 1.4.1 | Use of Color | A | Supports | Receipts and outflows differ in colour and also sit above or below the zero line, with signed amounts in the table. The selected payment is drawn with a 4-pixel outline instead of 2 pixels, joined to its shadow by a dashed guide, named in the Selected payment panel, and marked `aria-pressed` in the table. Pressed timeline and prompt buttons also change the scale note or prompt instruction text. |
| 1.4.2 | Audio Control | A | Not Applicable | No audio. |
| 1.4.3 | Contrast | AA | Supports | Every text pair passes; the lowest is 5.33 to 1 (masthead college line). See measured pairs below. |
| 1.4.4 | Resize Text | AA | Supports | At 200% root text size the content wraps, no controls overlap, and nothing outside the scrolling chart and table regions overflows. The chart text scales with browser zoom. |
| 1.4.5 | Images of Text | AA | Supports | Live text throughout, including chart labels. The seal identifies the institution. |
| 1.4.10 | Reflow | AA | Supports | At 320 CSS pixels the page does not scroll horizontally with every panel open. The payment timeline (kept at 760 pixels so its labels stay readable), the sensitivity chart and the data tables scroll inside their own keyboard-focusable, labelled regions, which the criterion allows for graphs and data tables. |
| 1.4.11 | Non-text Contrast | AA | Supports | Receipt bars 7.00 to 1, outflow bars 6.26 to 1, present-value hatching 7.00 to 1, selected outline and sensitivity curve 14.17 to 1, axes 7.00 to 1, input borders 4.54 to 1, invalid-field border 7.33 to 1, focus outline 12.91 to 1 or more. The light grid lines in both charts are not needed to read a value: every gridline has a dollar label and the tables give the figures. Disabled controls are exempt. |
| 1.4.12 | Text Spacing | AA | Supports | With line height 1.5, paragraph spacing 2 em, letter spacing 0.12 em and word spacing 0.16 em at 320 pixels, nothing was clipped or overflowed. |
| 1.4.13 | Hover or Focus | AA | Supports | The only hover content is the browser's own `title` tooltip on payment bars, which repeats the table values. |
| 2.1.1–2.1.2 | Keyboard and traps | A | Supports | Every control is reachable with Tab and operable with Enter, Space or arrow keys. Dragging a bar has keyboard equivalents: the Year field and the Earlier and Later buttons; payments are selected with the table's Payment buttons. The scrolling regions take focus so they can be scrolled from the keyboard. Focus moves past the last link back to the browser and the skip link. No traps. |
| 2.1.4 | Character shortcuts | A | Not Applicable | No single-character shortcuts. Escape cancels a pointer drag only while one is in progress. |
| 2.2.1–2.2.2 | Timing and motion | A | Not Applicable | No time limits, animation or automatic updates. |
| 2.3.1 | Flashes | A | Supports | No flashing content. |
| 2.4.1–2.4.3 | Bypass, title and focus order | A | Supports | A skip link is the first focusable item and becomes visible on focus. The page title names the activity. Tab order follows the visual order. When an action disables or removes the focused control, focus moves to a sensible neighbour: Earlier at year 0 moves to Later, Later at year 30 to Earlier, the last Undo to Redo and the last Redo to Undo, Remove to the newly selected payment, Add to the new payment's amount, Clear comparison to Save comparison, and loading a prompt to the rate field. |
| 2.4.4 | Link Purpose | A | Supports | Each project-notes link names its document. |
| 2.4.5 | Multiple Ways | AA | Not Applicable | A single page. |
| 2.4.6–2.4.7 | Headings, labels and focus | AA | Supports | Descriptive headings and labels. Every focusable element, including the scrolling regions and disclosure summaries, shows a 3-pixel maroon outline. |
| 2.5.1–2.5.2 | Gestures and cancellation | A | Supports | No path-based or multipoint gestures. A drag moves the payment while the pointer moves and, per the source, can be reversed by dragging back, pressing Escape before release, or Undo afterwards; a cancelled pointer restores the original year. Buttons activate on release. |
| 2.5.3 | Label in Name | A | Supports | Every control's accessible name contains its visible label. The table's Payment buttons are named "Select payment 1" and so on, which contains the visible "Payment 1". |
| 2.5.4 | Motion Actuation | A | Not Applicable | No device motion commands. |
| 3.1.1 | Page language | A | Supports | Root language is English. |
| 3.1.2 | Language of parts | AA | Not Applicable | English throughout. |
| 3.2.1–3.2.2 | Focus and input | A | Supports | Focus never changes context. Editing an amount, year or rate recalculates the same page. Loading a prompt or resetting replaces the payments, but only from a button whose label says so, and Undo restores the previous experiment. |
| 3.2.3–3.2.4 | Consistency | AA | Supports | One page with consistent controls and terms. |
| 3.3.1–3.3.2 | Errors and labels | A | Supports | Every field has a label and the limits are stated in the orientation text and table help. An invalid amount, year or rate is described in text under the field, marked `aria-invalid`, linked with `aria-describedby`, and announced. A visible warning says the results still use the last valid values. Undo, Redo, Save, Restore, Export, Print and Check this prompt refuse to act while an entry is invalid, focus it, and say why. |
| 3.3.3 | Error Suggestion | AA | Supports | Messages give the allowed range or precision, for example "Use a whole year from 0 to 30." |
| 3.3.4 | Error Prevention | AA | Not Applicable | No legal, financial or stored-data transactions; the experiment is local and lost on reload. |
| 4.1.1 | Parsing | A | Supports | No duplicate IDs, including the generated table rows; every `aria-labelledby`, `aria-describedby` and `label for` target exists. Retained for WCAG 2.1 only. |
| 4.1.2 | Name, Role, Value | A | Supports | Native controls throughout. The timeline, prompt and Payment buttons expose `aria-pressed`; disclosures use `details` and `summary`; invalid fields expose `aria-invalid`. |
| 4.1.3 | Status Messages | AA | Supports | One polite, atomic status region announces selections, moves, additions, removals, rate and amount changes with the new net present value, input errors, undo and redo, comparisons, prompt loading and checking, resets and the CSV export. |

## Additional WCAG 2.2 criteria

| SC | Criterion | Level | Status | Evidence |
|----|------|-------|--------|-------|
| 2.4.11 | Focus Not Obscured | AA | Supports | No sticky headers or overlays. |
| 2.5.7 | Dragging Movements | AA | Supports | Dragging a bar is optional: the Year field and the Earlier and Later buttons change the date with single clicks or typing. |
| 2.5.8 | Target Size | AA | Supports | Buttons, fields, the range slider, links and summaries are at least 44 CSS pixels tall. The "Keep dollar scale fixed" checkbox is 20 pixels, but its 44-pixel label also toggles it. The bars' pointer targets in the timeline are about 20 pixels wide at the 760-pixel chart width; the criterion's equivalent-control exception applies, because each payment's 44-pixel Payment button, Year field and Earlier and Later buttons do the same jobs. |
| 3.2.6 | Consistent Help | A | Not Applicable | No repeated help mechanism. |
| 3.3.7 | Redundant Entry | A | Not Applicable | Nothing entered earlier is asked for again. |
| 3.3.8 | Accessible Authentication | AA | Not Applicable | No authentication. |

## ADA Title II

The U.S. Department of Justice's April 2024 Title II rule adopts WCAG 2.1 Level AA as the technical standard for state and local government web content. This activity meets every criterion of that standard tested.

## Measured contrast

Ratios use WCAG relative luminance. The minimum is 4.5 to 1 for ordinary text, 3 to 1 for large text and for the non-text indicators at the end of the table.

| Element | Foreground | Background | Ratio | Result |
|---------|-----------|-----------|-------|--------|
| Panels, totals, table and chart text | #29282b | #ffffff | 14.66 | Pass |
| Page text, headings and footer | #29282b | #f6f4f1 | 13.35 | Pass |
| Formula, table headers and selected row | #29282b | #f7f5f6 | 13.50 | Pass |
| Selected payment panel | #29282b | #fcfafb | 14.10 | Pass |
| Draft warning | #29282b | #fff4e9 | 13.52 | Pass |
| Timeline chart labels | #2a2a2a | #ffffff | 14.35 | Pass |
| Eyebrow and step labels | #5c0025 | #f6f4f1 | 12.91 | Pass |
| Step label, selected payment panel | #5c0025 | #fcfafb | 13.64 | Pass |
| Links, button text and skip link | #5c0025 | #ffffff | 14.17 | Pass |
| Button text, hover | #5c0025 | #f1e7ec | 11.73 | Pass |
| Scale note and chart help | #595959 | #ffffff | 7.00 | Pass |
| Prompt numbers (85% opacity) | #742646 | #ffffff | 9.92 | Pass |
| Prompt numbers, pressed | #e7d9de | #5c0025 | 10.35 | Pass |
| Net present value, primary and pressed buttons | #ffffff | #5c0025 | 14.17 | Pass |
| Primary button, hover | #ffffff | #7c1640 | 10.26 | Pass |
| Pressed button, hover | #ffffff | #740f38 | 11.24 | Pass |
| Error text | #9a3400 | #ffffff | 7.33 | Pass |
| Error text, selected row | #9a3400 | #f7f5f6 | 6.75 | Pass |
| Disabled button (exempt) | #595959 | #f1f1f1 | 6.20 | Pass |
| Disabled Check this prompt (exempt) | #595959 | #eeeeee | 6.04 | Pass |
| Masthead university | #2a2a2a | #ffffff | 14.35 | Pass |
| Masthead college | #6b6b6b | #ffffff | 5.33 | Pass |
| Receipt bars and legend swatches | #1a5a9e | #ffffff | 7.00 | Pass |
| Outflow bars | #9a4a00 | #ffffff | 6.26 | Pass |
| Present-value hatching and chart axes | #595959 | #ffffff | 7.00 | Pass |
| Selected bar outline, guide and sensitivity curve | #5c0025 | #ffffff | 14.17 | Pass |
| Date stems and input borders | #767676 | #ffffff | 4.54 | Pass |
| Button borders | #9b9194 | #ffffff | 3.06 | Pass |
| Invalid-field border | #9a3400 | #ffffff | 7.33 | Pass |
| Focus outline | #5c0025 | #f6f4f1 | 12.91 | Pass |
| Sensitivity grid lines (not required; labelled and tabulated) | #a8989e | #ffffff | 2.75 | Not required |
| Timeline grid lines (not required; labelled and tabulated) | #dddddd | #ffffff | 1.36 | Not required |

## Notes that are not failures

- `aria-label` on the plain `div`s "Experiment tools" and "Present-value totals" has no effect, because browsers do not name elements without a role. Their buttons and figures are still announced with their own labels, so nothing is lost.
- Loading a prompt moves focus to the rate field, including for "receive it earlier" and "cancel payments", whose instructions ask for a year change. The move is announced with the instruction, so the order is predictable, but a screen-reader user then has to find the Year field in the table.
- In the source, selecting a payment by pressing on its bar happens on pointer down, as drag selection usually does. It changes only which payment is followed and can be changed back at once.
