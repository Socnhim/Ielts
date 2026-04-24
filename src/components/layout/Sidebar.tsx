'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import {
  LayoutDashboard,
  FileText,
  PenTool,
  Mic,
  BookOpen,
  Trophy,
  BarChart3,
  GraduationCap,
  Settings,
  ChevronLeft,
  ChevronRight,
  Flame,
  Star,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/mock-test', label: 'Mock Tests', icon: FileText },
  { href: '/writing', label: 'Writing Lab', icon: PenTool },
  { href: '/speaking', label: 'Speaking Room', icon: Mic },
  { href: '/practice', label: 'Practice', icon: BookOpen },
  { href: '/learning-path', label: 'Learning Path', icon: GraduationCap },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar, user } = useStore();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen border-r border-gray-200 bg-white transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-[72px]'
      )}
    >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b px-4">
          {sidebarOpen && (
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold text-sm">
                IE
              </div>
              <span className="font-bold text-gray-900">IELTS Pro</span>
            </Link>
          )}
          <button
            onClick={toggleSidebar}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>

        {/* Streak & XP */}
        {sidebarOpen && user && (
          <div className="mx-4 mt-4 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 p-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1.5">
                <Flame size={16} className="text-orange-500" />
                <span className="font-medium text-gray-700">{user.streak} day streak</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star size={16} className="text-yellow-500" />
                <span className="font-medium text-gray-700">{user.xp} XP</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <item.icon size={20} className={isActive ? 'text-indigo-600' : 'text-gray-400'} />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Premium CTA */}
        {sidebarOpen && user && !user.isPremium && (
          <div className="mx-4 mb-4 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
            <p className="text-sm font-semibold">Go Premium</p>
            <p className="mt-1 text-xs text-indigo-100">Unlimited mock tests & AI feedback</p>
            <button className="mt-3 w-full rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition-colors">
              Upgrade Now
            </button>
          </div>
        )}

        {/* Settings */}
        <div className="border-t px-3 py-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            <Settings size={20} className="text-gray-400" />
            {sidebarOpen && <span>Settings</span>}
          </Link>
        </div>
      </div>
    </aside>
  );
}
