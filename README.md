# TallyHub v3.0

**Modern Inventory & Business Management Platform**

---

## Overview

TallyHub is a comprehensive, cloud-based inventory and business management solution designed for wholesale and retail businesses. Built with modern technologies, it provides real-time inventory tracking, point-of-sale capabilities, advanced analytics, and multi-location management—all within a single, unified platform.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router (Server-Side Rendering)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [SCSS](https://sass-lang.com/)
- **UI Components**: [DaisyUI v5](https://daisyui.com/) with all 32 themes
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Icons**: [Heroicons](https://heroicons.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Forms/Validation**: [Zod](https://zod.dev/)
- **Tables**: [TanStack Table](https://tanstack.com/table)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn or pnpm

### Installation

```bash
# Navigate to project directory
cd tallyhub

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
npm run typecheck    # Run TypeScript type checking
```

## Project Structure

```
tallyhub/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── (auth)/        # Authentication routes (login, register)
│   │   ├── (dashboard)/   # Protected dashboard routes
│   │   ├── api/           # API routes
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Landing page
│   ├── components/        # React components
│   │   ├── ui/            # Base UI components
│   │   ├── forms/         # Form components
│   │   ├── layout/        # Layout components
│   │   └── features/      # Feature-specific components
│   ├── lib/               # Utility functions and configurations
│   │   ├── store.ts       # Zustand stores
│   │   ├── utils.ts       # Utility functions
│   │   ├── themes.ts      # Theme configuration
│   │   └── constants.ts   # App constants
│   ├── styles/            # Global styles and SCSS
│   │   ├── globals.scss   # Global styles with Tailwind
│   │   ├── _variables.scss # SCSS variables and mixins
│   │   └── _components.scss # Component-specific styles
│   └── types/             # TypeScript type definitions
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration (v4)
├── tsconfig.json          # TypeScript configuration
└── prettier.config.js     # Prettier configuration
```

## Features

### 🏪 Inventory Management
- Real-time stock tracking across all locations
- Low stock alerts and automated reorder notifications
- Batch & serial number tracking
- Multi-warehouse support

### 💳 Point of Sale (POS)
- Lightning-fast checkout optimized for high-volume
- Offline mode support
- Multiple payment methods (cash, card, mobile money)
- Receipt customization

### 📊 Analytics Dashboard
- Sales analytics and trends
- Inventory reports and valuation
- Customer insights
- Custom report builder

### 👥 Customer Portal
- Customer database management
- Purchase history tracking
- Loyalty programs
- Credit management

### 🏢 Multi-Location Management
- Centralized control dashboard
- Location-specific pricing
- Inter-store transfers
- Consolidated reporting

## Themes

TallyHub includes all 32 DaisyUI themes:

**Light Themes**: Light, Cupcake, Bumblebee, Emerald, Corporate, Retro, Cyberpunk, Valentine, Garden, Lofi, Pastel, Fantasy, Wireframe, CMYK, Autumn, Acid, Lemonade, Winter, Nord

**Dark Themes**: Dark, Synthwave, Halloween, Forest, Aqua, Black, Luxury, Dracula, Business, Night, Coffee, Dim, Sunset

Themes can be changed via the theme switcher in the navigation bar.

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database (when ready)
# DATABASE_URL=

# Authentication (when ready)
# NEXTAUTH_SECRET=
# NEXTAUTH_URL=

# API Keys (when needed)
# STRIPE_SECRET_KEY=
# STRIPE_PUBLISHABLE_KEY=
```

## Deployment

### Production Build

```bash
npm run build
npm run start
```

### Docker (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software. All rights reserved.

---

*TallyHub v3.0 — Empowering businesses with intelligent inventory management*
