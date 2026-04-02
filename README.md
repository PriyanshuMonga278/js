# Awardscut — Next.js

Migrated from Vite + React Router → **Next.js 14 App Router** with shadcn/ui.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Migration Summary

| Before (Vite) | After (Next.js) |
|---|---|
| `vite` + `@vitejs/plugin-react-swc` | `next` |
| `react-router-dom` | Next.js App Router (`next/navigation`) |
| `BrowserRouter` + `Routes` | `src/app/` file-based routing |
| `import.meta.env.VITE_*` | `process.env.NEXT_PUBLIC_*` |
| `src/main.tsx` entry | `src/app/layout.tsx` root layout |
| `src/App.tsx` providers | `src/app/providers.tsx` client providers |
| `@/assets/logo.jpeg` imports | `/public/logo.jpeg` static files |
| `<Link to="/">` | `<Link href="/">` |
| `useNavigate()` | `useRouter()` from `next/navigation` |
| `useLocation()` | `usePathname()` from `next/navigation` |

## Environment Variables

Rename your `.env` variables:

```env
# Old (Vite)
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...

# New (Next.js) — in .env.local
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, metadata, providers)
│   ├── globals.css         # Global styles (Tailwind + CSS vars)
│   ├── providers.tsx       # All client-side providers
│   ├── page.tsx            # / (landing)
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── dashboard/
│   │   ├── page.tsx
│   │   ├── awards/page.tsx
│   │   └── ...
│   └── not-found.tsx
├── components/             # Shared components (unchanged)
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Navbar, Footer
│   ├── dashboard/          # Dashboard-specific components
│   └── landing/            # Landing page sections
├── contexts/               # React contexts
├── hooks/                  # Custom hooks
├── pages/                  # Page components (imported by app/ routes)
├── lib/                    # Utilities
└── integrations/           # Supabase client
```

## Deploying

### Vercel (recommended)
```bash
npx vercel
```
Add your env vars in the Vercel dashboard.

### Docker
```bash
docker build -t awardscut .
docker run -p 3000:3000 awardscut
```
