---
name: PANIVO (بانيفو)
description: Arabic-first directory of Saudi doctors and physiotherapists in Riyadh, set as a doctor's letterhead on white paper, with the name in ink blue and a double blue rule under every head.
colors:
  blue: "#0061f3"
  blue-text: "#0052cc"
  sky: "#14b4ff"
  ink: "#001a89"
  plate: "#001a89"
  plate-press: "#00137a"
  paper: "#ffffff"
  ground: "#f6f7fa"
  wash: "#eef3ff"
  wash-press: "#dfe9ff"
  line: "#e4e7ee"
  line-strong: "#cfd5e1"
  text: "#0e1530"
  text-2: "#4a5373"
  text-3: "#666e8c"
  glass: "rgba(255, 255, 255, 0.66)"
  danger: "#b4232f"
  danger-wash: "#fdecee"
  ok: "#0f7a3d"
  ok-wash: "#e6f4ec"
  warn: "#5c4300"
  warn-wash: "#fff3c4"
typography:
  display:
    fontFamily: "Readex Pro Variable, Readex Pro, Tahoma, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.3
  headline:
    fontFamily: "Readex Pro Variable, Readex Pro, Tahoma, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.4
  title:
    fontFamily: "Readex Pro Variable, Readex Pro, Tahoma, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Readex Pro Variable, Readex Pro, Tahoma, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    fontFeature: "tnum"
  label:
    fontFamily: "Readex Pro Variable, Readex Pro, Tahoma, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  card: "22px"
  search: "18px"
  control: "14px"
  inner: "12px"
  pill: "999px"
  round: "50%"
spacing:
  gutter: "1.5rem"
  gutter-wide: "2rem"
  section: "3rem"
  section-wide: "4rem"
  part: "2.5rem"
  card-pad: "1.5rem"
  card-gap: "1.25rem"
  measure: "36rem"
  wrap: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.plate-press}"
  button-quiet:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.blue-text}"
    rounded: "{rounded.control}"
    padding: "0 1.5rem"
    height: "3.25rem"
  button-quiet-hover:
    backgroundColor: "{colors.wash-press}"
  cta-whatsapp:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "3.25rem"
  cta-whatsapp-hover:
    backgroundColor: "{colors.plate-press}"
  cta-call:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "3.25rem"
  cta-call-hover:
    backgroundColor: "{colors.wash}"
  cta-unavailable:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.text-3}"
  search-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.search}"
    height: "4rem"
  search-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.inner}"
    size: "3rem"
  search-button-hover:
    backgroundColor: "{colors.plate-press}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0 1.125rem"
    height: "2.75rem"
  chip-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  label:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.blue-text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.75rem"
  label-demo:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.75rem"
  doctor-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
  avatar-card:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.blue-text}"
    rounded: "{rounded.round}"
    size: "4.5rem"
  avatar-letterhead:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.blue-text}"
    rounded: "{rounded.round}"
    size: "8rem"
  tab-bar:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.pill}"
    padding: "0.4rem"
    width: "22rem"
  tab-item-current:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "3.5rem"
  contact-dock:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.card}"
    padding: "0.625rem"
    width: "32rem"
  round-button:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "3rem"
  treat-tile:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.text}"
    rounded: "{rounded.inner}"
    padding: "0.5rem 1rem"
  group-list:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
  group-row:
    padding: "1rem 1.5rem"
    height: "4rem"
  empty-state:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.card}"
    padding: "2rem 1.75rem"
  field-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0.625rem 0.875rem"
    height: "3rem"
---

# Design System: PANIVO (بانيفو)

## Overview

**Creative North Star: "The Doctor's Letterhead"**

Every doctor in PANIVO is presented the way a clinic presents itself on its own referral paper: the doctor's approved photo, the name set large in ink blue, a double blue rule drawn under the head, and then the letter's sections in reading order. On the doctor's page that order is fixed: نبذة (about), then يعالج (treats), then المعلومات (facts), closed by a single line naming the source and the date it was last checked for the whole profile. The paper is white, the margins are generous, and the page says very little besides what a patient needs to choose and contact a clinic.

