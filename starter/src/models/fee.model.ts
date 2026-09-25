import mongoose, { Document, Schema, Types } from 'mongoose';

// ============================================
// MODELO: Fee (Cuota de administración)
// ============================================
// Cada cuota pertenece a una Unit y corresponde a un periodo
// mensual (formato "YYYY-MM"). El campo createdBy guarda qué
// usuario (administrador) generó la cuota.
// ============================================

export type FeeStatus = 'pending' | 'paid' | 'overdue';

export interface IFee extends Document {
  unit: Types.ObjectId;
  period: string; // "YYYY-MM"
  amount: number;
  status: FeeStatus;
  dueDate: Date;
  paidAt?: Date;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const feeSchema = new Schema<IFee>(
  {
    unit: {
      type: Schema.Types.ObjectId,
      ref: 'Unit',
      required: [true, 'La cuota debe estar asociada a una unidad'],
    },
    period: {
      type: String,
      required: [true, 'El periodo es requerido (formato YYYY-MM)'],
      match: [/^\d{4}-(0[1-9]|1[0-2])$/, 'El periodo debe tener formato YYYY-MM'],
    },
    amount: {
      type: Number,
      required: [true, 'El monto es requerido'],
      min: [0, 'El monto debe ser mayor a 0'],
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'overdue'],
      default: 'pending',
    },
    dueDate: {
      type: Date,
      required: [true, 'La fecha de vencimiento es requerida'],
    },
    paidAt: {
      type: Date,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export const FeeModel = mongoose.model<IFee>('Fee', feeSchema);
