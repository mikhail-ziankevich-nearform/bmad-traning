import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import Fastify from 'fastify'
import { sessionRoutes } from './session.js'

describe('POST /api/session', () => {
  const fastify = Fastify()

  beforeAll(async () => {
    await fastify.register(sessionRoutes)
    await fastify.ready()
  })

  afterAll(async () => {
    await fastify.close()
  })

  it('should create a new session and return a token with status 201', async () => {
    const response = await fastify.inject({
      method: 'POST',
      url: '/api/session',
    })

    expect(response.statusCode).toBe(201)

    const body = JSON.parse(response.payload)
    expect(body).toHaveProperty('token')
    expect(body.token).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    )
  })
})
