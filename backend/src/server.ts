import 'dotenv/config'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import { sessionRoutes } from '@/routes/session.js'
import { todoRoutes } from '@/routes/todos.js'
import { healthRoutes } from '@/routes/health.js'
import { sessionAuth } from '@/middleware/session-auth.js'
import { errorHandler } from '@/middleware/error-handler.js'

const fastify = Fastify({
  logger: true,
})

// Register security headers
await fastify.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:'],
    },
  },
})

// Register rate limiting
await fastify.register(rateLimit, {
  max: Number(process.env.RATE_LIMIT_MAX) || 60,
  timeWindow: '1 minute',
  errorResponseBuilder: () => ({
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many requests — please slow down',
    },
  }),
})

// Register CORS
await fastify.register(cors, {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
})

// Register global error handler
fastify.setErrorHandler(errorHandler)

// Register global session-auth middleware
fastify.addHook('preHandler', sessionAuth)

// Register routes
await fastify.register(sessionRoutes)
await fastify.register(todoRoutes)
await fastify.register(healthRoutes)

// Root check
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
