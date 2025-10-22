'use client';

import { useState, ReactNode } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import SessionTimeoutWarning from './SessionTimeoutWarning';
import { useAutoLogout } from '../../../hooks/useAutoLogout';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const { showWarning, remainingSeconds, extendSession, logout } = useAutoLogout({
    timeoutMinutes: 30,
    warningMinutes: 2,
  });

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Skip to main content link for keyboard users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Fixed sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area with independent scroll */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />
        <main id="main-content" role="main" aria-label="Main content" className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Session timeout warning modal */}
      <SessionTimeoutWarning
        isOpen={showWarning}
        remainingSeconds={remainingSeconds}
        onExtend={extendSession}
        onLogout={logout}
      />
    </div>
  );
}
