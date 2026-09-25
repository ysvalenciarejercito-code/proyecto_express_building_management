import { Unit, IUnit } from '../models/unit.model.js';
import type { CreateUnitDto, UpdateUnitDto } from '../schemas/unit.schema.js';

export async function findAll(): Promise<IUnit[]> {
  return Unit.find({ active: true }).sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IUnit | null> {
  return Unit.findById(id);
}

export async function create(data: CreateUnitDto, userId: string): Promise<IUnit> {
  // createdBy guarda quién registró la unidad (para autorización posterior)
  return Unit.create({ ...data, createdBy: userId });
}

export async function update(
  id: string,
  data: UpdateUnitDto,
  requesterId: string,
  requesterRole: string
): Promise<IUnit | null> {
  const unit = await Unit.findById(id);
  if (!unit) return null;

  // Un usuario solo puede editar SU unidad; admin puede editar cualquiera
  if (requesterRole !== 'admin' && unit.createdBy !== requesterId) {
    throw new Error('FORBIDDEN'); // capturado en el controller → AppError(403)
  }

  return Unit.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

export async function remove(id: string): Promise<IUnit | null> {
  // Eliminación reservada a admin — forzado en la ruta con requireRole('admin')
  return Unit.findByIdAndDelete(id);
}
