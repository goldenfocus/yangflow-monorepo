import type { inferAsyncReturnType } from '@trpc/server'
import type { CreateExpressContextOptions } from '@trpc/server/adapters/express'

// Extend this based on your database and auth setup
type User = {
  id: string
  email: string
  name?: string
  avatar?: string
}

type OrganizationMember = {
  id: string
  organizationId: string
  role: 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'
  organization: {
    id: string
    name: string
    slug: string
  }
}

export type Context = {
  user: User | null
  membership: OrganizationMember | null
  organization: { id: string; name: string; slug: string } | null
}

// This function will be called for each request
export const createContext = async ({ req, res }: CreateExpressContextOptions): Promise<Context> => {
  // TODO: Implement actual auth logic here
  // 1. Extract token from Authorization header or cookies
  // 2. Verify JWT and get user
  // 3. If organizationId is provided, fetch membership
  
  return {
    user: null,
    membership: null,
    organization: null,
  }
}

export type ContextType = inferAsyncReturnType<typeof createContext>