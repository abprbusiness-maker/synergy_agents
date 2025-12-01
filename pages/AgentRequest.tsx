import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Send, 
  ChevronLeft, 
  Bot, 
  Sparkles,
  Lock,
  CheckCircle2,
  AlertCircle,
  Target,
  GitBranch,
  FileText,
  Lightbulb,
  Info,
  UploadCloud,
  File,
  X,
  MessageSquare,
  Phone,
  BarChart2,
  Database
} from 'lucide-react';
import { AGENTS, TEMPLATES, KNOWLEDGE_BASE } from '../services/mockData';
import { useAuth } from '../context/AuthContext';

// Pre-defined content for templates
const TEMPLATE_DEFAULTS: Record<string, { goals: string; workflow: string; requirements: string; evaluation: string; dataPoints: string }> = {
    'gatekeeper': {
        goals: "Qualify incoming leads 24/7 and schedule meetings for the sales team.",
        workflow: "1. Greeting: Warm welcome, ask for name.\n2. Qualification: Ask budget, timeline, and company size.\n3. Logic: \n   - If High Value -> Propose Calendar Slot\n   - If Low Value -> Send Pricing PDF & Collect Email",
        requirements: "Tone: Professional, energetic, and helpful.\nMust sync with HubSpot CRM.\nDo not answer support questions; redirect to support email.",
        evaluation: "- Lead Score calculation success rate\n- Conversion from Chat to Booked Meeting > 20%\n- Accurate identifying of budget range",
        dataPoints: "First Name, Last Name, Company Name, Company Size, Budget, Timeline, Email"
    },
    'deflector': {
        goals: "Reduce Tier-1 support tickets by 40% by answering common FAQs automatically.",
        workflow: "1. Identify User Issue Category (Billing, Tech, Account).\n2. Search Knowledge Base for answer.\n3. Provide answer with 'Did this help?' check.\n4. If No -> Escalate to Human Ticket.",
        requirements: "Tone: Empathetic and patient.\nStrict adherence to KB articles (low temperature).\nIntegrate with Zendesk for escalation.",
        evaluation: "- Deflection Rate (User does not create ticket)\n- Customer Satisfaction Score (CSAT) > 4/5\n- Correct categorization of issues",
        dataPoints: "Customer ID, Issue Category, Sentiment Score, Ticket ID (if created)"
    },
    'receptionist': {
        goals: "Answer inbound calls immediately, correctly classify caller intent (Sales vs Support), and route calls or take messages.",
        workflow: "1. Answer call within 1 second.\n2. Greeting: 'Thanks for calling [Company], how can I direct your call?'\n3. Intent Recognition: \n   - If 'Sales' -> Warm transfer to +1-555-0123.\n   - If 'Support' -> Check availability -> Transfer or Take Message.",
        requirements: "Voice: Female, American accent, professional.\nLatency: Must reply within 500ms.\nInterruption Handling: Must stop speaking immediately if user interrupts.",
        evaluation: "- Successful Transfer Rate > 95%\n- Correct Message Transcription Accuracy\n- Zero 'Dead Air' incidents",
        dataPoints: "Caller Phone Number, Intent (Sales/Support/Other), Audio Recording URL, Transcription Text"
    },
    'librarian': {
        goals: "Internal employee assistant to find HR and Technical documentation quickly.",
        workflow: "1. Receive natural language query.\n2. Semantic search across indexed PDFs.\n3. Summarize answer and provide source link citation.",
        requirements: "Tone: Concise and factual.\nMust access internal SharePoint/Drive documents.\nData privacy is paramount.",
        evaluation: "- Citation accuracy\n- 'Thumbs up' on search results\n- Latency < 1.5s",
        dataPoints: "Employee ID, Search Queries, Documents Accessed, Session Duration"
    },
    'chaser': {
        goals: "Re-engage customers who abandoned their cart or haven't purchased in 30 days.",
        workflow: "1. Trigger: 2 hours after abandonment.\n2. Send personalized message/SMS referencing item.\n3. Offer 5% discount if hesitant.\n4. Close: Link to checkout.",
        requirements: "Channel: SMS/WhatsApp preferred.\nTone: Friendly, non-intrusive, helpful.\nStop immediately if user says STOP.",
        evaluation: "- Response Rate\n- Cart Recovery Rate\n- Opt-out rate < 2%",
        dataPoints: "Phone Number, Cart Value, Items in Cart, Discount Code Usage"
    },
    'formfiller': {
        goals: "Collect structured data for insurance claims or applications via conversation.",
        workflow: "1. Authenticate user.\n2. Ask field 1 (Incident Date).\n3. Ask field 2 (Description).\n4. Validate inputs in real-time.\n5. Generate JSON/PDF summary.",
        requirements: "High data validation strictness.\nAbility to handle corrections ('Wait, actually it was yesterday').",
        evaluation: "- Form completion rate\n- Data validation accuracy\n- Time to complete form",
        dataPoints: "Policy Number, Incident Date, Incident Description, Claim Amount, User IP"
    }
};

