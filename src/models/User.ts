import mongoose, { Schema, Document } from 'mongoose';

// 1. APLICANDO JERARQUÍA Y POO: Interfaz Padre
// Esta interfaz define los campos por defecto que tendrán todas las colecciones
export interface IBaseModel extends Document {
    createdAt: Date;
    updatedAt: Date;
}

// 2. HERENCIA: La interfaz IUser hereda de IBaseModel
export interface IUser extends IBaseModel {
    username: string;
    password: string;
}

// 3. Tipado del esquema usando la interfaz
const userSchema = new Schema<IUser>({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

export const User = mongoose.model<IUser>('User', userSchema);