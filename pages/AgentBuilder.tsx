
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Bot, 
  Settings, 
  Database, 
  Zap, 
  PlayCircle, 
  ChevronLeft, 
  Upload, 
  Globe, 
  RefreshCw, 
  Send, 
  Building, 
  Lock, 
  BarChart2, 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Captions, 
  Plus, 
  Trash2, 
  ShieldAlert, 
  Hash, 
  FileSpreadsheet, 
  Share2, 
  Code, 
  Smartphone, 
  Copy, 
  Check, 
  Puzzle, 
  Webhook, 
  ExternalLink, 
  MessageSquare, 
  Calendar, 
  Info, 
  CheckCircle, 
  Clock, 
  FileText, 
  Search, 
  User, 
  Filter, 
  History, 
  RotateCcw, 
  ChevronDown,
  X,
  AlertTriangle,
  Library,
  Mail,
  Server,
  Target,
  GitBranch,
  DollarSign,
  ShoppingBag,
  Cloud,
  Heart,
  Shield,
  Key,
  Power
} from 'lucide-react';
import { TEMPLATES, AGENTS, RECENT_CONVERSATIONS, KNOWLEDGE_BASE, SKILLS } from '../services/mockData';
import { EvaluationMetric, DataCollectionPoint, Conversation, AgentVersion, AgentConfigSnapshot, KnowledgeItem, ToolIntegration, ToolType, ToolHeader, HandoffRule, Skill } from '../types';
import { useAuth } from '../context/AuthContext';

// Mock chat for playground
interface ChatMessage {
    id: number;
    text: string;
    sender: 'user' | 'bot';
}

interface KnowledgeDoc {
    id: string;
    name: string;
    status: 'indexed' | 'pending_approval' | 'processing';
    size: string;
}

