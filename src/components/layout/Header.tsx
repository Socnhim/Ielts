'use client';

import { useStore } from '@/store/useStore';
import { Bell, Search, User } from 'lucide-react';
import BandScore from '@/components/ui/BandScore';

export default function Header() {
  const { user, sidebarOpen } = useStore();

  return (
    <header
      className="fixed top-0 right-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 backdrop-blur-sm px-6"
      style={{ left: sidebarOpen ? '256px' : '72px' }}
    >
      {/* Search */}
      <div className="relative max-w-md flex-1">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search tests, lessons, vocabulary..."
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-indigo-300 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-300"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {user && <BandScore band={user.band} size="sm" label="Current" />}

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
          <Bell size={20} />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
            <User size={18} />
          </div>
          {user && (
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">Target: Band {user.targetBand}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
