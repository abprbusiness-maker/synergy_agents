

import { Agent, AgentTemplate, Conversation, KnowledgeItem, Metric, Client, SupportTicket, Notification, HitlItem, TopicCluster, Skill } from '../types';

export const CLIENTS: Client[] = [
  { 
    id: 'c1', 
    name: 'Acme Corp', 
    email: 'admin@acme.com', 
    plan: 'Pro', 
    status: 'active', 
    joinedAt: '2024-01-15', 
    agentCount: 2, 
    maxAgents: 5,
    onboardingComplete: true,
    industry: 'Retail',
    useCase: ['support', 'sales'],
    teamMembers: [
        { id: 'u1', name: 'Alice Admin', email: 'admin@acme.com', role: 'admin', status: 'active', lastActive: '2 mins ago' },
        { id: 'u2', name: 'Bob Editor', email: 'bob@acme.com', role: 'editor', status: 'active', lastActive: '1 day ago' },
        { id: 'u3', name: 'Charlie View', email: 'charlie@acme.com', role: 'viewer', status: 'invited' }
    ],
    installedSkills: ['shopify_lookup', 'google_calendar']
  },
  { 
    id: 'c2', 
    name: 'Stark Industries', 
    email: 'tony@stark.com', 
    plan: 'Enterprise', 
    status: 'active', 
    joinedAt: '2024-02-01', 
    agentCount: 1, 
    maxAgents: 20,
    onboardingComplete: true,
    industry: 'Technology',
    useCase: ['voice', 'internal'],
    teamMembers: [
        { id: 'u4', name: 'Tony Stark', email: 'tony@stark.com', role: 'admin', status: 'active', lastActive: 'Now' },
        { id: 'u5', name: 'Pepper Potts', email: 'pepper@stark.com', role: 'admin', status: 'active', lastActive: '1 hour ago' }
    ]
  },
  { 
    id: 'c3', 
    name: 'Wayne Enterprises', 
    email: 'bruce@wayne.com', 
    plan: 'Starter', 
    status: 'active', // Changed to active to test onboarding
    joinedAt: '2024-03-10', 
    agentCount: 0, 
    maxAgents: 1,
    onboardingComplete: false, // Flag for testing onboarding
    teamMembers: [
        { id: 'u6', name: 'Bruce Wayne', email: 'bruce@wayne.com', role: 'admin', status: 'active', lastActive: 'Last night' }
    ]
  },
];

export const SUPPORT_TICKETS: SupportTicket[] = [
    {
        id: 't1',
        clientId: 'c1',
        subject: 'Voice Agent Latency',
        type: 'agent_issue',
        priority: 'high',
        status: 'in_progress',
        createdAt: '2024-03-20 14:00',
        updatedAt: '2024-03-20 15:30',
        description: 'The Front Desk voice agent is taking over 3 seconds to respond.',
        relatedAgentId: '5'
    },
    {
        id: 't2',
        clientId: 'c1',
        subject: 'Billing Question for March',
        type: 'billing',
        priority: 'low',
        status: 'resolved',
        createdAt: '2024-03-15 09:00',
        updatedAt: '2024-03-16 10:00',
        description: 'Need clarification on the pro-rated amount for the new user seat.'
    },
    {
        id: 't3',
        clientId: 'c1',
        subject: 'Feature Request: WhatsApp Integration',
        type: 'feature_request',
        priority: 'medium',
        status: 'open',
        createdAt: '2024-03-21 08:45',
        updatedAt: '2024-03-21 08:45',
        description: 'We would love to deploy our chaser agent on WhatsApp.'
    }
];

