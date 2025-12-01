
import React, { useState } from 'react';
import { CheckCircle, XCircle, Edit3, Send, AlertTriangle, MessageSquare, User, Bot, Clock } from 'lucide-react';
import { HITL_QUEUE } from '../services/mockData';
import { HitlItem } from '../types';

export const HITL = () => {
    const [queue, setQueue] = useState<HitlItem[]>(HITL_QUEUE);
    const [selectedItem, setSelectedItem] = useState<HitlItem | null>(queue[0] || null);
    const [editMode, setEditMode] = useState(false);
    const [editedResponse, setEditedResponse] = useState('');

    const handleSelect = (item: HitlItem) => {
        setSelectedItem(item);
        setEditMode(false);
        setEditedResponse(item.suggestedResponse);
    };

    const handleApprove = (id: string) => {
        // API Call would go here
        setQueue(queue.filter(i => i.id !== id));
        if (selectedItem?.id === id) setSelectedItem(queue.find(i => i.id !== id) || null);
    };

    const handleReject = (id: string) => {
        // API Call would go here (maybe trigger fallback or human takeover)
        setQueue(queue.filter(i => i.id !== id));
        if (selectedItem?.id === id) setSelectedItem(queue.find(i => i.id !== id) || null);
    };

    const handleSendEdit = () => {
        // API Call with edited response
        setQueue(queue.filter(i => i.id !== selectedItem?.id));
        setSelectedItem(queue.find(i => i.id !== selectedItem?.id) || null);
        setEditMode(false);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <AlertTriangle className="text-orange-500" /> Human-in-the-Loop Console
                    </h1>
                    <p className="text-slate-500 mt-1">Review low-confidence AI responses before they are sent to users.</p>
                </div>
                <div className="text-sm text-slate-500">
                    <strong>{queue.length}</strong> pending reviews
                </div>
            </div>

            <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex">
                {/* Queue List */}
                <div className="w-1/3 border-r border-slate-200 flex flex-col bg-slate-50">
                    <div className="p-4 border-b border-slate-200 font-semibold text-slate-700">Review Queue</div>
                    <div className="flex-1 overflow-y-auto">
                        {queue.length === 0 ? (
                            <div className="p-8 text-center text-slate-500">Queue is empty. Good job!</div>
                        ) : (
                            queue.map(item => (
                                <div 
                                    key={item.id}
                                    onClick={() => handleSelect(item)}
                                    className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-white transition-colors ${selectedItem?.id === item.id ? 'bg-white border-l-4 border-l-orange-500 shadow-sm' : 'border-l-4 border-l-transparent'}`}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-bold text-slate-800 text-sm">{item.agentName}</span>
                                        <span className="text-xs text-slate-400">{item.timestamp}</span>
                                    </div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs text-slate-500 truncate">{item.customerName}</span>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${item.confidenceScore < 0.5 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {Math.round(item.confidenceScore * 100)}% Conf.
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-600 line-clamp-2 italic">"{item.lastUserMessage}"</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Review Panel */}
                <div className="flex-1 flex flex-col bg-white">
                    {selectedItem ? (
                        <>
                            {/* Context / Chat History Preview */}
                            <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
                                <div className="max-w-3xl mx-auto space-y-6">
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                                            <User size={14} />
                                        </div>
                                        <div>
                                            <div className="text-xs text-slate-400 mb-1">{selectedItem.customerName}</div>
                                            <div className="bg-white border border-slate-200 p-3 rounded-lg rounded-tl-none text-sm text-slate-800 shadow-sm">
                                                {selectedItem.lastUserMessage}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4 flex-row-reverse">
                                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                                            <Bot size={14} />
                                        </div>
                                        <div className="w-full">
                                            <div className="text-xs text-slate-400 mb-1 text-right">AI Suggestion (Pending)</div>
                                            {editMode ? (
                                                <textarea 
                                                    className="w-full p-3 border border-blue-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
                                                    rows={4}
                                                    value={editedResponse}
                                                    onChange={(e) => setEditedResponse(e.target.value)}
                                                />
                                            ) : (
                                                <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg rounded-tr-none text-sm text-slate-800 relative">
                                                    {selectedItem.suggestedResponse}
                                                    <div className="absolute -top-3 -left-3 bg-orange-600 text-white text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                                                        Low Confidence
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Bar */}
                            <div className="p-6 border-t border-slate-200 bg-white">
                                <div className="max-w-3xl mx-auto flex justify-between items-center">
                                    {!editMode ? (
                                        <>
                                            <button 
                                                onClick={() => { setEditMode(true); setEditedResponse(selectedItem.suggestedResponse); }}
                                                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                                            >
                                                <Edit3 size={18} /> Edit Response
                                            </button>
                                            <div className="flex gap-3">
                                                <button 
                                                    onClick={() => handleReject(selectedItem.id)}
                                                    className="flex items-center gap-2 px-4 py-2 border border-red-200 text-red-700 hover:bg-red-50 rounded-lg font-medium transition-colors"
                                                >
                                                    <XCircle size={18} /> Reject
                                                </button>
                                                <button 
                                                    onClick={() => handleApprove(selectedItem.id)}
                                                    className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg font-medium shadow-sm transition-colors"
                                                >
                                                    <CheckCircle size={18} /> Approve & Send
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <button 
                                                onClick={() => setEditMode(false)}
                                                className="text-slate-500 hover:text-slate-700 font-medium"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                onClick={handleSendEdit}
                                                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-medium shadow-sm transition-colors"
                                            >
                                                <Send size={18} /> Send Edited Response
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                            <AlertTriangle size={48} className="mb-4 opacity-20" />
                            <p>Select an item to review</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
