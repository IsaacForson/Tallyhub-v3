// TallyHub v3.0 - Dashboard Layout Component
// Main layout for authenticated dashboard pages

import Link from 'next/link';
import { cookies } from 'next/headers';
import {
  HomeIcon,
  CubeIcon,
  ShoppingCartIcon,
  UsersIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  BuildingStorefrontIcon,
  TruckIcon,
  DocumentTextIcon,
  BellIcon,
  Bars3Icon,
  MagnifyingGlassIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { ThemeSwitcher, QuickThemeToggle } from '@/components/ThemeSwitcher';
import { defaultTheme } from '@/lib/themes';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Inventory', href: '/dashboard/inventory', icon: CubeIcon },
  { name: 'Point of Sale', href: '/dashboard/pos', icon: ShoppingCartIcon },
  { name: 'Customers', href: '/dashboard/customers', icon: UsersIcon },
  { name: 'Analytics', href: '/dashboard/analytics', icon: ChartBarIcon },
  { name: 'Locations', href: '/dashboard/locations', icon: BuildingStorefrontIcon },
  { name: 'Suppliers', href: '/dashboard/suppliers', icon: TruckIcon },
  { name: 'Reports', href: '/dashboard/reports', icon: DocumentTextIcon },
];

const secondaryNavigation: NavItem[] = [
  { name: 'Settings', href: '/dashboard/settings', icon: Cog6ToothIcon },
];

async function getTheme(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.get('tallyhub-theme')?.value || defaultTheme;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPath?: string;
}

export async function DashboardLayout({ children, currentPath = '/dashboard' }: DashboardLayoutProps) {
  const theme = await getTheme();

  return (
    <div className="min-h-screen bg-base-200">
      {/* Mobile sidebar toggle */}
      <input type="checkbox" id="sidebar-toggle" className="drawer-toggle hidden peer" />
      
      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-base-100 border-r border-base-300 hidden lg:block">
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center h-16 px-6 border-b border-base-300">
              <Link href="/dashboard" className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 text-primary-content" />
                </div>
                <span className="text-lg font-bold">TallyHub</span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 overflow-y-auto">
              <ul className="space-y-1">
                {navigation.map((item) => {
                  const isActive = currentPath === item.href || currentPath.startsWith(item.href + '/');
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                          isActive
                            ? 'bg-primary text-primary-content'
                            : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
                        }`}
                      >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-medium">{item.name}</span>
                        {item.badge && (
                          <span className={`ml-auto badge badge-sm ${isActive ? 'badge-primary-content' : 'badge-primary'}`}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-6 border-t border-base-300">
                <ul className="space-y-1">
                  {secondaryNavigation.map((item) => {
                    const isActive = currentPath === item.href || currentPath.startsWith(item.href + '/');
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                            isActive
                              ? 'bg-primary text-primary-content'
                              : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
                          }`}
                        >
                          <item.icon className="w-5 h-5 flex-shrink-0" />
                          <span className="text-sm font-medium">{item.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </nav>

            {/* User section */}
            <div className="p-4 border-t border-base-300">
              <div className="flex items-center gap-3">
                <div className="avatar placeholder">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-content">
                    <span className="text-sm">JD</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">John Doe</p>
                  <p className="text-xs text-base-content/60 truncate">Admin</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 lg:ml-64">
          {/* Header */}
          <header className="sticky top-0 z-30 h-16 bg-base-100 border-b border-base-300">
            <div className="flex items-center justify-between h-full px-4 lg:px-6">
              {/* Mobile menu button */}
              <label htmlFor="sidebar-toggle" className="btn btn-ghost btn-square lg:hidden">
                <Bars3Icon className="w-6 h-6" />
              </label>

              {/* Search */}
              <div className="flex-1 max-w-lg mx-4">
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/50" />
                  <input
                    type="search"
                    placeholder="Search products, customers, orders..."
                    className="input input-bordered w-full pl-10 bg-base-200"
                  />
                  <kbd className="absolute right-3 top-1/2 -translate-y-1/2 kbd kbd-sm">⌘K</kbd>
                </div>
              </div>

              {/* Right section */}
              <div className="flex items-center gap-2">
                <QuickThemeToggle currentTheme={theme} />
                <ThemeSwitcher currentTheme={theme} />
                
                {/* Notifications */}
                <div className="dropdown dropdown-end">
                  <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                    <div className="indicator">
                      <BellIcon className="w-5 h-5" />
                      <span className="indicator-item badge badge-primary badge-xs">3</span>
                    </div>
                  </div>
                  <ul tabIndex={0} className="dropdown-content z-50 menu p-2 shadow-lg bg-base-100 rounded-box w-80 mt-2">
                    <li className="menu-title">Notifications</li>
                    <li>
                      <a className="flex flex-col items-start gap-1">
                        <span className="font-medium">Low stock alert</span>
                        <span className="text-xs text-base-content/60">5 products are running low</span>
                      </a>
                    </li>
                    <li>
                      <a className="flex flex-col items-start gap-1">
                        <span className="font-medium">New order received</span>
                        <span className="text-xs text-base-content/60">Order #1234 - $299.00</span>
                      </a>
                    </li>
                    <li>
                      <a className="flex flex-col items-start gap-1">
                        <span className="font-medium">Daily report ready</span>
                        <span className="text-xs text-base-content/60">View yesterday&apos;s summary</span>
                      </a>
                    </li>
                    <li className="mt-2">
                      <Link href="/dashboard/notifications" className="btn btn-ghost btn-sm btn-block">
                        View all notifications
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Profile dropdown */}
                <div className="dropdown dropdown-end">
                  <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center">
                      <span className="text-sm font-medium">JD</span>
                    </div>
                  </div>
                  <ul tabIndex={0} className="dropdown-content z-50 menu p-2 shadow-lg bg-base-100 rounded-box w-52 mt-2">
                    <li className="menu-title">
                      <span>John Doe</span>
                    </li>
                    <li><Link href="/dashboard/profile">Profile</Link></li>
                    <li><Link href="/dashboard/settings">Settings</Link></li>
                    <li className="mt-2"><a className="text-error">Logout</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      <label htmlFor="sidebar-toggle" className="fixed inset-0 z-30 bg-black/50 hidden peer-checked:block lg:hidden" />
      
      {/* Mobile sidebar */}
      <aside className="fixed top-0 left-0 z-40 w-64 h-screen bg-base-100 border-r border-base-300 -translate-x-full transition-transform peer-checked:translate-x-0 lg:hidden">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-base-300">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <SparklesIcon className="w-5 h-5 text-primary-content" />
              </div>
              <span className="text-lg font-bold">TallyHub</span>
            </Link>
            <label htmlFor="sidebar-toggle" className="btn btn-ghost btn-sm btn-circle">
              ✕
            </label>
          </div>

          {/* Navigation (same as desktop) */}
          <nav className="flex-1 px-3 py-4 overflow-y-auto">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const isActive = currentPath === item.href || currentPath.startsWith(item.href + '/');
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-primary text-primary-content'
                          : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
                      }`}
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </div>
  );
}
