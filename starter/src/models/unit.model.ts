import mongoose, { Document, Schema, Types } from 'mongoose';

// ============================================
// MODELO: Unit (Unidad)
// ============================================
// Representa un apartamento, parqueadero o depósito del edificio.
// Referencia a su propietario (Owner).
// ============================================

export type UnitType = 'apartment' | 'parking' | 'storage';

export interface IUnit extends Document {
  number: string; // ej. "101", "A-203"
  floor: number;
  type: UnitType;
  area: number; // m²
  owner: Types.ObjectId; // referencia a Owner
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const unitSchema = new Schema<IUnit>(
  {
    number: {
      type: String,
      required: [true, 'El número de unidad es requerido'],
      unique: true,
      trim: true,
    },
    floor: {
      type: Number,
      required: [true, 'El piso es requerido'],
    },
    type: {
      type: String,
      enum: ['apartment', 'parking', 'storage'],
      default: 'apartment',
    },
    area: {
      type: Number,
      required: [true, 'El área en m² es requerida'],
      min: [0, 'El área no puede ser negativa'],
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'Owner',
      required: [true, 'La unidad debe tener un propietario asignado'],
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const UnitModel = mongoose.model<IUnit>('Unit', unitSchema);