The world is Arabic-first and right-to-left, set in one face (Readex Pro, self-hosted) at exactly five sizes, in Modern Standard Arabic. Two values carry the page, ink and white; colour is kept for its jobs. Signal Blue draws the letterhead rule, the links and selection; Letterhead Ink sets names, headings, the reversed WhatsApp plate and every primary action; Sky appears only as the focus ring. There is one ornament (the double rule) and one authored motion (that rule drawing itself under the doctor's name as the page opens). Icons appear only where they are the control. Floating controls that content scrolls beneath (the top bar, the tab bar, the contact dock, the round back, share and save buttons) are liquid glass; content is always paper. The theme is light only.

The category default this world refuses is the cramped stack of doctor cards with icon rows, small text and star ratings, and the retail-app shelf that cuts cards at the screen edge. Here no card is cut, no rating or rank is shown, no portrait appears that the doctor did not approve, and placement is never explained or decorated. The separate static intro page (`public/intro/index.html`) was built with a different kit and is outside this system; do not take values from it.

**Key Characteristics:**
- White paper (#ffffff) and the lightest cool gray as the only grounds.
- Names and headings in Letterhead Ink, bold, on a five-size fixed scale.
- The letterhead double rule (4px + 6px gap + 1px of Signal Blue) as the one ornament, under page titles, section heads, every card head and the doctor's head.
- Whole cards only: two stacked per specialty on a phone, a grid on wider screens.
- A fixed ~36rem reading measure for the doctor page and long text.
- WhatsApp (the ink plate) and call (ink outline) side by side, always together.
- Liquid glass only on floating controls, with a solid paper fallback.
- Light only; one motion moment, reduced-motion safe.

## Colors

Ink and white do the work; the owner's three blues each hold exactly one job.

### Primary
- **Letterhead Ink** (#001a89): doctor names, page titles, section and part heads, the empty-state title, the current specialty chip, the search button, primary buttons, and the reversed WhatsApp plate. The plate token holds the same value so the contact action can be tuned without moving the headings; Pressed Ink (#00137a) is the hover of every ink fill.
- **Signal Blue** (#0061f3): the letterhead double rule, the pressed (saved) heart, the text caret, and the accent of native checkboxes. It is a drawing colour, not a word colour.
- **Link Blue** (#0052cc): every blue word: inline links, «عرض الكل», «ما هو بانيفو؟», breadcrumbs, the specialty label, the placeholder letter in an empty photo circle. It is Signal Blue deepened to 6.0:1 on white so words stay readable.

### Secondary
- **Focus Sky** (#14b4ff): the 3px focus outline (3px offset) on every interactive element, the search field and the whole doctor card. It has no other use.

### Neutral
- **Paper** (#ffffff): the page, every card, grouped lists, the search field and the call button.
- **Counter Gray** (#f6f7fa): the home search sheet, the footer band, empty states, the correction note on the doctor page, treat tiles, and unavailable contact buttons.
- **Blue Wash** (#eef3ff) and **Pressed Wash** (#dfe9ff): the specialty label, the quiet button, the current tab in the top bar, the photo placeholder circle, the demo notice strip, the call button's hover, and the text-selection fill (Pressed Wash, with ink text).
- **Hairline** (#e4e7ee): the ring around cards and grouped lists, row dividers, fact dividers, FAQ dividers and field borders. **Strong Hairline** (#cfd5e1): chip outlines, breadcrumb separators, row chevrons, the card ring on hover, and the scrollbar.
- **Text** (#0e1530) for body copy, **Secondary Text** (#4a5373, 7.6:1) for roles, meta, labels and ledes, **Placeholder Text** (#666e8c, 5.0:1) for placeholders and unavailable actions.
- **Glass** (rgba(255, 255, 255, 0.66)): the translucent white of floating controls only.
- **Status pairs**, used in forms and the admin only: Danger (#b4232f on #fdecee), OK (#0f7a3d on #e6f4ec), Warn (#5c4300 on #fff3c4, also the highlight on unfilled legal placeholders).

### Named Rules
**The One Colour, One Job Rule.** Signal Blue draws; Link Blue speaks; Ink names and acts; Sky focuses. A colour never borrows another's job: no blue headings, no sky accents, no ink links.

**The Two Values Rule.** Ink and white carry every screen. If a screen reads as "blue", too much colour has left its job.

**The Logo-Only Gradient Rule.** Gradients exist only inside the supplied PANIVO artwork in `public/brand/`. The interface itself is flat colour.

## Typography

**Display Font:** Readex Pro Variable (self-hosted from `@fontsource-variable/readex-pro`, with Readex Pro, Tahoma, sans-serif)
**Body Font:** the same face
**Label/Mono Font:** the same face; numbers are tabular throughout.

**Character:** One sturdy, open Arabic sans in four weights. Hierarchy comes from size and ink, never from a second family, italics or letter-spacing.

### Hierarchy
- **Display** (700, 2rem, 1.3): page titles, the home search headline, the doctor's name on the letterhead, and the photo placeholder letter at letterhead size. Always Letterhead Ink.
- **Headline** (700, 1.5rem, 1.4): specialty section heads, the doctor page's part titles (نبذة، يعالج، المعلومات), prose subheads, and the card photo placeholder letter. Always Letterhead Ink.
- **Title** (700, 1.1875rem, 1.4): doctor names on cards and empty-state titles in ink; fact values on the doctor page at 600.
- **Body** (400, 1rem, 1.75): everything else. The doctor's bio and FAQ answers open to 1.9, long legal prose to 1.95, held to the 36rem measure. FAQ questions and footer column heads use body size at 600/700.
- **Label** (500, 0.875rem, 1.6): meta lines, labels, fact names, the source line, breadcrumbs, tab bar names, «عرض الكل», example searches, the footer.

### Named Rules
**The Five Sizes Rule.** Only these five sizes exist (0.875, 1, 1.1875, 1.5, 2rem). A new element takes one of them; there is no sixth size and no fluid type.

**The Ink Head Rule.** Every name and heading is bold Letterhead Ink. Secondary Text never sets a heading, and blue never does.

## Layout

The layout is a single centred column of paper with generous margins. The page wrapper caps at 72rem with a 1.5rem side gutter on phones that widens to 2rem from 48rem. Sections sit 3rem apart on phones and 4rem from 48rem; the doctor page's parts sit 2.5rem apart; the footer starts 4.5rem below content. A heading always has more space above it than below: section heads take the section gap above, then the rule follows at 0.75rem and content at 1.75rem below the rule.

Home opens with the search sheet on Counter Gray (2.75rem/2.5rem vertical padding, 4.5rem/4rem from 48rem, where the sheet centres in a 44rem column): the display headline, one lede line (30rem max), a 4rem-tall search field, example searches as underlined text links, and the five specialties as text chips. Below it, one section per specialty, each a head with «عرض الكل», the rule, and whole doctor cards.

Cards are never cut and never scroll sideways. On phones (below 48rem) a home section stacks its first two cards; specialty and saved pages stack every card. From 48rem cards repack into an auto-fill grid (20rem minimum on home, 21rem elsewhere) with a 1.25rem gap. Specialty chips scroll sideways on phones outside the search sheet and wrap from 48rem.

The doctor page is one letterhead at a fixed 36rem measure, centred, whatever the screen width: wide screens add margin, never line length. Long text pages, ledes and footer notes use the same measure.

Floating chrome reserves its own space: the tab bar floats 1rem above the bottom safe area, and the footer pads its bottom so the gray runs beneath it; on the doctor page the footer clears the contact dock instead. From 64rem the floating tab bar disappears and its three tabs move into the top bar.

### Named Rules
**The Fixed Measure Rule.** The doctor page and long text hold at 36rem. Wider screens get more white paper, never longer lines.

**The Whole Card Rule.** A card is shown whole or not at all: stacked on phones, gridded on wider screens, never cropped by the screen edge.

## Elevation & Depth

Content is nearly flat paper. A doctor card lifts only as much as a sheet resting on a desk: a hairline ring plus one soft, low, ink-tinted shadow, rising a little on hover for fine pointers. Grouped lists carry the hairline ring only; empty states, the correction note and treat tiles are tonal (Counter Gray) with no shadow. The search field is the one content element with a deeper, blue-tinted shadow, because it is the first thing to act on.

The only true layer above content is liquid glass: translucent white (66%) with a 22px backdrop blur and 180% saturation, an inset white highlight, a faint hairline and a soft ink-blue drop. Where the browser cannot blur, glass falls back to solid paper with the same shadow. The top bar uses glass with a single hairline under it instead of the drop shadow. With `prefers-contrast: more`, glass becomes almost opaque (96%) and hairlines and secondary text darken.

### Shadow Vocabulary
- **Card rest** (`box-shadow: 0 0 0 1px #e4e7ee, 0 1px 2px rgba(14, 21, 48, 0.04), 0 14px 34px -20px rgba(0, 26, 137, 0.3)`): every doctor card at rest.
- **Card lift** (`box-shadow: 0 0 0 1px #cfd5e1, 0 2px 4px rgba(14, 21, 48, 0.05), 0 22px 44px -22px rgba(0, 26, 137, 0.38)`): the card under a hovering fine pointer.
- **Search field** (`box-shadow: 0 0 0 1px rgba(0, 26, 137, 0.08), 0 18px 40px -22px rgba(0, 26, 137, 0.45)`): the search field only.
- **Glass** (`box-shadow: 0 1px 0 rgba(255, 255, 255, 0.9) inset, 0 0 0 1px rgba(14, 21, 48, 0.06), 0 14px 36px -14px rgba(0, 26, 137, 0.35)`): the tab bar, the contact dock and the round glass buttons.

### Named Rules
**The Glass Floats Rule.** Glass is reserved for controls that float over scrolling content: the top bar, the tab bar, the contact dock and the round back, share and save buttons. Cards, sheets, lists and text are never glass.

## Shapes

Soft, generous corners, scaled to the size of the thing: cards, grouped lists, empty states, the correction note and the contact dock at 22px; the search field at 18px; buttons, contact buttons and fields at 14px; the search button and treat tiles at 12px. Chips, labels, tabs and the tab bar are full pills. Photos, the placeholder letter circle and the round floating buttons are true circles. Borders are drawn as inset rings or 1px hairlines, never heavy strokes; the call button's outline is the heaviest at 1.5px of ink. The letterhead rule is the one straight, square-ended mark in the system and is never rounded.

## Components

### Buttons
- **Shape:** gently curved (14px), 3.25rem tall, bold label.
- **Primary:** Letterhead Ink fill with white text, 1.5rem inline padding; used for «تصفّح الأطباء» and every form submission.
- **Hover / Press:** the fill deepens to Pressed Ink; on press the button scales to 0.97 over 160ms on the shared ease-out curve. Disabled buttons fade to half opacity.
- **Quiet:** Blue Wash fill with Link Blue text, deepening to Pressed Wash on hover; for secondary routes such as «تصفّح التخصصات الأخرى».
- **Text link button:** Link Blue, 500, no fill, for inline actions inside rows.

### Contact Buttons (signature)
The two ways to reach a clinic always appear together and side by side, WhatsApp first.
- **WhatsApp:** the reversed ink plate: Letterhead Ink fill, white bold text, the WhatsApp glyph at 20px, deepening to Pressed Ink on hover.
- **Call:** paper fill, ink text, a 1.5px inset ink outline, the phone glyph at 19px; Blue Wash on hover.
- **Proportions:** 1.25fr to 1fr on a card; 1.45fr to 1fr in the doctor page's dock, where the WhatsApp label lengthens to «تواصل عبر واتساب» and both grow to 3.5rem.
- **Unavailable:** Counter Gray with Placeholder Text at weight 500, no outline, with a title explaining why (a demo profile, or no number).
- **Press:** scale 0.97.

### Chips
- **Style:** text-only specialty chips, 2.75rem tall pills on paper with a Strong Hairline ring and Text in 500; the ring turns ink on hover; press scales to 0.97.
- **State:** the specialty being browsed is filled Letterhead Ink with white text, moves to the front of the row and stays marked while the visitor reads that specialty.

### Labels
- **Specialty label:** a small pill of Blue Wash with Link Blue label text; on the doctor page it links to the specialty.
- **Demo label:** transparent with a 1px ink ring and ink text, reading «ملف تجريبي»; every demo profile carries it on its card and letterhead.

### Cards / Containers
- **Doctor card:** a small letterhead. Paper, 22px corners, 1.5rem padding, the card-rest shadow. The 4.5rem round photo sits above the name (Title, ink) and role (Secondary Text); the save heart sits at the top inline-end corner. Then the double rule (1.25rem above, 1rem below), the clinic and district, a meta line (years of experience, demo label) in Label size, and the contact pair pinned to the bottom with 1.5rem above it. The whole card is one link (the name's link stretches across it); keyboard focus outlines the whole card in Focus Sky; press scales it to 0.99.
- **Grouped list:** paper, 22px corners, a hairline ring, rows of at least 4rem with 1rem by 1.5rem padding, hairline dividers, a Strong Hairline chevron, Counter Gray on hover.
- **Empty state:** Counter Gray panel, 22px corners, 2rem by 1.75rem padding, an ink Title-size line, one muted sentence and at most one button.

### Inputs / Fields
- **Search field:** 4rem tall paper rounded rectangle (18px) with the search-field shadow, a borderless input at body size, Placeholder Text placeholder, the native clear button hidden, and the ink search button (3rem square, 12px) at the end. The whole field takes the Focus Sky outline when anything inside it is focused. It works without JavaScript as a plain GET to `/search`.
- **Form field:** label in Label size, 500, Secondary Text above a 3rem input with a 1px Hairline border, 14px corners and paper fill. On focus the border turns Signal Blue and a soft sky halo (3px at 35%) appears. Errors sit in a Danger panel at 14px corners.

### Navigation
- **Top bar:** sticky glass, 4.25rem tall, a hairline beneath. The supplied wordmark (1.875rem tall, untouched) at the start; «ما هو بانيفو؟» as a Link Blue label at the end. From 64rem the three tabs (الرئيسية، المحفوظات، الإعدادات) join it as 2.75rem pills in Secondary Text, the current one in ink bold on Blue Wash.
- **Tab bar:** below 64rem, a floating glass pill above the bottom edge, at most 22rem wide, three equal items 3.5rem tall, each a 22px icon over a Label-size name. The current item turns ink, bold, on a faint blue tint. The saved tab carries a count when the visitor has saved doctors. The tab bar is absent on a doctor's page, where the contact dock takes the bottom edge.
- **Breadcrumbs:** Label size, Link Blue links, Strong Hairline slashes, above page titles on specialty and text pages.
- **Footer:** a Counter Gray band with a hairline top, Label-size text, the footer wordmark, ink column heads, Secondary Text links that turn ink on hover, and the medical-disclaimer note at the reading measure.

### The Letterhead Rule (signature)
Two parallel strokes of Signal Blue: 4px above, 1px below, 6px apart (11px in all), full width of its column, square-ended. It sits under page titles, specialty section heads, every doctor card's head and the doctor's letterhead. On the doctor page, as the page opens, it draws in once from the reading start (right) over 700ms on the ease-out curve after a 120ms pause; with reduced motion it is simply there.

### Doctor Page (signature)
- **Detail bar:** sticky below the top bar, holding three round 3rem glass buttons: back to the specialty at the start; share and save at the end.
- **Letterhead:** centred: the 8rem round photo (or the placeholder letter), the name in Display ink, the role and clinic in Secondary Text, then the specialty and demo labels; the rule follows 2rem below.
- **Parts:** نبذة (body at 1.9 line height), يعالج (or يساعد في for physiotherapists) as soft Counter Gray tiles with a hairline ring at 12px, then المعلومات as a definition list of clinic, district (with a map link), experience and languages: names in Label size, values in Title size at 600, hairline-divided.
- **Source line:** one Label-size line in Secondary Text after the facts, naming the source and the last-checked date for the whole profile.
- **Correction note:** a Counter Gray panel at 22px corners with an email-correction link and one muted line.
- **Contact dock:** a floating glass panel (at most 32rem wide, 22px corners, 0.625rem padding) holding only the WhatsApp and call buttons.

### Photo
Round, cover-cropped photos the doctor approved: 4.5rem on cards, 8rem on the letterhead. Until one is approved, a Blue Wash circle holds the first letter of the name in Link Blue, bold (Headline size on cards, Display size on the letterhead).

### Motion
One shared curve (ease-out, cubic-bezier(0.16, 1, 0.3, 1)) and one press duration (160ms). Presses scale controls slightly (0.88 to 0.99 by size); colour changes take 150 to 200ms; the FAQ plus turns 45 degrees when opened. The rule's draw on the doctor page is the only entrance animation. Under `prefers-reduced-motion: reduce` every transition and animation is cut to nothing.

### Named Rules
**The One Ornament Rule.** The double rule is the only decoration in the system. Nothing else (dividers with flourishes, background patterns, corner marks, badges) is added to make a page feel finished.

**The One Moment Rule.** The rule drawing under the doctor's name is the system's single authored motion. Everything else moves only in response to a touch.

**The Control-Only Icon Rule.** An icon appears only where it is the control or names it: WhatsApp, call, search, heart, share, back, the three tabs, the FAQ plus and row chevrons. No icon decorates a fact, a heading or a line of meta.

## Do's and Don'ts

### Do:
- **Do** put the double rule (4px + 6px + 1px, Signal Blue) under every page title, section head, card head and the doctor's letterhead, and nowhere else.
- **Do** set every name and heading in bold Letterhead Ink, at one of the five sizes.
- **Do** keep WhatsApp (the ink plate) and call (the ink outline) together and side by side, WhatsApp first.
- **Do** keep the doctor page in the order photo and name, rule, نبذة, يعالج, المعلومات, then one source and last-checked line for the whole profile, at the 36rem measure.
- **Do** show doctors as whole cards: two stacked per specialty on a phone home, every card stacked on a phone list, an auto-fill grid from 48rem.
- **Do** use liquid glass, with its solid paper fallback, for the top bar, the tab bar, the contact dock and the round floating buttons.
- **Do** give every interactive element the 3px Focus Sky outline, and the whole card when its link is focused.
- **Do** mark every demo profile with the ink-outlined «ملف تجريبي» label.
- **Do** use the supplied logo artwork from `public/brand/` exactly as supplied.

### Don't:
- **Don't** show star ratings, rating numbers, review counts or rank numbers on any page, card or structured data.
- **Don't** add decorative icons beside facts, headings or meta lines; icons are controls only.
- **Don't** make content glass: cards, sheets, lists and text stay paper.
- **Don't** use Focus Sky for anything but focus, or set headings or names in blue.
- **Don't** introduce a sixth type size, a second typeface or fluid type.
- **Don't** cut a card at the screen edge or turn a specialty into a sideways-scrolling shelf.
- **Don't** add a second ornament or a second entrance animation.
- **Don't** add a dark theme; the system is light only until the owner decides otherwise.
- **Don't** add a verification badge or stamp; trust is shown as plain facts with their source.
- **Don't** recolour, stretch, shadow or add gradients to the logo, and don't use gradients anywhere else.
- **Don't** show a doctor's photo the doctor did not approve, or any stock portrait.
- **Don't** take values from the static intro page (`public/intro/index.html`); it is outside this system.
