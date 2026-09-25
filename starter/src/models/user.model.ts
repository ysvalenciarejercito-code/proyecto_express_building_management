import mongoose, { Document, Schema } from 'mongoose';

// ============================================
// MODELO DE USUARIO
// ============================================
// Adaptado al dominio de Administración de Edificios:
// - 'admin': administrador del edificio (acceso completo)
// - 'resident': residente/propietario que usa la app (acceso limitado,
//   útil si en el futuro quieres restringir ciertas rutas)
// ============================================

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'resident';
  refreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'El email es requerido'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'La contraseña es requerida'],
      select: false, // nunca se devuelve en queries por defecto
    },
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
    },
    role: {
      type: String,
      enum: ['admin', 'resident'],
      default: 'admin',
    },
    refreshToken: {
      type: String,
      select: false, // nunca se devuelve por defecto
    },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<IUser>('User', userSchema);
