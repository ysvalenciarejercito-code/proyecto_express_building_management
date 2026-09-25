import { IOwner } from '../models/owner.model';
import * as ownerRepository from '../repositories/owner.repository';
import { CreateOwnerDto, UpdateOwnerDto } from '../schemas/owner.schema';
import { AppError } from '../errors/AppError';

export async function getAll(): Promise<IOwner[]> {
  return ownerRepository.findAll();
}

export async function getById(id: string): Promise<IOwner> {
  const owner = await ownerRepository.findById(id);
  if (!owner) throw new AppError(404, 'Propietario no encontrado');
  return owner;
}

export async function create(dto: CreateOwnerDto): Promise<IOwner> {
  const existingEmail = await ownerRepository.findByEmail(dto.email);
  if (existingEmail) throw new AppError(409, 'Ya existe un propietario con ese email');

  const existingDoc = await ownerRepository.findByDocumentId(dto.documentId);
  if (existingDoc) throw new AppError(409, 'Ya existe un propietario con ese documento');

  return ownerRepository.create(dto);
}

export async function update(id: string, dto: UpdateOwnerDto): Promise<IOwner> {
  await getById(id);
  const updated = await ownerRepository.updateById(id, dto);
  if (!updated) throw new AppError(404, 'Propietario no encontrado');
  return updated;
}

export async function remove(id: string): Promise<void> {
  const deleted = await ownerRepository.deleteById(id);
  if (!deleted) throw new AppError(404, 'Propietario no encontrado');
}
