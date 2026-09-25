import { OwnerModel, IOwner } from '../models/owner.model';
import { CreateOwnerDto, UpdateOwnerDto } from '../schemas/owner.schema';

export async function findAll(): Promise<IOwner[]> {
  return OwnerModel.find().sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IOwner | null> {
  return OwnerModel.findById(id);
}

export async function findByEmail(email: string): Promise<IOwner | null> {
  return OwnerModel.findOne({ email });
}

export async function findByDocumentId(documentId: string): Promise<IOwner | null> {
  return OwnerModel.findOne({ documentId });
}

export async function create(data: CreateOwnerDto): Promise<IOwner> {
  return OwnerModel.create(data);
}

export async function updateById(id: string, data: UpdateOwnerDto): Promise<IOwner | null> {
  return OwnerModel.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

export async function deleteById(id: string): Promise<boolean> {
  const result = await OwnerModel.findByIdAndDelete(id);
  return result !== null;
}
