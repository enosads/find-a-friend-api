import { hash } from 'bcryptjs'
import type { FastifyInstance } from 'fastify'
import request from 'supertest'
import { prisma } from '../../lib/prisma.js'

export async function createAndAuthenticateOrg(app: FastifyInstance) {
  const passwordHash = await hash('123456', 6)

  await prisma.org.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      name: 'Happy Paws',
      author_name: 'John Doe',
      email: 'john@example.com',
      password_hash: passwordHash,
      whatsapp: '+5511999999999',
      cep: '01310-100',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Bela Vista',
      street: 'Av. Paulista, 1000',
      latitude: -23.5613,
      longitude: -46.6565,
    },
  })

  const authResponse = await request(app.server)
    .post('/sessions')
    .send({ email: 'john@example.com', password: '123456' })

  const { token } = authResponse.body

  return { token }
}
