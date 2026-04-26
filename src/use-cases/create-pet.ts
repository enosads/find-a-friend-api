import type {
  Pet,
  PetAge,
  PetEnergy,
  PetEnvironment,
  PetIndependence,
  PetSize,
} from '../../generated/prisma/client.js'
import type { OrgsRepository } from '../repositories/orgs-repository.js'
import type { PetsRepository } from '../repositories/pets-repository.js'
import { ResourceNotFoundError } from './errors/resource-not-found-error.js'

interface CreatePetUseCaseRequest {
  name: string
  about: string
  age: PetAge
  size: PetSize
  energy_level: PetEnergy
  independence: PetIndependence
  environment: PetEnvironment
  photos: string[]
  requirements: string[]
  org_id: string
}

interface CreatePetUseCaseResponse {
  pet: Pet
}

export class CreatePetUseCase {
  constructor(
    private petsRepository: PetsRepository,
    private orgsRepository: OrgsRepository,
  ) {}

  async execute(data: CreatePetUseCaseRequest): Promise<CreatePetUseCaseResponse> {
    const org = await this.orgsRepository.findById(data.org_id)

    if (!org) {
      throw new ResourceNotFoundError()
    }

    const pet = await this.petsRepository.create(data)

    return { pet }
  }
}
