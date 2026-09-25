import { IUnit } from '../models/unit.model';
import * as unitRepository from '../repositories/unit.repository';
import * as ownerRepository from '../repositories/owner.repository';
import { CreateUnitDto, UpdateUnitDto } from '../schemas/unit.schema';
import { AppError } from '../errors/AppError';

export async function getAll(): Promise<IUnit[]> {
  return unitRepository.findAll();
}

export async function getById(id: string): Promise<IUnit> {
  const unit = await unitRepository.findById(id);
  if (!unit) throw new AppError(404, 'Unidad no encontrada');
  return unit;
}

export async function create(dto: CreateUnitDto): Promise<IUnit> {
  const owner = await ownerRepository.findById(dto.owner);
  if (!owner) throw new AppError(404, 'El propietario indicado no existe');

  const existingNumber = await unitRepository.findByNumber(dto.number);
  if (existingNumber) throw new AppError(409, 'Ya existe una unidad con ese número');

  return unitRepository.create(dto);
}

export async function update(id: string, dto: UpdateUnitDto): Promise<IUnit> {
  await getById(id);

  if (dto.owner) {
    const owner = await ownerRepository.findById(dto.owner);
    if (!owner) throw new AppError(404, 'El propietario indicado no existe');
  }

  const updated = await unitRepository.updateById(id, dto);
  if (!updated) throw new AppError(404, 'Unidad no encontrada');
  return updated;
}

export async function remove(id: string): Promise<void> {
  const deleted = await unitRepository.deleteById(id);
  if (!deleted) throw new AppError(404, 'Unidad no encontrada');
}
