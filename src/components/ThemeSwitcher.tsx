// TallyHub v3.0 - Theme Switcher Component
// Server-compatible theme switcher using cookies

import { themes, lightThemes, darkThemes, type Theme } from '@/lib/themes';
import { 
  SunIcon, 
  MoonIcon, 
  SwatchIcon,
  CheckIcon 
} from '@heroicons/react/24/outline';

interface ThemeSwitcherProps {
  currentTheme?: string;
  variant?: 'dropdown' | 'grid' | 'list';
  showLabels?: boolean;
}

export function ThemeSwitcher({ 
  currentTheme = 'corporate', 
  variant = 'dropdown',
  showLabels = true 
}: ThemeSwitcherProps) {
  if (variant === 'dropdown') {
    return (
      <div className="dropdown dropdown-end">
        <div tabIndex={0} role="button" className="btn btn-ghost btn-sm gap-2">
          <SwatchIcon className="w-5 h-5" />
          {showLabels && <span className="hidden sm:inline">Theme</span>}
          <svg 
            className="w-3 h-3 opacity-60" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </div>
        <ul 
          tabIndex={0} 
          className="dropdown-content z-50 p-2 shadow-2xl bg-base-200 rounded-box w-64 max-h-96 overflow-y-auto"
        >
          <li className="menu-title px-2 py-1 text-xs opacity-60">Light Themes</li>
          {lightThemes.map((theme) => (
            <li key={theme.id}>
              <ThemeButton theme={theme} isActive={currentTheme === theme.id} />
            </li>
          ))}
          <li className="menu-title px-2 py-1 text-xs opacity-60 mt-2">Dark Themes</li>
          {darkThemes.map((theme) => (
            <li key={theme.id}>
              <ThemeButton theme={theme} isActive={currentTheme === theme.id} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (variant === 'grid') {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <SunIcon className="w-4 h-4" />
            Light Themes
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {lightThemes.map((theme) => (
              <ThemeCard 
                key={theme.id} 
                theme={theme} 
                isActive={currentTheme === theme.id} 
              />
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <MoonIcon className="w-4 h-4" />
            Dark Themes
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {darkThemes.map((theme) => (
              <ThemeCard 
                key={theme.id} 
                theme={theme} 
                isActive={currentTheme === theme.id} 
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // List variant
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
          <SunIcon className="w-4 h-4" />
          Light Themes
        </h3>
        <div className="space-y-1">
          {lightThemes.map((theme) => (
            <ThemeListItem 
              key={theme.id} 
              theme={theme} 
              isActive={currentTheme === theme.id} 
            />
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
          <MoonIcon className="w-4 h-4" />
          Dark Themes
        </h3>
        <div className="space-y-1">
          {darkThemes.map((theme) => (
            <ThemeListItem 
              key={theme.id} 
              theme={theme} 
              isActive={currentTheme === theme.id} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Theme Button for dropdown
function ThemeButton({ theme, isActive }: { theme: Theme; isActive: boolean }) {
  return (
    <form action="/api/theme" method="POST">
      <input type="hidden" name="theme" value={theme.id} />
      <button 
        type="submit"
        className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg transition-colors ${
          isActive ? 'bg-primary/10 text-primary' : 'hover:bg-base-300'
        }`}
      >
        <div 
          data-theme={theme.id}
          className="flex gap-0.5 rounded-md overflow-hidden"
        >
          <div className="w-2 h-6 bg-primary" />
          <div className="w-2 h-6 bg-secondary" />
          <div className="w-2 h-6 bg-accent" />
          <div className="w-2 h-6 bg-neutral" />
        </div>
        <span className="flex-1 text-left text-sm">{theme.name}</span>
        {isActive && <CheckIcon className="w-4 h-4 text-primary" />}
      </button>
    </form>
  );
}

// Theme Card for grid view
function ThemeCard({ theme, isActive }: { theme: Theme; isActive: boolean }) {
  return (
    <form action="/api/theme" method="POST">
      <input type="hidden" name="theme" value={theme.id} />
      <button 
        type="submit"
        className={`w-full p-3 rounded-lg border-2 transition-all ${
          isActive 
            ? 'border-primary shadow-lg scale-[1.02]' 
            : 'border-base-300 hover:border-primary/50'
        }`}
      >
        <div 
          data-theme={theme.id}
          className="rounded-lg overflow-hidden bg-base-100 p-2"
        >
          <div className="flex gap-1 mb-2">
            <div className="w-full h-2 rounded bg-primary" />
          </div>
          <div className="flex gap-1">
            <div className="w-1/3 h-1.5 rounded bg-secondary" />
            <div className="w-1/3 h-1.5 rounded bg-accent" />
            <div className="w-1/3 h-1.5 rounded bg-neutral" />
          </div>
        </div>
        <p className="text-xs font-medium mt-2 truncate">{theme.name}</p>
        {isActive && (
          <div className="absolute top-1 right-1">
            <CheckIcon className="w-4 h-4 text-primary" />
          </div>
        )}
      </button>
    </form>
  );
}

// Theme List Item
function ThemeListItem({ theme, isActive }: { theme: Theme; isActive: boolean }) {
  return (
    <form action="/api/theme" method="POST">
      <input type="hidden" name="theme" value={theme.id} />
      <button 
        type="submit"
        className={`flex items-center gap-4 w-full px-4 py-3 rounded-lg transition-colors ${
          isActive ? 'bg-primary/10' : 'hover:bg-base-200'
        }`}
      >
        <div 
          data-theme={theme.id}
          className="flex gap-0.5 rounded overflow-hidden flex-shrink-0"
        >
          <div className="w-3 h-8 bg-primary" />
          <div className="w-3 h-8 bg-secondary" />
          <div className="w-3 h-8 bg-accent" />
          <div className="w-3 h-8 bg-neutral" />
        </div>
        <div className="flex-1 text-left">
          <p className={`font-medium ${isActive ? 'text-primary' : ''}`}>
            {theme.name}
          </p>
          <p className="text-xs text-base-content/60">{theme.description}</p>
        </div>
        {isActive && <CheckIcon className="w-5 h-5 text-primary flex-shrink-0" />}
      </button>
    </form>
  );
}

// Quick theme toggle (light/dark)
export function QuickThemeToggle({ 
  currentTheme = 'corporate',
  lightTheme = 'corporate',
  darkTheme = 'business'
}: { 
  currentTheme?: string;
  lightTheme?: string;
  darkTheme?: string;
}) {
  const isDark = darkThemes.some(t => t.id === currentTheme);
  const nextTheme = isDark ? lightTheme : darkTheme;

  return (
    <form action="/api/theme" method="POST">
      <input type="hidden" name="theme" value={nextTheme} />
      <button 
        type="submit"
        className="btn btn-ghost btn-circle"
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? (
          <SunIcon className="w-5 h-5" />
        ) : (
          <MoonIcon className="w-5 h-5" />
        )}
      </button>
    </form>
  );
}
