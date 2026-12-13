---
version: 1
slug: "src-app-site-page-tsx"
primary_target: "src/app/(site)/page.tsx"
related_targets: ["src/app/(site)","src/app/admin"]
---

# Surface brief: PANIVO app (home, doctor, specialty, clinic, settings, admin)

Scope: the working app surfaces. Visitor mode: Operate. Build path: code-led.
Audience and job: patients (any nationality) on mid-range phones in Riyadh find a Saudi specialist, trust the profile, and open WhatsApp to the clinic. The owner manages profiles in /admin.
Constraints: brand blues #0061F3 / #14B4FF / #001A89 on white and light gray, gradients only inside the supplied logos, self-hosted Arabic face, MSA copy, no ratings, no ranking language, no stock doctor photos, server-rendered.

## Direction contract

THESIS: Each doctor is presented as the clinic's own letterhead: the approved photo, the name set large in ink blue, a double blue rule under the head, then the letter's sections in reading order (نبذة، يعالج، المعلومات). It refuses the category default of cramped card stacks with icon rows, small text and ratings, and the retail-app shelf look.

OWN-WORLD: White paper on white and the lightest gray; generous margins (24px phone gutters, 40px+ between sections, more space above a heading than below). Readex Pro, a five-step fixed scale. Ink #001A89 for names, headings and the reversed WhatsApp plate; #0061F3 for the letterhead double rule, links and selection fills; #14B4FF for focus only. No decorative icons; icons only where they are the control (WhatsApp, call, search, heart, back, tabs). Floating chrome (tab bar, contact dock, detail buttons) in liquid-glass translucency at the owner's request, because content scrolls beneath it; content surfaces are never glass. Light only.

STORY: The visitor searches or picks a specialty, reads one doctor's letterhead in a calm order, and contacts the clinic by WhatsApp or a call.

FIRST VIEWPORT: Top bar: wordmark (start), «ما هو بانيفو؟» (end). A generous search sheet: a large ink headline, one line beneath, a 64px search field, and example searches as tappable lines; the five specialties as text chips. Then the first specialty heading over the double rule and the first letterhead card (photo, name, role, clinic, experience, WhatsApp + call). Floating glass tab bar above the bottom edge.

FORM: The doctor's letterhead (referral-letter paper), grounded candidate 3 of 7. seed:d65b456c6db9a0fe
Signature move: the letterhead double rule (4px + 1px, 6px apart, #0061F3) under every doctor head and section head; it is the page's one ornament.
Raises:
- From the orienteering map: one colour, one meaning; blue is the rule and links, ink is names and the contact plate, sky is focus.
- From the dark developer console: the contact actions stand alone in deliberate empty space (the dock holds nothing else).
- From the centre-rail reference setting: a fixed reading measure on the doctor page (about 36rem); wide screens add margin, never line length.
- From the doujin catalog: on wide screens doctors repack as whole cards in a grid, never cut cards.
- From the transit diagram: the chosen specialty stays marked in the chips while you browse it.
- From Ikeda's datamatics: two values carry the page (ink and white); colour is reserved for its jobs.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## History

2026-11-17: verification-stamp world (retired: the owner removed «موثّق», asked for photos, then dark mode). 2026-12-13: owner asked for a full redesign: no delivery-app reference, research the best doctor apps, generous space, no small decorative icons, doctor page ordered bio → treats → facts, light only, WhatsApp + call, liquid-glass inspiration for floating chrome. Direction chosen from three rendered options: the letterhead.
