import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../../../app.js'
import { createAndAuthenticateOrg } from '../../../utils/test/create-and-authenticate-org.js'

describe('Create Pet (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to create a pet', async () => {
    const { token } = await createAndAuthenticateOrg(app)

    const response = await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Rex',
        about: 'A friendly dog looking for a family',
        age: 'YOUNG',
        size: 'MEDIUM',
        energy_level: 'HIGH',
        independence: 'LOW',
        environment: 'LARGE',
        photos: [],
        requirements: ['Needs a yard', 'Daily walks'],
      })

    expect(response.statusCode).toEqual(201)
    expect(response.body.pet).toEqual(
      expect.objectContaining({ name: 'Rex' }),
    )
  })
})
