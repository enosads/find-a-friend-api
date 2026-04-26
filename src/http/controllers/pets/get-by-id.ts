import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { makeGetPetDetailsUseCase } from '../../../use-cases/factories/make-get-pet-details-use-case.js'
import { ResourceNotFoundError } from '../../../use-cases/errors/resource-not-found-error.js'

export async function getById(request: FastifyRequest, reply: FastifyReply) {
  const getByIdParamsSchema = z.object({
    petId: z.string().uuid(),
  })

  const { petId } = getByIdParamsSchema.parse(request.params)

  try {
    const getPetDetailsUseCase = makeGetPetDetailsUseCase()
    const { pet } = await getPetDetailsUseCase.execute({ petId })

    return reply.status(200).send({ pet })
  } catch (err) {
    if (err instanceof ResourceNotFoundError) {
      return reply.status(404).send({ message: err.message })
    }
    throw err
  }
}
