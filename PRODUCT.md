# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Patients and families in Riyadh, of any nationality**, looking for a doctor or physiotherapist on their phone. Many arrive from social media posts and ads, on mid-range Android phones, often outdoors. Their job: find a suitable specialist quickly, trust what they read, and contact the clinic.
- **The owner (admin)**: a non-technical founder who adds and edits doctor profiles, records consent, sets the order in which doctors appear, and reads WhatsApp click counts in `/admin`.

## Product Purpose

PANIVO (بانيفو) is a mobile-first directory of **Saudi** doctors and physiotherapists in Riyadh. Phase 1 lists profiles and sends patients to the clinic on WhatsApp; nothing is booked or paid on the site. Success for the 90-day test: WhatsApp clicks per month (>300 → phase 2; 100–300 → improve marketing; <100 → rethink).

## Positioning

- Every published profile has the doctor's consent, a source and a last-checked date, recorded in admin. The public page shows neither a «موثّق» badge nor the source line (owner, 2026-12-13): the doctor's photo (with approval) leads each profile. Correction requests stay reachable from the footer and Settings, not on the doctor page.
- Placement is never sold and there are no paid ads for doctors.
- Contact goes straight from the patient to the clinic.

## Operating Context

- Specialties: جلدية، تجميل وليزر، عيون، أسنان، علاج طبيعي.
- Launch city: Riyadh only. Every specialty × city page needs its own written text.
- Contact is a WhatsApp deep link with a prefilled message, plus a call button (the clinic's phone, else its WhatsApp number); only WhatsApp click count + date per profile is stored.
- Admin workflow: draft → published (publishing needs a consent date), temporary hide, photo upload only with the doctor's approval, audit log. Correction/removal requests arrive by email (`CONTACT_EMAIL`); the site has no correction form.

## Capabilities and Constraints

- Public order of doctors is set manually by the owner. **The site does not describe or mention any ranking or ordering method.** No "how we rank" page for now.
- No star ratings, rating numbers or review counts anywhere public.
- Physiotherapists are «أخصائي/أخصائية علاج طبيعي», never «د.» unless a documented title supports it.
- Doctors listed are Saudi nationals (owner's selection policy). The site stores no nationality data and never infers nationality from a name or photo.
- No "nearest to you" or location features until a native app exists.
- Server-rendered pages, readable without JavaScript; built for search engines and AI assistants. `SITE_LIVE=false` keeps everything `noindex` and shows demo data.
- Doctors only for now (owner, 2026-11-17): no public clinic pages. Clinics exist in admin as the doctor's workplace; the home page is one shelf per specialty.
- Stack: Next.js (App Router) + Postgres (Supabase in production) on Vercel.

## Brand Commitments

- Name: PANIVO, Arabic بانيفو. Trademark check with SAIP still pending.
- Logo: the owner's P mark (bar + D bowl + circle) and the lowercase geometric "panivo" wordmark, supplied as images (`public/brand/`). Do not recolor, stretch or add effects.
- Colors fixed by the owner: #0061F3 primary, #14B4FF light, #001A89 dark; everything else white and light gray. **Light only** (owner, 2026-12-13: dark mode removed as less professional). Gradients only inside the logo.
- Arabic-first, right-to-left. Site copy is consistent Modern Standard Arabic (فصحى); no colloquial words mixed in.
- A custom Arabic web font, self-hosted (no external font services).
- Reference feel (owner, 2026-12-13): a professional healthcare app, never a retail or delivery app. Generous space, nothing cramped, no small decorative icons. Liquid-glass translucency is welcome on floating controls (tab bar, contact dock), never on content.

## Evidence on Hand

- Doctor data is currently fictional demo data (`demo-` profiles, marked «تجريبي»). No real doctors, photos, clinic photos, testimonials or press yet. Do not fabricate any of them, and do not use stock photos of doctors.
- Legal pages (terms, privacy) exist as drafts awaiting a Saudi lawyer; placeholders: [اسم الجهة], [رقم السجل التجاري], [إيميل التواصل].

## Product Principles

1. Contacting the clinic is the one action that matters; everything leads to the WhatsApp button.
2. Trust is earned quietly: every profile is consented and sourced in admin; the page stays clean (photo, bio, treats, facts).
3. Never fake: no invented doctors, reviews, photos or rankings presented as real.
4. Few words: patients scan, they don't read.

## Accessibility & Inclusion

- Readable outdoors on mid-range phones: WCAG AA contrast (4.5:1 for body text), 44px touch targets.
- Respect reduced motion and the user's text size.
