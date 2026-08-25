// ============================================
// SERVICE — Lógica de negocio
// ============================================
// CERO imports de Express. Contiene la paginación
// y delega el acceso a datos al repository.

import { CreateUnitDto, UpdateUnitDto, Unit, PaginatedResponse, PaginationParams } from '../types';
import * as repo from '../repositories/units.repository';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Unit>> {
    const { page, limit } = params;
    const all = await repo.findAll();
    const start = (page - 1) * limit;
    const data = all.slice(start, start + limit);
    return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Unit | undefined> {
    return repo.findById(id);
}

export async function create(dto: CreateUnitDto): Promise<Unit> {
    // Validación de negocio propia del dominio: la cuota mensual no puede ser negativa
    if (dto.monthlyFee < 0) {
        throw new Error('monthlyFee cannot be negative');
    }
    return repo.create(dto);
}

export async function update(id: number, dto: UpdateUnitDto): Promise<Unit | undefined> {
    const exists = await repo.findById(id);
    if (!exists) return undefined;

    if (dto.monthlyFee !== undefined && dto.monthlyFee < 0) {
        throw new Error('monthlyFee cannot be negative');
    }

    return repo.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
    const exists = await repo.findById(id);
    if (!exists) return false;
    return repo.remove(id);
}