export const TEMPLATES: AgentTemplate[] = [
  { id: 'gatekeeper', name: 'Gatekeeper', description: 'Qualify leads and route conversations', icon: 'Shield', capabilities: ['Lead Scoring', 'CRM Sync', 'Routing'] },
  { id: 'deflector', name: 'Deflector', description: 'Reduce support ticket volume', icon: 'LifeBuoy', capabilities: ['FAQ', 'Ticket Deflection', 'Escalation'] },
  { id: 'receptionist', name: 'Voice Receptionist', description: 'Handle inbound calls and routing', icon: 'Phone', capabilities: ['Voice Activity Detection', 'SIP Trunking', 'Transcription'] },
  { id: 'librarian', name: 'Librarian', description: 'Internal knowledge retrieval', icon: 'Library', capabilities: ['Semantic Search', 'Citations', 'Summarization'] },
  { id: 'chaser', name: 'Chaser', description: 'Follow-up and re-engagement', icon: 'Activity', capabilities: ['Outbound', 'Scheduling', 'Reminders'] },
  { id: 'formfiller', name: 'Form Filler', description: 'Structured data collection', icon: 'FileText', capabilities: ['Validation', 'Data Extraction', 'Export'] },
];

export const AGENTS: Agent[] = [
  { 
    id: '1', 
    clientId: 'c1', 
    name: 'Sales Qualifier Alpha', 
    prefixId: 'SQ-01',
    description: 'Main website lead qualification bot', 
    type: 'chat', 
    status: 'active', 
    templateId: 'gatekeeper', 
    avatar: 'https://picsum.photos/200/200?random=1', 
    lastActive: '2 min ago', 
    conversations: 1240, 
    avgResponseTime: 1.2,
    welcomeMessage: "Hi there! I'm your virtual sales assistant. How can I help you find the right solution today?",
    fallbackMessage: "I'm not sure I understood that. Could you please clarify if you are looking for pricing or product features?",
    goals: 'Qualify incoming leads and schedule meetings for high-value prospects.',
    systemPrompt: 'You are an expert sales assistant. Be polite and professional.',
    guardrails: ['Do not discuss competitors', 'Do not offer discounts > 20%', 'Do not promise specific implementation dates'],
    dailyBudget: 50.00,
    currentDailySpend: 12.45,
    handoffRules: [
        { id: 'h1', intent: 'tech_support', targetAgentId: '2', targetAgentName: 'Support Helper', description: 'Route technical issues to Support' }
    ],
    evaluationMetrics: [
      { id: 'em1', name: 'Booking Success', type: 'binary', weight: 50, guidance: 'Did the agent successfully book a meeting link?', successCriteria: 'User clicked the calendar link' },
      { id: 'em2', name: 'Budget Identification', type: 'binary', weight: 30, guidance: 'Did the agent extract the budget range?', successCriteria: 'Budget field is populated' }
    ],
    dataCollectionPoints: [
      { id: 'dp1', name: 'Customer Name', type: 'string', required: true, description: 'Full name of the prospect', collectionContext: 'Introduction', validationRules: 'Two words minimum', exampleValues: 'John Doe' },
      { id: 'dp2', name: 'Budget Range', type: 'selection', required: true, description: 'Monthly budget for software', collectionContext: 'Qualification phase', validationRules: 'Must match a tier', exampleValues: '<$1k, $1-5k, $5k+' }
    ],
    tools: [
        {
            id: 't1',
            name: 'HubSpot Lead Sync',
            type: 'CRM',
            description: 'Push qualified leads directly to HubSpot CRM contacts.',
            method: 'POST',
            url: 'https://api.hubapi.com/crm/v3/objects/contacts',
            headers: [{ key: 'Authorization', value: 'Bearer (Hidden)' }, { key: 'Content-Type', value: 'application/json' }],
            goals: ['Sync new contacts', 'Update deal stage'],
        }
    ],
    version: 3,
    versionHistory: [
        {
            id: 'v1',
            version: 1,
            createdAt: '2024-01-15 10:00 AM',
            author: 'System Admin',
            changeLog: 'Initial deployment based on Gatekeeper template.',
            config: {
                name: 'Sales Bot',
                systemPrompt: 'You are a sales bot.',
                welcomeMessage: 'Hi, how can I help?',
                fallbackMessage: 'Sorry, say again?',
                guardrails: []
            }
        },
        {
            id: 'v2',
            version: 2,
            createdAt: '2024-02-10 02:30 PM',
            author: 'Jane Doe',
            changeLog: 'Updated system prompt and added discount guardrail.',
            config: {
                name: 'Sales Qualifier Alpha',
                systemPrompt: 'You are an expert sales assistant. Be polite and professional.',
                welcomeMessage: 'Hi there! I\'m your virtual sales assistant.',
                fallbackMessage: 'I didn\'t catch that.',
                guardrails: ['Do not offer discounts > 20%']
            }
        },
        {
            id: 'v3',
            version: 3,
            createdAt: '2024-03-20 09:15 AM',
            author: 'Jane Doe',
            changeLog: 'Added competitor guardrail and refined welcome message.',
            config: {
                name: 'Sales Qualifier Alpha',
                systemPrompt: 'You are an expert assistant...', // Simplified for mock
                welcomeMessage: "Hi there! I'm your virtual sales assistant. How can I help you find the right solution today?",
                fallbackMessage: "I'm not sure I understood that. Could you please clarify if you are looking for pricing or product features?",
                guardrails: ['Do not discuss competitors', 'Do not offer discounts > 20%', 'Do not promise specific implementation dates']
            }
        }
    ]
  },
  { 
    id: '2', 
    clientId: 'c1', 
    name: 'Support Helper', 
    prefixId: 'SUP-01',
    description: 'Tier 1 support deflection', 
    type: 'chat', 
    status: 'active', 
    templateId: 'deflector', 
    avatar: 'https://picsum.photos/200/200?random=2', 
    lastActive: '5 min ago', 
    conversations: 854, 
    avgResponseTime: 0.8,
    welcomeMessage: "Hello! I'm the support bot. Describe your issue and I'll do my best to solve it immediately.",
    fallbackMessage: "I didn't get that. You can ask me about billing, login issues, or technical support.",
    goals: 'Resolve common FAQ inquiries without human intervention.',
    systemPrompt: "You are a helpful support bot.",
    guardrails: [],
    dailyBudget: 30.00,
    currentDailySpend: 28.50,
    evaluationMetrics: [
      { id: 'em3', name: 'Sentiment Analysis', type: 'scale_1_5', weight: 40, guidance: 'Rate user sentiment at end of chat', successCriteria: 'Score > 4' }
    ],
    dataCollectionPoints: [
      { id: 'dp3', name: 'Issue Category', type: 'selection', required: true, description: 'Category of the problem', collectionContext: 'Start of chat', validationRules: 'Matches KB categories', exampleValues: 'Billing, Tech Support, Login' }
    ],
    version: 1,
    versionHistory: []
  },
  { 
    id: '3', 
    clientId: 'c1', 
    name: 'Internal Wiki Bot', 
    prefixId: 'HR-01',
    description: 'HR and Tech policy search', 
    type: 'chat', 
    status: 'testing', 
    templateId: 'librarian', 
    avatar: 'https://picsum.photos/200/200?random=3', 
    lastActive: '1 hour ago', 
    conversations: 56, 
    avgResponseTime: 2.1,
    welcomeMessage: "Hi! Search the internal knowledge base for any HR or Tech policy.",
    fallbackMessage: "Sorry, I couldn't find a document matching that query. Please try different keywords.",
    goals: 'Provide accurate policy information to employees.',
    systemPrompt: "You are a knowledgeable internal assistant.",
    guardrails: ['Do not share salary info', 'Do not share PII'],
    evaluationMetrics: [],
    dataCollectionPoints: [],
    version: 1,
    versionHistory: []
  },
  { 
    id: '4', 
    clientId: 'c2', 
    name: 'Cart Recovery Voice', 
    description: 'Outbound calls for abandoned carts', 
    type: 'voice', 
    status: 'inactive', 
    templateId: 'chaser', 
    avatar: 'https://picsum.photos/200/200?random=4', 
    lastActive: '2 days ago', 
    conversations: 120, 
    avgResponseTime: 0.5,
    welcomeMessage: "Hi, this is Alex from Acme Store. I noticed you left some items in your cart. Can I help you complete your order?",
    fallbackMessage: "Sorry, I'm having trouble hearing you. Could you repeat that?",
    goals: 'Recover abandoned carts via friendly phone reminders.',
    systemPrompt: 'You are Alex, a friendly sales assistant.',
    guardrails: [],
    evaluationMetrics: [],
    dataCollectionPoints: [],
    version: 1,
    versionHistory: []
  },
  { 
    id: '5', 
    clientId: 'c2', 
    name: 'Front Desk Voice AI', 
    description: 'Inbound receptionist for HQ', 
    type: 'voice', 
    status: 'active', 
    templateId: 'receptionist', 
    avatar: 'https://picsum.photos/200/200?random=5', 
    lastActive: 'Just now', 
    conversations: 2450, 
    avgResponseTime: 0.3,
    welcomeMessage: "Thank you for calling Stark Industries. How can I direct your call?",
    fallbackMessage: "I apologize, but I didn't quite catch that. Who are you trying to reach?",
    goals: 'Answer inbound calls immediately, classify intent, and transfer to appropriate department or take a message.',
    systemPrompt: 'You are a professional receptionist.',
    guardrails: [],
    evaluationMetrics: [],
    dataCollectionPoints: [],
    version: 1,
    versionHistory: []
  }
];