export const AgentBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userRole, availableClients, currentClient, viewingAsClient } = useAuth();
  
  const isNew = !id || id === 'new';
  const existingAgent = !isNew ? AGENTS.find(a => a.id === id) : null;
  
  // DETERMINE PERMISSIONS
  const isClientUser = userRole === 'client' || viewingAsClient;
  const isReadOnly = isClientUser; // Clients can only view, admins edit

  // Removed 'history' tab
  const [activeTab, setActiveTab] = useState<'config' | 'analysis' | 'knowledge' | 'tools' | 'channels' | 'routing'>('config');
  const [selectedTemplate, setSelectedTemplate] = useState<string>(existingAgent?.templateId || (isNew ? '' : AGENTS[0].templateId));
  const [selectedClientId, setSelectedClientId] = useState<string>(existingAgent?.clientId || currentClient?.id || availableClients[0].id);
  
  // Version Control State
  const [localVersion, setLocalVersion] = useState(existingAgent?.version || 1);
  
  // Configuration State
  const [agentName, setAgentName] = useState(existingAgent?.name || '');
  const [systemPrompt, setSystemPrompt] = useState(existingAgent?.systemPrompt || "You are an expert assistant...");
  const [welcomeMessage, setWelcomeMessage] = useState(existingAgent?.welcomeMessage || "Hello! How can I assist you today?");
  const [fallbackMessage, setFallbackMessage] = useState(existingAgent?.fallbackMessage || "I apologize, but I didn't quite catch that. Could you please repeat it?");
  const [guardrails, setGuardrails] = useState<string[]>(existingAgent?.guardrails || []);
  const [newGuardrail, setNewGuardrail] = useState('');
  
  // Budget State
  const [dailyBudget, setDailyBudget] = useState(existingAgent?.dailyBudget || 0);

  // Analysis State
  const [evaluationMetrics, setEvaluationMetrics] = useState<EvaluationMetric[]>(existingAgent?.evaluationMetrics || []);
  const [dataPoints, setDataPoints] = useState<DataCollectionPoint[]>(existingAgent?.dataCollectionPoints || []);

  // Knowledge State
  const [knowledgeItems, setKnowledgeItems] = useState<KnowledgeDoc[]>([
      { id: '1', name: 'Product_Manual_v1.pdf', status: 'indexed', size: '2.4 MB' },
      { id: '2', name: 'Company_Guidelines.docx', status: 'indexed', size: '1.1 MB' }
  ]);

  // Tools State
  const [tools, setTools] = useState<ToolIntegration[]>(existingAgent?.tools || []);
  const [toolsSubTab, setToolsSubTab] = useState<'configured' | 'marketplace'>('configured');
  const [isToolModalOpen, setIsToolModalOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<ToolIntegration | null>(null);
  const [skillSearch, setSkillSearch] = useState('');
  
  // Orchestration State
  const [handoffRules, setHandoffRules] = useState<HandoffRule[]>(existingAgent?.handoffRules || []);
  const [newHandoff, setNewHandoff] = useState<Partial<HandoffRule>>({ 
      intent: '', 
      targetAgentId: '', 
      description: '',
      confidenceThreshold: 0.7 
  });
  const [terminationCondition, setTerminationCondition] = useState(existingAgent?.terminationCondition || "When the user says 'goodbye', 'thank you', or explicitly asks to end the chat.");
  
  // Tool Form State
  const defaultTool: ToolIntegration = {
      id: '',
      name: '',
      type: 'Webhook',
      description: '',
      method: 'POST',
      url: '',
      headers: [],
      authType: 'none',
      apiKey: '',
      goals: []
  };
  const [toolForm, setToolForm] = useState<ToolIntegration>(defaultTool);

  // Deployment State
  const [webhookUrl] = useState('https://api.synergyagents.com/webhooks/agent-events');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Saving State
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({show: false, message: '', type: 'success'});

  // Playground state
  const [messages, setMessages] = useState<ChatMessage[]>([
      { id: 1, text: welcomeMessage, sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
      setMessages([{ id: 1, text: welcomeMessage, sender: 'bot' }]);
  }, [welcomeMessage]);

  const triggerToast = (message: string, type: 'success' | 'error' = 'success') => {
    setShowToast({show: true, message, type});
    setTimeout(() => setShowToast(prev => ({...prev, show: false})), 3000);
  }

  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
        setIsSaving(false);
        triggerToast("Draft saved successfully. All changes are secured.");
    }, 1000);
  };

  const handlePublish = () => {
    if(!window.confirm(`Are you sure you want to publish these changes?`)) return;
    setIsSaving(true);
    setTimeout(() => {
        setIsSaving(false);
        setLocalVersion(prev => prev + 1);
        triggerToast(`Successfully published version v${localVersion + 1}.0!`, 'success');
    }, 1500);
  };

  const handleCopy = (text: string, field: string) => {
      navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
  };

  // --- Handlers for Config ---
  const addGuardrail = () => {
    if (newGuardrail && guardrails.length < 5) {
        setGuardrails([...guardrails, newGuardrail]);
        setNewGuardrail('');
    }
  };
  const removeGuardrail = (idx: number) => setGuardrails(guardrails.filter((_, i) => i !== idx));

  // --- Handlers for Routing ---
  const addHandoff = () => {
      if (newHandoff.intent && newHandoff.targetAgentId) {
          const targetAgent = AGENTS.find(a => a.id === newHandoff.targetAgentId);
          const rule: HandoffRule = {
              id: Date.now().toString(),
              intent: newHandoff.intent || '',
              targetAgentId: newHandoff.targetAgentId || '',
              targetAgentName: targetAgent?.name,
              description: newHandoff.description || `Transfer to ${targetAgent?.name}`,
              confidenceThreshold: newHandoff.confidenceThreshold || 0.7
          };
          setHandoffRules([...handoffRules, rule]);
          setNewHandoff({ intent: '', targetAgentId: '', description: '', confidenceThreshold: 0.7 });
      }
  };
  const removeHandoff = (id: string) => setHandoffRules(handoffRules.filter(r => r.id !== id));

  // --- Handlers for Tools ---
  const handleOpenToolModal = (tool?: ToolIntegration) => {
      if (tool) {
          setToolForm(tool);
          setEditingTool(tool);
      } else {
          setToolForm(defaultTool);
          setEditingTool(null);
      }
      setIsToolModalOpen(true);
  };

  const handleSaveTool = (e: React.FormEvent) => {
      e.preventDefault();
      // Filter out empty headers
      const cleanHeaders = toolForm.headers.filter(h => h.key && h.value);
      const finalTool = { ...toolForm, headers: cleanHeaders };

      if (editingTool) {
          setTools(tools.map(t => t.id === editingTool.id ? { ...finalTool, id: editingTool.id } : t));
      } else {
          setTools([...tools, { ...finalTool, id: Date.now().toString() }]);
      }
      setIsToolModalOpen(false);
  };

  const handleDeleteTool = (id: string) => {
      setTools(tools.filter(t => t.id !== id));
  };

  const handleAddHeader = () => {
      setToolForm({
          ...toolForm,
          headers: [...toolForm.headers, { key: '', value: '' }]
      });
  };

  const handleHeaderChange = (index: number, field: 'key' | 'value', value: string) => {
      const newHeaders = [...toolForm.headers];
      newHeaders[index][field] = value;
      setToolForm({ ...toolForm, headers: newHeaders });
  };

  const handleRemoveHeader = (index: number) => {
      const newHeaders = toolForm.headers.filter((_, i) => i !== index);
      setToolForm({ ...toolForm, headers: newHeaders });
  };

  const handleInstallSkill = (skill: Skill) => {
      // Convert Skill to ToolIntegration
      const newTool: ToolIntegration = {
          id: `t_${Date.now()}`,
          name: skill.name,
          type: 'Other', // In real app, map based on skill category
          description: skill.description,
          method: 'POST',
          url: `https://api.synergyagents.com/skills/${skill.id}`,
          headers: [],
          authType: 'oauth', // Assume skills use OAuth
          goals: []
      };
      setTools([...tools, newTool]);
      triggerToast(`${skill.name} added to tools!`);
      setToolsSubTab('configured');
  };

  const getSkillIcon = (iconName: string) => {
      switch(iconName) {
          case 'ShoppingBag': return <ShoppingBag size={20} />;
          case 'Calendar': return <Calendar size={20} />;
          case 'Globe': return <Globe size={20} />;
          case 'Shield': return <Shield size={20} />;
          case 'Cloud': return <Cloud size={20} />;
          case 'Heart': return <Heart size={20} />;
          default: return <Puzzle size={20} />;
      }
  };

  // --- Handlers for Analysis ---
  const addMetric = () => {
      const newMetric: EvaluationMetric = {
          id: Date.now().toString(),
          name: 'New Metric',
          type: 'binary',
          weight: 10,
          guidance: '',
          successCriteria: ''
      };
      setEvaluationMetrics([...evaluationMetrics, newMetric]);
  };

  const addDataPoint = () => {
      const newPoint: DataCollectionPoint = {
          id: Date.now().toString(),
          name: 'New Field',
          type: 'string',
          required: false,
          description: '',
          collectionContext: '',
          validationRules: '',
          exampleValues: ''
      };
      setDataPoints([...dataPoints, newPoint]);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col relative">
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

      {/* Tools Modal */}
      {isToolModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-bold text-slate-900">{editingTool ? 'Edit Tool' : 'Add Custom Integration'}</h3>
                      <button onClick={() => setIsToolModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
                  </div>
                  <form onSubmit={handleSaveTool} className="space-y-6">
                      {/* Basic Info */}
                      <div className="space-y-4">
                          <h4 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">General Information</h4>
                          <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1 uppercase">Tool Name</label>
                              <input required type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={toolForm.name} onChange={e => setToolForm({...toolForm, name: e.target.value})} placeholder="e.g. HubSpot Sync" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                              <div>
                                  <label className="block text-xs font-medium text-slate-700 mb-1 uppercase">Type</label>
                                  <select className="w-full px-3 py-2 border border-slate-200 rounded-lg" value={toolForm.type} onChange={e => setToolForm({...toolForm, type: e.target.value as ToolType})}>
                                      <option>Webhook</option>
                                      <option>CRM</option>
                                      <option>Calendar</option>
                                      <option>Email</option>
                                      <option>Database</option>
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-xs font-medium text-slate-700 mb-1 uppercase">Method</label>
                                  <select className="w-full px-3 py-2 border border-slate-200 rounded-lg" value={toolForm.method} onChange={e => setToolForm({...toolForm, method: e.target.value as any})}>
                                      <option>GET</option>
                                      <option>POST</option>
                                      <option>PUT</option>
                                  </select>
                              </div>
                          </div>
                          <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1 uppercase">Endpoint URL</label>
                              <input required type="url" className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-sm" value={toolForm.url} onChange={e => setToolForm({...toolForm, url: e.target.value})} placeholder="https://api.example.com/v1/resource" />
                          </div>
                          <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1 uppercase">Description (for AI)</label>
                              <textarea className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" rows={2} value={toolForm.description} onChange={e => setToolForm({...toolForm, description: e.target.value})} placeholder="When should the agent use this tool?" />
                          </div>
                      </div>

                      {/* Authentication */}
                      <div className="space-y-4">
                          <h4 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
                              <Key size={16} /> Authentication
                          </h4>
                          <div>
                              <label className="block text-xs font-medium text-slate-700 mb-1 uppercase">Auth Type</label>
                              <select 
                                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                                  value={toolForm.authType || 'none'}
                                  onChange={e => setToolForm({...toolForm, authType: e.target.value as any})}
                              >
                                  <option value="none">None</option>
                                  <option value="api_key">API Key / Bearer Token</option>
                                  <option value="oauth">OAuth 2.0</option>
                              </select>
                          </div>
                          
                          {toolForm.authType === 'api_key' && (
                              <div className="grid grid-cols-1 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
                                  <div>
                                      <label className="block text-xs font-medium text-slate-700 mb-1 uppercase">API Key / Token</label>
                                      <input 
                                          type="password" 
                                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono" 
                                          value={toolForm.apiKey || ''}
                                          onChange={e => setToolForm({...toolForm, apiKey: e.target.value})}
                                          placeholder="sk_live_..."
                                      />
                                  </div>
                              </div>
                          )}

                          {toolForm.authType === 'oauth' && (
                              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-center justify-between">
                                  <div>
                                      <p className="text-sm font-medium text-slate-900">Connect Account</p>
                                      <p className="text-xs text-slate-500">Authenticate with the provider to enable this tool.</p>
                                  </div>
                                  <button type="button" className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 shadow-sm text-blue-600">
                                      Authorize
                                  </button>
                              </div>
                          )}
                      </div>

                      {/* Headers */}
                      <div className="space-y-4">
                          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                              <h4 className="text-sm font-bold text-slate-900">Headers</h4>
                              <button type="button" onClick={handleAddHeader} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                                  <Plus size={12} /> Add Header
                              </button>
                          </div>
                          
                          {toolForm.headers.length === 0 && (
                              <p className="text-sm text-slate-400 italic">No custom headers configured.</p>
                          )}

                          {toolForm.headers.map((header, idx) => (
                              <div key={idx} className="flex gap-2">
                                  <input 
                                      type="text" 
                                      placeholder="Key (e.g. X-Custom-Auth)" 
                                      className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono"
                                      value={header.key}
                                      onChange={(e) => handleHeaderChange(idx, 'key', e.target.value)}
                                  />
                                  <input 
                                      type="text" 
                                      placeholder="Value" 
                                      className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono"
                                      value={header.value}
                                      onChange={(e) => handleHeaderChange(idx, 'value', e.target.value)}
                                  />
                                  <button type="button" onClick={() => handleRemoveHeader(idx)} className="text-slate-400 hover:text-red-500 p-2">
                                      <Trash2 size={16} />
                                  </button>
                              </div>
                          ))}
                      </div>

                      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                          <button type="button" onClick={() => setIsToolModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Save Tool</button>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 shrink-0 gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/agents')} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">
            <ChevronLeft size={20} />
          </button>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-slate-900">{isNew ? 'Deploy New Agent' : `Manage ${agentName}`}</h1>
            <div className="text-sm text-slate-500 flex items-center gap-2">
               {isReadOnly && <span className="flex items-center gap-1 text-slate-400 bg-slate-100 px-2 py-0.5 rounded text-xs font-medium"><Lock size={10} /> Read Only Mode</span>}
               {!isReadOnly && <span className="w-2 h-2 rounded-full bg-yellow-500"></span>}
               {!isReadOnly && 'Draft Mode'}
            </div>
          </div>
        </div>
        
        {!isReadOnly && (
            <div className="flex flex-wrap items-center gap-3">
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 font-medium" onClick={handleSaveDraft}>
                    {isSaving ? 'Saving...' : 'Save Draft'}
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2" onClick={handlePublish}>
                    <PlayCircle size={18} /> Publish
                </button>
            </div>
        )}
      </div>

      <div className="flex-1 flex gap-6 min-h-0 pt-0">
        {/* Left Panel */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col min-h-0 overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar shrink-0">
                {[
                    { id: 'config', label: 'Config', icon: Settings },
                    { id: 'routing', label: 'Routing', icon: GitBranch },
                    { id: 'tools', label: 'Tools', icon: Puzzle },
                    { id: 'knowledge', label: 'Knowledge', icon: Database },
                    { id: 'analysis', label: 'Analysis', icon: BarChart2 },
                    { id: 'channels', label: 'Channels', icon: Share2 },
                ].map(tab => (
                    <button 
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)} 
                        className={`flex-1 min-w-[100px] py-4 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-2 
                        ${activeTab === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                        <tab.icon size={18} /> {tab.label}
                    </button>
                ))}
            </div>

            <div className="flex-1 overflow-hidden">
                {activeTab === 'config' && (
                    <div className="space-y-6 h-full overflow-y-auto p-6">
                        {/* Model Settings */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">AI Model</label>
                                <select disabled={isReadOnly} className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white" defaultValue="gpt-4">
                                    <option value="gpt-4">GPT-4 Turbo</option>
                                    <option value="claude-3">Claude 3 Opus</option>
                                    <option value="gpt-3.5">GPT-3.5 Turbo (Fast)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Temperature</label>
                                <div className="flex items-center gap-4">
                                    <input disabled={isReadOnly} type="range" min="0" max="1" step="0.1" className="flex-1" defaultValue="0.7" />
                                    <span className="text-sm font-mono text-slate-500">0.7</span>
                                </div>
                            </div>
                        </div>

                        {/* System Prompt */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-700">System Prompt / Persona</label>
                            <textarea 
                                readOnly={isReadOnly}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none read-only:bg-slate-50 font-mono text-sm" 
                                value={systemPrompt}
                                onChange={(e) => setSystemPrompt(e.target.value)}
                            />
                        </div>

                        {/* Interaction Settings */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Welcome Message</label>
                                <textarea readOnly={isReadOnly} className="w-full px-3 py-2 border border-slate-200 rounded-lg resize-none" rows={2} value={welcomeMessage} onChange={(e) => setWelcomeMessage(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Fallback Message</label>
                                <textarea readOnly={isReadOnly} className="w-full px-3 py-2 border border-slate-200 rounded-lg resize-none" rows={2} value={fallbackMessage} onChange={(e) => setFallbackMessage(e.target.value)} />
                            </div>
                        </div>

                        {/* Budget Control */}
                        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                                <DollarSign size={16} /> Cost & Budget Control
                            </h3>
                            <div className="flex items-center gap-4">
                                <div className="flex-1">
                                    <label className="block text-xs font-medium text-slate-500 mb-1 uppercase">Daily Limit (USD)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                                        <input type="number" readOnly={isReadOnly} className="w-full pl-6 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-blue-500" value={dailyBudget} onChange={e => setDailyBudget(parseFloat(e.target.value))} />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <label className="block text-xs font-medium text-slate-500 mb-1 uppercase">Current Spend</label>
                                    <div className="px-3 py-2 bg-slate-200 rounded-lg text-slate-700 text-sm font-mono">
                                        ${existingAgent?.currentDailySpend?.toFixed(2) || '0.00'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Guardrails */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Guardrails</label>
                            <div className="space-y-2">
                                {guardrails.map((g, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                                        <div className="flex-1 px-3 py-2 bg-red-50 text-red-800 text-sm border border-red-100 rounded-lg">{g}</div>
                                        {!isReadOnly && <button onClick={() => removeGuardrail(idx)} className="text-slate-400 hover:text-red-500"><Trash2 size={16} /></button>}
                                    </div>
                                ))}
                                {!isReadOnly && (
                                    <div className="flex gap-2">
                                        <input type="text" className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="e.g. Do not discuss competitors" value={newGuardrail} onChange={(e) => setNewGuardrail(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addGuardrail()} />
                                        <button onClick={addGuardrail} disabled={!newGuardrail} className="px-3 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 text-sm font-medium">Add</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'routing' && (
                    <div className="space-y-6 h-full overflow-y-auto p-6">
                        {/* Termination Condition */}
                        <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                            <div className="flex items-center gap-2 mb-3">
                                <Power size={18} className="text-red-500" />
                                <h3 className="text-sm font-bold text-slate-900 uppercase">Conversation Termination</h3>
                            </div>
                            <p className="text-xs text-slate-500 mb-2">Define when the agent should consider the conversation complete.</p>
                            <textarea 
                                readOnly={isReadOnly}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" 
                                rows={2}
                                value={terminationCondition}
                                onChange={(e) => setTerminationCondition(e.target.value)}
                                placeholder="e.g. When the user says goodbye or explicitly asks to end the chat."
                            />
                        </div>

                        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg mb-6">
                            <h3 className="text-indigo-900 font-bold text-sm mb-1 flex items-center gap-2">
                                <GitBranch size={16} /> Agent Orchestration
                            </h3>
                            <p className="text-indigo-700 text-xs">Define rules to transfer conversations to specialized agents based on user intent.</p>
                        </div>
                        
                        <div className="space-y-4">
                            {handoffRules.map((rule) => (
                                <div key={rule.id} className="flex flex-col gap-3 p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs font-bold uppercase">IF INTENT =</span>
                                                <span className="font-mono text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded">{rule.intent}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded text-xs font-bold uppercase">TRANSFER TO</span>
                                                <span className="font-medium text-slate-900">{rule.targetAgentName || 'Unknown Agent'}</span>
                                            </div>
                                        </div>
                                        {!isReadOnly && <button onClick={() => removeHandoff(rule.id)} className="text-slate-400 hover:text-red-500 p-2"><Trash2 size={18} /></button>}
                                    </div>
                                    <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
                                        <span className="italic">"{rule.description}"</span>
                                        <span className="font-medium bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded border border-yellow-100">
                                            Conf > {rule.confidenceThreshold || 0.7}
                                        </span>
                                    </div>
                                </div>
                            ))}
                            
                            {!isReadOnly && (
                                <div className="p-6 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                                    <h4 className="text-sm font-bold text-slate-900 mb-4">Add Handoff Rule</h4>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1 uppercase">Intent Name</label>
                                            <input 
                                                type="text" 
                                                placeholder="e.g. billing_issue" 
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white" 
                                                value={newHandoff.intent} 
                                                onChange={e => setNewHandoff({...newHandoff, intent: e.target.value})} 
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500 mb-1 uppercase">Target Agent</label>
                                            <select 
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white" 
                                                value={newHandoff.targetAgentId} 
                                                onChange={e => setNewHandoff({...newHandoff, targetAgentId: e.target.value})}
                                            >
                                                <option value="">Select Agent...</option>
                                                {AGENTS.filter(a => a.id !== id && a.clientId === selectedClientId).map(a => (
                                                    <option key={a.id} value={a.id}>{a.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="flex justify-between mb-1">
                                            <label className="block text-xs font-medium text-slate-500 uppercase">Confidence Threshold</label>
                                            <span className="text-xs font-bold text-indigo-600">{newHandoff.confidenceThreshold || 0.7}</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="0.1" 
                                            max="1.0" 
                                            step="0.05" 
                                            className="w-full accent-indigo-600"
                                            value={newHandoff.confidenceThreshold || 0.7}
                                            onChange={e => setNewHandoff({...newHandoff, confidenceThreshold: parseFloat(e.target.value)})}
                                        />
                                        <p className="text-[10px] text-slate-400 mt-1">Minimum confidence score required to trigger this handoff.</p>
                                    </div>

                                    <div className="mb-4">
                                        <label className="block text-xs font-medium text-slate-500 mb-1 uppercase">Description (LLM Instructions)</label>
                                        <textarea 
                                            rows={3}
                                            placeholder="Describe specifically when this intent should be triggered. E.g. 'User asks for a refund or mentions a billing error on their invoice.'" 
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white resize-none" 
                                            value={newHandoff.description} 
                                            onChange={e => setNewHandoff({...newHandoff, description: e.target.value})} 
                                        />
                                    </div>

                                    <button 
                                        onClick={addHandoff} 
                                        disabled={!newHandoff.intent || !newHandoff.targetAgentId} 
                                        className="w-full py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium disabled:opacity-50 transition-colors"
                                    >
                                        Add Routing Rule
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'tools' && (
                    <div className="h-full flex flex-col">
                        {/* Tool Sub-Navigation */}
                        <div className="flex border-b border-slate-100 px-6">
                            <button 
                                onClick={() => setToolsSubTab('configured')} 
                                className={`py-3 mr-6 text-sm font-medium border-b-2 transition-colors ${toolsSubTab === 'configured' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                            >
                                My Configured Tools ({tools.length})
                            </button>
                            <button 
                                onClick={() => setToolsSubTab('marketplace')} 
                                className={`py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-1 ${toolsSubTab === 'marketplace' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                            >
                                <ShoppingBag size={14} /> Skill Marketplace
                            </button>
                        </div>

                        {toolsSubTab === 'configured' ? (
                            <div className="space-y-6 flex-1 overflow-y-auto p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-slate-900">Active Integrations</h3>
                                    {!isReadOnly && <button onClick={() => handleOpenToolModal()} className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 flex items-center gap-2"><Plus size={16} /> Custom Webhook</button>}
                                </div>
                                {tools.length === 0 ? (
                                    <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
                                        <Puzzle size={48} className="mx-auto text-slate-300 mb-4" />
                                        <p className="text-slate-600 font-medium">No tools configured.</p>
                                        <p className="text-sm text-slate-500 mt-1">Connect webhooks or add skills from the Marketplace.</p>
                                        <button onClick={() => setToolsSubTab('marketplace')} className="mt-4 text-blue-600 font-medium text-sm hover:underline">Browse Marketplace</button>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {tools.map(tool => (
                                            <div key={tool.id} className="p-4 border border-slate-200 rounded-xl bg-white shadow-sm flex justify-between items-start">
                                                <div className="flex gap-4">
                                                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                                                        {tool.type === 'Webhook' ? <Webhook size={20} /> : <Puzzle size={20} />}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900">{tool.name}</h4>
                                                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                                            <span className="uppercase font-mono bg-slate-100 px-1.5 py-0.5 rounded">{tool.method}</span>
                                                            <span className="truncate max-w-[200px]">{tool.url}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                {!isReadOnly && <div className="flex gap-2">
                                                    <button onClick={() => handleOpenToolModal(tool)} className="p-2 text-slate-400 hover:text-blue-600"><Settings size={18} /></button>
                                                    <button onClick={() => handleDeleteTool(tool.id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={18} /></button>
                                                </div>}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-6 flex-1 overflow-y-auto p-6 bg-slate-50">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">Skill Library</h3>
                                        <p className="text-slate-500 text-sm">Supercharge your agent with pre-built capabilities.</p>
                                    </div>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                        <input 
                                            type="text" 
                                            placeholder="Search skills..." 
                                            className="w-full sm:w-64 pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            value={skillSearch}
                                            onChange={(e) => setSkillSearch(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {SKILLS.filter(s => s.name.toLowerCase().includes(skillSearch.toLowerCase())).map(skill => {
                                        // Check if already added as a tool by name matching
                                        const isAdded = tools.some(t => t.name === skill.name);
                                        return (
                                            <div key={skill.id} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow flex flex-col h-full">
                                                <div className="flex justify-between items-start mb-3">
                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isAdded ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                                                        {getSkillIcon(skill.icon)}
                                                    </div>
                                                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
                                                        {skill.category}
                                                    </span>
                                                </div>
                                                <h4 className="font-bold text-slate-900 mb-1">{skill.name}</h4>
                                                <p className="text-xs text-slate-500 mb-4 flex-1">{skill.description}</p>
                                                
                                                <button 
                                                    onClick={() => !isAdded && handleInstallSkill(skill)}
                                                    disabled={isAdded || isReadOnly}
                                                    className={`w-full py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-all ${
                                                        isAdded 
                                                        ? 'bg-green-50 text-green-700 border border-green-200 cursor-default' 
                                                        : 'bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50'
                                                    }`}
                                                >
                                                    {isAdded ? <><Check size={14} /> Added</> : <><Plus size={14} /> Add to Agent</>}
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'knowledge' && (
                    <div className="space-y-6 h-full overflow-y-auto p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-slate-900">Attached Knowledge</h3>
                            <div className="flex gap-2">
                                {!isReadOnly && <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">Upload New</button>}
                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"><Library size={16} /> From Library</button>
                            </div>
                        </div>
                        <div className="space-y-2">
                            {knowledgeItems.map(item => (
                                <div key={item.id} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-slate-100 text-slate-500 rounded"><FileText size={18} /></div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-700">{item.name}</p>
                                            <p className="text-xs text-slate-500 uppercase">{item.size}</p>
                                        </div>
                                    </div>
                                    {!isReadOnly && <button className="text-red-500 hover:text-red-700 text-xs font-medium">Detach</button>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'analysis' && (
                    <div className="space-y-8 h-full overflow-y-auto p-6">
                        {/* Metrics Section */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-b border-slate-100 pb-2">
                                <div>
                                    <h3 className="font-bold text-slate-900">Success Criteria</h3>
                                    <p className="text-sm text-slate-500">How should the AI evaluate its own performance?</p>
                                </div>
                                {!isReadOnly && <button onClick={addMetric} className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1"><Plus size={12} /> Add Metric</button>}
                            </div>
                            <div className="space-y-6">
                                {evaluationMetrics.map((metric, idx) => (
                                    <div key={idx} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm space-y-4 relative">
                                        <button onClick={() => setEvaluationMetrics(evaluationMetrics.filter((_, i) => i !== idx))} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><Trash2 size={18} /></button>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Criteria Name</label>
                                                <input 
                                                    readOnly={isReadOnly}
                                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg font-medium text-slate-900" 
                                                    value={metric.name} 
                                                    onChange={e => {
                                                        const newMetrics = [...evaluationMetrics];
                                                        newMetrics[idx].name = e.target.value;
                                                        setEvaluationMetrics(newMetrics);
                                                    }}
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Data Type</label>
                                                <select disabled={isReadOnly} className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm" value={metric.type} onChange={e => {
                                                    const newMetrics = [...evaluationMetrics];
                                                    newMetrics[idx].type = e.target.value as any;
                                                    setEvaluationMetrics(newMetrics);
                                                }}>
                                                    <option value="binary">Binary (Pass/Fail)</option>
                                                    <option value="scale_1_5">Scale 1-5</option>
                                                    <option value="text">Text Extraction</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Weight</label>
                                                <div className="relative">
                                                    <input readOnly={isReadOnly} type="number" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-right pr-8" value={metric.weight} onChange={e => {
                                                        const newMetrics = [...evaluationMetrics];
                                                        newMetrics[idx].weight = parseInt(e.target.value);
                                                        setEvaluationMetrics(newMetrics);
                                                    }} />
                                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
                                                <label className="flex items-center gap-2 text-xs font-bold text-purple-700 uppercase mb-2">
                                                    <Bot size={14} /> AI Guidance
                                                </label>
                                                <textarea 
                                                    readOnly={isReadOnly}
                                                    className="w-full bg-transparent border-none focus:ring-0 text-sm text-purple-900 placeholder-purple-300 resize-none p-0"
                                                    rows={2}
                                                    placeholder="Instructions for the AI evaluator..."
                                                    value={metric.guidance}
                                                    onChange={e => {
                                                        const newMetrics = [...evaluationMetrics];
                                                        newMetrics[idx].guidance = e.target.value;
                                                        setEvaluationMetrics(newMetrics);
                                                    }}
                                                />
                                            </div>
                                            <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                                                <label className="flex items-center gap-2 text-xs font-bold text-green-700 uppercase mb-2">
                                                    <Zap size={14} /> Success Criteria
                                                </label>
                                                <textarea 
                                                    readOnly={isReadOnly}
                                                    className="w-full bg-transparent border-none focus:ring-0 text-sm text-green-900 placeholder-green-300 resize-none p-0"
                                                    rows={2}
                                                    placeholder="What does success look like?"
                                                    value={metric.successCriteria}
                                                    onChange={e => {
                                                        const newMetrics = [...evaluationMetrics];
                                                        newMetrics[idx].successCriteria = e.target.value;
                                                        setEvaluationMetrics(newMetrics);
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Data Collection Section */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-b border-slate-100 pb-2">
                                <div>
                                    <h3 className="font-bold text-slate-900">Data Collection Points</h3>
                                    <p className="text-sm text-slate-500">Structured data the agent must gather during conversation.</p>
                                </div>
                                {!isReadOnly && <button onClick={addDataPoint} className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1"><Plus size={12} /> Add Data Point</button>}
                            </div>
                            <div className="space-y-6">
                                {dataPoints.map((dp, idx) => (
                                    <div key={idx} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm space-y-4 relative">
                                        <button onClick={() => setDataPoints(dataPoints.filter((_, i) => i !== idx))} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><Trash2 size={18} /></button>
                                        
                                        <div className="flex gap-6 items-start">
                                            <div className="flex-1">
                                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Data Name</label>
                                                <input 
                                                    readOnly={isReadOnly}
                                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg font-medium text-slate-900" 
                                                    value={dp.name} 
                                                    onChange={e => {
                                                        const newDp = [...dataPoints];
                                                        newDp[idx].name = e.target.value;
                                                        setDataPoints(newDp);
                                                    }}
                                                />
                                            </div>
                                            <div className="w-1/4">
                                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Type</label>
                                                <select disabled={isReadOnly} className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm" value={dp.type} onChange={e => {
                                                    const newDp = [...dataPoints];
                                                    newDp[idx].type = e.target.value as any;
                                                    setDataPoints(newDp);
                                                }}>
                                                    <option value="string">String</option>
                                                    <option value="number">Number</option>
                                                    <option value="email">Email</option>
                                                    <option value="date">Date</option>
                                                </select>
                                            </div>
                                            <div className="pt-7">
                                                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                                                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-slate-300" checked={dp.required} onChange={e => {
                                                        const newDp = [...dataPoints];
                                                        newDp[idx].required = e.target.checked;
                                                        setDataPoints(newDp);
                                                    }} disabled={isReadOnly} />
                                                    Required
                                                </label>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Description for LLM</label>
                                            <input 
                                                readOnly={isReadOnly}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-sm"
                                                placeholder="Describe what the agent should extract..."
                                                value={dp.description} 
                                                onChange={e => {
                                                    const newDp = [...dataPoints];
                                                    newDp[idx].description = e.target.value;
                                                    setDataPoints(newDp);
                                                }}
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Collection Context</label>
                                                <input 
                                                    readOnly={isReadOnly}
                                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                                                    placeholder="e.g. Introduction"
                                                    value={dp.collectionContext} 
                                                    onChange={e => {
                                                        const newDp = [...dataPoints];
                                                        newDp[idx].collectionContext = e.target.value;
                                                        setDataPoints(newDp);
                                                    }}
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Validation Rules</label>
                                                <input 
                                                    readOnly={isReadOnly}
                                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                                                    placeholder="e.g. Two words minimum"
                                                    value={dp.validationRules} 
                                                    onChange={e => {
                                                        const newDp = [...dataPoints];
                                                        newDp[idx].validationRules = e.target.value;
                                                        setDataPoints(newDp);
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Example Values</label>
                                            <input 
                                                readOnly={isReadOnly}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 font-mono text-slate-600"
                                                placeholder="e.g. John Doe"
                                                value={dp.exampleValues} 
                                                onChange={e => {
                                                    const newDp = [...dataPoints];
                                                    newDp[idx].exampleValues = e.target.value;
                                                    setDataPoints(newDp);
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'channels' && (
                    <div className="space-y-6 h-full overflow-y-auto p-6">
                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Globe size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">Web Widget</h3>
                                        <p className="text-sm text-slate-500">Embed this agent on your website.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-medium text-green-700">Active</span>
                                </div>
                            </div>
                            <div className="bg-slate-900 rounded-lg p-4 relative group">
                                <code className="text-xs text-slate-300 font-mono break-all block">
                                    {`<script src="https://cdn.synergyagents.com/widget/v1.js" data-agent-id="${id}"></script>`}
                                </code>
                                <button onClick={() => handleCopy(`<script src="https://cdn.synergyagents.com/widget/v1.js" data-agent-id="${id}"></script>`, 'widget')} className="absolute top-2 right-2 p-1.5 bg-white/10 hover:bg-white/20 text-white rounded transition-colors">
                                    {copiedField === 'widget' ? <Check size={14} /> : <Copy size={14} />}
                                </button>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 text-green-600 rounded-lg"><Phone size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">Phone Number</h3>
                                        <p className="text-sm text-slate-500">Inbound/Outbound voice calls via Twilio.</p>
                                    </div>
                                </div>
                                <button className="text-sm font-medium text-blue-600 hover:underline">Configure</button>
                            </div>
                            <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-200 rounded-lg">
                                <span className="font-mono text-slate-700 font-bold text-lg">+1 (555) 123-4567</span>
                                <span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded">Primary</span>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><Code size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">Developer API</h3>
                                        <p className="text-sm text-slate-500">Programmatic access via REST API.</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase">Webhook URL</label>
                                <div className="flex gap-2">
                                    <input readOnly className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50" value={webhookUrl} />
                                    <button onClick={() => handleCopy(webhookUrl, 'webhook')} className="px-3 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg">
                                        {copiedField === 'webhook' ? <Check size={16} /> : <Copy size={16} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Right Panel: Preview */}
        <div className="w-96 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden shrink-0">
             <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm font-semibold text-slate-700">Test Playground</span>
                </div>
                <button onClick={() => setMessages([{ id: 1, text: welcomeMessage, sender: 'bot' }])} className="p-1.5 hover:bg-slate-200 rounded-md text-slate-500">
                    <RefreshCw size={16} />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if(!inputValue.trim()) return; setMessages([...messages, {id: Date.now(), text: inputValue, sender: 'user'}]); setInputValue(''); setTimeout(() => setMessages(prev => [...prev, {id: Date.now()+1, text: "I'm a simulated response.", sender: 'bot'}]), 1000); }} className="p-3 border-t border-slate-200 bg-white">
                <div className="relative">
                    <input type="text" value={inputValue} onChange={e => setInputValue(e.target.value)} placeholder="Type a message..." className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button type="submit" className="absolute right-1.5 top-1.5 p-1.5 bg-blue-600 text-white rounded-full"><Send size={16} /></button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};
