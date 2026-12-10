# Mamun Juarder — Portfolio

Static site (HTML/CSS/JS). No build step.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. vercel.com/new → import the repo → Framework Preset: **Other** → Deploy.

## After the first deploy (5 minutes)

**1. Link previews & Google**
Replace every `YOUR-DOMAIN` (in `index.html`, `robots.txt`, `sitemap.xml`) with your live address
(e.g. `mamunjuarder.vercel.app`), then push again.

**2. Contact form → your inbox**
- Go to https://web3forms.com, enter `mamunjuarder123@gmail.com`, copy the access key from the email.
- In `script.js`, paste it: `const WEB3FORMS_KEY = "your-key";`
- Push. Messages now arrive in your Gmail. (Without a key the form opens the visitor's email app.)

**3. Get found on Google**
Add your site in Google Search Console (search.google.com/search-console) and submit `https://YOUR-DOMAIN/sitemap.xml`.

**4. Visitor analytics**
Vercel → your project → **Analytics** → Enable. Nothing else to change.

**5. Custom domain (optional)**
Buy e.g. `mamunjuarder.com`, then Vercel → Settings → Domains → Add, and follow the DNS steps.
Update `YOUR-DOMAIN` in `index.html` to the new domain.

## Files
- `index.html`, `styles.css`, `script.js` — the site
- `photo.webp` — hero photo · `logos/` — company logos
- `resume.pdf` — Download CV
- `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` — tab icon and share image
- `404.html` — page-not-found page · `robots.txt`, `sitemap.xml` — for search engines