export const KNOWLEDGE_BASE: KnowledgeItem[] = [
  { id: '1', clientId: 'c1', title: 'Product Manual 2024.pdf', type: 'pdf', status: 'indexed', size: '2.4 MB', tags: ['product', 'manual'], updatedAt: '2024-03-15' },
  { id: '2', clientId: 'c1', title: 'Pricing Tiers', type: 'url', status: 'indexed', size: '15 KB', tags: ['sales', 'pricing'], updatedAt: '2024-03-20' },
  { id: '3', clientId: 'c1', title: 'Return Policy', type: 'manual', status: 'indexed', size: '2 KB', tags: ['support', 'policy'], updatedAt: '2024-03-10' },
  { id: '4', clientId: 'c1', title: 'API Documentation v2', type: 'url', status: 'processing', size: '-', tags: ['technical', 'api'], updatedAt: 'Just now' },
  { id: '5', clientId: 'c1', title: 'Company Guidelines.docx', type: 'docx', status: 'indexed', size: '1.1 MB', tags: ['hr', 'internal'], updatedAt: '2024-01-10' }
];

export const METRICS: Metric[] = [
  { label: 'Total Conversations', value: '12,450', change: 12.5, trend: 'up' },
  { label: 'Avg Resolution Time', value: '2m 14s', change: -8.3, trend: 'down' }, // down is good for time
  { label: 'Est. Cost Savings', value: '$14,200', change: 24.1, trend: 'up' },
  { label: 'Active Agents', value: '3', change: 0, trend: 'neutral' },
];

