import type { router as userRouter } from './user'
import type { router as organizationRouter } from './organization'
import type { router as projectRouter } from './project'
import type { router as taskRouter } from './task'
import type { router as billingRouter } from './billing'

export const appRouter = router({
  user: userRouter,
  organization: organizationRouter,
  project: projectRouter,
  task: taskRouter,
  billing: billingRouter,
})

export type AppRouter = typeof appRouter

// Helper for creating routers
import { type Router } from '@trpc/server'

function router<TRouters extends Record<string, Router<any>>>(
  routers: TRouters
): Router<TRouters> {
  return routers as any
}