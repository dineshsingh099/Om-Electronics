# Shree Om Engineering Works (demo)

Requires Node.js 18+.

    npm install
    npm run dev
    npm run build

- Text and product data: `src/data/products.js`
- Images: `public/images/`. Replace `tin-shed.svg` with a real photo when available.
- Colors: top of `src/styles/global.css`
- On hosting, send all routes to `index.html`.

## WhatsApp preview
Vercel and Netlify fill the site address automatically. On other hosting, create `.env` with `VITE_SITE_URL=https://your-domain.com` and build again.
