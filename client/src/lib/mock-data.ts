export interface License {
  id: string;
  status: 'active' | 'revoked' | 'expired' | 'pending';
  productId: string;
  productName: string;
  productType: 'ai-app' | 'api' | 'agent' | 'source-code';
  subscriberId: string;
  subscriberEmail: string;
  apiKey: string;
  createdAt: string;
  expiresAt: string;
  lastValidated: string;
  executionCount: number;
  tier: 'starter' | 'pro' | 'enterprise';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  type: 'ai-app' | 'api' | 'agent' | 'source-code';
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  pricing: {
    starter: number;
    pro: number;
    enterprise: number;
  };
  stats: {
    subscribers: number;
    executions: number;
    revenue: number;
    rating: number;
  };
  tags: string[];
  featured: boolean;
  repoUrl?: string;
  status: 'active' | 'draft' | 'suspended';
}

export interface Creator {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  verified: boolean;
  stripeConnected: boolean;
  products: number;
  totalRevenue: number;
  totalSubscribers: number;
  joinedAt: string;
}

export interface Subscription {
  id: string;
  productId: string;
  productName: string;
  tier: 'starter' | 'pro' | 'enterprise';
  status: 'active' | 'past_due' | 'cancelled' | 'paused';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  amount: number;
  licenseId: string;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  maskedKey: string;
  productId: string;
  productName: string;
  createdAt: string;
  lastUsed: string;
  requestCount: number;
  rateLimit: number;
  status: 'active' | 'revoked';
}

export const mockProducts: Product[] = [
  {
    id: 'prod_1',
    name: 'GPT-Vision Analyzer',
    description: 'Production-ready vision AI for document processing, OCR, and image analysis. Enterprise-grade accuracy with sub-second response times.',
    type: 'ai-app',
    creatorId: 'creator_1',
    creatorName: 'Neural Labs',
    creatorAvatar: 'NL',
    pricing: { starter: 29, pro: 99, enterprise: 299 },
    stats: { subscribers: 1247, executions: 89432, revenue: 47250, rating: 4.9 },
    tags: ['vision', 'ocr', 'document-ai', 'enterprise'],
    featured: true,
    status: 'active',
  },
  {
    id: 'prod_2',
    name: 'Agent Orchestrator SDK',
    description: 'Multi-agent coordination framework for building autonomous AI systems. Handles task decomposition, memory, and inter-agent communication.',
    type: 'agent',
    creatorId: 'creator_2',
    creatorName: 'AutoPilot AI',
    creatorAvatar: 'AP',
    pricing: { starter: 49, pro: 149, enterprise: 499 },
    stats: { subscribers: 823, executions: 156780, revenue: 82400, rating: 4.8 },
    tags: ['agents', 'orchestration', 'multi-agent', 'sdk'],
    featured: true,
    status: 'active',
  },
  {
    id: 'prod_3',
    name: 'LLM Gateway API',
    description: 'Unified API for 50+ LLM providers with automatic failover, caching, and cost optimization. Drop-in replacement for OpenAI SDK.',
    type: 'api',
    creatorId: 'creator_3',
    creatorName: 'Gateway Systems',
    creatorAvatar: 'GS',
    pricing: { starter: 19, pro: 79, enterprise: 249 },
    stats: { subscribers: 3421, executions: 2340000, revenue: 124000, rating: 4.7 },
    tags: ['llm', 'api', 'gateway', 'multi-provider'],
    featured: true,
    status: 'active',
  },
  {
    id: 'prod_4',
    name: 'RAG Pipeline Framework',
    description: 'Complete RAG implementation with vector store integration, chunking strategies, and retrieval optimization. Private source code access.',
    type: 'source-code',
    creatorId: 'creator_4',
    creatorName: 'Vector Works',
    creatorAvatar: 'VW',
    pricing: { starter: 99, pro: 299, enterprise: 799 },
    stats: { subscribers: 412, executions: 0, revenue: 67000, rating: 4.9 },
    tags: ['rag', 'embeddings', 'source-code', 'framework'],
    featured: false,
    repoUrl: 'github.com/vectorworks/rag-pipeline',
    status: 'active',
  },
  {
    id: 'prod_5',
    name: 'Voice Clone Studio',
    description: 'Zero-shot voice cloning with emotion control. Generate natural speech from 3 seconds of reference audio.',
    type: 'ai-app',
    creatorId: 'creator_5',
    creatorName: 'SynthVoice',
    creatorAvatar: 'SV',
    pricing: { starter: 39, pro: 119, enterprise: 399 },
    stats: { subscribers: 678, executions: 45000, revenue: 38000, rating: 4.6 },
    tags: ['voice', 'tts', 'clone', 'audio'],
    featured: false,
    status: 'active',
  },
  {
    id: 'prod_6',
    name: 'Code Review Agent',
    description: 'Autonomous code review agent that integrates with GitHub PRs. Catches bugs, suggests improvements, enforces style.',
    type: 'agent',
    creatorId: 'creator_6',
    creatorName: 'DevBot Inc',
    creatorAvatar: 'DB',
    pricing: { starter: 29, pro: 89, enterprise: 249 },
    stats: { subscribers: 1890, executions: 234000, revenue: 56000, rating: 4.8 },
    tags: ['code-review', 'github', 'automation', 'devtools'],
    featured: false,
    status: 'active',
  },
];

