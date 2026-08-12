# 1800Laser Website

Professional marketing website for **1800Laser** — laser graffiti removal company and franchise opportunity.

**Live domain:** [1800laser.com](https://1800laser.com)  
**Phone:** (201) 591-5432  
**Email:** sales@1800laser.com  
**HQ:** Moonachie, NJ

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom theme)
- **Google Fonts** – Inter

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, Why Laser, Services Preview, How It Works, Stats, CTA |
| `/services` | Services — Detailed breakdown of all 5 service categories |
| `/about` | About — Origin story, tech explainer, team, coverage, certifications |
| `/franchise` | Franchise — Investor pitch, financials, inquiry form |
| `/contact` | Contact — Quote request form, direct contact info |

---

## Local Development

### Requirements
- Node.js 18+
- npm or yarn

### Setup

```bash
# Clone / navigate to project
cd 1800laser-web

# Install dependencies
npm install

# Start dev server
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```

---

## Deployment (Vercel — Recommended)

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts. The `vercel.json` is pre-configured.

### Option 2: Vercel Dashboard (GitHub Integration)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import the repo
4. Vercel auto-detects Next.js — no config needed
5. Set your custom domain: `1800laser.com`

### Option 3: Other Platforms

This is a standard Next.js app and deploys cleanly to:
- **Netlify** — `netlify.toml` with `npm run build` + publish dir `.next`
- **Railway** — auto-detected
- **Render** — Web Service, build: `npm run build`, start: `npm run start`

---

## Environment Variables

No environment variables are required for the current static build.

For future form backend integration (e.g., Resend, SendGrid, Formspree):

```env
# .env.local
CONTACT_FORM_API_KEY=your_key_here
RESEND_API_KEY=re_...
```

---

## Customization

### Colors (Tailwind config)

Edit `tailwind.config.ts`:

```ts
colors: {
  background: "#0a0a0a",   // Page background
  card: "#111111",          // Card backgrounds
  border: "#1e1e1e",        // Borders / dividers
  accent: "#FF3D00",        // Laser red — CTAs
  cyan: "#00E5FF",          // Laser cyan — accents
}
```

### Global CSS Effects

Edit `app/globals.css` for:
- Laser beam animation timing (`laserSweep` keyframes)
- Glow intensities (`box-shadow` values)
- Card hover effects (`.laser-card`)
- Button styles (`.btn-primary`, `.btn-outline`)
- Form input styles (`.form-input`)

---

## Adding Form Backend

All forms are currently UI-only. To connect them:

### Option A: Formspree (easiest)
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```

### Option B: Next.js API Route + Resend
Create `app/api/contact/route.ts`:
```ts
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const body = await req.json();
  await resend.emails.send({
    from: 'website@1800laser.com',
    to: 'sales@1800laser.com',
    subject: `New Quote Request from ${body.name}`,
    html: `<p>${JSON.stringify(body)}</p>`,
  });
  return Response.json({ ok: true });
}
```

---

## Project Structure

```
1800laser-web/
├── app/
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles, animations, utilities
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── franchise/
│   │   └── page.tsx        # Franchise pitch page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Sticky navbar w/ mobile hamburger
│   └── Footer.tsx          # Site footer
├── public/                 # Static assets (add images here)
├── tailwind.config.ts      # Custom Tailwind theme
├── vercel.json             # Vercel deployment config
└── README.md               # This file
```

---

## Adding Real Photos

Replace placeholder cards with real before/after images by adding to `public/`:

```
public/
  images/
    before-commercial.jpg
    after-commercial.jpg
    before-transit.jpg
    after-transit.jpg
    ...
```

Then use Next.js `<Image>` component:
```tsx
import Image from 'next/image';
<Image src="/images/after-commercial.jpg" alt="After removal" width={400} height={300} />
```

---

© 2026 1800Laser. All rights reserved.
