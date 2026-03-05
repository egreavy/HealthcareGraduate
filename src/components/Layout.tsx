import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Search, BarChart3, Map, Globe, Clock, Menu, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const location = useLocation();
  const isLandingStyle = location.pathname === '/' || 
                        location.pathname.startsWith('/career/') || 
                        location.pathname.startsWith('/state/') || 
                        location.pathname.startsWith('/city/');

  const navItems = [
    { name: 'Intelligence Home', href: '/', icon: LayoutDashboard },
    { name: 'Career Explorer', href: '/career/pta', icon: BarChart3 },
    { name: 'State Pulse', href: '/state/texas', icon: Map },
    { name: 'Market Search', href: '/city/dallas', icon: Search },
  ];

  if (isLandingStyle) {
    return <div className="min-h-screen font-sans">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Top Bar */}
      <header className="fixed top-0 z-50 w-full bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold text-xl">2</div>
            <span className="font-bold tracking-tight text-lg hidden sm:inline-block">Healthcare Career Intelligence</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
            <Clock size={14} />
            <span>Last Data Sync: March 02, 2026</span>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden md:block" />
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
            My Dashboard
          </button>
        </div>
      </header>

      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className={cn(
          "fixed left-0 h-[calc(100vh-64px)] bg-white border-r border-slate-200 transition-all duration-300 z-40 overflow-hidden",
          isSidebarOpen ? "w-64" : "w-0 md:w-20"
        )}>
          <nav className="p-4 space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
                    isActive 
                      ? "bg-indigo-50 text-indigo-700 font-medium" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon size={20} className={cn(isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600")} />
                  <span className={cn("whitespace-nowrap transition-opacity", !isSidebarOpen && "md:opacity-0")}>{item.name}</span>
                </Link>
              );
            })}
          </nav>
          
          <div className="absolute bottom-0 w-full p-4 border-t border-slate-100">
            <div className={cn("flex items-center gap-3 px-3 py-2 text-xs text-slate-400 uppercase tracking-widest font-bold", !isSidebarOpen && "md:hidden")}>
              System Status
            </div>
            <div className="flex items-center gap-2 px-3 py-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className={cn("text-xs font-medium text-slate-600", !isSidebarOpen && "md:hidden")}>Live Data Feed</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={cn(
          "flex-1 transition-all duration-300 min-h-[calc(100vh-64px)]",
          isSidebarOpen ? "ml-64" : "ml-0 md:ml-20"
        )}>
          <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
