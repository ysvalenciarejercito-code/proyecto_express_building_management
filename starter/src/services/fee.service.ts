import { IFee } from '../models/fee.model';
import * as feeRepository from '../repositories/fee.repository';
import * as unitRepository from '../repositories/unit.repository';
import { CreateFeeDto, UpdateFeeDto } from '../schemas/fee.schema';
import { AppError } from '../errors/AppError';

export async function getAll(): Promise<IFee[]> {
  return feeRepository.findAll();
}

export async function getById(id: string): Promise<IFee> {
  const fee = await feeRepository.findById(id);
  if (!fee) throw new AppError(404, 'Cuota no encontrada');
  return fee;
}

export async function create(dto: CreateFeeDto, userId: string): Promise<IFee> {
  const unit = await unitRepository.findById(dto.unit);
  if (!unit) throw new AppError(404, 'La unidad indicada no existe');

  return feeRepository.create({ ...dto, createdBy: userId });
}

export async function update(id: string, dto: UpdateFeeDto): Promise<IFee> {
  const existing = await getById(id);

  // Si se marca como pagada y no trae paidAt, se registra la fecha actual
  if (dto.status === 'paid' && !dto.paidAt && !existing.paidAt) {
    dto.paidAt = new Date();
  }

  const updated = await feeRepository.updateById(id, dto);
  if (!updated) throw new AppError(404, 'Cuota no encontrada');
  return updated;
}

export async function remove(id: string): Promise<void> {
  const deleted = await feeRepository.deleteById(id);
  if (!deleted) throw new AppError(404, 'Cuota no encontrada');
}