export const RECENT_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    agentId: '1',
    agentName: 'Sales Qualifier Alpha',
    customerName: 'Alice Freeman',
    status: 'active',
    startTime: '10:42 AM',
    messages: [
      { id: 'm1', role: 'user', content: 'Hi, I need pricing for enterprise.', timestamp: '10:42 AM' },
      { id: 'm2', role: 'agent', content: 'I can help with that. How many seats are you looking for?', timestamp: '10:42 AM' }
    ]
  },
  {
    id: 'c2',
    agentId: '2',
    agentName: 'Support Helper',
    customerName: 'Bob Smith',
    status: 'closed',
    startTime: '09:15 AM',
    messages: []
  },
  {
    id: 'c3',
    agentId: '1',
    agentName: 'Sales Qualifier Alpha',
    customerName: 'Charlie Davis',
    status: 'escalated',
    startTime: 'Yesterday',
    messages: []
  }
];

export const NOTIFICATIONS: Notification[] = [
    { id: 'n1', title: 'Agent Deployment', message: 'Sales Qualifier Alpha was successfully deployed.', time: '2 mins ago', read: false, type: 'success' },
    { id: 'n2', title: 'Knowledge Base', message: 'Product Manual 2024.pdf has finished indexing.', time: '1 hour ago', read: false, type: 'info' },
    { id: 'n3', title: 'Alert', message: 'High volume of escalated chats detected for Support Helper.', time: '3 hours ago', read: true, type: 'alert' }
];

