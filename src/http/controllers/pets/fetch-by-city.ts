import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { makeFetchPetsByCityUseCase } from '../../../use-cases/factories/make-fetch-pets-by-city-use-case.js'

export async function fetchByCity(request: FastifyRequest, reply: FastifyReply) {
  const fetchQuerySchema = z.object({
    city: z.string(),
    age: z.enum(['BABY', 'YOUNG', 'ADULT', 'SENIOR']).optional(),
    size: z.enum(['SMALL', 'MEDIUM', 'LARGE']).optional(),
    energy_level: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    independence: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
    environment: z.enum(['SMALL', 'MEDIUM', 'LARGE']).optional(),
    page: z.coerce.number().default(1),
  })

  const params = fetchQuerySchema.parse(request.query)

  const fetchPetsByCityUseCase = makeFetchPetsByCityUseCase()

  const { pets } = await fetchPetsByCityUseCase.execute(params)

  return reply.status(200).send({ pets })
}
