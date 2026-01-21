# Retreat by Massage Heights

### The New Standard in Modern Wellness
A premium, "Quiet Luxury" reimagining of the Zenoti webstore. Designed for tranquility, engineered for performance.

---

## 🕊️ The Vision
Retreat by Massage Heights is a state-of-the-art digital experience that bridges the gap between high-touch therapy and high-tech recovery. Our "Quiet Luxury" redesign prioritizes sensory calm, minimal cognitive load, and effortless navigation.

## ✨ Core Features
- **Quiet Luxury Design System**: A bespoke aesthetic featuring a serene color palette (`#F5F5F1`), refined typography (Cormorant Garamond), and subtle micro-animations (GSAP & Framer Motion).
- **Dual-Aesthetic Experience**: Seamlessly toggle between "Warm" (Touch Therapies) and "Cool" (Wellness Tech) environments.
- **API-First Architecture**: Fully integrated with the Zenoti API schema. The app is "Drop-In Ready"—insert your API key to transition from high-fidelity mocks to live booking instantly.
- **Intelligent Location Filtering**: Dynamic service availability and pricing based on real-world center capabilities.
- **Static Resilience**: Fully optimized for static hosting (GitHub Pages) with a robust pre-rendering strategy.

## 🛠️ Technology Stack
- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: GSAP (ScrollTrigger) & Framer Motion
- **Icons**: Lucide React
- **Logic**: TypeScript

## 🚀 Getting Started

### 1. Development
```bash
npm install
npm run dev
```

### 2. Production Build (Static Export)
The app is configured for static export to support environments like GitHub Pages.
```bash
npm run build
# The 'out/' directory will contain the static deployment
```

### 3. Activating Real Data
Navigate to `src/lib/zenoti.ts` and provide your credentials.
```env
NEXT_PUBLIC_ZENOTI_API_URL=https://api.zenoti.com/v1
ZENOTI_API_KEY=your_key_here
NEXT_PUBLIC_USE_MOCKS=false
```

---

## 🏛️ Architecture
- **`/src/app`**: Next.js App Router with separate Server/Client components for optimized static pre-rendering.
- **`/src/data`**: Structured mock data reflecting real Zenoti API objects.
- **`/src/components/pages`**: Dedicated page implementations to isolate client-side logic.
- **`/src/context`**: Global state for Location, Cart, and Auth management.

---
*Elevating wellness through design.*
