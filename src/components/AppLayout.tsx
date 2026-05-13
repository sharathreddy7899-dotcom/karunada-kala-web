import { Outlet } from 'react-router-dom';
import TopBar from '@/components/TopBar';
import BottomNav from '@/components/BottomNav';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-yellow-200">
      <TopBar />
      <main className="pb-20 md:pb-0">
        <Outlet />
      </main>
      <BottomNav />
      
      {/* Desktop Background Decorations */}
      <div className="fixed -top-24 -left-24 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed -bottom-24 -right-24 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none -z-10" />
    </div>
  );
}
