import type {
  Pet,
  PetAge,
  PetEnergy,
  PetEnvironment,
  PetIndependence,
  PetSize,
} from '../../generated/prisma/client.js'
import type { PetsRepository } from '../repositories/pets-repository.js'

interface FetchPetsByCityUseCaseRequest {
  city: string
  age?: PetAge
  size?: PetSize
  energy_level?: PetEnergy
  independence?: PetIndependence
  environment?: PetEnvironment
  page: number
}

interface FetchPetsByCityUseCaseResponse {
  pets: Pet[]
}

export class FetchPetsByCityUseCase {
  constructor(private petsRepository: PetsRepository) {}

  async execute(params: FetchPetsByCityUseCaseRequest): Promise<FetchPetsByCityUseCaseResponse> {
    const pets = await this.petsRepository.findMany(params)

    return { pets }
  }
}
