# Yaseen Studio

A premium, responsive photography studio website for Yaseen Studio, Toranagallu, Bellary, Karnataka.

## Current website

- Editorial photography homepage with responsive navigation and motion-led sections.
- Portfolio gallery using temporary Unsplash imagery. Replace these with studio-owned photographs whenever they are ready.
- Homepage film reel and Films page use a clearly labelled temporary third-party wedding-footage preview. Set `NEXT_PUBLIC_STUDIO_REEL_URL` to a direct MP4 URL to replace it with the studio's own video.
- Service enquiries and package enquiries routed to WhatsApp **+91 81052 01654**.
- Package enquiry section that requests a quote instead of inventing prices.
- AI Photo Studio at /ai-photo-studio with a photo upload and editing workbench powered by Cloudflare Workers AI (FLUX.2 Klein 4B).
- Local SEO metadata for Toranagallu and Bellary.

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.
4. Run `npm run build` to create a production build.

## Before production launch

- Replace Unsplash placeholders in app/page.tsx and app/globals.css with Yaseen Studio's own licensed images.
- Confirm the WhatsApp booking number and studio details.
- Add verified pricing, opening hours, and public contact details.
- Set up a production domain and update NEXT_PUBLIC_SITE_URL.
- Configure Supabase Auth, database, and private storage before implementing the protected owner dashboard, editable gallery, and enquiry management.
- Add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` to Vercel as encrypted server-side environment variables before using the AI Photo Studio. Create a Cloudflare API token with Workers AI run permission. Never expose these credentials in client code. The endpoint validates file type and size, resizes source photos in the browser, requests inference without saving uploads, and returns the generated image without caching.
- Add monitoring, backups, privacy notice, and terms before accepting customer uploads.

## Environment

See .env.example. For AI editing, configure `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` in Vercel. Cloudflare Workers AI Free includes 10,000 Neurons per day; usage beyond that requires a paid Workers plan and is not automatically enabled by this site. Never commit real API keys or service-role credentials.

## Deployment

Deploy the Next.js project to Vercel or another Node.js host. Import this repository, set environment variables only after the corresponding services are configured, and use `npm run build` as the build command.
