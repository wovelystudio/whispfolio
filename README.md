# 🫧 Wispfolio

> Capture Inspiration. Grow Projects. Share Journeys.

Wispfolio is a project growth and showcase platform for creators, artists, students, indie developers, startups, and makers.

---

## 🚀 Deploy to Vercel (3 steps)

### Option A — GitHub + Vercel (recommended)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → Import your repo
3. Vercel auto-detects Next.js — click **Deploy**

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts. Done.

---

## 🛠 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home / Landing page
│   ├── explore/page.tsx      # Browse public projects
│   ├── project/page.tsx      # Public project page (Skybound Isles demo)
│   ├── dashboard/page.tsx    # Owner dashboard (all sections)
│   ├── admin/page.tsx        # Platform admin dashboard
│   ├── layout.tsx            # Root layout + metadata
│   ├── globals.css           # Design tokens + global styles
│   ├── loading.tsx           # Global loading state
│   └── not-found.tsx         # 404 page
│
└── components/
    ├── ui/
    │   └── index.tsx          # Button, Badge, Card, ProgressBar, Tabs, Avatar, Input
    ├── layout/
    │   ├── Navbar.tsx         # Sticky top nav
    │   └── Footer.tsx         # Site footer
    ├── home/
    │   ├── WispMascot.tsx     # Animated blue wisp blob
    │   ├── HeroSection.tsx    # Hero with mascot + floating cards
    │   ├── Sections.tsx       # Stats, Features, HowItWorks, Testimonials
    │   └── PricingSection.tsx # 4-tier pricing cards
    ├── dashboard/
    │   ├── Sidebar.tsx        # Dashboard sidebar nav
    │   └── Sections.tsx       # All 8 dashboard sections
    └── admin/                 # (inline in admin/page.tsx)
```

---

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Landing page (Hero, Features, Pricing, CTA) |
| `/explore` | Browse public projects with filters |
| `/project` | Public project page — Skybound Isles demo |
| `/dashboard` | Owner dashboard (Projects, Inspiration, Proof Wall, Assets, Checklist, Followers, Settings) |
| `/admin` | Platform admin (Users, Projects, Reports, Billing, Analytics) |

---

## 🎨 Design System

- **Primary:** `#4F8CFF` (Soft Blue)
- **Secondary:** `#8EC5FF` (Light Blue)
- **Font Display:** Plus Jakarta Sans
- **Font Body:** Inter
- **Style:** Modern SaaS · Glassmorphism · Rounded corners · Soft shadows

---

## 🧱 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Icons:** Emoji-native (no icon library dependency)
- **Deployment:** Vercel (zero config)

---

## 📦 Environment Variables

No environment variables needed for the UI. When you add a backend, create `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-api.com
DATABASE_URL=your-db-url
NEXTAUTH_SECRET=your-secret
```

---

## 🔮 Next Steps

- [ ] Connect Supabase / Prisma for real data
- [ ] Add NextAuth.js for authentication
- [ ] Implement real Inspiration Hub web scraping
- [ ] Connect Google Drive API for Assets
- [ ] Add Stripe for billing
- [ ] Set up email notifications (Resend)

