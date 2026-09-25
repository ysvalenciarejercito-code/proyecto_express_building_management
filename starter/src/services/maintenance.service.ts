import { IMaintenance } from '../models/maintenance.model';
import * as maintenanceRepository from '../repositories/maintenance.repository';
import * as unitRepository from '../repositories/unit.repository';
import { CreateMaintenanceDto, UpdateMaintenanceDto } from '../schemas/maintenance.schema';
import { AppError } from '../errors/AppError';

export async function getAll(): Promise<IMaintenance[]> {
  return maintenanceRepository.findAll();
}

export async function getById(id: string): Promise<IMaintenance> {
  const record = await maintenanceRepository.findById(id);
  if (!record) throw new AppError(404, 'Registro de mantenimiento no encontrado');
  return record;
}

export async function create(
  dto: CreateMaintenanceDto,
  userId: string
): Promise<IMaintenance> {
  if (dto.unit) {
    const unit = await unitRepository.findById(dto.unit);
    if (!unit) throw new AppError(404, 'La unidad indicada no existe');
  }

  return maintenanceRepository.create({ ...dto, requestedBy: userId });
}

export async function update(
  id: string,
  dto: UpdateMaintenanceDto
): Promise<IMaintenance> {
  const existing = await getById(id);

  if (dto.status === 'completed' && !dto.completedDate && !existing.completedDate) {
    dto.completedDate = new Date();
  }

  const updated = await maintenanceRepository.updateById(id, dto);
  if (!updated) throw new AppError(404, 'Registro de mantenimiento no encontrado');
  return updated;
}

export async function remove(id: string): Promise<void> {
  const deleted = await maintenanceRepository.deleteById(id);
  if (!deleted) throw new AppError(404, 'Registro de mantenimiento no encontrado');
}
