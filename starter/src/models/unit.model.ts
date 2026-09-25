import mongoose, { Schema, Document } from 'mongoose';

// ============================================================
// MODELO: Unit (Unidad del edificio)
// ============================================================

export interface IUnit extends Document {
  number: string;
  floor: number;
  type: 'apartment' | 'parking' | 'storage';
  area: number;
  active: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const UnitSchema = new Schema<IUnit>(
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
    createdBy: { type: String, required: true },
  },
  { timestamps: true },
);

export const UnitModel = mongoose.model<IUnit>('Unit', UnitSchema);
