import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../../../app.js'
import { createAndAuthenticateOrg } from '../../../utils/test/create-and-authenticate-org.js'

describe('Fetch Pets By City (e2e)', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  it('should be able to fetch pets by city', async () => {
    const { token } = await createAndAuthenticateOrg(app)

    await request(app.server)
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

    const response = await request(app.server)
      .get('/pets')
      .query({ city: 'São Paulo' })

    expect(response.statusCode).toEqual(200)
    expect(response.body.pets).toHaveLength(1)
    expect(response.body.pets[0].name).toBe('Rex')
  })

  it('should be able to filter pets by age', async () => {
    const { token } = await createAndAuthenticateOrg(app)

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Buddy',
        about: 'A baby dog',
        age: 'BABY',
        size: 'SMALL',
        energy_level: 'LOW',
        independence: 'LOW',
        environment: 'SMALL',
        photos: [],
        requirements: [],
      })

    const response = await request(app.server)
      .get('/pets')
      .query({ city: 'São Paulo', age: 'BABY' })

    expect(response.statusCode).toEqual(200)
    expect(response.body.pets.every((p: { age: string }) => p.age === 'BABY')).toBe(true)
  })
})
