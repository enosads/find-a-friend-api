import { compare } from 'bcryptjs'
import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgsRepository } from '../repositories/in-memory/in-memory-orgs-repository.js'
import { OrgAlreadyExistsError } from './errors/org-already-exists-error.js'
import { RegisterOrgUseCase } from './register-org.js'

let orgsRepository: InMemoryOrgsRepository
let sut: RegisterOrgUseCase

describe('Register Org Use Case', () => {
  beforeEach(() => {
    orgsRepository = new InMemoryOrgsRepository()
    sut = new RegisterOrgUseCase(orgsRepository)
  })

  it('should be able to register an org', async () => {
    const { org } = await sut.execute({
      name: 'Happy Paws',
      author_name: 'John Doe',
      email: 'john@example.com',
      password: '123456',
      whatsapp: '+5511999999999',
      cep: '01310-100',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Bela Vista',
      street: 'Av. Paulista, 1000',
      latitude: -23.5613,
      longitude: -46.6565,
    })

    expect(org.id).toEqual(expect.any(String))
  })

  it('should hash org password upon registration', async () => {
    const { org } = await sut.execute({
      name: 'Happy Paws',
      author_name: 'John Doe',
      email: 'john@example.com',
      password: '123456',
      whatsapp: '+5511999999999',
      cep: '01310-100',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Bela Vista',
      street: 'Av. Paulista, 1000',
      latitude: -23.5613,
      longitude: -46.6565,
    })

    const isPasswordCorrectlyHashed = await compare('123456', org.password_hash)
    expect(isPasswordCorrectlyHashed).toBe(true)
  })

  it('should not be able to register with same email twice', async () => {
    const email = 'john@example.com'

    await sut.execute({
      name: 'Happy Paws',
      author_name: 'John Doe',
      email,
      password: '123456',
      whatsapp: '+5511999999999',
      cep: '01310-100',
      state: 'SP',
      city: 'São Paulo',
      neighborhood: 'Bela Vista',
      street: 'Av. Paulista, 1000',
      latitude: -23.5613,
      longitude: -46.6565,
    })

    await expect(() =>
      sut.execute({
        name: 'Another Org',
        author_name: 'Jane Doe',
        email,
        password: '123456',
        whatsapp: '+5511888888888',
        cep: '01310-100',
        state: 'SP',
        city: 'São Paulo',
        neighborhood: 'Bela Vista',
        street: 'Av. Paulista, 2000',
        latitude: -23.5613,
        longitude: -46.6565,
      }),
    ).rejects.toBeInstanceOf(OrgAlreadyExistsError)
  })
})
