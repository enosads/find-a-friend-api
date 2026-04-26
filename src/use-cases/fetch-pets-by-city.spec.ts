import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgsRepository } from '../repositories/in-memory/in-memory-orgs-repository.js'
import { InMemoryPetsRepository } from '../repositories/in-memory/in-memory-pets-repository.js'
import { FetchPetsByCityUseCase } from './fetch-pets-by-city.js'

let petsRepository: InMemoryPetsRepository
let orgsRepository: InMemoryOrgsRepository
let sut: FetchPetsByCityUseCase

describe('Fetch Pets By City Use Case', () => {
  beforeEach(async () => {
    petsRepository = new InMemoryPetsRepository()
    orgsRepository = new InMemoryOrgsRepository()
    sut = new FetchPetsByCityUseCase(petsRepository)

    const spOrg = await orgsRepository.create({
      name: 'Happy Paws SP',
      author_name: 'John',
      email: 'sp@example.com',
      password_hash: 'hashed',
      whatsapp: '+5511999999999',
      cep: '01310-100',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Centro',
      street: 'Rua A, 1',
      latitude: -23.5613,
      longitude: -46.6565,
    })

    const rjOrg = await orgsRepository.create({
      name: 'Happy Paws RJ',
      author_name: 'Jane',
      email: 'rj@example.com',
      password_hash: 'hashed',
      whatsapp: '+5521999999999',
      cep: '20040-020',
      state: 'RJ',
      city: 'Rio de Janeiro',
      neighborhood: 'Centro',
      street: 'Rua B, 2',
      latitude: -22.9068,
      longitude: -43.1729,
    })

    petsRepository.orgs.push(
      { id: spOrg.id, city: 'São Paulo' },
      { id: rjOrg.id, city: 'Rio de Janeiro' },
    )

    await petsRepository.create({
      name: 'Rex',
      about: 'Dog',
      age: 'YOUNG',
      size: 'MEDIUM',
      energy_level: 'HIGH',
      independence: 'LOW',
      environment: 'LARGE',
      photos: [],
      requirements: [],
      org_id: spOrg.id,
    })

    await petsRepository.create({
      name: 'Miau',
      about: 'Cat',
      age: 'ADULT',
      size: 'SMALL',
      energy_level: 'LOW',
      independence: 'HIGH',
      environment: 'SMALL',
      photos: [],
      requirements: [],
      org_id: rjOrg.id,
    })
  })

  it('should be able to fetch pets by city', async () => {
    const { pets } = await sut.execute({ city: 'São Paulo', page: 1 })
    expect(pets).toHaveLength(1)
    expect(pets[0].name).toBe('Rex')
  })

  it('should not return pets from another city', async () => {
    const { pets } = await sut.execute({ city: 'São Paulo', page: 1 })
    expect(pets.every((p) => p.name !== 'Miau')).toBe(true)
  })

  it('should be able to filter by age', async () => {
    const { pets } = await sut.execute({ city: 'São Paulo', age: 'ADULT', page: 1 })
    expect(pets).toHaveLength(0)
  })

  it('should be able to paginate results', async () => {
    const spOrg = (await orgsRepository.findByEmail('sp@example.com'))!

    for (let i = 0; i < 22; i++) {
      await petsRepository.create({
        name: `Pet ${i}`,
        about: 'A pet',
        age: 'BABY',
        size: 'SMALL',
        energy_level: 'LOW',
        independence: 'LOW',
        environment: 'SMALL',
        photos: [],
        requirements: [],
        org_id: spOrg.id,
      })
    }

    const { pets } = await sut.execute({ city: 'São Paulo', page: 2 })
    expect(pets).toHaveLength(3)
  })
})
