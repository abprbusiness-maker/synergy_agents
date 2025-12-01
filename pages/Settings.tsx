import React, { useState, useRef } from 'react';
import { User, Building, CreditCard, Shield, Save, Terminal, Server, Key, FileText, Activity, AlertTriangle, CheckCircle, RefreshCw, Users, Mail, Plus, X, Upload, MoreHorizontal, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CLIENTS } from '../services/mockData';

export const Settings = () => {
  const { currentClient, userRole, viewingAsClient } = useAuth();
  
  // Determine if showing Admin Settings or Client Settings
  const isAdminSettings = userRole === 'super_admin' && !viewingAsClient;
  
  const [activeTab, setActiveTab] = useState(isAdminSettings ? 'users' : 'profile');

  // Interactive States
  const [showToast, setShowToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({show: false, message: '', type: 'success'});
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [is2FAModalOpen, setIs2FAModalOpen] = useState(false);
  const [isCreateAdminModalOpen, setIsCreateAdminModalOpen] = useState(false);
  
  // Form States (Mock)
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('viewer');
  const [newAdminUser, setNewAdminUser] = useState({ name: '', email: '', role: 'admin' });
  const avatarInputRef = useRef<HTMLInputElement>(null);

  // Helper for toast
  const triggerToast = (message: string, type: 'success' | 'error' = 'success') => {
    setShowToast({show: true, message, type});
    setTimeout(() => setShowToast(prev => ({...prev, show: false})), 3000);
  }

  const handleSave = () => {
      // Simulate saving delay
      triggerToast('Settings saved successfully.');
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
          triggerToast('Profile picture updated successfully.');
      }
  };

  const handleInviteMember = (e: React.FormEvent) => {
      e.preventDefault();
      setIsInviteModalOpen(false);
      triggerToast(`Invitation sent to ${inviteEmail}.`);
      setInviteEmail('');
  };

  const handleCreateAdminUser = (e: React.FormEvent) => {
      e.preventDefault();
      setIsCreateAdminModalOpen(false);
      triggerToast(`Created new platform user: ${newAdminUser.name}`);
      setNewAdminUser({ name: '', email: '', role: 'admin' });
  };

  const handleUpgradePlan = () => {
      setIsPlanModalOpen(false);
      triggerToast('Plan upgrade request submitted.');
  };

  const handleUpdatePayment = (e: React.FormEvent) => {
      e.preventDefault();
      setIsPaymentModalOpen(false);
      triggerToast('Payment method updated.');
  };

  const handleChangePassword = (e: React.FormEvent) => {
      e.preventDefault();
      setIsPasswordModalOpen(false);
      triggerToast('Password changed successfully.');
  };

  const handleEnable2FA = () => {
      setIs2FAModalOpen(false);
      triggerToast('Two-Factor Authentication enabled.');
  };

  const handleDownloadInvoice = () => {
      triggerToast('Downloading invoice...');
      // Simulate download
  };

  const handleTestConnections = () => {
      triggerToast('All API connections verified successfully.', 'success');
  };

  // Client Tabs
  const clientTabs = [
    { id: 'profile', label: 'User Profile', icon: User },
    { id: 'organization', label: 'Organization', icon: Building },
    { id: 'team', label: 'Team Members', icon: Users },
    { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  // Admin Tabs
  const adminTabs = [
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'plans', label: 'Plans & Limits', icon: CreditCard },
    { id: 'logs', label: 'System Logs', icon: Terminal },
    { id: 'platform_general', label: 'General', icon: Server },
    { id: 'ai_config', label: 'AI Configuration', icon: Key },
  ];

  const tabs = isAdminSettings ? adminTabs : clientTabs;

  // Mock Platform Users
  const [platformUsers, setPlatformUsers] = useState([
    { id: 1, name: 'Alice Super', email: 'alice@synergy.com', role: 'Super Admin', status: 'Active', lastActive: 'Now' },
    { id: 2, name: 'Bob Admin', email: 'bob@synergy.com', role: 'Admin', status: 'Active', lastActive: '2h ago' },
    { id: 3, name: 'Charlie View', email: 'charlie@synergy.com', role: 'Observer', status: 'Active', lastActive: '1d ago' },
    { id: 4, name: 'David Builder', email: 'david@synergy.com', role: 'Agent Creator', status: 'Active', lastActive: '5m ago' },
  ]);

  // Mock Logs Data
  const systemLogs = [
    { id: 1, timestamp: '2024-03-20 10:42:15', level: 'info', source: 'AuthService', message: 'User login successful: admin@synergy.com' },
    { id: 2, timestamp: '2024-03-20 10:45:22', level: 'warning', source: 'OpenAI_Connector', message: 'High latency detected on gpt-4-turbo (1500ms)' },
    { id: 3, timestamp: '2024-03-20 11:05:01', level: 'info', source: 'BillingJob', message: 'Daily invoice generation completed. 45 invoices processed.' },
    { id: 4, timestamp: '2024-03-20 11:12:45', level: 'error', source: 'VoiceService', message: 'Connection timeout: ElevenLabs API endpoint unreachable.' },
    { id: 5, timestamp: '2024-03-20 11:15:00', level: 'info', source: 'System', message: 'Scheduled backup completed successfully.' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 relative">
       {/* Toast Notification */}
       {showToast.show && (
          <div className={`fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 z-50 ${showToast.type === 'success' ? 'bg-slate-900 text-white' : 'bg-red-500 text-white'}`}>
              {showToast.type === 'success' ? <CheckCircle size={20} className="text-green-400" /> : <AlertTriangle size={20} />}
              <div>
                  <h4 className="font-semibold text-sm">{showToast.type === 'success' ? 'Success' : 'Error'}</h4>
                  <p className="text-xs opacity-90">{showToast.message}</p>
              </div>
              <button onClick={() => setShowToast(prev => ({...prev, show: false}))} className="ml-2 hover:opacity-75"><X size={14} /></button>
          </div>
      )}

      {/* --- MODALS --- */}
      
      {/* Invite Member Modal */}
      {isInviteModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Invite Team Member</h3>
                  <form onSubmit={handleInviteMember} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                          <input 
                            type="email" required 
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" 
                            placeholder="colleague@company.com"
                            value={inviteEmail}
                            onChange={e => setInviteEmail(e.target.value)}
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                          <select 
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600"
                            value={inviteRole}
                            onChange={e => setInviteRole(e.target.value)}
                          >
                              <option value="viewer">Viewer</option>
                              <option value="editor">Editor</option>
                              <option value="admin">Admin</option>
                          </select>
                      </div>
                      <div className="flex justify-end gap-3 pt-2">
                          <button type="button" onClick={() => setIsInviteModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium">Send Invite</button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* Create Platform Admin Modal */}
      {isCreateAdminModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Create Platform User</h3>
                  <form onSubmit={handleCreateAdminUser} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                          <input 
                            type="text" required 
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" 
                            value={newAdminUser.name}
                            onChange={e => setNewAdminUser({...newAdminUser, name: e.target.value})}
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                          <input 
                            type="email" required 
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" 
                            value={newAdminUser.email}
                            onChange={e => setNewAdminUser({...newAdminUser, email: e.target.value})}
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                          <select 
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600"
                            value={newAdminUser.role}
                            onChange={e => setNewAdminUser({...newAdminUser, role: e.target.value})}
                          >
                              <option value="Super Admin">Super Admin (Full Access)</option>
                              <option value="Admin">Admin (Manage Clients)</option>
                              <option value="Observer">Observer (View Everything)</option>
                              <option value="Agent Creator">Agent Creator (Build Only)</option>
                          </select>
                      </div>
                      <div className="flex justify-end gap-3 pt-2">
                          <button type="button" onClick={() => setIsCreateAdminModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium">Create User</button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* Upgrade Plan Modal */}
      {isPlanModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8 animate-in fade-in zoom-in-95">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Upgrade Your Plan</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                       <div className="border-2 border-slate-200 p-4 rounded-xl hover:border-green-600 cursor-pointer transition-colors">
                           <h4 className="font-bold text-lg">Pro</h4>
                           <p className="text-2xl font-bold my-2">$199<span className="text-sm font-normal text-slate-500">/mo</span></p>
                           <ul className="text-sm space-y-2 text-slate-600">
                               <li>• 10 Agents</li>
                               <li>• 5,000 Conversations</li>
                               <li>• Email Support</li>
                           </ul>
                       </div>
                       <div className="border-2 border-green-600 bg-green-50 p-4 rounded-xl cursor-pointer relative">
                           <div className="absolute top-0 right-0 bg-green-600 text-white text-xs px-2 py-1 rounded-bl-lg font-bold">SELECTED</div>
                           <h4 className="font-bold text-lg text-green-900">Enterprise</h4>
                           <p className="text-2xl font-bold my-2 text-green-900">$999<span className="text-sm font-normal text-slate-500">/mo</span></p>
                           <ul className="text-sm space-y-2 text-green-800">
                               <li>• Unlimited Agents</li>
                               <li>• 50,000 Conversations</li>
                               <li>• 24/7 Priority Support</li>
                               <li>• API Access</li>
                           </ul>
                       </div>
                  </div>
                  <div className="flex justify-end gap-3">
                      <button onClick={() => setIsPlanModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                      <button onClick={handleUpgradePlan} className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium">Confirm Upgrade</button>
                  </div>
              </div>
          </div>
      )}

      {/* Edit Payment Modal */}
      {isPaymentModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Update Payment Method</h3>
                  <form onSubmit={handleUpdatePayment} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                          <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Expiry</label>
                            <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" placeholder="MM/YY" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">CVC</label>
                            <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" placeholder="123" />
                          </div>
                      </div>
                      <div className="flex justify-end gap-3 pt-2">
                          <button type="button" onClick={() => setIsPaymentModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium">Save Card</button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* Password Modal */}
      {isPasswordModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Change Password</h3>
                  <form onSubmit={handleChangePassword} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
                          <input type="password" required className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
                          <input type="password" required className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" />
                      </div>
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Confirm New Password</label>
                          <input type="password" required className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600" />
                      </div>
                      <div className="flex justify-end gap-3 pt-2">
                          <button type="button" onClick={() => setIsPasswordModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium">Update Password</button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* 2FA Modal */}
      {is2FAModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in-95">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Enable Two-Factor Authentication</h3>
                  <div className="flex flex-col items-center justify-center space-y-4 mb-6">
                      <div className="w-32 h-32 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200">
                          <span className="text-xs">QR Code</span>
                      </div>
                      <p className="text-center text-sm text-slate-600">Scan this QR code with your authenticator app to enable 2FA.</p>
                      <input type="text" placeholder="Enter 6-digit code" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-center tracking-widest focus:ring-green-600" />
                  </div>
                  <div className="flex justify-end gap-3">
                      <button onClick={() => setIs2FAModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                      <button onClick={handleEnable2FA} className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium">Enable 2FA</button>
                  </div>
              </div>
          </div>
      )}


      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">
                {isAdminSettings ? 'Platform Settings' : 'Account Settings'}
            </h1>
            <p className="text-slate-500">
                {isAdminSettings ? 'Configure global platform parameters and integrations.' : 'Manage your account preferences and organization details.'}
            </p>
        </div>
        {isAdminSettings && (
             <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                System Status: Operational
             </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden sticky top-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-l-2 text-left
                    ${activeTab === tab.id 
                      ? 'bg-green-50 text-green-700 border-green-700' 
                      : 'text-slate-600 hover:bg-slate-50 border-transparent hover:border-slate-300'}`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 min-h-[500px]">
            
            {/* --- CLIENT VIEWS --- */}
            {!isAdminSettings && (
                <>
                    {activeTab === 'profile' && (
                        <div className="space-y-6 animate-in fade-in">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">User Profile</h2>
                            
                            <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
                                <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 overflow-hidden">
                                    <User size={32} />
                                </div>
                                <div>
                                    <input 
                                        type="file" 
                                        ref={avatarInputRef} 
                                        className="hidden" 
                                        accept="image/*"
                                        onChange={handleAvatarChange}
                                    />
                                    <button 
                                        onClick={() => avatarInputRef.current?.click()}
                                        className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                                    >
                                        <Upload size={16} /> Change Avatar
                                    </button>
                                    <p className="text-xs text-slate-500 mt-2">JPG, GIF or PNG. Max size of 800K</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                                    <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" defaultValue="Admin" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                                    <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" defaultValue="User" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                                    <input type="email" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" defaultValue={currentClient?.email || 'user@example.com'} />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'organization' && (
                        <div className="space-y-6 animate-in fade-in">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Organization Details</h2>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                                    <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" defaultValue={currentClient?.name || 'My Company'} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                                    <select 
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                                        defaultValue={currentClient?.industry || 'Technology'}
                                    >
                                        <option>Technology</option>
                                        <option>Retail</option>
                                        <option>Healthcare</option>
                                        <option>Finance</option>
                                        <option>Education</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                                    <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" placeholder="123 Main St" />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'team' && (
                        <div className="space-y-6 animate-in fade-in">
                             <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">Team Members</h2>
                                    <p className="text-sm text-slate-500">Manage access to your organization's portal.</p>
                                </div>
                                <button 
                                    onClick={() => setIsInviteModalOpen(true)}
                                    className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 text-sm font-medium flex items-center gap-2"
                                >
                                    <Plus size={16} /> Invite Member
                                </button>
                            </div>

                            <div className="border border-slate-200 rounded-lg overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                                        <tr>
                                            <th className="px-6 py-3 font-semibold">User</th>
                                            <th className="px-6 py-3 font-semibold">Role</th>
                                            <th className="px-6 py-3 font-semibold">Status</th>
                                            <th className="px-6 py-3 font-semibold">Last Active</th>
                                            <th className="px-6 py-3 font-semibold text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {currentClient?.teamMembers?.map(member => (
                                            <tr key={member.id} className="hover:bg-slate-50/50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
                                                            {member.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-slate-900">{member.name}</div>
                                                            <div className="text-xs text-slate-500">{member.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <select 
                                                        defaultValue={member.role}
                                                        className="text-sm border-none bg-transparent focus:ring-0 cursor-pointer hover:bg-slate-100 rounded px-2 py-1 -ml-2"
                                                    >
                                                        <option value="admin">Admin</option>
                                                        <option value="editor">Editor</option>
                                                        <option value="viewer">Viewer</option>
                                                    </select>
                                                </td>
                                                <td className="px-6 py-4">
                                                     <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize
                                                        ${member.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                        {member.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-slate-500">
                                                    {member.lastActive || 'Never'}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button className="text-sm text-red-600 hover:text-red-700 font-medium">Remove</button>
                                                </td>
                                            </tr>
                                        ))}
                                        {!currentClient?.teamMembers?.length && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                                    No team members found. Invite someone to collaborate!
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'billing' && (
                        <div className="space-y-6 animate-in fade-in">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Subscription & Billing</h2>
                            
                            <div className="bg-green-50 border border-green-100 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    <p className="text-sm text-green-800 font-medium">Current Plan</p>
                                    <h3 className="text-xl font-bold text-green-900">{currentClient?.plan || 'Pro'} Plan</h3>
                                    <p className="text-xs text-green-600 mt-1">Renews on April 1, 2024</p>
                                </div>
                                <button 
                                    onClick={() => setIsPlanModalOpen(true)}
                                    className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 text-sm font-medium"
                                >
                                    Upgrade Plan
                                </button>
                            </div>

                            <h3 className="text-sm font-semibold text-slate-900 mt-6">Payment Method</h3>
                            <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg">
                                <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center">
                                    <CreditCard size={20} className="text-slate-500" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-slate-900">Visa ending in 4242</p>
                                    <p className="text-xs text-slate-500">Expires 12/25</p>
                                </div>
                                <button 
                                    onClick={() => setIsPaymentModalOpen(true)}
                                    className="text-sm text-green-700 font-medium hover:underline"
                                >
                                    Edit
                                </button>
                            </div>
                            
                            <h3 className="text-sm font-semibold text-slate-900 mt-6">Billing History</h3>
                            <div className="border border-slate-200 rounded-lg overflow-hidden">
                                <div className="p-3 border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500 flex justify-between">
                                    <span>Date</span>
                                    <span>Amount</span>
                                    <span>Invoice</span>
                                </div>
                                <div className="p-3 text-sm flex justify-between border-b border-slate-100">
                                    <span>Mar 01, 2024</span>
                                    <span>$299.00</span>
                                    <button onClick={handleDownloadInvoice} className="text-green-700 hover:underline">PDF</button>
                                </div>
                                <div className="p-3 text-sm flex justify-between">
                                    <span>Feb 01, 2024</span>
                                    <span>$299.00</span>
                                    <button onClick={handleDownloadInvoice} className="text-green-700 hover:underline">PDF</button>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'security' && (
                        <div className="space-y-6 animate-in fade-in">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Security Settings</h2>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-900">Two-Factor Authentication</h4>
                                        <p className="text-xs text-slate-500">Add an extra layer of security to your account.</p>
                                    </div>
                                    <button 
                                        onClick={() => setIs2FAModalOpen(true)}
                                        className="px-3 py-1.5 border border-slate-300 rounded text-sm font-medium hover:bg-slate-50"
                                    >
                                        Enable
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-900">Password</h4>
                                        <p className="text-xs text-slate-500">Last changed 3 months ago.</p>
                                    </div>
                                    <button 
                                        onClick={() => setIsPasswordModalOpen(true)}
                                        className="px-3 py-1.5 border border-slate-300 rounded text-sm font-medium hover:bg-slate-50"
                                    >
                                        Change
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
            
            {/* --- ADMIN VIEWS --- */}
            {isAdminSettings && (
                <>
                    {activeTab === 'users' && (
                        <div className="space-y-6 animate-in fade-in">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">User Management</h2>
                                    <p className="text-sm text-slate-500">Manage internal platform administrators and roles.</p>
                                </div>
                                <button 
                                    onClick={() => setIsCreateAdminModalOpen(true)}
                                    className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 text-sm font-medium flex items-center gap-2"
                                >
                                    <Plus size={16} /> Add User
                                </button>
                            </div>

                            <div className="border border-slate-200 rounded-lg overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                                        <tr>
                                            <th className="px-6 py-3 font-semibold">User</th>
                                            <th className="px-6 py-3 font-semibold">Role</th>
                                            <th className="px-6 py-3 font-semibold">Status</th>
                                            <th className="px-6 py-3 font-semibold">Last Active</th>
                                            <th className="px-6 py-3 font-semibold text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {platformUsers.map(user => (
                                            <tr key={user.id} className="hover:bg-slate-50/50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
                                                            {user.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-slate-900">{user.name}</div>
                                                            <div className="text-xs text-slate-500">{user.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border
                                                        ${user.role === 'Super Admin' ? 'bg-purple-50 text-purple-700 border-purple-200' : 
                                                          user.role === 'Admin' ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                                                          'bg-slate-100 text-slate-700 border-slate-200'}`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                     <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize bg-green-100 text-green-700">
                                                        {user.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-slate-500">
                                                    {user.lastActive}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <button className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-green-700">
                                                            <MoreHorizontal size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'plans' && (
                        <div className="space-y-6 animate-in fade-in">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Plans & Pricing Configuration</h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Starter Plan */}
                                <div className="border rounded-xl p-6 bg-white shadow-sm relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-bold text-lg text-slate-900">Starter Agent</h3>
                                        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">ENTRY</span>
                                    </div>
                                    <div className="text-3xl font-bold text-slate-900 mb-1">$2.99<span className="text-sm text-slate-500 font-normal">/mo</span></div>
                                    <p className="text-sm text-slate-500 mb-6">For the first active agent.</p>
                                    <div className="space-y-2 text-sm text-slate-600 mb-6">
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-green-500" /> 1 Active Agent</div>
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-green-500" /> Basic Support</div>
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-green-500" /> Standard Analytics</div>
                                    </div>
                                    <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 text-slate-600">Edit Details</button>
                                </div>

                                {/* Expansion */}
                                <div className="border rounded-xl p-6 bg-white shadow-sm relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-bold text-lg text-slate-900">Growth Add-on</h3>
                                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">SCALABLE</span>
                                    </div>
                                    <div className="text-3xl font-bold text-slate-900 mb-1">$1.99<span className="text-sm text-slate-500 font-normal">/mo</span></div>
                                    <p className="text-sm text-slate-500 mb-6">Per additional agent (2-9 agents).</p>
                                    <div className="space-y-2 text-sm text-slate-600 mb-6">
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-green-500" /> Unlimited Conversations</div>
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-green-500" /> Shared Knowledge Base</div>
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-green-500" /> Priority Queuing</div>
                                    </div>
                                    <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 text-slate-600">Edit Details</button>
                                </div>

                                {/* Enterprise */}
                                <div className="border rounded-xl p-6 bg-slate-900 text-white shadow-sm relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-purple-500"></div>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-bold text-lg">Enterprise</h3>
                                        <span className="bg-purple-900 text-purple-200 px-2 py-1 rounded text-xs font-bold">10+ AGENTS</span>
                                    </div>
                                    <div className="text-3xl font-bold mb-1">Custom</div>
                                    <p className="text-sm text-slate-400 mb-6">Tailored for large organizations.</p>
                                    <div className="space-y-2 text-sm text-slate-300 mb-6">
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-purple-400" /> Dedicated Infrastructure</div>
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-purple-400" /> SLA Guarantees</div>
                                        <div className="flex gap-2"><CheckCircle size={16} className="text-purple-400" /> Custom Integrations</div>
                                    </div>
                                    <button className="w-full py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-700 text-white">Edit Details</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'logs' && (
                        <div className="space-y-6 animate-in fade-in h-full flex flex-col">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-bold text-slate-900">System Logs</h2>
                                <div className="flex gap-2">
                                    <button className="p-2 hover:bg-slate-100 rounded text-slate-500">
                                        <RefreshCw size={16} />
                                    </button>
                                    <select className="text-sm border-slate-200 rounded-lg px-2 py-1 border">
                                        <option>Last Hour</option>
                                        <option>Last 24 Hours</option>
                                        <option>Last 7 Days</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="bg-slate-900 rounded-xl p-4 font-mono text-sm overflow-y-auto h-96 shadow-inner text-slate-300">
                                <div className="space-y-2">
                                    {systemLogs.map(log => (
                                        <div key={log.id} className="flex gap-3 hover:bg-slate-800/50 p-1 rounded">
                                            <span className="text-slate-500 shrink-0">{log.timestamp}</span>
                                            <span className={`uppercase font-bold shrink-0 w-16 ${
                                                log.level === 'info' ? 'text-green-400' : 
                                                log.level === 'warning' ? 'text-yellow-400' : 
                                                'text-red-500'
                                            }`}>
                                                [{log.level}]
                                            </span>
                                            <span className="text-purple-400 shrink-0 w-32">{log.source}</span>
                                            <span className="text-slate-300">{log.message}</span>
                                        </div>
                                    ))}
                                    <div className="animate-pulse text-green-500 mt-2">_</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'platform_general' && (
                        <div className="space-y-6 animate-in fade-in">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">General Platform Settings</h2>
                            <div className="grid grid-cols-1 gap-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Platform Name</label>
                                        <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" defaultValue="Synergy Agents" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
                                        <input type="email" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" defaultValue="support@synergyagents.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Brand Color (Hex)</label>
                                    <div className="flex gap-2">
                                        <input type="text" className="w-32 px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" defaultValue="#15803d" />
                                        <div className="w-10 h-10 rounded-lg bg-green-700 border border-slate-200"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'ai_config' && (
                        <div className="space-y-6 animate-in fade-in">
                            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">AI Model & Provider Configuration</h2>
                            
                            {/* Default Models */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Default Chat Model</label>
                                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600">
                                        <option>GPT-4 Turbo</option>
                                        <option>GPT-3.5 Turbo</option>
                                        <option>Claude 3.5 Sonnet</option>
                                        <option>Gemini 1.5 Pro</option>
                                    </select>
                                    <p className="text-xs text-slate-500 mt-1">Used for new agents by default.</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Default Voice Model</label>
                                    <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600">
                                        <option>ElevenLabs Turbo v2</option>
                                        <option>OpenAI TTS-1</option>
                                        <option>PlayHT v3</option>
                                    </select>
                                </div>
                            </div>

                            {/* API Keys */}
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
                                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                    <Key size={16} className="text-slate-500" />
                                    Provider API Keys
                                </h3>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">OpenAI API Key</label>
                                    <div className="relative">
                                        <input type="password" placeholder="sk-..." className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 font-mono text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Anthropic API Key</label>
                                    <div className="relative">
                                        <input type="password" placeholder="sk-ant-..." className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 font-mono text-sm" />
                                    </div>
                                </div>
                                 <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">ElevenLabs API Key</label>
                                    <div className="relative">
                                        <input type="password" placeholder="xi-..." className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 font-mono text-sm" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <button 
                                    onClick={handleTestConnections}
                                    className="px-4 py-2 border border-slate-200 bg-white text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
                                >
                                    <Activity size={16} /> Test Connections
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
            
            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                <button 
                    onClick={handleSave}
                    className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium flex items-center gap-2 shadow-sm transition-transform active:scale-95"
                >
                    <Save size={18} /> Save Changes
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};