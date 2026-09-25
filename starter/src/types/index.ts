export type UserRole = 'user' | 'admin';

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface TokenPayload {
  sub: string;
  role: UserRole;
}

// ============================================================
// Unit (Unidad del edificio)
// ============================================================

export type UnitType = 'apartment' | 'parking' | 'storage';

export interface CreateUnitDto {
  number: string;
  floor: number;
  type: UnitType;
  area: number;
}

export interface UpdateUnitDto {
  number?: string;
  floor?: number;
  type?: UnitType;
  area?: number;
  active?: boolean;
}
