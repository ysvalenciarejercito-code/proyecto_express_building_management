# 🧪 Testing — API de Administración de Edificios

Semana 09: suite de tests (Jest) para el recurso **Unit**, cubriendo:

- **Unit tests** de `units.service.ts` (mockeando el repositorio — sin MongoDB real)
- **Integration tests** de `units.routes.ts` (Supertest + MongoDB Memory Server)
- **Unit tests** de `auth.service.ts`

## Recurso testeado: Unit

Se mantiene la misma entidad usada en la Semana 08. Reglas de negocio probadas:

- `create()` — rechaza (`409`) si el `number` de unidad ya existe.
- `update()` / `remove()` — solo el `createdBy` (dueño) o un usuario `admin`
  pueden ejecutarlos; cualquier otro recibe `403`.
- `getById()` — lanza `404` si la unidad no existe.

## Cómo correr los tests

```bash
pnpm install
pnpm test              # todos los tests
pnpm test:watch        # modo watch
pnpm test:coverage     # reporte de cobertura → coverage/index.html
```

> **Nota:** los scripts usan `cross-env NODE_OPTIONS=--experimental-vm-modules`
> porque el proyecto es ESM puro (`"type": "module"`) y Jest necesita ese flag
> para poder ejecutar módulos ESM con `ts-jest`. No lo quites de los scripts.

## Estructura de tests

```
src/__tests__/
├── units.service.test.ts   ← Unit tests (jest.mock del repositorio)
├── units.routes.test.ts    ← Integration tests (Supertest + Mongo Memory Server)
└── auth.service.test.ts    ← Unit tests de autenticación
```

### `units.service.test.ts` (mock del repositorio)

- `getAll()` — con y sin resultados
- `getById()` — happy path y `404`
- `create()` — happy path y `409` por número duplicado
- `update()` — dueño ✅, admin ✅, ni dueño ni admin → `403`, no existe → `404`
- `remove()` — dueño ✅, admin ✅, ni dueño ni admin → `403`, no existe → `404`

### `units.routes.test.ts` (MongoDB Memory Server real)

Crea 3 usuarios en `beforeAll` (`user`, `other`, `admin` — este último promovido
directo en la colección `users`) y reutiliza sus tokens en todos los tests.
`afterEach` limpia solo la colección `units` para no tener que re-loguear en
cada test.

- `GET /units` → `200` con `[]` inicialmente
- `POST /units` → `201` con token válido, `401` sin token, `422` con datos inválidos
- `GET /units/:id` → `200` existente, `404` inexistente
- `PUT /units/:id` → `200` el dueño, `403` un usuario distinto
- `DELETE /units/:id` → `204` el dueño, `403` otro usuario, `204` el admin sobre
  una unidad ajena

### `auth.service.test.ts` (mock de `users.repository` y `bcrypt`)

- `register()` — happy path (sin `password` en la respuesta) y `409` si el
  email ya existe
- `login()` — token válido, `401` usuario inexistente, `401` password incorrecta
- `getMe()` — happy path (sin `password`) y `404` si no existe

## Cobertura mínima (configurada en `jest.config.ts`)

```
statements : 80%
branches   : 70%
functions  : 80%
lines      : 80%
```
