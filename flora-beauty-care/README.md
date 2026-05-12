# FLORA BEAUTY CARE 🌸

> **Luxury Beauty Parlour Website** — A cinematic, fully 3D immersive web experience built with Next.js, React Three Fiber, and modern WebGL animations.

![Tech Stack](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![Tech Stack](https://img.shields.io/badge/Three.js-WebGL-black?style=flat-square&logo=three.js)
![Tech Stack](https://img.shields.io/badge/Tailwind-CSS-black?style=flat-square&logo=tailwindcss)
![Tech Stack](https://img.shields.io/badge/Framer_Motion-Animation-black?style=flat-square)

---

## ✨ Features

### 🎬 Cinematic 3D Experience
- **Fullscreen 3D Hero** with floating cosmetic bottles, gems, and particle effects
- **Mouse-reactive lighting** — camera follows cursor movement
- **Floating animations** with realistic physics
- **Sparkles & stars** environment for premium ambiance
- **Glassmorphism** materials with transmission and refraction

### 🎨 Luxury Design
- **Premium color palette**: Soft gold, black, nude pink, white
- **Glassmorphism cards** with glowing borders
- **Cinematic typography**: Playfair Display + Cormorant Garamond
- **Smooth scroll** with Lenis smooth scrolling library
- **Apple-level polish** and animation quality

### 📱 Fully Responsive
- Mobile, tablet, and desktop optimized
- Touch-friendly 3D interactions
- Adaptive layouts and typography

### 🛠️ Sections
1. **Hero** — 3D animated scene with floating products
2. **About** — Story section with animated stats
3. **Services** — 8 luxury service cards with 3D hover effects
4. **Before & After** — Interactive slider transformations
5. **Gallery** — Filterable portfolio with lightbox
6. **Testimonials** — Client stories with ratings
7. **Contact** — Booking form with validation
8. **Admin Dashboard** — Protected admin panel

### 🔐 Admin System
- Secure login (default: `admin` / `flora2026`)
- Booking management dashboard
- Statistics overview
- Responsive admin interface

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **npm** or **yarn**

### Installation

```bash
# 1. Clone or extract the project
cd flora-beauty-care

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000
```

### Build for Production

```bash
# Build static export
npm run build

# The static files will be in the `out/` directory
```

---

## 📁 Project Structure

```
flora-beauty-care/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx      # Responsive navbar
│   │   └── Scene3D.tsx         # Main 3D canvas
│   ├── sections/
│   │   ├── Hero.tsx            # 3D hero section
│   │   ├── About.tsx           # About & stats
│   │   ├── Services.tsx        # Service cards
│   │   ├── BeforeAfter.tsx     # Before/after slider
│   │   ├── Gallery.tsx         # Portfolio gallery
│   │   ├── Testimonials.tsx    # Client reviews
│   │   ├── Contact.tsx         # Booking form
│   │   └── Footer.tsx          # Footer
│   ├── admin/
│   │   └── page.tsx            # Admin dashboard
│   ├── hooks/
│   │   ├── useLenis.ts         # Smooth scroll
│   │   └── useMousePosition.ts # Mouse tracking
│   ├── lib/
│   │   └── utils.ts            # Utilities
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── public/
│   └── images/                 # Static images
├── .env.local                  # Environment variables
├── next.config.js              # Next.js config
├── tailwind.config.ts          # Tailwind config
├── tsconfig.json               # TypeScript config
└── package.json                # Dependencies
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel --prod
```

**Or use the Vercel Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New Project"**
3. Import your Git repository or upload the folder
4. Framework Preset: **Next.js**
5. Click **Deploy**

### Environment Variables

Set these in your Vercel project settings:

| Variable | Value | Description |
|----------|-------|-------------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` | Site URL |
| `NEXT_PUBLIC_PHONE` | `+917826003056` | Contact phone |
| `NEXT_PUBLIC_INSTAGRAM` | `https://www.instagram.com/flora_beauty_care05` | Instagram link |
| `ADMIN_USERNAME` | `admin` | Admin login |
| `ADMIN_PASSWORD` | `flora2026` | Admin password |

---

## 🎨 Customization

### Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  flora: {
    gold: "#C9A96E",
    "gold-light": "#E8D5A3",
    black: "#0A0A0A",
    "nude-pink": "#F5E6E0",
    cream: "#FAF7F2",
  }
}
```

### Contact Info
Edit `.env.local`:
```env
NEXT_PUBLIC_PHONE=+917826003056
NEXT_PUBLIC_INSTAGRAM=https://www.instagram.com/flora_beauty_care05
```

### Admin Credentials
Edit `.env.local`:
```env
ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_secure_password
```

---

## 📸 Adding Your Own Images

1. Place images in `public/images/`
2. Update references in section files:
```typescript
// In Gallery.tsx or other sections
const galleryItems = [
  {
    image: "/images/your-image.jpg",
    title: "Your Title",
  }
];
```

---

## ⚡ Performance Tips

- **3D Scene** uses `dpr={[1, 2]}` for adaptive resolution
- **Lazy loading** for 3D canvas component
- **Optimized images** via Next.js Image component
- **Code splitting** with dynamic imports
- **Static export** for fast CDN delivery

---

## 🔧 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 15** | React framework with App Router |
| **React Three Fiber** | React renderer for Three.js |
| **Three.js** | 3D graphics library |
| **Drei** | Useful helpers for R3F |
| **Framer Motion** | React animations |
| **GSAP** | Advanced timeline animations |
| **Lenis** | Smooth scrolling |
| **Tailwind CSS** | Utility-first styling |
| **Lucide React** | Icon library |

---

## 📞 Contact

**FLORA BEAUTY CARE**
- 📱 Phone: [+91 78260 03056](tel:+917826003056)
- 📸 Instagram: [@flora_beauty_care05](https://www.instagram.com/flora_beauty_care05)

---

## 📄 License

This project is created for FLORA BEAUTY CARE. All rights reserved.

---

<div align="center">
  <p style="color: #C9A96E; font-family: serif;">
    ✨ Crafted with elegance for FLORA BEAUTY CARE ✨
  </p>
</div>
