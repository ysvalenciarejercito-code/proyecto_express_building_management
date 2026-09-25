# 🏢 API Segura — Administración de Edificios (RBAC)

Semana 08: capas de seguridad (Helmet, CORS, rate limiting, sanitización) + RBAC
aplicadas al recurso principal **Unit** (unidad del edificio).

## Recurso principal: Unit

Representa un apartamento, parqueadero o depósito del edificio.

| Campo | Tipo | Descripción |
|---|---|---|
| `number` | string | Número de unidad (único), ej. "101" |
| `floor` | number | Piso |
| `type` | enum | `apartment` \| `parking` \| `storage` |
| `area` | number | Área en m² |
| `active` | boolean | Si la unidad está activa |
| `createdBy` | string | ID del usuario que la registró (dueño) |

## Roles y permisos

| Rol | Puede |
|---|---|
| **Público** (sin cuenta) | Ver el catálogo de unidades (`GET /units`, `GET /units/:id`) |
| **user** (autenticado) | Crear unidades; editar **solo las que él mismo creó** |
| **admin** | Crear, editar cualquier unidad, y **eliminar** cualquier unidad |

## Endpoints

### Auth (`/api/v1/auth`)
| Método | Ruta | Acceso |
|---|---|---|
| POST | `/register` | Público (rate-limited: 5/15min) |
| POST | `/login` | Público (rate-limited: 5/15min) |
| POST | `/refresh` | Público (usa cookie) |
| POST | `/logout` | Autenticado |
| GET | `/me` | Autenticado |

### Usuarios (`/api/v1/users`)
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/dashboard` | Autenticado |

### Unidades (`/api/v1/units`)
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/` | Público |
| GET | `/:id` | Público |
| POST | `/` | Autenticado |
| PATCH | `/:id` | Autenticado (dueño o admin — 403 si no cumple) |
| DELETE | `/:id` | Solo admin (403 si no lo es) |

## Usuarios semilla (creados automáticamente al iniciar)

- `user@test.com` / `User1234!` → rol `user`
- `admin@test.com` / `Admin1234!` → rol `admin`

## Cómo probar el RBAC

1. **401 sin token**: `POST /api/v1/units` sin header `Authorization` → 401.
2. **403 con rol incorrecto**: login como `user@test.com`, intenta
   `DELETE /api/v1/units/:id` → 403 (no es admin).
3. **200 con rol correcto**: login como `admin@test.com`, repite el
   `DELETE` → 200.
4. **Dueño vs. no dueño**: crea una unidad con `user@test.com`, luego
   intenta editarla con otro usuario `user` distinto → 403
   (`You can only update your own units`).

## Verificar capas de seguridad

- Headers de Helmet: revisa `X-Content-Type-Options: nosniff` en cualquier respuesta.
- Rate limiting: revisa el header `ratelimit-remaining` y provoca un 429
  haciendo 6 intentos de login seguidos.
- CORS: una petición desde un origen fuera de la whitelist debe ser bloqueada.
- NoSQL injection: probar `POST /api/v1/auth/login` con
  `{"email": {"$gt": ""}, "password": {"$gt": ""}}` no debe autenticar
  (mongo-sanitize limpia los operadores `$`).

## Instalación

```bash
pnpm install
cp .env.example .env
# Genera tus propios secrets:
# JWT_ACCESS_SECRET=<openssl rand -base64 64>
# JWT_REFRESH_SECRET=<openssl rand -base64 64>
pnpm dev
```
