import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../../../app.js'
import { createAndAuthenticateOrg } from '../../../utils/test/create-and-authenticate-org.js'

describe('Get Pet By Id (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to get a pet by id', async () => {
    const { token } = await createAndAuthenticateOrg(app)

    const createResponse = await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Rex',
        about: 'A dog',
        age: 'YOUNG',
        size: 'MEDIUM',
        energy_level: 'HIGH',
        independence: 'LOW',
        environment: 'LARGE',
        photos: [],
        requirements: [],
      })

    const petId = createResponse.body.pet.id

    const response = await request(app.server).get(`/pets/${petId}`)

    expect(response.statusCode).toEqual(200)
    expect(response.body.pet).toEqual(expect.objectContaining({ name: 'Rex' }))
  })

  it('should return 404 for non-existent pet', async () => {
    const response = await request(app.server).get(
      '/pets/00000000-0000-0000-0000-000000000000',
    )

    expect(response.statusCode).toEqual(404)
  })
})