export const AgentRequest = () => {
  const navigate = useNavigate();
  const { currentClient } = useAuth();
  
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    type: 'chat', // chat or voice
    language: 'en',
    goals: '',
    workflow: '',
    requirements: '',
    evaluation: '',
    dataPoints: '',
    additionalInfo: '',
    timeline: 'asap'
  });

  const [attachedFiles, setAttachedFiles] = useState<string[]>([]); // IDs of existing KB items
  const [newUploads, setNewUploads] = useState<File[]>([]); // Mock new files

  // Track which field is currently being "refined" by AI
  const [refiningField, setRefiningField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Calculate limits
  const clientAgents = AGENTS.filter(a => a.clientId === currentClient?.id);
  const currentCount = clientAgents.length;
  const maxAgents = currentClient?.maxAgents || 0;
  const isLimitReached = currentCount >= maxAgents;
  const usagePercentage = (currentCount / maxAgents) * 100;

  // Handle Template Selection & Pre-filling
  const handleTemplateSelect = (templateId: string) => {
      setSelectedTemplate(templateId);
      
      if (templateId === 'custom') {
          setFormData(prev => ({
              ...prev,
              goals: '',
              workflow: '',
              requirements: '',
              evaluation: '',
              dataPoints: ''
          }));
      } else {
          const defaults = TEMPLATE_DEFAULTS[templateId];
          const newType = (templateId === 'receptionist' || templateId === 'chaser') ? 'voice' : 'chat';
          
          if (defaults) {
              setFormData(prev => ({
                  ...prev,
                  type: newType,
                  goals: defaults.goals,
                  workflow: defaults.workflow,
                  requirements: defaults.requirements,
                  evaluation: defaults.evaluation,
                  dataPoints: defaults.dataPoints
              }));
          }
      }
  };

  // Mock AI Refinement Logic
  const handleAiRefine = (field: keyof typeof formData) => {
    if (!formData[field]) return;
    
    setRefiningField(field);
    
    // Simulate API delay
    setTimeout(() => {
        let refinedText = formData[field] as string;
        
        // Simple mock enhancement
        if (field === 'goals') {
            refinedText = `Primary Objective:\n${formData.goals}\n\nStrategic Value:\nAutomate repetitive inquiries to allow human team to focus on high-value tasks.`;
        } else if (field === 'workflow') {
            refinedText = `Step 1: Context & Intent\nAgent identifies intent (e.g., "${formData.workflow.split(' ')[0] || 'Sales'}").\n\nStep 2: Core Process\n${formData.workflow}\n\nStep 3: Outcome\nDrive towards clear resolution (Book Meeting/Purchase/Ticket).`;
        } else if (field === 'requirements') {
            refinedText = `Functional Requirements:\n• ${formData.requirements}\n• Latency < 1.5s\n\nTone & Persona:\n• Professional, empathetic, and concise.\n\nGuardrails:\n• Never hallucinate facts.\n• Escalate on negative sentiment.`;
        } else if (field === 'evaluation') {
            refinedText = `Success Criteria:\n• ${formData.evaluation}\n• User Engagement Duration > 60s\n• Error Rate < 1%`;
        } else if (field === 'dataPoints') {
             refinedText = `Core Data Entities:\n${formData.dataPoints}\n\nMetadata to Capture:\n• Timestamp\n• User Location (Region)\n• Session Device Type`;
        }

        setFormData(prev => ({ ...prev, [field]: refinedText }));
        setRefiningField(null);
    }, 1500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
          setNewUploads(prev => [...prev, ...Array.from(e.target.files!)]);
      }
  };

  const toggleExistingFile = (fileId: string) => {
      setAttachedFiles(prev => 
        prev.includes(fileId) ? prev.filter(id => id !== fileId) : [...prev, fileId]
      );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
        setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
        <div className="max-w-2xl mx-auto py-12 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Submitted Successfully!</h2>
            <p className="text-slate-500 mb-8">
                Our engineering team has received your detailed request for <strong>{formData.name}</strong>. 
                We will review your specifications, configure the initial behaviors, and begin training the model.
                You will receive an update within 24 hours.
            </p>
            <button 
                onClick={() => navigate('/agents')}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
                Return to Agents
            </button>
        </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div>
        <button onClick={() => navigate('/agents')} className="flex items-center text-slate-500 hover:text-slate-700 mb-4 transition-colors">
            <ChevronLeft size={16} className="mr-1" /> Back to Agents
        </button>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Request New Agent</h1>
                <p className="text-slate-500 mt-1">
                    Define the goals, workflow, and behavior for your new AI workforce member.
                </p>
            </div>
            {/* Quick Status Pill */}
            <div className={`px-3 py-1 rounded-full text-xs font-medium border ${isLimitReached ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
                Status: {isLimitReached ? 'Quota Exceeded' : 'Active Subscription'}
            </div>
        </div>
      </div>

      {/* Plan Usage Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-900">Agent Quota Usage</h3>
            <span className={`text-sm font-medium ${isLimitReached ? 'text-red-600' : 'text-slate-600'}`}>
                {currentCount} / {maxAgents} Agents
            </span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
            <div 
                className={`h-full rounded-full transition-all duration-500 ${isLimitReached ? 'bg-red-500' : 'bg-blue-600'}`} 
                style={{ width: `${Math.min(usagePercentage, 100)}%` }}
            />
        </div>
        {isLimitReached && (
            <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3">
                <AlertCircle className="text-red-600 shrink-0 mt-0.5" size={18} />
                <div>
                    <p className="text-sm font-medium text-red-900">Upgrade Required</p>
                    <p className="text-sm text-red-700 mt-1">
                        You have reached the maximum number of agents for the <strong>{currentClient?.plan}</strong> plan.
                    </p>
                    <button onClick={() => navigate('/settings')} className="mt-2 text-sm font-semibold text-red-700 underline">
                        View Upgrade Options
                    </button>
                </div>
            </div>
        )}
      </div>

      {/* Request Form */}
      <form onSubmit={handleSubmit} className={`space-y-8 ${isLimitReached ? 'opacity-50 pointer-events-none' : ''}`}>
        
        {/* 1. Template Selection */}
        <section>
            <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</div>
                <h3 className="text-lg font-bold text-slate-900">Select a Starting Point</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {TEMPLATES.map((t) => (
                    <div 
                        key={t.id}
                        onClick={() => handleTemplateSelect(t.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col gap-3 relative group
                        ${selectedTemplate === t.id 
                            ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500 shadow-md' 
                            : 'border-slate-200 hover:border-blue-300 hover:shadow-sm bg-white'}`}
                    >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedTemplate === t.id ? 'bg-blue-200 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                            {t.icon === 'Phone' ? <Phone size={20} /> : <Bot size={20} />}
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm text-slate-900">{t.name}</h4>
                            <p className="text-xs text-slate-500 mt-1 line-clamp-2">{t.description}</p>
                        </div>
                        {selectedTemplate === t.id && (
                            <div className="absolute top-4 right-4 text-blue-600">
                                <CheckCircle2 size={18} />
                            </div>
                        )}
                    </div>
                ))}
                <div 
                    onClick={() => handleTemplateSelect('custom')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col gap-3 relative
                    ${selectedTemplate === 'custom'
                        ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500 shadow-md' 
                        : 'border-slate-200 hover:border-blue-300 hover:shadow-sm bg-white'}`}
                >
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-100 text-purple-600">
                        <Sparkles size={20} />
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-900">Custom Agent</h4>
                        <p className="text-xs text-slate-500 mt-1">Design from scratch</p>
                    </div>
                </div>
            </div>
        </section>

        {/* 2. Core Details */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-8">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">2</div>
                <h3 className="text-lg font-bold text-slate-900">Agent Configuration</h3>
            </div>
            
            {/* Top Row: Name, Type, Language */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Agent Name *</label>
                    <input 
                        type="text" 
                        required
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g. Sales Concierge"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Channel / Type</label>
                    <div className="flex rounded-lg border border-slate-200 p-1 bg-slate-50">
                        <button
                            type="button"
                            onClick={() => setFormData({...formData, type: 'chat'})}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium rounded-md transition-all ${formData.type === 'chat' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <MessageSquare size={14} /> Chat
                        </button>
                        <button
                            type="button"
                            onClick={() => setFormData({...formData, type: 'voice'})}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium rounded-md transition-all ${formData.type === 'voice' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Phone size={14} /> Voice
                        </button>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Primary Language</label>
                    <select 
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        value={formData.language}
                        onChange={e => setFormData({...formData, language: e.target.value})}
                    >
                        <option value="en">English (US)</option>
                        <option value="en-uk">English (UK)</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                    </select>
                </div>
            </div>

            {/* Goals */}
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <Target size={16} className="text-blue-500" /> 
                        Primary Goals
                    </label>
                    <button 
                        type="button"
                        onClick={() => handleAiRefine('goals')}
                        disabled={!formData.goals || refiningField === 'goals'}
                        className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50"
                    >
                        <Sparkles size={12} />
                        {refiningField === 'goals' ? 'Optimizing...' : 'AI Optimize'}
                    </button>
                </div>
                <textarea 
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] text-sm"
                    placeholder="What specific business outcomes should this agent achieve?"
                    value={formData.goals}
                    onChange={e => setFormData({...formData, goals: e.target.value})}
                />
            </div>

            {/* Evaluation Criteria (New) */}
            <div className="space-y-2">
                 <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <BarChart2 size={16} className="text-green-600" />
                        Success & Evaluation Criteria
                    </label>
                    <button 
                        type="button"
                        onClick={() => handleAiRefine('evaluation')}
                        disabled={!formData.evaluation || refiningField === 'evaluation'}
                        className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50"
                    >
                        <Sparkles size={12} />
                        {refiningField === 'evaluation' ? 'Defining...' : 'Suggest Metrics'}
                    </button>
                </div>
                <textarea 
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] text-sm"
                    placeholder="How do we know the agent is successful? (e.g. Conversion rate, CSAT > 4, Zero escalations)"
                    value={formData.evaluation}
                    onChange={e => setFormData({...formData, evaluation: e.target.value})}
                />
            </div>

            {/* Workflow */}
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <GitBranch size={16} className="text-orange-500" />
                        Intended Workflow
                    </label>
                    <button 
                        type="button"
                        onClick={() => handleAiRefine('workflow')}
                        disabled={!formData.workflow || refiningField === 'workflow'}
                        className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50"
                    >
                        <Sparkles size={12} />
                        {refiningField === 'workflow' ? 'Building Flow...' : 'Generate Steps'}
                    </button>
                </div>
                <textarea 
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[150px] text-sm font-mono bg-slate-50"
                    placeholder="Describe the conversation flow step-by-step.&#10;1. Agent greets user&#10;2. Agent asks for email..."
                    value={formData.workflow}
                    onChange={e => setFormData({...formData, workflow: e.target.value})}
                />
            </div>

            {/* Data Collection (New) */}
             <div className="space-y-2">
                 <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <Database size={16} className="text-indigo-500" />
                        Data Points to Collect
                    </label>
                    <button 
                        type="button"
                        onClick={() => handleAiRefine('dataPoints')}
                        disabled={!formData.dataPoints || refiningField === 'dataPoints'}
                        className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50"
                    >
                        <Sparkles size={12} />
                        {refiningField === 'dataPoints' ? 'Listing...' : 'Extract Entities'}
                    </button>
                </div>
                <textarea 
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] text-sm"
                    placeholder="List specific data points the agent needs to capture (e.g. Email, Order ID, Budget)."
                    value={formData.dataPoints}
                    onChange={e => setFormData({...formData, dataPoints: e.target.value})}
                />
            </div>

            {/* Requirements */}
            <div className="space-y-2">
                 <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        <FileText size={16} className="text-slate-500" />
                        Constraints & Requirements
                    </label>
                     <button 
                        type="button"
                        onClick={() => handleAiRefine('requirements')}
                        disabled={!formData.requirements || refiningField === 'requirements'}
                        className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50"
                    >
                        <Sparkles size={12} />
                        {refiningField === 'requirements' ? 'Refining...' : 'Refine with AI'}
                    </button>
                </div>
                <textarea 
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] text-sm"
                    placeholder="List specific behaviors, tone of voice, forbidden topics, or technical constraints."
                    value={formData.requirements}
                    onChange={e => setFormData({...formData, requirements: e.target.value})}
                />
            </div>
        </section>

        {/* 3. Knowledge Base */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">3</div>
                <h3 className="text-lg font-bold text-slate-900">Knowledge & Sources</h3>
            </div>
            
            <p className="text-sm text-slate-600">
                Attach files or select existing knowledge base items that this agent should be trained on.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Upload New */}
                <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Upload New Files</h4>
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="w-8 h-8 mb-2 text-slate-400" />
                            <p className="text-sm text-slate-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-slate-400">PDF, TXT, DOCX (MAX. 5MB)</p>
                        </div>
                        <input type="file" className="hidden" multiple onChange={handleFileUpload} />
                    </label>
                    {newUploads.length > 0 && (
                        <div className="mt-3 space-y-2">
                            {newUploads.map((file, idx) => (
                                <div key={idx} className="flex items-center justify-between text-sm bg-blue-50 p-2 rounded text-blue-700">
                                    <span className="truncate max-w-[200px]">{file.name}</span>
                                    <button 
                                        type="button"
                                        onClick={() => setNewUploads(prev => prev.filter((_, i) => i !== idx))}
                                        className="text-blue-500 hover:text-blue-700"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Select Existing */}
                <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Select Existing Knowledge</h4>
                    <div className="border border-slate-200 rounded-lg h-48 overflow-y-auto p-2 space-y-1">
                        {KNOWLEDGE_BASE.filter(k => k.clientId === currentClient?.id).length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-xs">
                                <FileText size={24} className="mb-2 opacity-50" />
                                No existing knowledge found
                            </div>
                        ) : (
                            KNOWLEDGE_BASE.filter(k => k.clientId === currentClient?.id).map(item => (
                                <div 
                                    key={item.id}
                                    onClick={() => toggleExistingFile(item.id)}
                                    className={`flex items-center gap-3 p-2 rounded-md cursor-pointer text-sm transition-colors border ${attachedFiles.includes(item.id) ? 'bg-blue-50 border-blue-200' : 'hover:bg-slate-50 border-transparent'}`}
                                >
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${attachedFiles.includes(item.id) ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-white'}`}>
                                        {attachedFiles.includes(item.id) && <CheckCircle2 size={12} className="text-white" />}
                                    </div>
                                    <File size={14} className="text-slate-400" />
                                    <span className="truncate flex-1 text-slate-700">{item.title}</span>
                                    <span className="text-xs text-slate-400 uppercase">{item.type}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </section>

        {/* 4. Timeline & Submit */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
             <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">4</div>
                <h3 className="text-lg font-bold text-slate-900">Timeline & Review</h3>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Desired Timeline</label>
                    <select 
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        value={formData.timeline}
                        onChange={e => setFormData({...formData, timeline: e.target.value})}
                    >
                        <option value="asap">As soon as possible (Standard)</option>
                        <option value="rush">Rush (Priority Support)</option>
                        <option value="week">Next Week</option>
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Additional Context</label>
                    <input 
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Any specific integrations or last notes?"
                        value={formData.additionalInfo}
                        onChange={e => setFormData({...formData, additionalInfo: e.target.value})}
                    />
                </div>
            </div>

            <div className="flex items-center justify-between pt-6 mt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 px-3 py-2 rounded-lg">
                    <Lightbulb size={14} className="text-yellow-500" />
                    <span>Our team typically reviews requests within 4 hours.</span>
                </div>
                <button 
                    type="submit" 
                    disabled={isLimitReached || !formData.name || !formData.goals}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                    {isLimitReached ? <Lock size={18} /> : <Send size={18} />}
                    {isLimitReached ? 'Upgrade to Request' : 'Submit Agent Request'}
                </button>
            </div>
        </section>
      </form>
    </div>
  );
};