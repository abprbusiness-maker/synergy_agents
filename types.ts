
export type AgentStatus = 'active' | 'inactive' | 'testing' | 'draft';

export interface Client {
  id: string;
  name: string;
  email: string;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  status: 'active' | 'inactive' | 'trial';
  joinedAt: string;
  agentCount: number;
  maxAgents: number;
  onboardingComplete: boolean;
  industry?: string;
  useCase?: string[];
  teamMembers?: TeamMember[];
  successMetric?: string;
  agentTypePreference?: string;
  installedSkills?: string[]; // Array of Skill IDs
}

export interface TeamMember {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'editor' | 'viewer' | 'super_admin' | 'client_admin';
    status: 'active' | 'invited';
    lastActive?: string;
}

export interface Agent {
  id: string;
  clientId: string;
  name: string;
  prefixId?: string; // e.g. SUP-01
  description: string;
  type: 'chat' | 'voice';
  status: AgentStatus;
  templateId: string;
  avatar: string;
  lastActive: string;
  conversations: number;
  avgResponseTime: number;
  systemPrompt: string;
  welcomeMessage: string;
  fallbackMessage: string;
  goals: string;
  guardrails: string[];
  dailyBudget?: number;
  currentDailySpend?: number;
  handoffRules?: HandoffRule[];
  terminationCondition?: string; // New field: When to end conversation
  evaluationMetrics?: EvaluationMetric[]; // New field
  dataCollectionPoints?: DataCollectionPoint[]; // New field
  tools?: ToolIntegration[]; // New field
  version: number;
  versionHistory: AgentVersion[];
}

export interface HandoffRule {
    id: string;
    intent: string;
    targetAgentId: string;
    targetAgentName?: string;
    description: string;
    confidenceThreshold?: number; // New field: 0.0 to 1.0
}

export interface ToolIntegration {
    id: string;
    name: string;
    type: ToolType;
    description: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    url: string;
    headers: ToolHeader[];
    authType?: 'none' | 'api_key' | 'oauth';
    apiKey?: string; // Stored securely in real app
    authUrl?: string; // For OAuth
    goals: string[];
}

export interface ToolHeader {
    key: string;
    value: string;
}

export type ToolType = 'Webhook' | 'CRM' | 'Calendar' | 'Email' | 'Database' | 'Other';

export interface EvaluationMetric {
    id: string;
    name: string;
    type: 'binary' | 'scale_1_5' | 'text';
    weight: number; // 0-100
    guidance: string;
    successCriteria: string;
}

export interface DataCollectionPoint {
    id: string;
    name: string;
    type: 'string' | 'number' | 'date' | 'email' | 'selection' | 'boolean';
    required: boolean;
    description: string; // For the LLM
    collectionContext: string; // When to collect it
    validationRules: string;
    exampleValues: string;
}

export interface AgentVersion {
    id: string;
    version: number;
    createdAt: string;
    author: string;
    changeLog: string;
    config: AgentConfigSnapshot;
}

export interface AgentConfigSnapshot {
    name: string;
    systemPrompt: string;
    welcomeMessage: string;
    fallbackMessage: string;
    guardrails: string[];
}

export interface AgentTemplate {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  capabilities: string[];
}

export interface Conversation {
  id: string;
  agentId: string;
  agentName: string;
  customerName: string;
  status: 'active' | 'closed' | 'escalated' | 'pending';
  startTime: string;
  messages: Message[];
}

export interface Message {
  id: string;
  role: 'user' | 'agent' | 'system';
  content: string;
  timestamp: string;
}

export interface KnowledgeItem {
    id: string;
    clientId: string;
    title: string;
    type: 'pdf' | 'url' | 'docx' | 'txt' | 'manual';
    status: 'indexed' | 'processing' | 'error';
    size: string;
    tags: string[];
    updatedAt: string;
}

export interface Metric {
    label: string;
    value: string;
    change: number;
    trend: 'up' | 'down' | 'neutral';
}

export interface SupportTicket {
    id: string;
    clientId: string;
    subject: string;
    type: 'agent_issue' | 'billing' | 'feature_request' | 'bug' | 'conversation_review';
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    createdAt: string;
    updatedAt: string;
    description: string;
    relatedAgentId?: string;
    relatedConversationId?: string;
}

export interface Notification {
    id: string;
    title: string;
    message: string;
    time: string;
    read: boolean;
    type: 'info' | 'success' | 'warning' | 'alert';
}

export interface Skill {
    id: string;
    name: string;
    description: string;
    category: 'Integration' | 'Capabilities' | 'Compliance' | 'Industry';
    icon: string;
    provider: string;
    installed: boolean;
}

export interface TopicCluster {
    id: string;
    topic: string;
    volume: number;
    sentiment: number; // 0 to 1
    change: number; // percentage
}

export interface HitlItem {
    id: string;
    agentId: string;
    agentName: string;
    conversationId: string;
    customerName: string;
    lastUserMessage: string;
    suggestedResponse: string;
    confidenceScore: number;
    timestamp: string;
    status: 'pending' | 'approved' | 'rejected' | 'edited';
}
