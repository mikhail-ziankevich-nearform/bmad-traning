import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import Fastify from 'fastify'
import { sessionAuth } from './session-auth.js'
import { sessionRoutes } from '@/routes/session.js'

describe('session-auth middleware', () => {
  const fastify = Fastify()

  beforeAll(async () => {
    fastify.addHook('preHandler', sessionAuth)
    await fastify.register(sessionRoutes)

    // Add a protected test route
    fastify.get('/api/todos', async (request) => {
      return { sessionId: request.sessionId }
    })

    await fastify.ready()
  })

  afterAll(async () => {
    await fastify.close()
  })

  it('should return 401 when X-Session-Token header is missing', async () => {
    const response = await fastify.inject({
      method: 'GET',
      url: '/api/todos',
    })

    expect(response.statusCode).toBe(401)
    const body = JSON.parse(response.payload)
    expect(body.error.code).toBe('SESSION_REQUIRED')
  })

  it('should return 401 when X-Session-Token is invalid', async () => {
    const response = await fastify.inject({
      method: 'GET',
      url: '/api/todos',
      headers: { 'x-session-token': 'invalid-token-id' },
    })

    expect(response.statusCode).toBe(401)
    const body = JSON.parse(response.payload)
    expect(body.error.code).toBe('SESSION_REQUIRED')
  })

  it('should allow POST /api/session without auth', async () => {
    const response = await fastify.inject({
      method: 'POST',
      url: '/api/session',
    })

    expect(response.statusCode).toBe(201)
    const body = JSON.parse(response.payload)
    expect(body).toHaveProperty('token')
  })

  it('should allow authenticated requests and attach sessionId', async () => {
    // Create a session first
    const createResponse = await fastify.inject({
      method: 'POST',
      url: '/api/session',
    })
    const { token } = JSON.parse(createResponse.payload)

    // Use the token
    const response = await fastify.inject({
      method: 'GET',
      url: '/api/todos',
      headers: { 'x-session-token': token },
    })

    expect(response.statusCode).toBe(200)
    const body = JSON.parse(response.payload)
    expect(body.sessionId).toBe(token)
  })
})
