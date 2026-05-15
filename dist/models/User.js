import mongoose, { Schema } from 'mongoose';
// 3. Tipado del esquema usando la interfaz
const userSchema = new Schema({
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
export const User = mongoose.model('User', userSchema);
