import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import Fastify from 'fastify'
import { todoRoutes } from './todos.js'
import { sessionRoutes } from './session.js'
import { sessionAuth } from '@/middleware/session-auth.js'

describe('/api/todos', () => {
  const fastify = Fastify()
  let sessionToken: string

  beforeAll(async () => {
    fastify.addHook('preHandler', sessionAuth)
    await fastify.register(sessionRoutes)
    await fastify.register(todoRoutes)
    await fastify.ready()

    // Create a session for testing
    const sessionResponse = await fastify.inject({
      method: 'POST',
      url: '/api/session',
    })
    sessionToken = JSON.parse(sessionResponse.payload).token
  })

  afterAll(async () => {
    await fastify.close()
  })

  describe('POST /api/todos', () => {
    it('should create a todo and return 201', async () => {
      const response = await fastify.inject({
        method: 'POST',
        url: '/api/todos',
        headers: { 'x-session-token': sessionToken },
        payload: { text: 'Pick up prescription' },
      })

      expect(response.statusCode).toBe(201)
      const body = JSON.parse(response.payload)
      expect(body.todo).toMatchObject({
        text: 'Pick up prescription',
        completed: false,
      })
      expect(body.todo.id).toBeDefined()
      expect(body.todo.createdAt).toBeDefined()
    })

    it('should return 400 when text is missing', async () => {
      const response = await fastify.inject({
        method: 'POST',
        url: '/api/todos',
        headers: { 'x-session-token': sessionToken },
        payload: {},
      })

      expect(response.statusCode).toBe(400)
      const body = JSON.parse(response.payload)
      expect(body.error.code).toBe('VALIDATION_ERROR')
    })

    it('should return 400 when text is empty', async () => {
      const response = await fastify.inject({
        method: 'POST',
        url: '/api/todos',
        headers: { 'x-session-token': sessionToken },
        payload: { text: '   ' },
      })

      expect(response.statusCode).toBe(400)
    })

    it('should return 401 without session token', async () => {
      const response = await fastify.inject({
        method: 'POST',
        url: '/api/todos',
        payload: { text: 'Test task' },
      })

      expect(response.statusCode).toBe(401)
    })
  })

  describe('PATCH /api/todos/:id', () => {
    let todoId: string

    it('should toggle a todo to completed', async () => {
      // Create a todo first
      const createResponse = await fastify.inject({
        method: 'POST',
        url: '/api/todos',
        headers: { 'x-session-token': sessionToken },
        payload: { text: 'Toggle test task' },
      })
      todoId = JSON.parse(createResponse.payload).todo.id

      const response = await fastify.inject({
        method: 'PATCH',
        url: `/api/todos/${todoId}`,
        headers: { 'x-session-token': sessionToken },
        payload: { completed: true },
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.payload)
      expect(body.todo.completed).toBe(true)
    })

    it('should toggle a todo back to active', async () => {
      const response = await fastify.inject({
        method: 'PATCH',
        url: `/api/todos/${todoId}`,
        headers: { 'x-session-token': sessionToken },
        payload: { completed: false },
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.payload)
      expect(body.todo.completed).toBe(false)
    })

    it('should return 404 for non-existent todo', async () => {
      const response = await fastify.inject({
        method: 'PATCH',
        url: '/api/todos/00000000-0000-0000-0000-000000000000',
        headers: { 'x-session-token': sessionToken },
        payload: { completed: true },
      })

      expect(response.statusCode).toBe(404)
      const body = JSON.parse(response.payload)
      expect(body.error.code).toBe('NOT_FOUND')
    })

    it('should return 404 for todo belonging to different session', async () => {
      // Create a different session
      const otherSession = await fastify.inject({
        method: 'POST',
        url: '/api/session',
      })
      const otherToken = JSON.parse(otherSession.payload).token

      const response = await fastify.inject({
        method: 'PATCH',
        url: `/api/todos/${todoId}`,
        headers: { 'x-session-token': otherToken },
        payload: { completed: true },
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('DELETE /api/todos/:id', () => {
    it('should delete a todo and return success', async () => {
      // Create a todo to delete
      const createResponse = await fastify.inject({
        method: 'POST',
        url: '/api/todos',
        headers: { 'x-session-token': sessionToken },
        payload: { text: 'Delete me' },
      })
      const deleteId = JSON.parse(createResponse.payload).todo.id

      const response = await fastify.inject({
        method: 'DELETE',
        url: `/api/todos/${deleteId}`,
        headers: { 'x-session-token': sessionToken },
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.payload)
      expect(body.success).toBe(true)
    })

    it('should return 404 for non-existent todo', async () => {
      const response = await fastify.inject({
        method: 'DELETE',
        url: '/api/todos/00000000-0000-0000-0000-000000000000',
        headers: { 'x-session-token': sessionToken },
      })

      expect(response.statusCode).toBe(404)
    })

    it('should return 404 for todo belonging to different session', async () => {
      const createResponse = await fastify.inject({
        method: 'POST',
        url: '/api/todos',
        headers: { 'x-session-token': sessionToken },
        payload: { text: 'Cross-session delete test' },
      })
      const crossId = JSON.parse(createResponse.payload).todo.id

      const otherSession = await fastify.inject({
        method: 'POST',
        url: '/api/session',
      })
      const otherToken = JSON.parse(otherSession.payload).token

      const response = await fastify.inject({
        method: 'DELETE',
        url: `/api/todos/${crossId}`,
        headers: { 'x-session-token': otherToken },
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('GET /api/todos', () => {
    it('should return todos for the session', async () => {
      const response = await fastify.inject({
        method: 'GET',
        url: '/api/todos',
        headers: { 'x-session-token': sessionToken },
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.payload)
      expect(body.todos).toBeInstanceOf(Array)
      expect(body.todos.length).toBeGreaterThan(0)
      expect(body.todos[0]).toHaveProperty('id')
      expect(body.todos[0]).toHaveProperty('text')
      expect(body.todos[0]).toHaveProperty('completed')
      expect(body.todos[0]).toHaveProperty('createdAt')
    })

    it('should return empty array for new session', async () => {
      // Create a fresh session
      const sessionResponse = await fastify.inject({
        method: 'POST',
        url: '/api/session',
      })
      const newToken = JSON.parse(sessionResponse.payload).token

      const response = await fastify.inject({
        method: 'GET',
        url: '/api/todos',
        headers: { 'x-session-token': newToken },
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.payload)
      expect(body.todos).toEqual([])
    })
  })
})
