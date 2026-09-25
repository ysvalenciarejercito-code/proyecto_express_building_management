# 🏢 API de Administración de Edificios — Autenticación JWT

Proyecto semanal (Semana 07) adaptado al dominio **Administración de Edificios**.

## Entidades del dominio

| Entidad | Descripción | Relación |
|---|---|---|
| **Owner** | Propietario de una o más unidades | — |
| **Unit** | Unidad (apartamento/parqueadero/depósito) | pertenece a un `Owner` |
| **Fee** | Cuota de administración mensual | pertenece a una `Unit` |
| **Maintenance** | Solicitud/registro de mantenimiento | opcionalmente asociada a una `Unit` |

## Endpoints

### Autenticación (`/api/v1/auth`)
- `POST /register`
- `POST /login`
- `GET /me` (protegido)
- `POST /refresh`
- `POST /logout` (protegido)

### Propietarios (`/api/v1/owners`) — todas protegidas
- `GET /` — listar
- `GET /:id` — obtener uno
- `POST /` — crear
- `PATCH /:id` — actualizar
- `DELETE /:id` — eliminar

### Unidades (`/api/v1/units`) — todas protegidas
- `GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`
- Al crear/actualizar valida que el `owner` indicado exista.

### Cuotas (`/api/v1/fees`) — todas protegidas
- `GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`
- Al crear valida que la `unit` indicada exista.
- Al marcar `status: "paid"` sin `paidAt`, se registra automáticamente la fecha actual.

### Mantenimiento (`/api/v1/maintenance`) — todas protegidas
- `GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`
- `unit` es opcional (si se omite, es mantenimiento de área común).
- Al marcar `status: "completed"` sin `completedDate`, se registra automáticamente la fecha actual.

## Ejemplo de body para crear cada recurso

```json
// POST /api/v1/owners
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "phone": "3001234567",
  "documentId": "1234567890"
}

// POST /api/v1/units
{
  "number": "101",
  "floor": 1,
  "type": "apartment",
  "area": 65.5,
  "owner": "<ownerId>"
}

// POST /api/v1/fees
{
  "unit": "<unitId>",
  "period": "2026-09",
  "amount": 250000,
  "dueDate": "2026-09-10"
}

// POST /api/v1/maintenance
{
  "unit": "<unitId>",
  "title": "Fuga de agua en baño",
  "description": "Gotera en el techo del baño principal",
  "cost": 80000,
  "scheduledDate": "2026-09-25"
}
```

## Instalación

```bash
pnpm install
cp .env.example .env
# Editar .env con tus valores:
# JWT_ACCESS_SECRET=<genera con: openssl rand -base64 64>
# JWT_REFRESH_SECRET=<genera con: openssl rand -base64 64>
docker compose up -d
pnpm dev
```
