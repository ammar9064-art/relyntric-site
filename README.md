# Relyntric Website

Static website for Relyntric, a Calgary-based workflow automation and analytics consultancy serving Canadian small businesses.

## Hosting target

Netlify, connected to this GitHub repository.

- Production branch: `main`
- Build command: leave blank (static HTML/CSS/JS)
- Publish directory: `.`
- Preferred public brand domain: `relyntric.com`
- Secondary Canadian domain: `relyntric.ca`, redirected to the primary domain

See [DEPLOY-DNS-GUIDE.md](DEPLOY-DNS-GUIDE.md) for the deployment and domain setup sequence and [NETLIFY-LAUNCH-READINESS.md](NETLIFY-LAUNCH-READINESS.md) for outstanding launch checks.

## Important launch notes

The review branch adds Netlify Forms-ready contact markup and a branded `thank-you.html` page. This is not active until Netlify form detection is enabled, notifications are configured, and a test submission is verified. The interactive workflow demo is illustrative: it records approval only in the browser UI and does not send messages or write to an external spreadsheet.

The site contains a legacy link to a PDF checklist. A Netlify redirect sends that URL to the existing HTML checklist until a real PDF is added. The calculator's savings percentage is adjustable and remains an illustrative planning assumption, not measured performance.

## Repository safety

Changes in review branches are not live until merged to the configured production branch and successfully deployed by Netlify. Do not add API keys, passwords, customer records, or other secrets to this repository.
