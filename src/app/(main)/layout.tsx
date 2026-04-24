'use client';

import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { useStore } from '@/store/useStore';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarOpen } = useStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main
        className="transition-all duration-300 pt-16"
        style={{ marginLeft: sidebarOpen ? '256px' : '72px' }}
      >
        <div className="p-6 page-transition">
          {children}
        </div>
      </main>
    </div>
  );
}
