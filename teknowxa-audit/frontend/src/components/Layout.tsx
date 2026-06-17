import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import {
  LayoutDashboard,
  Building2,
  FileText,
  AlertTriangle,
  Activity,
  Stethoscope,
  Users,
  LogOut,
  Menu,
  X,
  Bell,
  Settings,
  Search,
  Shield,
  BarChart3,
  UserCircle,
  Cog
} from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications] = useState(3);

  // ✅ नया menu order - Dashboard ke baad Companies, Settings last mein
  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/companies', icon: Building2, label: 'Companies' },      // ← #2 position
    { path: '/audit-logs', icon: FileText, label: 'Audit Logs' },
    { path: '/findings', icon: AlertTriangle, label: 'Findings' },
    { path: '/api-monitor', icon: Activity, label: 'API Monitor' },
    { path: '/medical-audit', icon: Stethoscope, label: 'Medical Audit' },
    { path: '/users', icon: Users, label: 'Users' },
    { path: '/security', icon: Shield, label: 'Security' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
    { path: '/rules', icon: Settings, label: 'Rules Engine' },
    { path: '/profile', icon: UserCircle, label: 'Profile' },
    { path: '/settings', icon: Cog, label: 'Settings' },             // ← Last position
  ];

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="flex h-screen">

        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900/95 border-r border-slate-700/50 transition-all duration-300 flex flex-col`}>
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-slate-700/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              {sidebarOpen && (
                <div>
                  <h1 className="text-sm font-bold text-white">Teknowxa</h1>
                  <p className="text-[9px] text-slate-400 tracking-wider">AUDIT OS</p>
                </div>
              )}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-white">
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation - नया menu order यहाँ use होगा */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
              >
                <item.icon className="w-4 h-4" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-slate-700/50">
            <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-white">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </span>
              </div>
              {sidebarOpen && (
                <div className="flex-1">
                  <p className="text-sm text-white">{user?.firstName} {user?.lastName}</p>
                  <p className="text-[10px] text-slate-400">{user?.roles?.[0]}</p>
                </div>
              )}
              {sidebarOpen && (
                <button onClick={handleLogout} className="p-1 text-slate-400 hover:text-red-400">
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
            {!sidebarOpen && (
              <button onClick={handleLogout} className="mt-3 p-2 text-slate-400 hover:text-red-400 w-full flex justify-center">
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 px-6 py-3">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-white">Enterprise Audit Platform</h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-9 pr-4 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button className="relative p-1.5 text-slate-400 hover:text-white">
                  <Bell className="w-5 h-5" />
                  {notifications > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-[10px] rounded-full flex items-center justify-center text-white">
                      {notifications}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}