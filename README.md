# Regie Cañete Real Estate — Full Stack Next.js App

A production-ready real estate portfolio web application for **Regie Cañete**, featuring a public property listing site and a secure admin dashboard.

---

## 🚀 Quick Start

```bash
# 1. Clone or extract the project
cd regie-realty

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your actual values

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔧 Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_ADMIN_EMAIL=admin@regiecanete.com
NEXT_PUBLIC_WHATSAPP_NUMBER=639XXXXXXXXX
NEXT_PUBLIC_MESSENGER_USERNAME=regiecanete
NEXT_PUBLIC_AGENT_NAME=Regie Cañete
NEXT_PUBLIC_AGENCY_NAME=Regie Cañete Real Estate
NEXT_PUBLIC_AGENT_PHONE=+63 9XX XXX XXXX
NEXT_PUBLIC_AGENT_EMAIL=regie@regiecanete.com
NEXT_PUBLIC_AGENT_LOCATION=Angeles City, Pampanga
```

---

## 🔥 Firebase Setup

### 1. Create Firebase Project
- Go to [Firebase Console](https://console.firebase.google.com)
- Create a new project (e.g., `regie-realty`)
- Enable **Firestore Database** (Start in production mode)
- Enable **Firebase Storage**
- Enable **Authentication → Email/Password**

### 2. Create Admin User
- In Firebase Console → Authentication → Users → Add user
- Use the email matching `NEXT_PUBLIC_ADMIN_EMAIL`
- Set a secure password

### 3. Apply Security Rules
- Firestore Rules: copy content from `firestore.rules` → Firebase Console → Firestore → Rules
- Storage Rules: copy content from `storage.rules` → Firebase Console → Storage → Rules

### 4. Get Config
- Project Settings → Your apps → Add Web App
- Copy the config object values into your `.env.local`

---

## 📁 Project Structure

```
regie-realty/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage
│   ├── properties/page.tsx       # Property listings
│   ├── property/[slug]/page.tsx  # Property detail
│   ├── gallery/page.tsx          # Photo gallery
│   ├── favorites/page.tsx        # Saved properties
│   ├── contact/page.tsx          # Contact page
│   └── admin/                    # Admin portal (protected)
│       ├── login/page.tsx        # Admin login
│       ├── dashboard/page.tsx    # Dashboard
│       ├── properties/           # Property CRUD
│       └── gallery/page.tsx      # Gallery management
├── components/
│   ├── layout/                   # Navbar, Footer
│   ├── property/                 # PropertyCard, FilterBar, Carousel, Maps
│   └── admin/                    # AdminSidebar, PropertyForm
├── features/
│   ├── properties/               # PropertiesClient, PropertyDetail, Featured
│   └── gallery/                  # GalleryClient
├── hooks/
│   ├── useProperties.ts          # Property data fetching
│   ├── useFavorites.ts           # Local favorites (localStorage)
│   └── useAuth.ts                # Firebase auth state
├── services/
│   ├── propertyService.ts        # Firebase CRUD + Storage
│   └── authService.ts            # Admin auth
├── lib/
│   ├── firebase.ts               # Firebase initialization
│   └── utils.ts                  # Utilities, formatting
├── types/
│   └── index.ts                  # TypeScript types
├── public/
│   └── agent-photo.jpg           # Agent headshot
├── firestore.rules               # Firestore security rules
├── storage.rules                 # Storage security rules
├── vercel.json                   # Vercel deployment config
└── .env.example                  # Environment template
```

---

## 🌐 Deployment on Vercel

### Option A: Deploy via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
# Follow prompts, add env vars when asked
```

### Option B: Deploy via GitHub
1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Add all environment variables from `.env.example`
5. Click **Deploy**

### After Deployment
- Set your custom domain (e.g., `regiecanete.com`) in Vercel settings
- Update `metadataBase` in `app/layout.tsx` to match your domain
- Update sitemap URLs in `app/sitemap.ts`
- Add domain to Firebase authorized domains: Authentication → Settings → Authorized Domains

---

## ✅ Features Checklist

### Public Site
- [x] Property listing with grid view
- [x] Property detail page with full specs
- [x] Image carousel with lightbox
- [x] Search + filters (type, price, city, listing type)
- [x] Featured properties section
- [x] Global gallery with masonry layout
- [x] Favorites (persisted in localStorage)
- [x] Infinite scroll / load more
- [x] Map integration (property detail + listings map)
- [x] WhatsApp + Messenger inquiry buttons
- [x] Contact form (saves to Firestore)
- [x] SEO meta tags, sitemap, robots.txt
- [x] Mobile-first responsive design
- [x] Skeleton loaders (no spinner-only UI)

### Admin Dashboard
- [x] Secure login (email/password, admin-only)
- [x] Protected routes (redirect if not authenticated)
- [x] Dashboard with stats
- [x] Full property CRUD
- [x] Multi-image upload per property
- [x] Toggle featured / available
- [x] Gallery management
- [x] Delete with confirmation

### Performance
- [x] Next.js Image optimization
- [x] Lazy loading (dynamic imports)
- [x] Skeleton loaders
- [x] Debounced search
- [x] Infinite scroll (no full reload)

---

## 🔐 Admin Access

- URL: `yoursite.com/admin/login`
- Use the email/password set in Firebase Authentication
- Only the email matching `NEXT_PUBLIC_ADMIN_EMAIL` can log in

---

## 📞 Contact Info Customization

Update these in `.env.local`:
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number (no + or spaces, e.g. `639171234567`)
- `NEXT_PUBLIC_MESSENGER_USERNAME` — Facebook page or username
- `NEXT_PUBLIC_AGENT_PHONE`, `NEXT_PUBLIC_AGENT_EMAIL`, `NEXT_PUBLIC_AGENT_LOCATION`

---

## 🛠️ Development Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

Built with ❤️ for **Regie Cañete Real Estate**, Angeles City, Pampanga 🇵🇭
