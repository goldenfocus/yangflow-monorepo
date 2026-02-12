// Common types shared between frontend and backend

// User types
export interface User {
  id: string
  email: string
  name?: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface UserWithMemberships extends User {
  memberships: OrganizationMember[]
}

// Organization types
export interface Organization {
  id: string
  name: string
  slug: string
  subdomain: string
  settings: Record<string, unknown>
  subscription?: Subscription
  stripeCustomerId?: string
  createdAt: Date
  updatedAt: Date
}

export type OrganizationRole = 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'

export interface OrganizationMember {
  id: string
  organizationId: string
  organization?: Organization
  userId: string
  user?: User
  role: OrganizationRole
  joinedAt: Date
}

// Project types
export interface Project {
  id: string
  organizationId: string
  organization?: Organization
  name: string
  description?: string
  color?: string
  createdById: string
  createdBy?: User
  isArchived: boolean
  createdAt: Date
  updatedAt: Date
}

// Workflow types
export interface Workflow {
  id: string
  organizationId: string
  organization?: Organization
  projectId: string
  project?: Project
  name: string
  description?: string
  definition: WorkflowDefinition
  isActive: boolean
  version: number
  createdAt: Date
  updatedAt: Date
}

export interface WorkflowDefinition {
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
}

export interface WorkflowNode {
  id: string
  type: string
  position: { x: number; y: number }
  data: Record<string, unknown>
}

export interface WorkflowEdge {
  id: string
  source: string
  target: string
  type?: string
}

// Task types
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export interface Task {
  id: string
  projectId: string
  project?: Project
  workflowId?: string
  workflow?: Workflow
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assignedToId?: string
  assignedTo?: User
  createdById: string
  createdBy?: User
  dueDate?: Date
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
}

// Subscription types
export type SubscriptionTier = 'FREE' | 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE'
export type SubscriptionStatus = 'ACTIVE' | 'CANCELED' | 'PAST_DUE' | 'UNPAID' | 'INCOMPLETE' | 'INCOMPLETE_EXPIRED' | 'TRIALING'

export interface Subscription {
  id: string
  organizationId: string
  organization?: Organization
  tier: SubscriptionTier
  status: SubscriptionStatus
  stripeSubscriptionId?: string
  stripePriceId?: string
  stripeProductId?: string
  currentPeriodStart?: Date
  currentPeriodEnd?: Date
  cancelAtPeriodEnd: boolean
  maxProjects: number
  maxWorkflows: number
  maxMembers: number
  maxStorage: number
  apiRequestLimit: number
  createdAt: Date
  updatedAt: Date
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

// Auth types
export interface AuthToken {
  userId: string
  email: string
  iat: number
  exp: number
}

export interface LoginResponse {
  user: User
  token: string
}

// View types
export type ViewType = 'list' | 'board' | 'dashboard' | 'team'

export interface ViewState {
  currentView: ViewType
  filters: {
    status?: TaskStatus[]
    priority?: TaskPriority[]
    assignee?: string[]
    search?: string
  }
  sorting: {
    field: 'title' | 'status' | 'priority' | 'dueDate' | 'createdAt'
    direction: 'asc' | 'desc'
  }
}

// Environment variables schema
export const ENV_SCHEMA = {
  DATABASE_URL: (v: string) => v.length > 0,
  JWT_SECRET: (v: string) => v.length >= 32,
  NODE_ENV: (v: string) => ['development', 'production', 'test'].includes(v),
  API_PORT: (v: string) => !isNaN(parseInt(v)),
  WEB_URL: (v: string) => v.startsWith('http'),
  API_URL: (v: string) => v.startsWith('http'),
} as const;

// Helper function to validate environment variables
export function validateEnv<T extends Record<string, unknown>>(
  env: Record<string, unknown>,
  schema: Record<keyof T, (v: unknown) => boolean>
): { success: boolean; errors: string[] } {
  const errors: string[] = [];
  for (const [key, validator] of Object.entries(schema)) {
    if (!(env[key] && validator(env[key]))) {
      errors.push(`Invalid or missing ${key}`);
    }
  }
  return { success: errors.length === 0, errors };
}