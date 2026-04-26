import type {
  Pet,
  PetAge,
  PetEnergy,
  PetEnvironment,
  PetIndependence,
  PetSize,
  Prisma,
} from '../../generated/prisma/client.js'

export interface FindManyParams {
  city: string
  age?: PetAge
  size?: PetSize
  energy_level?: PetEnergy
  independence?: PetIndependence
  environment?: PetEnvironment
  page: number
}

export interface PetsRepository {
  findById(id: string): Promise<Pet | null>
  findMany(params: FindManyParams): Promise<Pet[]>
  create(data: Prisma.PetUncheckedCreateInput): Promise<Pet>
}
