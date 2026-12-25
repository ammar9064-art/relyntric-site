# Netlify Deployment Guide — Relyntric

This repository is a static HTML/CSS/JavaScript website. The preferred low-maintenance path is Netlify continuous deployment from GitHub.

## 1. Connect the repository

In Netlify, create or open the Relyntric site and connect:

- Git provider: GitHub
- Repository: `ammar9064-art/relyntric-site`
- Production branch: `main`
- Build command: leave blank
- Publish directory: `.`

The repository root contains `index.html`, so no frontend build step is required.

## 2. Add the domains to the Netlify site

In the site's domain management area, add the domains as production domains / aliases:

- `relyntric.com`
- `www.relyntric.com`
- `relyntric.ca`
- `www.relyntric.ca`

Choose the canonical `.com` address in the site settings. Netlify automatically handles the apex/\`www\` pair for the selected primary domain. The `.ca` domain-level redirects are declared in `netlify.toml`.

**Important:** Netlify cannot redirect a domain that has not first been assigned to the site as a domain alias or production domain.

## 3. Configure DNS at the domain registrar

At the registrar that manages each domain, open its DNS settings. In Netlify, open the domain's **Pending DNS verification** details and copy the record names and values shown for that specific site.

Netlify's external-DNS documentation currently gives `75.2.60.5` as an example apex A-record target and the site's `[sitename].netlify.app` hostname as an example `www` CNAME target. Use the values shown in the Relyntric site's own Netlify dashboard rather than assuming an example is the required value.

Do not reuse the four GitHub Pages IP addresses from the previous deployment draft; those were for a different hosting platform.

Do not delete existing DNS records until the Netlify site is attached, its target records are confirmed, and the new deployment is ready. Avoid changing email-related MX, SPF, DKIM, or DMARC records.

## 4. Verify HTTPS and redirects

After DNS verification:

1. Confirm Netlify has issued the TLS certificate and HTTPS works.
2. Test `https://relyntric.com` and `https://www.relyntric.com`.
3. Test `https://relyntric.ca` and `https://www.relyntric.ca`; each should redirect to the matching path on `https://relyntric.com`.
4. Test a nested path and a query string to confirm they are retained.
5. Test the legacy checklist URL `/relyntric-admin-time-leak-checklist.pdf`; it should redirect to the existing HTML checklist until a PDF is added.

## 5. Launch gates before sharing the website

- The review branch now includes a Netlify Forms-ready `workflow-check` form, named controls, a honeypot, and `thank-you.html`. After deploying a preview, enable Netlify form detection, verify that the form is detected, configure notifications, and test a synthetic inquiry end to end.
- Publish a clear privacy notice covering the processor, purpose, access, retention and deletion before collecting real visitor details.
- Do not ask visitors for customer files, passwords, payment details, health information or other sensitive data in the first-contact form.
- Correct the demo's success message so it never implies a real email was sent or a spreadsheet was updated when it only changes local page state.
- Replace the calculator's fixed 55% time-saving assumption with an editable, clearly labelled scenario assumption; never present the result as a measured customer result.
- Confirm the 20% promotion and 48-hour blueprint promise are deliverable before advertising them.
- Review privacy language and avoid claiming legal compliance without documented operational controls and appropriate review.

## References

- Netlify custom domains: https://docs.netlify.com/manage/domains/configure-domains/bring-a-domain-to-netlify/
- Netlify external DNS: https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/
- Netlify domain redirects: https://docs.netlify.com/manage/routing/redirects/redirect-options/
- Netlify Forms setup: https://docs.netlify.com/manage/forms/setup/
- Netlify Forms spam filters: https://docs.netlify.com/manage/forms/spam-filters/
