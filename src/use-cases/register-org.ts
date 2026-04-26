import { hash } from 'bcryptjs'
import type { Org } from '../../generated/prisma/client.js'
import type { OrgsRepository } from '../repositories/orgs-repository.js'
import { OrgAlreadyExistsError } from './errors/org-already-exists-error.js'

interface RegisterOrgUseCaseRequest {
  name: string
  author_name: string
  email: string
  password: string
  whatsapp: string
  cep: string
  state: string
  city: string
  neighborhood: string
  street: string
  latitude: number
  longitude: number
}

interface RegisterOrgUseCaseResponse {
  org: Org
}

export class RegisterOrgUseCase {
  constructor(private orgsRepository: OrgsRepository) {}

  async execute(data: RegisterOrgUseCaseRequest): Promise<RegisterOrgUseCaseResponse> {
    const orgWithSameEmail = await this.orgsRepository.findByEmail(data.email)

    if (orgWithSameEmail) {
      throw new OrgAlreadyExistsError()
    }

    const password_hash = await hash(data.password, 6)

    const org = await this.orgsRepository.create({
      name: data.name,
      author_name: data.author_name,
      email: data.email,
      password_hash,
      whatsapp: data.whatsapp,
      cep: data.cep,
      state: data.state,
      city: data.city,
      neighborhood: data.neighborhood,
      street: data.street,
      latitude: data.latitude,
      longitude: data.longitude,
    })

    return { org }
  }
}
