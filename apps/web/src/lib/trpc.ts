import { createTRPCReact } from '@yangflow/trpc'
import type { AppRouter } from '@yangflow/trpc/server/routers'

// Create the tRPC React hooks
export const trpc = createTRPCReact<AppRouter>()