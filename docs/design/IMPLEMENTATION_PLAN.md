# Portfolio redesign implementation plan

The first milestone is a working homepage in English and Brazilian Portuguese. A recruiter should be able to identify Fabrício’s engineering focus, scan his work and career, and find a contact link. The [redesign brief](REDESIGN_BRIEF.md) covers the longer-term goals and content constraints.

## Milestone 1 — Bilingual homepage

### 1. Build the static layout

- Use the existing Next.js Pages Router and Tailwind CSS setup. Replace the starter at `/` with an introduction, selected work, career history, skills grouped by practice, and contact via email and LinkedIn.
- Use the warm paper palette and existing Instrument Sans and Instrument Serif fonts. Pair a small portrait with Fabrício’s name, engineering focus, and a short personal introduction. Keep the intro and career in a compact reading column. Give selected work more room on desktop and stack it on mobile.
- Use Rogie’s short introduction and scannable project list as references for reading order. Use Supah’s link between an active work row and a preview as the starting point for the work interaction. [Rogie King](https://rog.ie/) · [Supah](https://www.supah.it/)

### 2. Add app-wide language state

- Add `i18next` and `react-i18next` with bundled `en` and `pt-BR` resources. Mount the provider at the app level and use its language state as the source of truth. [React i18next provider](https://www.i18next.com/react/latest/i18nextprovider) · [i18next configuration](https://www.i18next.com/overview/configuration-options)
- Serve both languages from `/`. Start in English on a fresh load and keep the choice in memory while the app is open. Switch in place, keep the current section and project selection, and update the document’s `lang` attribute.
- Use stable section and project IDs across both locales. Localize visible copy, navigation, dates, and accessible labels, and review both languages for natural wording and wrapping.

### 3. Build and animate selected work

- Show two or three text-only rows with the project name, date, and a short summary. Lead with the Flieber rebuild once its details are verified. Each expanded note explains what Fabrício contributed. Label any placeholder clearly in the prototype and replace it with verified copy before publication.
- Start with every project closed. Opening a row closes the previous row. Activating the open row closes it. Use buttons with a visible focus state and `aria-expanded`, and keep focus on the activated button.
- Show the contribution note beside the list on desktop and beneath the open row on mobile. Use a brief CSS transition for opening and closing, keep native scrolling, and make the panel update immediately for visitors who prefer reduced motion.

### 4. Review the homepage

- Review the production build on phone, tablet, and desktop in both languages. Confirm visitors can scan the intro, work, and career and reach both contact links.
- With click, tap, and keyboard, confirm the initial closed state, opening one item, switching items, and closing the active item. Check that reduced motion preserves the interaction and all the content.
- Switch languages mid-page with a project open. Confirm the URL stays the same, the same section and project remain in view, the document language updates, and the copy fits at each width.

## Milestone 2 — Blog and résumé

- Bring the Markdown blog into the shared visual system as a secondary destination.
- Build a readable résumé page that follows the app’s selected language. Use the supplied English and Brazilian Portuguese PDFs for the download action. Both files are needed before the download flow can be completed.
