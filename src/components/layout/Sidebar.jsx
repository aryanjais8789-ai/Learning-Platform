/**
 * Sidebar — main navigation sidebar with active route highlighting.
 * Features a floating glassmorphism style on desktop and drawer on mobile.
 * Rebranded for ExamVerse with 10 navigation items.
 */
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Dumbbell,
  Target,
  Video,
  MessageCircle,
  Sparkles,
  Calendar,
  BarChart3,
  User,
  ChevronLeft,
  GraduationCap,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/learn', icon: BookOpen, label: 'Learn' },
  { to: '/practice', icon: Dumbbell, label: 'Practice' },
  { to: '/tests', icon: Target, label: 'Tests' },
  { to: '/live', icon: Video, label: 'Live Classes' },
  { to: '/doubts', icon: MessageCircle, label: 'Doubts' },
  { to: '/assistant', icon: Sparkles, label: 'AI Assistant' },
  { to: '/planner', icon: Calendar, label: 'Planner' },
  { to: '/progress', icon: BarChart3, label: 'Progress' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay md:hidden ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-[260px] bg-[var(--bg-sidebar)] border-r border-[var(--border-primary)] flex flex-col transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-[var(--border-primary)]">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
            style={{ background: 'var(--gradient-primary)' }}
          >
            <GraduationCap size={20} />
          </div>
          <div>
            <h1 className="text-base font-bold text-[var(--text-primary)] tracking-tight">
              ExamVerse
            </h1>
            <p className="text-[10px] text-[var(--text-tertiary)] uppercase tracking-wider font-medium">
              Exam Prep
            </p>
          </div>
          {/* Mobile close button */}
          <button
            onClick={onClose}
            className="ml-auto md:hidden p-1.5 rounded-lg text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors cursor-pointer"
            aria-label="Close sidebar"
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-0.5">
            {navItems.map(({ to, icon: Icon, label }) => {
              const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
              return (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => onClose?.()}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-accent-primary/10 text-accent-primary'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-accent-primary' : ''} />
                  <span className="flex-1">{label}</span>
                  {isActive && (
                    <div className="w-1 h-5 rounded-full bg-accent-primary" />
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>
      </aside>
    </>
  );
}
