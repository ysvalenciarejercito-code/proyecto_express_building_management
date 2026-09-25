import mongoose, { Document, Schema, Types } from 'mongoose';

// ============================================
// MODELO: Maintenance (Mantenimiento)
// ============================================
// `unit` es opcional: si es null/undefined, el mantenimiento
// corresponde a un área común del edificio (no a una unidad
// específica). `requestedBy` guarda qué usuario lo registró.
// ============================================

export type MaintenanceStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface IMaintenance extends Document {
  unit?: Types.ObjectId;
  title: string;
  description?: string;
  cost?: number;
  status: MaintenanceStatus;
  scheduledDate?: Date;
  completedDate?: Date;
  requestedBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const maintenanceSchema = new Schema<IMaintenance>(
  {
    unit: {
      type: Schema.Types.ObjectId,
      ref: 'Unit',
      default: null,
    },
    title: {
      type: String,
      required: [true, 'El título es requerido'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    cost: {
      type: Number,
      min: [0, 'El costo no puede ser negativo'],
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    scheduledDate: {
      type: Date,
    },
    completedDate: {
      type: Date,
    },
    requestedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export const MaintenanceModel = mongoose.model<IMaintenance>('Maintenance', maintenanceSchema);
