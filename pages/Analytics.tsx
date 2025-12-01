
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, Cell, PieChart, Pie } from 'recharts';
import { ArrowUpRight, CheckCircle, Target, Database, MessageCircle } from 'lucide-react';
import { AGENTS, TOPIC_CLUSTERS } from '../services/mockData';
import { useAuth } from '../context/AuthContext';

const data = [
  { name: 'Mon', conversations: 400, cost: 240, savings: 2400 },
  { name: 'Tue', conversations: 300, cost: 139, savings: 2210 },
  { name: 'Wed', conversations: 520, cost: 480, savings: 2290 },
  { name: 'Thu', conversations: 450, cost: 390, savings: 2000 },
  { name: 'Fri', conversations: 610, cost: 430, savings: 2181 },
  { name: 'Sat', conversations: 250, cost: 180, savings: 2500 },
  { name: 'Sun', conversations: 210, cost: 150, savings: 2100 },
];

export const Analytics = () => {
  const { currentClient } = useAuth();
  const clientAgents = AGENTS.filter(a => a.clientId === currentClient?.id);

  return (
    <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Performance Analytics</h1>
          <p className="text-slate-500 mt-1">Track ROI, volume, and agent performance.</p>
        </div>

        {/* ROI Highlight */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                    <p className="text-blue-100 font-medium mb-1">Total Estimated Savings</p>
                    <h2 className="text-4xl font-bold">$15,690</h2>
                    <p className="text-sm text-blue-200 mt-2 flex items-center justify-center md:justify-start gap-1">
                        <ArrowUpRight size={14} /> +24% vs last month
                    </p>
                </div>
                <div>
                    <p className="text-blue-100 font-medium mb-1">Hours Saved</p>
                    <h2 className="text-4xl font-bold">1,240 h</h2>
                    <p className="text-sm text-blue-200 mt-2">Equivalent to 8 FTEs</p>
                </div>
                <div>
                    <p className="text-blue-100 font-medium mb-1">Cost Per Resolution</p>
                    <h2 className="text-4xl font-bold">$0.45</h2>
                    <p className="text-sm text-blue-200 mt-2">vs $8.50 human avg.</p>
                </div>
            </div>
        </div>

        {/* Topic Clusters (New) */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
                <MessageCircle size={20} className="text-purple-600" />
                <h3 className="text-lg font-bold text-slate-900">Conversation Topics</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    {TOPIC_CLUSTERS.map(topic => (
                        <div key={topic.id} className="flex items-center gap-4 p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold shrink-0">
                                {Math.round(topic.sentiment * 100)}%
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                    <h4 className="font-semibold text-slate-900">{topic.topic}</h4>
                                    <span className="text-sm font-bold text-slate-700">{topic.volume} chats</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5">
                                    <div 
                                        className="bg-purple-500 h-1.5 rounded-full" 
                                        style={{ width: `${(topic.volume / 342) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className={`text-xs font-medium ${topic.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {topic.change > 0 ? '+' : ''}{topic.change}%
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100">
                    <div className="text-center p-8">
                        <div className="mb-4 relative mx-auto w-48 h-48">
                             <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={TOPIC_CLUSTERS}
                                        dataKey="volume"
                                        nameKey="topic"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8b5cf6"
                                    >
                                        {TOPIC_CLUSTERS.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={['#8b5cf6', '#6366f1', '#ec4899', '#10b981', '#f59e0b'][index % 5]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <span className="text-2xl font-bold text-slate-900">767</span>
                                <span className="text-xs text-slate-500">Total Topics</span>
                            </div>
                        </div>
                        <p className="text-sm text-slate-500">
                            Top recurring themes extracted from conversation logs using NLP clustering.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Agent Evaluation & Data Points Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <Target size={20} className="text-blue-600" />
                    <h3 className="text-lg font-bold text-slate-900">Goal Success Rates</h3>
                </div>
                <div className="space-y-4">
                    {clientAgents.slice(0, 3).map((agent, i) => (
                        <div key={agent.id} className="space-y-1">
                             <div className="flex justify-between text-sm">
                                <span className="font-medium text-slate-700">{agent.name}</span>
                                <span className="text-slate-500">{agent.evaluationMetrics?.length ? '92%' : 'N/A'} Success</span>
                             </div>
                             <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                                <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: agent.evaluationMetrics?.length ? '92%' : '0%' }}></div>
                             </div>
                             <p className="text-xs text-slate-400">Based on {agent.evaluationMetrics?.length || 0} evaluation criteria</p>
                        </div>
                    ))}
                    {clientAgents.length === 0 && <p className="text-slate-500 text-sm">No active agents to measure.</p>}
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                    <Database size={20} className="text-orange-600" />
                    <h3 className="text-lg font-bold text-slate-900">Data Collection Stats</h3>
                </div>
                 <div className="space-y-4">
                    {clientAgents.slice(0, 3).map((agent, i) => (
                        <div key={agent.id} className="space-y-1">
                             <div className="flex justify-between text-sm">
                                <span className="font-medium text-slate-700">{agent.name}</span>
                                <span className="text-slate-500">{agent.dataCollectionPoints?.length ? '88%' : 'N/A'} Complete</span>
                             </div>
                             <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                                <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: agent.dataCollectionPoints?.length ? '88%' : '0%' }}></div>
                             </div>
                             <p className="text-xs text-slate-400">Capturing {agent.dataCollectionPoints?.length || 0} data points per session</p>
                        </div>
                    ))}
                     {clientAgents.length === 0 && <p className="text-slate-500 text-sm">No active agents to measure.</p>}
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Volume Chart */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Conversation Volume</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            cursor={{ fill: '#f1f5f9' }}
                        />
                        <Bar dataKey="conversations" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Savings Chart */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Cost vs Savings</h3>
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Area type="monotone" dataKey="savings" stroke="#10b981" fillOpacity={1} fill="url(#colorSavings)" strokeWidth={2} />
                        <Line type="monotone" dataKey="cost" stroke="#ef4444" strokeWidth={2} dot={false} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>
  );
};
