# Yaseen Studio

A premium, responsive photography studio website for Yaseen Studio, Toranagallu, Bellary, Karnataka.

## Current website

- Editorial photography homepage with responsive navigation and motion-led sections.
- Portfolio gallery using temporary Unsplash imagery. Replace these with studio-owned photographs whenever they are ready.
- Homepage film reel and Films page use a clearly labelled temporary third-party wedding-footage preview. Set `NEXT_PUBLIC_STUDIO_REEL_URL` to a direct MP4 URL to replace it with the studio's own video.
- Service enquiries and package enquiries routed to WhatsApp **+91 81052 01654**.
- Package enquiry section that requests a quote instead of inventing prices.
- AI Photo Studio introduction page at /ai-photo-studio; actual image processing is not enabled yet.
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
- Connect a server-side AI image editing provider before enabling uploads or generated images. Implement rate limits, file validation, consent, and automatic deletion of originals and outputs within 24 hours. Do not expose provider keys in client code.
- Add monitoring, backups, privacy notice, and terms before accepting customer uploads.

## Environment

See .env.example. Never commit real API keys or service-role credentials.

## Deployment

Deploy the Next.js project to Vercel or another Node.js host. Import this repository, set environment variables only after the corresponding services are configured, and use `npm run build` as the build command.
