# Relyntric Website — Launch Readiness Audit

Audit scope: the current `main` branch at the time this document was prepared. This is a code/repository audit, not proof that either domain resolves or that Netlify is configured.

## Verified repository facts

- The repository is a static HTML site with `index.html`, `CNAME`, a DNS guide, and `relyntric-admin-time-leak-checklist.html`.
- `CNAME` currently contains `relyntric.com`; this is GitHub Pages-style metadata and does not configure Netlify.
- The current DNS guide describes GitHub Pages and Cloudflare Pages, not the chosen Netlify deployment route.
- The homepage contact form is handled by JavaScript that opens a `mailto:` link. It does not currently submit the visitor's details to a hosted form endpoint.
- The contact form inputs do not have the `name` attributes needed for a hosted HTML form processor.
- The interactive demo is illustrative. Its approval click changes page text; it does not send a message or write to a real spreadsheet.
- The calculator applies a fixed 55% savings factor to the entered hours. This is an assumption, not a measured Relyntric result.
- The homepage links to `relyntric-admin-time-leak-checklist.pdf`, but the repository currently contains an HTML checklist, not that PDF.

## Changes staged in this review branch

- `netlify.toml`: static-site publish directory and domain-level redirects from both `.ca` hosts to the primary `.com` host; legacy PDF URL redirects to the existing HTML checklist.
- `robots.txt` and `sitemap.xml`: minimal search-engine discovery files for the homepage and checklist.
- `DEPLOY-DNS-GUIDE.md`: Netlify-specific deployment steps and DNS safeguards.
- `README.md`: current hosting target and known behaviour notes.

These files are a review proposal. They do not connect domains, change registrar DNS, configure a Netlify account, or publish a deployment.

## Must fix before treating the site as a production lead funnel

### Contact capture

Replace the current mailto-only interaction with a real form submission mechanism. For Netlify Forms:

1. Enable form detection in the Netlify site settings.
2. Add `name`, `method="POST"`, `data-netlify="true"`, and a unique form name to the HTML form.
3. Give every input/select/textarea a unique `name`.
4. Include a hidden `form-name` input and a honeypot field configured with `netlify-honeypot`.
5. Add a success page and configure form notifications.
6. Submit a test inquiry and verify it appears in the Netlify submissions dashboard and that the notification arrives.

Do not ask visitors to put customer files, patient information, passwords, payment details, or other sensitive information in the first-contact form. Publish a clear privacy notice that identifies the form processor and how the information will be used and retained.

### Demo integrity

The demo is sample-only. The approval click must say something like: "Demo approval recorded locally. No email was sent and no external sheet was changed." Do not imply that an actual customer communication or integration occurred.

### Calculator integrity

Replace the hard-coded 55% with a user-adjustable scenario percentage and label all outputs as estimates. Do not describe the numbers as measured savings until a real pilot produces baseline and post-implementation data.

### Commercial claims

Confirm the free blueprint turnaround, discount, and the specific scope the business can actually deliver. Remove or qualify claims that cannot yet be supported by delivery capacity or written operating procedures.

### Privacy and trust

"Privacy-conscious" is safer than asserting statutory compliance. Before handling real client information, document data minimization, access controls, retention/deletion, subprocessors, incident handling, consent and the client's responsibilities. Do not upload identifiable client data to the demo or the GRO test environment.

## Domain and production verification still outstanding

- Confirm Netlify site exists and is linked to the GitHub repository.
- Add all four domain aliases before expecting domain-level redirects to work.
- Copy the exact DNS records from the Netlify domain-verification screen into the registrar; do not use the old GitHub Pages IP addresses.
- Confirm the `.com` primary-domain choice, HTTPS certificate, apex/\`www\` handling, and `.ca` redirects.
- Test both domains from an external network after DNS updates.
- Keep email-related DNS records unchanged.

## Review and publish policy

Merge this branch only after review. Do not push to the production branch, change DNS, or enable form capture until the owner approves the final content, privacy notice and deployment configuration.
