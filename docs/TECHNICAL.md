# Green Vibe Salad - Technical Documentation

## Project Overview
- **Project Name**: Green Vibe Salad
- **Type**: E-commerce Web Application (PWA)
- **Location**: India market
- **Framework**: Next.js 16.2.2 (App Router)
- **Styling**: Tailwind CSS v4

---

## Technical Stack

| Category | Technology |
|----------|------------|
| Frontend | Next.js 16.2.2, React 19.2.4 |
| Styling | Tailwind CSS 4, Framer Motion |
| State Management | Zustand |
| Icons | Lucide React |
| Utilities | clsx, tailwind-merge |
| PWA | next-pwa |

---

## Project Structure

```
src/
├── app/
│   ├── (admin)/           # Admin routes (protected)
│   │   ├── admin/
│   │   │   ├── page.tsx           # Admin dashboard
│   │   │   ├── menu/              # Menu management
│   │   │   ├── orders/            # Order management
│   │   │   ├── users/             # Customer directory
│   │   │   ├── promotions/        # Coupons & discounts
│   │   │   └── articles/          # Blog/articles
│   │   └── layout.tsx
│   │
│   ├── (auth)/             # Auth routes
│   │   ├── login/          # Login page
│   │   └── onboarding/     # User onboarding
│   │
│   ├── (dashboard)/        # User dashboard routes
│   │   ├── dashboard/
│   │   │   ├── page.tsx           # User home
│   │   │   ├── orders/            # Order history
│   │   │   ├── addresses/         # Saved addresses
│   │   │   ├── payments/          # Payment methods
│   │   │   └── profile/           # Profile settings
│   │   └── layout.tsx
│   │
│   ├── (storefront)/       # Public storefront
│   │   ├── page.tsx               # Homepage
│   │   ├── menu/                  # Menu page
│   │   ├── cart/                  # Cart page
│   │   ├── checkout/              # Checkout
│   │   ├── about/
│   │   ├── contact/
│   │   ├── franchise/
│   │   ├── corporate/
│   │   ├── bulk-order/
│   │   ├── articles/
│   │   ├── terms/
│   │   ├── privacy/
│   │   ├── cookies/
│   │   ├── faq/
│   │   └── layout.tsx
│   │
│   ├── api/
│   │   ├── voice/           # Voice agent API
│   │   └── whatsapp/        # WhatsApp integration API
│   │
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── storefront/         # Storefront components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── PaymentForm.tsx
│   │   └── CookiesBanner.tsx
│   │
│   └── ui/                 # UI components
│       ├── Modal.tsx
│       ├── Drawer.tsx
│       └── LeafAnimation.tsx
│
└── lib/
    ├── data/
    │   └── mockProducts.ts
    └── store/
        └── useCartStore.ts
```

---

## Key Features Implemented

### ✅ Completed
1. **Homepage** - Hero section, featured products, testimonials
2. **Menu System** - Category-based product display (Salads, Bowls, Drinks)
3. **Shopping Cart** - Drawer-style cart with Zustand state management
4. **Checkout Flow** - Payment form with dummy validation
5. **User Authentication** - Login with mobile OTP (phone: 9899912259, any OTP works)
6. **User Dashboard** - Order history, addresses, payments, profile
7. **Admin Panel** - Dashboard, menu CRUD, orders, users, promotions, articles
8. **PWA Support** - Configured via next-pwa
9. **WhatsApp Integration** - API endpoint ready
10. **Voice Agent** - API endpoint ready
11. **Push Notifications** - Service worker configured
12. **Responsive Design** - Mobile-first Tailwind styling

### 🔧 Core Pages
| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, features, products |
| `/menu` | Full menu with categories |
| `/cart` | Shopping cart page |
| `/checkout` | Checkout with payment |
| `/login` | User login (mobile OTP) |
| `/dashboard` | User dashboard |
| `/admin` | Admin dashboard |
| `/contact` | Contact form |

---

## Environment Variables

```env
# To be configured for production
NEXT_PUBLIC_API_URL=
DATABASE_URL=
REDIS_URL=

# Payment Gateway (PhonePe/Razorpay/UPI)
PHONEPE_MERCHANT_ID=
PHONEPE_API_KEY=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# WhatsApp Business
WHATSAPP_API_URL=
WHATSAPP_AUTH_TOKEN=

# Push Notifications
NEXT_PUBLIC_VAPID_PUBLIC_KEY=
```

---

## Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@greenvibe.com | GreenVibe2026! |
| User | Any mobile | 9899912259 (OTP: any 6 digits) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Design System

### Color Palette
- Primary: Forest Green (`#1B4D3E`)
- Secondary: Warm Earth (`#D4A574`)
- Background: Crisp White / Off-white
- Accent: Fresh Green highlights

### Typography
- Headings: Bold, modern sans-serif
- Body: Clean, readable sans-serif

---

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/voice` | POST | Voice agent handler |
| `/api/whatsapp` | POST | WhatsApp message handler |

---

## Known Limitations

1. **Data Storage**: Uses mock data (mockProducts.ts) - needs database integration
2. **Payment**: Dummy validation only - needs real payment gateway keys
3. **OTP**: Accepts any 6-digit OTP - needs SMS provider integration
4. **WhatsApp/Voice**: API endpoints exist but need service provider configuration

---

## Future Integrations

1. Real database (PostgreSQL/Supabase)
2. Payment gateway (PhonePe/Razorpay)
3. SMS/OTP service
4. WhatsApp Business API
5. Push notification service
6. Email service
7. Analytics (Google Analytics, Mixpanel)
