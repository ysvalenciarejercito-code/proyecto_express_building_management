import { MaintenanceModel, IMaintenance } from '../models/maintenance.model';
import { CreateMaintenanceDto, UpdateMaintenanceDto } from '../schemas/maintenance.schema';

export async function findAll(): Promise<IMaintenance[]> {
  return MaintenanceModel.find()
    .populate('unit', 'number floor')
    .populate('requestedBy', 'name email')
    .sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IMaintenance | null> {
  return MaintenanceModel.findById(id)
    .populate('unit', 'number floor')
    .populate('requestedBy', 'name email');
}

export async function create(
  data: CreateMaintenanceDto & { requestedBy: string }
): Promise<IMaintenance> {
  return MaintenanceModel.create(data);
}

export async function updateById(
  id: string,
  data: UpdateMaintenanceDto
): Promise<IMaintenance | null> {
  return MaintenanceModel.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  })
    .populate('unit', 'number floor')
    .populate('requestedBy', 'name email');
}

export async function deleteById(id: string): Promise<boolean> {
  const result = await MaintenanceModel.findByIdAndDelete(id);
  return result !== null;
}
