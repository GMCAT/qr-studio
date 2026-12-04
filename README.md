# QR Studio

A modern, bilingual (English / Thai) static URL-to-QR generator. QR codes are generated locally in your browser — no account, backend, or database required.

## Features

- Validate HTTP and HTTPS URLs
- Instant QR preview
- Customize foreground and background colors
- Upload a center logo (PNG, JPEG, WebP; max 5 MB)
- Export PNG and SVG
- English / Thai interface
- Responsive layout
- Local-first privacy

## Tech stack

React, Vite, TypeScript, Tailwind CSS, qr-code-styling, Zod, i18next, Lucide React.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages

Install Wrangler and authenticate:

```bash
npx wrangler login
```

Build and deploy:

```bash
npm run build
npx wrangler pages deploy dist --project-name qr-studio
```

Alternatively, connect the GitHub repository to Cloudflare Pages with:
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`

## Privacy

The URL and uploaded logo are processed locally in the browser. QR Studio does not send them to an application server.
