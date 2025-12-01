
import React, { useState } from 'react';
import { Users, DollarSign, Activity, Search, Filter, MoreHorizontal, ExternalLink, Shield, Plus, X, UserPlus, Trash2, CheckCircle, Building } from 'lucide-react';
import { CLIENTS, AGENTS } from '../services/mockData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Client, TeamMember } from '../types';

export const SuperAdminDashboard = () => {
  const { selectClient } = useAuth();
  const navigate = useNavigate();

  // Local state for clients to demonstrate CRUD
  const [clients, setClients] = useState<Client[]>(CLIENTS);
  
  // Create Org State
  const [isCreateOrgOpen, setIsCreateOrgOpen] = useState(false);
  const [newOrg, setNewOrg] = useState({
      name: '',
      industry: 'Technology',
      plan: 'Starter',
      adminName: '',
      adminEmail: ''
  });

  // Manage Users State
  const [selectedClientForTeam, setSelectedClientForTeam] = useState<Client | null>(null);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'editor' });

  const handleManageClient = (clientId: string) => {
    selectClient(clientId);
    navigate('/'); // Go to client dashboard
  };

  // Create Organization Logic
  const handleCreateOrg = (e: React.FormEvent) => {
      e.preventDefault();
      const newId = `c${Date.now()}`;
      const newClient: Client = {
          id: newId,
          name: newOrg.name,
          email: newOrg.adminEmail,
          plan: newOrg.plan as 'Starter' | 'Pro' | 'Enterprise',
          status: 'active',
          joinedAt: new Date().toLocaleDateString(),
          agentCount: 0,
          maxAgents: newOrg.plan === 'Enterprise' ? 50 : newOrg.plan === 'Pro' ? 10 : 3,
          onboardingComplete: true,
          industry: newOrg.industry,
          teamMembers: [
              {
                  id: `u${Date.now()}`,
                  name: newOrg.adminName,
                  email: newOrg.adminEmail,
                  role: 'admin',
                  status: 'active',
                  lastActive: 'Just now'
              }
          ]
      };

      setClients([newClient, ...clients]);
      setIsCreateOrgOpen(false);
      setNewOrg({ name: '', industry: 'Technology', plan: 'Starter', adminName: '', adminEmail: '' });
  };

  // Add User Logic
  const handleAddUser = (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedClientForTeam) return;

      const newMember: TeamMember = {
          id: `u${Date.now()}`,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role as 'admin' | 'editor' | 'viewer',
          status: 'invited',
          lastActive: undefined
      };

      const updatedClient = {
          ...selectedClientForTeam,
          teamMembers: [...(selectedClientForTeam.teamMembers || []), newMember]
      };

      // Update local state
      setClients(clients.map(c => c.id === selectedClientForTeam.id ? updatedClient : c));
      setSelectedClientForTeam(updatedClient); // Update modal view
      setNewUser({ name: '', email: '', role: 'editor' });
  };

  const handleRemoveUser = (userId: string) => {
      if (!selectedClientForTeam) return;
      
      if(window.confirm('Are you sure you want to remove this user?')) {
          const updatedClient = {
              ...selectedClientForTeam,
              teamMembers: selectedClientForTeam.teamMembers?.filter(m => m.id !== userId)
          };
          setClients(clients.map(c => c.id === selectedClientForTeam.id ? updatedClient : c));
          setSelectedClientForTeam(updatedClient);
      }
  };

  return (
    <div className="space-y-6">
      {/* --- Modals --- */}

      {/* Create Organization Modal */}
      {isCreateOrgOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95">
                  <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold text-slate-900">Register New Organization</h2>
                      <button onClick={() => setIsCreateOrgOpen(false)} className="text-slate-400 hover:text-slate-600">
                          <X size={24} />
                      </button>
                  </div>
                  
                  <form onSubmit={handleCreateOrg} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Organization Name</label>
                          <input 
                              required
                              type="text" 
                              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600"
                              placeholder="e.g. Globex Corp"
                              value={newOrg.name}
                              onChange={e => setNewOrg({...newOrg, name: e.target.value})}
                          />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                              <select 
                                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600"
                                  value={newOrg.industry}
                                  onChange={e => setNewOrg({...newOrg, industry: e.target.value})}
                              >
                                  <option>Technology</option>
                                  <option>Retail</option>
                                  <option>Healthcare</option>
                                  <option>Finance</option>
                                  <option>Other</option>
                              </select>
                          </div>
                          <div>
                              <label className="block text-sm font-medium text-slate-700 mb-1">Plan</label>
                              <select 
                                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-green-600"
                                  value={newOrg.plan}
                                  onChange={e => setNewOrg({...newOrg, plan: e.target.value})}
                              >
                                  <option value="Starter">Starter</option>
                                  <option value="Pro">Pro</option>
                                  <option value="Enterprise">Enterprise</option>
                              </select>
                          </div>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4 mt-2">
                          <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                              <Shield size={14} className="text-green-600" /> Primary Admin
                          </h4>
                          <div>
                              <label className="block text-xs font-medium text-slate-500 uppercase mb-1">Admin Name</label>
                              <input 
                                  required
                                  type="text" 
                                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                                  placeholder="Jane Doe"
                                  value={newOrg.adminName}
                                  onChange={e => setNewOrg({...newOrg, adminName: e.target.value})}
                              />
                          </div>
                          <div>
                              <label className="block text-xs font-medium text-slate-500 uppercase mb-1">Admin Email</label>
                              <input 
                                  required
                                  type="email" 
                                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                                  placeholder="jane@globex.com"
                                  value={newOrg.adminEmail}
                                  onChange={e => setNewOrg({...newOrg, adminEmail: e.target.value})}
                              />
                          </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-4">
                          <button type="button" onClick={() => setIsCreateOrgOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 font-medium shadow-sm">Create Organization</button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* Manage Users Modal */}
      {selectedClientForTeam && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95">
                  <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
                      <div>
                          <h2 className="text-xl font-bold text-slate-900">Manage Team</h2>
                          <p className="text-sm text-slate-500">Users for {selectedClientForTeam.name}</p>
                      </div>
                      <button onClick={() => setSelectedClientForTeam(null)} className="text-slate-400 hover:text-slate-600">
                          <X size={24} />
                      </button>
                  </div>
                  
                  <div className="p-6 flex-1 overflow-y-auto">
                      {/* Add User Form */}
                      <form onSubmit={handleAddUser} className="bg-blue-50 border border-blue-100 p-4 rounded-lg mb-6 flex items-end gap-3">
                          <div className="flex-1">
                              <label className="block text-xs font-medium text-blue-800 mb-1">Name</label>
                              <input 
                                  required
                                  type="text" 
                                  className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm"
                                  placeholder="New User Name"
                                  value={newUser.name}
                                  onChange={e => setNewUser({...newUser, name: e.target.value})}
                              />
                          </div>
                          <div className="flex-1">
                              <label className="block text-xs font-medium text-blue-800 mb-1">Email</label>
                              <input 
                                  required
                                  type="email" 
                                  className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm"
                                  placeholder="email@company.com"
                                  value={newUser.email}
                                  onChange={e => setNewUser({...newUser, email: e.target.value})}
                              />
                          </div>
                          <div className="w-28">
                              <label className="block text-xs font-medium text-blue-800 mb-1">Role</label>
                              <select 
                                  className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm"
                                  value={newUser.role}
                                  onChange={e => setNewUser({...newUser, role: e.target.value})}
                              >
                                  <option value="admin">Admin</option>
                                  <option value="editor">Editor</option>
                                  <option value="viewer">Viewer</option>
                              </select>
                          </div>
                          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center gap-1">
                              <Plus size={16} /> Add
                          </button>
                      </form>

                      {/* User List */}
                      <div className="space-y-3">
                          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Current Users</h3>
                          {selectedClientForTeam.teamMembers?.map(member => (
                              <div key={member.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:bg-slate-50">
                                  <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 text-xs font-bold">
                                          {member.name.charAt(0)}
                                      </div>
                                      <div>
                                          <p className="text-sm font-medium text-slate-900">{member.name}</p>
                                          <p className="text-xs text-slate-500">{member.email}</p>
                                      </div>
                                  </div>
                                  <div className="flex items-center gap-4">
                                      <span className={`px-2 py-1 rounded text-xs font-medium uppercase border ${member.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                                          {member.role}
                                      </span>
                                      <span className={`text-xs ${member.status === 'active' ? 'text-green-600' : 'text-yellow-600'}`}>
                                          {member.status}
                                      </span>
                                      <button 
                                          onClick={() => handleRemoveUser(member.id)}
                                          className="text-slate-400 hover:text-red-600 p-1"
                                      >
                                          <Trash2 size={16} />
                                      </button>
                                  </div>
                              </div>
                          ))}
                          {(!selectedClientForTeam.teamMembers || selectedClientForTeam.teamMembers.length === 0) && (
                              <p className="text-center text-slate-500 text-sm py-4">No users yet.</p>
                          )}
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* --- Dashboard Content --- */}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Platform Administration</h1>
            <p className="text-slate-500 mt-1">Overview of all registered clients and platform metrics.</p>
        </div>
        <div className="flex gap-3">
            <button 
                onClick={() => setIsCreateOrgOpen(true)}
                className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow-sm transition-colors"
            >
                <Plus size={18} /> Add Organization
            </button>
            <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg flex items-center gap-2 font-medium border border-blue-100">
                <Shield size={18} /> Super Admin Mode
            </div>
        </div>
      </div>

      {/* Platform Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">Total Clients</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">{clients.length}</h3>
                </div>
                <div className="p-3 bg-slate-100 rounded-lg text-slate-600">
                    <Users size={24} />
                </div>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">Platform MRR</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">$24,500</h3>
                </div>
                <div className="p-3 bg-green-100 rounded-lg text-green-600">
                    <DollarSign size={24} />
                </div>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">Total Active Agents</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">{AGENTS.length}</h3>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                    <Activity size={24} />
                </div>
            </div>
        </div>
      </div>

      {/* Clients Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900">Registered Clients</h2>
            <div className="flex gap-2">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input type="text" placeholder="Search clients..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 text-sm font-medium flex items-center gap-2">
                    <Filter size={16} /> Filter
                </button>
            </div>
        </div>

        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                        <th className="px-6 py-3 font-semibold">Client Name</th>
                        <th className="px-6 py-3 font-semibold">Plan</th>
                        <th className="px-6 py-3 font-semibold">Status</th>
                        <th className="px-6 py-3 font-semibold">Team</th>
                        <th className="px-6 py-3 font-semibold">Agents</th>
                        <th className="px-6 py-3 font-semibold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {clients.map(client => (
                        <tr key={client.id} className="hover:bg-slate-50/50 group">
                            <td className="px-6 py-4">
                                <div>
                                    <div className="font-medium text-slate-900 flex items-center gap-2">
                                        <Building size={16} className="text-slate-400" />
                                        {client.name}
                                    </div>
                                    <div className="text-xs text-slate-500 ml-6">{client.email}</div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full 
                                    ${client.plan === 'Enterprise' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                    {client.plan}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                    ${client.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${client.status === 'active' ? 'bg-green-500' : 'bg-slate-400'}`}></span>
                                    {client.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600">
                                <div className="flex items-center gap-2">
                                    <Users size={14} className="text-slate-400" />
                                    {client.teamMembers?.length || 0} Users
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600">{client.agentCount} / {client.maxAgents}</td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-3">
                                    <button 
                                        onClick={() => setSelectedClientForTeam(client)}
                                        className="text-slate-500 hover:text-slate-700 text-xs font-medium flex items-center gap-1 bg-slate-100 px-2 py-1 rounded hover:bg-slate-200 transition-colors"
                                    >
                                        <UserPlus size={12} /> Users
                                    </button>
                                    <button 
                                        onClick={() => handleManageClient(client.id)}
                                        className="text-blue-600 hover:text-blue-700 text-sm font-medium inline-flex items-center gap-1"
                                    >
                                        Manage Portal <ExternalLink size={14} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
