# Zero-Cost Deployment Guide (`relyntric.com` & `relyntric.ca`)

## Option A: GitHub Pages ($0/mo, free SSL)
1. Push `/Users/mo/Relyntric/website/` to a public GitHub repo (e.g., `relyntric-website`), enable GitHub Pages on `main` root, and keep `CNAME` set to `relyntric.com`.
2. In **Spaceship** (`relyntric@outlook.com`), set DNS for **`relyntric.com`**:
   - 4 `A` records for `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - 1 `CNAME` record for `www` -> `<your-github-username>.github.io`
3. In **Spaceship**, set **`relyntric.ca`** URL Redirect (301 Permanent) -> `https://relyntric.com`.
4. Enable **Enforce HTTPS** in GitHub Pages once DNS propagates (usually 10–30 minutes).

## Option B: Cloudflare Pages ($0/mo, free SSL + native `.ca` redirect)
1. Connect the same GitHub repo to Cloudflare Pages (free tier) or drag-and-drop `/Users/mo/Relyntric/website/`.
2. Add custom domain `relyntric.com` and set a free Cloudflare Redirect Rule for `relyntric.ca/*` -> `https://relyntric.com/$1` (301).
