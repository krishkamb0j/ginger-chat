import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';

const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-ink">
      {isSidebarOpen && <button aria-label="Close conversations" onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 z-20 bg-black/55 lg:hidden" />}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="min-h-0 flex-1 overflow-hidden"><Outlet /></main>
      </div>
    </div>
  );
};

export default AppLayout;
