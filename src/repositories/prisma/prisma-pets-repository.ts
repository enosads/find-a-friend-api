import type { Prisma } from '../../../generated/prisma/client.js'
import { prisma } from '../../lib/prisma.js'
import type { FindManyParams, PetsRepository } from '../pets-repository.js'

export class PrismaPetsRepository implements PetsRepository {
  async findById(id: string) {
    return prisma.pet.findUnique({ where: { id } })
  }

  async findMany({ city, age, size, energy_level, independence, environment, page }: FindManyParams) {
    return prisma.pet.findMany({
      where: {
        org: { city },
        ...(age && { age }),
        ...(size && { size }),
        ...(energy_level && { energy_level }),
        ...(independence && { independence }),
        ...(environment && { environment }),
      },
      skip: (page - 1) * 20,
      take: 20,
    })
  }

  async create(data: Prisma.PetUncheckedCreateInput) {
    return prisma.pet.create({ data })
  }
}
