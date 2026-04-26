import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryPetsRepository } from '../repositories/in-memory/in-memory-pets-repository.js'
import { ResourceNotFoundError } from './errors/resource-not-found-error.js'
import { GetPetDetailsUseCase } from './get-pet-details.js'

let petsRepository: InMemoryPetsRepository
let sut: GetPetDetailsUseCase

describe('Get Pet Details Use Case', () => {
  beforeEach(() => {
    petsRepository = new InMemoryPetsRepository()
    sut = new GetPetDetailsUseCase(petsRepository)
  })

  it('should be able to get pet details', async () => {
    const createdPet = await petsRepository.create({
      name: 'Rex',
      about: 'A friendly dog',
      age: 'YOUNG',
      size: 'MEDIUM',
      energy_level: 'HIGH',
      independence: 'LOW',
      environment: 'LARGE',
      photos: [],
      requirements: [],
      org_id: 'org-01',
    })

    const { pet } = await sut.execute({ petId: createdPet.id })

    expect(pet.name).toBe('Rex')
    expect(pet.id).toBe(createdPet.id)
  })

  it('should not be able to get details of a non-existent pet', async () => {
    await expect(() =>
      sut.execute({ petId: 'non-existent-id' }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
