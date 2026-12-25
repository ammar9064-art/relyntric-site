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
- `index.html`: Netlify Forms-ready contact form with named fields, a honeypot, a no-sensitive-data warning, and a branded success-page route; demo copy now makes clear that no email or external sheet is changed; the savings percentage is user-adjustable and labelled as a planning scenario.
- `thank-you.html`: branded post-submission confirmation page.
- `DEPLOY-DNS-GUIDE.md`: Netlify-specific deployment steps and DNS safeguards.
- `README.md`: current hosting target and known behaviour notes.

These files are a review proposal. They do not connect domains, change registrar DNS, configure a Netlify account, or publish a deployment.

## Must fix before treating the site as a production lead funnel

### Contact capture

The review branch now contains Netlify Forms markup in `index.html`, named fields, a honeypot, a no-sensitive-data warning, and `thank-you.html`. This is prepared but not active until the site is deployed to Netlify and form detection is enabled.

Before production:

1. Enable form detection in the Netlify site settings.
2. Deploy the branch to a non-production preview first and confirm Netlify detects the `workflow-check` form.
3. Configure a notification destination in Netlify; do not assume a notification is active merely because form markup exists.
4. Submit a test inquiry using synthetic details, then verify the submission appears in Netlify and the configured notification arrives.
5. Publish a clear privacy notice describing the form processor, use, access, retention and deletion process before collecting real inquiries.

The form is for business inquiries only. Do not request client files or sensitive personal information in this initial form.

Do not ask visitors to put customer files, patient information, passwords, payment details, or other sensitive information in the first-contact form. Publish a clear privacy notice that identifies the form processor and how the information will be used and retained.

### Demo integrity

The review branch updates the demo text to say approval is recorded locally and that no email is sent or external sheet changed. The demo remains illustrative; do not imply an actual customer communication or integration occurred.

### Calculator integrity

The review branch makes the assumed savings percentage user-adjustable and labels it as a planning scenario. Do not describe the numbers as measured savings until a real pilot produces baseline and post-implementation data.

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
