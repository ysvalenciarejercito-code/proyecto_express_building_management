import mongoose, { Document, Schema } from 'mongoose';

// ============================================
// MODELO: Owner (Propietario)
// ============================================
// Un propietario puede tener una o más unidades (Unit)
// asociadas a través del campo `owner` en el modelo Unit.
// ============================================

export interface IOwner extends Document {
  name: string;
  email: string;
  phone: string;
  documentId: string; // cédula / NIT
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ownerSchema = new Schema<IOwner>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es requerido'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'El teléfono es requerido'],
      trim: true,
    },
    documentId: {
      type: String,
      required: [true, 'El documento de identidad es requerido'],
      unique: true,
      trim: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const OwnerModel = mongoose.model<IOwner>('Owner', ownerSchema);
