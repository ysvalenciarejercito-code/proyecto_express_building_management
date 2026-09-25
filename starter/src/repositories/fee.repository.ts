import { FeeModel, IFee } from '../models/fee.model';
import { CreateFeeDto, UpdateFeeDto } from '../schemas/fee.schema';

export async function findAll(): Promise<IFee[]> {
  return FeeModel.find().populate('unit', 'number floor').sort({ dueDate: -1 });
}

export async function findById(id: string): Promise<IFee | null> {
  return FeeModel.findById(id).populate('unit', 'number floor');
}

export async function create(data: CreateFeeDto & { createdBy: string }): Promise<IFee> {
  return FeeModel.create(data);
}

export async function updateById(id: string, data: UpdateFeeDto): Promise<IFee | null> {
  return FeeModel.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate(
    'unit',
    'number floor'
  );
}

export async function deleteById(id: string): Promise<boolean> {
  const result = await FeeModel.findByIdAndDelete(id);
  return result !== null;
}
