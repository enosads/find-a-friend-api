import { randomUUID } from 'node:crypto'
import type { Pet, Prisma } from '../../../generated/prisma/client.js'
import type { FindManyParams, PetsRepository } from '../pets-repository.js'

export class InMemoryPetsRepository implements PetsRepository {
  public items: Pet[] = []
  public orgs: Array<{ id: string; city: string }> = []

  async findById(id: string) {
    return this.items.find((pet) => pet.id === id) ?? null
  }

  async findMany({ city, age, size, energy_level, independence, environment, page }: FindManyParams) {
    const orgIds = this.orgs
      .filter((org) => org.city.toLowerCase() === city.toLowerCase())
      .map((org) => org.id)

    return this.items
      .filter((pet) => {
        if (!orgIds.includes(pet.org_id)) return false
        if (age && pet.age !== age) return false
        if (size && pet.size !== size) return false
        if (energy_level && pet.energy_level !== energy_level) return false
        if (independence && pet.independence !== independence) return false
        if (environment && pet.environment !== environment) return false
        return true
      })
      .slice((page - 1) * 20, page * 20)
  }

  async create(data: Prisma.PetUncheckedCreateInput) {
    const pet: Pet = {
      id: randomUUID(),
      name: data.name,
      about: data.about,
      age: data.age,
      size: data.size,
      energy_level: data.energy_level,
      independence: data.independence,
      environment: data.environment,
      photos: (data.photos as string[]) ?? [],
      requirements: (data.requirements as string[]) ?? [],
      org_id: data.org_id,
      created_at: new Date(),
    }

    this.items.push(pet)

    return pet
  }
}
