import { AppError } from '../errors/AppError.js';
import type { CreateUnitDto, UpdateUnitDto } from '../types/index.js';
import type { IUnit } from '../models/unit.model.js';
import * as unitsRepo from '../repositories/units.repository.js';

// ============================================================
// UNITS SERVICE — lógica de negocio del recurso principal
// ============================================================

export async function getAll(userId?: string): Promise<IUnit[]> {
  return unitsRepo.findAllUnits(userId);
}

export async function getById(id: string): Promise<IUnit> {
  const unit = await unitsRepo.findUnitById(id);
  if (!unit) throw new AppError(404, 'Unit not found');
  return unit;
}

export async function create(dto: CreateUnitDto, createdBy: string): Promise<IUnit> {
  const existing = await unitsRepo.findUnitByNumber(dto.number);
  if (existing) throw new AppError(409, 'Unit number already exists');

  return unitsRepo.createUnit(dto, createdBy);
}

export async function update(
  id: string,
  dto: UpdateUnitDto,
  requesterId: string,
  requesterRole: string,
): Promise<IUnit> {
  const existing = await unitsRepo.findUnitById(id);
  if (!existing) throw new AppError(404, 'Unit not found');

  // Solo el creador o un admin puede actualizar
  if (existing.createdBy !== requesterId && requesterRole !== 'admin') {
    throw new AppError(403, 'Insufficient permissions');
  }

  const updated = await unitsRepo.updateUnit(id, dto);
  if (!updated) throw new AppError(404, 'Unit not found');
  return updated;
}

export async function remove(
  id: string,
  requesterId: string,
  requesterRole: string,
): Promise<void> {
  const existing = await unitsRepo.findUnitById(id);
  if (!existing) throw new AppError(404, 'Unit not found');

  // Solo el creador o un admin puede eliminar
  if (existing.createdBy !== requesterId && requesterRole !== 'admin') {
    throw new AppError(403, 'Insufficient permissions');
  }

  await unitsRepo.deleteUnit(id);
}
