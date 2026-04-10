import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify'

export function errorHandler(
  error: FastifyError,
  _request: FastifyRequest,
  reply: FastifyReply
) {
  // Fastify validation errors
  if (error.validation) {
    return reply.status(400).send({
      error: {
        code: 'VALIDATION_ERROR',
        message: error.message,
      },
    })
  }

  // Rate limit errors (already formatted by plugin)
  if (error.statusCode === 429) {
    return reply.status(429).send({
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many requests — please slow down',
      },
    })
  }

  // Default error
  reply.log.error(error)
  return reply.status(error.statusCode || 500).send({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Something went wrong',
    },
  })
}
