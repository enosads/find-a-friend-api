import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgsRepository } from '../repositories/in-memory/in-memory-orgs-repository.js'
import { InMemoryPetsRepository } from '../repositories/in-memory/in-memory-pets-repository.js'
import { ResourceNotFoundError } from './errors/resource-not-found-error.js'
import { CreatePetUseCase } from './create-pet.js'

let petsRepository: InMemoryPetsRepository
let orgsRepository: InMemoryOrgsRepository
let sut: CreatePetUseCase

describe('Create Pet Use Case', () => {
  beforeEach(() => {
    petsRepository = new InMemoryPetsRepository()
    orgsRepository = new InMemoryOrgsRepository()
    sut = new CreatePetUseCase(petsRepository, orgsRepository)
  })

  it('should be able to create a pet', async () => {
    const org = await orgsRepository.create({
      name: 'Happy Paws',
      author_name: 'John Doe',
      email: 'john@example.com',
      password_hash: 'hashed',
      whatsapp: '+5511999999999',
      cep: '01310-100',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Bela Vista',
      street: 'Av. Paulista, 1000',
      latitude: -23.5613,
      longitude: -46.6565,
    })

    const { pet } = await sut.execute({
      name: 'Rex',
      about: 'A friendly dog',
      age: 'YOUNG',
      size: 'MEDIUM',
      energy_level: 'HIGH',
      independence: 'LOW',
      environment: 'LARGE',
      photos: [],
      requirements: ['Needs a yard'],
      org_id: org.id,
    })

    expect(pet.id).toEqual(expect.any(String))
    expect(pet.org_id).toEqual(org.id)
  })

  it('should not be able to create a pet with non-existent org', async () => {
    await expect(() =>
      sut.execute({
        name: 'Rex',
        about: 'A friendly dog',
        age: 'YOUNG',
        size: 'MEDIUM',
        energy_level: 'HIGH',
        independence: 'LOW',
        environment: 'LARGE',
        photos: [],
        requirements: [],
        org_id: 'non-existent-org-id',
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
