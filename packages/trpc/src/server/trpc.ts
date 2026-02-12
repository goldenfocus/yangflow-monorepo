import { initTRPC, TRPCError, type TRPCErrorOptions } from '@trpc/server'
import { type ZodError } from 'zod'
import { transformer } from '../transformer'

// Import these from @yangflow/shared when available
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

type Context = {
  user: User | null
  membership: OrganizationMember | null
  organization: { id: string; name: string; slug: string } | null
}

const t = initTRPC.context<Context>().create({
  transformer,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    }
  },
})

export const router = t.router
export const publicProcedure = t.procedure

// Protected procedure middleware
const isAuthedMiddleware = t.middleware(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'You must be logged in to perform this action',
    })
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  })
})

export const protectedProcedure = t.procedure.use(isAuthedMiddleware)

// Organization member middleware
const isOrgMemberMiddleware = t.middleware(({ ctx, next }) => {
  if (!ctx.membership) {
    throw new TRPCError({
      code: 'FORBIDDEN',
      message: 'You must be a member of this organization',
    })
  }
  return next({
    ctx: {
      ...ctx,
      membership: ctx.membership,
      organization: ctx.organization,
    },
  })
})

export const orgMemberProcedure = protectedProcedure.use(isOrgMemberMiddleware)

// Admin procedure (owner or admin role)
const isOrgAdminMiddleware = t.middleware(({ ctx, next }) => {
  if (!ctx.membership || !['OWNER', 'ADMIN'].includes(ctx.membership.role)) {
    throw new TRPCError({
      code: 'FORBIDDEN',
      message: 'Admin access required',
    })
  }
  return next({ ctx })
})

export const orgAdminProcedure = orgMemberProcedure.use(isOrgAdminMiddleware)