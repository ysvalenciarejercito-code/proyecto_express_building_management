// ============================================
// TYPES — Dominio: Administración de Edificios
// ============================================
// Unit integra las 4 entidades de mi dominio:
// - Units: id, code, type, active
// - Owners: ownerName
// - Fees: monthlyFee
// - Maintenance: pendingMaintenance

export interface Unit {
  id: number;
  code: string; // ej. "Apto 302"
  type: string; // "apartment" | "parking" | "storage"
  ownerName: string;
  monthlyFee: number;
  pendingMaintenance: number;
  active: boolean; // ocupada / vacante
  createdAt: string;
}

// DTO para crear — sin campos auto-generados
export type CreateUnitDto = Omit<Unit, 'id' | 'createdAt'>;

// DTO para actualizar — todos los campos opcionales
export type UpdateUnitDto = Partial<CreateUnitDto>;

// Contratos de respuesta (genéricos — no cambian de nombre)
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}