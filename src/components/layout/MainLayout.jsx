/**
 * MainLayout — wraps all pages with the sidebar, header, mobile bottom nav, and content area.
 */
import { useState } from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import { Home, BookOpen, Target, MessageCircle, User } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';

const pageTitles = {
  '/': 'Dashboard',
  '/learn': 'Learn',
  '/practice': 'Practice',
  '/tests': 'Tests',
  '/live': 'Live Classes',
  '/doubts': 'Doubts',
  '/assistant': 'AI Assistant',
  '/planner': 'Planner',
  '/progress': 'Progress',
  '/profile': 'Profile',
};

const mobileNavItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/learn', icon: BookOpen, label: 'Learn' },
  { to: '/tests', icon: Target, label: 'Tests' },
  { to: '/doubts', icon: MessageCircle, label: 'Doubts' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Determine page title from path
  const pathBase = '/' + (location.pathname.split('/')[1] || '');
  const title = pageTitles[pathBase] || 'ExamVerse';

  return (
    <div className="flex min-h-dvh w-full overflow-x-hidden">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content area — flex-1 + min-w-0 ensures it fills remaining space after sidebar margin */}
      <div className="flex-1 min-w-0 md:ml-[260px] flex flex-col min-h-dvh">
        <Header
          title={title}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 pb-20 md:pb-8">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[var(--border-primary)] bg-[var(--bg-card)] md:hidden">
        {mobileNavItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-accent-primary' : 'text-[var(--text-tertiary)]'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
