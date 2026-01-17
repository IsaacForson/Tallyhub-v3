// TallyHub v3.0 - Landing Page
// Server-side rendered landing page

import { cookies } from 'next/headers';
import Link from 'next/link';
import { 
  CubeIcon, 
  ShoppingCartIcon, 
  ChartBarIcon, 
  UsersIcon,
  BuildingStorefrontIcon,
  DevicePhoneMobileIcon,
  ArrowRightIcon,
  CheckIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { ThemeSwitcher, QuickThemeToggle } from '@/components/ThemeSwitcher';
import { defaultTheme } from '@/lib/themes';

async function getTheme(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.get('tallyhub-theme')?.value || defaultTheme;
}

const features = [
  {
    icon: CubeIcon,
    title: 'Inventory Management',
    description: 'Real-time stock tracking across all locations with automated low stock alerts.',
  },
  {
    icon: ShoppingCartIcon,
    title: 'Point of Sale',
    description: 'Lightning-fast checkout with offline mode and multiple payment methods.',
  },
  {
    icon: ChartBarIcon,
    title: 'Analytics Dashboard',
    description: 'Track sales, inventory, and customer insights with custom reports.',
  },
  {
    icon: UsersIcon,
    title: 'Customer Portal',
    description: 'Manage customers, loyalty programs, and credit accounts.',
  },
  {
    icon: BuildingStorefrontIcon,
    title: 'Multi-Location',
    description: 'Centralized control for all your stores and warehouses.',
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Mobile App',
    description: 'Native iOS & Android apps for on-the-go management.',
  },
];

const pricingPlans = [
  {
    name: 'Starter',
    price: 29,
    description: 'For small businesses getting started',
    features: [
      'Up to 1,000 products',
      '1 location',
      '3 users',
      'Basic reporting',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    price: 79,
    description: 'For growing businesses',
    features: [
      'Up to 10,000 products',
      '5 locations',
      '15 users',
      'Advanced analytics',
      'API access',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 199,
    description: 'For large operations',
    features: [
      'Unlimited products',
      'Unlimited locations',
      'Unlimited users',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
    ],
  },
];

const CURRENT_YEAR = 2026;

export default async function HomePage() {
  const currentTheme = await getTheme();

  return (
    <div className="min-h-screen">
      <nav className="navbar bg-base-100/80 backdrop-blur-lg sticky top-0 z-50 border-b border-base-300">
        <div className="container mx-auto px-4 flex items-center justify-between w-full">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <SparklesIcon className="w-6 h-6 text-primary-content" />
              </div>
              <span className="text-xl font-bold">TallyHub</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <ul className="menu menu-horizontal px-1 hidden md:flex">
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#themes">Themes</a></li>
            </ul>
            {/* <QuickThemeToggle currentTheme={currentTheme} /> */}
            <ThemeSwitcher currentTheme={currentTheme} />
            <Link href="/login" className="btn btn-ghost">
              Sign in
            </Link>
            <Link href="/register" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="badge badge-primary badge-outline mb-6 gap-2">
              <SparklesIcon className="w-4 h-4" />
              Version 3.0 Now Available
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Modern Inventory &{' '}
              <span className="text-primary">Business Management</span>
            </h1>
            <p className="text-lg md:text-xl text-base-content/70 mb-10 max-w-2xl mx-auto">
              TallyHub is a comprehensive, cloud-based solution designed for wholesale 
              and retail businesses. Real-time tracking, POS, and advanced analytics 
              in one unified platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="btn btn-primary btn-lg gap-2">
                Start Free Trial
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link href="/demo" className="btn btn-outline btn-lg">
                Watch Demo
              </Link>
            </div>
            <p className="text-sm text-base-content/50 mt-6">
              No credit card required · 14-day free trial · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to run your business
            </h2>
            <p className="text-base-content/70 max-w-2xl mx-auto">
              From inventory tracking to point-of-sale, TallyHub provides all the tools 
              you need to streamline operations and drive growth.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div 
                key={feature.title} 
                className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="card-body">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="card-title text-xl">{feature.title}</h3>
                  <p className="text-base-content/70">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-base-content/70 max-w-2xl mx-auto">
              Choose the plan that fits your business. All plans include core features 
              with no hidden fees.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.name}
                className={`card bg-base-100 border-2 ${
                  plan.popular ? 'border-primary shadow-xl' : 'border-base-300'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="badge badge-primary">Most Popular</span>
                  </div>
                )}
                <div className="card-body">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="text-base-content/60 text-sm">{plan.description}</p>
                  <div className="my-6">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-base-content/60">/month</span>
                  </div>
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckIcon className="w-5 h-5 text-success flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href="/register" 
                    className={`btn mt-6 ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="themes" className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              32 Beautiful Themes
            </h2>
            <p className="text-base-content/70 max-w-2xl mx-auto">
              Customize TallyHub to match your brand. Choose from 32 professionally 
              designed themes including light and dark modes.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <ThemeSwitcher currentTheme={currentTheme} variant="grid" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="card bg-primary text-primary-content max-w-4xl mx-auto">
            <div className="card-body text-center py-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to streamline your business?
              </h2>
              <p className="opacity-90 max-w-xl mx-auto mb-8">
                Join thousands of businesses using TallyHub to manage inventory, 
                process sales, and grow their operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register" className="btn btn-secondary btn-lg">
                  Start Free Trial
                </Link>
                <Link href="/contact" className="btn btn-outline btn-lg border-primary-content text-primary-content hover:bg-primary-content hover:text-primary">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer footer-center p-10 bg-base-200 text-base-content border-t border-base-300">
        <aside>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <SparklesIcon className="w-6 h-6 text-primary-content" />
            </div>
            <span className="text-xl font-bold">TallyHub</span>
          </div>
          <p className="text-base-content/60">
            TallyHub v3.0 — Empowering businesses with intelligent inventory management
          </p>
          <p className="text-sm text-base-content/40 mt-2">
            © {CURRENT_YEAR} TallyHub. All rights reserved.
          </p>
        </aside>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a className="link link-hover">About</a>
            <a className="link link-hover">Features</a>
            <a className="link link-hover">Pricing</a>
            <a className="link link-hover">Contact</a>
            <a className="link link-hover">Privacy</a>
            <a className="link link-hover">Terms</a>
          </div>
        </nav>
      </footer>
    </div>
  );
}
