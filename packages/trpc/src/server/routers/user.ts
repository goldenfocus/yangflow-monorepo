import { z } from 'zod'
import { router, publicProcedure, protectedProcedure } from '../trpc'

export const userRouter = router({
  // Create new user
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        password: z.string().min(8),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return {
        id: 'temp-id',
        name: input.name,
        email: input.email,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }),

  // Get current user
  me: protectedProcedure.query(async ({ ctx }) => {
    if (!ctx.user) {
      throw new Error('Not authenticated')
    }
    // TODO: Implement actual DB call
    return {
      ...ctx.user,
      memberships: [],
    }
  }),

  // Update user profile
  update: protectedProcedure
    .input(
      z.object({
        name: z.string().optional(),
        avatar: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (!ctx.user) {
        throw new Error('Not authenticated')
      }
      // TODO: Implement actual DB call
      return {
        ...ctx.user,
        ...input,
      }
    }),

  // Get user by ID
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return {
        id: input.id,
        email: 'user@example.com',
        name: 'User',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }),
})