export const mockLicenses: License[] = [
  {
    id: 'lic_1',
    status: 'active',
    productId: 'prod_1',
    productName: 'GPT-Vision Analyzer',
    productType: 'ai-app',
    subscriberId: 'user_1',
    subscriberEmail: 'dev@acmecorp.com',
    apiKey: 'lf_live_abc123def456ghi789',
    createdAt: '2024-01-15T10:00:00Z',
    expiresAt: '2025-01-15T10:00:00Z',
    lastValidated: '2024-01-13T14:32:00Z',
    executionCount: 12450,
    tier: 'pro',
  },
  {
    id: 'lic_2',
    status: 'active',
    productId: 'prod_3',
    productName: 'LLM Gateway API',
    productType: 'api',
    subscriberId: 'user_1',
    subscriberEmail: 'dev@acmecorp.com',
    apiKey: 'lf_live_xyz789abc123def456',
    createdAt: '2024-02-01T09:00:00Z',
    expiresAt: '2025-02-01T09:00:00Z',
    lastValidated: '2024-01-13T14:35:00Z',
    executionCount: 89234,
    tier: 'enterprise',
  },
  {
    id: 'lic_3',
    status: 'revoked',
    productId: 'prod_2',
    productName: 'Agent Orchestrator SDK',
    productType: 'agent',
    subscriberId: 'user_2',
    subscriberEmail: 'team@startup.io',
    apiKey: 'lf_live_revoked_key',
    createdAt: '2023-11-01T08:00:00Z',
    expiresAt: '2024-11-01T08:00:00Z',
    lastValidated: '2024-01-10T11:00:00Z',
    executionCount: 5420,
    tier: 'starter',
  },
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub_1',
    productId: 'prod_1',
    productName: 'GPT-Vision Analyzer',
    tier: 'pro',
    status: 'active',
    currentPeriodStart: '2024-01-01T00:00:00Z',
    currentPeriodEnd: '2024-02-01T00:00:00Z',
    amount: 99,
    licenseId: 'lic_1',
  },
  {
    id: 'sub_2',
    productId: 'prod_3',
    productName: 'LLM Gateway API',
    tier: 'enterprise',
    status: 'active',
    currentPeriodStart: '2024-01-01T00:00:00Z',
    currentPeriodEnd: '2024-02-01T00:00:00Z',
    amount: 249,
    licenseId: 'lic_2',
  },
];

export const mockApiKeys: ApiKey[] = [
  {
    id: 'key_1',
    name: 'Production',
    key: 'lf_live_abc123def456ghi789',
    maskedKey: 'lf_live_abc...789',
    productId: 'prod_1',
    productName: 'GPT-Vision Analyzer',
    createdAt: '2024-01-15T10:00:00Z',
    lastUsed: '2024-01-13T14:32:00Z',
    requestCount: 12450,
    rateLimit: 1000,
    status: 'active',
  },
  {
    id: 'key_2',
    name: 'Development',
    key: 'lf_test_dev123test456key789',
    maskedKey: 'lf_test_dev...789',
    productId: 'prod_1',
    productName: 'GPT-Vision Analyzer',
    createdAt: '2024-01-16T11:00:00Z',
    lastUsed: '2024-01-12T09:15:00Z',
    requestCount: 342,
    rateLimit: 100,
    status: 'active',
  },
  {
    id: 'key_3',
    name: 'Gateway Production',
    key: 'lf_live_xyz789abc123def456',
    maskedKey: 'lf_live_xyz...456',
    productId: 'prod_3',
    productName: 'LLM Gateway API',
    createdAt: '2024-02-01T09:00:00Z',
    lastUsed: '2024-01-13T14:35:00Z',
    requestCount: 89234,
    rateLimit: 10000,
    status: 'active',
  },
];

export const mockCreator: Creator = {
  id: 'creator_1',
  name: 'Neural Labs',
  email: 'team@neurallabs.ai',
  avatar: 'NL',
  bio: 'Building production-grade AI infrastructure for the next generation of applications.',
  verified: true,
  stripeConnected: true,
  products: 3,
  totalRevenue: 127450,
  totalSubscribers: 2847,
  joinedAt: '2023-06-15T00:00:00Z',
};

export const mockRevenueData = [
  { month: 'Aug', revenue: 12400, subscriptions: 145 },
  { month: 'Sep', revenue: 18200, subscriptions: 189 },
  { month: 'Oct', revenue: 24800, subscriptions: 234 },
  { month: 'Nov', revenue: 32100, subscriptions: 312 },
  { month: 'Dec', revenue: 41200, subscriptions: 398 },
  { month: 'Jan', revenue: 47250, subscriptions: 456 },
];

export const mockExecutionData = [
  { date: '01/07', executions: 12400 },
  { date: '01/08', executions: 14200 },
  { date: '01/09', executions: 11800 },
  { date: '01/10', executions: 15600 },
  { date: '01/11', executions: 18900 },
  { date: '01/12', executions: 16400 },
  { date: '01/13', executions: 19200 },
];

export function getTypeIcon(type: Product['type']) {
  switch (type) {
    case 'ai-app': return 'Cpu';
    case 'api': return 'Plug';
    case 'agent': return 'Bot';
    case 'source-code': return 'Code';
  }
}

export function getTypeLabel(type: Product['type']) {
  switch (type) {
    case 'ai-app': return 'AI App';
    case 'api': return 'API';
    case 'agent': return 'Agent';
    case 'source-code': return 'Source Code';
  }
}

export function getStatusColor(status: string) {
  switch (status) {
    case 'active': return 'text-success';
    case 'revoked': return 'text-destructive';
    case 'expired': return 'text-warning';
    case 'pending': return 'text-muted-foreground';
    case 'past_due': return 'text-warning';
    case 'cancelled': return 'text-destructive';
    case 'paused': return 'text-muted-foreground';
    default: return 'text-muted-foreground';
  }
}
