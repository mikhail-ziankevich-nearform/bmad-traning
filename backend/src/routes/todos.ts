import type { FastifyInstance, FastifyRequest } from 'fastify'
import prisma from '@/db/client.js'
import type { TodoResponse } from '@/types/index.js'

function formatTodo(todo: {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}): TodoResponse {
  return {
    id: todo.id,
    text: todo.text,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
  }
}

const MAX_TASKS_PER_SESSION = 100
const MAX_TEXT_LENGTH = 500

export async function todoRoutes(fastify: FastifyInstance) {
  fastify.post(
    '/api/todos',
    {
      schema: {
        body: {
          type: 'object',
          required: ['text'],
          properties: {
            text: { type: 'string' },
          },
        },
      },
    },
    async (
      request: FastifyRequest<{ Body: { text: string } }>,
      reply
    ) => {
      const { text } = request.body

      if (!text || typeof text !== 'string' || text.trim().length === 0) {
        return reply.status(400).send({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Task description is required',
          },
        })
      }

      if (text.trim().length > MAX_TEXT_LENGTH) {
        return reply.status(400).send({
          error: {
            code: 'VALIDATION_ERROR',
            message: `Task description must be ${MAX_TEXT_LENGTH} characters or less`,
          },
        })
      }

      // Check task count limit
      const count = await prisma.todo.count({
        where: { sessionId: request.sessionId },
      })

      if (count >= MAX_TASKS_PER_SESSION) {
        return reply.status(409).send({
          error: {
            code: 'TASK_LIMIT',
            message: `Maximum ${MAX_TASKS_PER_SESSION} tasks per session`,
          },
        })
      }

      const todo = await prisma.todo.create({
        data: {
          text: text.trim(),
          sessionId: request.sessionId,
        },
      })

      return reply.status(201).send({ todo: formatTodo(todo) })
    }
  )

  fastify.patch<{ Params: { id: string }; Body: { completed: boolean } }>(
    '/api/todos/:id',
    {
      schema: {
        body: {
          type: 'object',
          required: ['completed'],
          properties: {
            completed: { type: 'boolean' },
          },
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params
      const { completed } = request.body

      const todo = await prisma.todo.findFirst({
        where: { id, sessionId: request.sessionId },
      })

      if (!todo) {
        return reply.status(404).send({
          error: { code: 'NOT_FOUND', message: 'Task not found' },
        })
      }

      const updated = await prisma.todo.update({
        where: { id },
        data: { completed },
      })

      return reply.send({ todo: formatTodo(updated) })
    }
  )

  fastify.delete<{ Params: { id: string } }>(
    '/api/todos/:id',
    async (request, reply) => {
      const { id } = request.params

      const todo = await prisma.todo.findFirst({
        where: { id, sessionId: request.sessionId },
      })

      if (!todo) {
        return reply.status(404).send({
          error: { code: 'NOT_FOUND', message: 'Task not found' },
        })
      }

      await prisma.todo.delete({ where: { id } })

      return reply.send({ success: true })
    }
  )

  fastify.get('/api/todos', async (request, reply) => {
    const todos = await prisma.todo.findMany({
      where: { sessionId: request.sessionId },
      orderBy: { createdAt: 'asc' },
    })

    return reply.send({ todos: todos.map(formatTodo) })
  })
}
