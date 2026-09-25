import { UnitModel, IUnit } from '../models/unit.model';
import { CreateUnitDto, UpdateUnitDto } from '../schemas/unit.schema';

export async function findAll(): Promise<IUnit[]> {
  return UnitModel.find().populate('owner', 'name email phone').sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IUnit | null> {
  return UnitModel.findById(id).populate('owner', 'name email phone');
}

export async function findByNumber(number: string): Promise<IUnit | null> {
  return UnitModel.findOne({ number });
}

export async function create(data: CreateUnitDto): Promise<IUnit> {
  return UnitModel.create(data);
}

export async function updateById(id: string, data: UpdateUnitDto): Promise<IUnit | null> {
  return UnitModel.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate(
    'owner',
    'name email phone'
  );
}

export async function deleteById(id: string): Promise<boolean> {
  const result = await UnitModel.findByIdAndDelete(id);
  return result !== null;
}
