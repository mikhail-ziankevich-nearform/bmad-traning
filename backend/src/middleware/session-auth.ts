import type { FastifyRequest, FastifyReply } from 'fastify'
import prisma from '@/db/client.js'

declare module 'fastify' {
  interface FastifyRequest {
    sessionId: string
  }
}

const EXCLUDED_ROUTES = new Set([
  'POST /api/session',
  'GET /api/health',
  'POST /api/cleanup',
  'GET /',
])

export async function sessionAuth(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const routeKey = `${request.method} ${request.url.split('?')[0]}`

  if (EXCLUDED_ROUTES.has(routeKey)) {
    return
  }

  const token = request.headers['x-session-token'] as string | undefined

  if (!token) {
    return reply.status(401).send({
      error: {
        code: 'SESSION_REQUIRED',
        message: 'Valid session token required',
      },
    })
  }

  const session = await prisma.session.findUnique({
    where: { id: token },
  })

  if (!session) {
    return reply.status(401).send({
      error: {
        code: 'SESSION_REQUIRED',
        message: 'Valid session token required',
      },
    })
  }

  // Update lastSeen timestamp
  await prisma.session.update({
    where: { id: token },
    data: { lastSeen: new Date() },
  })

  request.sessionId = session.id
}
