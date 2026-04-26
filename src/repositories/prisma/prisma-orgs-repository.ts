import type { Prisma } from '../../../generated/prisma/client.js'
import { prisma } from '../../lib/prisma.js'
import type { OrgsRepository } from '../orgs-repository.js'

export class PrismaOrgsRepository implements OrgsRepository {
  async findById(id: string) {
    return prisma.org.findUnique({ where: { id } })
  }

  async findByEmail(email: string) {
    return prisma.org.findUnique({ where: { email } })
  }

  async create(data: Prisma.OrgCreateInput) {
    return prisma.org.create({ data })
  }
}
