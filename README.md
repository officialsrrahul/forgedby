# ForgedBy

ForgedBy is a creator-first marketplace for artists, 3D designers, illustrators, and makers. The platform gives every creator a unified storefront where they can showcase their portfolio, sell digital assets, accept custom commission requests, and offer physical products.

The goal is to bring digital downloads, custom creative work, and physical fulfillment into one artist-powered marketplace.

## Core Features

- Artist profiles and portfolio storefronts
- Digital asset marketplace for 3D models, Blender files, textures, illustrations, and design packs
- Commission request workflow with briefs, milestones, and delivery tracking
- Physical product listings with shipping and order tracking
- Reviews, ratings, and verified purchases
- Discovery system for buyers to find artists, assets, and custom work

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 |
| Database | Neon PostgreSQL |
| ORM | Prisma |
| Auth | NextAuth.js v5 (Phase 2) |
| Payments | Stripe Connect (Phase 5) |
| File Storage | Cloudflare R2 (Phase 4) |
| Automation | n8n (Phase 9) |
| Deployment | Vercel |

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/officialsrrahul/forgedby.git
cd forgedby
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Fill in your **Neon PostgreSQL** connection string in `.env.local`:

```
DATABASE_URL="postgresql://user:password@host/forgedby?sslmode=require"
```

Get a free Neon DB at [neon.tech](https://neon.tech).

### 4. Push database schema

```bash
npx prisma db push
npx prisma generate
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Build Phases

| Phase | Description | Status |
|---|---|---|
| **Phase 1** | Project scaffold, Next.js, Tailwind, Prisma + Neon | ✅ Done |
| **Phase 2** | Auth system (Artist & Buyer roles, NextAuth) | 🔜 Next |
| **Phase 3** | Artist profile & storefront pages | ⏳ Planned |
| **Phase 4** | Digital asset upload & marketplace | ⏳ Planned |
| **Phase 5** | Payments & digital downloads (Stripe) | ⏳ Planned |
| **Phase 6** | Commission request system | ⏳ Planned |
| **Phase 7** | Physical products & courier fulfillment | ⏳ Planned |
| **Phase 8** | Discovery, search & reviews | ⏳ Planned |
| **Phase 9** | n8n automations & notifications | ⏳ Planned |
| **Phase 10** | Artist analytics dashboard | ⏳ Planned |

---

## Project Structure

```
forgedby/
├── prisma/
│   └── schema.prisma        # Full DB schema
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout + fonts
│   │   ├── page.tsx         # Landing page
│   │   ├── globals.css      # Tailwind v4 + design tokens
│   │   ├── not-found.tsx    # 404 page
│   │   ├── marketplace/     # Asset marketplace
│   │   ├── artists/         # Artist discovery
│   │   └── auth/            # Sign in / Sign up
│   ├── lib/
│   │   ├── prisma.ts        # Prisma client singleton
│   │   ├── utils.ts         # Helper utilities
│   │   └── constants.ts     # Site constants
│   └── types/
│       └── index.ts         # Shared TypeScript types
├── .env.example             # Environment variable template
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config (v4 inline)
├── tsconfig.json
└── vercel.json
```
