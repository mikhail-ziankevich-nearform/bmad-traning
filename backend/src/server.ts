import 'dotenv/config'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import { sessionRoutes } from '@/routes/session.js'
import { todoRoutes } from '@/routes/todos.js'
import { sessionAuth } from '@/middleware/session-auth.js'

const fastify = Fastify({
  logger: true,
})

// Register CORS
await fastify.register(cors, {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
})

// Register global session-auth middleware
fastify.addHook('preHandler', sessionAuth)

// Register routes
await fastify.register(sessionRoutes)
await fastify.register(todoRoutes)

// Root health check (basic)
fastify.get('/', async () => {
  return { status: 'ok' }
})

const start = async () => {
  try {
    const port = Number(process.env.PORT) || 3000
    await fastify.listen({ port, host: '0.0.0.0' })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()

export { fastify }
