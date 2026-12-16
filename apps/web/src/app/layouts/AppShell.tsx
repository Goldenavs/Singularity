import { Outlet } from 'react-router';
import { BottomTabBar } from './BottomTabBar';
import { Sidebar } from './Sidebar';

export function AppShell() {
  return (
    <div className="min-h-dvh bg-bg text-text">
      <Sidebar />
      <main className="pb-20 lg:pb-8 lg:pl-60">
        <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
      <BottomTabBar />
    </div>
  );
}
