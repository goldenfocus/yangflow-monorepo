// Server-side exports (for the API)
export { initTRPC, router, publicProcedure, protectedProcedure, orgMemberProcedure, orgAdminProcedure } from './server/trpc'
export type { Context } from './server/context'
export type { AppRouter } from './server/routers'

// Client-side exports (for the frontend)
export { createTRPCClient, createTRPCReact } from './client'
export type { TRPCClient } from './client'

// Shared superjson transformer
export { transformer } from './transformer'