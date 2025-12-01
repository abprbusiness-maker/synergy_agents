import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Activity, 
  MessageSquare, 
  Clock, 
  Lock, 
  Sparkles,
  Edit,
  Trash2,
  PauseCircle,
  PlayCircle,
  X
} from 'lucide-react';
import { AGENTS } from '../services/mockData';
import { useAuth } from '../context/AuthContext';

export const Agents = () => {
  const { currentClient, userRole, viewingAsClient } = useAuth();
  const navigate = useNavigate();

  // State for interactive elements
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Filter agents for the current client view logic
  const baseAgents = (userRole === 'client' || viewingAsClient)
    ? AGENTS.filter(a => a.clientId === currentClient?.id)
    : AGENTS;

  // Apply Search and Filters
  const displayAgents = baseAgents.filter(agent => {
      const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            agent.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'all' || agent.type === filterType;
      const matchesStatus = filterStatus === 'all' || agent.status === filterStatus;
      
      return matchesSearch && matchesType && matchesStatus;
  });

  // Plan limits logic
  const isClientView = userRole === 'client' || viewingAsClient;
  const currentCount = baseAgents.length;
  const maxAgents = currentClient?.maxAgents || 0;
  const isLimitReached = isClientView && currentCount >= maxAgents;

  const toggleMenu = (id: string, e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setActiveMenuId(activeMenuId === id ? null : id);
  };

  const handleEdit = (id: string) => {
      navigate(`/agents/${id}`);
      setActiveMenuId(null);
  };

  const handleToggleStatus = (id: string, currentStatus: string) => {
      // In a real app, this would call an API
      console.log(`Toggling status for agent ${id} from ${currentStatus}`);
      setActiveMenuId(null);
  };

  const handleDelete = (id: string) => {
      if(window.confirm("Are you sure you want to delete this agent? This action cannot be undone.")) {
          console.log(`Deleting agent ${id}`);
          // API call here
      }
      setActiveMenuId(null);
  };

  return (
    <div className="space-y-6 min-h-[500px]" onClick={() => setActiveMenuId(null)}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isClientView ? 'My Agents' : 'Global Agents'}
          </h1>
          <p className="text-slate-500 mt-1">Manage and monitor your digital workforce</p>
        </div>
        
        {/* Only show "Create" button if not limit reached, or if Admin */}
        {(!isClientView || !isLimitReached) && (
            <NavLink 
                to="/agents/new" 
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
                <Plus size={18} />
                {isClientView ? 'Request New Agent' : 'Create New Agent'}
            </NavLink>
        )}
      </div>

      {/* Usage Bar for Clients */}
      {isClientView && (
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row items-center gap-4">
               <div className="flex-1 w-full">
                    <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-slate-700">Plan Usage</span>
                        <span className={isLimitReached ? 'text-red-600 font-bold' : 'text-slate-500'}>
                            {currentCount} / {maxAgents} Agents
                        </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                            className={`h-full rounded-full ${isLimitReached ? 'bg-red-500' : 'bg-green-500'}`} 
                            style={{ width: `${Math.min((currentCount / maxAgents) * 100, 100)}%` }}
                        />
                    </div>
               </div>
               {isLimitReached && (
                   <NavLink to="/settings" className="text-sm font-semibold text-blue-600 hover:underline shrink-0">
                       Upgrade Plan
                   </NavLink>
               )}
          </div>
      )}

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
                type="text" 
                placeholder="Search agents..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            </div>
            <button 
                onClick={(e) => { e.stopPropagation(); setIsFilterOpen(!isFilterOpen); }}
                className={`inline-flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${isFilterOpen ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}
            >
            <Filter size={18} />
            <span>Filter</span>
            {isFilterOpen && <X size={14} className="ml-1" />}
            </button>
        </div>

        {/* Expandable Filter Panel */}
        {isFilterOpen && (
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-top-2">
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Status</label>
                    <select 
                        className="w-full p-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">All Statuses</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="testing">Testing</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Type</label>
                    <select 
                        className="w-full p-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="all">All Types</option>
                        <option value="chat">Chat Agent</option>
                        <option value="voice">Voice Agent</option>
                    </select>
                </div>
            </div>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayAgents.length > 0 ? (
            displayAgents.map((agent) => (
            <div key={agent.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group relative">
                <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                    <div className="relative">
                        <img src={agent.avatar} alt={agent.name} className="w-12 h-12 rounded-full object-cover" />
                        <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-2 border-white rounded-full ${agent.status === 'active' ? 'bg-green-500' : agent.status === 'testing' ? 'bg-yellow-500' : 'bg-slate-300'}`}></span>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{agent.name}</h3>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 capitalize">
                        {agent.type} Agent
                        </span>
                    </div>
                    </div>
                    
                    {/* Context Menu Button */}
                    <div className="relative">
                        <button 
                            onClick={(e) => toggleMenu(agent.id, e)}
                            className={`text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors ${activeMenuId === agent.id ? 'bg-slate-100 text-slate-600' : ''}`}
                        >
                            <MoreHorizontal size={20} />
                        </button>
                        
                        {/* Dropdown Menu */}
                        {activeMenuId === agent.id && (
                            <div className="absolute right-0 top-8 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-20 py-1 animate-in fade-in zoom-in-95 origin-top-right">
                                <button 
                                    onClick={() => handleEdit(agent.id)}
                                    className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                                >
                                    <Edit size={14} /> Edit Configuration
                                </button>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleToggleStatus(agent.id, agent.status); }}
                                    className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                                >
                                    {agent.status === 'active' ? (
                                        <>
                                            <PauseCircle size={14} /> Pause Agent
                                        </>
                                    ) : (
                                        <>
                                            <PlayCircle size={14} /> Activate Agent
                                        </>
                                    )}
                                </button>
                                <div className="h-px bg-slate-100 my-1"></div>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleDelete(agent.id); }}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                >
                                    <Trash2 size={14} /> Delete Agent
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                
                <p className="text-sm text-slate-500 mb-6 line-clamp-2 h-10">
                    {agent.description}
                </p>

                <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100">
                    <div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                        <Activity size={14} />
                        <span>Status</span>
                    </div>
                    <span className={`text-sm font-medium capitalize ${agent.status === 'active' ? 'text-green-600' : agent.status === 'testing' ? 'text-yellow-600' : 'text-slate-600'}`}>
                        {agent.status}
                    </span>
                    </div>
                    <div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                        <MessageSquare size={14} />
                        <span>Total Chats</span>
                    </div>
                    <span className="text-sm font-medium text-slate-900">{agent.conversations}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock size={14} />
                        <span>Active {agent.lastActive}</span>
                    </div>
                    <button 
                        onClick={() => handleEdit(agent.id)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        Manage
                    </button>
                </div>
                </div>
            </div>
            ))
        ) : (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 py-12 text-center text-slate-500 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                <Search size={48} className="mx-auto mb-4 text-slate-300" />
                <p className="text-lg font-medium text-slate-900">No agents found</p>
                <p className="text-sm">Try adjusting your filters or search query.</p>
                <button 
                    onClick={() => { setSearchQuery(''); setFilterStatus('all'); setFilterType('all'); }}
                    className="mt-4 text-blue-600 hover:underline text-sm font-medium"
                >
                    Clear all filters
                </button>
            </div>
        )}

        {/* Create New Card (Conditional) */}
        {isClientView && (
            <NavLink 
                to={isLimitReached ? '/settings' : '/agents/new'} 
                className={`rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center p-8 text-center h-full min-h-[280px] group
                ${isLimitReached 
                    ? 'bg-slate-50 border-slate-200 hover:bg-slate-100 cursor-pointer' 
                    : 'bg-slate-50 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50'
                }`}
            >
                <div className={`w-12 h-12 rounded-full shadow-sm flex items-center justify-center mb-4 
                    ${isLimitReached ? 'bg-slate-200 text-slate-400' : 'bg-white text-blue-600 group-hover:scale-110 transition-transform'}`}>
                    {isLimitReached ? <Lock size={24} /> : <Sparkles size={24} />}
                </div>
                
                {isLimitReached ? (
                    <>
                        <h3 className="font-semibold text-slate-900">Plan Limit Reached</h3>
                        <p className="text-sm text-slate-500 mt-2 max-w-[200px]">
                            Upgrade your plan to deploy more agents.
                        </p>
                        <span className="mt-4 text-sm font-medium text-blue-600 underline">View Plans</span>
                    </>
                ) : (
                    <>
                        <h3 className="font-semibold text-slate-900">Request New Agent</h3>
                        <p className="text-sm text-slate-500 mt-2 max-w-[200px]">
                            Submit a request for our engineering team to build your next agent.
                        </p>
                    </>
                )}
            </NavLink>
        )}
      </div>
    </div>
  );
};