import { useState } from 'react';
import { Outlet } from 'react-router';
import { SingularityAmbientCanvas } from '@/features/landing/SingularityAmbientCanvas';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { BottomTabBar } from './BottomTabBar';
import { Sidebar } from './Sidebar';

export function AppShell() {
  useSmoothScroll();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="relative flex min-h-dvh w-full flex-col text-text lg:flex-row">
      {/* Persistent cosmic smoke + interactive particle field */}
      <SingularityAmbientCanvas />

      {/* Desktop: collapsible frosted-glass icon-rail sidebar */}
      <Sidebar isCollapsed={sidebarCollapsed} onToggleCollapse={setSidebarCollapsed} />

      {/* Full-width main workspace */}
      <main className="relative z-10 flex min-w-0 flex-1 flex-col pb-24 lg:pb-8">
        <div className="w-full flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      {/* Mobile: floating chamfered bottom tab bar */}
      <BottomTabBar />
    </div>
  );
}
