// ============================================
// REPOSITORY — Capa de acceso a datos
// ============================================
// Único punto de acceso al store de unidades.
// Todos los métodos son async y retornan copias defensivas.

import { Unit, CreateUnitDto, UpdateUnitDto } from '../types';

const store: Unit[] = [
  {
    id: 1,
    code: 'Apto 101',
    type: 'apartment',
    ownerName: 'Maria Gomez',
    monthlyFee: 350000,
    pendingMaintenance: 0,
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: 'Parqueadero P-01',
    type: 'parking',
    ownerName: 'Maria Gomez',
    monthlyFee: 80000,
    pendingMaintenance: 0,
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: 'Apto 202',
    type: 'apartment',
    ownerName: 'Jorge Perez',
    monthlyFee: 380000,
    pendingMaintenance: 1,
    active: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    code: 'Deposito D-05',
    type: 'storage',
    ownerName: 'Carlos Ruiz',
    monthlyFee: 45000,
    pendingMaintenance: 0,
    active: true,
    createdAt: new Date().toISOString(),
  },
];
let nextId = 5;

export async function findAll(): Promise<Unit[]> {
  return [...store];
}

export async function findById(id: number): Promise<Unit | undefined> {
  const found = store.find((unit) => unit.id === id);
  return found ? { ...found } : undefined;
}

export async function create(dto: CreateUnitDto): Promise<Unit> {
  const unit: Unit = { id: nextId++, ...dto, createdAt: new Date().toISOString() };
  store.push(unit);
  return { ...unit };
}

export async function update(id: number, dto: UpdateUnitDto): Promise<Unit | undefined> {
  const index = store.findIndex((unit) => unit.id === id);
  if (index === -1) return undefined;
  store[index] = { ...store[index]!, ...dto };
  return { ...store[index]! };
}

export async function remove(id: number): Promise<boolean> {
  const index = store.findIndex((unit) => unit.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}