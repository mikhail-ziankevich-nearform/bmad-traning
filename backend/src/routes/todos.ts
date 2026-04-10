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

export async function todoRoutes(fastify: FastifyInstance) {
  fastify.post(
    '/api/todos',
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

      const todo = await prisma.todo.create({
        data: {
          text: text.trim(),
          sessionId: request.sessionId,
        },
      })

      return reply.status(201).send({ todo: formatTodo(todo) })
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
