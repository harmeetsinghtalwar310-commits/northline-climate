# Launch checklist

Copy this file for each client. The status below is for the Northline demo.

| Check | Status |
| --- | --- |
| Brief complete, content approved by the client | Not applicable: no client |
| Type check, lint, unit tests, build and browser tests pass | Runs on every pull request (`.github/workflows/ci.yml`) |
| Works in Chrome, Firefox and Safari's engine | Runs in CI. Real phones and screen readers **not tested** |
| Mobile Lighthouse targets met | See the pull request for the last measured scores |
| No secrets in the repository or browser code | Pass |
| No high or critical dependency issues | Pass, checked in CI |
| Domain and HTTPS | Vercel address only |
| Lead delivery confirmed with a real submission | Not applicable while `demo` is on |
| Analytics | **Open**: none chosen |
| Error and uptime alerts go to a named person | **Open**: none chosen |
| Rollback steps written and tried | Written in `runbook.md`. **Not tried** |
| Client approval in writing | Not applicable: no client |

## Turning the demo into a client site

1. Replace every detail in `src/siteConfig.ts` and `src/content/`, with proof for the licence, rating, reviews and certifications.
2. Replace the photos in `src/content/images.ts`.
3. Rewrite the founder story in `src/app/about/page.tsx` and the star breakdown in `src/app/reviews/page.tsx`.
4. Set `url` to the client's domain, confirm `leadRetention`, and have the privacy and terms pages reviewed.
5. Set `LEAD_WEBHOOK_URL` in Vercel.
6. Set `demo: false`. This removes the label, lets search engines in and turns on lead delivery.
7. Send a real booking on the live address and confirm it arrives.