export const SKILLS: Skill[] = [
    { id: 'shopify_lookup', name: 'Shopify Order Lookup', description: 'Check order status, refund items, and view customer history directly from Shopify.', category: 'Integration', icon: 'ShoppingBag', provider: 'Shopify', installed: true },
    { id: 'google_calendar', name: 'Google Calendar', description: 'Check availability and book appointments on Google Calendar.', category: 'Integration', icon: 'Calendar', provider: 'Google', installed: true },
    { id: 'wikipedia_search', name: 'Wikipedia Search', description: 'Search Wikipedia for general knowledge queries to augment internal data.', category: 'Capabilities', icon: 'Globe', provider: 'Wikimedia', installed: false },
    { id: 'pii_redaction', name: 'PII Redaction Shield', description: 'Automatically detect and redact sensitive data (SSN, Credit Cards) from logs.', category: 'Compliance', icon: 'Shield', provider: 'Synergy', installed: false },
    { id: 'salesforce_crm', name: 'Salesforce CRM', description: 'Create leads and update opportunities in Salesforce.', category: 'Integration', icon: 'Cloud', provider: 'Salesforce', installed: false },
    { id: 'sentiment_analysis', name: 'Advanced Sentiment', description: 'Real-time emotional analysis to detect anger or frustration.', category: 'Capabilities', icon: 'Heart', provider: 'Hume AI', installed: false }
];

export const TOPIC_CLUSTERS: TopicCluster[] = [
    { id: 'tc1', topic: 'Refund Requests', volume: 342, sentiment: 0.3, change: 12 },
    { id: 'tc2', topic: 'Login Issues', volume: 156, sentiment: 0.4, change: -5 },
    { id: 'tc3', topic: 'Pricing Inquiries', volume: 120, sentiment: 0.7, change: 24 },
    { id: 'tc4', topic: 'Feature Requests', volume: 85, sentiment: 0.8, change: 2 },
    { id: 'tc5', topic: 'API Documentation', volume: 64, sentiment: 0.5, change: 0 }
];

export const HITL_QUEUE: HitlItem[] = [
    { 
        id: 'h1', 
        agentId: '1', 
        agentName: 'Sales Qualifier Alpha', 
        conversationId: 'c102', 
        customerName: 'Mega Corp Ltd', 
        lastUserMessage: "Can we get a 25% discount if we sign a 3-year contract today?", 
        suggestedResponse: "I can offer you a 25% discount for a 3-year commitment. Shall I send the contract?", 
        confidenceScore: 0.45, // Low confidence because guardrail warns about >20% discount
        timestamp: '2 mins ago', 
        status: 'pending' 
    },
    { 
        id: 'h2', 
        agentId: '2', 
        agentName: 'Support Helper', 
        conversationId: 'c105', 
        customerName: 'Jane Doe', 
        lastUserMessage: "My server crashed and I lost all data. Is there a backup?", 
        suggestedResponse: "I'm sorry to hear that. Our backups run daily. I can try to restore from yesterday.", 
        confidenceScore: 0.60, 
        timestamp: '15 mins ago', 
        status: 'pending' 
    }
];
