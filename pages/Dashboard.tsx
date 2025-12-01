import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Target, 
  Sparkles, 
  Zap, 
  BarChart3, 
  Users, 
  MessageSquare, 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  Clock,
  Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AGENTS, METRICS, RECENT_CONVERSATIONS } from '../services/mockData';

export const Dashboard = () => {
  const { currentClient } = useAuth();
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(true);

  if (!currentClient) {
    return <div className="p-8 text-center text-slate-500">Loading client data...</div>;
  }

  // Filter data for specific client view
  const myAgents = AGENTS.filter(a => a.clientId === currentClient.id);
  // Mock logic to adjust metrics based on client for demo variation
  const activeMetrics = METRICS; 

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your AI workforce performance.</p>
        </div>
        <div className="flex gap-3">
          <NavLink to="/agents/new" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow-sm transition-colors">
             <Plus size={18} /> New Agent
          </NavLink>
        </div>
      </div>

      {/* Customized Success Roadmap Banner */}
      {showWelcomeBanner && (
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-6 text-white shadow-md relative overflow-hidden animate-in slide-in-from-top-4">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Target size={120} />
              </div>
              <div className="relative z-10">
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-2 mb-2">
                      <span className="bg-green-500/20 text-green-300 text-xs font-bold px-2 py-1 rounded border border-green-500/30 uppercase tracking-wide">
                          {currentClient.industry || 'General'} Edition
                      </span>
                      <span className="hidden sm:inline text-slate-400 text-sm">•</span>
                      <span className="text-slate-300 text-sm">Personalized Roadmap</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Welcome, {currentClient.name}</h2>
                  <p className="text-slate-300 max-w-2xl mb-6">
                      Based on your goal to <span className="text-white font-semibold">"{currentClient.successMetric || 'scale operations'}"</span>, 
                      we've configured your workspace for optimal performance.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                      <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-lg p-4 flex-1 flex items-start gap-3">
                          <div className="bg-green-500 rounded-full p-1.5 mt-0.5 shrink-0">
                              <Sparkles size={16} className="text-white" />
                          </div>
                          <div>
                              <h4 className="font-bold text-sm mb-1">Recommended First Step</h4>
                              <p className="text-xs text-slate-300">
                                  Deploy a <strong>{currentClient.agentTypePreference?.replace('_', ' ') || 'Standard'}</strong> agent to start gathering data.
                              </p>
                          </div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-lg p-4 flex-1 flex items-start gap-3">
                          <div className="bg-blue-500 rounded-full p-1.5 mt-0.5 shrink-0">
                              <Zap size={16} className="text-white" />
                          </div>
                          <div>
                              <h4 className="font-bold text-sm mb-1">Quick Tip</h4>
                              <p className="text-xs text-slate-300">
                                  Upload your {currentClient.industry || 'industry'} policy documents to the Knowledge Base for higher accuracy.
                              </p>
                          </div>
                      </div>
                  </div>
              </div>
              <button 
                onClick={() => setShowWelcomeBanner(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                 <span className="sr-only">Dismiss</span>
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
          </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {activeMetrics.map((metric, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-sm font-medium text-slate-500 mb-1">{metric.label}</div>
            <div className="text-2xl font-bold text-slate-900 mb-2">{metric.value}</div>
            <div className={`flex items-center gap-1 text-xs font-medium ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? (metric.label.includes('Time') ? 'text-green-600' : 'text-red-600') : 'text-slate-500'}`}>
              {metric.trend === 'up' ? <ArrowUpRight size={14} /> : metric.trend === 'down' ? <ArrowDownRight size={14} /> : null}
              <span>{Math.abs(metric.change)}% vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Agents */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center">
             <h3 className="font-bold text-slate-900">Active Workforce</h3>
             <NavLink to="/agents" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</NavLink>
          </div>
          <div className="divide-y divide-slate-100">
            {myAgents.length === 0 ? (
                <div className="p-8 text-center text-slate-500">
                    No agents deployed yet. <NavLink to="/agents/new" className="text-blue-600 font-medium hover:underline">Create your first agent</NavLink>.
                </div>
            ) : (
                myAgents.slice(0, 3).map(agent => (
                    <div key={agent.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <img src={agent.avatar} alt={agent.name} className="w-10 h-10 rounded-full" />
                            <div>
                                <h4 className="font-semibold text-slate-900">{agent.name}</h4>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                                    <span className="capitalize">{agent.status}</span>
                                    <span>•</span>
                                    <span className="capitalize">{agent.type}</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                             <div className="text-sm font-medium text-slate-900">{agent.conversations} Chats</div>
                             <div className="text-xs text-slate-500">Last active {agent.lastActive}</div>
                        </div>
                    </div>
                ))
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-200">
             <h3 className="font-bold text-slate-900">Live Activity</h3>
           </div>
           <div className="p-4 space-y-4">
             {RECENT_CONVERSATIONS.slice(0, 4).map(activity => (
               <div key={activity.id} className="flex gap-3">
                   <div className="mt-1">
                      <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                          <MessageSquare size={14} />
                      </div>
                   </div>
                   <div>
                       <p className="text-sm text-slate-900">
                           <span className="font-medium">{activity.customerName}</span> started a chat with <span className="font-medium">{activity.agentName}</span>.
                       </p>
                       <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                           <Clock size={12} /> {activity.startTime}
                       </div>
                   </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};