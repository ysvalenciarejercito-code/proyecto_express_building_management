import { Schema, model, Document } from 'mongoose';

// ============================================
// MODELO: Unit (Unidad del edificio)
// ============================================
// `createdBy` guarda el ID del usuario que registró la unidad.
// Se usa para el RBAC: el "dueño" (mismo usuario que la creó)
// puede editarla, y solo un admin puede eliminarla.
// ============================================

export type UnitType = 'apartment' | 'parking' | 'storage';

export interface IUnit extends Document {
  number: string; // ej. "101", "A-203" — único
  floor: number;
  type: UnitType;
  area: number; // m²
  active: boolean;
  createdBy: string; // user ID — no eliminar
  createdAt: Date;
  updatedAt: Date;
}

const unitSchema = new Schema<IUnit>(
  {
    number: { type: String, required: true, trim: true, unique: true },
    floor: { type: Number, required: true },
    type: {
      type: String,
      enum: ['apartment', 'parking', 'storage'],
      default: 'apartment',
    },
    area: { type: Number, required: true, min: 0 },
    active: { type: Boolean, default: true },
    createdBy: { type: String, required: true }, // user ID
  },
  { timestamps: true }
);

export const Unit = model<IUnit>('Unit', unitSchema);
