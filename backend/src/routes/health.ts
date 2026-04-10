import type { FastifyInstance } from 'fastify'
import prisma from '@/db/client.js'

export async function healthRoutes(fastify: FastifyInstance) {
  fastify.get('/api/health', async (_request, reply) => {
    try {
      await prisma.$queryRaw`SELECT 1`
      return reply.send({ status: 'ok', db: 'ok' })
    } catch {
      return reply.status(503).send({ status: 'degraded', db: 'error' })
    }
  })

  // Session cleanup — can be triggered by cron or on startup
  fastify.post('/api/cleanup', async (_request, reply) => {
    const ttlDays = Number(process.env.SESSION_TTL_DAYS) || 30
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - ttlDays)

    const result = await prisma.session.deleteMany({
      where: {
        lastSeen: { lt: cutoff },
      },
    })

    fastify.log.info(`Cleaned up ${result.count} expired sessions`)
    return reply.send({ cleaned: result.count })
  })
}
