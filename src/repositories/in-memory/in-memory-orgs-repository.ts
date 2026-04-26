import { randomUUID } from 'node:crypto'
import type { Org, Prisma } from '../../../generated/prisma/client.js'
import type { OrgsRepository } from '../orgs-repository.js'

export class InMemoryOrgsRepository implements OrgsRepository {
  public items: Org[] = []

  async findById(id: string) {
    return this.items.find((org) => org.id === id) ?? null
  }

  async findByEmail(email: string) {
    return this.items.find((org) => org.email === email) ?? null
  }

  async create(data: Prisma.OrgCreateInput) {
    const org: Org = {
      id: randomUUID(),
      name: data.name,
      author_name: data.author_name,
      email: data.email,
      password_hash: data.password_hash,
      whatsapp: data.whatsapp,
      cep: data.cep,
      state: data.state,
      city: data.city,
      neighborhood: data.neighborhood,
      street: data.street,
      latitude: data.latitude as unknown as Org['latitude'],
      longitude: data.longitude as unknown as Org['longitude'],
      created_at: new Date(),
    }

    this.items.push(org)

    return org
  }
}
