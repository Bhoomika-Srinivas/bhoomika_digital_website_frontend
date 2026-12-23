# Bhoomika Digital — Website

Showcase website for Bhoomika Digital: printing, signage and branding work, with
enquiries sent straight to WhatsApp or email.

Built with React, TypeScript, Vite and Tailwind CSS. Hosted on Cloudflare Pages.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # output in dist/
npm run preview   # serve the production build
```

## Where to change things

| What | File |
|---|---|
| Phone, WhatsApp number, email, city, hours, map pin | `src/config/business.ts` |
| Products and categories | `src/shared/data/products.ts`, `src/shared/data/categories.ts` |
| Product photos | `src/shared/data/product-images.ts` (replace the placeholder URLs with real photos) |
| Turn the online shop (cart, checkout, orders) back on | `src/config/features.ts` → `shop: true` |
| Colours and type | `src/index.css` |

## Deploying to Cloudflare Pages

Deploys run from GitHub Actions (`.github/workflows/deploy.yml`) on every push to
`DEV` (preview) and `main` (live).

One-time setup:

1. In Cloudflare, go to **Workers & Pages → Create → Pages → Direct Upload** and create a
   project named `bhoomika-digital`. Set its production branch to `main`.
2. Create an API token under **My Profile → API Tokens** with the
   **Cloudflare Pages: Edit** permission.
3. In this GitHub repo, add two secrets under **Settings → Secrets and variables → Actions**:
   - `CLOUDFLARE_API_TOKEN`: the token from step 2
   - `CLOUDFLARE_ACCOUNT_ID`: shown on the Cloudflare dashboard's right sidebar
4. Optional: add your domain under the Pages project's **Custom domains** tab.

`public/_redirects` sends every path to `index.html`, so links like `/about` work when
opened directly. `public/_headers` sets caching and basic security headers.
