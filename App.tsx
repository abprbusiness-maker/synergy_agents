import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Agents } from './pages/Agents';
import { AgentBuilder } from './pages/AgentBuilder';
import { AgentRequest } from './pages/AgentRequest';
import { Knowledge } from './pages/Knowledge';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { SuperAdminDashboard } from './pages/SuperAdminDashboard';
import { Onboarding } from './pages/Onboarding';
import { Support } from './pages/Support';
import { Conversations } from './pages/Conversations';
import { HITL } from './pages/HITL';
import { Login, Signup, ForgotPassword } from './pages/Auth';
import { LandingPage } from './pages/LandingPage';
import { AuthProvider, useAuth } from './context/AuthContext';

const AppRoutes = () => {
  const { userRole, viewingAsClient, currentClient, isAuthenticated } = useAuth();
  const location = useLocation();

  // Public Routes (Auth & Landing)
  if (!isAuthenticated) {
     const publicPaths = ['/login', '/signup', '/forgot-password', '/'];
     if (!publicPaths.includes(location.pathname)) {
        return <Navigate to="/" replace />;
     }
     return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
     );
  }

  // If authenticated but onboarding not complete
  if (userRole === 'client' && currentClient && !currentClient.onboardingComplete) {
     return (
        <Routes>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="*" element={<Navigate to="/onboarding" replace />} />
        </Routes>
     );
  }

  // If Super Admin is NOT viewing as a client, show Admin routes
  if (userRole === 'super_admin' && !viewingAsClient) {
    return (
        <Routes>
            <Route path="/" element={<SuperAdminDashboard />} />
            <Route path="/agents" element={<Agents />} /> {/* Global Agents View */}
            <Route path="/agents/new" element={<AgentBuilder />} /> {/* Admin creates directly */}
            <Route path="/agents/:id" element={<AgentBuilder />} />
            <Route path="/conversations" element={<Conversations />} /> {/* Global Logs */}
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
  }

  // Otherwise show Client routes (Client Portal)
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/agents" element={<Agents />} />
      <Route path="/conversations" element={<Conversations />} />
      {/* Clients request agents instead of building them directly */}
      <Route path="/agents/new" element={<AgentRequest />} />
      {/* Clients can still view/manage existing agents via builder (likely with reduced permissions, handled in component) */}
      <Route path="/agents/:id" element={<AgentBuilder />} />
      <Route path="/knowledge" element={<Knowledge />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/support" element={<Support />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/hitl" element={<HITL />} />
      <Route path="/onboarding" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <HashRouter>
        {/* Only wrap authenticated routes in the Sidebar Layout, or handle conditional layout inside Layout component */}
        <ConditionalLayout>
          <AppRoutes />
        </ConditionalLayout>
      </HashRouter>
    </AuthProvider>
  );
};

// Helper component to decide whether to wrap in the Dashboard Layout
const ConditionalLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();
    
    // Paths that should NOT have the sidebar layout
    // Note: '/' is removed from here because for authenticated users, '/' is the dashboard which NEEDS the layout.
    // For unauthenticated users, the !isAuthenticated check handles excluding the layout.
    const noLayoutPaths = ['/login', '/signup', '/forgot-password', '/onboarding'];
    
    if (!isAuthenticated || noLayoutPaths.includes(location.pathname)) {
        return <div className="bg-slate-50 min-h-screen">{children}</div>;
    }

    return <Layout>{children}</Layout>;
}

export default App;