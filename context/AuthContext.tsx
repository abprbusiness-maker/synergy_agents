
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Client } from '../types';
import { CLIENTS } from '../services/mockData';

const API_BASE = 'https://api.corporatesynergysolutions.com/api:a6XD8FuC';

type UserRole = 'super_admin' | 'client';

interface AuthContextType {
  userRole: UserRole;
  isAuthenticated: boolean;
  currentClient: Client | null; // The client currently being managed/viewed
  viewingAsClient: boolean; // True if super_admin is impersonating a client
  switchRole: (role: UserRole) => void;
  selectClient: (clientId: string | null) => void;
  updateClientProfile: (updates: Partial<Client>) => void;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: any) => Promise<boolean>;
  logout: () => void;
  availableClients: Client[];
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('client');
  const [apiClient, setApiClient] = useState<Client | null>(null); // Client data from API
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null); // For Super Admin impersonation
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Auth Check
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('authToken');
      const cachedUser = localStorage.getItem('userProfile');

      // Optimistically load cached user if available
      if (cachedUser) {
        try {
            const parsedUser = JSON.parse(cachedUser);
            setApiClient(parsedUser);
            setIsAuthenticated(true);
            
            // Restore role
            const role = parsedUser.teamMembers?.[0]?.role === 'super_admin' || parsedUser.email?.includes('admin@synergy.com') 
                ? 'super_admin' 
                : 'client';
            setUserRole(role);
        } catch (e) {
            console.error("Failed to parse cached user profile", e);
            localStorage.removeItem('userProfile');
        }
      }

      if (token) {
        await fetchMe(token);
      }
      setIsLoading(false);
    };
    initAuth();
  }, []);

  // Helper to fetch user profile
  const fetchMe = async (token: string) => {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        method: 'GET',
        headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json' 
        }
      });

      if (res.ok) {
        const result = await res.json();
        // Handle standard response wrapper { success: true, data: { ...user... } } or direct return
        const userData = result.data || result; 
        
        const clientData: Client = {
            id: userData.eid || userData.id?.toString() || 'api_client',
            name: userData.company?.name || userData.company_name || (userData.first_name ? `${userData.first_name} ${userData.last_name}` : 'My Company'),
            email: userData.email,
            plan: userData.company?.plan || 'Pro',
            status: userData.company?.status || 'active',
            joinedAt: new Date(userData.created_at || Date.now()).toLocaleDateString(),
            agentCount: userData.company?.agent_count || 0,
            maxAgents: 5,
            onboardingComplete: userData.onboarding_complete !== false, // Assume true unless explicitly false
            industry: userData.company?.industry || 'Technology',
            useCase: userData.company?.use_case ? [userData.company.use_case] : [],
            teamMembers: [{
                id: userData.eid || userData.id?.toString() || 'u1',
                name: `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || 'User',
                email: userData.email,
                role: userData.role || 'client_admin',
                status: 'active'
            }]
        };

        // Save user detail object to local storage
        localStorage.setItem('userProfile', JSON.stringify(clientData));

        setApiClient(clientData);
        setIsAuthenticated(true);
        
        // Determine Role
        if (userData.role === 'super_admin' || userData.email?.includes('admin@synergy.com')) {
            setUserRole('super_admin');
        } else {
            setUserRole('client');
        }
      } else {
        // If auth/me fails (e.g. 401), clear session
        if (res.status === 401) {
            throw new Error('Unauthorized');
        }
      }
    } catch (error) {
      console.error("Auth check failed", error);
      localStorage.removeItem('authToken');
      localStorage.removeItem('userProfile');
      setIsAuthenticated(false);
      setApiClient(null);
    }
  };

  // Determine the active client object
  const currentClient = selectedClientId 
    ? CLIENTS.find(c => c.id === selectedClientId) || null // Mock clients for Super Admin view
    : apiClient || (userRole === 'client' && isAuthenticated ? CLIENTS[0] : null); // Fallback to mock if API client not set but authed (e.g. mock login)

  const viewingAsClient = userRole === 'super_admin' && !!selectedClientId;

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
        const res = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (res.ok) {
            const responseBody = await res.json();
            // Extract accessToken from response.data.accessToken
            const token = responseBody.data?.accessToken; 
            
            if (token) {
                localStorage.setItem('authToken', token);
                await fetchMe(token);
                return true;
            }
        }
        
        // Fallback for Demo Accounts (if API fails or for testing without backend)
        if (email === 'admin@synergy.com' && password === 'password') {
             setUserRole('super_admin');
             setIsAuthenticated(true);
             return true;
        }
        if (email === 'bruce@wayne.com' && password === 'password') {
             setUserRole('client');
             setIsAuthenticated(true);
             setApiClient(CLIENTS[2]); // Wayne Enterprises
             return true;
        }

        return false;
    } catch (error) {
        console.error("Login error", error);
        return false;
    }
  };

  const signup = async (formData: any): Promise<boolean> => {
      try {
          const res = await fetch(`${API_BASE}/auth/signup`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(formData)
          });

          if (res.ok) {
              const responseBody = await res.json();
              const token = responseBody.data?.accessToken || responseBody.authToken; // Handle potential variations
              if (token) {
                  localStorage.setItem('authToken', token);
                  await fetchMe(token);
                  return true;
              }
          }
          return false;
      } catch (error) {
          console.error("Signup error", error);
          return false;
      }
  };

  const logout = async () => {
    const token = localStorage.getItem('authToken');
    if (token) {
        try {
            // Attempt server-side logout
            await fetch(`${API_BASE}/auth/logout`, {
                method: 'POST',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json' 
                }
            });
        } catch (e) {
            // Ignore network errors on logout
        }
    }
    
    localStorage.removeItem('authToken');
    localStorage.removeItem('userProfile');
    setIsAuthenticated(false);
    setApiClient(null);
    setSelectedClientId(null);
    setUserRole('client');
  };

  const switchRole = (role: UserRole) => {
    if (!isAuthenticated) return;
    setUserRole(role);
    if (role === 'client') {
      // If switching to client view as super admin, default to first available or self
      setSelectedClientId(CLIENTS[0].id);
    } else {
      setSelectedClientId(null);
    }
  };

  const selectClient = (clientId: string | null) => {
    setSelectedClientId(clientId);
  };

  const updateClientProfile = (updates: Partial<Client>) => {
    if (currentClient) {
        const updated = { ...currentClient, ...updates };
        
        // 1. Update Local API State
        if (apiClient && apiClient.id === updated.id) {
            setApiClient(updated);
        }
        
        // 2. Persist to Local Storage so it survives reload
        localStorage.setItem('userProfile', JSON.stringify(updated));
        
        // 3. Update Mock CLIENTS if using fallback (optional, for demo continuity)
        const mockIdx = CLIENTS.findIndex(c => c.id === updated.id);
        if (mockIdx >= 0) {
            CLIENTS[mockIdx] = updated;
        }
    }
  };

  return (
    <AuthContext.Provider value={{ 
      userRole, 
      isAuthenticated,
      currentClient, 
      viewingAsClient, 
      switchRole, 
      selectClient,
      updateClientProfile,
      login,
      signup,
      logout,
      availableClients: CLIENTS,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
