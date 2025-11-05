"use client";

import InterviewFramework from "@/components/InterviewFramework";
import FrameworkContent from "@/components/FrameworkContent";
import { FrameworkProvider } from "@/components/FrameworkContext";
import { useState, useEffect } from "react";

// Disable static generation since we use client-side features
export const dynamic = 'force-dynamic';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sidebarOpen');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleStorageChange = () => {
      if (typeof window === 'undefined') return;
      const saved = localStorage.getItem('sidebarOpen');
      setSidebarOpen(saved !== null ? saved === 'true' : true);
    };
    
    window.addEventListener('storage', handleStorageChange);
    // Also check periodically for same-tab changes
    const interval = setInterval(handleStorageChange, 100);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return (
    <FrameworkProvider>
      <div className="min-h-screen bg-gray-50 overflow-x-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
            <div className="flex justify-between items-center h-14 sm:h-16">
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 truncate">Product Case Framework</h1>
                <p className="text-xs sm:text-sm text-gray-500 truncate">"How I Break Down a Problem"</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className={`w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 transition-all duration-300 ${
          sidebarOpen 
            ? 'pl-0 sm:pl-64 md:pl-72 lg:pl-80' 
            : 'pl-0'
        }`}>
          <FrameworkContent />
        </main>

        {/* Framework Sidebar */}
        <InterviewFramework />
      </div>
    </FrameworkProvider>
  );
}
