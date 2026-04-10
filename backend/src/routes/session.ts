import type { FastifyInstance } from 'fastify'
import prisma from '@/db/client.js'

export async function sessionRoutes(fastify: FastifyInstance) {
  fastify.post('/api/session', async (_request, reply) => {
    const session = await prisma.session.create({
      data: {},
    })

    return reply.status(201).send({ token: session.id })
  })
}
