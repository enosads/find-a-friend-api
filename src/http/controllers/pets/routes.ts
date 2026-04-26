import type { FastifyInstance } from 'fastify'
import { verifyJwt } from '../../middlewares/verify-jwt.js'
import { create } from './create.js'
import { fetchByCity } from './fetch-by-city.js'
import { getById } from './get-by-id.js'

export async function petsRoutes(app: FastifyInstance) {
  app.get('/pets', fetchByCity)
  app.get('/pets/:petId', getById)

  app.post('/pets', { onRequest: [verifyJwt] }, create)
}
