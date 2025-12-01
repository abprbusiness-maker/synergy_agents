import React, { useState } from 'react';
import { LifeBuoy, Plus, Search, Filter, AlertCircle, CheckCircle2, Clock, MessageSquare, Phone, Tag, X, ChevronRight, User } from 'lucide-react';
import { SUPPORT_TICKETS, AGENTS, RECENT_CONVERSATIONS } from '../services/mockData';
import { useAuth } from '../context/AuthContext';
import { SupportTicket } from '../types';

export const Support = () => {
    const { currentClient } = useAuth();
    const [tickets, setTickets] = useState<SupportTicket[]>(SUPPORT_TICKETS.filter(t => t.clientId === currentClient?.id));
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);

    // Form State
    const [newTicket, setNewTicket] = useState({
        subject: '',
        type: 'agent_issue',
        priority: 'medium',
        description: '',
        relatedAgentId: '',
        relatedConversationId: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const ticket: SupportTicket = {
            id: `t${Date.now()}`,
            clientId: currentClient?.id || '',
            ...newTicket,
            status: 'open',
            createdAt: new Date().toLocaleString(),
            updatedAt: new Date().toLocaleString()
        } as SupportTicket;

        setTickets([ticket, ...tickets]);
        setIsCreateOpen(false);
        setNewTicket({
            subject: '',
            type: 'agent_issue',
            priority: 'medium',
            description: '',
            relatedAgentId: '',
            relatedConversationId: ''
        });
    };

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'open': return 'bg-blue-100 text-blue-700';
            case 'in_progress': return 'bg-yellow-100 text-yellow-700';
            case 'resolved': return 'bg-green-100 text-green-700';
            case 'closed': return 'bg-slate-100 text-slate-600';
            default: return 'bg-slate-100 text-slate-600';
        }
    };

    const handleVisitHelpCenter = () => {
        window.open('https://example.com/help-center', '_blank');
    };

    return (
        <div className="space-y-6 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Support Center</h1>
                    <p className="text-slate-500 mt-1">Get help with agents, features, or billing.</p>
                </div>
                <button 
                    onClick={() => setIsCreateOpen(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
                >
                    <Plus size={18} /> Create Ticket
                </button>
            </div>

            {/* Create Ticket Modal */}
            {isCreateOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 animate-in fade-in zoom-in-95">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900">Submit Support Ticket</h2>
                            <button onClick={() => setIsCreateOpen(false)} className="text-slate-400 hover:text-slate-600">Close</button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                        value={newTicket.subject}
                                        onChange={e => setNewTicket({...newTicket, subject: e.target.value})}
                                        placeholder="Briefly describe the issue..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                                    <select 
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                        value={newTicket.type}
                                        onChange={e => setNewTicket({...newTicket, type: e.target.value})}
                                    >
                                        <option value="agent_issue">Agent Issue</option>
                                        <option value="conversation_review">Conversation Review</option>
                                        <option value="feature_request">Feature Request</option>
                                        <option value="bug">Bug Report</option>
                                        <option value="billing">Billing Question</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                                    <select 
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                        value={newTicket.priority}
                                        onChange={e => setNewTicket({...newTicket, priority: e.target.value})}
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                        <option value="critical">Critical</option>
                                    </select>
                                </div>
                            </div>
                            
                            {(newTicket.type === 'agent_issue' || newTicket.type === 'conversation_review') && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Related Agent (Optional)</label>
                                    <select 
                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                        value={newTicket.relatedAgentId}
                                        onChange={e => setNewTicket({...newTicket, relatedAgentId: e.target.value})}
                                    >
                                        <option value="">-- Select Agent --</option>
                                        {AGENTS.filter(a => a.clientId === currentClient?.id).map(a => (
                                            <option key={a.id} value={a.id}>{a.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                                <textarea 
                                    required
                                    rows={4}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg resize-none"
                                    placeholder="Please provide as much detail as possible..."
                                    value={newTicket.description}
                                    onChange={e => setNewTicket({...newTicket, description: e.target.value})}
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setIsCreateOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Submit Ticket</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
            {/* Ticket Details Side Sheet */}
            {selectedTicket && (
                <>
                    <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setSelectedTicket(null)}></div>
                    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 animate-in slide-in-from-right duration-300 border-l border-slate-200 flex flex-col">
                        <div className="p-6 border-b border-slate-200 flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">{selectedTicket.subject}</h3>
                                <p className="text-sm text-slate-500 mt-1">Ticket ID: #{selectedTicket.id}</p>
                            </div>
                            <button onClick={() => setSelectedTicket(null)} className="text-slate-400 hover:text-slate-600">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            <div className="flex items-center gap-3">
                                 <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${getStatusColor(selectedTicket.status)}`}>
                                    {selectedTicket.status.replace('_', ' ')}
                                </span>
                                <span className="text-sm text-slate-500 flex items-center gap-1">
                                    <Clock size={14} /> Created {selectedTicket.createdAt}
                                </span>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                <h4 className="text-sm font-semibold text-slate-900 mb-2">Description</h4>
                                <p className="text-sm text-slate-700 whitespace-pre-wrap">{selectedTicket.description}</p>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-slate-900 mb-4">Activity Log</h4>
                                <div className="space-y-6 relative border-l-2 border-slate-100 ml-3 pl-6">
                                    <div className="relative">
                                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-blue-600 border-2 border-white"></div>
                                        <p className="text-sm text-slate-900 font-medium">Ticket Created</p>
                                        <p className="text-xs text-slate-500">{selectedTicket.createdAt} by You</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-slate-300 border-2 border-white"></div>
                                        <p className="text-sm text-slate-900 font-medium">Status changed to In Progress</p>
                                        <p className="text-xs text-slate-500">Just now by Support Team</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-slate-200 border-2 border-white"></div>
                                        <div className="bg-white border border-slate-200 p-3 rounded-lg shadow-sm mt-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-xs font-bold">S</div>
                                                <span className="text-xs font-bold text-slate-700">Support Agent</span>
                                            </div>
                                            <p className="text-xs text-slate-600">We are looking into this issue. Please allow us 24 hours.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 border-t border-slate-200 bg-slate-50">
                             <div className="flex gap-2">
                                <input type="text" placeholder="Type a reply..." className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm" />
                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Reply</button>
                             </div>
                        </div>
                    </div>
                </>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                        <h3 className="font-semibold text-slate-900">Your Tickets</h3>
                         <div className="flex gap-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                <input type="text" placeholder="Search..." className="pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        </div>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {tickets.length === 0 ? (
                            <div className="p-8 text-center text-slate-500">No tickets found.</div>
                        ) : (
                            tickets.map(ticket => (
                                <div 
                                    key={ticket.id} 
                                    onClick={() => setSelectedTicket(ticket)}
                                    className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group"
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{ticket.subject}</h4>
                                        <div className="flex items-center gap-2">
                                            <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${getStatusColor(ticket.status)}`}>
                                                {ticket.status.replace('_', ' ')}
                                            </span>
                                            <ChevronRight size={16} className="text-slate-300" />
                                        </div>
                                    </div>
                                    <p className="text-sm text-slate-500 line-clamp-1 mb-2">{ticket.description}</p>
                                    <div className="flex items-center gap-4 text-xs text-slate-400">
                                        <span className="flex items-center gap-1">
                                            <Tag size={12} />
                                            {ticket.type.replace('_', ' ')}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={12} />
                                            {ticket.createdAt}
                                        </span>
                                        {ticket.priority === 'high' || ticket.priority === 'critical' ? (
                                             <span className="text-red-500 font-medium flex items-center gap-1">
                                                <AlertCircle size={12} /> {ticket.priority} Priority
                                             </span>
                                        ) : (
                                            <span className="capitalize">{ticket.priority} Priority</span>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                <LifeBuoy size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Need immediate help?</h3>
                                <p className="text-sm text-slate-500">Support hours: 9AM - 6PM EST</p>
                            </div>
                        </div>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-3 text-slate-600">
                                <Phone size={16} />
                                <span>+1 (800) 555-0123</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-600">
                                <MessageSquare size={16} />
                                <span>Live Chat (Offline)</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm">
                        <h3 className="font-bold mb-2">Documentation</h3>
                        <p className="text-sm text-slate-400 mb-4">Learn how to configure your agents and interpret analytics.</p>
                        <button 
                            onClick={handleVisitHelpCenter}
                            className="w-full py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors"
                        >
                            Visit Help Center
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};