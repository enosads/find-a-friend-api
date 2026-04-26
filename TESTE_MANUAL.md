# 🧪 Roteiro de Teste Manual - FindAFriend API

Use o Insomnia com a collection `insomnia.json` para testar os endpoints.

---

## 1️⃣ Registrar uma ORG

**Request:** `POST /orgs` (pasta ORGs)

**Body padrão:**
```json
{
  "name": "Happy Paws",
  "author_name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "whatsapp": "+5511999999999",
  "cep": "01310-100",
  "state": "SP",
  "city": "São Paulo",
  "neighborhood": "Bela Vista",
  "street": "Av. Paulista, 1000",
  "latitude": -23.5613,
  "longitude": -46.6565
}
```

**Esperado:** `201 Created`

**Teste a falha:** Tente registrar com o mesmo email novamente → `409 Conflict`

---

## 2️⃣ Autenticar a ORG

**Request:** `POST /sessions` (pasta ORGs)

**Body:**
```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

**Esperado:** `200 OK` com resposta:
```json
{
  "token": "eyJhbGc..."
}
```

**⚠️ IMPORTANTE:** Copie o token da resposta e configure a variável de ambiente:
- Clique em "Base Environment" (canto superior esquerdo)
- Cole o token no campo `token`
- Salve

**Teste a falha:** Use email ou senha errada → `400 Bad Request`

---

## 3️⃣ Criar um Pet (autenticado)

**Request:** `POST /pets` (pasta Pets)

Verifique se o header `Authorization: Bearer {{ _.token }}` está presente.

**Body exemplo:**
```json
{
  "name": "Rex",
  "about": "Um cachorro amigável e carismático",
  "age": "YOUNG",
  "size": "MEDIUM",
  "energy_level": "HIGH",
  "independence": "LOW",
  "environment": "LARGE",
  "photos": ["https://example.com/rex.jpg"],
  "requirements": ["Precisa de quintal", "Caminhadas diárias"]
}
```

**Valores válidos:**
- `age`: `BABY`, `YOUNG`, `ADULT`, `SENIOR`
- `size`: `SMALL`, `MEDIUM`, `LARGE`
- `energy_level`: `LOW`, `MEDIUM`, `HIGH`
- `independence`: `LOW`, `MEDIUM`, `HIGH`
- `environment`: `SMALL`, `MEDIUM`, `LARGE`

**Esperado:** `201 Created` com objeto do pet:
```json
{
  "pet": {
    "id": "uuid-aqui",
    "name": "Rex",
    "org_id": "uuid-da-org",
    ...
  }
}
```

**Teste a falha:** Remova o token do header → `401 Unauthorized`

---

## 4️⃣ Listar Pets por Cidade

**Request:** `GET /pets` (pasta Pets)

**Query Parameters (adicione conforme necessário):**
- `city`: `São Paulo` ✅ **Obrigatório**
- `age`: `YOUNG` (opcional)
- `size`: `MEDIUM` (opcional)
- `energy_level`: `HIGH` (opcional)
- `independence`: `LOW` (opcional)
- `environment`: `LARGE` (opcional)
- `page`: `1` (opcional, padrão 1)

**Esperado:** `200 OK` com array de pets:
```json
{
  "pets": [
    {
      "id": "...",
      "name": "Rex",
      "city": "São Paulo",
      "age": "YOUNG",
      ...
    }
  ]
}
```

**Teste variações:**
- Sem filtros (só city)
- Com `age=BABY` → deve retornar vazio se criou só YOUNG
- Com `page=2` → deve retornar vazio se há menos de 21 pets

---

## 5️⃣ Buscar Detalhes de um Pet

**Request:** `GET /pets/:petId` (pasta Pets)

**Substitua `:petId`** no URL com um UUID que criou no step 3.

Exemplo: `GET /pets/550e8400-e29b-41d4-a716-446655440000`

**Esperado:** `200 OK` com objeto completo do pet:
```json
{
  "pet": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Rex",
    "about": "...",
    ...
  }
}
```

**Teste a falha:** Use um UUID inválido → `404 Not Found`

---

## 6️⃣ Renovar Token (refresh)

**Request:** `PATCH /token/refresh` (pasta ORGs)

Precisa do `refreshToken` no cookie (foi salvo automaticamente no step 2).

**Esperado:** `200 OK` com novo token:
```json
{
  "token": "novoToken..."
}
```

E novo cookie `refreshToken` no `Set-Cookie`.

---

## ✅ Checklist de Teste

- [ ] Registrar ORG com sucesso
- [ ] Tentar registrar com email duplicado → 409
- [ ] Autenticar com credenciais corretas
- [ ] Autenticar com senha errada → 400
- [ ] Criar pet com token válido
- [ ] Criar pet sem token → 401
- [ ] Listar pets por cidade (sem filtros)
- [ ] Listar pets filtrando por age
- [ ] Listar pets filtrando por 2+ características
- [ ] Buscar pet por ID válido
- [ ] Buscar pet com ID inválido → 404
- [ ] Renovar token via refresh
- [ ] Verificar que novo token funciona em `POST /pets`

---

## 🚀 Começar

1. Abra o Insomnia
2. Importe `insomnia.json` (Ctrl+O ou Cmd+O)
3. Selecione "Base Environment" e configure `base_url = http://localhost:3333`
4. Comece pelo step 1️⃣
5. Copie tokens/IDs entre requests conforme necessário
