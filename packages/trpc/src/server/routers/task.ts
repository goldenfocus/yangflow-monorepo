import { z } from 'zod'
import { router, protectedProcedure, orgMemberProcedure } from '../trpc'

export const taskRouter = router({
  // Create new task
  create: orgMemberProcedure
    .input(
      z.object({
        projectId: z.string(),
        title: z.string().min(1),
        description: z.string().optional(),
        status: z.enum(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE']).default('TODO'),
        priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
        assignedToId: z.string().optional(),
        dueDate: z.date().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return {
        id: 'temp-task-id',
        projectId: input.projectId,
        title: input.title,
        description: input.description,
        status: input.status,
        priority: input.priority,
        assignedToId: input.assignedToId,
        createdById: ctx.user?.id || '',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }),

  // List tasks in project
  list: orgMemberProcedure
    .input(
      z.object({
        projectId: z.string(),
        status: z.enum(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE']).optional(),
        assignedToId: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return []
    }),

  // Get task by ID
  getById: orgMemberProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return {
        id: input.id,
        projectId: '',
        title: 'Task',
        status: 'TODO' as const,
        priority: 'MEDIUM' as const,
        createdById: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    }),

  // Update task
  update: orgMemberProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().optional(),
        description: z.string().optional(),
        status: z.enum(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE']).optional(),
        priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
        assignedToId: z.string().optional(),
        dueDate: z.date().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return {
        ...input,
        updatedAt: new Date(),
      }
    }),

  // Move task (update position/status)
  move: orgMemberProcedure
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE']),
        position: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return { success: true }
    }),

  // Delete task
  delete: orgMemberProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement actual DB call
      return { success: true }
    }),
})