---
name: Fabrício Monteiro Portfolio
description: Shared design foundations extracted from the Framer homepage prototype.
colors:
  page-background: "#F4F2ED"
  card-surface: "#FFFFFF"
  dark-surface: "#111111"
  primary-button: "#0B0B0B"
  primary-text: "#111111"
  body-text: "#45453F"
  text-on-dark: "#F5F3EE"
  accent-on-dark: "#A9D967"
  recent-role-marker: "#506E2A"
  timeline-rule: "#D4D1C7"
typography:
  intro-heading:
    fontFamily: "Inter, sans-serif"
    fontSize: "46px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  timeline-company:
    fontFamily: "Inter, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.44
  timeline-role:
    fontFamily: "Inter, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.44
  timeline-date:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.44
  timeline-heading:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
  bio-body:
    fontFamily: "Instrument Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  card: "10px"
  media: "12px"
  portrait: "14px"
  pill: "999px"
spacing:
  compact: "8px"
  grouped: "12px"
  comfortable: "16px"
  phone-gutter: "20px"
  section-gutter: "28px"
components:
  career-link:
    backgroundColor: "{colors.primary-button}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0px 22px"
    height: "46px"
  skills-card:
    backgroundColor: "{colors.card-surface}"
    rounded: "{rounded.card}"
    padding: "22px"
---

## Overview

The portfolio should feel like meeting a person and getting a clear account of their work. A visitor should understand Fabrício’s engineering focus in a quick scan, then be able to follow the career story and get in touch.

This is a baseline extracted from the editable Framer prototype. The palette and type pairings describe this draft. The next concept can change their expression while keeping the reading order and component roles recognizable. Framer Assets holds the shared styles. The frontmatter records the current values for work in this repository.

The portfolio’s strongest source of distinctiveness is the material only Fabrício can provide: a real portrait, the language he uses to describe his work, and the path from frontend and mobile engineering into larger product and full-stack responsibilities. Use the career timeline as the first place to explore that identity. The stock workspace image is temporary art direction, and the portrait currently uses a labeled placeholder.

## Colors

Use the warm page background for long reading and white surfaces for grouped skills. Use the dark surface for contact or another clear end to a reading sequence. Reserve the bright accent for text on dark surfaces, and use the deeper olive for the recent role marker on the light timeline. Company and date text convey the timeline’s meaning independently of marker color.

The sampled pairings pass WCAG AA for normal text: primary text on the page is 16.9:1, body text on the page is 8.6:1, inverse text on the dark surface is 17.0:1, and the accent on the dark surface is 11.5:1. Evaluate new combinations against 4.5:1 for body text and 3:1 for large text.

## Typography

Inter leads the introduction and the timeline. Instrument Sans carries longer supporting copy. Instrument Serif is an editorial voice for short labels and the timeline heading. Keep the long reading and labeling roles easy to tell apart. Treat the overlap between the two sans faces as a decision for the next concept.

Use one H1 for the introduction and H2s for major sections. Give roles and dates room to wrap in both English and Brazilian Portuguese. The small timeline dates record the current canvas treatment. Use a larger size if reading or localization exposes a problem.

## Layout

The Framer review sizes are 1200 px desktop, 810 px tablet, and 390 px phone. The main content container caps at 1000 px. The introduction and Who Am I use side-by-side compositions on wider screens. On phone, place the introduction copy first, then its supporting visual. Stack the portrait above the bio and timeline, and stack the skills cards.

The header centers the section links on wide screens. On phone, the name and Contact action share the first row with section links centered underneath. Keep the source order meaningful for readers and keyboard navigation. Use the intro, career timeline, skills, and contact as the backbone for new explorations.

## Elevation & Depth

Separate neighboring surfaces by tone and spacing. Keep shadows optional and use them only when an interaction needs a clearer sense of layering.

## Shapes

Use rounded corners for cards and imagery, and pill shapes for direct actions. The portrait and workspace media use their own slightly larger corner values. Keep the timeline spine and markers simple so the dates and roles remain the most prominent information.

## Components

- **Navigation.** Use explicit labels that identify real page destinations. On small screens, wrap or reflow before shrinking the links.
- **Action links.** Use the primary pill for a clear destination, such as the career timeline or contact. Give keyboard focus a visible state. Target 44 × 44 px where practical on touch screens.
- **Career timeline.** Use one row per company with role and date range. The connected markers show chronology. Framer shares the company, role, and date text styles across the five entries.
- **Skills card.** Use a short practice heading and a readable list of related skills. Keep card heights flexible so translated and longer text can wrap.
- **Portrait.** Pair the image with a quiet name and location caption. Use a real photo when available and give an informative image meaningful alt text.
- **Motion.** The baseline is static. When prototyping motion, try one small effect tied to a real action or to reading the timeline. Use about 150–220 ms for feedback, keep content available without animation, and honor reduced motion by removing spatial movement.

## Do's and Don'ts

- Keep the editorial reading rhythm and build memorable details from Fabrício’s own story.
- Reuse semantic Framer styles before adding close variants. Review desktop, tablet, and phone, then examine longer Portuguese labels.
- Use the inspiration for composition ideas. Give every image, label, and effect a purpose in this portfolio.
- Leave room to explore color, typography, and portrait art direction. Avoid turning temporary draft choices into permanent brand rules.
- Avoid invented metrics, simulated dashboards, and illustrations that imply an actual product screen.
