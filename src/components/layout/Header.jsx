/**
 * Header — top bar with page title, notifications, dark mode toggle, and mobile menu trigger.
 */
import { Menu, Sun, Moon, Bell } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useUser } from '../../contexts/UserContext';
import Toggle from '../ui/Toggle';

export default function Header({ onMenuClick, title }) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();

  return (
    <header className="sticky top-0 z-30 h-16 bg-[var(--bg-primary)]/80 backdrop-blur-lg border-b border-[var(--border-secondary)] flex items-center px-4 md:px-6 gap-4">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors cursor-pointer"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <h2 className="text-lg font-semibold text-[var(--text-primary)] tracking-tight">
        {title}
      </h2>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Notification bell */}
      <button
        className="relative p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors cursor-pointer"
        aria-label="Notifications"
      >
        <Bell size={18} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-danger" />
      </button>

      {/* Dark mode toggle */}
      <div className="flex items-center gap-2">
        <Sun
          size={16}
          className={`transition-colors ${theme === 'light' ? 'text-accent-warning' : 'text-[var(--text-tertiary)]'}`}
        />
        <Toggle
          checked={theme === 'dark'}
          onChange={toggleTheme}
          size="sm"
        />
        <Moon
          size={16}
          className={`transition-colors ${theme === 'dark' ? 'text-accent-primary' : 'text-[var(--text-tertiary)]'}`}
        />
      </div>

      {/* User avatar */}
      <div className="hidden md:flex items-center gap-2 ml-2 pl-2 border-l border-[var(--border-primary)]">
        <div className="w-8 h-8 rounded-full bg-accent-primary/15 flex items-center justify-center text-sm">
          {user.avatar}
        </div>
        <span className="text-sm font-medium text-[var(--text-primary)] hidden lg:block">
          {user.name?.split(' ')[0]}
        </span>
      </div>
    </header>
  );
}
