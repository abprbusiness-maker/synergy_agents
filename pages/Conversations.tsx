
import React, { useState } from 'react';
import { Search, Filter, MessageSquare, Bot, User, Clock, CheckCircle, X, Building } from 'lucide-react';
import { RECENT_CONVERSATIONS, AGENTS, CLIENTS } from '../services/mockData';
import { useAuth } from '../context/AuthContext';
import { useSearchParams } from 'react-router-dom';

export const Conversations = () => {
  const { currentClient, userRole, viewingAsClient } = useAuth();
  const [searchParams] = useSearchParams();
  const initialConversationId = searchParams.get('id');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgentId, setSelectedAgentId] = useState('all');
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(initialConversationId);

  // Super Admin viewing logic
  const isSuperAdminView = userRole === 'super_admin' && !viewingAsClient;

  // Filter conversations
  const filteredConversations = RECENT_CONVERSATIONS.filter(c => {
      const agent = AGENTS.find(a => a.id === c.agentId);
      if (!agent) return false;

      // If Client View (or admin impersonating): Filter by current client
      if (!isSuperAdminView && agent.clientId !== currentClient?.id) return false;

      const matchesSearch = c.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            c.id.includes(searchQuery) ||
                            (isSuperAdminView && agent.name.toLowerCase().includes(searchQuery.toLowerCase())); // Search agent name too if admin
                            
      const matchesAgent = selectedAgentId === 'all' || c.agentId === selectedAgentId;

      return matchesSearch && matchesAgent;
  });

  const selectedConversation = filteredConversations.find(c => c.id === selectedConversationId);

  // Helper to get client name for a conversation (for admin view)
  const getClientNameForConversation = (agentId: string) => {
      const agent = AGENTS.find(a => a.id === agentId);
      const client = CLIENTS.find(c => c.id === agent?.clientId);
      return client?.name || 'Unknown Client';
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
       <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Conversations</h1>
          <p className="text-slate-500 mt-1">
              {isSuperAdminView ? 'Global conversation audit log across all organizations.' : 'Review and audit interaction logs across all agents.'}
          </p>
       </div>

       <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex">
           {/* Sidebar List */}
           <div className={`w-full md:w-1/3 lg:w-1/4 border-r border-slate-200 flex flex-col ${selectedConversation ? 'hidden md:flex' : 'flex'}`}>
               <div className="p-4 border-b border-slate-200 space-y-3">
                   <div className="relative">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                       <input 
                            type="text" 
                            placeholder="Search customer or ID..."
                            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                       />
                   </div>
                   <div className="flex gap-2">
                       <select 
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none"
                            value={selectedAgentId}
                            onChange={(e) => setSelectedAgentId(e.target.value)}
                       >
                           <option value="all">All Agents</option>
                           {/* Show all agents if super admin, otherwise filter by client */}
                           {(isSuperAdminView ? AGENTS : AGENTS.filter(a => a.clientId === currentClient?.id)).map(a => (
                               <option key={a.id} value={a.id}>{a.name} {isSuperAdminView ? `(${getClientNameForConversation(a.id)})` : ''}</option>
                           ))}
                       </select>
                   </div>
               </div>

               <div className="flex-1 overflow-y-auto">
                   {filteredConversations.length === 0 ? (
                       <div className="p-8 text-center text-slate-500 text-sm">
                           No conversations found.
                       </div>
                   ) : (
                       filteredConversations.map(conv => (
                           <div 
                                key={conv.id}
                                onClick={() => setSelectedConversationId(conv.id)}
                                className={`p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors ${selectedConversationId === conv.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'}`}
                           >
                               <div className="flex justify-between items-start mb-1">
                                   <span className="font-semibold text-slate-900 text-sm truncate">{conv.customerName}</span>
                                   <span className="text-xs text-slate-400 whitespace-nowrap">{conv.startTime}</span>
                               </div>
                               
                               {/* If Admin, show Client Name badge */}
                               {isSuperAdminView && (
                                   <div className="flex items-center gap-1 mb-1">
                                       <Building size={10} className="text-slate-400" />
                                       <span className="text-[10px] text-slate-500 font-medium truncate bg-slate-100 px-1.5 py-0.5 rounded">
                                           {getClientNameForConversation(conv.agentId)}
                                       </span>
                                   </div>
                               )}

                               <div className="flex items-center gap-2 mb-1.5">
                                   <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                   <span className="text-xs text-slate-500 truncate max-w-[150px]">{conv.agentName}</span>
                               </div>
                               <div className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase
                                   ${conv.status === 'active' ? 'bg-green-100 text-green-700' : 
                                     conv.status === 'closed' ? 'bg-slate-100 text-slate-600' : 
                                     'bg-red-100 text-red-700'}`}>
                                   {conv.status}
                               </div>
                           </div>
                       ))
                   )}
               </div>
           </div>

           {/* Transcript View */}
           <div className={`flex-1 flex flex-col bg-slate-50 ${!selectedConversation ? 'hidden md:flex' : 'flex'}`}>
               {selectedConversation ? (
                   <>
                        <div className="p-4 bg-white border-b border-slate-200 flex justify-between items-center shadow-sm">
                            <div className="flex items-center gap-4">
                                <button 
                                    className="md:hidden text-slate-500"
                                    onClick={() => setSelectedConversationId(null)}
                                >
                                    <X size={20} />
                                </button>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">{selectedConversation.customerName}</h2>
                                    <p className="text-xs text-slate-500 flex items-center gap-2">
                                        <span>Agent: {selectedConversation.agentName}</span>
                                        <span>•</span>
                                        <span>{selectedConversation.startTime}</span>
                                        {isSuperAdminView && (
                                            <>
                                                <span>•</span>
                                                <span className="text-blue-600 font-medium">{getClientNameForConversation(selectedConversation.agentId)}</span>
                                            </>
                                        )}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm hover:bg-slate-50 font-medium">
                                    Export JSON
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {selectedConversation.messages.length === 0 ? (
                                <div className="text-center py-12 text-slate-400">
                                    <MessageSquare size={48} className="mx-auto mb-2 opacity-20" />
                                    <p>Empty transcript for this session.</p>
                                </div>
                            ) : (
                                selectedConversation.messages.map((msg) => (
                                    <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-blue-100 text-blue-600'}`}>
                                            {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                                        </div>
                                        <div className={`max-w-[70%] space-y-1 ${msg.role === 'user' ? 'items-end flex flex-col' : ''}`}>
                                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                                <span className="font-medium capitalize">{msg.role}</span>
                                                <span>{msg.timestamp}</span>
                                            </div>
                                            <div className={`p-4 rounded-xl text-sm leading-relaxed shadow-sm ${
                                                msg.role === 'user' 
                                                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                                                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                                            }`}>
                                                {msg.content}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                   </>
               ) : (
                   <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <MessageSquare size={32} className="opacity-40" />
                        </div>
                        <p className="font-medium">Select a conversation to view transcript</p>
                   </div>
               )}
           </div>
       </div>
    </div>
  );
};
