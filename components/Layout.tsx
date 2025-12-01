import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Bot, 
  Database, 
  BarChart3, 
  Settings, 
  Menu, 
  X, 
  Bell, 
  User,
  LogOut,
  Plus,
  Users,
  Shield,
  ArrowLeft,
  LifeBuoy,
  MessageSquare, 
  AlertTriangle
} from 'lucide-react';
import { AGENTS, NOTIFICATIONS } from '../services/mockData';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (v: boolean) => void }) => {
  const location = useLocation();
  const { userRole, currentClient, viewingAsClient, logout } = useAuth();
  const navigate = useNavigate();
  
  const clientNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Bot, label: 'Agents', path: '/agents' },
    { icon: AlertTriangle, label: 'HITL Console', path: '/hitl' },
    { icon: MessageSquare, label: 'Conversations', path: '/conversations' },
    { icon: Database, label: 'Knowledge Base', path: '/knowledge' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: LifeBuoy, label: 'Support', path: '/support' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const adminNavItems = [
    { icon: Users, label: 'Clients', path: '/' },
    { icon: Bot, label: 'Global Agents', path: '/agents' },
    { icon: MessageSquare, label: 'Global Logs', path: '/conversations' },
    { icon: Settings, label: 'Platform Settings', path: '/settings' },
  ];

  // If viewing as client, show client nav items. If pure admin view, show admin items.
  const navItems = (userRole === 'super_admin' && !viewingAsClient) ? adminNavItems : clientNavItems;

  const handleLogout = () => {
      logout();
      navigate('/login');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed top-0 left-0 z-30 h-full w-64 bg-slate-900 text-slate-300 transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-white text-xl">
            <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center">
              <span className="text-lg">S</span>
            </div>
            Synergy Agents
          </div>
          <button 
            className="ml-auto lg:hidden text-slate-400 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-green-700 text-white shadow-lg shadow-green-900/20' 
                    : 'hover:bg-slate-800 hover:text-white'
                  }
                `}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Active Agents Summary (Only visible for client view) */}
        {(userRole === 'client' || viewingAsClient) && (
            <div className="p-4 border-t border-slate-800">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    {currentClient ? `${currentClient.name} Agents` : 'Active Agents'}
                </h3>
                <div className="space-y-3">
                    {AGENTS.filter(a => !currentClient || a.clientId === currentClient.id).slice(0, 3).map(agent => (
                        <div key={agent.id} className="flex items-center gap-2 text-sm">
                            <div className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                            <span className="truncate">{agent.name}</span>
                        </div>
                    ))}
                    <NavLink to="/agents" className="flex items-center gap-2 text-xs text-green-400 hover:text-green-300 mt-2">
                        <Plus size={12} /> Add New Agent
                    </NavLink>
                </div>
            </div>
        )}

        {/* User Profile */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white ${userRole === 'super_admin' ? 'bg-emerald-600' : 'bg-slate-700'}`}>
              {userRole === 'super_admin' ? <Shield size={18} /> : <User size={18} />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {userRole === 'super_admin' ? 'Super Admin' : (currentClient?.name || 'User')}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {userRole === 'super_admin' ? 'Platform Owner' : (currentClient?.plan || 'Free') + ' Plan'}
              </p>
            </div>
            <button onClick={handleLogout} className="text-slate-400 hover:text-white">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const { userRole, switchRole, currentClient, viewingAsClient, selectClient } = useAuth();
  const location = useLocation();

  const handleExitClientView = () => {
    selectClient(null);
  };

  // If we are in the onboarding flow or auth pages, simpler layout
  const isAuthPage = ['/login', '/signup', '/forgot-password'].includes(location.pathname);
  const isOnboarding = location.pathname === '/onboarding';

  if (isAuthPage || isOnboarding) {
    return <div className="h-screen bg-slate-50 overflow-auto">{children}</div>;
  }

  const unreadCount = NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 relative z-20">
          <div className="flex items-center gap-4">
            <button 
                className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-md"
                onClick={() => setSidebarOpen(true)}
            >
                <Menu size={20} />
            </button>

            {viewingAsClient && (
                <button 
                    onClick={handleExitClientView}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium"
                >
                    <ArrowLeft size={16} /> Back to Admin
                </button>
            )}
          </div>

          <div className="flex items-center ml-auto gap-4">
             {/* Role Switcher Demo Control - Only visible for Super Admin */}
             {userRole === 'super_admin' && (
                 <div className="hidden md:flex bg-slate-100 rounded-lg p-1">
                    <button 
                        onClick={() => switchRole('super_admin')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${userRole === 'super_admin' ? 'bg-white shadow text-emerald-700' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Admin
                    </button>
                    <button 
                        onClick={() => switchRole('client')}
                        className="px-3 py-1 text-xs font-medium rounded-md transition-colors text-slate-500 hover:text-slate-700"
                    >
                        Client
                    </button>
                 </div>
             )}

            {/* Notification Bell */}
            <div className="relative">
                <button 
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                    className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative transition-colors"
                >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    )}
                </button>

                {isNotificationsOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsNotificationsOpen(false)}></div>
                        <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in-95">
                            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                <h4 className="text-sm font-semibold text-slate-900">Notifications</h4>
                                <span className="text-xs text-green-600 cursor-pointer hover:underline">Mark all read</span>
                            </div>
                            <div className="max-h-80 overflow-y-auto">
                                {NOTIFICATIONS.length === 0 ? (
                                    <div className="p-4 text-center text-slate-500 text-sm">No new notifications</div>
                                ) : (
                                    NOTIFICATIONS.map(notification => (
                                        <div key={notification.id} className={`p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors ${!notification.read ? 'bg-green-50/30' : ''}`}>
                                            <div className="flex gap-3">
                                                <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${notification.type === 'alert' ? 'bg-red-500' : notification.type === 'success' ? 'bg-green-500' : 'bg-green-500'}`}></div>
                                                <div>
                                                    <h5 className="text-sm font-medium text-slate-900">{notification.title}</h5>
                                                    <p className="text-xs text-slate-500 mt-1">{notification.message}</p>
                                                    <p className="text-[10px] text-slate-400 mt-2">{notification.time}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* User Info (Simplified) */}
            <div className="h-8 w-px bg-slate-200 mx-1"></div>
            
            {viewingAsClient && currentClient ? (
                 <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-100">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs font-semibold">Viewing as {currentClient.name}</span>
                </div>
            ) : (
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-700 hidden sm:block">
                        {userRole === 'super_admin' ? 'Admin Portal' : 'Client Portal'}
                    </span>
                </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};