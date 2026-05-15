import mongoose, { Schema, Types } from 'mongoose';
import { IBaseModel } from './User.js'; // Importamos la interfaz padre

// Interfaz para el sub-documento (Las cartas)
export interface ICard {
    card_id: string;
    name: string;
    quantity: number;
    section: 'mainboard' | 'sideboard';
}

// HERENCIA: La interfaz IDeck también hereda de IBaseModel
export interface IDeck extends IBaseModel {
    name: string;
    format: string;
    description?: string;
    user_id: Types.ObjectId; // Tipado estricto para la relación con User
    cards: ICard[];          // Composición: Un array de objetos ICard
    is_public: boolean;
    is_legal: boolean;
}

const cardSchema = new Schema<ICard>({
    card_id: { type: String, required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, default: 1 },
    section: { type: String, enum: ['mainboard', 'sideboard'], default: 'mainboard' }
});

const deckSchema = new Schema<IDeck>({
    name: { type: String, required: true },
    format: { type: String, required: true },
    description: { type: String },
    user_id: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    cards: [cardSchema],
    is_public: { type: Boolean, default: false },
    is_legal: { type: Boolean, default: true }
}, {
    timestamps: true
});

export const Deck = mongoose.model<IDeck>('Deck', deckSchema);