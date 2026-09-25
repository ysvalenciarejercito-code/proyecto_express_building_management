import { UnitModel, type IUnit } from '../models/unit.model.js';
import type { CreateUnitDto, UpdateUnitDto } from '../types/index.js';

// ============================================================
// REPOSITORIO DE UNITS — capa de acceso a datos
// ============================================================
// En los unit tests, ESTE módulo se mockea con jest.mock().
// En los integration tests, accede a MongoDB Memory Server.
// ============================================================

export async function findAllUnits(createdBy?: string): Promise<IUnit[]> {
  const filter = createdBy ? { createdBy } : {};
  return UnitModel.find(filter).lean<IUnit[]>().exec();
}

export async function findUnitById(id: string): Promise<IUnit | null> {
  return UnitModel.findById(id).lean<IUnit>().exec();
}

export async function findUnitByNumber(number: string): Promise<IUnit | null> {
  return UnitModel.findOne({ number }).lean<IUnit>().exec();
}

export async function createUnit(dto: CreateUnitDto, createdBy: string): Promise<IUnit> {
  const unit = new UnitModel({ ...dto, createdBy });
  return unit.save() as unknown as IUnit;
}

export async function updateUnit(id: string, dto: UpdateUnitDto): Promise<IUnit | null> {
  return UnitModel.findByIdAndUpdate(id, dto, { new: true }).lean<IUnit>().exec();
}

export async function deleteUnit(id: string): Promise<IUnit | null> {
  return UnitModel.findByIdAndDelete(id).lean<IUnit>().exec();
}
